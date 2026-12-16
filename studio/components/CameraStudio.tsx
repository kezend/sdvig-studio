"use client";
import {useEffect,useRef,useState,type RefObject,type PointerEvent as Pointer} from 'react';
import {createPortal} from 'react-dom';
import {Aperture,Camera,ChevronDown,Check,Diamond,DiamondPlus,Focus,Move,MoveDiagonal2,Orbit,Pause,Play,Redo2,RotateCcw,Rotate3D,StepBack,StepForward,Trash2,Undo2} from 'lucide-react';
import {moveCamera,curves,keyframe,sampleCamera,maxKeys,basis} from '@/lib/camera.mjs';
import {shots,lenses} from '@/lib/design.mjs';
import type {Scene} from '@/lib/studio';
import c from './CameraStudio.module.css';
type Key={aspect:number;p:number[];t:number[];r:number;f:number;curve:string;at:number};
type Props={index:number;scene:Scene;frame:RefObject<HTMLIFrameElement|null>;mount:HTMLDivElement|null;send:(s:string,o?:unknown)=>void;finish:()=>void;save:(keys:Key[])=>void};
const tools=[
 ['orbit','Облёт',Orbit],['pan','Сдвиг',Move],['travel','Наезд',MoveDiagonal2],
 ['aim','Прицел',Focus],['roll','Крен',Rotate3D],['lens','Объектив',Aperture]
] as const;
const bound=(n:number)=>Math.min(1,Math.max(0,n));
const dec=(n:number)=>Number(n.toFixed(3));
const round=(t:number)=>Number(bound(t).toFixed(5));
const time=(t:number)=>t.toFixed(2).replace('.',',');
type Plane='Сверху'|'Спереди'|'Сбоку';
const planes:Record<Plane,number[]>={'Сверху':[0,1],'Спереди':[0,2],'Сбоку':[1,2]};
function NumberField({name,value,set,step=0.1}:{name:string;value:number;set:(v:number)=>void;step?:number}){
 const [draft,s]=useState<string|null>(null);
 return <label><span>{name}</span><input aria-label={name} type="number" step={step} value={draft??dec(value)}
  onChange={e=>{s(e.target.value);if(Number.isFinite(e.target.valueAsNumber))set(e.target.valueAsNumber)}}
  onBlur={()=>s(null)} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}}/></label>
}
export function CameraStudio(props:Props){return <CameraWorkspace {...props}/>}
function CameraWorkspace({index,scene,frame,mount,send,save,finish}:Props){
 const [k,view]=useState<Key>(()=>keyframe()),[ready,initialize]=useState(false);
 const [timeout,showRetry]=useState(false),[attempt,again]=useState(0);
 const [active,play]=useState(false),[plane,project]=useState<Plane>('Сверху');
 const [tool,choose]=useState('orbit'),[automatic,record]=useState(false);
 const [pending,change]=useState(false),[grid,show]=useState(true);
 const [past,undoState]=useState<Key[][]>([]),[future,redoState]=useState<Key[][]>([]);
 const [capture,arm]=useState(false);
 const pathRecord=useRef<{start:number;poses:Key[]}|null>(null);
 const viewport=useRef<HTMLDivElement>(null),line=useRef<HTMLDivElement>(null);
 const drag=useRef<{mode:string;x:number;y:number;k:Key;factor:number}|null>(null);
 const origin=useRef<Key|null>(null),moving=useRef<number|null>(null);
 const [ghost,preview]=useState<number|null>(null);
 const keys:Key[]=scene.keys;
 const atKey=keys.findIndex(q=>Math.abs(k.at-q.at)<.00002);
 const seconds=scene.seconds;
 const [i,j]=planes[plane];
 const span=Math.max(3.4,...[...keys,k].flatMap(a=>[...a.p,...a.t].map(Math.abs)));
 const [fixedFactor,freeze]=useState<number|null>(null);
 const [draggedKey,highlightKey]=useState<number|null>(null);
 const factor=fixedFactor??76/span;
 function command(action:string,extra:Record<string,unknown>={}){send('move',{action,index,...extra})}
 useEffect(()=>{
  function receive(e:MessageEvent){
   const m=e.data;
   if(e.origin!==location.origin||e.source!==frame.current?.contentWindow||m?.type!=='sdvig-rig'||m.index!==index||!m.pose)return;
   const next=keyframe({...m.pose,at:m.at});
   if(!origin.current)origin.current=next;
   view(next);initialize(true);play(!m.paused);change(false)
  }
  window.addEventListener('message',receive);
  send('rig',{action:'start',index,at:0});
  const timer=window.setTimeout(()=>showRetry(true),15000);
  return ()=>{clearTimeout(timer);window.removeEventListener('message',receive)}
 },[frame,index,attempt,send]);
 function update(next:Key,modified=true,timestamp?:number){
  const track=pathRecord.current;
  if(track&&timestamp!==undefined){
   const at=timestamp-track.start;
   if(at-track.poses.at(-1)!.at>=15)track.poses.push({...next,at})
  }
  view(next);change(modified);play(false);command('hand',{pose:next})
 }
 function seek(at:number){
  const q=round(at);
  if(pending&&automatic&&Math.abs(q-k.at)>.00002)put(k);
  view(sampleCamera(keys,q)??{...k,at:q});change(false);play(false);
  command('seek',{at:q})
 }
 function apply(next:Key[]){
  undoState(p=>[...p.slice(-39),keys]);redoState([]);save(next);
 }
 function put(next:Key){
  const mark=keyframe(next);
  const items=keys.filter(a=>Math.abs(mark.at-a.at)>.00002);
  if(items.length>=maxKeys)return;
  apply([...items,mark].sort((a,b)=>a.at-b.at));
  update(mark,false)
 }
 function drop(){
  if(atKey===-1)return;
  apply(keys.filter((_,ii)=>ii!==atKey));change(false);command('seek',{at:k.at})
 }
 function history(redo=false){
  const target=(redo?future:past).at(-1);if(!target)return;
  if(redo){redoState(p=>p.slice(0,-1));undoState(p=>p.concat([keys]))}
  else {undoState(p=>p.slice(0,-1));redoState(p=>p.concat([keys]))}
  save(target);change(false);command('seek',{at:k.at})
 }
 function modify(patch:Partial<Key>){
  update(keyframe({...k,...patch}))
 }
 function step(n:number){
  const adjacent=n>0?keys.find(q=>q.at>k.at+.00002):keys.slice().reverse().find(q=>q.at<k.at-.00002);
  seek(adjacent?.at??(n>0?1:0))
 }
 function toggle(){
  if(pending&&automatic)put(k);
  command('play')
 }
 function done(){
  if(pending){if(keys.length>=maxKeys&&atKey<0)return;put(k)}
  finish()
 }
 function pointerStart(e:Pointer,mode:string){
  if(!ready||active)return;
  e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);
  freeze(factor);
  if(capture)pathRecord.current={start:e.timeStamp,poses:[{...k,at:0}]};
  drag.current={mode,x:e.clientX,y:e.clientY,k,factor}
 }
 function changePos(e:Pointer){
  const anchor=drag.current,el=viewport.current;
  if(!anchor||!el)return;
  const dx=e.clientX-anchor.x,dy=e.clientY-anchor.y;
  if(anchor.mode==='p'||anchor.mode==='t'){
   const v=[...anchor.k[anchor.mode]];
   const box=e.currentTarget.getBoundingClientRect();
   const scale=Math.min(box.width/316,box.height/186)*anchor.factor;
   v[i]+=dx/scale;v[j]-=dy/scale;
   update(keyframe({...anchor.k,[anchor.mode]:v}),true,e.timeStamp)
  }else{
   const h=Math.max(100,el.clientHeight);
   update(moveCamera(anchor.k,anchor.mode,dx/h,dy/h),true,e.timeStamp)
  }
 }
 function pointerEnd(){
  const track=pathRecord.current;
  pathRecord.current=null;
  if(track){
   arm(false);
   if(track.poses.length>1){
    const poses=track.poses,length=poses.at(-1)!.at,count=Math.min(maxKeys,poses.length);
    const sampled=Array.from({length:count},(_,i)=>{
     const pose=poses[Math.round(i*(poses.length-1)/(count-1))];
     return keyframe({...pose,at:pose.at/length,curve:'smooth'})
    });
    apply(sampled);update(sampled.at(-1)!,false)
   }
  }else if(drag.current&&automatic&&pending)put(k);
  drag.current=null;freeze(null)
 }
 function cursor(e:Pointer){
  const area=line.current!.getBoundingClientRect();
  const t=bound((e.clientX-area.left)/area.width);
  return round(Math.round(100*t*seconds)/(seconds*100))
 }
 function slide(e:Pointer){
  if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
  if(moving.current!=null)preview(cursor(e));else seek(cursor(e))
 }
 function moveKey(){
  const idx=moving.current;
  moving.current=null;highlightKey(null);preview(null);
  if(idx===null||!keys[idx])return;
  const at=ghost??keys[idx].at;
  if(ghost===null||keys.some((q,l)=>l!==idx&&Math.abs(q.at-at)<.00002)){seek(keys[idx].at);return}
  const item={...keys[idx],at};
  apply(keys.map((q,l)=>l===idx?item:q).sort((a,b)=>a.at-b.at));
  view(item);change(false);play(false);command('seek',{at:item.at})
 }
 function keyboard(e:KeyboardEvent){
  if(!ready||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof HTMLTextAreaElement)return;
  if(e.code==='Escape'){finish();return}
  if((e.metaKey||e.ctrlKey)&&e.code==='KeyZ'){e.preventDefault();history(e.shiftKey);return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(active)return;
  if(e.code==='KeyI'||e.code==='KeyK'){e.preventDefault();put(k)}
  if(e.code==='Delete'||e.code==='Backspace'){e.preventDefault();drop()}
  if(['ArrowRight','ArrowLeft'].includes(e.code)){
    e.preventDefault();const n=e.code==='ArrowRight'?1:-1;
    if(e.shiftKey)step(n);else seek(k.at+n/(seconds*30))
  }
 }
 useEffect(()=>{
  window.addEventListener('keydown',keyboard);
  return ()=>window.removeEventListener('keydown',keyboard)
 });
 useEffect(()=>{
  const el=viewport.current;if(!el)return;
  function roll(e:WheelEvent){
   if(active||!ready)return;
   e.preventDefault();
   const next=moveCamera(k,e.shiftKey?'lens':'travel',0,Math.max(-120,Math.min(120,e.deltaY))*.00056);
   update(next)
  }
  el.addEventListener('wheel',roll,{passive:false});
  return ()=>el.removeEventListener('wheel',roll)
 });
 const point=(v:number[])=>[158+v[i]*factor,93-v[j]*factor];
 const path=keys.length>1?Array.from({length:101},(_,n)=>point(sampleCamera(keys,n/100)!.p).join(',')).join(' '):'';
 const pos=point(k.p),target=point(k.t),dir=basis(k);
 const frustum=[-1,1].map(side=>point(k.p.map((v,ix)=>v+(dir.direction[ix]+dir.right[ix]*side*16/k.f)*30/factor)));
 const disabled=active||!ready;
 const full=keys.length>=maxKeys&&atKey<0;
 const allow=()=>{if(automatic&&pending&&!full)put(k)};
 const panel=<div className={c.sidebar}>
  <div className={c.heading}>
   <div><small>Сцена {index+1} · {seconds} с</small><strong>{shots[scene.kind as keyof typeof shots]}</strong></div>
   <button onClick={done} disabled={pending&&full}><Check size={16}/>Готово</button>
  </div>
  <div className={c.card}>
   <div className={c.picker}><button aria-pressed={capture} disabled={disabled} onClick={()=>arm(!capture)}>{capture?'Отменить запись':'Записать движение мышью'}</button></div>
   {capture&&<p className={c.hint}>Проведи по кадру и отпусти. Жест заменит ключи камеры на всю сцену.</p>}
   <div className={c.top}><strong>Траектория</strong><span>{keys.length} / {maxKeys}</span></div>
   <div className={c.picker}>{Object.keys(planes).map(s=><button key={s} onClick={()=>project(s as Plane)} aria-pressed={plane===s}>{s}</button>)}</div>
   <svg className={c.chart} viewBox="0 0 316 186" onPointerMove={changePos} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} aria-label="Траектория камеры и точка взгляда">
    <defs><pattern id="grid" width="15.8" height="15.5" patternUnits="userSpaceOnUse"><path d="M15.8 0 H0 V15.5" fill="none" stroke="#dddeda" strokeWidth="1"/></pattern></defs>
    <rect width="316" height="186" fill="url(#grid)"/>
    <path d="M158 0 V186 M0 93 H316" stroke="#c3c4c0" strokeDasharray="3 3"/>
    <g transform="translate(158,93)">
     <rect x={-(i?1.4:2)*factor} y={j===2?-.21*factor:-1.4*factor} width={(i?2.8:4)*factor} height={j===2?.21*factor:2.8*factor} rx={2} fill="white" stroke="#abaaab"/>
     {plane==='Сверху'&&<path d={'M0 '+(-1.4*factor)+'V'+1.4*factor} stroke="#aaa"/>}
    </g>
    <polygon points={[pos,...frustum].map(v=>v.join(',')).join(' ')} fill="#e93a1f33" stroke="#e93a1faa"/>
    <line x1={pos[0]} y1={pos[1]} x2={target[0]} y2={target[1]} stroke="#6b7280" strokeDasharray="3 3"/>
    <polyline fill="none" stroke="#df3018" strokeWidth="2" points={path}/>
    {keys.map(a=><circle key={a.at} cx={point(a.p)[0]} cy={point(a.p)[1]} r="3" fill="white" stroke="#df3018" strokeWidth="1.5" onClick={()=>seek(a.at)}/>)}
    <g className={c.handle} onPointerDown={e=>pointerStart(e,'t')} transform={'translate('+target.join(',')+')'}>
     <circle r="11" fill="transparent"/><circle r="6" fill="white" stroke="#2b57b8" strokeWidth="2"/><path d="M-9 0H9M0 -9V9" stroke="#2b57b8" strokeWidth="1.6"/>
    </g>
    <g className={c.handle} onPointerDown={e=>pointerStart(e,'p')} transform={'translate('+pos.join(',')+')'}>
     <circle r="12" fill="transparent"/><circle r="8" fill="#df3018" stroke="white" strokeWidth="2"/><circle r="2" fill="white"/>
    </g>
    <text x="8" y="16">{'XYZ'[j]}</text><text x="300" y="178">{'XYZ'[i]}</text>
   </svg>
   <div className={c.legend}><i/>Камера<i/>Точка взгляда</div>
  </div>
  <div className={c.card}>
   <div className={c.top}><strong>Положение</strong><button title="Вернуть исходный ракурс" aria-label="Вернуть исходный ракурс" disabled={disabled} onClick={()=>origin.current&&update({...origin.current,at:k.at})}><RotateCcw size={15}/></button></div>
   <fieldset disabled={disabled} onBlur={allow}>
    {(['p','t'] as const).map(a=><div key={a}><span>{a==='p'?'Камера':'Взгляд'}</span><div className={c.inputs}>{k[a].map((v,n)=><NumberField key={n} name={'XYZ'[n]} value={v} set={x=>modify({[a]:k[a].map((q,l)=>l===n?x:q)})}/>)}</div></div>)}
    <div className={c.picker} aria-label="Объективы">{lenses.map(mm=><button type="button" aria-label={mm+' мм'} aria-pressed={k.f===mm} key={mm} onClick={()=>modify({f:mm})}>{mm}</button>)}</div>
    <div className={c.inputs}><NumberField name="Крен °" step={1} value={k.r} set={r=>modify({r})}/><NumberField name="мм" step={1} value={k.f} set={f=>modify({f})}/></div>
   </fieldset>
   <label className={c.mode}>До следующего ключа
    <span><select aria-label="Интерполяция" value={k.curve} disabled={disabled} onChange={e=>{const q={...k,curve:e.target.value};if(atKey!==-1)put(q);else update(q)}}>{Object.entries(curves).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select><ChevronDown size={16}/></span>
   </label>
   <label className={c.toggle}><input type="checkbox" checked={automatic} onChange={e=>record(e.target.checked)}/>Автоключ при движении</label>
  </div>
  <p>Веди камеру мышью или перетаскивай точки на схеме. Колесо двигает камеру, Shift с колесом меняет фокусное расстояние. Для записи нажми I, пробел запускает сцену.</p>
 </div>;
 return <>
  {mount&&createPortal(panel,mount)}
  <div ref={viewport} className={c.render} data-play={active} onPointerDown={e=>pointerStart(e,e.shiftKey||e.button===1?'pan':e.button===2?'travel':tool)} onPointerMove={changePos} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onContextMenu={e=>e.preventDefault()}>
    {grid&&ready&&!active&&<div className={c.guides}><i/></div>}
    {!ready&&(timeout?<button className={c.wait} onClick={()=>{showRetry(false);again(a=>a+1)}}>Камера не ответила. Повторить</button>:<span className={c.wait}>Подготовка камеры…</span>)}
  </div>
  <div className={c.tools}>{tools.map(([id,n,Icon])=><button key={id} title={n} aria-label={n} aria-pressed={tool===id} onClick={()=>choose(id)}><Icon size={17}/>{tool===id&&<span>{n}</span>}</button>)}
   <i/><button aria-label="Сетка кадра" title="Сетка кадра" aria-pressed={grid} onClick={()=>show(!grid)}><Camera size={17}/></button>
  </div>
  <div className={c.dock}>
   <div className={c.buttons}>
    <button aria-label="Предыдущий ключ" disabled={disabled} onClick={()=>step(-1)}><StepBack size={16}/></button>
    <button className={c.play} aria-label={active?'Пауза сцены':'Проиграть сцену'} disabled={!ready} onClick={toggle}>{active?<Pause size={15}/>:<Play size={15}/>}</button>
    <button aria-label="Следующий ключ" disabled={disabled} onClick={()=>step(1)}><StepForward size={16}/></button>
    <output>{time(k.at*seconds)}<small> / {time(seconds)} с</small></output>
    <div className={c.fill}/>
    <button title="Отменить действие" aria-label="Отменить действие" disabled={!past.length||disabled} onClick={()=>history()}><Undo2 size={16}/></button>
    <button title="Вернуть действие" aria-label="Вернуть действие" disabled={!future.length||disabled} onClick={()=>history(true)}><Redo2 size={16}/></button>
    <button title="Удалить ключ" aria-label="Удалить ключ" disabled={atKey===-1||disabled} onClick={drop}><Trash2 size={16}/></button>
    <button className={c.add} disabled={disabled||full} onClick={()=>put(k)}><DiamondPlus size={16}/>{atKey<0?'Поставить ключ':'Обновить ключ'}</button>
    <button className={c.accept} title="Готово" disabled={pending&&full} onClick={done}><Check size={17}/></button>
   </div>
   <div className={c.ruler} ref={line} aria-label="Время в сцене" role="slider" aria-valuenow={dec(k.at*seconds)} aria-valuemin={0} aria-valuemax={seconds} tabIndex={0}
    onPointerDown={e=>{if(disabled)return; e.currentTarget.setPointerCapture(e.pointerId);if(moving.current==null)seek(cursor(e))}}
    onPointerMove={slide} onPointerUp={moveKey} onPointerCancel={()=>{preview(null);moving.current=null;highlightKey(null)}}>
    <div className={c.ticks}>{Array.from({length:11},(_,n)=><span key={n}>{Math.round(seconds*n*10)/100}</span>)}</div>
    <div className={c.track}>
     <div style={{width:100*k.at+'%'}}/>
     {keys.map((a,n)=><button key={n} aria-pressed={atKey===n} onPointerDown={()=>{if(!disabled){moving.current=n;highlightKey(n)}}} disabled={disabled} onClick={e=>{if(!e.detail)seek(a.at)}} aria-label={'Ключ '+(n+1)+' · '+time(seconds*a.at)+' с'} title={time(seconds*a.at)+' с'} style={{left:100*(draggedKey===n&&ghost!=null?ghost:a.at)+'%'}}><Diamond size={15} fill="currentColor"/></button>)}
    </div>
    <i style={{left:100*(ghost??k.at)+'%'}}/>
   </div>
   <div className={c.hint}>{!ready?'Загружаем сцену':full?'Не более 20 ключей. Выбери ключ для замены.':pending?'Ракурс не записан · нажми I, чтобы зафиксировать':!keys.length?'Выбери ракурс и поставь первый ключ':keys.length===1?'Передвинь бегунок, смени ракурс и добавь второй ключ':'Перетащи ромб, чтобы изменить время ключа'}<span>{keys.length} / {maxKeys}</span></div>
  </div>
 </>;
}
