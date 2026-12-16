"use client";
import {useState} from 'react';
import {ArrowUpRight,ScanLine,Expand} from 'lucide-react';
import type {Mark,Report} from './RenderQueue';
import {Select,Slider} from './Workshop';
import c from './Editor.module.css';
import w from './Workshop.module.css';
import r from './Render.module.css';

function describe(values:(number|string)[]){
 return values.slice(0,5).join(', ')+(values.length>5?'…':'')
}
type Props={report:Report|null;choices:Record<string,string>;current:number;ready:boolean;processing:boolean;
 launch:(index:number,at:number,samples:number)=>void;jump:(m:Mark)=>void};
export function FrameCheck({report,choices,current,ready,processing,launch,jump}:Props){
 const [selected,select]=useState<number|null>(null),[position,seek]=useState(50),[amount,choose]=useState('5');
 const [expand,enlarge]=useState('');
 const index=Object.hasOwn(choices,selected??current)?(selected??current):0;
 const active=!!Object.keys(choices).length;
 const hero=report?.frames.find(frame=>frame.ratio===expand);
 const frames=report?.frames||[];
 return <>
  {active&&<>
   <Select name="Сцена для проверки" value={String(index)} choices={choices} change={k=>select(+k)}/>
   <Slider name="Момент сцены" value={position} change={seek}/>
  </>}
  <button className={w.action} disabled={!ready||processing} onClick={()=>launch(index,position/100,1)}><ScanLine size={16}/>Сравнить форматы</button>
  {!active&&<p className={c.note}>Сравнение текущего 3D-вида. Для проверки монтажа добавь сцены в «Анимации».</p>}
  {active&&<>
   <Select name="Точность проверки" choices={{5:'5 кадров на сцену',11:'11 кадров на сцену'}} value={amount} change={choose}/>
   <button className={c.try} disabled={!ready||processing} onClick={()=>launch(index,position/100,+amount)}>Проверить монтаж</button>
  </>}
  {frames.length>0&&<>
   {active&&<div className={w.subtle}>Сцена {frames[0].index+1} · {frames[0].t.toFixed(2)} с</div>}
   <div className={r.frames} aria-label="Сравнение трёх форматов">
    {frames.map(frame=><button key={frame.ratio} aria-pressed={expand===frame.ratio} aria-label={'Увеличить кадр '+frame.ratio} onClick={()=>enlarge(expand===frame.ratio?'':frame.ratio)}>
     <img alt={'Предпросмотр '+frame.ratio} src={frame.url}/><span>{frame.ratio}<Expand size={11}/></span>
    </button>)}
   </div>
   {hero&&<button className={r.hero} aria-label="Свернуть кадр" onClick={()=>enlarge('')}><img alt={'Крупный план '+hero.ratio} src={hero.url}/></button>}
  </>}
  {report&&<>
   <p role="status" className={r.summary}>Проверено кадров · {report.samples}<br/>{report.issues.length?'С замечаниями · '+report.issues.length:'Обрезки и пересечений не найдено'}</p>
   {report.issues.length>0&&<details className={w.fold} open>
    <summary>Замечания по кадрам</summary>
    <div className={r.findings}>
     {report.issues.map((m,i)=><button key={i} disabled={!active||processing} onClick={()=>{select(m.index);seek(Math.round(m.at*100));jump(m)}}>
      <strong>{m.ratio}{active?' · Сцена '+(m.index+1)+' · '+m.t.toFixed(2)+' с':''}{active&&<ArrowUpRight size={14}/>}</strong>
      {m.crop.length>0&&<span>Обрезаны · {describe(m.crop)}</span>}
      {m.out.length>0&&<span>Вне кадра · {describe(m.out)}</span>}
      {m.collisions.length>0&&<span>Пересекаются · {describe(m.collisions.map(pair=>pair.join(' × ')))}</span>}
     </button>)}
    </div>
   </details>}
   <p className={c.note}>Проверка выборочная. Она учитывает края страниц и пересечения разворотов в разлёте. Крупные планы и выход за край могут быть задуманы.</p>
  </>}
 </>
}
