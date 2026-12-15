import {cookies} from 'next/headers';
import {createHash,createHmac,randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {bookData,check,fileKey,owned,uuid,type Row} from './publications';

type HeadersMap=Record<string,string>;
type Policy={password:string|null;salt:string|null;revision:number;download_version:string|null};
type Live=Policy&{bookId:string;token:string;versionId:string;snapshot:string;split:string;trim:string|null;format:string};
const denied='Книга недоступна. Возможно, срок действия ссылки истёк.';
const conflict='Условия доступа изменились. Открой настройки ещё раз.';
const grantName=(token:string)=>'sdvig_read_'+token;
const seconds=6*60*60;
const hash=(value:string,salt:string)=>scryptSync(value,salt,32,{N:16384,r:8,p:5,maxmem:32*1024*1024});
const signature=(key:string,id:string,t:number)=>createHmac('sha256',key).update('read.'+id+'.'+t).digest();
export const canDownload=(row:Live)=>row.download_version===row.token+'/'+row.versionId;

// Temporary tokens never expose the main link. Republishing after removal changes
// b.token, invalidating every old guest URL and every previously signed grant.
async function lookup(db:D1Database,id:string){
 const row=await db.prepare(`SELECT b.id bookId,b.token,b.snapshot,v.id versionId,v.split,v.format,v.trim,
    p.password,p.salt,p.download_version,p.revision
   FROM books b JOIN versions v ON v.id=b.live_version_id AND v.book_id=b.id
   LEFT JOIN publication_access p ON p.book_id=b.id
   WHERE b.token=? OR b.token=(SELECT source FROM guest_links WHERE id=? AND expires>?)`)
   .bind(id,id,Date.now()).first<Live>();
 check(row,denied,404);
 return row
}
export async function published(db:D1Database,params:URLSearchParams){
 const id=uuid(params.get('id'));
 const row=await lookup(db,id);
 if(row.password){
  const grant=(await cookies()).get(grantName(id))?.value||'';
  const [expires,mac]=grant.split('.');
  const valid=/^\d{13}\.[a-f0-9]{64}$/.test(grant)&&Number(expires)>Date.now()&&
   timingSafeEqual(signature(row.password,id,Number(expires)),Buffer.from(mac,'hex'));
  check(valid,'Чтобы прочитать книгу, введи пароль.',403)
 }
 return row
}

async function unlock(db:D1Database,input:Record<string,unknown>,headers:HeadersMap,request:Request){
 const id=uuid(input.id),row=await lookup(db,id);
 const password=input.password;
 check(typeof password==='string'&&password.length>0&&password.length<=160&&row.password&&row.salt,'Проверь пароль.',403);
 const now=Date.now();
 const key=createHash('sha256').update('read:'+row.bookId+':'+(request.headers.get('cf-connecting-ip')||'shared')).digest('hex');
 const tries=await db.prepare('INSERT INTO attempts(key,tries,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET tries=CASE WHEN expires<? THEN 1 ELSE tries+1 END, expires=CASE WHEN expires<? THEN excluded.expires ELSE expires END RETURNING tries')
   .bind(key,now+600000,now,now).first<number>('tries');
 check(tries&&tries<=10,'Слишком много попыток. Попробуй через 10 минут.',429);
 check(timingSafeEqual(hash(password,row.salt),Buffer.from(row.password,'hex')),'Пароль не подошёл. Попробуй ещё раз.',403);
 await db.prepare('DELETE FROM attempts WHERE key=?').bind(key).run();
 const expires=now+seconds*1000;
 const signed=signature(row.password,id,expires).toString('hex');
 const secure=!import.meta.env.DEV||request.url.startsWith('https:')||request.headers.get('x-forwarded-proto')==='https';
 const flags=secure?'; Secure; SameSite=None; Partitioned':'; SameSite=Lax';
 return Response.json({ok:true},{headers:{...headers,'Set-Cookie':grantName(id)+'='+expires+'.'+signed+'; Path=/api; HttpOnly; Max-Age='+seconds+flags}})
}

async function currentAccess(db:D1Database,book:Row){
 const row=await db.prepare('SELECT password IS NOT NULL locked,download_version,revision FROM publication_access WHERE book_id=?')
  .bind(book.id).first<{locked:number;download_version:string|null;revision:number}>();
 const live=book.token&&book.live_version_id;
 const links=live?await db.prepare('SELECT id,expires FROM guest_links WHERE book_id=? AND source=? AND expires>? ORDER BY expires')
   .bind(book.id,book.token,Date.now()).all<{id:string;expires:number}>():null;
 const source=live?await db.prepare('SELECT split,pages FROM versions WHERE id=? AND book_id=?')
   .bind(live,book.id).first<{split:string;pages:number}>():null;
 return {locked:!!row?.locked,revision:row?.revision??0,download:!!live&&row?.download_version===book.token+'/'+live,
   links:links?.results||[],split:JSON.parse(source?.split??book.split),pages:source?.pages??book.pages}
}

export async function accessGet(db:D1Database,bucket:R2Bucket,p:URLSearchParams,owner:string|undefined,headers:HeadersMap){
 if(p.get('op')==='download'){
   const live=await published(db,p);
   check(canDownload(live)&&p.get('versionId')===live.versionId,'Автор не разрешил скачивать этот выпуск.',403);
   const pdf=await bucket.get(fileKey(live.versionId,'pdf',null,0));
   check(pdf,'PDF не найден.',404);
   const title=encodeURIComponent(JSON.parse(live.snapshot).title||'Книга').replace(/'/g,'%27');
   return new Response(pdf.body,{headers:{...headers,'Content-Type':'application/pdf','Content-Length':String(pdf.size),
    'Content-Disposition':"attachment; filename=\"book.pdf\"; filename*=UTF-8''"+title+'.pdf','Content-Security-Policy':"sandbox; default-src 'none'"}})
 }
 check(owner,'Войди, чтобы настроить доступ.',401);
 return Response.json(await currentAccess(db,await owned(db,owner,p.get('bookId'))),{headers})
}

export async function accessPost(db:D1Database,op:string,input:Record<string,unknown>,owner:string|undefined,headers:HeadersMap,request:Request){
 if(op==='unlock')return unlock(db,input,headers,request);
 check(owner,'Войди, чтобы настроить доступ.',401);
 const book=await owned(db,owner,input.bookId);
 const now=Date.now();
 check(book.updated_at===input.updatedAt,conflict,409);
 let created='';
 if(input.action==='link'){
   const hours=input.hours;
   check(book.token&&book.live_version_id&&typeof hours==='number'&&[1,24,72,168,720].includes(hours),'Выбери срок действия ссылки.');
   created=crypto.randomUUID();
   const batch=await db.batch([
    db.prepare('DELETE FROM guest_links WHERE book_id=? AND (expires<=? OR source<>?)').bind(book.id,now,book.token),
    db.prepare(`INSERT INTO guest_links(id,book_id,source,expires)
      SELECT ?,b.id,b.token,? FROM books b WHERE b.id=? AND b.owner=? AND b.token=?
       AND (SELECT count(*) FROM guest_links WHERE book_id=b.id)<24`)
      .bind(created,now+hours*3600000,book.id,owner,book.token)
   ]);
   check(batch[1].meta.changes,'Можно оставить до 24 активных ссылок. Отзови лишние.',409)
 }else if(input.action==='revoke'){
   await db.prepare('DELETE FROM guest_links WHERE book_id=? AND id=?').bind(book.id,uuid(input.link)).run()
 }else{
   const previous=await db.prepare('SELECT * FROM publication_access WHERE book_id=?').bind(book.id).first<Policy>();
   const revision=previous?.revision??0;
   check(input.revision===revision,conflict,409);
   let password=previous?.password??null,salt=previous?.salt??null,download=previous?.download_version??null;
   if(input.action==='setPassword'){
     const pass=input.password;
     check(typeof pass==='string'&&pass.trim().length>=8&&pass.length<=160,'В пароле должно быть от 8 до 160 символов.');
     salt=randomBytes(16).toString('hex');password=hash(pass,salt).toString('hex')
   }else if(input.action==='removePassword'){password=null;salt=null}
   else{
     check(input.action==='download'&&typeof input.enabled==='boolean'&&book.token&&book.live_version_id,'Сначала опубликуй книгу.');
     download=input.enabled?book.token+'/'+book.live_version_id:null
   }
   const save=db.prepare(`INSERT INTO publication_access(book_id,password,salt,download_version,revision)
      SELECT id,?,?,?,? FROM books WHERE id=? AND owner=? AND updated_at=?
      ON CONFLICT(book_id) DO UPDATE SET password=excluded.password,salt=excluded.salt,download_version=excluded.download_version,revision=excluded.revision
      WHERE publication_access.revision=?`).bind(password,salt,download,revision+1,book.id,owner,book.updated_at,revision);
   const batch=await db.batch([save,db.prepare(`UPDATE books SET listed=0,listed_at=NULL,updated_at=?
      WHERE id=? AND owner=? AND listed=1 AND EXISTS(SELECT 1 FROM publication_access WHERE book_id=books.id AND password IS NOT NULL)`).bind(now,book.id,owner)]);
   check(batch[0].meta.changes,conflict,409)
 }
 const latest=await owned(db,owner,book.id);
 return Response.json({book:bookData(latest),access:await currentAccess(db,latest),created},{headers})
}
