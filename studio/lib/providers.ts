import {env} from 'cloudflare:workers';
import {cookies,headers} from 'next/headers';
import {storage} from './publications';
import {issueProviderSession,limit} from './identity';
import {
  type Provider,type ProviderConfig,type ProviderEnv,
  endpoints,authorization,bindFlow,callback,flowLifetime,configFor,verifyIdentity
} from './provider-flow';

const config=(name:string,host:string)=>configFor(env as Cloudflare.Env & ProviderEnv,name,host);
const noStore={'cache-control':'private, no-store','referrer-policy':'no-referrer'};
export async function visibleProviders():Promise<Provider[]>{
  const host=(await headers()).get('host')||'';
  return (['google','apple'] as const).filter(name=>!!config(name,host));
}
function flowCookie(name:Provider,value=''){
  return '__Host-sdvig-'+name+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+(value?flowLifetime:0);
}
function move(location:string,flow:string,session?:string){
  const h=new Headers({...noStore,location});
  h.append('Set-Cookie',flow);
  if(session)h.append('Set-Cookie',session);
  return new Response(null,{status:303,headers:h});
}
async function requestJson(url:string,body?:URLSearchParams){
  const result=await fetch(url,{
    method:body?'POST':'GET',body,headers:{accept:'application/json'},redirect:'error',
    cache:'no-store',signal:AbortSignal.timeout(8000)
  });
  if(!result.ok)throw Error('Sign-in is unavailable');
  const data=await result.json() as Record<string,unknown>;
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Unexpected sign-in response');
  return data;
}
async function exchange(c:ProviderConfig,code:string,verifier:string,nonce:string){
  const params=new URLSearchParams({code,client_id:c.client,client_secret:c.secret,
    grant_type:'authorization_code',redirect_uri:callback(c)});
  if(c.name==='google')params.set('code_verifier',verifier);
  const api=endpoints[c.name];
  const response=await requestJson(api.token,params);
  if(!response.id_token)throw Error('Missing identity token');
  return verifyIdentity(c,response.id_token,await requestJson(api.keys),nonce);
}

export async function providerRequest(request:Request,name:string,step:string){
  const url=new URL(request.url);
  const c=config(name,url.host);
  if(!c||url.origin!==c.origin||!['begin','return'].includes(step))
    return new Response('Способ входа недоступен.',{status:404,headers:noStore});
  const p=url.searchParams;
  const clear=flowCookie(c.name);
  let upload=p.get('upload')==='1';
  try{
    const {db}=storage();
    if(step==='begin'){
      const site=request.headers.get('sec-fetch-site');
      if(site&&site!=='same-origin'&&site!=='none')
        return new Response(null,{status:403,headers:noStore});
      const address=request.headers.get('cf-connecting-ip')||'unknown';
      await limit(db,'external-login:'+address,40);
      const now=Date.now();
      const flow=authorization(c,upload);
      // Ephemeral rows use a separate namespace in the existing TTL table,
      // with only a digest binding the browser, state and exact origin.
      await db.batch([
        db.prepare('DELETE FROM attempts WHERE expires<?').bind(now),
        db.prepare('DELETE FROM sessions WHERE expires<?').bind(now),
        db.prepare('INSERT INTO attempts(key,tries,expires) VALUES(?,1,?)').bind(flow.key,now+flowLifetime*1000)
      ]);
      return move(flow.url,flowCookie(c.name,flow.verifier));
    }
    const verifier=(await cookies()).get('__Host-sdvig-'+c.name)?.value;
    if(!verifier||p.getAll('state').length!==1)throw Error('Missing sign-in state');
    const flow=bindFlow(c,p.get('state')!,verifier);
    upload=flow.destination!=='/';
    // Atomic consume before exchanging the code, even when two returns race.
    const result=await db.prepare('DELETE FROM attempts WHERE key=? AND tries=1 AND expires>?')
      .bind(flow.key,Date.now()).run();
    if(result.meta.changes!==1)throw Error('Expired sign-in state');
    const code=p.get('code');
    if(!code||code.length>4096||p.getAll('code').length!==1||p.has('error'))throw Error('Invalid sign-in code');
    const owner=await exchange(c,code,verifier,flow.nonce);
    return move(c.origin+flow.destination,clear,await issueProviderSession(db,owner));
  }catch{
    // Do not log request URLs, upstream messages, codes, assertions or tokens.
    return move(c.origin+'/login?providerError=1'+(upload?'&upload=1':''),clear);
  }
}
