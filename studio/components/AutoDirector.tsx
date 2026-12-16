"use client";
import {useEffect,useEffectEvent,useState} from 'react';
import {Clapperboard,Play,Shuffle} from 'lucide-react';
import {autoEdit,editLength,styles} from '@/lib/autodirector.mjs';
import type {Scene} from '@/lib/studio';
import {Select,Slider} from './Workshop';
import c from './Editor.module.css';
import w from './Workshop.module.css';

type Props={active:boolean;rows:number[][];current:number;scenes:Scene[];
 send:(cmd:string,data?:unknown)=>void;assemble:(scenes:Scene[],play:boolean)=>void};
type Request={token:string;play:boolean;signature:string;start:number};
const options=Object.fromEntries(Object.entries(styles).map(([k,p])=>[k,p.name]));
function count(n:number){
 const word=n>=11&&n<=14?'сцен':n%10===1?'сцена':[2,3,4].includes(n%10)?'сцены':'сцен';
 return n+' '+word
}
export function AutoDirector({active,rows,current,scenes,send,assemble}:Props){
 const [opened,open]=useState(scenes.length===0);
 const [style,choose]=useState<keyof typeof styles>('ad');
 const [seconds,duration]=useState(20),[pinned,pin]=useState(0);
 const [result,remember]=useState('');
 const [pending,setPending]=useState<Request|null>(null);
 const [message,tell]=useState(''),[variant,vary]=useState(0);
 function reset(){vary(0);tell('')}
 function build(play:boolean){
  const token=String(Math.random());
  tell('');remember('');setPending({token,play,start:pinned,signature:JSON.stringify(scenes)})
 }
 const finish=useEffectEvent((metrics:ReturnType<typeof import('@/reader-src/ink.mjs').inkScore>[])=>{
  if(!pending)return;
  setPending(null);
  if(!active)return;
  if(pending.signature!==JSON.stringify(scenes)){tell('Монтаж изменился. Собери показ ещё раз.');return}
  const edit=autoEdit({style,seconds,rows,metrics,start:pending.start,variant});
  remember(JSON.stringify(edit));assemble(edit,pending.play);
  vary(variant+1);
  tell('Вариант '+(variant+1)+' · '+count(edit.length)+' · '+seconds+' с. '+(metrics.length?'Учтены цвет и контраст разворотов.':'Страницы выбраны по порядку.')+' Можно отменить или изменить любую сцену.')
 });
 useEffect(()=>{
  if(!pending)return;
  const {token}=pending;
  const analyse=()=>send('analyse',{token});
  function receive(e:MessageEvent){
   if(e.origin!==location.origin||e.source!==document.querySelector<HTMLIFrameElement>('iframe[title^="Предпросмотр книги"]')?.contentWindow)return;
   if(e.data?.type==='sdvig-ready')analyse();
   if(e.data?.type==='sdvig-analysis'&&e.data.token===token&&Array.isArray(e.data.metrics))finish(e.data.metrics)
  }
  addEventListener('message',receive);analyse();
  const timer=setTimeout(()=>finish([]),45000);
  return ()=>{clearTimeout(timer);removeEventListener('message',receive)}
 },[pending,send]);
 return <details className={w.fold} open={opened} onToggle={e=>open(e.currentTarget.open)}>
  <summary><span className={w.iconTitle}><Clapperboard size={17}/>Автоматический режиссёр</span></summary>
  <fieldset className={w.options} disabled={!!pending}>
   <Select name="Стиль показа" value={style} choices={options} change={k=>{choose(k as keyof typeof styles);reset()}}/>
   <p className={c.note}>{styles[style].caption}</p>
   <Slider name="Длительность показа" value={seconds} min={6} max={120} step={1} change={n=>{duration(n);reset()}} unit=" с"/>
   <label className={c.check}><input type="checkbox" checked={pinned>0} onChange={e=>{pin(e.target.checked?current:0);reset()}}/>Первый разворот со стр. {pinned||current}</label>
   <div className={w.subtle}>{count(editLength(style,seconds))} · {seconds} с{scenes.length>0?' · Заменит текущий монтаж':''}</div>
   <button className={w.action} onClick={()=>build(true)}><Play size={16}/>Собрать и смотреть</button>
   <button className={c.try} onClick={()=>build(false)}><Shuffle size={15}/>{variant?'Ещё вариант':'Собрать без запуска'}</button>
  </fieldset>
  {pending&&<button className={c.try} onClick={()=>setPending(null)}>Подбор разворотов · Отменить</button>}
  {message&&(!result||result===JSON.stringify(scenes))&&<p role="status" className={c.note}>{message}</p>}
 </details>
}
