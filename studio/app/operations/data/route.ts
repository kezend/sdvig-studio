import {identity} from '@/lib/identity';
import {storage,check,StudioError} from '@/lib/publications';
import {backupPage,isAdmin,moderate,operationsData} from '@/lib/operations';

export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','Referrer-Policy':'no-referrer'};
function output(data:unknown,status=200){return Response.json(data,{headers,status})}

export async function POST(request:Request){
  try{
    const origin=request.headers.get('origin'),site=request.headers.get('sec-fetch-site');
    check((!site||site==='same-origin') && (!origin||origin===new URL(request.url).origin||site==='same-origin') &&
      request.headers.get('x-studio-admin')==='1','Неверный источник запроса.',403);
    const user=await identity();
    check(user,'Необходим вход.',401);
    check(isAdmin(user.userId),'Нужен доступ администратора.',403);
    check(request.headers.get('content-type')?.split(';')[0]==='application/json');
    const reader=request.body?.getReader();
    check(reader);
    const buffer=new Uint8Array(4096);
    let offset=0;
    for(;;){
      const {value,done}=await reader.read();
      if(done)break;
      check(offset+value.length<=buffer.length,'Слишком большой запрос.',413);
      buffer.set(value,offset);offset+=value.length;
    }
    const input=JSON.parse(new TextDecoder().decode(buffer.subarray(0,offset)));
    check(input&&typeof input==='object'&&!Array.isArray(input));
    const {db,bucket}=storage();
    if(input.action==='backup')return output(await backupPage(db,input.table,input.after,input.revision));
    if(input.action==='measure'){
      check(input.cursor==null||typeof input.cursor==='string'&&input.cursor.length<=3000);
      const part=await bucket.list({limit:1000,cursor:input.cursor||undefined});
      return output({bytes:part.objects.reduce((n,obj)=>n+obj.size,0),count:part.objects.length,cursor:part.truncated?part.cursor:null});
    }
    if(input.action==='hide'||input.action==='release'){
      await moderate(db,input);
      return output({ok:true});
    }
    check(input.action==='overview'&&Number.isInteger(input.page)&&input.page>=0&&input.page<=100000);
    return output(await operationsData(db,input.page));
  }catch(e){
    if(e instanceof StudioError)return output({error:e.message},e.status);
    if(e instanceof SyntaxError)return output({error:'Неверный запрос.'},400);
    return output({error:'Не удалось получить данные. Повтори попытку.'},500);
  }
}
