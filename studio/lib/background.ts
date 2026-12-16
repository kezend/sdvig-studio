import {waitUntil} from 'cloudflare:workers';
import {Buffer} from 'node:buffer';
import {check,uuid,StudioError} from './publications';
import {complete,findUpload,type Pending} from './ingest';

import {browserSheets,checksum,chunkSize,versionAssets,retention} from './upload-plan.mjs';
const groupSize=6;
const stale=45000;
const prefix=(id:string)=>'v/'+id+'/';
export async function uploadChunk(db:D1Database,bucket:R2Bucket,owner:string,req:Request,p:URLSearchParams){
  const u=await findUpload(db,owner,p.get('uploadId'));
  if(u.stage!=='uploading'){check(['processing','queued'].includes(u.stage));return {ok:true}}
  const part=Number(p.get('index'));
  const chunks=Math.ceil(u.bytes/chunkSize);
  const bytes=Math.min(chunkSize,u.bytes-part*chunkSize);
  check(req.body&&p.has('index')&&Number.isInteger(part)&&part>=0&&part<chunks&&Number(req.headers.get('content-length'))===bytes,'Не совпадает размер части PDF.');
  const cover=await db.prepare('SELECT 1 FROM parts WHERE upload_id=? AND name=?').bind(u.id,prefix(u.id)+'mini/1').first();
  check(cover,'Сначала передай обложку.',409);
  const key=prefix(u.id)+'chunk/'+part;
  // Do not commit any bytes until they match the plan fixed at begin.
  // Concurrent senders may safely finish the same immutable parts.
  const buffer=await req.arrayBuffer();
  check(buffer.byteLength===bytes,'Не совпадает размер части PDF.',409);
  if(u.hashes)check(await checksum(buffer)===JSON.parse(u.hashes)[part],'Содержимое PDF отличается. Выбери исходный файл.',409);
  let stored=false,etag:string|null=null;
  if(u.multipart_id){
    if(part===0)check(new TextDecoder().decode(new Uint8Array(buffer,0,Math.min(bytes,1024))).includes('%PDF-'),'Не удалось распознать PDF.');
    // A retry must not overwrite a part already acknowledged in D1.
    if(await db.prepare('SELECT 1 FROM parts WHERE upload_id=? AND name=? AND etag IS NOT NULL').bind(u.id,key).first())return {ok:true};
    const handle=bucket.resumeMultipartUpload(prefix(u.id)+'original.pdf',u.multipart_id);
    etag=(await handle.uploadPart(part+1,buffer)).etag;
  }else{
    stored=!!(await bucket.put(key,buffer,{onlyIf:{etagDoesNotMatch:'*'}}));
  }
  const timestamp=Date.now();
  const [,touched,queued]=await db.batch([
    db.prepare('INSERT OR IGNORE INTO parts(upload_id,name,bytes,etag) SELECT id,?,?,? FROM uploads WHERE id=? AND owner=? AND stage=?').bind(key,bytes,etag,u.id,owner,'uploading'),
    db.prepare("UPDATE uploads SET progress=(SELECT SUM(bytes) FROM parts WHERE upload_id=? AND name LIKE '%/chunk/%'),touched=? WHERE id=? AND owner=? AND stage='uploading'").bind(u.id,timestamp,u.id,owner),
    db.prepare("UPDATE uploads SET stage='queued',progress=0,touched=? WHERE id=? AND owner=? AND stage='uploading' AND progress=bytes")
      .bind(timestamp,u.id,owner)
  ]);
  if(!touched.meta.changes){
    // A concurrent sender finished or the author cancelled. Avoid orphan
    // chunks without deleting an object still required for assembly.
    const pending=await db.prepare('SELECT stage FROM uploads WHERE id=?').bind(u.id).first();
    if(stored&&!pending)await bucket.delete(key);
    return {ok:true};
  }
  if(queued.meta.changes)waitUntil(processJob(db,bucket,owner,u.id));
  return {ok:true};
}
export async function jobs(db:D1Database,owner:string){
  const result=await db.prepare("SELECT u.id,u.title,u.stage,u.cache_key AS cacheKey,u.book_id AS bookId,u.progress,u.bytes,u.message,u.touched,u.hashes,EXISTS(SELECT 1 FROM parts WHERE upload_id=u.id AND name LIKE '%/mini/1') AS cover,json_array_length(u.split) AS count,(SELECT group_concat(name) FROM parts WHERE upload_id=u.id AND name LIKE '%/chunk/%') AS parts FROM uploads u WHERE u.owner=? AND u.stage NOT IN ('legacy','preparing') AND touched>=? ORDER BY created_at DESC")
    .bind(owner,Date.now()-retention).all<{id:string;stage:string;touched:number;parts:string|null;hashes:string|null;cover:number}>();
  return result.results.map(({parts,touched,hashes,cover,...j})=>({...j,
    stalled:j.stage==='uploading'&&touched<Date.now()-20000,expires:touched+retention,cover:Boolean(cover),hashes:hashes&&j.stage==='uploading'?JSON.parse(hashes):null,
    stage:(j.stage==='processing'||j.stage==='queued')&&touched<Date.now()-stale?'paused':j.stage,
    received:parts?parts.split(',').map(p=>Number(p.split('/').pop())):[]}));
}
export async function retryJob(db:D1Database,bucket:R2Bucket,owner:string,id:unknown) {
  const uploadId=uuid(id);
  const result=await db.prepare("UPDATE uploads SET stage='queued',message=NULL,touched=? WHERE id=? AND owner=? AND touched>=? AND (stage IN ('failed','queued') OR (stage='processing' AND touched<?))")
    .bind(Date.now(),uploadId,owner,Date.now()-retention,Date.now()-stale).run();
  if(result.meta.changes)waitUntil(processJob(db,bucket,owner,uploadId));
  return {ok:true};
}
async function assemble(db:D1Database,bucket:R2Bucket,u:Pending){
  const root=prefix(u.id),target=root+'original.pdf';
  if(u.multipart_id){
    // Only tiny part receipts travel here, even for an 80-part PDF.
    // A previous attempt may have committed R2 before losing its response.
    if(await bucket.head(target))return;
    const receipts=await db.prepare("SELECT name,etag FROM parts WHERE upload_id=? AND etag IS NOT NULL")
      .bind(u.id).all<{name:string;etag:string}>();
    const parts=receipts.results.map(({name,etag})=>({partNumber:Number(name.split('/').pop())+1,etag}))
      .sort((a,b)=>a.partNumber-b.partNumber);
    check(parts.length===Math.ceil(u.bytes/chunkSize)&&parts.every((p,i)=>p.partNumber===i+1),'Не хватает частей PDF.');
    const handle=bucket.resumeMultipartUpload(target,u.multipart_id);
    await handle.complete(parts);
    return;
  }
  // Older resumable uploads and server-split books keep their existing format.
  const keys=Array.from({length:Math.ceil(u.bytes/chunkSize)},(_,i)=>root+'chunk/'+i);
  if(await bucket.head(target)){
    await bucket.delete(keys);
    return
  }
  const first=await bucket.get(keys[0],{range:{offset:0,length:1024}});
  check(first&&new TextDecoder().decode(await first.arrayBuffer()).includes('%PDF-'),'Не удалось распознать PDF.');
  const metadata={httpMetadata:{contentType:'application/pdf'}};
  if(keys.length===1){
    const chunk=await bucket.get(keys[0]);
    check(chunk,'Не найден файл.');
    await bucket.put(target,chunk.body,metadata);
  } else {
    const upload=await bucket.createMultipartUpload(target,metadata);
    try {
      const parts:R2UploadedPart[]=[];
      for(let i=0;i<keys.length;i++){
        const chunk=await bucket.get(keys[i]);
        check(chunk,'Не хватает частей PDF.');
        parts.push(await upload.uploadPart(i+1,chunk.body));
      }
      await upload.complete(parts);
    }catch(error){await upload.abort().catch(()=>{});throw error}
  }
  await bucket.delete(keys);
}
// Work is split into independent page groups. A recorded checkpoint always
// refers to a complete object, so interruption never exposes a partial book.
async function processJob(db:D1Database,bucket:R2Bucket,owner:string,id:string){
  const claimed=await db.prepare("UPDATE uploads SET stage='processing',touched=? WHERE id=? AND owner=? AND stage='queued'").bind(Date.now(),id,owner).run();
  if(!claimed.meta.changes)return;
  try {
    const u=await findUpload(db,owner,id);
    await assemble(db,bucket,u);
    if(browserSheets(u.bytes)){
      // The original is for download only. Never buffer it in this isolate.
      const original=await bucket.head(prefix(id)+'original.pdf');
      check(original&&original.size===u.bytes,'Не удалось собрать исходный PDF.');
      await complete(db,bucket,owner,'finish',id,true);
      return;
    }
    const {PDFDocument,PDFName}=await import('pdf-lib');
    const original=await bucket.get(prefix(id)+'original.pdf');
    check(original&&original.size===u.bytes,'Не удалось собрать исходный PDF.');
    const data=Buffer.from(await original.arrayBuffer());
    const source=await PDFDocument.load(data,{updateMetadata:false,parseSpeed:Infinity});
    const count=source.getPageCount();
    check(count===JSON.parse(u.split).length && count<=300,'Разметка не совпадает с количеством листов PDF.');
    // Drop page actions, annotations and references to other pages or attachments.
    // Only the new, standalone reading sheets are available to the public player.
    for(const page of source.getPages()){
      for(const field of ['Annots','AA','PieceInfo','PresSteps','Metadata','AF','B','Thumb']){
        page.node.delete(PDFName.of(field));
      }
    }
    // Never let repeated PDF resources inflate one version without bound.
    // The limit counts committed sheets, including checkpoints from a retry.
    const existing=await bucket.list({prefix:prefix(id)});
    let used=existing.objects.reduce((sum,o)=>sum+(o.key.endsWith('/original.pdf')||o.key.includes('/chunk/')?0:o.size),0);
    for(let i=u.progress;i<count;i+=groupSize){
      const ids=Array.from({length:Math.min(count-i,groupSize)},(_,n)=>i+n);
      const slice=await PDFDocument.create({updateMetadata:false});
      for(const page of await slice.copyPages(source,ids))slice.addPage(page);
      const bytes=await slice.save({useObjectStreams:false,objectsPerTick:Infinity,updateFieldAppearances:false});
      const key=prefix(id)+'sheet/'+(i/groupSize);
      used+=bytes.byteLength-(existing.objects.find(o=>o.key===key)?.size||0);
      check(used<=versionAssets,'Объём подготовленных листов превышает 320 МБ. Сожми PDF или выбери обработку в браузере.',413);
      await bucket.put(key,bytes,{httpMetadata:{contentType:'application/pdf'}});
      const progress=await db.prepare("UPDATE uploads SET progress=?,touched=? WHERE id=? AND owner=? AND stage='processing' AND progress=?")
        .bind(i+ids.length,Date.now(),id,owner,i).run();
      if(!progress.meta.changes){
        const exists=await db.prepare('SELECT id FROM uploads WHERE id=? UNION SELECT id FROM versions WHERE id=?').bind(id,id).first();
        if(!exists)await bucket.delete(key);
        return;
      }
    }
    await complete(db,bucket,owner,'finish',id,true);
  }catch(error){
    const message=error instanceof StudioError?error.message:'Не удалось подготовить PDF. Повтори обработку.';
    console.error('PDF processing',error instanceof Error?error.name:'error');
    await db.prepare("UPDATE uploads SET stage='failed',message=?,touched=? WHERE id=? AND owner=? AND stage='processing'").bind(message,Date.now(),id,owner).run();
  }
}
