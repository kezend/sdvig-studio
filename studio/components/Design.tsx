"use client";
import {useEffect,useRef,useState} from 'react';
import {Bookmark,Camera,ChevronDown,ChevronUp,Clapperboard,Copy,FileImage,GripVertical,ImagePlus,Music2,Pause,Play,Plus,RotateCcw,Scissors,Trash2,X} from 'lucide-react';
import {papers,finishes,shapes,insert,shot,duration,shots,joins,moves,lights} from '@/lib/design.mjs';
import type {Book,Design,Scene,Settings,Insert} from '@/lib/studio';
import {physicalLeaf,compactLayout} from '@/reader-src/pdf-layout.mjs';
import {planRows} from '@/reader-src/routes.mjs';
import {Grading} from './Workshop';
import w from './Workshop.module.css';
import {skins} from '@/lib/motion.mjs';
import css from './Editor.module.css';
type Props={book:Book;visible:number[];settings:Settings;apply:(value:Partial<Settings>)=>void;goto:(n:number)=>void;send:(cmd:string,data?:unknown)=>void};
export type Live={playing:boolean;index:number;paused:boolean;ended?:boolean;message?:string};
const names=(o:Record<string,string>,k:string)=>o[k]||k;
const paperNames=Object.fromEntries(Object.entries(papers).map(([k,v])=>[k,v.label]));
function Range({label,v,set,min=0,max=100,unit='%'}:{label:string;v:number;set:(n:number)=>void;min?:number;max?:number;unit?:string}){
 return <label className={css.density}>{label}<output>{v}{unit}</output>
 <input aria-label={label} type="range" min={min} max={max} value={v} onChange={e=>set(+e.currentTarget.value)}/></label>
}
function Choice({label,v,set,options}:{label:string;v:string;set:(v:string)=>void;options:Record<string,string>}){
 return <label className={css.field}>{label}<span className={css.select}><select aria-label={label} value={v} onChange={e=>set(e.target.value)}>
  {Object.entries(options).map(([k,l])=><option key={k} value={k}>{l}</option>)}</select><ChevronDown size={16}/></span></label>
}
function Art({book,label,file,set,audio=false}:{book:Book;label:string;file:string;set:(file:string)=>void;audio?:boolean}){
 const [pending,busy]=useState(false),[error,fail]=useState('');
 const input=useRef<HTMLInputElement>(null),latest=useRef(set);
 useEffect(()=>{latest.current=set},[set]);
 const alive=useRef(true);
 useEffect(()=>{alive.current=true;return ()=>{alive.current=false}},[]);
 async function upload(f:File){
  busy(true);fail('');
  try{
   if(f.size>(audio?15:6)*1024*1024)throw Error('Максимальный размер — '+(audio?15:6)+' МБ.');
   if(!audio){
    const pic=await createImageBitmap(f);
    const ok=pic.width*pic.height<=32000000;pic.close();
    if(!ok)throw Error('Уменьши изображение до 32 Мп.');
   }
   const response=await fetch('/api?op=art&bookId='+book.id,{method:'POST',body:f});
   const data=await response.json() as {file:string;error?:string};if(!response.ok)throw Error(data.error||'Не удалось загрузить файл.');
   if(alive.current)latest.current(data.file)
  }catch(e){if(alive.current)fail(e instanceof Error?e.message:'Проверь формат файла.')}
  finally{if(alive.current)busy(false)}
 }
 return <div className={css.art}>
  <input hidden ref={input} type="file" aria-label={label} accept={audio?'audio/mpeg,.mp3':'image/png,image/jpeg,image/webp'} onChange={e=>{const f=e.target.files?.[0];if(f)void upload(f);e.target.value=''}}/>
  <button disabled={pending} onClick={()=>input.current?.click()} title={file?'Заменить файл':'Загрузить файл'}>
   {audio?<Music2 size={16}/>:file?<img alt="" src={'/api?op=art&preview='+book.id+'&file='+file}/>:<ImagePlus size={16}/>}
   {label}<span>{pending?'Загрузка…':file?'Заменить':'Добавить'}</span>
  </button>
  {file&&<button aria-label={'Убрать · '+label} onClick={()=>set('')}><X size={15}/></button>}
  {error&&<p role="alert">{error}</p>}
 </div>
}
export function Materials({book,visible,settings,apply,goto,send}:Props){
 const d=settings.design;
 const patch=(u:Partial<Design>)=>apply({design:{...d,...u}});
 const layout=compactLayout(book.split);
 const [selected,select]=useState(visible.at(-1)||1);
 const n=visible.includes(selected)?selected:visible.at(-1)||1;
 const leaf=physicalLeaf(layout,n,book.pages) as number[];
 const i=d.leaves.findIndex(v=>leaf.includes(v.page));
 const a=d.leaves[i]||insert({page:n},book.pages);
 const replace=(u:Partial<Insert>)=>{
  const leaves=d.leaves.slice();leaves[i<0?leaves.length:i]={...a,...u};patch({leaves})
 };
 const row=planRows(book.pages,false,layout) as number[][];
 return <>
  <div className={css.heading}>Бумага блока</div>
  <div className={css.choices} role="group" aria-label="Бумага">
  {Object.entries(papers).map(([key,v])=><button key={key} aria-pressed={settings.paper===key} onClick={()=>apply({paper:key as Settings['paper']})}>
   <i data-paper={key}/>{v.label}</button>)}
  </div>
  <Range v={d.weight} label="Плотность" unit=" г/м²" min={60} max={350} set={weight=>patch({weight})}/>
  <Range v={d.wear} label="Износ" set={wear=>patch({wear})}/>
  <p className={css.note}>Плотность меняет толщину блока и изгиб листа при перелистывании.</p>
  <details className={css.vellum}>
   <summary><FileImage size={16}/>Обложка и отделка<span>{names(finishes,d.finish)}</span><ChevronDown size={16}/></summary>
   <div className={css.stockPanel}>
    <div className={css.detailSwitch}>{['Лицо','Корешок','Оборот'].map((l,i)=><button key={l} onClick={()=>send(['front','spine','back'][i])}>{l}</button>)}</div>
    <p>JPG, PNG или WebP до 6 МБ. Для корешка нужен вертикальный макет.</p>
    {Object.entries({front:'Передняя крышка',back:'Задняя крышка',spine:'Корешок',jacket:'Суперобложка'}).map(([key,label])=>
     <Art key={key} book={book} file={d.media[key]} label={label} set={file=>{patch({media:{...d.media,[key]:file}});send(key==='jacket'?'front':key)}}/>)}
    {d.media.jacket&&<button className={css.try} onClick={()=>send('jacket')}>Снять / надеть суперобложку</button>}
    <Choice label="Материал обложки" options={skins} v={d.skin} set={skin=>{patch({skin});send('front')}}/>
    <Choice label="Отделка лицевой стороны" options={finishes} v={d.finish} set={finish=>{patch({finish});send('front')}}/>
    {d.finish!=='plain'&&<>
     <Range label="Интенсивность" v={d.strength} set={strength=>patch({strength})}/>
     <Art book={book} label="Маска отделки" file={d.media.mask} set={mask=>patch({media:{...d.media,mask}})}/>
     <p>Чёрное в маске получает эффект, белое остаётся без отделки. Без маски эффект ложится на тёмные участки макета. Поверни книгу к свету.</p>
    </>}
   </div>
  </details>
  <details className={css.vellum}>
   <summary><Scissors size={16}/>Особые листы<span>{d.leaves.length||'Вклейки и высечка'}</span><ChevronDown size={16}/></summary>
   <div className={css.stockPanel}>
    <Choice label="Перейти к развороту" options={Object.fromEntries(row.map(r=>[r[0],r.join(' – ')]))} v={String(row.find(r=>r.includes(n))?.[0])} set={v=>{select(+v);goto(+v)}}/>
    <div className={css.currentPages}>{visible.map(p=><button key={p} onClick={()=>{select(p);goto(p)}} aria-pressed={p===n}>Стр. {p}</button>)}</div>
    <p>Лист {leaf.join(' / ')}. Размер и вырез сохраняются с двух сторон.</p>
    {i<0?<button className={css.try} disabled={d.leaves.length>=48} onClick={()=>{replace({});goto(n)}}><Plus size={15}/>Настроить лист</button>:<>
     <Choice label="Материал листа" v={a.paper} set={paper=>replace({paper})} options={{'':'Как в блоке',...paperNames}}/>
     <Range label="Плотность листа" min={60} max={350} unit=" г/м²" v={a.weight||d.weight} set={weight=>replace({weight})}/>
     <Range label="Жёсткость листа" v={a.flex} set={flex=>replace({flex})}/>
     <Range label="Залом уголка" v={a.crease} set={crease=>replace({crease})}/>
     <Range label="Ширина вклейки" min={35} v={a.width} set={width=>replace({width})}/>
     <Range label="Высота вклейки" min={35} v={a.height} set={height=>replace({height})}/>
     <Choice label="Высечка" v={a.shape} set={shape=>replace({shape})} options={shapes}/>
     {a.shape!=='none'&&<>
      <Range label="Размер выреза" v={a.size} min={5} max={84} set={size=>replace({size})}/>
      <Range label="От корешка" v={a.x} min={5} max={95} set={x=>replace({x})}/>
      <Range label="От верха" v={a.y} min={5} max={95} set={y=>replace({y})}/>
     </>}
     <Choice label="Конструкция" options={{wing:'Клапан',concertina:'Гармошка',pocket:'Конверт'}} v={a.fold} set={fold=>replace({fold,wing:a.wing||75})}/>
     <Range label="Раскладной клапан" v={a.wing} max={95} set={wing=>replace({wing})}/>
     {a.wing>0&&<>
      <Art key={a.page} book={book} label="Печать на клапане" file={a.art} set={art=>replace({art})}/>
      <button className={css.try} onClick={()=>send('wing',n)}>{a.fold==='pocket'?'Открыть / закрыть конверт':'Развернуть / сложить'}</button>
     </>}
     <button className={css.link} onClick={()=>patch({leaves:d.leaves.filter((_,k)=>k!==i)})}><RotateCcw size={14}/>Обычный лист</button>
    </>}
    {d.leaves.length>0&&<div className={css.markers}>{d.leaves.map(s=><button key={s.page} aria-pressed={leaf.includes(s.page)} onClick={()=>{select(s.page);goto(s.page)}}>{physicalLeaf(layout,s.page,book.pages).join(' / ')}</button>)}</div>}
   </div>
  </details>
  <details className={css.vellum}>
   <summary><Bookmark size={16}/>Ляссе<span>{d.ribbon?'Стр. '+d.ribbon:'Без закладки'}</span><ChevronDown size={16}/></summary>
   <div className={css.stockPanel}>
    <Choice label="Место закладки" v={String(d.ribbon)} set={v=>{patch({ribbon:+v});if(+v)goto(+v)}} options={{0:'Без закладки',...Object.fromEntries(row.map(r=>[r[0],r.join(' – ')]))}}/>
    <button className={css.try} onClick={()=>patch({ribbon:row.find(r=>r.includes(n))?.[0]||n})}>Заложить здесь</button>
    {d.ribbon>0&&<label className={css.thread}>Цвет ленты <input type="color" aria-label="Цвет ленты" value={d.ribbonColor} onChange={e=>patch({ribbonColor:e.target.value})}/></label>}
   </div>
  </details>
 </>
}
const pad=(n:number)=>String(n).padStart(2,'0');
const time=(n:number)=>pad(Math.floor(n/60))+':'+pad(n%60);
export function Director({book,visible,settings,apply,send,live,active,current,focus,openRig}:Props&{live:Live;active:boolean;current:number;focus:(i:number)=>void;openRig:(i:number)=>void}){
 const d=settings.design,{scenes}=d;
 const sel=Math.min(current,scenes.length-1),s=scenes[sel];
 const drag=useRef(-1);
 const [thumbs,setThumbs]=useState<Record<number,string>>({});
 const previewPage=(item:Scene)=>['cover','spine','end','close'].includes(item.kind)?1:item.kind==='back'?book.pages:item.page;
 const list=[...new Set(scenes.map(previewPage))].join(',');
 useEffect(()=>{
  if(!active||!list)return;
  const pages=list.split(',').map(Number);
  const request=()=>send('thumbnails',pages);
  function listen(e:MessageEvent){
   if(e.origin!==location.origin||e.source!==document.querySelector<HTMLIFrameElement>('iframe[title^="Предпросмотр книги"]')?.contentWindow)return;
   if(e.data?.type==='sdvig-ready')request();
   if(e.data?.type==='sdvig-thumb'&&pages.includes(e.data.page)&&typeof e.data.url==='string'&&e.data.url.startsWith('data:image/')){
    setThumbs(prev=>({...Object.fromEntries(pages.filter(n=>prev[n]).map(n=>[n,prev[n]])),[e.data.page]:e.data.url}))
   }
  }
  window.addEventListener('message',listen);request();
  return ()=>window.removeEventListener('message',listen)
 },[active,list,book.versionId,send]);
 const rows=planRows(book.pages,false,compactLayout(book.split)) as number[][];
 const at=(p:number)=>rows.findIndex(r=>r.includes(p));
 const here=visible[0]||1;
 const patch=(u:Partial<Design>)=>apply({design:{...d,...u}});
 const timeAt=useRef(.5);
 const cue=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const clearCue=()=>clearTimeout(cue.current);
 useEffect(()=>clearCue,[active]);
 function edit(u:Partial<Scene>){
  patch({scenes:scenes.map((item,k)=>k===sel?{...item,...u}:item)});
  clearCue();
  cue.current=setTimeout(()=>send('scrub',{index:sel,at:timeAt.current}),180)
 }
 function add(a:Scene){
  const next=scenes.slice();
  next.splice(sel+1,0,a);
  focus(sel+1);patch({scenes:next})
 }
 function move(from:number,to:number){
  if(from<0||to<0||to>=scenes.length)return;
  const next=scenes.slice();next.splice(to,0,...next.splice(from,1));patch({scenes:next});focus(to)
 }
 function example(){
  const start=Math.min(Math.max(0,at(here)),Math.max(0,rows.length-2)),p=rows[start][0],q=rows[start+1]?.[0]||p;
  const ids=['cover','spine','open',p!==q?'turn':'over','fan','wave','close'];
  patch({scenes:ids.map((kind,k)=>shot({kind,seconds:[5,5,6,6,6,6,6][k],move:['in','slide','still','arc','still','still','out'][k],page:k>=3?q:p,light:[5,6,4,4,5,5,5][k],join:k===3?'glide':'fade'},book.pages))});
  focus(0)
 }
 return <div onPointerDownCapture={clearCue} onKeyDownCapture={clearCue}>
  <div className={css.directTop}><strong>{scenes.length?'Мой показ':'Готовый показ'}</strong><span>{time(scenes.length?duration(scenes):40)}</span></div>
  <div className={css.playLine}>
   <button onClick={()=>send(live.playing?'pause':'play')}>{live.playing&&!live.paused?<Pause size={15}/>:<Play size={15}/>}
   {live.playing?live.ended?'Повторить':live.paused?'Продолжить':'Пауза':'Смотреть'}</button>
   {live.playing&&<button onClick={()=>send('stop')}>Завершить</button>}
  </div>
  <button className={css.try} onClick={()=>{
   if(!s)add(shot({page:here,move:'still'},book.pages));
   openRig(s?sel:0)
  }}><Camera size={16}/>Камера в 3D{s?' · Сцена '+(sel+1):''}</button>
  {!scenes.length?<div className={css.intro}>
   <Clapperboard size={28}/><strong>Собери свой показ</strong>
   <p>Начни с открытого разворота или возьми семь готовых сцен и измени ход камеры, свет и темп.</p>
   <button className={css.try} onClick={example}>Взять за основу 7 сцен</button>
  </div>:<>
   <div className={css.timeline} aria-label="Хронометраж">
    {scenes.map((item,i)=><button key={i} style={{flex:item.seconds}} onClick={()=>{focus(i);send('cue',i)}} aria-pressed={i===(live.playing?live.index:sel)} title={names(shots,item.kind)+' · '+item.seconds+' с'} aria-label={'Показать сцену '+(i+1)}/>)}
   </div>
   <div className={w.strip} aria-label="Монтажный стол">
    {scenes.map((item,i)=>{
     const page=previewPage(item);
     const art=page===1?d.media.front:item.kind==='back'?d.media.back:undefined;
     const src=art?'/api?op=art&preview='+book.id+'&file='+art:thumbs[page]||book.cover;
     return <button key={i} draggable title="Перетащи сцену" aria-pressed={i===sel} onDragStart={()=>{drag.current=i}} onDragEnd={()=>{drag.current=-1}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(drag.current,i)}} onClick={()=>{focus(i);send('cue',i)}}>
      <img draggable={false} loading="lazy" src={src} data-view={item.kind} alt=""/><small>{i+1} · {names(shots,item.kind)}</small>
     </button>
    })}
   </div>
   <div className={css.sceneList}>
    {scenes.map((item,i)=><button key={i} draggable onDragStart={()=>{drag.current=i}} onDragEnd={()=>{drag.current=-1}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(drag.current,i)}} aria-pressed={sel===i} data-playing={live.playing&&live.index===i}
     onClick={()=>{focus(i);send('cue',i)}}><GripVertical size={14}/><small>{time(duration(scenes.slice(0,i)))}</small>
     <b>{names(shots,item.kind)}</b><span>{['cover','spine','end','back','close'].includes(item.kind)?'':rows[at(item.page)]?.join('–')}</span><small>{item.seconds} с</small></button>)}
   </div>
  </>}
  <button className={css.try} disabled={scenes.length>=32} onClick={()=>add(shot({page:here},book.pages))}><Plus size={16}/>Добавить сцену</button>
  {s&&<>
   <div className={css.editScene}>
    <strong>Сцена {sel+1}</strong>
    <button aria-label="Сцену выше" disabled={!sel} onClick={()=>move(sel,sel-1)}><ChevronUp size={16}/></button>
    <button aria-label="Сцену ниже" disabled={sel===scenes.length-1} onClick={()=>move(sel,sel+1)}><ChevronDown size={16}/></button>
    <button aria-label="Копировать сцену" disabled={scenes.length>=32} onClick={()=>add({...s})}><Copy size={15}/></button>
    <button aria-label="Удалить сцену" onClick={()=>{focus(Math.max(0,sel-1));patch({scenes:scenes.filter((_,k)=>sel!==k)})}}><Trash2 size={15}/></button>
   </div>
   <Grading key={sel} s={s} edit={edit} seek={at=>{timeAt.current=at;clearCue();send('scrub',{index:sel,at})}}/>
   <Choice label="Содержание" v={s.kind} set={kind=>edit({kind,camera:null,lock:false})} options={shots}/>
   {!['cover','spine','end','back'].includes(s.kind)&&
    <Choice label={s.kind==='turn'?'Перелистнуть на разворот':'Разворот'} v={String(rows[at(s.page)]?.[0])} set={page=>edit({page:+page})}
     options={Object.fromEntries(rows.map(r=>[r[0],r.join(' – ')]))}/>}
   <Range label="Длительность" v={s.seconds} min={1} max={45} unit=" с" set={seconds=>edit({seconds})}/>
   {s.kind==='turn'&&<Range label="Скорость листания" v={s.speed} min={40} max={220} set={speed=>edit({speed})}/>}
   {s.keys.length>0&&<p className={css.note}>Камера движется по ключевым кадрам. Удали ключи в «Камера в 3D», чтобы снова использовать готовое движение.</p>}
   <div className={css.pair}>
    {!s.keys.length&&<Choice label="Камера" v={s.move} set={move=>edit({move})} options={moves}/>}
    <Choice label="Свет" v={String(s.light)} set={light=>edit({light:+light})} options={Object.fromEntries(lights.map((v,i)=>[i,v]))}/>
   </div>
   <label className={css.thread}>Фон сцены <input type="color" aria-label="Фон сцены" value={s.background} onChange={e=>edit({background:e.target.value})}/></label>
   <Choice label="Переход" v={s.join} set={join=>edit({join})} options={joins}/>
   {!s.keys.length&&<Range label="Масштаб" v={s.zoom} min={55} max={300} set={zoom=>edit({zoom})}/>}
   {!s.keys.length&&['spread','turn','over'].includes(s.kind)&&<div className={css.detailSwitch}>
    <button onClick={()=>send('frame',s.page)}><Camera size={15}/>Ракурс</button>
    <button onClick={()=>send('capture',sel)}>Запомнить</button>
    {s.camera&&<button aria-label="Сбросить ракурс" onClick={()=>edit({camera:null})}><RotateCcw size={14}/></button>}
   </div>}
   {!s.keys.length&&['spread','turn','over'].includes(s.kind)&&<p className={css.note}>{s.camera?'Ракурс сохранён.':'Нажми «Ракурс», поверни книгу и нажми «Запомнить».'}</p>}
   <button className={css.try} onClick={()=>send('from',sel)}><Play size={14}/>Смотреть отсюда</button>
   <label className={css.check}><input type="checkbox" checked={settings.view==='show'} onChange={e=>apply({view:e.target.checked?'show':'studio'})}/>Начинать с показа при открытии</label>
   <div className={css.rule}/>
   <div className={css.heading}>Звук</div>
   <Art book={book} file={d.media.music} label="Музыка · MP3" audio set={music=>patch({media:{...d.media,music}})}/>
   {d.media.music&&<Range label="Музыка" v={d.volume} set={volume=>patch({volume})}/>}
   <label className={css.check}><input type="checkbox" checked={d.fx} onChange={e=>patch({fx:e.target.checked})}/>Шорох бумаги и переплёта</label>
   <p className={css.note}>MP3 до 15 МБ. Зритель включает звук в проигрывателе. Если удалить все сцены, вернётся исходный показ на 40 секунд.</p>
  </>}
 </div>
}
