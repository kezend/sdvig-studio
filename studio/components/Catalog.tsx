'use client';
import {useEffect,useRef,useState} from 'react';
import {Star} from 'lucide-react';
import type {Settings} from '@/lib/studio';
import {flights} from '@/lib/embed.mjs';
import {papers,scenery,assembly,finishes} from '@/lib/design.mjs';
import {previewFlight} from '@/reader-src/catalog.mjs';
import c from './Editor.module.css';
import w from './Catalog.module.css';

const styles=[
 ['Белая студия','white','silk','case8','#ebeae6','#141719','none'],
 ['Утро','wood','warm','open','#b98762','#8b281c','panes'],
 ['Витрина','glass','gloss','case9','#d5e0e2','#21455a','none'],
 ['Мастерская','stone','offset','singer','#8c8d89','#e2381b','blinds'],
 ['Синий зал','mirror','coated','case5','#1e3471','#f5e7cc','none'],
 ['Льняной переплёт','linen','cotton','japanese','#bdae96','#2c3528','panes']
] as const;
const paperList=Object.entries(papers).map(([id,paper])=>({id:'paper.'+id,title:paper.label}));
const styleList=styles.map((v,i)=>({id:'style.'+i,title:v[0]}));
const effects=Object.entries(finishes).map(([id,title])=>({id:'effect.'+id,title}));
const modes=Object.entries(flights).map(([id,title])=>({id:'motion.'+id,title}));
const library=[styleList,paperList,effects,modes];
type Pose=(i:number,add:(w:number,x:number,y:number,z:number,size:number,rx?:number,ry?:number,rz?:number)=>void)=>void;
type Draft=Settings['design'];
export function MotionTile({kind,path,placed,animate=true}:{animate?:boolean;kind:string;path:Draft['path'];placed:Draft['placed']}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current!,ctx=canvas.getContext('2d');if(!ctx)return;
  const reduced=!animate||matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer=0,visible=false;
  function paint(){
   if(!visible||!ctx)return;
   const t=reduced?1:performance.now()/1000;
   const pose:Pose=previewFlight(kind,t,path,placed);
   const shapes:{x:number;y:number;z:number;ax:number;ay:number;bx:number;by:number;i:number}[]=[];
   for(let i=0;i<22;i++)pose(i,(_,x,y,z,size,a=0,b=0,c=0)=>{
    const k=14.7/(1-z/36);
    const {sin,cos}=Math,width=k*size*3.92,height=k*size*2.76;
    shapes.push({x:144+x*k,y:92-y*k,z,ax:width*cos(b)*cos(c),ay:-width*cos(b)*sin(c),
     bx:height*(sin(c)*cos(a)-cos(c)*sin(b)*sin(a)),by:height*(cos(a)*cos(c)+sin(c)*sin(b)*sin(a)),i})
   });
   ctx.clearRect(0,0,288,184);
   for(const p of shapes.sort((a,b)=>a.z-b.z)){
    ctx.save();ctx.transform(p.ax,p.ay,p.bx,p.by,p.x,p.y);
    ctx.fillStyle=p.i%7===2?'#ff4924':'#f6efe3';ctx.globalAlpha=.83+.12*Math.sin(p.i*6);ctx.fillRect(-.495,-.495,.99,.99);
    ctx.fillStyle='#212020';ctx.globalAlpha=.55;
    ctx.fillRect(-.008,-.5,.015,1);ctx.fillRect(-.41,-.37,.32,.5);
    for(let i=0;i<5;i++)ctx.fillRect(.08,-.32+i*.12,.32,.023);
    ctx.restore()
   }
   if(!reduced)timer=window.setTimeout(paint,82)
  }
  const check=new IntersectionObserver(events=>{clearTimeout(timer);visible=events[0].isIntersecting;paint()});
  check.observe(canvas);return ()=>{check.disconnect();clearTimeout(timer)}
 },[kind,path,placed,animate]);
 return <canvas width="288" height="184" ref={ref} aria-hidden="true"/>
}
function Preview({id,d}:{id:string;d:Draft}){
 const [group,key]=id.split('.');
 if(group==='motion')return <MotionTile kind={key} path={d.path} placed={d.placed}/>;
 if(group==='effect')return <i className={w.finish} data-finish={key}><b>Сдвиг</b></i>;
 if(group==='paper'){
  const p=papers[key as keyof typeof papers];
  return <i className={w.stock} style={{backgroundColor:'#'+p.color.toString(16).padStart(6,'0')}}><span style={{opacity:Math.min(.8,p.tooth*.185)}}/>Aa</i>
 }
 const [,material,,,base,cover]=styles[+key];
 return <i className={w.booth} data-material={material} style={{backgroundColor:base}}>
  <span style={{backgroundColor:cover,color:+key===4?'#263194':'#fff'}}><b>Сдвиг</b><em>01—25</em></span>
 </i>
}
export function Catalog({view,settings,apply,send}:{view:string;settings:Settings;apply:(v:Partial<Settings>)=>void;send:(cmd:string,data?:unknown)=>void}){
 const [tab,pick]=useState(0),[chosen,choose]=useState('');
 const [starred,star]=useState<string[]>(()=>{
  try{const a=JSON.parse(localStorage.getItem('sdvig-stars')||'[]');return Array.isArray(a)?a:[]}catch{return []}
 });
 const d=settings.design;
 const options=tab===library.length?library.flat().filter(v=>starred.includes(v.id)):library[tab];
 function toggle(key:string){
  const next=starred.includes(key)?starred.filter(k=>k!==key):[...starred,key];
  star(next);try{localStorage.setItem('sdvig-stars',JSON.stringify(next))}catch{}
 }
 function activate(id:string){
  const [type,key]=id.split('.');choose(id);
  if(type==='motion'){
   apply({view:key as Settings['view']});
   send('layout',key);return
  }
  if(type==='effect'){
   apply({design:{...d,finish:key}});send('front');return
  }
  if(type==='paper'){apply({paper:key as Settings['paper']});return}
  const [,ground,paper,bindingType,color,binding,window]=styles[+key];
  apply({bindingType,binding,paper,light:ground==='stone'?'contrast':'studio',view:'case',
   design:{...d,skin:ground==='linen'?'cloth':ground==='glass'?'plastic':'paper',
    stage:scenery({ground,window,sky:ground==='mirror'?'gradient':'stock',color,second:'#080f1c',
      mount:ground==='stone'?'disc':'none',float:ground==='mirror'?41:0,reflection:58}),
    build:assembly({...d.build,corner:+key===0?36:0,board:+key===0?43:0})}});
  send('front')
 }
 return <div className={w.catalog}>
  <div className={w.tabs}>{['Стили','Бумага','Отделка','Разлёты','Избранное'].map((v,i)=><button key={i} onClick={()=>pick(i)} aria-pressed={tab===i} aria-label={v} title={v}>{i===library.length?<Star size={15}/>:v}</button>)}</div>
  <div className={w.tiles}>{options.map(({id,title})=><div key={id} className={w.tile}>
   <button className={w.apply} aria-label={title} aria-pressed={(id.startsWith('style.')&&chosen===id)||id==='paper.'+settings.paper||id==='motion.'+view||id==='effect.'+d.finish} onClick={()=>activate(id)}><Preview id={id} d={d}/><span>{title}</span></button>
   <button className={w.star} aria-pressed={starred.includes(id)} aria-label={(starred.includes(id)?'Убрать из избранного · ':'В избранное · ')+title} onClick={()=>toggle(id)}><Star size={15} fill={starred.includes(id)?'currentColor':'none'}/></button>
  </div>)}</div>
  {!options.length&&<p className={c.note}>Нажми звёздочку у стиля, бумаги, отделки или разлёта, чтобы собрать свою подборку.</p>}
  {options.length>0&&<p className={c.note}>Выбери карточку, чтобы применить её к книге. Изменение можно отменить.</p>}
 </div>
}
