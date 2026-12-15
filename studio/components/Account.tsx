"use client";
import {clearPending} from '@/lib/queue';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {BookOpen, Eye, EyeOff, Check, ChevronLeft, LogOut} from 'lucide-react';
import type {Author} from '@/lib/studio';
import {action} from '@/lib/client';
import s from './Account.module.css';

type Props={recovery?:boolean;initial?:Author|null;account?:string;canAdd?:boolean;chat?:string;next?:string;providers?:('google'|'apple')[];providerError?:boolean};
const empty:Author={handle:'',name:'',bio:'',color:'#e73119',visible:false};
function Nav(){
  return <nav className={s.nav}><Link href="/" prefetch={false}><ChevronLeft size={17}/> Сдвиг</Link><a href="/catalog"><BookOpen size={17}/>Каталог</a></nav>
}
function LoginForm({recovery,next='/',chat,account,providers=[],providerError}:Props){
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
 const [signup,setSignup]=useState(!!account);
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
      setNote(mode==='forgot'?'Если для этой почты есть пароль, ссылка придёт на неё. Она действует 15 минут.':'Пароль обновлён. Войди с новым паролем.');
      setCode('');setMode('login');setSignup(false);wait(false);return
    }
    await action(account?'addLogin':signup?'register':'login',{email:info.get('email'),password:info.get('password')});
    location.assign(next);
  }catch(err){setError((err as Error).message);wait(false)}
 }
 if(mode!=='login')return <form key={mode} className={s.form} onSubmit={enter}>
  <h1>{mode==='forgot'?'Восстановить пароль':'Новый пароль'}</h1>
  {mode==='forgot'?<label>Почта<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>:<label>Пароль<input type="password" name="password" autoComplete="new-password" required minLength={12} maxLength={160} placeholder="От 12 символов"/></label>}
  {error&&<div role="alert">{error}</div>}
  <button className={s.primary} disabled={busy}>{mode==='forgot'?'Отправить ссылку':'Сохранить пароль'}</button>
  <button type="button" className={s.textButton} onClick={()=>{setMode('login');setError('')}}>Вернуться ко входу</button>
 </form>
 return <form key="login" className={s.form} onSubmit={enter}>
    {note&&<p role="status">{note}</p>}
    <h1>{account?'Вход по почте':signup?'Создать аккаунт':'Войти в студию'}</h1>
    <p>{account?'Добавь пароль для входа в этот же кабинет. Все книги останутся на месте.':signup?recovery?'Укажи свою почту для восстановления доступа.':'Почта служит логином. Подтверждение и сброс пароля по письму пока недоступны. Сохрани пароль.':'Для чтения опубликованных книг вход не нужен.'}</p>
    {providerError&&!error&&<div role="alert">Не удалось завершить вход. Попробуй ещё раз.</div>}
    <label>Почта<input autoComplete="email" name="email" type="email" maxLength={254} required readOnly={!!account} defaultValue={account} placeholder="name@example.com"/></label>
    <label>Пароль<span className={s.password}>
       <input type={show?'text':'password'} name="password" autoComplete={signup?'new-password':'current-password'} required minLength={12} maxLength={160} placeholder="От 12 символов"/>
       <button type="button" aria-label={show?'Скрыть пароль':'Показать пароль'} onClick={()=>reveal(!show)}>{show?<EyeOff size={19}/>:<Eye size={19}/>}</button>
    </span></label>
    {error&&<div role="alert">{error}</div>}
    <button className={s.primary} disabled={busy}>{busy?'Подождите…':account?'Подключить вход по почте':signup?'Зарегистрироваться':'Войти'}</button>
    {recovery&&!account&&!signup&&<button type="button" className={s.textButton} onClick={()=>{setMode('forgot');setError('');setNote('')}}>Забыли пароль?</button>}
    {!account&&<>
      <button type="button" className={s.textButton} onClick={()=>{setSignup(!signup);setError('')}}>{signup?'Уже есть аккаунт? Войти':'Создать аккаунт'}</button>
      {providers.map(name=><a key={name} href={'/auth/'+name+'/begin'+(next==='/?upload=1'?'?upload=1':'')} target="_top" className={s.alt}>Продолжить через {name==='google'?'Google':'Apple'}</a>)}
      {providers.length>0&&<p className={s.hint}>При первом входе через Google или Apple создаётся отдельный кабинет. Чтобы вернуться к книгам, выбери тот же способ входа.</p>}
      {chat&&<a href={chat} target="_top" className={s.alt}>Продолжить через ChatGPT</a>}
      <p className={s.hint}>Уже есть книги через ChatGPT? Войди этим способом и добавь пароль в профиле. Новый аккаунт получит отдельный кабинет.</p>
    </>}
  </form>
}
export function SignOut({next}:{next:string}){
 const [err,setError]=useState(false);
 return <div className={s.wrap}><Nav/><section className={s.center}><div className={s.form}>
  <h1>Выйти из студии?</h1><p className={s.hint}>Копии незавершённых загрузок в этом браузере удалятся. Уже переданные файлы останутся в кабинете.</p>
  <button className={s.primary} onClick={async()=>{try{await action('logout',{});await clearPending();location.replace(next)}catch{setError(true)}}}><LogOut size={18}/>Выйти</button>
  <Link className={s.textButton} href="/" prefetch={false}>Остаться</Link>{err&&<div role="alert">Не удалось выйти. Попробуй ещё раз.</div>}
 </div></section></div>
}
export default function Account({recovery,initial,account,canAdd,chat,next,providers,providerError}:Props){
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
 if(!account)return <div className={s.wrap}><Nav/><main className={s.grid}>
  <div className={s.art} role="img" aria-label="Бумага и открытый шов переплёта"/>
  <LoginForm recovery={recovery} chat={chat} next={next} providers={providers} providerError={providerError}/>
 </main></div>
 return <div className={s.wrap}><Nav/><main className={s.grid}>
   <aside className={s.sample} style={{background:profile.color}}>
     <div className={s.name}>{profile.name||'Имя автора'}</div>
     <p>@{profile.handle||'author'}</p><p>{profile.bio}</p>
     {persisted?.visible&&<a href={'/author/'+persisted.handle} target="_blank" rel="noopener noreferrer">Открыть профиль</a>}
   </aside>
   <div><form className={s.form} onSubmit={save}>
    <h1>Профиль автора</h1>
    <p>Читатели увидят только эти данные и книги, которые ты добавишь в каталог.</p>
    <label>Имя или псевдоним<input maxLength={60} value={profile.name} onChange={e=>change({name:e.target.value})} required/></label>
    <label>Адрес профиля<input placeholder="your-name" pattern="[a-z0-9][a-z0-9_\-]{2,31}" title="От 3 до 32 символов, латиница, цифры, дефис или подчёркивание" required minLength={3} maxLength={32} readOnly={!!persisted} value={profile.handle} onChange={e=>change({handle:e.target.value.toLowerCase()})}/></label>
    <p className={s.hint}>/author/{profile.handle||'your-name'} · После сохранения адрес закрепится за тобой.</p>
    <label>О себе<textarea rows={3} maxLength={280} value={profile.bio} onChange={e=>change({bio:e.target.value})}/></label>
    <div className={s.color}>Цвет профиля{['#e73119','#252422','#4138bd','#2c5948','#8e265c'].map(color=><button type="button" aria-label={'Цвет '+color} aria-pressed={color===profile.color} key={color} style={{background:color}} onClick={()=>change({color})}>{profile.color===color&&<Check size={17}/>}</button>)}</div>
    <label className={s.checkbox}><input type="checkbox" checked={profile.visible} onChange={e=>change({visible:e.target.checked})}/>Открыть профиль для читателей</label>
    {persisted?.visible&&!profile.visible&&<p>Книги исчезнут из каталога. Прямые ссылки продолжат работать. При повторном открытии профиля добавь книги заново.</p>}
    {error&&<div role="alert">{error}</div>}
    <button className={s.primary} disabled={busy}>{busy?'Сохраняем…':saved?'Сохранено':'Сохранить профиль'}</button>
    {saved&&<Link className={s.alt} href="/" prefetch={false}>К моим книгам</Link>}
   </form>
   {canAdd&&<details className={s.extra}><summary>Добавить вход по почте</summary><LoginForm account={account} next="/profile"/></details>}
   </div>
 </main></div>
}
