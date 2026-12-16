"use client";
import {useEffect,useState} from 'react';
import {Activity,BookOpen,Database,Download,RefreshCw,ShieldCheck} from 'lucide-react';
import {maxPDF,maxSheets,MiB} from '@/lib/upload-plan.mjs';
import type {CatalogItem,OperationsData} from '@/lib/operations';
import css from './Operations.module.css';

const areas:Record<string,string>={reader:'Читалка',activity:'Чтение',studio:'Студия',uploads:'Загрузка',publication:'Публикации',team:'Обсуждения',login:'Вход',other:'Другие'};
const fmt=(n:number)=>n.toLocaleString('ru-RU',{maximumFractionDigits:2});
const time=(n:number)=>new Date(n).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const size=(n:number)=>n<1000?n+' Б':n<1e6?fmt(n/1e3)+' КБ':n<1e9?fmt(n/1e6)+' МБ':fmt(n/1e9)+' ГБ';
const tabs=[{text:'Состояние',icon:Activity},{text:'Каталог',icon:BookOpen},{text:'Хранение',icon:Database}];

async function request<T>(payload:Record<string,unknown>):Promise<T>{
  const res=await fetch('/operations/data',{method:'POST',headers:{'Content-Type':'application/json','X-Studio-Admin':'1'},body:JSON.stringify(payload)});
  const data=await res.json().catch(()=>null) as {error?:string}|null;
  if(!res.ok||!data)throw new Error(data?.error||'Студия не ответила. Обнови страницу.');
  return data as T;
}

function Health({data}:{data:OperationsData}){
 const {traffic,overview}=data;
 const hits=traffic.reduce((s,t)=>s+t.hits,0),elapsed=traffic.reduce((s,t)=>s+t.elapsed,0);
 const slow=traffic.reduce((s,t)=>s+t.slow,0),failures=traffic.reduce((s,t)=>s+(t.status>=500?t.hits:0),0);
 const grouped=Object.entries(areas).map(([key,title])=>{
   const list=traffic.filter(t=>t.area===key);
   const count=list.reduce((s,t)=>s+t.hits,0);
   return {title,count,avg:Math.round(list.reduce((s,t)=>s+t.elapsed,0)/(count||1)),peak:Math.max(0,...list.map(t=>t.peak)),
     bad:list.filter(t=>t.status>=400).sort((a,b)=>b.status-a.status)};
 }).filter(t=>t.count).sort((a,b)=>b.count-a.count);
 return <>
  <div className={css.metrics}>
    {[['Запросы к API',fmt(hits)],['Средний ответ',hits?fmt(Math.round(elapsed/hits))+' мс':'—'],['От секунды',fmt(slow)],['Ошибки сервера',fmt(failures)]].map(([label,value])=>
     <section key={label} className={css.card}><span>{label}</span><strong>{value}</strong></section>)}
  </div>
  <div className={css.columns}>
   <section className={css.card}>
    <h2>Запросы и ошибки</h2>
    <p>{time(data.from)} – {time(data.updated)} · Местное время</p>
    {grouped.length?<div className={css.rows}>{grouped.map(row=>
     <div key={row.title} className={css.service}>
      <div className={css.line}><b>{row.title}</b><span>{fmt(row.count)}</span></div>
      <div className={css.track}><div style={{width:row.count*100/grouped[0].count+'%'}}/></div>
      <div className={css.line}><small>В среднем {fmt(row.avg)} мс · пик {fmt(row.peak)} мс</small>
        {!!row.bad.length&&<small className={css.alert}>{row.bad.map(t=>t.status+' × '+fmt(t.hits)).join(' · ')}</small>}</div>
     </div>)}</div>:<p>Первые данные появятся после обращения к API.</p>}
    <small>Время до ответа сервера. Статические файлы и время отрисовки книги в браузере сюда не входят.</small>
   </section>
   <div className={css.stack}>
    <section className={css.card}><h2>Книги</h2>
     {([['Всего',overview.books],['Версий PDF',overview.versions],['По ссылке',overview.published],['В каталоге',overview.listed],['Снято модератором',overview.held],['В обработке',overview.processing],['Ошибки обработки',overview.failed]] as const).map(([k,v])=>
      <div className={css.line} key={k}><span>{k}</span><b>{fmt(v)}</b></div>)}
    </section>
    <section className={css.card}><h2>Ограничения</h2>
     <p>До 12 новых загрузок за 15 минут на аккаунт. До {maxPDF/MiB} МБ и {maxSheets} листов в одном PDF. На оригиналы каждого аккаунта выделен 1 ГБ.</p>
     <p>До 16 проверок пароля с одного IP за 15 минут. Для одной книги действует лимит в 10 попыток за 10 минут.</p>
    </section>
   </div>
  </div>
 </>
}

function Moderation({data,busy,reload}:{data:OperationsData;busy:boolean;reload:(page:number)=>Promise<void>}){
 const [active,pick]=useState<CatalogItem|null>(null),[reason,edit]=useState(''),[error,fail]=useState(''),[pending,wait]=useState(false);
 const locked=pending||busy;
 async function apply(b:CatalogItem){
   wait(true);fail('');
   try{
     await request({action:b.reason?'release':'hide',id:b.id,changed:b.changed,revision:b.revision,reason});
     pick(null);edit('');await reload(0);
   }catch(e){fail((e as Error).message)}finally{wait(false)}
 }
 return <section className={css.card}>
  <h2>Модерация каталога</h2>
  <p>Снятая книга остаётся доступной по прямой ссылке. После снятия ограничения автор сам решает, вернуть ли её в каталог.</p>
  {!data.catalog.length&&<p>Изданий для проверки пока нет.</p>}
  {data.catalog.map(item=><div key={item.id} className={css.edition}>
   <div className={css.line}><div><small>{item.author} · {time(item.changed)}</small>
    <h3>{item.title}</h3>
    {item.reason&&<p className={css.alert}>Снято · {item.reason}</p>}
   </div>
   <div className={css.actions}>
    {item.link&&<a target="_blank" rel="noopener noreferrer" className={css.pill} href={'/reader/index.html?id='+item.link}>Открыть</a>}
    <button className={css.pill} disabled={locked} onClick={()=>{pick(active?.id===item.id?null:item);edit('');fail('')}}>
     {active?.id===item.id?'Отмена':item.reason?'Снять ограничение':'Снять с витрины'}
    </button>
   </div></div>
   {active?.id===item.id&&<form className={css.reason} onSubmit={e=>{e.preventDefault();void apply(active)}}>
    {active.reason?<p>Автор снова сможет добавить это издание в каталог.</p>:
      <label>Причина для автора<input value={reason} onChange={e=>edit(e.target.value)} maxLength={180} placeholder="Укажи, что нужно исправить"/></label>}
    <button className={css.primary} disabled={locked||(!active.reason&&reason.trim().length<3)}>{active.reason?'Разрешить':'Снять с витрины'}</button>
    {error&&<p role="alert">{error}</p>}
   </form>}
  </div>)}
  {(data.page>0||data.more)&&<div className={css.actions}>
   <button className={css.pill} disabled={locked||data.page<1} onClick={()=>reload(data.page-1)}>Назад</button>
   <span>{data.page+1}</span><button className={css.pill} disabled={locked||!data.more} onClick={()=>reload(data.page+1)}>Дальше</button>
  </div>}
 </section>
}

function Storage({data}:{data:OperationsData}){
 const [usage,measure]=useState<number|null>(null);
 const [scan,status]=useState(''),[save,progress]=useState(''),[error,fail]=useState(''),[done,success]=useState('');
 const [prices,setPrices]=useState(['','','']);
 const [unit,setUnit]=useState('₽');
 const bytes=usage??data.overview.pdfBytes;
 const hits=data.traffic.reduce((n,t)=>n+t.hits,0);
 const estimate=Number(prices[0])*bytes/1e9+Number(prices[1])*hits*30/1e6+Number(prices[2]);
 async function scanBucket(){
  fail('');status('Считаем объём…');
  try{
   let cursor:string|null=null,sum=0,total=0;
   do{
    const part:{bytes:number;count:number;cursor:string|null}=await request({action:'measure',cursor});
    cursor=part.cursor;sum+=part.bytes;total+=part.count;
    status('Проверено '+fmt(total)+' файлов');
   }while(cursor);
   measure(sum);
  }catch(e){fail((e as Error).message)}finally{status('')}
 }
 async function backup(){
  fail('');success('');progress('Подготовка…');
  try{
   const parts:BlobPart[]=['-- Sdvig · '+new Date().toISOString()+'\n-- Empty migrated SQLite database only. Media files are separate.\nPRAGMA foreign_keys=ON;\nBEGIN IMMEDIATE;\n'];
   type Cursor={table:number;after:number;revision?:string};
   let next:Cursor|null={table:0,after:0},rows=0;
   while(next){
    const part:{sql:string;rows:number;next:Cursor|null}=await request({action:'backup',...next});
    parts.push(new Blob([part.sql]));rows+=part.rows;next=part.next;
    progress('Записей · '+fmt(rows));
   }
   parts.push('COMMIT;\n');
   const url=URL.createObjectURL(new Blob(parts,{type:'application/sql'}));
   const a=document.createElement('a');a.href=url;a.download='sdvig-'+new Date().toISOString().slice(0,10)+'.sql';a.click();
   setTimeout(()=>URL.revokeObjectURL(url),60000);success('Файл подготовлен · '+fmt(rows)+' записей');
  }catch(e){fail((e as Error).message)}finally{progress('')}
 }
 return <div className={css.columns}>
  <section className={css.card}>
   <h2>Расходы на месяц</h2>
   <div className={css.line}>
    <div><strong>{size(bytes)}</strong><small>{usage==null?'Только оригиналы PDF':'Все файлы хранилища'}</small></div>
    <button className={css.pill} disabled={!!scan||!!save} onClick={scanBucket}>{scan||'Измерить все файлы'}</button>
   </div>
   <p>Введи тарифы провайдера в одной валюте. Для бесплатных услуг поставь ноль.</p>
   <div className={css.actions}>{['₽','$','€'].map(x=><button key={x} className={css.pill} aria-pressed={x===unit} onClick={()=>setUnit(x)}>{x}</button>)}</div>
   {['Хранение 1 ГБ в месяц','Миллион запросов','Базовая плата в месяц'].map((label,i)=>
     <label key={label}>{label} · {unit}<input type="number" step="any" min="0" max="1000000000" inputMode="decimal" placeholder="Тариф" value={prices[i]}
        onChange={e=>{const v=e.target.value;if(v===''||(+v>=0&&+v<=1e9))setPrices(prices.map((x,j)=>i===j?v:x))}}/></label>)}
   <div className={css.total}>{prices.every(x=>x!=='')?fmt(estimate)+' '+unit:'Укажи три тарифа'}</div>
   <small>Примерная оценка для текущего объёма и {fmt(hits)} запросов к API за наблюдаемые сутки × 30. Без трафика, налогов, запросов к БД и бесплатных квот.</small>
   {error&&<p role="alert">{error}</p>}
  </section>
  <section className={css.card}>
   <h2>Резервная копия</h2>
   <p>Книги, настройки, версии, профили, статистика, комментарии и решения по макетам. Файл содержит частные данные. Храни его в защищённом месте.</p>
   <p>Сеансы, пароли, активные приглашения, ссылки и сами PDF не выгружаются. Для медиафайлов нужна отдельная копия хранилища.</p>
   <button className={css.primary} disabled={!!save||!!scan} onClick={backup}><Download size={18}/>{save||'Скачать SQL'}</button>
   {done&&<p role="status">{done}</p>}
   <small>Экспортируй в период без правок. Загрузка идёт по частям. Для восстановления выполни SQL в пустой SQLite с той же схемой. Книги восстанавливаются как черновики, доступ нужно выдать заново.</small>
  </section>
 </div>
}

export default function Operations(){
 const [tab,open]=useState(0),[data,set]=useState<OperationsData|null>(null);
 const [busy,wait]=useState(true),[error,fail]=useState('');
 async function reload(page=0){
  wait(true);fail('');
  try{set(await request<OperationsData>({action:'overview',page}))}
  catch(e){fail((e as Error).message)}finally{wait(false)}
 }
 useEffect(()=>{void reload()},[]);
 return <main className={css.shell}>
  <header className={css.top}><a href="/" className={css.pill}>Сдвиг</a><span><ShieldCheck size={18}/>Администратор</span></header>
  <div className={css.line}><h1>Управление студией</h1>
   <button className={css.pill} disabled={busy} onClick={()=>reload(data?.page||0)}><RefreshCw size={17}/>{busy?'Обновляем…':'Обновить'}</button>
  </div>
  <nav className={css.nav} aria-label="Разделы управления">
   {tabs.map(({text,icon:Icon},i)=><button key={text} className={css.pill} aria-pressed={tab===i} onClick={()=>open(i)}><Icon size={17}/>{text}</button>)}
  </nav>
  {error&&<p role="alert">{error}</p>}
  {data&&<>
    <div hidden={tab!==0}><Health data={data}/></div>
    <div hidden={tab!==1}><Moderation data={data} busy={busy} reload={reload}/></div>
    <div hidden={tab!==2}><Storage data={data}/></div>
  </>}
 </main>;
}
