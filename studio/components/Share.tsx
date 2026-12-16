"use client";

import {useEffect,useMemo,useRef,useState} from 'react';
import {Check,ChevronDown,CodeXml,Copy,Download,ExternalLink,Link2,LockKeyhole,QrCode,Share as ShareIcon,Timer,X} from 'lucide-react';
import {aspectNames,flights,skins} from '../lib/embed.mjs';
import {publicationLinks,qrImage,type Player} from '../lib/share';
import {action} from '../lib/client';
import type {Book} from '../lib/studio';
import {githubLink,githubLinks} from '../lib/github.mjs';
import {planRows} from '../reader-src/routes.mjs';
import {compactLayout} from '../reader-src/pdf-layout.mjs';
import {TeamPanel} from './Team';
import styles from './Share.module.css';

type Props={book:Book;publicAccess:boolean;onChange:(book:Book)=>void;onClose:()=>void};
type Access={locked:boolean;revision:number;download:boolean;links:{id:string;expires:number}[];split:boolean[];pages:number};
type Tab='send'|'access'|'team';
type Mode='link'|'qr'|'embed';
type PolicyChange=(payload:Record<string,unknown>)=>Promise<boolean>;
const relativeTime=(time:number)=>new Date(time).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});

function Select({label,value,options,change}:{label:string;value:string;options:Record<string,string>;change:(v:string)=>void}){
 return <label className={styles.select}><span>{label}</span>
   <span><select aria-label={label} value={value} onChange={e=>change(e.currentTarget.value)}>
    {Object.entries(options).map(([v,name])=><option key={v} value={v}>{name}</option>)}
   </select><ChevronDown size={16}/></span></label>
}
function currentSpread(id:string){
 try{return Number(sessionStorage.getItem('sdvig-spread:'+id))||0}catch{return 0}
}

function Distribution({book,rules,chooseAccess,active,selectLink}:{book:Book;rules:Access;chooseAccess:()=>void;active:string;selectLink:(s:string)=>void}){
 const field=useRef<HTMLTextAreaElement>(null);
 const [mode,setMode]=useState<Mode>('link');
 const [copied,setCopied]=useState(''),[error,setError]=useState('');
 const [page,go]=useState(0),[stage,view]=useState<Player['stage']>();
 const [flight,formation]=useState(''),[skin,theme]=useState('glass'),[accent,color]=useState('');
 const [aspect,resize]=useState<Player['aspect']>('book'),[hideMenu,menu]=useState(false);
 const rows=useMemo(()=>planRows(rules.pages,false,compactLayout(rules.split)) as number[][],[rules]);
 const here=rows.find(row=>row.includes(currentSpread(book.id)))?.[0]||0;
 const link=rules.links.find(l=>l.id===active);
 const token=link?.id||book.token!;
 const code=mode==='embed';
 const folio=page;
 const [useGithub,chooseGithub]=useState(githubLinks);
 const {url:direct,embed}=publicationLinks(typeof window==='undefined'?'':window.location.origin,token,{page:folio,...(code?{stage,aspect,hideMenu,flight,skin,accent}:{})});
 const url=useGithub&&!code&&!rules.locked?githubLink(token,folio):direct;
 const svg=mode==='qr'?qrImage(url):'';
 const text=code?embed:url;
 useEffect(()=>{
  if(!copied)return;
  const timer=setTimeout(()=>setCopied(''),2000);
  return ()=>clearTimeout(timer)
 },[copied]);
 async function copy(){
  setError('');
  try{await navigator.clipboard.writeText(text)}
  catch{
   if(field.current?.value!==text)return;
   field.current.focus();field.current.select();
   try{if(!document.execCommand('copy'))throw Error()}
   catch{setError('Скопируй выделенный текст вручную.');return}
  }
  setCopied(text)
 }
 async function share(){
  setError('');
  try{await navigator.share({url})}
  catch(reason){if(reason instanceof Error&&reason.name==='AbortError')return;setError('Скопируй ссылку и отправь её вручную.')}
 }
 return <section className={styles.distribution} aria-label="Поделиться книгой">
  <div className={styles.switcher}>
   <div role="group" aria-label="Формат">
    <button aria-pressed={mode==='link'} onClick={()=>setMode('link')}><Link2 size={16}/>Ссылка</button>
    <button aria-pressed={mode==='qr'} onClick={()=>{setMode('qr');if(!page&&here)go(here)}}><QrCode size={16}/>QR-код</button>
    <button aria-pressed={code} onClick={()=>setMode('embed')}><CodeXml size={16}/>На сайт</button>
   </div>
   <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Открыть опубликованную книгу">Открыть<ExternalLink size={16}/></a>
  </div>
  {rules.links.length>0&&<Select label="Срок доступа" value={token} change={selectLink} options={{[book.token!]:'Постоянная ссылка',...Object.fromEntries(rules.links.map(l=>[l.id,'До '+relativeTime(l.expires)+' · '+l.id.slice(0,4)]))}}/>}
  {!code&&!rules.locked&&<Select label="Адрес" value={useGithub?'github':'studio'} change={v=>chooseGithub(v==='github')} options={{studio:'Сдвиг',github:'GitHub Pages'}}/>}
  <Select label="Начало" value={String(folio)} change={v=>go(Number(v))} options={{'0':'Как в книге',...Object.fromEntries(rows.map(row=>[row[0],row.join(' – ')+(row[0]===here?' · текущий':'')]))}}/>
  {code&&<>
   <Select label="Открыть в режиме" value={stage||''} change={v=>view(v as Player['stage']||undefined)} options={{'':folio?'Студия':'Как в книге',...(folio&&stage!=='studio'?{}:{studio:'Студия'}),binding:'Обложка',reading:'Чтение',flight:'Полёт',show:'Показ'}}/>
   {stage==='flight'&&<Select label="Стартовый разлёт" value={flight} change={formation} options={{'':'Разворот',...flights}}/>}
   <Select label="Размер окна" value={aspect||'book'} change={v=>resize(v as Player['aspect'])} options={aspectNames}/>
   <Select label="Меню плеера" value={skin} change={theme} options={skins}/>
   <label className={styles.tint}>Акцент плеера<input type="color" value={accent||'#e73119'} onChange={e=>color(e.target.value)}/></label>
   <label className={styles.check}><input type="checkbox" checked={hideMenu} onChange={e=>menu(e.target.checked)}/>Скрыть меню при открытии</label>
   {stage==='show'&&<p>Показ начинается с первой сцены авторского сценария.</p>}
  </>}
  {mode==='qr'&&<div className={styles.qr}><img src={svg} alt="QR-код ссылки на книгу" width="220" height="220"/>
   <a download={'sdvig'+(folio?'-'+folio:'')+'.svg'} href={svg}><Download size={16}/>Скачать SVG для печати</a></div>}
  {link&&<p className={styles.emphasis}>Ссылка действует до {relativeTime(link.expires)}. Вместе с ней перестанут работать её QR-код и плеер.</p>}
  <textarea readOnly spellCheck={false} ref={field} aria-label={code?'HTML-код для сайта':'Ссылка на книгу'} className={code?styles.code:styles.url} value={text} onFocus={e=>e.currentTarget.select()}/>
  {code&&<p>Вставь код в HTML-блок сайта. Плеер подстроится под ширину блока.</p>}
  <div className={styles.actions}>
   <button onClick={copy} className={styles.primary} aria-live="polite">
    {copied===text?<><Check size={17}/>Скопировано</>:<><Copy size={17}/>{code?'Скопировать код':'Скопировать ссылку'}</>}
   </button>
   {!code&&typeof navigator!=='undefined'&&typeof navigator.share==='function'&&<button className={styles.secondary} onClick={share}><ShareIcon size={17}/>Поделиться</button>}
  </div>
  <button className={styles.shortcut} onClick={chooseAccess}><Timer size={16}/>Создать временную ссылку</button>
  {error&&<p role="alert">{error}</p>}
 </section>
}

function AccessSettings({rules,book,apply,pending,pick}:{rules:Access;book:Book;apply:PolicyChange;pending:boolean;pick:(id:string)=>void}){
 const [password,write]=useState(''),[hours,setHours]=useState('24');
 const [success,notice]=useState('');
 const [confirm,approve]=useState('');
 const live=!!book.token;
 const locked=rules.locked;
 async function save(){
  notice('');
  if(await apply({action:'setPassword',password})){write('');notice(locked?'Пароль обновлён.':'Пароль установлен.')}
 }
 return <>
  <section className={styles.card}>
   <strong><LockKeyhole size={17}/>{locked?'Вход по паролю':'Пароль для читателей'}</strong>
   <p>{locked?'Пароль нужен для всех ссылок и встроенных плееров.':book.listed?'При установке пароля книга уйдёт из каталога.':'Один пароль для всех ссылок. Передай его читателям отдельно.'}</p>
   <form onSubmit={e=>{e.preventDefault();void save()}}>
    <input type="password" autoComplete="new-password" aria-label="Пароль для чтения" placeholder={locked?'Новый пароль':'Минимум 8 символов'} value={password} minLength={8} maxLength={160} onChange={e=>{write(e.target.value);notice('')}}/>
    <button disabled={pending||password.trim().length<8}>{locked?'Изменить':'Установить'}</button>
   </form>
   {locked&&(confirm==='off'?<div className={styles.confirm}><p>Все действующие ссылки откроются без пароля.</p>
    <button onClick={()=>approve('')}>Отмена</button>
    <button disabled={pending} onClick={async()=>{if(await apply({action:'removePassword'})){approve('');notice('Пароль снят.');write('')}}}>Подтвердить</button>
   </div>:<button className={styles.shortcut} onClick={()=>approve('off')}>Снять пароль</button>)}
   {success&&<p role="status">{success}</p>}
  </section>
  {live?<><section className={styles.card}>
   <strong><Timer size={17}/>Временные ссылки</strong>
   <p>Для каждой ссылки свой срок. Постоянная ссылка продолжит работать.</p>
   <Select label="Срок" value={hours} change={setHours} options={{'1':'1 час','24':'Сутки','72':'3 дня','168':'Неделя','720':'30 дней'}}/>
   <button className={styles.wide} disabled={pending} onClick={()=>apply({action:'link',hours:+hours})}>Создать ссылку</button>
   {rules.links.map(l=><div key={l.id} className={styles.linkRow}>
    <button onClick={()=>pick(l.id)} title="Выбрать ссылку">До {relativeTime(l.expires)} · {l.id.slice(0,4)}</button>
    <button aria-label={'Отозвать ссылку '+l.id.slice(0,4)} disabled={pending} onClick={()=>apply({action:'revoke',link:l.id})}>Отозвать</button>
   </div>)}
  </section>
  <section className={styles.card}>
   <strong><Download size={17}/>Оригинал PDF</strong>
   <p>Разрешение действует только для опубликованной версии этого файла.</p>
   {confirm==='download'?<div className={styles.confirm}><p>Читатели смогут сохранить исходный PDF со всеми данными файла. Сохранённые копии останутся у них и после отзыва доступа.</p>
    <button onClick={()=>approve('')}>Отмена</button>
    <button disabled={pending} onClick={async()=>{if(await apply({action:'download',enabled:true}))approve('')}}>Разрешить</button>
   </div>:<button disabled={pending} className={styles.wide} onClick={()=>rules.download?apply({action:'download',enabled:false}):approve('download')}>{rules.download?'Запретить скачивание':'Разрешить скачивание'}</button>}
  </section></>:<p className={styles.hint}>Временные ссылки и скачивание PDF станут доступны после публикации.</p>}
 </>
}

export default function Share({book,publicAccess,onChange,onClose}:Props) {
 const dialog=useRef<HTMLDialogElement>(null),cancel=useRef<HTMLButtonElement>(null);
 const [confirm,setConfirm]=useState(false),[pending,setPending]=useState(false);
 const [error,setError]=useState(''),[access,saveAccess]=useState<{key:string;rules:Access}|null>(null);
 const [tab,display]=useState<Tab>(book.role?'team':'send');
 const [active,selectLink]=useState('');
 const live=book.liveVersionId&&book.token;
 const changed=live&&(book.dirty||book.liveVersionId!==book.versionId);
 const accessKey=JSON.stringify([book.id,live,book.liveVersionId]);
 const rules=access?.key===accessKey?access.rules:null;
 useEffect(()=>{
  const modal=dialog.current!,overflow=document.body.style.overflow;
  document.body.style.overflow='hidden';modal.showModal();
  return ()=>{modal.close();document.body.style.overflow=overflow}
 },[]);
 useEffect(()=>{
  if(book.role)return;
  let ignore=false;
  fetch('/api?op=access&bookId='+encodeURIComponent(book.id),{cache:'no-store'}).then(async response=>{
   const data=await response.json() as Access&{error?:string};
   if(!response.ok)throw Error(data.error||'Не удалось проверить доступ.');
   if(!ignore)saveAccess({key:accessKey,rules:data})
  }).catch(reason=>{if(!ignore)setError(reason.message||'Проверь соединение.')});
  return ()=>{ignore=true}
 },[book.id,book.role,accessKey]);
 useEffect(()=>{if(confirm)cancel.current?.focus()},[confirm]);
 useEffect(()=>{dialog.current?.scrollTo(0,0)},[tab,confirm]);
 function dismiss(){
  if(pending)return;
  if(confirm){setConfirm(false);setError('')}else onClose()
 }
 function pick(id:string){selectLink(id);display('send')}
 async function apply(data:Record<string,unknown>){
  if(pending||!rules)return false;
  setPending(true);setError('');
  try{
   const result=await action<{book:Book;access:Access;created?:string}>('access',{...data,revision:rules.revision,bookId:book.id,updatedAt:book.updatedAt});
   saveAccess({key:accessKey,rules:result.access});onChange(result.book);
   if(result.created)pick(result.created);
   if(data.action==='revoke'&&data.link===active)selectLink('');
   return true
  }catch(reason){setError(reason instanceof Error?reason.message:'Проверь подключение.');return false}
  finally{setPending(false)}
 }
 async function update(op:'publish'|'unpublish'|'listing'){
  if(pending)return;
  setPending(true);setError('');
  try{
   const data=await action<{book:Book}>(op,{bookId:book.id,versionId:book.versionId,updatedAt:book.updatedAt,listed:!book.listed});
   if(op==='unpublish')selectLink('');
   setConfirm(false);onChange(data.book)
  }catch(reason){setError(reason instanceof Error?reason.message:'Не удалось проверить результат. Обнови страницу.')}
  finally{setPending(false)}
 }
 const title=confirm?'Снять с публикации?':book.title;
 return <dialog className={styles.dialog} ref={dialog} aria-labelledby="publication-title" aria-busy={pending}
   onCancel={e=>{e.preventDefault();dismiss()}} onPointerDown={e=>{if(e.target===e.currentTarget)dismiss()}}>
  <div className={styles.body}>
   <header className={styles.header}>
    <span className={styles.status} data-live={!!live} role="status">{book.role?'Совместный проект':live?'Опубликовано':'Черновик'}</span>
    <button aria-label="Закрыть" disabled={pending} onClick={onClose}><X size={20}/></button>
   </header>
   <h2 id="publication-title">{title}</h2>
   {confirm?<><p>Книга останется в черновиках. Прежние ссылки, плееры и QR-коды перестанут работать.</p>
    <div className={styles.actions}>
     <button className={styles.secondary} ref={cancel} disabled={pending} onClick={dismiss}>Отмена</button>
     <button className={styles.accent} disabled={pending} onClick={()=>update('unpublish')}>{pending?'Снимаем…':'Снять с публикации'}</button>
    </div>
   </>:<>
    {!book.role&&<div className={styles.tabs} role="group" aria-label="Публикация и совместная работа">
     {(['send','access','team'] as Tab[]).map((id,i)=><button key={id} disabled={pending} aria-pressed={tab===id} onClick={()=>{display(id);setError('')}}>{['Публикация','Доступ','Команда'][i]}</button>)}
    </div>}
    {tab==='team'?<TeamPanel book={book}/>:rules?tab==='access'?
     <AccessSettings {...{book,rules,pending,pick,apply}}/>:<>
     <p className={styles.hint}>{!publicAccess?'Книга доступна только участникам сайта.':rules.locked?
      'Открыть книгу по ссылке можно только с паролем.':live?'Книгу может открыть каждый, у кого есть ссылка.':'После публикации книгу увидят все, у кого есть ссылка. Чтобы установить пароль, открой «Доступ».'}</p>
     {(!live||changed)&&<section className={changed?styles.changes:undefined}>
      {changed&&<p>По ссылке открывается прежняя версия. При обновлении адрес останется тем же.</p>}
      <div className={styles.actions}>
       <a className={styles.secondary} href={'/reader/index.html?preview='+encodeURIComponent(book.id)} target="_blank" rel="noopener noreferrer">{changed?'Черновик':'Предпросмотр'}<ExternalLink size={16}/></a>
       <button className={styles.accent} disabled={pending} onClick={()=>update('publish')}>{pending?'Публикуем…':changed?'Обновить публикацию':'Опубликовать'}</button>
      </div>
     </section>}
     {live&&<>
      <Distribution key={live} {...{book,rules,active,selectLink}} chooseAccess={()=>display('access')}/>
      {!rules.locked&&<div className={styles.catalog}>
       <div><strong>{book.listed?'Книга в каталоге':'Только по ссылке'}</strong>
        <p>{book.listed?'Книга видна в поиске и профиле автора.':'Для каталога нужен открытый профиль автора.'}</p>
       </div>
       <button disabled={pending} role="switch" aria-label="Показывать в каталоге" aria-checked={book.listed} onClick={()=>update('listing')}><span/></button>
       <a href="/profile" target="_blank" rel="noopener noreferrer">Профиль автора</a>
       {book.listed&&<a href="/catalog" target="_blank" rel="noopener noreferrer">Каталог</a>}
      </div>}
      <button className={styles.revoke} disabled={pending} onClick={()=>{setError('');setConfirm(true)}}>Снять с публикации</button>
     </>}
    </>:!error&&<p role="status">Проверяем доступ…</p>}
   </>}
   {error&&<p className={styles.problem} role="alert">{error}</p>}
  </div>
 </dialog>
}
