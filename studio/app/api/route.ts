import {getArt,uploadArt} from '@/lib/art';
import {identity,authenticate} from '@/lib/identity';
import {authorByOwner,listing,saveProfile} from '@/lib/catalog';
import {check,uuid,storage,readManifest,owned,changeBook,versionRows,fileKey,listBooks,StudioError} from '@/lib/publications';
import {accessGet,accessPost} from '@/lib/access';
import {teamRead,teamWrite} from '@/lib/team';
import {guardActivity} from '@/lib/operations';
import {begin,receive,complete,uploadQuota} from '@/lib/ingest';
import {jobs,retryJob,uploadChunk} from '@/lib/background';
import {recordEvent} from '@/lib/metrics';

export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin'};
function json(value:unknown,status=200) { return Response.json(value,{status,headers}) }
function failure(error:unknown) {
  if(error instanceof StudioError)return json({error:error.message},error.status);
  if(error instanceof SyntaxError)return json({error:'Не удалось разобрать данные.'},400);
  console.error('studio',error instanceof Error?error.message:'unknown');
  return json({error:'Сбой при обращении к хранилищу. Повтори попытку.'},500);
}
export async function GET(request:Request) {
  try {
    const {db,bucket}=storage();
    const p=new URL(request.url).searchParams;
    const op=p.get('op');
    const owner=op==='manifest'||op==='asset'?p.has('preview')?(await identity())?.userId:undefined:(await identity())?.userId;
    if(op==='access'||op==='download')return await accessGet(db,bucket,p,owner,headers);
    if(op==='art')return await getArt(db,bucket,p,owner,headers);
    if(op==='manifest'||op==='asset') {
      const manifest=await readManifest(db,p,owner);
      if(op==='manifest') return json(manifest);
      check(p.get('versionId')===manifest.versionId,'Страница не найдена.',404);
      if(p.get('kind')==='sheet'){
        const group=p.has('index')?Number(p.get('index')):NaN;
        check(manifest.format==='sheets' && Number.isInteger(group) && group>=0 && group<Math.ceil(manifest.count/6),'Страница не найдена.',404);
        const segment=await bucket.get('v/'+manifest.versionId+'/sheet/'+group);
        check(segment,'Страница недоступна.',404);
        return new Response(segment.body,{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="pages.pdf"','Content-Length':String(segment.size),'Content-Security-Policy':"sandbox; default-src 'none'"}});
      }
      check(['mini','hd'].includes(p.get('kind')||''),'Страница не найдена.',404);
      const file=await bucket.get(fileKey(manifest.versionId,p.get('kind'),p.get('index'),manifest.count));
      check(file,'Страница не найдена.',404);
      return new Response(file.body, {headers:{...headers,'Content-Type':file.httpMetadata?.contentType||'image/webp','Content-Length':String(file.size)}});
    }
    check(owner,'Войди, чтобы открыть кабинет.',401);
    if(op==='team')return json(await teamRead(db,owner,p));
    if(op==='storage')return json(await uploadQuota(db,owner));
    if(op==='profile')return json({profile:await authorByOwner(owner)});
    if(op==='jobs')return json({jobs:await jobs(db,owner)});
    if(op==='list')return json({books:await listBooks(owner)});
    const row=await owned(db,owner,p.get('bookId'));
    if(op==='history'){
      const versions=await versionRows(db,row.id);
      const metrics=await db.prepare('SELECT m.version_id versionId,m.page,m.opens,m.visits,m.seconds FROM metrics m JOIN versions v ON m.version_id=v.id WHERE v.book_id=? ORDER BY m.page')
       .bind(row.id).all();
      return json({versions,metrics:metrics.results});
    }
    if(op==='original'){
      const v=await db.prepare('SELECT id FROM versions WHERE book_id=? AND id=?').bind(row.id,uuid(p.get('versionId'))).first<{id:string}>();
      check(v,'Версия не найдена.',404);
      const pdf=await bucket.get(fileKey(v.id,'pdf',null,0));
      check(pdf,'PDF не найден.',404);
      return new Response(pdf.body,{headers:{...headers,'Content-Type':'application/pdf','Content-Length':String(pdf.size),
        'Content-Disposition':"attachment; filename=\"book.pdf\"; filename*=UTF-8''"+encodeURIComponent(row.title).replace(/'/g,'%27')+'.pdf'}});
    }
    throw new StudioError('Операция недоступна.',404);
  } catch(e) {return failure(e)}
}
async function readInput(request:Request,limit:number) {
  // A chunked request has no Content-Length. Bound the bytes before parsing.
  const reader=request.body?.getReader();
  check(reader,'Нет данных запроса.');
  const bytes=new Uint8Array(limit);
  let length=0;
  while(true){
    const {value,done}=await reader.read();
    if(done)break;
    if(length+value.length>bytes.length){
      void reader.cancel().catch(()=>{});
      throw new StudioError('Слишком большой запрос.',413);
    }
    bytes.set(value,length);
    length+=value.length;
  }
  return JSON.parse(new TextDecoder().decode(bytes.subarray(0,length))) as Record<string,unknown>;
}
export async function POST(request:Request) {
  try {
    const {db,bucket}=storage();
    const url=new URL(request.url);
    const origin=request.headers.get('origin');
    const site=request.headers.get('sec-fetch-site');
    check((!site||site==='same-origin') && (!origin||origin===url.origin||site==='same-origin'),'Неверный источник запроса.',403);
    const p=url.searchParams;
    const op=p.get('op')||'';
    const auth=['register','login','addLogin','logout','forgot','resetPassword'].includes(op);
    const guest=op==='event'||op==='unlock'||auth;
    const owner=guest?undefined:(await identity())?.userId;
    if(!guest)check(owner,'Войди, чтобы работать с книгами.',401);
    await guardActivity(db,op,owner,request);
    if(op==='art'&&owner)return json(await uploadArt(db,bucket,p,owner,request));
    if(op==='chunk'&&owner)return json(await uploadChunk(db,bucket,owner,request,p));
    if(op==='file'&&owner)return json(await receive(db,bucket,owner,request,p));
    const limit=op==='save'?393216:16000;
    check(Number(request.headers.get('content-length'))<=limit,'Слишком большой запрос.',413);
    check(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()==='application/json','Нужен JSON.',415);
    const input=await readInput(request,limit);
    check(input && typeof input==='object' && !Array.isArray(input));
    if(op==='unlock'||op==='access')return await accessPost(db,op,input,owner,headers,request);
    if(auth)return await authenticate(request,op,input);
    if(op==='event'){
      await recordEvent(db,input);
      return new Response(null,{status:204,headers});
    }
    check(owner,'Необходим вход.',401);
    if(op==='backups'){
      const row=await owned(db,owner,input.bookId);
      const {results}=await db.prepare('SELECT at,data FROM draft_backups WHERE book_id=? AND version_id=? ORDER BY at DESC').bind(row.id,row.version_id).all<{at:number;data:string}>();
      return json({copies:results.map(r=>({at:r.at,draft:JSON.parse(r.data)}))})
    }
    if(op==='team')return json(await teamWrite(db,owner,input));
    if(op==='profile')return json(await saveProfile(owner,input));
    if(op==='retry')return json(await retryJob(db,bucket,owner,input.uploadId));
    if(op==='listing')return json(await listing(owner,input));
    if(op==='begin')return json(await begin(db,bucket,owner,input));
    if(op==='cancel'||op==='finish')return json(await complete(db,bucket,owner,op,input.uploadId));
    return json(await changeBook(db,bucket,owner,op,input));
  } catch(e){return failure(e)}
}
