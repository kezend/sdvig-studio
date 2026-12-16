"use client";
import {useRef,useState} from 'react';
import {Check,CodeXml,Copy} from 'lucide-react';
import {aspectNames,flights,localFile,localLinks,skins} from '@/lib/embed.mjs';
import type {Player} from '@/lib/share';
import {Select,Tint} from './Workshop';
import c from './Editor.module.css';
import w from './Workshop.module.css';

export function Embed({title,pages,here}:{title:string;pages:number;here:number}){
 const [p,edit]=useState<Player>({}),[copied,confirm]=useState(''),[error,fail]=useState(false);
 const field=useRef<HTMLTextAreaElement>(null);
 const {embed}=localLinks(title,p);
 const change=(v:Player)=>{edit({...p,...v});fail(false)};
 async function copy(){
  fail(false);
  try{await navigator.clipboard.writeText(embed)}
  catch{
   if(field.current?.value!==embed)return;
   field.current.focus();field.current.select();
   try{if(!document.execCommand('copy'))throw Error()}
   catch{fail(true);return}
  }
  confirm(embed)
 }
 return <section className={c.settings}><details className={w.fold}>
  <summary><span><CodeXml size={16}/> Плеер для сайта</span></summary>
  <Select name="Начало" value={String(p.page||0)} choices={{0:'Как в книге',...Object.fromEntries(Array.from({length:pages},(_,i)=>[i+1,'Стр. '+(i+1)+(here===i+1?' · сейчас':'')]))}} change={v=>change({page:Number(v)})}/>
  <Select name="Открыть в режиме" value={p.stage||''} choices={{'':p.page?'Студия':'Как в книге',binding:'Обложка',studio:'Студия',reading:'Чтение',flight:'Полёт',show:'Показ'}} change={v=>change({stage:v as Player['stage']})}/>
  {p.stage==='flight'&&<Select name="Стартовый разлёт" value={p.flight||''} choices={{'':'Разворот',...flights}} change={flight=>change({flight})}/>}
  <Select name="Размер окна" value={p.aspect||'book'} choices={aspectNames} change={v=>change({aspect:v as Player['aspect']})}/>
  <Select name="Меню плеера" value={p.skin||'glass'} choices={skins} change={skin=>change({skin})}/>
  <Tint name="Акцент плеера" value={p.accent||'#e73119'} change={accent=>change({accent})}/>
  <label className={c.check}><input type="checkbox" checked={!!p.hideMenu} onChange={e=>change({hideMenu:e.target.checked})}/>Скрыть меню при открытии</label>
  <p className={c.note}>Скачай HTML книги и положи файл «{localFile(title)}» рядом со страницей сайта. Вставь код в нужное место на странице.</p>
  <textarea className={w.snippet} readOnly ref={field} onFocus={e=>e.currentTarget.select()} aria-label="HTML-код для сайта" value={embed}/>
  <button className={c.try} onClick={copy} aria-live="polite">{copied===embed?<><Check size={16}/>Скопировано</>:<><Copy size={16}/>Скопировать код</>}</button>
  {error&&<p role="alert" className={c.note}>Скопируй выделенный код вручную.</p>}
 </details></section>
}
