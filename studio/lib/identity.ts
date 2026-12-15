import {env,waitUntil} from 'cloudflare:workers';
import {cookies} from 'next/headers';
import {createHash, randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';
import {getChatGPTUser} from '@/app/chatgpt-auth';
import {check,storage,str} from './publications';

const cookie='sdvig_session';
const lifetime=60*60*24*30;
const digest=(token:string)=>createHash('sha256').update(token).digest('hex');
const hash=(password:string,salt:string)=>scryptSync(password,salt,32,{N:16384,r:8,p:5,maxmem:32*1024*1024});
export async function identity(){
  const token=(await cookies()).get(cookie)?.value;
  if(token && /^[a-f0-9]{64}$/.test(token)){
    const row=await storage().db.prepare('SELECT a.owner,a.email FROM sessions s JOIN accounts a ON s.owner=a.owner WHERE s.digest=? AND s.expires>?')
      .bind(digest(token),Date.now()).first<{owner:string;email:string}>();
    if(row&&row.owner.startsWith('oidc:')&&row.email===row.owner){
      const kind=row.owner.startsWith('oidc:google:')?'google' as const:'apple' as const;
      return {userId:row.owner,displayName:kind==='google'?'Аккаунт Google':'Аккаунт Apple',email:'',kind};
    }
    if(row)return {userId:row.owner,displayName:row.email,email:row.email,kind:'email' as const};
  }
  const user=await getChatGPTUser();
  return user?{...user,kind:'chatgpt' as const}:null;
}
export async function limit(db:D1Database,key:string,max:number){
  const now=Date.now();
  const tries=await db.prepare('INSERT INTO attempts(key,tries,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET tries=CASE WHEN expires<? THEN 1 ELSE tries+1 END, expires=CASE WHEN expires<? THEN excluded.expires ELSE expires END RETURNING tries')
    .bind(digest(key),now+900000,now,now).first<number>('tries');
  check(tries && tries<=max,'Слишком много попыток. Попробуй через 15 минут.',429);
}
function cookieValue(value:string,secure:boolean){
  return cookie+'='+value+'; Path=/; Max-Age='+(value?lifetime:0)+'; HttpOnly; SameSite=Lax'+(secure?'; Secure':'');
}

// Both email and verified external identities rotate the same local session.
async function startSession(db:D1Database,owner:string,old:string|undefined,setup:D1PreparedStatement[]){
  const token=randomBytes(32).toString('hex');
  await db.batch([
    ...setup,
    db.prepare('DELETE FROM sessions WHERE digest=?').bind(digest(old||'')),
    db.prepare('INSERT INTO sessions(digest,owner,expires) VALUES (?,?,?)').bind(digest(token),owner,Date.now()+lifetime*1000)
  ]);
  return token;
}
export async function issueProviderSession(db:D1Database,owner:string){
  check(/^oidc:(google|apple):[a-zA-Z0-9_-]{43}$/.test(owner),'Способ входа недоступен.',403);
  const old=(await cookies()).get(cookie)?.value;
  // accounts.email is UNIQUE. Use a reserved identifier that is not an
  // address, so it cannot collide with any email login, real or unverified.
  const token=await startSession(db,owner,old,[
    db.prepare('INSERT OR IGNORE INTO accounts(owner,email,password,salt,created_at) VALUES (?,?,?,?,?)')
      .bind(owner,owner,'!','!',Date.now()),
  ]);
  return cookieValue(token,true);
}
function mailConfig(){
  const cfg=env as Cloudflare.Env & {RESEND_API_KEY?:string;STUDIO_MAIL_FROM?:string;STUDIO_MAIL_ORIGIN?:string};
  if(!cfg.RESEND_API_KEY||!cfg.STUDIO_MAIL_FROM||!/^https:\/\/[a-z\d.-]+$/.test(cfg.STUDIO_MAIL_ORIGIN||''))return null;
  return {apiKey:cfg.RESEND_API_KEY,from:cfg.STUDIO_MAIL_FROM,origin:cfg.STUDIO_MAIL_ORIGIN}
}
export const recoveryEnabled=()=>!!mailConfig();
async function sendRecovery(db:D1Database,email:string,config:NonNullable<ReturnType<typeof mailConfig>>){
  const found=await db.prepare('SELECT owner FROM accounts WHERE email=? AND password<>?').bind(email,'!').first<{owner:string}>();
  if(!found)return;
  const code=randomBytes(32).toString('hex'),key=digest(code);
  await db.batch([
    db.prepare('DELETE FROM password_resets WHERE expires<=?').bind(Date.now()),
    db.prepare('INSERT INTO password_resets(digest,owner,expires) VALUES (?,?,?) ON CONFLICT(owner) DO UPDATE SET digest=excluded.digest,expires=excluded.expires').bind(key,found.owner,Date.now()+900000)
  ]);
  let sent=false;
  try{
    const response=await fetch('https://api.resend.com/emails',{method:'POST',
      headers:{authorization:'Bearer '+config.apiKey,'content-type':'application/json'},
      body:JSON.stringify({from:config.from,to:[email],subject:'Сдвиг · восстановление пароля',
        text:'Задай новый пароль в течение 15 минут.\n\n'+config.origin+'/login#reset='+code+'\n\nЕсли ты не запрашивала смену пароля, просто проигнорируй это письмо.'})});
    sent=response.ok;await response.body?.cancel()
  }finally{if(!sent)await db.prepare('DELETE FROM password_resets WHERE digest=?').bind(key).run()}
}
export async function authenticate(request:Request,op:string,input:Record<string,unknown>){
  const {db}=storage();
  const now=Date.now();
  const https=!import.meta.env.DEV||request.url.startsWith('https:')||request.headers.get('x-forwarded-proto')==='https';
  const create=(value:string)=>Response.json({ok:true},{headers:{
    'cache-control':'private, no-store',
    'set-cookie':cookieValue(value,https)
  }});
  const old=(await cookies()).get(cookie)?.value;
  if(op==='logout'){
    if(old)await db.prepare('DELETE FROM sessions WHERE digest=?').bind(digest(old)).run();
    return create('');
  }
  if(op==='forgot'||op==='resetPassword'){
    const config=mailConfig();
    check(config,'Восстановление по почте пока не подключено.',503);
    const ip=request.headers.get('cf-connecting-ip');
    if(ip)await limit(db,'recovery:'+ip,18);
    if(op==='forgot'){
      const email=str(input.email,254).toLowerCase();
      check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email),'Проверь адрес почты.');
      await limit(db,'forgot:'+email,3);
      waitUntil(sendRecovery(db,email,config).catch(()=>console.warn('Recovery delivery unavailable')));
      return Response.json({ok:true},{headers:{'cache-control':'no-store'}})
    }
    const password=input.password,code=input.code;
    check(typeof code==='string'&&/^[a-f0-9]{64}$/.test(code),'Запроси новую ссылку.');
    check(typeof password==='string'&&password.length>=12&&password.length<=160,'В пароле должно быть от 12 до 160 символов.');
    const key=digest(code),salt=randomBytes(16).toString('hex');
    const fresh=hash(password,salt).toString('hex');
    const target='(SELECT owner FROM password_resets WHERE digest=? AND expires>?)';
    const at=Date.now();
    const [reset]=await db.batch([
      db.prepare('UPDATE accounts SET password=?,salt=? WHERE owner='+target).bind(fresh,salt,key,at),
      db.prepare('DELETE FROM sessions WHERE owner='+target).bind(key,at),
      db.prepare('DELETE FROM password_resets WHERE digest=?').bind(key)
    ]);
    check(reset.meta.changes,'Ссылка недействительна или уже использована. Запроси новую.');
    return create('')
  }
  const email=str(input.email,254).toLowerCase();
  const password=input.password;
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email),'Проверь адрес почты.');
  check(typeof password==='string' && password.length>=12&&password.length<=160,'В пароле должно быть от 12 до 160 символов.');
  const ip=request.headers.get('cf-connecting-ip');
  if(ip) await limit(db,'ip:'+ip,60);
  await limit(db,'login:'+email,12);
  await db.batch([db.prepare('DELETE FROM attempts WHERE expires<?').bind(now),db.prepare('DELETE FROM sessions WHERE expires<?').bind(now)]);
  let owner='';
  if(op==='register'||op==='addLogin'){
    if(op==='addLogin'){
      const linked=await getChatGPTUser();
      check(linked && linked.email.toLowerCase()===email && !old,'Войди через ChatGPT, чтобы подключить этот способ.',403);
      owner=linked.userId;
    }else{
      // An address is a login identifier, never proof of ownership of an existing account.
      owner='mail:'+crypto.randomUUID();
    }
    const salt=randomBytes(16).toString('hex');
    const result=await db.prepare('INSERT OR IGNORE INTO accounts(owner,email,password,salt,created_at) VALUES (?,?,?,?,?)')
      .bind(owner,email,hash(password,salt).toString('hex'),salt,now).run();
    check(result.meta.changes,'Не получилось создать вход. Если аккаунт уже есть, войди с паролем.',409);
  }else{
    const account=await db.prepare('SELECT owner,password,salt FROM accounts WHERE email=? AND password<>?').bind(email,'!')
      .first<{owner:string;password:string;salt:string}>();
    const derived=hash(password,account?.salt??randomBytes(16).toString('hex'));
    check(account&&timingSafeEqual(derived,Buffer.from(account.password,'hex')),'Проверь почту и пароль.',401);
    owner=account.owner;
  }
  const token=await startSession(db,owner,old,[
    db.prepare('DELETE FROM attempts WHERE key=?').bind(digest('login:'+email)),
  ]);
  return create(token);
}
