"use client";
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {Aperture,Focus,Layers,LayoutGrid,List,Lightbulb,RotateCcw,ChevronDown,Film} from 'lucide-react';
import {layouts,placement,tracks,neutral,sample,forces,linePoints} from '@/lib/motion.mjs';
import {Art} from './Art';
import {MotionTile} from './Catalog';
import {grounds,skies,mounts,scenery} from '@/lib/design.mjs';
import {defaultPath} from '@/reader-src/compositions.mjs';
import {usesThread} from '@/lib/materials.mjs';
import {compactLayout} from '@/reader-src/pdf-layout.mjs';
import {planRows} from '@/reader-src/routes.mjs';
import type {Book,Settings,Scene,Design} from '@/lib/studio';
import c from './Editor.module.css';
import w from './Workshop.module.css';

type Apply=(settings:Partial<Settings>)=>void;
type Send=(cmd:string,data?:unknown)=>void;
type Props={view:string;settings:Settings;apply:Apply;send:Send;book:Book;visible:number[]};
export function Slider({name,value,min=0,max=100,step=1,change,unit='%'}:{name:string;value:number;min?:number;max?:number;step?:number;change:(n:number)=>void;unit?:string}){
 const [draft,enter]=useState<string|null>(null);
 const display=String(+value.toFixed(3));
 function commit(text:string){
  const n=Number(text.replace(',','.'));
  enter(null);
  if(!text.trim()||!Number.isFinite(n))return;
  const constrained=Math.max(min,Math.min(max,+(min+Math.round((n-min)/step)*step).toFixed(4)));
  if(constrained!==value)change(constrained)
 }
 return <div className={c.density}>{name}
  <label className={w.precise}>
   <input type="text" inputMode="decimal" aria-label={name+' · точное значение'} value={draft??display} size={Math.max(3,(draft??display).length)}
    maxLength={9} onFocus={e=>e.currentTarget.select()} onChange={e=>enter(e.currentTarget.value)}
    onBlur={()=>{if(draft!=null)commit(draft)}}
    onKeyDown={e=>{
     if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}
     if(e.key==='Escape'){e.preventDefault();e.stopPropagation();enter(null);e.currentTarget.select()}
     if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();commit(String((Number(draft??value)||0)+(e.key==='ArrowUp'?step:-step)))
     }
    }}/>{unit}
  </label>
  <input aria-label={name} type="range" style={{'--progress':((value-min)/(max-min||1)*100)+'%'} as React.CSSProperties} min={min} max={max} step={step} value={value} onChange={e=>change(e.target.valueAsNumber)}/>
 </div>
}
function xy(e:PointerEvent){
 const box=e.currentTarget.getBoundingClientRect();
 return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height].map(n=>Math.max(0,Math.min(1,n)))
}
const fixed=(n:number)=>Number(n.toFixed(2));
export function Pad({title,x,y,change,other,style}:{title:string;x:number;y:number;change:(x:number,y:number)=>void;other?:number[];style?:React.CSSProperties}){
 function update(e:PointerEvent){const [x,y]=xy(e);change(x,y)}
 return <div className={w.pad} style={style} role="group" aria-label={title} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);update(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))update(e)}}>
  <span>{title}</span>{other&&<i style={{left:other[0]*100+'%',top:other[1]*100+'%'}}/>}
  <b style={{left:x*100+'%',top:y*100+'%'}}/>
 </div>
}
const choices={book:'Книга',archive:'Архив',wave:'Волна',tunnel:'Тоннель',fan:'Веер',ring:'Орбита',table:'3D-стол',...layouts};
const silhouettes:Record<string,string>={
 book:'M2 5Q7 4 12 7Q17 4 22 5V19Q17 18 12 21Q7 18 2 19ZM12 7V21',
 archive:'M2 4H10V10H2ZM14 4H22V10H14ZM2 14H10V20H2ZM14 14H22V20H14Z',
 wave:'M2 9Q7 1 12 9T22 9M2 15Q7 7 12 15T22 15',
 tunnel:'M2 4H22V20H2ZM9 10H15V14H9ZM2 4L9 10M22 4L15 10M2 20L9 14M22 20L15 14',
 fan:'M9 3H15V21H9ZM9 9L7 5L2 8L9 21M15 9L17 5L22 8L15 21',
 ring:'M3 17A10.3 5 -29 1 0 21 7A10.3 5 -29 1 0 3 17ZM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
 table:'M6 5H18L23 19H1ZM12 5V19M4 11H20',
 gravity:'M2 5L8 3L10 8L4 10ZM15 6L22 8L20 13L13 11ZM7 16L14 15L15 20L8 21Z',
 explode:'M2 6L12 2L22 6L12 10ZM2 12L12 16L22 12M2 18L12 22L22 18',
 gallery:'M2 4L6 7V17L2 20ZM9 8H15V16H9ZM18 7L22 4V20L18 17Z',
 layers:'M2 10H16V21H2ZM6 7H19V17M10 4H22V14',
 custom:'M2 4H14V13H2ZM17 7H22V19H11V16M6 16V22M3 19H9',
 accordion:'M2 4L7 8L12 4L17 8L22 4V16L17 20L12 16L7 20L2 16ZM7 8V20M12 4V16M17 8V20',
 sphere:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M16 3C10 1 2 18 8 21C14 23 22 6 16 3M3 8Q10 16 21 16',
 cascade:'M4 3H14L12 7H2ZM8 10H18L16 14H6ZM12 17H22L20 21H10Z',
  dna:'M5 2C5 12 19 12 19 22M19 2C19 12 5 12 5 22M6 5H18M6 19H18M9 8H15M9 16H15',
 mobius:'M2 12C3 1 11 5 16 12S24 18 21 9C18 0 11 15 7 15S1 15 2 12ZM2 12C4 23 10 18 13 14M13 8Q18 3 21 9',
 petals:'M12 12C0 0 24 0 12 12C24 0 24 24 12 12C24 24 0 24 12 12C0 24 0 0 12 12Z',
 solar:'M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M2 12a10 6 0 1 0 20 0a10 6 0 1 0 -20 0M7 3q8 8 10 18M19 8h2',
 rain:'M5 2L2 9M12 6L9 13M21 2L18 9M7 15L4 22M18 14L15 21',
 flock:'M2 7Q5 4 8 9Q11 5 14 6M10 15Q13 11 16 17Q18 12 22 13M4 20L7 21L10 19',
 domino:'M3 19V5H6V19ZM10 19L13 6L16 7L13 20ZM16 19L21 11L23 13L18 20Z',
 rooms:'M2 7L12 2L22 7V17L12 22L2 17ZM2 7L12 12L22 7M12 12V22M7 5L17 10V19',
 stairs:'M2 21H8V15H14V9H20V3M2 15V9H8V3H14',
 cube:'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22M2 12L12 17L22 12',
 drain:'M12 12C8 10 15 7 16 12C16 20 4 18 5 10C7 -2 23 3 22 13Q21 23 10 22',
 float:'M2 9L5 3L13 6L10 12ZM12 14L20 11L22 18L14 21ZM3 20L6 15M18 5L21 2',
 burst:'M11 3L13 10L21 6L16 12L22 17L14 15L13 22L10 15L2 18L7 12L2 6L9 10Z',
 fabric:'M2 6Q7 2 12 6T22 6V18Q17 22 12 18T2 18ZM2 12Q7 8 12 12T22 12M7 4V16M17 8V20',
 path:'M2 17C3 -2 17 1 12 12S19 25 22 6M1 17H4V20H1ZM20 3H23V6H20Z',
 vortex:'M3 8C-1 2 23 2 22 7C21 12 4 11 5 8M5 13C9 17 20 14 19 11M8 18Q14 20 16 16M12 21L11 22'
};
const manual=new Set(['custom','path']);
const moving=new Set(['wave','gravity','cascade','vortex','rain','flock','domino','drain','float','burst','fabric']);
const family=(key:string)=>manual.has(key)?3:moving.has(key)?2:1;
const entries=Object.entries(choices);
function LayoutPicker({view,d,select}:{view:string;d:Design;select:(key:string)=>void}){
 const [filter,choose]=useState({index:0,at:view});
 const [hover,highlight]=useState('');
 const [tiles,display]=useState(()=>{
  try{return localStorage.getItem('sdvig-ui-layouts')!=='list'}catch{return true}
 });
 // A mode selected from the command palette or in the reader must remain visible.
 const index=filter.at!==view&&family(view)!==filter.index?0:filter.index;
 const grid=useRef<HTMLDivElement>(null);
 const matches=(key:string)=>!index||index===family(key);
 function show(kind:boolean){
  display(kind);try{localStorage.setItem('sdvig-ui-layouts',kind?'tiles':'list')}catch{}
 }
 useEffect(()=>{
  const root=grid.current;if(!root)return;
  const current=root.querySelector<HTMLElement>('button[aria-pressed=true]:not([data-skip=true])');
  if(!current){root.scrollTop=0;return}
  const y=current.offsetTop;
  if(y<root.scrollTop||y+current.offsetHeight>root.scrollTop+root.clientHeight)
   root.scrollTop=Math.max(0,y-3)
 },[view,index,tiles]);
 return <>
  <div className={w.pickerTitle}><Layers size={17}/>Разлёты
   <div role="group" aria-label="Вид панели разлётов">
    <button aria-label="Миниатюры разлётов" title="Миниатюры" aria-pressed={tiles} onClick={()=>show(true)}><LayoutGrid size={16}/></button>
    <button aria-label="Список разлётов" title="Список" aria-pressed={!tiles} onClick={()=>show(false)}><List size={18}/></button>
   </div>
  </div>
  <div className={w.categories} role="group" aria-label="Группа разлётов">
   {['Все','Формы','Движение','Вручную'].map((name,n)=>
    <button key={name} aria-pressed={index===n} onClick={()=>{choose({index:n,at:view});if(grid.current)grid.current.scrollTop=0}}>{name}</button>
   )}
  </div>
  <div ref={grid} className={w.modes} data-tiles={tiles} role="group" aria-label="Режимы разлёта">
   {entries.map(([key,name])=>
    <button key={key} data-skip={!matches(key)} onClick={()=>{if(!matches(key))choose({index:0,at:key});select(key)}}
      aria-pressed={key===view} title={name} onPointerEnter={e=>{if(e.pointerType==='mouse')highlight(key)}} onPointerLeave={()=>highlight('')}
      onFocus={()=>highlight(key)} onBlur={()=>highlight('')}>
     <span className={w.glyph}>
      {tiles&&key!=='book'&&matches(key)
       ?<MotionTile kind={key} path={d.path} placed={d.placed} animate={hover===key}/>
       :<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={silhouettes[key]}/></svg>}
     </span>
     <span>{name}</span>
    </button>
   )}
  </div>
  <div className={w.activeLayout}><span>В кадре</span>
   <button title="Показать выбранный вид" aria-label="Показать выбранный вид" onClick={()=>{
     choose({index:0,at:view});
     const current=grid.current?.querySelector<HTMLElement>('button[aria-pressed=true]');
     if(current&&grid.current)grid.current.scrollTop=Math.max(0,current.offsetTop-3)
   }}>{choices[view as keyof typeof choices]||choices.book}</button>
  </div>
 </>
}
function DrawLine({points,save}:{points:number[][];save:(line:number[][])=>void}){
 const ref=useRef<number[][]>([]),[sketch,draw]=useState<number[][]>([]);
 const pointer=useRef<number|null>(null);
 const line=sketch.length?sketch:points.length>1?points:defaultPath;
 function add(e:PointerEvent){
  const next=xy(e),last=ref.current.at(-1);
  if(last&&Math.hypot(next[0]-last[0],next[1]-last[1])<.009)return;
  if(ref.current.length===320)ref.current=ref.current.filter((_,i)=>!(i%2));
  ref.current.push(next);draw([...ref.current])
 }
 return <div className={w.line}>
  <div className={c.label}>Нарисуй траекторию<button className={c.link} onClick={()=>save([])}>Сбросить</button></div>
  <svg aria-label="Нарисовать траекторию разворотов" viewBox="0 0 320 200" preserveAspectRatio="none"
   onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0||pointer.current!==null)return;
    e.currentTarget.setPointerCapture(e.pointerId);pointer.current=e.pointerId;ref.current=[];add(e)
   }}
   onPointerMove={e=>{if(pointer.current===e.pointerId)add(e)}}
   onPointerUp={e=>{if(pointer.current===e.pointerId)add(e)}}
   onPointerCancel={e=>{if(pointer.current===e.pointerId){pointer.current=null;ref.current=[];draw([])}}}
   onLostPointerCapture={e=>{
    if(pointer.current!==e.pointerId)return;
    pointer.current=null;if(ref.current.length>1)save(linePoints(ref.current));ref.current=[];draw([])
   }}>
   <polyline fill="none" stroke="#ff583c" strokeWidth="2" points={line.map(([x,y])=>x*320+','+y*200).join(' ')}/>
   {line.map(([x,y],i)=>i%Math.max(1,Math.floor(line.length/10))===0&&<circle key={i} cx={x*320} cy={y*200} r={i?2.5:5} fill={i?'#fff':'#ff583c'}/>)}
  </svg>
  <p className={c.note}>Проведи линию мышью или пальцем. Первая страница окажется у красной точки.</p>
 </div>
}
function Physics({d,patch,restart}:{d:Design;restart:()=>void;patch:(update:Partial<Design>)=>void}){
 const p=d.forces,change=(a:Partial<typeof p>)=>patch({forces:{...p,...a}});
 return <details className={w.fold}>
  <summary>Физика разлёта</summary>
  <label className={c.check}><input type="checkbox" checked={p.paper} onChange={e=>change({paper:e.target.checked})}/>Живая бумага</label>
  {p.paper&&<div className={w.stockPhysics}>
   <p className={c.note}>Плотность из «Материалов» задаёт инерцию. Тонкие листы сильнее гнутся и легче подхватываются ветром.</p>
   <label className={c.check}><input type="checkbox" checked={p.collisions} onChange={e=>change({collisions:e.target.checked})}/>Столкновения разворотов</label>
   <Slider name="Провисание и уголки" value={p.sag} change={sag=>change({sag})}/>
   <Slider name="Тени между листами" value={p.shadows} change={shadows=>change({shadows})}/>
   <label className={c.check}><input type="checkbox" checked={p.settle} onChange={e=>change({settle:e.target.checked})}/>Оседание на стол</label>
   {p.settle&&<>
    <Slider name="До приземления" value={p.drop} min={1} max={18} step={.1} unit=" с" change={drop=>change({drop})}/>
    <p className={c.note}>В конце движения страницы лягут по порядку. В монтаже отсчёт начинается с начала сцены разлёта.</p>
    <button className={c.try} onClick={()=>{change({manual:false});restart()}}><RotateCcw size={14}/>Повторить падение</button>
   </>}
  </div>}
  <label className={c.check}><input type="checkbox" checked={p.manual} onChange={e=>change({manual:e.target.checked})}/>Зафиксировать момент</label>
  <Slider name="Прогресс разлёта" value={p.progress} change={progress=>change({progress,manual:true})}/>
  <Slider name="Гравитация" min={-100} value={p.gravity} change={gravity=>change({gravity})}/>
  <Slider name="Ветер" value={p.wind} change={wind=>change({wind})}/>
  <Slider name="Направление ветра" min={-180} max={180} value={p.heading} unit="°" change={heading=>change({heading})}/>
  <Slider name="Турбулентность" value={p.noise} change={noise=>change({noise})}/>
  <Slider name="Упругость" value={p.spring} change={spring=>change({spring})}/>
  <Slider name="Притяжение" value={p.tether} change={tether=>change({tether})}/>
  {p.tether>0&&<>
   <Pad title="Центр притяжения" x={.5+p.x/200} y={.5-p.y/200} change={(x,y)=>change({x:Math.round((x-.5)*200),y:Math.round((.5-y)*200)})}/>
   <Slider name="Центр по Z" min={-12} max={12} step={.1} unit="" value={p.z} change={z=>change({z})}/>
  </>}
  <Slider name="Задержка листов" min={-100} value={p.lag} change={lag=>change({lag})}/>
  <p className={c.note}>Отрицательная задержка выпускает последние страницы первыми.</p>
  <Slider name="Глубина разлёта" max={200} value={p.depth} change={depth=>change({depth})}/>
  <Slider name="Вращение" min={-180} max={180} unit="°/с" value={p.spin} change={spin=>change({spin})}/>
  <div className={c.detailSwitch}>{['x','y','z'].map(axis=><button key={axis} aria-pressed={p.axis===axis} onClick={()=>change({axis})}>Ось {axis.toUpperCase()}</button>)}</div>
  <button className={c.try} onClick={()=>patch({forces:forces()})}><RotateCcw size={14}/>Сбросить физику</button>
 </details>
}
export function Select({name,value,choices,change}:{name:string;value:string;choices:Record<string,string>;change:(key:string)=>void}){
 return <label className={c.field}>{name}<span className={c.select}><select aria-label={name} value={value} onChange={e=>change(e.target.value)}>
  {Object.entries(choices).map(([v,label])=><option key={v} value={v}>{label}</option>)}</select><ChevronDown size={16}/></span></label>
}
export function Tint({name,value,change}:{name:string;value:string;change:(color:string)=>void}){
 return <label className={c.thread}>{name}<input type="color" aria-label={name} value={value} onChange={e=>change(e.target.value)}/></label>
}
function Environment({book,d,patch,send}:{book:Book;d:Design;patch:(o:Partial<Design>)=>void;send:Send}){
 const s=d.stage,change=(a:Partial<typeof s>)=>patch({stage:{...s,...a}});
 return <section className={c.settings}>
 <div className={w.heading}><Aperture size={17}/>Окружение</div>
 <div className={w.surfaces} role="group" aria-label="Поверхность стола">{Object.entries(grounds).map(([ground,name])=>
 <button key={ground} aria-label={ground==='linen'?'Ткань стола':name} aria-pressed={s.ground===ground} onClick={()=>change({ground})}><i data-surface={ground}/>{name}</button>)}</div>
 {['glass','steel','mirror'].includes(s.ground)&&<Slider name="Отражение" value={s.reflection} change={reflection=>change({reflection})}/>}
 <Select name="Фон сцены" value={s.sky} choices={skies} change={sky=>change({sky})}/>
 {['color','gradient'].includes(s.sky)&&<Tint name="Цвет фона" value={s.color} change={color=>change({color})}/>}
 {s.sky==='gradient'&&<Tint name="Нижний цвет" value={s.second} change={second=>change({second})}/>}
 {s.sky==='photo'&&<Art book={book} file={d.media.backdrop} label="Изображение фона" set={backdrop=>patch({media:{...d.media,backdrop}})}/>}
 <Select name="Свет из окна" value={s.window} choices={{none:'Без рисунка',panes:'Оконная рама',blinds:'Жалюзи'}} change={window=>change({window})}/>
 {s.window!=='none'&&<Slider name="Движение теней" value={s.drift} change={drift=>change({drift})}/>}
 <details className={w.fold}>
  <summary>Подиум и экземпляры</summary>
  <div className={c.detailSwitch}><button onClick={()=>send('front')}>Обложка</button><button onClick={()=>send('frame',Math.min(book.pages,Math.max(2,book.settings.start)))}>Разворот</button></div>
  <Select name="Подставка" value={s.mount} choices={mounts} change={mount=>change({mount})}/>
  {s.mount!=='none'&&<>
   <Tint name="Цвет подиума" value={s.standColor} change={standColor=>change({standColor})}/>
   <Slider name="Высота подиума" value={s.height} min={5} max={120} unit="" change={height=>change({height})}/>
  </>}
  <Slider name="Книг в ряд" value={s.copies} min={1} max={7} unit="" change={copies=>change({copies})}/>
  <Slider name="Книг в стопке" value={s.stack} min={1} max={12} unit="" change={stack=>change({stack})}/>
  <Slider name="Левитация" value={s.float} change={v=>change({float:v})}/>
  <p className={c.note}>Главная книга остаётся интерактивной. У соседних экземпляров тот же макет обложки.</p>
 </details>
 <button className={c.try} onClick={()=>patch({stage:scenery()})}><RotateCcw size={14}/>Сбросить окружение</button>
 </section>
}
export function Workshop({view,settings,apply,book,send,visible}:Props){
 const d=settings.design;
 const patch=(u:Partial<Design>)=>apply({design:{...d,...u}});
 const [source,pick]=useState<'key'|'rim'>('key'),light=d[source],other=d[source==='key'?'rim':'key'];
 const rows=planRows(book.pages,false,compactLayout(book.split)) as number[][];
 const [page,select]=useState(rows.find(r=>r.includes(visible[0]))?.[0]||1);
 const item=d.placed.find((m:{page:number})=>m.page===page)||placement({page});
 const move=(u:Partial<typeof item>)=>patch({placed:[...d.placed.filter((p:{page:number})=>p.page!==page),{...item,...u}]});
 function set(key:string){send('layout',key)}
 return <>
 <section className={c.settings}>
 <LayoutPicker view={view} d={d} select={set}/>
 {view==='path'&&<DrawLine points={d.path} save={path=>patch({path})}/>}
 {view!=='book'&&<button className={c.try} onClick={()=>apply({view:view as Settings['view']})} disabled={settings.view===view}>{settings.view===view?'Стартовый вид':'Открывать книгу в этом виде'}</button>}
 {Object.hasOwn(layouts,view)&&view!=='custom'&&<Slider name="Расстояние" value={d.scatter} change={scatter=>patch({scatter})}/>}
 {!['archive','table','fan','ring'].includes(view)&&<Physics d={d} patch={patch} restart={()=>send('drop')}/>}
 {view==='custom'&&<>
  <button className={c.try} onClick={()=>send('guides','select')}>Выделить рамкой в сцене</button>
  <p className={c.note}>Обведи группу и потяни за номер страницы. Shift добавит разворот к выделению.</p>
  <label className={c.field}>Разворот<span className={c.select}><select aria-label="Разворот в композиции" value={page} onChange={e=>select(+e.target.value)}>
  {rows.map(r=><option key={r[0]} value={r[0]}>{r.join('–')}</option>)}</select><ChevronDown size={16}/></span></label>
  <Pad title={'Стр. '+page+' · X / Y'} x={.5+item.x/20} y={.5-item.y/14} change={(x,y)=>move({x:fixed((x-.5)*20),y:fixed((.5-y)*14)})}/>
  <Slider name="Глубина" value={item.z} min={-14} max={12} step={.1} unit="" change={z=>move({z})}/>
  <Slider name="Размер" value={Math.round(item.scale*100)} min={15} max={300} change={n=>move({scale:n/100})}/>
  <Slider name="Наклон" value={item.tilt} min={-85} max={85} unit="°" change={tilt=>move({tilt})}/>
  <Slider name="Поворот" value={item.angle} min={-180} max={180} unit="°" change={angle=>move({angle})}/>
  <button className={c.try} onClick={()=>patch({placed:d.placed.filter((m:{page:number})=>m.page!==page)})}><RotateCcw size={15}/>Вернуть на сетку</button>
 </>}
 </section>
 <Environment d={d} book={book} patch={patch} send={send}/>
 <section className={c.settings}>
 <div className={w.heading}><Lightbulb size={17}/>Свет</div>
 <div className={c.choices}>{(['studio','soft','contrast'] as const).map((key,i)=><button key={key} aria-pressed={settings.light===key} onClick={()=>apply({light:key})}><i data-light={key}/>{['Студия','Мягкий','Контраст'][i]}</button>)}</div>
 <label className={c.check}><input type="checkbox" checked={d.lamps} onChange={e=>patch({lamps:e.target.checked})}/>Расположить источники вручную</label>
 <button className={c.try} onClick={()=>{if(!d.lamps)patch({lamps:true});send('guides','lights')}}>Переместить свет в сцене</button>
 {d.lamps&&<>
 <div className={c.detailSwitch}>{(['key','rim'] as const).map((key,i)=><button key={key} aria-pressed={source===key} onClick={()=>pick(key)}>{i?'Контровой':'Рисующий'}</button>)}</div>
 <Pad title={'X '+light.x+'   Y '+light.y} x={light.x/16+.5} y={.5-light.y/16} other={[other.x/16+.5,.5-other.y/16]} change={(x,y)=>patch({[source]:{...light,x:fixed(x*16-8),y:fixed(8-y*16)}})}/>
 <Slider name="Высота" value={light.z} min={.5} max={8} step={.1} unit="" change={z=>patch({[source]:{...light,z}})}/>
 <Slider name="Мощность" max={200} value={Math.round(light.gain*100)} change={v=>patch({[source]:{...light,gain:v/100}})}/>
 </>}
 </section>
 <section className={c.settings}>
 <div className={w.heading}><Focus size={17}/>Макросъёмка</div>
 <div className={c.detailSwitch}><button onClick={()=>send('macro','page')}>Бумага и краска</button>{usesThread(settings)&&<button onClick={()=>send('macro','thread')}>{settings.bindingType==='open'?'Стежки':'Корешок'}</button>}</div>
 <Slider name="Фактура волокон" value={d.fiber} change={fiber=>patch({fiber})}/>
 </section>
 </>
}

type Lane=keyof typeof tracks;
export function Grading({s,edit,seek,position}:{s:Scene;position:number;edit:(o:Partial<Scene>)=>void;seek:(at:number)=>void}){
 const [lane,set]=useState<Lane>('camera'),at=position;
 const handle=useRef(-1);
 const ch=s.tracks[lane],curve=ch.curve,travel=lane!=='light'&&lane!=='sound';
 const pos=sample(ch,at,travel);
 const replace=(v:Partial<typeof ch>)=>edit({tracks:{...s.tracks,[lane]:{...ch,...v}}});
 const without=ch.points.filter((q:{at:number})=>q.at!==at);
 const point=(v:number)=>replace({points:[...without,{at,v}].sort((a,b)=>a.at-b.at)});
 function change(e:PointerEvent){
  const i=handle.current;
  if(i<0)return;
  const [x,y]=xy(e),values=curve.slice();
  values[i]=fixed(x);values[i+1]=fixed(1-y);replace({curve:values})
 }
 function jump(t:number){seek(t)}
 return <section className={w.grading}>
 <div className={w.heading}><Film size={16}/>Дорожки сцены<output>{(at*s.seconds).toFixed(2)} с</output></div>
 <div className={w.lanes}>{(Object.keys(tracks) as Lane[]).map(k=>{
  const tr=s.tracks[k],p=k!=='light'&&k!=='sound';
  const poly=Array.from({length:61},(_,i)=>i/60*200+','+(27-23*sample(tr,i/60,p)/(p?1:2))).join(' ');
  return <div className={w.lane} key={k} data-current={lane===k}><button aria-pressed={lane===k} onClick={()=>set(k)}>{tracks[k]}</button>
  <div onPointerDown={e=>{set(k);const x=xy(e)[0],near=tr.points.find((q:{at:number})=>Math.abs(q.at-x)<.035);jump(near?.at??fixed(x))}}>
   <svg viewBox="0 0 200 30" preserveAspectRatio="none"><polyline points={poly} fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
   {tr.points.map((q:{at:number})=><i key={q.at} style={{left:q.at*100+'%'}}/>)}
   <b style={{left:at*100+'%'}}/>
  </div></div>
 })}</div>
 <input className={w.scrub} aria-label="Время в сцене" type="range" min="0" max="100" value={at*100} onChange={e=>jump(+e.target.value/100)}/>
 <div className={w.segment}>{tracks[lane]}<small>{ch.points.length} / 16</small></div>
 <Slider name={travel?'Ход движения':lane==='light'?'Яркость':'Громкость'} value={Math.round(pos*100)} max={travel?100:200} change={x=>{if(without.length<16)point(x/100)}}/>
 <div className={c.detailSwitch}><button disabled={without.length>=16||without.length!==ch.points.length} onClick={()=>point(fixed(pos))}>Добавить ключ</button><button disabled={without.length===ch.points.length} onClick={()=>replace({points:without})}>Удалить ключ</button></div>
 <div className={c.label}>Кривая скорости<button className={c.link} onClick={()=>replace({curve:neutral})}>Линейно</button></div>
 <svg className={w.graph} viewBox="0 0 280 118" preserveAspectRatio="none" aria-label="Кривая Безье" onPointerDown={e=>{
  const [x,y]=xy(e);
  handle.current=Math.hypot(x-curve[0],1-y-curve[1])<Math.hypot(x-curve[2],1-y-curve[3])?0:2;
  e.currentTarget.setPointerCapture(e.pointerId);change(e)
 }} onPointerMove={change} onLostPointerCapture={()=>handle.current=-1}>
 <path d={'M0 118 L'+curve[0]*280+' '+(1-curve[1])*118+' M280 0 L'+curve[2]*280+' '+(1-curve[3])*118} stroke="#9e9e98" strokeWidth="1.5"/>
 <path d={'M0 118 C'+curve[0]*280+' '+(1-curve[1])*118+' '+curve[2]*280+' '+(1-curve[3])*118+' 280 0'} stroke="#df321b" fill="none" strokeWidth="2"/>
 {[0,2].map(i=><circle key={i} cx={curve[i]*280} cy={(1-curve[i+1])*118} r="5" fill="#fff" stroke="#df321b" strokeWidth="2"/>)}
 </svg>
 <div className={c.detailSwitch}>{[[.3,0,.7,1],[.6,0,1,1],[0,0,.4,1]].map((curve,i)=><button key={i} onClick={()=>replace({curve})}>{['Плавно','Разгон','Замедление'][i]}</button>)}</div>
 <p className={c.note}>Выбери дорожку и время. Измени значение, чтобы поставить ключ. Кривая задаёт темп между ключами.</p>
 <div className={w.heading}><Aperture size={16}/>Оптика</div>
 {!Object.hasOwn(layouts,s.kind)&&!['fan','wave','archive','tunnel','ring','table'].includes(s.kind)&&<>
 <label className={c.check}><input type="checkbox" checked={s.lock} onChange={e=>edit({lock:e.target.checked})}/>Удерживать деталь в центре</label>
 {s.lock&&<Pad x={s.fx/100} y={s.fy/100} title="Точка на странице" change={(x,y)=>edit({fx:Math.round(x*100),fy:Math.round(y*100)})}/>}
 </>}
 <Slider name="Размытие вне фокуса" value={s.dof} change={dof=>edit({dof})}/>
 <Slider name="Размытие в движении" value={s.blur} change={blur=>edit({blur})}/>
 </section>
}
