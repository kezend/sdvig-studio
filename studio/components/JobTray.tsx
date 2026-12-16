"use client";
import {useEffect,useRef,useState} from 'react';
import {CloudUpload,X} from 'lucide-react';
import {cached,cleanCache,continueUpload,forget} from '@/lib/queue';
import {browserSheets} from '@/lib/upload-plan.mjs';
import {resumeFrom} from '@/lib/upload';
import {action} from '@/lib/client';
import type {Job,Book} from '@/lib/studio';
import s from './JobTray.module.css';
type Props={queued:string|null;finished:(books:Book[],focus?:string)=>void};
type Transfer=Job&{received:number[];cover:boolean;hashes:string[]|null;expires:number;stalled:boolean};
function explain(e:unknown){
  return e instanceof Error&&/[а-яё]/i.test(e.message)?e.message:'Передача прервалась. Проверь подключение и повтори попытку.';
}
export default function JobTray({queued,finished}:Props){
  const [rows,set]=useState<Transfer[]>([]);
  const [warning,message]=useState('');
  const [reload,refresh]=useState(0);
  const [missing,needFile]=useState<string[]>([]);
  const [checking,choose]=useState<string|null>(null);
  const verification=useRef<AbortController|null>(null);
  const chooser=useRef<HTMLInputElement>(null);
  const selected=useRef<Transfer|null>(null);
  const known=useRef(new Map<string,string>());
  const attempted=useRef(new Set<string>());
  const send=useRef(finished);
  useEffect(()=>{send.current=finished},[finished]);
  useEffect(()=>()=>verification.current?.abort(),[]);
  async function resume(job:Transfer,automatic=false){
    if(!automatic)message('');
    try{
      if(job.stage==='uploading'){
        if(!await cached(job.cacheKey||job.id)){
          needFile(ids=>ids.includes(job.id)?ids:[...ids,job.id]);
          return;
        }
        await continueUpload(job.id);
      }else await action('retry',{uploadId:job.id});
    }catch(e){message(explain(e))}
  }
  async function attach(file?:File){
    const job=selected.current;
    if(!job||!file)return;
    const controller=new AbortController();
    verification.current?.abort();verification.current=controller;
    message('');choose(job.id);
    try{
      await resumeFrom(job,file,controller.signal);
      needFile(ids=>ids.filter(id=>id!==job.id));
      refresh(n=>n+1)
    }catch(e){if(!controller.signal.aborted)message(explain(e))}
    finally{if(controller===verification.current)choose(null)}
  }
  useEffect(()=>{
    let gone=false;
    let timer:ReturnType<typeof setTimeout>;
    if(queued&&!known.current.has(queued))known.current.set(queued,queued);
    void cleanCache().catch(()=>{});
    async function check(){
      if(gone)return;
      try{
        const response=await fetch('/api?op=jobs',{cache:'no-store'});
        if(!response.ok)throw Error('Не удалось получить состояние загрузки.');
        const {jobs}=await response.json() as {jobs:Transfer[]};
        if(gone)return;
        set(jobs);
        const ids=new Map(jobs.map(j=>[j.id,j.cacheKey||j.id]));
        const completed=[...known.current.keys()].filter(id=>!ids.has(id));
        if(completed.length){
          const list=await fetch('/api?op=list',{cache:'no-store'});
          if(!list.ok)throw Error('Обнови список книг.');
          const {books}=await list.json() as {books:Book[]};
          if(gone)return;
          completed.forEach(id=>{void forget(known.current.get(id)||id)});
          needFile(previous=>previous.filter(id=>ids.has(id)));
          message('');
          send.current(books,queued&&completed.includes(queued)?queued:undefined);
        }
        known.current=ids;
        for(const job of jobs){
          const key=job.id+job.stage;
          if(!attempted.current.has(key)&&((job.stage==='uploading'&&queued!==job.id)||job.stage==='paused'||job.stage==='queued')){
            attempted.current.add(key);
            void resume(job,true);
          }
        }
        if(jobs.length)timer=setTimeout(check,document.hidden?10000:2200);
      }catch{if(!gone)timer=setTimeout(check,6500)}
    }
    function online(){attempted.current.clear();refresh(n=>n+1)}
    function visible(){if(!document.hidden)refresh(n=>n+1)}
    function paused(id:string){
      if(known.current.has(id))message('Передача приостановлена. Продолжи загрузку или выбери исходный PDF ещё раз.')
    }
    function worker(e:MessageEvent){if(e.data?.type==='transfer-paused')paused(e.data.id)}
    function network(e:Event){paused((e as CustomEvent<string>).detail)}
    window.addEventListener('online',online);
    document.addEventListener('visibilitychange',visible);
    window.addEventListener('sdvig-transfer-paused',network);
    navigator.serviceWorker?.addEventListener('message',worker);
    void check();
    return ()=>{
      gone=true;clearTimeout(timer);
      window.removeEventListener('online',online);
      document.removeEventListener('visibilitychange',visible);
      window.removeEventListener('sdvig-transfer-paused',network);
      navigator.serviceWorker?.removeEventListener('message',worker);
    };
  },[queued,reload]);
  async function cancel(id:string){
    if(id===checking)verification.current?.abort();
    try{
      await action('cancel',{uploadId:id});await forget(rows.find(j=>j.id===id)?.cacheKey||id);
      message('');refresh(n=>n+1);
    }catch{message('Не удалось отменить. Проверь подключение.')}
  }
  if(!rows.length)return null;
  return <aside aria-label="Загрузки" className={s.tray}>
  <input hidden ref={chooser} type="file" accept=".pdf,application/pdf" aria-label="Исходный PDF" onChange={event=>{
    void attach(event.target.files?.[0]);event.target.value='';
  }}/>
  {rows.map(job=>{
    const loading=job.stage==='uploading';
    const assembling=!loading&&browserSheets(job.bytes);
    const percent=assembling?100:Math.round(100*job.progress/(loading?job.bytes:job.count));
    const failed=job.stage==='failed'||job.stage==='paused';
    const waiting=missing.includes(job.id);
    const interrupted=job.stalled||waiting||!!warning;
    const verifying=job.id===checking;
    const expires=new Date(job.expires).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    return <section key={job.id}>
      <div className={s.line}><CloudUpload size={19}/><strong>{job.title}</strong>
        <button aria-label={'Отменить загрузку «'+job.title+'»'} onClick={()=>cancel(job.id)}><X size={16}/></button>
      </div>
      <p role="status">{failed?job.message||'Обработка приостановлена':loading?verifying?'Проверяем исходный PDF…':(waiting?'На сервере · ':'Передача файла · ')+percent+'%':assembling?'Собираем оригинал PDF…':'На сервере · '+job.progress+' из '+job.count+' листов'}</p>
      {!failed&&<progress value={percent} max={100} aria-label="Готовность"/>}
      {loading&&job.hashes&&waiting&&<p>Выбери тот же PDF до {expires}. Загрузятся только недостающие части.</p>}
      {loading&&!job.hashes&&waiting&&<p>Продолжи эту загрузку с исходного устройства.</p>}
      {loading&&!waiting&&<p>{job.hashes?'Если передача прервётся, её можно продолжить с другого устройства.':'До конца передачи оставайся на этом устройстве.'}</p>}
      {!failed&&!loading&&<p>Файл получен. Вкладку можно закрыть.</p>}
      {(failed||loading&&interrupted&&!waiting)&&<button className={s.retry} disabled={verifying} onClick={()=>resume(job)}>{loading?'Продолжить загрузку':'Повторить обработку'}</button>}
      {loading&&job.hashes&&interrupted&&<div><button className={s.retry} disabled={!!checking} onClick={()=>{
        selected.current=job;chooser.current?.click()
      }}>{waiting?'Выбрать исходный PDF':'Продолжить из файла'}</button></div>}
    </section>
  })}{warning&&<p role="alert">{warning}</p>}</aside>
}
