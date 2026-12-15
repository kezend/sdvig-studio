"use client";
import {useState,useMemo} from 'react';
import {ArrowUpRight,Check,ChevronDown,Layers2,Palette} from 'lucide-react';
import type {Settings} from '@/lib/studio';
import {compactLayout,selectedLeaves,physicalLeaf} from '@/reader-src/pdf-layout.mjs';
import {hasStitches,bindings,pageRange,ranges,inkStyles,swatch,families} from '@/lib/materials.mjs';
import css from './Editor.module.css';

type Props={settings:Settings;apply:(update:Partial<Settings>)=>void;goto:(page:number)=>void};
type PaperProps=Props&{visible:number[];pages:number;split:boolean[]};
export function Vellum({settings,apply,goto,visible,pages,split}:PaperProps){
  const {translucency,vellumInk}=settings;
  const layout=useMemo(()=>compactLayout(split),[split]);
  const vellum=selectedLeaves(layout,settings.vellum,pages) as number[];
  const leaf=(n:number)=>physicalLeaf(layout,n,pages) as number[];
  const selected=visible.filter(n=>vellum.includes(n));
  const summary=ranges(vellum);
  const [typed,saveField]=useState({base:summary,value:summary});
  const field=summary===typed.base?typed.value:summary;
  function setField(value:string){saveField({base:summary,value})}
  if(typed.base!==summary)setField(summary);
  const parsed=pageRange(field,pages) as number[]|null;
  const valid=!!parsed;
  function toggle(p:number){
    const value=vellum.includes(p)?vellum.filter(n=>!leaf(p).includes(n)):selectedLeaves(layout,[...vellum,p],pages) as number[];
    apply({vellum:value});
  }
  function submit(){
    if(!parsed)return;
    const all=selectedLeaves(layout,parsed,pages) as number[];
    apply({vellum:all});setField(ranges(all));
    if(parsed.length)goto(parsed.find(n=>!vellum.includes(n))||parsed[0]);
  }
  return <details className={css.vellum}>
    <summary><Layers2 size={16}/>Калька<span title={summary}>{summary?'стр. '+summary:'Выбрать страницы'}</span><ChevronDown size={16}/></summary>
    <div className={css.stockPanel}>
      <div className={css.currentPages}>
        {visible.map(n=><button key={n} aria-pressed={vellum.includes(n)} onClick={()=>{toggle(n);goto(n)}}>
          {vellum.includes(n)&&<Check size={14}/>}Стр. {n}</button>)}
        <button className={css.link} disabled={!vellum.length&&!field} onClick={()=>{apply({vellum:[]});setField('')}}>Сбросить</button>
      </div>
      <form className={css.inputRange} onSubmit={e=>{e.preventDefault();submit()}}>
        <input aria-label="Страницы с калькой" placeholder="2, 5–8, 14" value={field} onChange={e=>setField(e.target.value)}
          aria-invalid={!valid} maxLength={3000}/>
        <button disabled={!valid} type="submit">Применить</button>
      </form>
      {!valid?<p role="alert">Укажи номера от 1 до {pages} через запятую или диапазон.</p>:
       <p>Калька меняет обе стороны листа. {selected.length?selected.map(p=>'Стр. '+p+' · '+(leaf(p).length===2?'оборот '+leaf(p).find(n=>n!==p):'пустой оборот')).join(' / '):'Выбери номер или диапазон.'}</p>}
      <div className={css.folios} role="group" aria-label="Выбор страниц">
        {Array.from({length:pages},(_,i)=>i+1).map(n=>
          <button key={n} aria-label={'Калька на странице '+n} aria-pressed={vellum.includes(n)} title={'Лист · '+leaf(n).join(' / ')} data-onpage={visible.includes(n)}
            onClick={()=>{toggle(n);goto(n)}}>{n}</button>)}
      </div>
      <label className={css.density}>Прозрачность <output>{translucency}%</output>
        <input type="range" min={15} max={95} step={1} value={translucency} onChange={e=>apply({translucency:e.target.valueAsNumber})}/>
      </label>
      <label className={css.density}>Рассеивание света <output>{settings.design.diffusion}%</output>
        <input aria-label="Рассеивание света" type="range" min={0} max={100} value={settings.design.diffusion} onChange={e=>apply({design:{...settings.design,diffusion:e.target.valueAsNumber}})}/>
      </label>
      <div className={css.label}>Печать на кальке</div>
      <div className={css.inks} role="group" aria-label="Печать на кальке">
        {Object.entries(inkStyles).map(([v,name])=><button key={v} aria-pressed={vellumInk===v}
           onClick={()=>apply({vellumInk:v as Settings['vellumInk']})}>{name}</button>)}
      </div>
      <p>{vellumInk==='white'?'Белила заменяют цветную печать. Чем темнее рисунок в PDF, тем плотнее белый слой.':vellumInk==='opaque'?'Белая подложка под рисунком уменьшает просвечивание. Белые поля остаются прозрачными.':'Печатная краска пропускает часть света. Белые поля PDF остаются без краски.'}</p>
      <details className={css.sample}><summary>Как проверить в типографии</summary>
      <p>Попроси пробу на выбранной кальке в масштабе 1:1. Подложи следующую страницу и переверни лист. Проверь текст с обеих сторон, совмещение, высыхание краски и сгиб вдоль волокон.</p>
      <p>Для белил согласуй отдельный слой с типографией. Здесь маска рассчитывается по цвету изображения. Исходный PDF не меняется.</p>
      </details>
      {vellum.includes(1)&&<p>Калька на первой странице видна в раскрытой книге. Печать на обложке остаётся плотной.</p>}
    </div>
  </details>;
}
export function Binding({settings,apply,goto,pages}:Props&{pages:number}){
  const {bindingType,thread}=settings;
  const yarn=hasStitches(bindingType);
  function choose(type:Settings['bindingType'],reset=false){
    const base=swatch[bindingType],target=swatch[type];
    apply({bindingType:type,binding:reset||settings.binding===base[0]?target[0]:settings.binding,
      thread:reset||thread===base[1]?target[1]:thread});
    if(!reset)goto(-3);
  }
  return <>
    <div className={css.label}>Переплёт<button className={css.link} onClick={()=>goto(0)}>Показать корешок <ArrowUpRight size={14}/></button></div>
    <label className={css.field} style={{margin:0}}>
      <span className={css.select}><select aria-label="Вид переплёта" value={bindingType} onChange={e=>{
        const type=e.target.value as Settings['bindingType'];
        choose(type);
      }}>
        {Object.entries(families).map(([group,items])=><optgroup key={group} label={group}>
          {items.map(id=><option key={id} value={id}>{bindings[id as Settings['bindingType']][0]}</option>)}
        </optgroup>)}
      </select><ChevronDown size={16}/></span>
    </label>
    <p className={css.bindHint}>{bindings[bindingType][1]}</p>
    <div className={css.detailSwitch}>
      <button onClick={()=>goto(-1)}>С торца</button>
      <button onClick={()=>goto(-2)}>В раскрытии</button>
      <button onClick={()=>choose(bindingType,true)}>Цвет образца</button>
    </div>
    {pages>48&&families['Брошюры'].includes(bindingType)&&<p className={css.bindHint}>Для {pages} страниц проверь толщину и допустимое число листов у переплётчика. Здесь показан вид шва.</p>}
    {yarn?<div className={css.detailSwitch} role="group" aria-label="Нить переплёта">
      {[true,false].map(on=><button key={String(on)} aria-pressed={settings.design.threadVisible===on} onClick={()=>apply({design:{...settings.design,threadVisible:on}})}>{on?'С нитью':'Без нити'}</button>)}
    </div>:<p className={css.bindHint}>У этого переплёта нет видимой нити.</p>}
    {yarn&&settings.design.threadVisible&&<label className={css.thread}>Цвет нити<span>{thread.toUpperCase()}</span>
      <i style={{background:thread}}><Palette size={15}/><input aria-label="Цвет нити" type="color" value={thread} onChange={e=>apply({thread:e.target.value})}/></i>
    </label>}
  </>;
}
