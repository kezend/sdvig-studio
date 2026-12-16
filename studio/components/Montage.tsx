'use client';
import {useEffect,useRef,useState} from 'react';
import {ChevronRight,Music2,RotateCcw} from 'lucide-react';
import type {Scene,Book,Settings} from '@/lib/studio';
import {cameraSlot,lenses,grounds,finishes,papers,shots,duration} from '@/lib/design.mjs';
import {bindings} from '@/lib/materials.mjs';
import {analyse,quantize,timecode,audioPosition} from '@/lib/rhythm.mjs';
import {needsField} from '@/reader-src/movie.mjs';
import {Select,Slider,Tint} from './Workshop';
import w from './Workshop.module.css';
import css from './Editor.module.css';

type Edit=(u:Partial<Scene>)=>void;
export function Lenses({s,edit,rows}:{s:Scene;edit:Edit;rows:number[][]}){
 const options={0:'Центр сцены',...Object.fromEntries(rows.map(r=>[r[0],'Стр. '+r.join('–')]))};
 const page=rows.find(r=>r.includes(s.page))?.[0]||1;
 return <details className={w.fold}>
  <summary>Камеры и движение</summary>
  <div className={css.detailSwitch}>{['A','B','C'].map((letter,i)=><button key={i} aria-pressed={s.slot===i} onClick={()=>{if(s.slot!==i)edit(cameraSlot(s,i))}}>Камера {letter}</button>)}</div>
  <p className={css.note}>У каждой камеры свой объектив, ракурс и траектория. В показ войдёт выбранная камера.</p>
  {!s.keys.length&&<>
   <div className={css.label}>Объектив · мм<button className={css.link} onClick={()=>edit({focal:0})}>Авто</button></div>
   <div className={css.detailSwitch}>{lenses.map(mm=><button key={mm} aria-pressed={mm===s.focal} onClick={()=>edit({focal:mm})}>{mm}</button>)}</div>
  </>}
  <Slider name="Ручная камера" value={s.hand} change={hand=>edit({hand})}/>
  {needsField(s)&&<>
   <Select name="Фокус в начале" value={String(s.focusA)} choices={options} change={v=>edit({focusA:+v,follow:!!v&&v!=='0'&&s.follow,dof:+v?s.dof||48:s.dof})}/>
   {s.focusA>0&&<Select name="Фокус в конце" value={String(s.focusB)} choices={{...options,0:'Без перевода'}} change={v=>edit({focusB:+v})}/>}
   <label className={css.check}><input type="checkbox" checked={s.follow} onChange={e=>edit({follow:e.target.checked,focusA:s.focusA||page})}/>Следовать за разворотом</label>
   {!s.keys.length&&<button className={css.try} onClick={()=>edit({follow:true,focusA:s.focusA||page,move:'orbit'})}>Облететь выбранный разворот</button>}
  </>}
  <Slider name="Темп действия" min={10} max={100} value={s.rate} change={rate=>edit({rate})}/>
  <div className={css.detailSwitch}>{[25,50,100].map(rate=><button key={rate} aria-pressed={rate===s.rate} onClick={()=>edit({rate})}>{rate/100}×</button>)}</div>
  <label className={css.check}><input type="checkbox" checked={s.reverse} onChange={e=>edit({reverse:e.target.checked})}/>В обратную сторону</label>
  <label className={css.check}><input type="checkbox" checked={s.loop} onChange={e=>edit({loop:e.target.checked})}/>Петля туда и обратно</label>
 </details>
}
export function ArtDirection({s,settings,edit}:{s:Scene;settings:Settings;edit:Edit}){
 const g=s.grade,patch=(part:Partial<Scene['grade']>)=>edit({grade:{...g,...part}});
 return <details className={w.fold}>
  <summary>Оформление в движении</summary>
  <p className={css.note}>Выбери, как изменится сцена к концу. Дорожки «Материал», «Переплёт» и «Среда» управляют ходом каждого изменения.</p>
  <Select name="Конечная бумага" value={g.paper} choices={{'':'Как в книге',...Object.fromEntries(Object.entries(papers).map(([k,p])=>[k,p.label]))}} change={paper=>patch({paper})}/>
  <Select name="Отделка в конце" value={g.finish} choices={{'':'Как в книге',...finishes}} change={finish=>patch({finish})}/>
  <Select name="Переплёт в конце" value={g.type} choices={{'':'Как в книге',...Object.fromEntries(Object.entries(bindings).map(([k,p])=>[k,p[0]]))}} change={type=>patch({type})}/>
  <Tint name="Цвет переплёта в конце" value={g.binding||settings.binding} change={binding=>patch({binding})}/>
  <Select name="Поверхность в конце" value={g.ground} choices={{'':'Как в книге',...grounds}} change={ground=>patch({ground})}/>
  <Tint name="Цвет фона в конце" value={g.tint||s.background} change={tint=>patch({tint})}/>
  {needsField(s)&&<Slider name="Расстояние в конце" value={g.scatter<0?settings.design.scatter:g.scatter} change={scatter=>patch({scatter})}/>}
  <button className={css.try} onClick={()=>patch({paper:'',finish:'',type:'',binding:'',ground:'',tint:'',scatter:-1})}><RotateCcw size={14}/>Сбросить оформление сцены</button>
 </details>
}
type WaveProps={src:string;active:boolean;position:number;scenes:Scene[];set:(v:Scene[])=>void;index:number;seek:(index:number,at:number)=>void};
export function SoundWave({src,active,position,scenes,set,index,seek}:WaveProps){
 const [track,found]=useState<ReturnType<typeof analyse>|null>(null),[error,fail]=useState(false);
 const initial=useRef(scenes[index]?.bpm);
 const [bpm,tempo]=useState(scenes[index]?.bpm||120);
 useEffect(()=>{
  let live=true;
  const controller=new AbortController();
  async function load(){
   const res=await fetch(src,{signal:controller.signal});
   if(!res.ok)throw Error();
   const song=await new OfflineAudioContext(1,1,22050).decodeAudioData(await res.arrayBuffer());
   if(live){
    const data=analyse(song.getChannelData(0),song.sampleRate,640);
    found(data);if(!initial.current)tempo(data.bpm)
   }
  }
  load().catch(()=>{if(live)fail(true)});
  return ()=>{live=false;controller.abort()}
 },[src]);
 const length=duration(scenes),level=scenes[index]?.beat||0;
 const clock=duration(scenes.slice(0,index));
 const target=clock+scenes[index].seconds*position;
 const wave=useRef<SVGSVGElement>(null),line=useRef<SVGGElement>(null),reading=useRef<HTMLOutputElement>(null);
 const dragging=useRef(false),now=useRef(0);
 function commit(t:number){
  const point=audioPosition(scenes,t);
  if(point)seek(point.index,point.at)
 }
 function pick(clientX:number){
  const box=wave.current!.getBoundingClientRect();
  const t=length*Math.min(1,Math.max(0,(clientX-box.left)/box.width));
  mark(t,length);return t
 }
 function mark(t:number,span:number){
  const value=timecode(t);
  now.current=t;
  line.current?.setAttribute('transform','translate('+328*t/span+' 0)');
  if(reading.current)reading.current.textContent=value;
  wave.current?.setAttribute('aria-valuenow',t.toFixed(3));
  wave.current?.setAttribute('aria-valuetext',value)
 }
 useEffect(()=>{
  if(!active||!track)return;
  mark(target,length);
  // Only move the cursor during playback. Do not redraw the waveform or
  // all the editor controls on every frame.
  function tick(event:MessageEvent){
   if(event.data?.type!=='sdvig-clock'||dragging.current||event.origin!==location.origin||
    event.source!==document.querySelector<HTMLIFrameElement>('iframe[title^="Предпросмотр книги"]')?.contentWindow)return;
   const t=event.data.time;
   if(Number.isFinite(t)&&t>=0&&t<=length)mark(t,length)
  }
  window.addEventListener('message',tick);
  return ()=>window.removeEventListener('message',tick)
 },[active,track,target,length]);
 if(error)return <p className={css.note}>Не удалось прочитать дорожку. Проверь MP3.</p>;
 if(!track)return <p className={css.note}>Читаю звуковую волну…</p>;
 const bars=Array.from({length:164},(_,i)=>track.levels[Math.floor((length*i/164%track.seconds)/track.seconds*track.levels.length)]);
 return <div className={w.rhythm}>
  <div className={css.label}><Music2 size={14}/>Музыка · {track.seconds.toFixed(1)} с<output ref={reading} aria-live="off">{timecode(target)}</output><button className={css.link} onClick={()=>tempo(track.bpm)}>Авто · {track.bpm}</button></div>
  <svg ref={wave} aria-label="Звуковая волна" role="slider" tabIndex={0} aria-valuemin={0} aria-valuemax={length}
   aria-valuenow={target} aria-valuetext={timecode(target)} viewBox="0 0 328 54" preserveAspectRatio="none"
   onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);dragging.current=true;pick(e.clientX)}}
   onPointerMove={e=>{if(dragging.current&&e.currentTarget.hasPointerCapture(e.pointerId))pick(e.clientX)}}
   onPointerUp={e=>{
    if(!dragging.current||!e.isPrimary)return;
    dragging.current=false;commit(pick(e.clientX))
   }}
   onPointerCancel={()=>{dragging.current=false;mark(target,length)}}
   onKeyDown={e=>{
    const delta=e.shiftKey?1:1/24;
    const dest={Home:0,End:length,ArrowLeft:now.current-delta,ArrowRight:now.current+delta,ArrowDown:now.current-delta,ArrowUp:now.current+delta};
    if(Object.hasOwn(dest,e.key)){
     e.preventDefault();
     const t=Math.max(0,Math.min(length,dest[e.key as keyof typeof dest]));mark(t,length);commit(t)
    }
   }}>
   <rect x={328*clock/length} width={328*scenes[index].seconds/length} height="54" fill="var(--hot)" opacity=".4"/>
   {bars.map((a,i)=><path key={i} d={'M'+i*2+' '+(26-22*a)+'v'+(44*a+2)} stroke="#fefefe" strokeWidth="1.25"/>)}
   {Array.from({length:Math.min(150,Math.ceil(length*bpm/60))},(_,i)=><path key={i} d={'M'+i*328*60/bpm/length+' 47v7'} stroke="#ff785c"/>)}
   <g ref={line} transform={'translate('+328*target/length+' 0)'} pointerEvents="none">
    <path d="M0 0V54" stroke="#131416" strokeWidth="3" opacity=".8"/>
    <path d="M0 0V54" stroke="#fff" strokeWidth="1.25"/>
    <path d="M-5 0H5V5L0 10L-5 5Z" fill="#ff5637"/>
   </g>
  </svg>
  <details className={w.fold}><summary>Синхронизация с музыкой</summary>
   <Slider name="Темп музыки" min={40} max={240} unit=" BPM" value={bpm} change={tempo}/>
   <Slider name="Акцент на долю" value={level} change={beat=>set(scenes.map(s=>({...s,bpm,beat})))}/>
   <button className={css.try} onClick={()=>set(quantize(scenes,bpm))}>Привязать склейки к ритму</button>
   <p className={css.note}>Границы сцен сдвинутся на ближайшую долю. Свет и масштаб будут пульсировать в такт. Темп можно поправить вручную.</p>
   <button className={css.link} onClick={()=>set(scenes.map(s=>({...s,bpm:0})))}>Убрать пульсацию</button>
  </details>
 </div>
}
type StripProps={scenes:Scene[];sel:number;thumbs:Record<number,string>;book:Book;move:(a:number,b:number)=>void;select:(n:number)=>void;resize:(i:number,v:number)=>void};
export function FilmStrip({scenes,sel,thumbs,book,move,select,resize}:StripProps){
 const start=useRef<{x:number;n:number}|null>(null),grab=useRef(-1);
 const [size,adjust]=useState<{i:number;n:number}|null>(null);
 const cap=(n:number)=>Math.max(1,Math.min(45,Math.round(n*10)/10));
 return <div className={w.strip} aria-label="Монтажный стол">
  {scenes.map((item,i)=>{
   const n=size?.i===i?size.n:item.seconds;
   return <div className={w.clip} key={i} style={{width:Math.round(65+10*n)}} data-selected={i===sel}>
    <button draggable aria-label={'Сцена '+(i+1)+' · '+shots[item.kind as keyof typeof shots]} title="Перетащи сцену" aria-pressed={i===sel}
     onDragStart={()=>{grab.current=i}} onDragEnd={()=>{grab.current=-1}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(grab.current,i)}} onClick={()=>select(i)}>
     {thumbs[i]?<img draggable={false} src={thumbs[i]} alt={'3D-кадр '+(i+1)}/>:<span aria-label="Готовится 3D-кадр"><img draggable={false} src={book.cover||undefined} alt=""/></span>}
     <small>{i+1} · {shots[item.kind as keyof typeof shots]}</small><b>{n} с</b>
    </button>
    <div role="slider" tabIndex={0} aria-label={'Длительность сцены '+(i+1)} aria-valuemin={1} aria-valuemax={45} aria-valuenow={n} className={w.edge}
     onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);start.current={x:e.clientX,n}}}
     onPointerMove={e=>{if(start.current&&e.currentTarget.hasPointerCapture(e.pointerId))adjust({i,n:cap(start.current.n+(e.clientX-start.current.x)/10)})}}
     onPointerUp={e=>{if(start.current)resize(i,cap(start.current.n+(e.clientX-start.current.x)/10));start.current=null;adjust(null)}}
     onPointerCancel={()=>{start.current=null;adjust(null)}}
     onKeyDown={e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();resize(i,cap(n+(e.key==='ArrowRight'?.5:-.5)))}}}><ChevronRight size={12}/></div>
   </div>
  })}
 </div>
}
