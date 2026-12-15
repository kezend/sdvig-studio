// Server-only primitives shared by the two authorization-code flows. No dynamic
// discovery URL, issuer, algorithm or key URL comes from a request or a JWT.
import {createHash,randomBytes} from 'node:crypto';

export const endpoints = {
  google: {
    issuers:['https://accounts.google.com','accounts.google.com'],
    authorize:'https://accounts.google.com/o/oauth2/v2/auth',
    token:'https://oauth2.googleapis.com/token',
    keys:'https://www.googleapis.com/oauth2/v3/certs',
  },
  apple: {
    issuers:['https://appleid.apple.com'],
    authorize:'https://appleid.apple.com/auth/authorize',
    token:'https://appleid.apple.com/auth/token',
    keys:'https://appleid.apple.com/auth/keys',
  },
} as const;
export type Provider=keyof typeof endpoints;
export type ProviderConfig={name:Provider;origin:string;client:string;secret:string};
export type ProviderEnv={
  STUDIO_OIDC_ENABLED?:string;
  STUDIO_OIDC_ORIGIN?:string;
  GOOGLE_OIDC_CLIENT_ID?:string;
  GOOGLE_OIDC_CLIENT_SECRET?:string;
  APPLE_OIDC_SERVICE_ID?:string;
  APPLE_OIDC_CLIENT_SECRET?:string;
};
type Json=Record<string,unknown>;
function requireValid(value:unknown):asserts value {
  if(!value)throw new Error('Invalid sign-in response');
}
function decode(s:string):Json {
  requireValid(s.length>0&&s.length<16384&&/^[a-zA-Z0-9_-]+$/.test(s));
  const raw=Buffer.from(s,'base64url');
  requireValid(raw.toString('base64url')===s);
  const object:unknown=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));
  requireValid(object&&typeof object==='object'&&!Array.isArray(object));
  return object as Json;
}
export function configFor(env:ProviderEnv,name:string,host:string):ProviderConfig|null{
  if(name!=='google'&&name!=='apple')return null;
  try{
    if(!env.STUDIO_OIDC_ENABLED?.split(',').map(p=>p.trim()).includes(name))return null;
    const origin=env.STUDIO_OIDC_ORIGIN;
    if(!origin)return null;
    const site=new URL(origin);
    if(site.protocol!=='https:'||site.origin!==origin||site.host!==host||!site.hostname.includes('.'))return null;
    const client=name==='google'?env.GOOGLE_OIDC_CLIENT_ID:env.APPLE_OIDC_SERVICE_ID;
    const secret=name==='google'?env.GOOGLE_OIDC_CLIENT_SECRET:env.APPLE_OIDC_CLIENT_SECRET;
    if(!client||!/^[a-zA-Z0-9._-]{3,254}$/.test(client)||!secret||secret.length<16||secret.length>4096||/\s/.test(secret))return null;
    if(name==='google'&&!client.endsWith('.apps.googleusercontent.com'))return null;
    if(name==='apple'){
      // Reject malformed/expired client assertions. Apple authenticates the
      // assertion at exchange. No Apple signing key is needed in this Worker.
      const pieces=secret.split('.');
      if(pieces.length!==3||!/^[a-zA-Z0-9_-]{86}$/.test(pieces[2]))return null;
      const head=decode(pieces[0]),body=decode(pieces[1]),now=Date.now()/1000;
      if(head.alg!=='ES256'||typeof head.kid!=='string'||!head.kid||
        typeof body.iss!=='string'||!body.iss||body.sub!==client||body.aud!==endpoints.apple.issuers[0]||
        typeof body.iat!=='number'||!Number.isSafeInteger(body.iat)||body.iat>now+60||
        typeof body.exp!=='number'||!Number.isSafeInteger(body.exp)||body.exp<now+60||body.exp>now+15777000)return null;
    }
    return {name,origin,client,secret};
  }catch{return null}
}
export const callback=(c:ProviderConfig)=>c.origin+'/auth/'+c.name+'/return';
const sha=(s:string)=>createHash('sha256').update(s).digest('base64url');
const random=()=>randomBytes(32).toString('base64url');
export const flowLifetime=300;
export function bindFlow(c:ProviderConfig,state:string,verifier:string){
  requireValid(typeof state==='string'&&typeof verifier==='string'&&/^[01][a-zA-Z0-9_-]{43}$/.test(state)&&/^[a-zA-Z0-9_-]{43}$/.test(verifier));
  const context=[c.name,c.client,c.origin,state,verifier].join('\0');
  return {
    key:'oidc:'+sha(context),
    nonce:sha('nonce\0'+context),
    destination:state.startsWith('1')?'/?upload=1':'/',
  };
}
export function authorization(c:ProviderConfig,upload:boolean){
  const state=(upload?'1':'0')+random();
  const verifier=random();
  const {key,nonce}=bindFlow(c,state,verifier);
  const url=new URL(endpoints[c.name].authorize);
  const params=new URLSearchParams({response_type:'code',client_id:c.client,redirect_uri:callback(c),state,nonce});
  if(c.name==='google'){
    params.set('scope','openid');
    params.set('code_challenge',sha(verifier));
    params.set('code_challenge_method','S256');
  }else{
    // Code only and no Apple scopes. This allows a same-site Lax cookie to
    // bind a top-level GET return without requesting a name or email.
    params.set('response_mode','query');
  }
  url.search=params.toString();
  return {url:url.href,verifier,key};
}
export function providerOwner(c:ProviderConfig,subject:string){
  return 'oidc:'+c.name+':'+sha(c.client+'\0'+subject);
}
export async function verifyIdentity(c:ProviderConfig,token:unknown,keys:Json,nonce:string,now=Math.floor(Date.now()/1000)){
  requireValid(typeof token==='string'&&token.length<=16384);
  const parts=token.split('.');
  requireValid(parts.length===3&&parts.every(p=>/^[a-zA-Z0-9_-]+$/.test(p)));
  const [header,data,sig]=parts;
  const h=decode(header);
  requireValid(h.alg==='RS256'&&typeof h.kid==='string'&&h.kid.length>0&&h.kid.length<=200&&!('crit' in h));
  requireValid(Array.isArray(keys.keys));
  const matches=keys.keys.filter(k=>k?.kid===h.kid&&k.kty==='RSA'&&(k.use===undefined||k.use==='sig')&&(k.alg===undefined||k.alg==='RS256'));
  requireValid(matches.length===1);
  const {n,e}=matches[0];
  requireValid(typeof n==='string'&&typeof e==='string'&&Buffer.from(n,'base64url').length>=256);
  const key=await crypto.subtle.importKey('jwk',{kty:'RSA',n,e},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  const signature=Buffer.from(sig,'base64url');
  requireValid(signature.toString('base64url')===sig);
  requireValid(await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,Uint8Array.from(signature),new TextEncoder().encode(header+'.'+data)));
  const p=decode(data);
  requireValid(endpoints[c.name].issuers.some(v=>v===p.iss)&&p.aud===c.client&&(p.azp===undefined||p.azp===c.client));
  requireValid(typeof p.sub==='string'&&p.sub.length>0&&p.sub.length<=255&&typeof p.nonce==='string'&&nonce&&p.nonce===nonce);
  requireValid(typeof p.exp==='number'&&Number.isSafeInteger(p.exp)&&p.exp>now);
  requireValid(typeof p.iat==='number'&&Number.isSafeInteger(p.iat)&&p.iat<=now+60&&p.iat>=now-600&&p.exp>p.iat);
  requireValid(p.nbf===undefined||typeof p.nbf==='number'&&p.nbf<=now);
  return providerOwner(c,p.sub);
}
