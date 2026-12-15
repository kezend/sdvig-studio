import {published} from './access';
import {check,collaboration,uuid} from './publications';
import {usedMedia,design} from './design.mjs';

export async function uploadArt(db:D1Database,bucket:R2Bucket,p:URLSearchParams,owner:string,request:Request){
 const row=await collaboration(db,owner,p.get('bookId'),'write');
 const mime=request.headers.get('content-type')?.split(';')[0];
 const size=Number(request.headers.get('content-length'));
 const audio=mime==='audio/mpeg';
 check(mime&&(['image/webp','image/jpeg','image/png'].includes(mime)||audio),'Нужны PNG, JPG, WebP или MP3.',415);
 check(request.body&&Number.isInteger(size)&&size>16&&size<=(audio?15:6)*1024*1024,'Проверь размер файла.',413);
 const prefix='art/'+row.id+'/';
 const list=await bucket.list({prefix,limit:240});
 check(list.objects.length<240&&list.objects.reduce((a,b)=>a+b.size,0)+size<=320*1024*1024,'Лимит вложений этой книги исчерпан.',413);
 const file=crypto.randomUUID(),key=prefix+file;
 await bucket.put(key,request.body,{httpMetadata:{contentType:mime}});
 const head=await bucket.get(key,{range:{offset:0,length:16}});
 check(head,'Не удалось сохранить файл.',500);
 const a=new Uint8Array(await head.arrayBuffer()),h=String.fromCharCode(...a);
 const valid=audio?h.startsWith('ID3')||(a[0]===255&&(a[1]&224)===224):
  mime==='image/webp'?h.startsWith('RIFF')&&h.slice(8,12)==='WEBP':mime==='image/png'?h.startsWith('\x89PNG\r\n\x1a\n'):a[0]===255&&a[1]===216&&a[2]===255;
 if(!valid||head.size!==size){await bucket.delete(key);check(false,'Не удалось распознать формат.',415)}
 return {file}
}

export async function getArt(db:D1Database,bucket:R2Bucket,p:URLSearchParams,owner:string|undefined,headers:Record<string,string>){
 const file=uuid(p.get('file'));
 let bookId;
 if(p.has('preview')){
  check(owner,'Войди, чтобы открыть черновик.',401);
  bookId=(await collaboration(db,owner,p.get('preview'),'read')).id;
 }else{
  const row=await published(db,p);
  check(row&&usedMedia(design(JSON.parse(row.snapshot).settings?.design)).includes(file),'Файл недоступен.',404);
  bookId=row.bookId;
 }
 const obj=await bucket.get('art/'+bookId+'/'+file);
 check(obj,'Файл недоступен.',404);
 return new Response(obj.body,{headers:{...headers,'Content-Type':obj.httpMetadata?.contentType||'application/octet-stream',
  'Content-Length':String(obj.size),'Content-Security-Policy':"sandbox; default-src 'none'"}});
}
