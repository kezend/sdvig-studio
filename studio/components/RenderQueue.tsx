"use client";
import {useEffect,useEffectEvent,useRef,useState,type RefObject} from 'react';
import {ChevronUp,Download,ListVideo,RotateCcw,X} from 'lucide-react';
import {ratioOf} from '@/lib/render-plan.mjs';
import type {Settings} from '@/lib/studio';
import c from './Editor.module.css';
import w from './Workshop.module.css';
import r from './Render.module.css';

export const names:Record<string,string>={mp4:'MP4',webm:'WebM',gif:'GIF',png:'PNG',zip:'ZIP',glb:'GLB',usdz:'USDZ',animated:'GLB с анимацией',sequence:'PNG-секвенция',inspect:'Проверка',ar:'AR'};
export type Spec={format:string;size?:string;sound?:boolean;loop?:boolean;alpha?:boolean;fps?:number;scene?:number;ratio?:string;check?:boolean;index?:number;at?:number;samples?:number};
export type Mark={index:number;at:number;t:number;ratio:string};
export type Report={frames:(Mark&{url:string})[];issues:(Mark&{out:(number|string)[];crop:(number|string)[];collisions:number[][]})[];samples:number};
type Result={url:string;range:string;bytes:number};
type Job={id:number;spec:Spec;version:string;state:'queued'|'running'|'done'|'error';files:Result[];progress:number;step?:string;error?:string;report?:Report};
export type Channel={preview:RefObject<HTMLIFrameElement|null>;send:(cmd:string,data?:unknown)=>void;settings:Settings;ready:boolean};
const description=(spec:Spec)=>{
 const {format,size,scene,fps}=spec;
 return [names[format],scene!=null&&scene>=0?'Сцена '+(scene+1):null,size?.replace('x',' × '),fps?fps+' к/с':'',spec.ratio].filter(Boolean).join(' · ')
}
function filename(job:Job,range:string){
 const {spec:{format,size,scene,fps}}=job;
 const ext=format==='sequence'?'zip':format==='animated'?'glb':format;
 return ['Sdvig',scene!=null&&scene>=0?'scene-'+(scene+1):'',size,fps?fps+'fps':'',range,'r'+job.id].filter(Boolean).join('_')+'.'+ext
}
const stale='Монтаж или оформление изменились. Запусти задание заново.';
export function useRenderQueue({preview,send,settings,ready}:Channel){
 const [jobs,update]=useState<Job[]>([]);
 const [inspection,show]=useState<{version:string;report:Report}|null>(null);
 const serial=useRef(0),working=useRef(0),urls=useRef(new Set<string>());
 const version=JSON.stringify(settings);
 const current=jobs.find(j=>j.state==='running');
 const pending=jobs.find(j=>j.state==='queued');
 const busy=!!(current||pending);
 const amend=(id:number,patch:Partial<Job>)=>update(items=>items.map(j=>j.id===id?{...j,...patch}:j));
 function enqueue(...specs:Spec[]){
  const fresh=specs.map(spec=>({id:++serial.current,version,spec,state:'queued' as const,progress:0,files:[]}));
  update(items=>[...items,...fresh])
 }
 const receive=useEffectEvent((e:MessageEvent)=>{
  const m=e.data;
  if(e.origin!==location.origin||e.source!==preview.current?.contentWindow||!working.current)return;
  const id=working.current;
  if(m?.type==='sdvig-ready'){working.current=0;amend(id,{state:'error',error:'Плеер был перезапущен.'});return}
  if(m?.type!=='sdvig-export'||m.job!==id)return;
  const running=jobs.find(j=>j.id===id);
  if(!running)return;
  if(!m.error&&!m.done&&!m.blob&&!m.parts){
   amend(id,{progress:m.progress??0,step:m.step||'Рендер',...(m.report?{report:m.report}:{})});return
  }
  working.current=0;
  if(m.error){amend(id,{state:'error',error:running.version===version?m.error:stale});return}
  if(m.report&&running.spec.format==='inspect')show({report:m.report,version:running.version});
  if(m.done){update(items=>items.filter(j=>j.id!==id));return}
  const files=(m.parts||[{blob:m.blob}]).map(({blob,first,last}:{blob:Blob;first:number;last:number})=>{
   const url=URL.createObjectURL(blob);urls.current.add(url);
   return {url,range:first?first+'–'+last:'',bytes:blob.size}
  });
  amend(id,{state:'done',progress:100,files})
 });
 useEffect(()=>{
  const pool=urls.current;
  const listener=(e:MessageEvent)=>receive(e);
  addEventListener('message',listener);
  return ()=>{removeEventListener('message',listener);for(const url of pool)URL.revokeObjectURL(url);pool.clear()}
 },[]);
 useEffect(()=>{
  if(!busy)return;
  const guard=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true};
  addEventListener('beforeunload',guard);
  return ()=>removeEventListener('beforeunload',guard)
 },[busy]);
 useEffect(()=>{
  if(!ready||current||working.current||!pending)return;
  // A new task starts on the next turn, after the player has restored
  // its viewport and page from the previous export.
  const next=setTimeout(()=>{
   if(pending.version!==version){amend(pending.id,{state:'error',error:stale});return}
   working.current=pending.id;
   amend(pending.id,{state:'running',step:'Подготовка'});
   send('export',{...pending.spec,job:pending.id})
  },0);
  return ()=>clearTimeout(next)
 },[ready,current,pending,version,send]);
 function remove(list:Job[]){
  for(const j of list)for(const {url} of j.files){URL.revokeObjectURL(url);urls.current.delete(url)}
  update(items=>items.filter(j=>!list.some(x=>x.id===j.id)))
 }
 function promote(id:number){
  update(items=>{
   const a=items.find(j=>j.id===id);
   if(!a||a.state!=='queued')return items;
   return [...items.filter(j=>j.state!=='queued'),a,...items.filter(j=>j.state==='queued'&&j.id!==id)]
  })
 }
 return {enqueue,remove,promote,jobs,busy,current,pending,version,inspection:inspection?.version===version?inspection.report:null,cancel:()=>send('cancel-export')}
}
export type RenderController=ReturnType<typeof useRenderQueue>;
export function RenderQueue({queue,openReport}:{queue:RenderController;openReport:(r:Report)=>void}){
 const {jobs,current,pending,cancel,version,promote,remove,enqueue}=queue;
 if(!jobs.length)return null;
 const completed=jobs.filter(j=>j.state==='error'||j.state==='done');
 const waiting=jobs.filter(j=>j.state==='queued');
 const sorted=[...(current?[current]:[]),...waiting,...completed.slice().reverse()];
 return <section className={r.queue} aria-label="Очередь рендеров">
  <div className={w.heading}><ListVideo size={18}/>Очередь рендеров<output>{completed.length} / {jobs.length}</output></div>
  {current&&<>
   <div className={r.progress}><span style={{width:current.progress+'%'}}/></div>
   <div className={r.status}><small>{current.step}</small><button onClick={cancel}>Отменить · {current.progress}%</button></div>
  </>}
  <div className={r.list}>
   {sorted.map(job=>{
    const {id,spec,files,error,report}=job;
    const latest=jobs.findLast(j=>j.spec.format===spec.format&&j.state!=='error')?.id===id;
    const name=names[spec.format];
    return <article key={id} className={r.row}>
     <div className={r.label}>
      <span>{description(spec)}</span>
      {job.state==='queued'&&id!==pending?.id&&<button aria-label={'В начало очереди · '+id} onClick={()=>promote(id)}><ChevronUp size={16}/></button>}
      {error&&<button aria-label={'Повторить задание '+id} onClick={()=>{remove([job]);enqueue(spec)}}><RotateCcw size={15}/></button>}
      {job.state!=='running'&&<button aria-label={'Убрать задание '+id} onClick={()=>remove([job])}><X size={15}/></button>}
     </div>
     {job.state==='queued'&&<small>Ожидает · {waiting.indexOf(job)+1}</small>}
     {error&&<p role="alert" className={c.note}>{error}</p>}
     {report&&version===job.version&&<button className={r.report} onClick={()=>openReport(report)}>
      {ratioOf(spec.size)} · {report.issues.length?'Кадры с замечаниями · '+report.issues.length:'Без замечаний'}
     </button>}
     {files.map(file=><div key={file.url}>
      <a className={w.save} href={file.url} download={filename(job,file.range)}
       aria-label={'Скачать '+name+(files.length>1?' · '+file.range:'')+(latest?'':' · '+id)}>
       <Download size={15}/>Скачать {name}{files.length>1?' · '+file.range:''}
      </a>
      <small>{file.range?'Кадры '+file.range+' · ':''}{(file.bytes/1048576).toFixed(1)} МБ</small>
      {spec.format==='usdz'&&<a href={file.url} rel="ar" className={w.save}><img alt="Открыть в AR на iOS" width="170" height="24" src={"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="170" height="24"><text x="85" y="17" text-anchor="middle" fill="white" font-size="15" font-family="sans-serif">Открыть в AR на iOS</text></svg>')}/></a>}
     </div>)}
    </article>
   })}
  </div>
  {completed.length>0&&<button className={c.try} onClick={()=>remove(completed)}>Убрать завершённые</button>}
  <p className={c.note}>Скачай результаты до выхода из редактора. Правки книги прервут очередь.</p>
 </section>
}
