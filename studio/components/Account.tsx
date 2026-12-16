"use client";
import {clearPending} from '@/lib/queue';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {Box, Eye, EyeOff, Check, LogOut} from 'lucide-react';
import Site,{demoBinding,useSiteReady} from './Site';
import AuthorBanner from './AuthorBanner';
import type {Author} from '@/lib/studio';
import {action} from '@/lib/client';
import s from './Account.module.css';

type Props={initialSignup?:boolean;recovery?:boolean;initial?:Author|null;account?:string;canAdd?:boolean;chat?:string;next?:string;providers?:('google'|'apple')[];providerError?:boolean};
const empty:Author={handle:'',name:'',bio:'',color:'#e73119',visible:false};
function LoginForm({initialSignup,recovery,next='/',chat,account,providers=[],providerError}:Props){
 const [mode,setMode]=useState<'login'|'forgot'|'reset'>('login');
 const [code,setCode]=useState(''),[note,setNote]=useState('');
 useEffect(()=>{
  if(!recovery||account)return;
  function readCode(){
   const match=location.hash.match(/^#reset=([a-f0-9]{64})$/);
   if(match){setCode(match[1]);setMode('reset');history.replaceState(null,'',location.pathname)}
  }
  window.addEventListener('hashchange',readCode);
  const id=requestAnimationFrame(readCode);
  return ()=>{window.removeEventListener('hashchange',readCode);cancelAnimationFrame(id)}
 },[account,recovery]);
 const ready=useSiteReady();
 const [signup,setSignup]=useState(!!account||!!initialSignup);
 const uploading=next==='/?upload=1';
 const alternate=signup?'/login'+(uploading?'?upload=1':''):'/login?signup=1'+(uploading?'&upload=1':'');
 const [show,reveal]=useState(false);
 const [error,setError]=useState('');
 const [busy,wait]=useState(false);
 async function enter(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  wait(true);setError('');
  const info=new FormData(e.currentTarget);
  try{
    if(mode!=='login'){
      await action(mode==='forgot'?'forgot':'resetPassword',{code,email:info.get('email'),password:info.get('password')});
      setNote(mode==='forgot'?'Если у аккаунта есть пароль, вы получите письмо со ссылкой. Она действует 15 минут.':'Пароль обновлён. Войдите с новым паролем.');
      setCode('');setMode('login');setSignup(false);wait(false);return
    }
    await action(account?'addLogin':signup?'register':'login',{email:info.get('email'),password:info.get('password')});
    location.assign(next);
  }catch(err){setError((err as Error).message);wait(false)}
 }
 if(mode!=='login')return <form key={mode} method="post" className={s.form} onSubmit={enter}>
  <h1>{mode==='forgot'?'Восстановить пароль':'Новый пароль'}</h1>
  {mode==='forgot'?<label>Почта<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>:<label>Пароль<input type="password" name="password" autoComplete="new-password" required minLength={12} maxLength={160} placeholder="От 12 символов"/></label>}
  {error&&<div role="alert">{error}</div>}
  <button className={s.primary} disabled={!ready||busy}>{mode==='forgot'?'Отправить ссылку':'Сохранить пароль'}</button>
  <button type="button" className={s.textButton} onClick={()=>{setMode('login');setError('')}}>Вернуться ко входу</button>
 </form>
 return <form key="login" method="post" className={s.form} onSubmit={enter}>
    {account?<h2>Вход по почте</h2>:<h1>{signup?'Создать аккаунт':'Войти в студию'}</h1>}
    {note&&<p role="status">{note}</p>}
    <p>{account?'Задайте пароль для входа в этот же кабинет. Все книги останутся на месте.':
      signup?recovery?'Укажите почту для входа и восстановления доступа.':'Почта нужна для входа. Сохраните пароль, восстановление по почте пока недоступно.':
      uploading?'После входа сразу откроется загрузка PDF. Первая версия книги сохранится в черновиках.':
      <>Войдите, чтобы создавать и редактировать книги. Читать <a href="/catalog">издания из каталога</a> можно без входа.</>}</p>
    {providerError&&!signup&&!error&&<div role="alert">Не удалось завершить вход. Попробуйте ещё раз.</div>}
    <label>Почта<input autoComplete="email" name="email" type="email" maxLength={254} required readOnly={!!account} defaultValue={account} placeholder="name@example.com"/></label>
    <div><label htmlFor="login-password">Пароль</label><span className={s.password}>
       <input id="login-password" type={show?'text':'password'} name="password" autoComplete={signup?'new-password':'current-password'} required minLength={12} maxLength={160} placeholder="От 12 символов"/>
       <button type="button" disabled={!ready} aria-pressed={show} aria-label={show?'Скрыть пароль':'Показать пароль'} onClick={()=>reveal(!show)}>{show?<EyeOff size={19}/>:<Eye size={19}/>}</button>
    </span></div>
    {error&&<div role="alert">{error}</div>}
    <button className={s.primary} disabled={!ready||busy}>{busy?'Подождите…':account?'Подключить вход по почте':signup?'Зарегистрироваться':'Войти'}</button>
    {!account&&<>
      <div className={s.links}>
        <a className={s.textButton} href={alternate} onClick={e=>{
          if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
          e.preventDefault();
          if(busy)return;
          history.replaceState(history.state,"",alternate);
          setSignup(!signup);setError('');setNote('');reveal(false)
        }}>
          {signup?'Уже есть аккаунт? Войти':'Создать аккаунт'}
        </a>
        {recovery&&!signup&&<button type="button" className={s.textButton} disabled={!ready||busy}
          onClick={()=>{setMode('forgot');setError('');setNote('');reveal(false)}}>Забыли пароль?</button>}
      </div>
      {(providers.length>0||chat)&&<>
        <div className={s.divider}>или</div>
        {chat&&<a href={chat} target="_top" className={s.alt}>Продолжить через ChatGPT</a>}
        {providers.map(name=><a key={name} href={'/auth/'+name+'/begin'+(uploading?'?upload=1':'')} target="_top" className={s.alt}>
          Продолжить через {name==='google'?'Google':'Apple'}
        </a>)}
        <p className={s.hint}>Чтобы вернуться к своим книгам, выберите тот же способ входа. Новый аккаунт получит отдельную библиотеку.</p>
      </>}
    </>}
  </form>
}
export function SignOut({next}:{next:string}){
 const ready=useSiteReady();
 const [err,setError]=useState(false);
 const [busy,wait]=useState(false);
 return <Site page="account" signedIn><main className={s.center}><div className={s.form}>
  <h1>Выйти из студии?</h1><p>Копии незавершённых загрузок в этом браузере удалятся. Уже переданные файлы останутся в кабинете.</p>
  <button className={s.primary} disabled={!ready||busy} onClick={async()=>{if(busy)return;wait(true);try{await action('logout',{});await clearPending();location.replace(next)}catch{setError(true);wait(false)}}}><LogOut size={18}/>{busy?'Выходим…':'Выйти'}</button>
  <Link className={s.textButton} href="/" prefetch={false}>Остаться</Link>{err&&<div role="alert">Не удалось выйти. Попробуйте ещё раз.</div>}
 </div></main></Site>
}
export default function Account({initialSignup,recovery,initial,account,canAdd,chat,next,providers,providerError}:Props){
 const ready=useSiteReady();
 const [persisted,keep]=useState(initial||null);
 const [profile,set]=useState<Author>(initial||empty);
 const [error,fail]=useState('');
 const [saved,done]=useState(false);
 const [busy,pending]=useState(false);
 function change(part:Partial<Author>){set(p=>({...p,...part}));done(false);fail('')}
 async function save(e:React.FormEvent){
   e.preventDefault();if(busy)return;
   pending(true);fail('');
   try{
     const result=await action<{profile:Author}>('profile',profile);
     keep(result.profile);set(result.profile);done(true);
   }catch(err){fail((err as Error).message)}finally{pending(false)}
 }
 if(!account)return <Site page="login"><main className={s.grid}>
   <LoginForm initialSignup={initialSignup} recovery={recovery} chat={chat} next={next} providers={providers} providerError={providerError}/>
   <a className={s.art} href={demoBinding} target="_blank" rel="noopener noreferrer">
     <img alt="Бумага и открытый шов переплёта" width="2240" height="1400" src="/demo/binding.jpg"/>
     <span><Box size={18}/>Рассмотреть переплёт</span>
   </a>
 </main></Site>
 return <Site page="account" signedIn><main className={s.grid}>
   <div><form className={s.form} method="post" onSubmit={save}>
    <h1>Профиль автора</h1>
    <p>Читатели увидят только эти данные и книги, которые вы добавите в каталог.</p>
    <label>Имя или псевдоним<input disabled={!ready} maxLength={60} value={profile.name} onChange={e=>change({name:e.target.value})} required/></label>
    <label>Адрес профиля<input disabled={!ready} placeholder="your-name" pattern="[a-z0-9][a-z0-9_\-]{2,31}" title="От 3 до 32 символов, латиница, цифры, дефис или подчёркивание" required minLength={3} maxLength={32} readOnly={!!persisted} value={profile.handle} onChange={e=>change({handle:e.target.value.toLowerCase()})}/></label>
    <p className={s.hint}>/author/{profile.handle||'your-name'} · {persisted?'Адрес закреплён за профилем.':'После сохранения адрес нельзя изменить.'}</p>
    <label>О себе<textarea disabled={!ready} rows={3} maxLength={280} value={profile.bio} onChange={e=>change({bio:e.target.value})}/></label>
    <div className={s.color} role="group" aria-label="Цвет профиля"><span>Цвет профиля</span>{['#e73119','#252422','#4138bd','#2c5948','#8e265c'].map((color,i)=><button disabled={!ready} type="button" aria-label={['Красный','Графитовый','Синий','Зелёный','Бордовый'][i]} aria-pressed={color===profile.color} key={color} style={{background:color}} onClick={()=>change({color})}>{profile.color===color&&<Check size={17}/>}</button>)}</div>
    <label className={s.checkbox}><input disabled={!ready} type="checkbox" checked={profile.visible} onChange={e=>change({visible:e.target.checked})}/>Открыть профиль для читателей</label>
    {persisted?.visible&&!profile.visible&&<p>Книги исчезнут из каталога. Прямые ссылки продолжат работать. При повторной публикации профиля добавьте книги заново.</p>}
    {error&&<div role="alert">{error}</div>}
    <button className={s.primary} disabled={!ready||busy}>{busy?'Сохраняем…':saved?'Сохранено':'Сохранить профиль'}</button>
    {saved&&<Link className={s.alt} href="/" prefetch={false}>К моим книгам</Link>}
   </form>
   {canAdd&&<details className={s.extra}><summary>Добавить вход по почте</summary><LoginForm account={account} next="/profile"/></details>}
   </div>
   <aside className={s.preview}>
     <h2>Как вас увидят читатели</h2>
     <AuthorBanner profile={profile} preview>
       {persisted?.visible&&<a href={'/author/'+persisted.handle} target="_blank" rel="noopener noreferrer">Открыть профиль</a>}
     </AuthorBanner>
   </aside>
 </main></Site>
}
