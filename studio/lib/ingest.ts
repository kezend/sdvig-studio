import {MiB,maxPDF,pdfSizeError,browserSheets,chunkSize,maxSheets,accountBytes,versionAssets,validHashes,retention,quotaAvailable} from './upload-plan.mjs';
import {validTrim} from './format.mjs';
import type {Trim} from './studio';
import {check,uuid,str,config,owned,bookData,initialSettings,fileKey,removeObjects} from './publications';

export type Pending={multipart_id:string|null;hashes:string|null;trim:string|null;stage:string;progress:number;touched:number;id:string;owner:string;created_at:number;bytes:number;book_id:string|null;title:string;split:string};
async function discardTransfer(bucket:R2Bucket,upload:Pick<Pending,'id'|'multipart_id'>){
  if(upload.multipart_id){
    const key=fileKey(upload.id,'pdf',null,0);
    // Already completed multipart objects are removed by removeObjects.
    await bucket.resumeMultipartUpload(key,upload.multipart_id).abort().catch(()=>{});
  }
  await removeObjects(bucket,upload.id);
}
// The same account can start uploads in different tabs or on different
// devices. The reservation and the quota check must be a single write.
const storedBytes='SELECT COALESCE(SUM(v.bytes),0) FROM versions v JOIN books b ON v.book_id=b.id WHERE b.owner=?';
const pendingBytes='SELECT COALESCE(SUM(bytes),0) FROM uploads WHERE owner=?';
export async function uploadQuota(db:D1Database,owner:string){
  const row=await db.prepare(`SELECT (${storedBytes}) AS used, (${pendingBytes} AND touched>=?) AS reserved`)
    .bind(owner,owner,Date.now()-retention).first<{used:number;reserved:number}>();
  const {used,reserved}=row||{used:0,reserved:0};
  return {bytes:accountBytes,used,reserved,available:quotaAvailable(accountBytes,used,reserved),maxPDF,maxSheets}
}
export async function begin(db:D1Database,bucket:R2Bucket,owner:string,body:Record<string,unknown>) {
  const {count,bytes,split}=body;
  const t=body.trim as Trim|undefined;
  check(t==null||validTrim(t),'Проверь размеры страниц PDF.');
  const trim=t?JSON.stringify({w:t.w,h:t.h,mixed:t.mixed===true}):null;
  check(typeof count==='number' && Number.isInteger(count) && count>0 && count<=maxSheets,'Можно загрузить от 1 до 300 листов PDF.');
  check(Array.isArray(split) && split.length===count && split.every(x=>typeof x==='boolean'),'Проверь разбивку на развороты.');
  check(typeof bytes==='number' && Number.isInteger(bytes) && bytes>4,pdfSizeError);
  check(bytes<=maxPDF,pdfSizeError,413);
  const large=browserSheets(bytes);
  const hashes=body.hashes;
  check((!large&&hashes===undefined)||(body.background===true&&validHashes(hashes,bytes)),'Не удалось проверить части PDF. Выбери файл ещё раз.');
  // Keep a browser's incomplete renders private until every image is stored.
  const stage=large?'preparing':body.background?'uploading':'legacy';
  const book=body.bookId?await owned(db,owner,body.bookId):null;
  const title=str(body.title || book?.title);
  check(title,'Укажи название книги.');
  const expired=await db.prepare('DELETE FROM uploads WHERE owner=? AND touched<? RETURNING id,multipart_id')
    .bind(owner,Date.now()-retention).all<Pick<Pending,'id'|'multipart_id'>>();
  for(const item of expired.results)await discardTransfer(bucket,item);
  const uploadId=crypto.randomUUID();
  const result=await db.prepare(`INSERT INTO uploads (id,owner,book_id,title,created_at,bytes,split,stage,touched,cache_key,trim,hashes)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM uploads WHERE owner=?)<4
    AND (${storedBytes})+(${pendingBytes})+?<=?`)
    .bind(uploadId,owner,book?.id??null,title,Date.now(),bytes,JSON.stringify(split),stage,Date.now(),body.cacheKey?uuid(body.cacheKey):null,trim,
      hashes?JSON.stringify(hashes):null,owner,owner,owner,bytes,accountBytes).run();
  if(!result.meta.changes){
    const quota=await uploadQuota(db,owner);
    check(bytes<=quota.available,'Для оригиналов PDF доступен 1 ГБ на аккаунт. Отмени ненужные загрузки или выбери файл меньшего размера.',413);
  }
  check(result.meta.changes,'Уже идёт несколько загрузок. Заверши их или повтори попытку позже.',429);
  return {uploadId};
}
export async function findUpload(db:D1Database,owner:string,id:unknown) {
  const u=await db.prepare('SELECT * FROM uploads WHERE id=? AND owner=? AND touched>=?').bind(uuid(id),owner,Date.now()-retention).first<Pending>();
  check(u,'Загрузка не найдена или уже завершена.',404);
  return u;
}
export async function receive(db:D1Database,bucket:R2Bucket,owner:string,request:Request,p:URLSearchParams) {
  const u=await findUpload(db,owner,p.get('uploadId'));
  const kind=p.get('kind');
  check(u.stage==='legacy'||(u.stage==='preparing'&&kind!=='pdf')||(u.stage==='uploading'&&kind==='mini'&&p.get('index')==='1'),'Эта загрузка уже обработана.',409);
  const key=fileKey(u.id,kind,p.get('index'),JSON.parse(u.split).length);
  const size=Number(request.headers.get('content-length'));
  const mime=request.headers.get('content-type')?.split(';')[0];
  const pdf=kind==='pdf';
  check(request.body && Number.isInteger(size) && size>4 && (pdf?size===u.bytes:size<=10*MiB),'Неверный размер файла.',413);
  check(mime && (pdf?mime==='application/pdf':['image/jpeg','image/webp'].includes(mime)),'Неверный формат файла.',415);
  // A retry never overwrites a completed sheet, even if a second tab finalizes in between.
  const stored=await bucket.put(key,request.body,{httpMetadata:{contentType:mime},onlyIf:{etagDoesNotMatch:'*'}});
  const header=await bucket.get(key,{range:{offset:0,length:pdf?1024:16}});
  check(header && header.size===size && header.httpMetadata?.contentType===mime,'При загрузке изменился файл.',409);
  const b=new Uint8Array(await header.arrayBuffer());
  const tag=String.fromCharCode(...b);
  const valid=pdf?tag.includes('%PDF-'):mime==='image/webp'?tag.startsWith('RIFF')&&tag.slice(8,12)==='WEBP':b[0]===255&&b[1]===216&&b[2]===255;
  if(!valid && stored)await bucket.delete(key);
  check(valid,'Не удалось распознать формат файла.',415);
  const saved=await db.prepare(`INSERT OR IGNORE INTO parts (upload_id,name,bytes)
    SELECT id,?,? FROM uploads WHERE id=? AND owner=? AND (?=1 OR
    (SELECT COALESCE(SUM(bytes),0) FROM parts WHERE upload_id=? AND (name LIKE '%/hd/%' OR name LIKE '%/mini/%'))+?<=?)`)
    .bind(key,size,u.id,owner,+pdf,u.id,size,versionAssets).run();
  if(!saved.meta.changes){
    const exists=await db.prepare('SELECT 1 FROM parts WHERE upload_id=? AND name=? UNION ALL SELECT 1 FROM versions WHERE id=?')
      .bind(u.id,key,u.id).first();
    if(!exists&&stored)await bucket.delete(key);
    check(exists,'Суммарный размер изображений превышает 320 МБ. Уменьши разрешение изображений в PDF.',413);
  }
  await db.prepare("UPDATE uploads SET touched=? WHERE owner=? AND id=? AND stage IN ('legacy','preparing','uploading')").bind(Date.now(),owner,u.id).run();
  return {ok:true};
}
export async function complete(db:D1Database,bucket:R2Bucket,owner:string,op:string,id:unknown,server=false) {
  const versionId=uuid(id);
  if(op==='cancel') {
    const deleted=await db.prepare('DELETE FROM uploads WHERE owner=? AND id=? RETURNING id,multipart_id')
      .bind(owner,versionId).first<Pick<Pending,'id'|'multipart_id'>>();
    if(deleted)await discardTransfer(bucket,deleted);
    return {ok:true};
  }
  const done=await db.prepare('SELECT v.book_id FROM versions v JOIN books b ON b.id=v.book_id WHERE v.id=? AND b.owner=?')
    .bind(versionId,owner).first<{book_id:string}>();
  if(done)return {book:bookData(await owned(db,owner,done.book_id))};
  const u=await findUpload(db,owner,versionId);
  const split:boolean[]=JSON.parse(u.split);
  const large=browserSheets(u.bytes);
  const count=await db.prepare('SELECT COUNT(*) n FROM parts WHERE upload_id=?').bind(u.id).first<number>('n');
  const incomplete='Загрузка ещё не завершена. Проверь подключение к интернету.';
  if(large&&!server){
    // Hand the original to the resumable queue only after both images for
    // each sheet are durable. Repeating this request after a lost reply is safe.
    if(u.stage==='uploading')return {uploadId:versionId};
    check(u.stage==='preparing'&&count===split.length*2,incomplete,409);
    // Reserve a native multipart object for the original. Only the server
    // knows this handle. Two concurrent finish calls cannot replace it.
    const handle=await bucket.createMultipartUpload(fileKey(u.id,'pdf',null,0),{
      httpMetadata:{contentType:'application/pdf'}
    });
    const started=await db.prepare("UPDATE uploads SET stage='uploading',multipart_id=?,touched=? WHERE id=? AND owner=? AND stage='preparing'")
      .bind(handle.uploadId,Date.now(),u.id,owner).run();
    if(!started.meta.changes){
      await handle.abort().catch(()=>{});
      check((await findUpload(db,owner,u.id)).stage==='uploading',incomplete,409);
    }
    return {uploadId:versionId};
  }
  const ready=large?count===split.length*2+Math.ceil(u.bytes/chunkSize):u.progress===split.length;
  check(server?u.stage==='processing'&&ready:u.stage==='legacy'&&count===1+split.length*2,incomplete,409);
  const pages=split.length+split.filter(Boolean).length;
  const bookId=u.book_id||crypto.randomUUID();
  const now=Date.now();
  const book=u.book_id?await owned(db,owner,u.book_id):null;
  const settings=book?config(JSON.parse(book.settings),pages):initialSettings;
  // The pending row is consumed inside the same transaction as the version.
  const head=book?
    db.prepare('UPDATE books SET updated_at=?,version_id=?,settings=? WHERE id=? AND owner=?')
      .bind(now,u.id,JSON.stringify(settings),bookId,owner):
    db.prepare('INSERT INTO books (id,owner,created_at,updated_at,title,settings,version_id) VALUES (?,?,?,?,?,?,?)')
      .bind(bookId,owner,now,now,u.title,JSON.stringify(settings),u.id);
  await db.batch([head,
    db.prepare('INSERT INTO versions (id,book_id,created_at,bytes,pages,split,format,trim) VALUES ((SELECT id FROM uploads WHERE id=? AND owner=?),?,?,?,?,?,?,?)')
      .bind(u.id,owner,bookId,now,u.bytes,pages,u.split,server&&!large?'sheets':'image',u.trim),
    db.prepare('DELETE FROM uploads WHERE id=? AND owner=?').bind(u.id,owner)
  ]);
  return {book:bookData(await owned(db,owner,bookId))};
}
