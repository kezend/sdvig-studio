"use client";
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {Aperture,Focus,Layers,Lightbulb,RotateCcw,Download,ChevronDown,Film} from 'lucide-react';
import {layouts,placement,tracks,neutral,sample} from '@/lib/motion.mjs';
import {usesThread} from '@/lib/materials.mjs';
import {compactLayout} from '@/reader-src/pdf-layout.mjs';
import {planRows} from '@/reader-src/routes.mjs';
import type {Book,Settings,Scene,Design} from '@/lib/studio';
import c from './Editor.module.css';
import w from './Workshop.module.css';

type Apply=(settings:Partial<Settings>)=>void;
type Send=(cmd:string,data?:unknown)=>void;
type Props={settings:Settings;apply:Apply;send:Send;book:Book;visible:number[]};
export function Slider({name,value,min=0,max=100,step=1,change,unit='%'}:{name:string;value:number;min?:number;max?:number;step?:number;change:(n:number)=>void;unit?:string}){
 return <label className={c.density}>{name}<output>{Number(value.toFixed(2))}{unit}</output>
 <input aria-label={name} type="range" min={min} max={max} step={step} value={value} onChange={e=>change(e.target.valueAsNumber)}/></label>
}
function xy(e:PointerEvent){
 const box=e.currentTarget.getBoundingClientRect();
 return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height].map(n=>Math.max(0,Math.min(1,n)))
}
const fixed=(n:number)=>Number(n.toFixed(2));
function Pad({title,x,y,change,other,style}:{title:string;x:number;y:number;change:(x:number,y:number)=>void;other?:number[];style?:React.CSSProperties}){
 function update(e:PointerEvent){const [x,y]=xy(e);change(x,y)}
 return <div className={w.pad} style={style} role="group" aria-label={title} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);update(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))update(e)}}>
  <span>{title}</span>{other&&<i style={{left:other[0]*100+'%',top:other[1]*100+'%'}}/>}
  <b style={{left:x*100+'%',top:y*100+'%'}}/>
 </div>
}
const choices={book:'Книга',archive:'Архив',wave:'Волна',tunnel:'Тоннель',fan:'Веер',ring:'Орбита',table:'3D-стол',...layouts};
export function Workshop({settings,apply,book,send,visible}:Props){
 const d=settings.design;
 const patch=(u:Partial<Design>)=>apply({design:{...d,...u}});
 const [source,pick]=useState<'key'|'rim'>('key'),light=d[source],other=d[source==='key'?'rim':'key'];
 const [view,setView]=useState<string>(settings.view in choices?settings.view:'book');
 const rows=planRows(book.pages,false,compactLayout(book.split)) as number[][];
 const [page,select]=useState(rows.find(r=>r.includes(visible[0]))?.[0]||1);
 const item=d.placed.find((m:{page:number})=>m.page===page)||placement({page});
 const move=(u:Partial<typeof item>)=>patch({placed:[...d.placed.filter((p:{page:number})=>p.page!==page),{...item,...u}]});
 function set(key:string){setView(key);send('layout',key)}
 return <>
 <section className={c.settings}>
 <div className={w.heading}><Layers size={17}/>Пространство</div>
 <div className={w.modes}>{Object.entries(choices).map(([v,name])=><button key={v} onClick={()=>set(v)} aria-pressed={v===view}>{name}</button>)}</div>
 {view!=='book'&&<button className={c.try} onClick={()=>apply({view:view as Settings['view']})} disabled={settings.view===view}>{settings.view===view?'Стартовый вид':'Открывать книгу в этом виде'}</button>}
 {['gravity','explode','gallery','layers'].includes(view)&&<Slider name="Расстояние" value={d.scatter} change={scatter=>patch({scatter})}/>}
 {view==='custom'&&<>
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
 <section className={c.settings}>
 <div className={w.heading}><Lightbulb size={17}/>Свет</div>
 <div className={c.choices}>{(['studio','soft','contrast'] as const).map((key,i)=><button key={key} aria-pressed={settings.light===key} onClick={()=>apply({light:key})}><i data-light={key}/>{['Студия','Мягкий','Контраст'][i]}</button>)}</div>
 <label className={c.check}><input type="checkbox" checked={d.lamps} onChange={e=>patch({lamps:e.target.checked})}/>Расположить источники вручную</label>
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
export function Grading({s,edit,seek}:{s:Scene;edit:(o:Partial<Scene>)=>void;seek:(at:number)=>void}){
 const [lane,set]=useState<Lane>('camera'),[at,scrub]=useState(.5);
 const handle=useRef(-1);
 const ch=s.tracks[lane],curve=ch.curve,travel=lane==='book'||lane==='camera';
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
 function jump(t:number){scrub(t);seek(t)}
 return <section className={w.grading}>
 <div className={w.heading}><Film size={16}/>Дорожки сцены<output>{(at*s.seconds).toFixed(2)} с</output></div>
 <div className={w.lanes}>{(Object.keys(tracks) as Lane[]).map(k=>{
  const tr=s.tracks[k],p=k==='camera'||k==='book';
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
 {!Object.hasOwn(layouts,s.kind)&&!['fan','wave','archive','tunnel'].includes(s.kind)&&<>
 <label className={c.check}><input type="checkbox" checked={s.lock} onChange={e=>edit({lock:e.target.checked})}/>Удерживать деталь в центре</label>
 {s.lock&&<Pad x={s.fx/100} y={s.fy/100} title="Точка на странице" change={(x,y)=>edit({fx:Math.round(x*100),fy:Math.round(y*100)})}/>}
 </>}
 <Slider name="Размытие вне фокуса" value={s.dof} change={dof=>edit({dof})}/>
 <Slider name="Размытие в движении" value={s.blur} change={blur=>edit({blur})}/>
 </section>
}
export function Video({send,active,ready}:{send:Send;active:boolean;ready:boolean}){
 const [size,format]=useState('1920x1080'),[progress,load]=useState(-1),[error,fail]=useState(''),[file,result]=useState('');
 const [sound,audio]=useState(true);
 useEffect(()=>{
  function receive(e:MessageEvent){
   const m=e.data;if(e.origin!==location.origin||e.source!==document.querySelector('iframe')?.contentWindow||m?.type!=='sdvig-export')return;
   if(m.blob){result(URL.createObjectURL(m.blob));load(-1)}
   else {load(m.progress??-1);fail(m.error||'')}
  }
  addEventListener('message',receive);return ()=>removeEventListener('message',receive)
 },[]);
 useEffect(()=>()=>{if(file)URL.revokeObjectURL(file)},[file]);
 return <section className={c.settings}>
 <div className={w.heading}><Film size={17}/>Экспорт видео</div>
 <label className={c.field}>MP4 · 24 кадра/с<span className={c.select}><select aria-label="Разрешение видео" value={size} onChange={e=>format(e.target.value)}>
 {['1280x720','1920x1080','1080x1920','3840x2160','2160x3840'].map(n=><option key={n} value={n}>{n.replace('x',' × ')}{n.includes('3840')?' · 4K':''}</option>)}</select><ChevronDown size={16}/></span></label>
 <label className={c.check}><input type="checkbox" checked={sound} onChange={e=>audio(e.target.checked)}/>Со звуком</label>
 {progress<0?<button className={c.try} disabled={!ready||!active} onClick={()=>{result('');fail('');load(0);send('export',{size,sound})}}>Собрать MP4</button>:<button className={c.try} onClick={()=>send('cancel-export')}>Отменить · {progress}%</button>}
 {!active&&<p className={c.note}>Добавь сцены в разделе «Анимация».</p>}
 {file&&<a href={file} download="Sdvig.mp4" className={w.save}><Download size={16}/>Скачать MP4</a>}
 {error&&<p role="alert" className={c.note}>{error}</p>}
 </section>
}
