'use client';
import {useEffect,useRef,useState} from 'react';
import {Check,CheckCircle2,ChevronDown,Copy,MessageCircle,RefreshCw,Trash2,UserPlus,Users,X} from 'lucide-react';
import {action} from '@/lib/client';
import type {Book} from '@/lib/studio';
import {compactLayout} from '../reader-src/pdf-layout.mjs';
import {planRows} from '../reader-src/routes.mjs';
import s from './Team.module.css';

const roles={owner:'Владелец',editor:'Редактор',reviewer:'Рецензент'};
const decisions={approved:'Согласовано',changes:'Есть правки',pending:'Ожидается ответ'};
type Role=keyof typeof roles;
type Guest=Exclude<Role,'owner'>;
type Decision=keyof typeof decisions;
type Member={id:string;name:string;role:Role;me:boolean;pending:number;expires:number;decision:Decision;voted:number};
type Comment={id:number;name:string;role:Role;page:number;body:string;resolved:number;mine:number;earlier:number;posted:number};
type ReviewData={revision:string;versionId:string;updatedAt:number;members:Member[];comments:Comment[];next:number|null};
const date=(v:number)=>new Date(v).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const help={
 reviewer:'Можно листать черновик, комментировать развороты и согласовать макет.',
 editor:'Можно менять название, оформление и показ, обсуждать и согласовывать. Публикует и меняет PDF только владелец.'
};
const pendingKey='studio.invite';
const keyFormat=/^[a-f0-9]{64}$/;
export function JoinInvitation({signedIn}:{signedIn:boolean}){
 const [key,setKey]=useState(''),[name,setName]=useState(''),[role,setRole]=useState<Guest>();
 const [error,setError]=useState(''),[busy,setBusy]=useState(false);
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  function read(){
   let raw=new URLSearchParams(location.hash.slice(1)).get('invite')||'';
   try{
    if(!raw&&signedIn)raw=sessionStorage.getItem(pendingKey)||'';
    if(raw)sessionStorage.removeItem(pendingKey);
   }catch{}
   if(keyFormat.test(raw)){
    history.replaceState(history.state,'',location.pathname+location.search);
    setError('');setRole(undefined);setKey(raw);
   }
  }
  read();window.addEventListener('hashchange',read);
  return ()=>window.removeEventListener('hashchange',read);
 },[signedIn]);
 useEffect(()=>{
  if(!key)return;
  const dialog=ref.current!;
  dialog.showModal();
  let active=true;
  if(signedIn)action<{role:Guest}>('team',{action:'peek',key}).then(v=>{if(active)setRole(v.role)})
   .catch(e=>{if(active)setError(e.message)});
  return ()=>{active=false;dialog.close()};
 },[key,signedIn]);
 async function accept(){
  setError('');setBusy(true);
  try{
   const data=await action<{bookId:string}>('team',{action:'accept',name,key});
   location.replace('/?edit='+data.bookId);
  }catch(e){setError((e as Error).message);setBusy(false)}
 }
 if(!key)return null;
 return <dialog className={s.join} ref={ref} aria-labelledby="teamjoin" onCancel={e=>{e.preventDefault();if(!busy)setKey('')}}>
  <div className={s.box}>
   <div className={s.line}><Users size={24}/><button type="button" aria-label="Закрыть" onClick={()=>setKey('')} disabled={busy}><X size={18}/></button></div>
   <h2 id="teamjoin">Приглашение в команду</h2>
   {!signedIn?<><p>Войди или зарегистрируйся, чтобы присоединиться к работе над книгой.</p>
    <a className={s.primary} href="/login" onClick={()=>{try{sessionStorage.setItem(pendingKey,key)}catch{}}}>Войти в студию</a></>:
    role?<form onSubmit={e=>{e.preventDefault();void accept()}}>
      <strong>{roles[role]}</strong><p>{help[role]}</p>
      <label>Имя для команды<input value={name} onChange={e=>setName(e.target.value)} required maxLength={48} autoComplete="nickname" placeholder="Как тебя подписать?"/></label>
      <button className={s.primary} disabled={busy||!name.trim()}>{busy?'Подключаем…':'Принять и открыть книгу'}</button>
    </form>:!error?<p>Проверяем приглашение…</p>:null}
   {error&&<p role="alert">{error}</p>}
  </div>
 </dialog>;
}

function useTeam(book:Book,query:string){
 const [data,setData]=useState<ReviewData>();
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[network,setNetwork]=useState('');
 const [round,refresh]=useState(0);
 useEffect(()=>{
  let active=true,loading=false;
  const controller=new AbortController();
  async function load(){
   if(loading)return;
   loading=true;
   try{
    const response=await fetch('/api?op=team&bookId='+book.id+query,{signal:controller.signal,cache:'no-store'});
    const result=await response.json() as ReviewData&{error?:string};
    if(!response.ok)throw Error(result.error||'Не удалось открыть обсуждение.');
    if(active){setData(result);setNetwork('')}
   }catch(e){if(active){setData(undefined);setNetwork((e as Error).message)}}
   finally{loading=false}
  }
  void load();
  const tick=()=>{if(!document.hidden)void load()};
  const id=setInterval(tick,20000);
  document.addEventListener('visibilitychange',tick);
  return ()=>{active=false;controller.abort();clearInterval(id);document.removeEventListener('visibilitychange',tick)};
 },[book.id,book.updatedAt,query,round]);
 async function update(payload:Record<string,unknown>,done?:(result:{key:string;id:string})=>void){
  if(busy)return;
  setBusy(true);setError('');
  try{
   const result=await action<{key:string;id:string}>('team',{bookId:book.id,versionId:book.versionId,revision:data?.revision,...payload});
   done?.(result);refresh(x=>x+1);
  }catch(e){setError((e as Error).message);refresh(x=>x+1)}
  finally{setBusy(false)}
 }
 return {data,busy,error:network||error,update,reload:()=>{setError('');refresh(x=>x+1)}};
}

export function TeamPanel({book}:{book:Book}){
 const {data,busy,error,update,reload}=useTeam(book,'&members=1');
 const [role,pick]=useState<Guest>('reviewer'),[label,setLabel]=useState('');
 const [link,setLink]=useState<{id:string;url:string;role:Guest}>(),[copied,setCopy]=useState(false);
 const [confirm,ask]=useState('');
 const guests=data?.members.filter(m=>!m.me)||[];
 const field=useRef<HTMLInputElement>(null);
 const claimed=link&&guests.some(person=>person.id===link.id&&!person.pending);
 function invite(){
  update({action:'invite',role,label},({id,key})=>{
   setLink({id,url:location.origin+'/#invite='+key,role});setLabel('');setCopy(false);
  })
 }
 return <section className={s.box} aria-label="Доступ к черновику">
  <div className={s.line}><strong><Users size={17}/>Команда книги</strong>
    <button type="button" aria-label="Обновить список" onClick={reload}><RefreshCw size={15}/></button>
  </div>
  <div className={s.segment}>
    {(['reviewer','editor'] as const).map(item=><button type="button" key={item} aria-pressed={role===item} onClick={()=>pick(item)}>{roles[item]}</button>)}
  </div>
  <p>{help[role]}</p>
  <input aria-label="Пометка для приглашения" maxLength={48} placeholder="Для кого · необязательно" value={label} onChange={e=>setLabel(e.target.value)}/>
  <button type="button" className={s.primary} disabled={busy} onClick={invite}><UserPlus size={16}/>Создать приглашение</button>
  <p>Передай ссылку одному человеку. Она действует 7 дней до первого принятия. После входа участник получит доступ к черновику до отзыва.</p>
  {claimed&&<p role="status">Приглашение принято.</p>}
  {link&&!claimed&&<div className={s.well}>
    <strong>{roles[link.role]} · ссылка готова</strong>
    <p>Скопируй сейчас. После закрытия окна можно будет только создать новую ссылку.</p>
    <input ref={field} readOnly aria-label="Одноразовая ссылка" value={link.url} onFocus={e=>e.target.select()}/>
    <button type="button" className={s.wide} onClick={async()=>{try{await navigator.clipboard.writeText(link.url);setCopy(true)}catch{field.current?.select()}}}>{copied?<Check size={16}/>:<Copy size={16}/>}{copied?'Скопировано':'Скопировать приглашение'}</button>
  </div>}
  {error&&<p role="alert">{error}</p>}
  {guests.map(m=><div key={m.id} className={s.person}>
    <div><b>{m.name}</b><small>{roles[m.role]}{m.pending?' · до '+date(m.expires):' · в команде'}</small></div>
    {confirm===m.id?<><button type="button" className={s.remove} disabled={busy} onClick={()=>update({action:'revoke',id:m.id},()=>{ask('');if(link?.id===m.id)setLink(undefined)})}>Отозвать</button><button type="button" aria-label="Отмена" onClick={()=>ask('')}><X size={16}/></button></>:
     <button type="button" aria-label={'Отозвать доступ · '+m.name} onClick={()=>ask(m.id)}><X size={16}/></button>}
  </div>)}
 </section>;
}

type ReviewProps={book:Book;visible:number[];goto:(n:number)=>void;pending?:boolean};
export function Review({book,visible,goto,pending=false}:ReviewProps){
 const rows=planRows(book.pages,false,compactLayout(book.split)) as number[][];
 const at=(p:number)=>rows.find(r=>r.includes(p))||[p];
 const spread=at(visible[0]||book.settings.start);
 const page=spread[0];
 const [filter,pick]=useState('here'),[before,setBefore]=useState(0);
 const [notes,setNotes]=useState<Record<number,string>>({});
 const [confirm,setConfirm]=useState('');
 const body=notes[page]||'';
 const query=(filter==='here'?'&page='+page:filter==='open'?'&open=1':'')+(before?'&before='+before:'');
 const {data,busy,error,update,reload}=useTeam(book,query);
 useEffect(()=>{setBefore(0);setConfirm('')},[page,filter]);
 const stale=!!data&&(data.updatedAt!==book.updatedAt||data.versionId!==book.versionId);
 const disabled=!data||busy||stale||pending;
 const members=data?.members.filter(m=>!m.pending)||[];
 const mine=members.find(m=>m.me);
 const approvals=members.filter(m=>m.decision==='approved').length;
 const changes=members.some(m=>m.decision==='changes');
 const status=changes?'Нужны правки':approvals===members.length?'Согласовано':'На согласовании';
 function post(){
  if(!disabled&&body.trim())update({action:'comment',page,body},()=>{
   setNotes(n=>({...n,[page]:''}));setBefore(0);
  })
 }
 return <div className={s.box}>
  <div className={s.line}>
   <strong><MessageCircle size={16}/>Разворот {spread.join('–')}</strong>
   <button type="button" onClick={reload} aria-label="Обновить обсуждение" title="Обновить обсуждение"><RefreshCw size={15}/></button>
  </div>
  {stale&&!pending&&<div className={s.well}><p>Участник изменил макет. Чтобы увидеть актуальную редакцию, обнови книгу.</p>
    <button className={s.wide} onClick={()=>location.reload()}>Обновить книгу</button></div>}
  {pending&&<p>Дождись сохранения макета.</p>}
  {error&&<p role="alert">{error}</p>}
  {data&&!stale&&<details className={s.well}>
   <summary><span><b>{status}</b><small>{approvals} из {members.length} · {date(book.updatedAt)}</small></span><ChevronDown size={16}/></summary>
   <p>Команда согласует весь макет. При изменении PDF или оформления голоса нужно собрать заново.</p>
   {members.map(m=><div className={s.person} key={m.id}>
    <div><b>{m.name}{m.me?' · вы':''}</b><small>{m.role==='owner'?'':roles[m.role]+' · '}{decisions[m.decision]}</small></div>
    {m.decision==='approved'&&<CheckCircle2 size={16}/>}
   </div>)}
   <div className={s.segment}>{(['approved','changes'] as const).map(d=>
    <button key={d} disabled={disabled} aria-pressed={mine?.decision===d} onClick={()=>update({action:'decision',decision:d})}>{d==='approved'?'Согласовать':'Нужны правки'}</button>)}</div>
   {mine?.decision!=='pending'&&<button className={s.wide} disabled={disabled} onClick={()=>update({action:'decision',decision:'pending'})}>Отозвать решение</button>}
  </details>}
  <form onSubmit={e=>{e.preventDefault();post()}}>
   <textarea rows={3} value={body} placeholder="Что поправить на развороте?" aria-label="Комментарий к развороту" maxLength={1500}
    onChange={e=>setNotes(n=>({...n,[page]:e.target.value}))}
    onKeyDown={e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();post()}}}/>
   <button className={s.primary} disabled={disabled||!body.trim()}>Добавить комментарий</button>
  </form>
  <div className={s.segment}>
    {Object.entries({here:'Здесь',all:'Все',open:'Открытые'}).map(([v,label])=><button key={v} onClick={()=>pick(v)} aria-pressed={v===filter}>{label}</button>)}
  </div>
  {before>0&&<button className={s.wide} onClick={()=>setBefore(0)}>К последним</button>}
  {!data&&!error&&<p role="status">Загружаем обсуждение…</p>}
  {data&&!stale&&!data.comments.length&&<p>{filter==='open'?'Открытых комментариев нет.':'Комментариев пока нет.'}</p>}
  {data&&!stale&&data.comments.map(c=><article key={c.id} className={s.well} data-resolved={!!c.resolved}>
   <div className={s.line}>
    <b>{c.name}</b><button type="button" onClick={()=>goto(c.page)}>{at(c.page).join('–')}</button>
   </div>
   <small>{roles[c.role]} · {date(c.posted)}{c.earlier?' · до правок':''}{c.resolved?' · решено':''}</small>
   <p className={s.comment}>{c.body}</p>
   <div className={s.line}>
    {!!c.mine||book.role!=='reviewer'?<button disabled={disabled} onClick={()=>update({action:'resolve',id:c.id,resolved:!c.resolved})}>
     {c.resolved?<><Check size={14}/>Открыть снова</>:'Закрыть'}</button>:<small>{c.resolved?'Решено':'Открыт'}</small>}
    {(!!c.mine||!book.role)&&(confirm===''+c.id?<><button disabled={disabled} className={s.remove} onClick={()=>update({action:'deleteComment',id:c.id})}>Удалить</button>
     <button onClick={()=>setConfirm('')} aria-label="Отмена"><X size={14}/></button></>:<button aria-label="Удалить комментарий" onClick={()=>setConfirm(''+c.id)}><Trash2 size={14}/></button>)}
   </div>
  </article>)}
  {data?.next&&!stale&&<button className={s.wide} onClick={()=>setBefore(data.next!)}>Показать ещё</button>}
  {book.role&&!pending&&(confirm==='leave'?<><p>Вернуться в команду можно по новому приглашению.</p>
   <div className={s.line}><button className={s.remove} disabled={busy} onClick={()=>update({action:'leave'},()=>location.replace('/'))}>Покинуть команду</button>
    <button onClick={()=>setConfirm('')}>Отмена</button></div></>:<button className={s.wide} onClick={()=>setConfirm('leave')}>Покинуть команду</button>)}
 </div>;
}

