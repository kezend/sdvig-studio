"use client";
import {useEffect,useEffectEvent,useRef,useState} from 'react';
import {Bookmark,Camera,ChevronDown,ChevronUp,Clapperboard,Copy,FileImage,GripVertical,Pause,Play,Plus,RotateCcw,Scissors,Trash2} from 'lucide-react';
import {papers,edges,finishes,shapes,insert,shot,duration,shots,joins,moves,lights} from '@/lib/design.mjs';
import type {Book,Design,Scene,Settings,Insert} from '@/lib/studio';
import {physicalLeaf,compactLayout} from '@/reader-src/pdf-layout.mjs';
import {planRows} from '@/reader-src/routes.mjs';
import {AutoDirector} from './AutoDirector';
import {Lenses,FilmStrip,ArtDirection,SoundWave} from './Montage';
import {stillAt,needsField} from '@/reader-src/movie.mjs';
import {Art} from './Art';
import {Grading,Slider,Tint} from './Workshop';
import {timecode} from '@/lib/rhythm.mjs';
import {skins} from '@/lib/motion.mjs';
import css from './Editor.module.css';
type Props={book:Book;visible:number[];settings:Settings;apply:(value:Partial<Settings>)=>void;goto:(n:number)=>void;send:(cmd:string,data?:unknown)=>void};
export type Live={playing:boolean;index:number;paused:boolean;ended?:boolean;message?:string};
const names=(o:Record<string,string>,k:string)=>o[k]||k;
const paperNames=Object.fromEntries(Object.entries(papers).map(([k,v])=>[k,v.label]));
function Range({label,v,set,min=0,max=100,unit='%'}:{label:string;v:number;set:(n:number)=>void;min?:number;max?:number;unit?:string}){
 return <Slider name={label} unit={unit} min={min} max={max} value={v} step={unit===' с'?.001:1} change={set}/>
}
function Choice({label,v,set,options}:{label:string;v:string;set:(v:string)=>void;options:Record<string,string>}){
 return <label className={css.field}>{label}<span className={css.select}><select aria-label={label} value={v} onChange={e=>set(e.target.value)}>
  {Object.entries(options).map(([k,l])=><option key={k} value={k}>{l}</option>)}</select><ChevronDown size={16}/></span></label>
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
 const b=d.build;
 const assemble=(part:Partial<typeof b>,front=false)=>{
  patch({build:{...b,...part}});if(front)send('front')
 };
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
   <summary><FileImage size={16}/>Края и форзацы<span>{names(edges,b.edge)}</span><ChevronDown size={16}/></summary>
   <div className={css.stockPanel}>
    <Range label="Углы страниц" v={b.corner} set={corner=>assemble({corner})}/>
    <Range label="Углы обложки" v={b.board} set={board=>assemble({board})}/>
    <Choice label="Обрез" v={b.edge} options={edges} set={edge=>assemble({edge})}/>
    {b.edge!=='paper'&&b.edge!=='photo'&&<Tint name="Цвет обреза" value={b.ink} change={ink=>assemble({ink})}/>}
    {b.edge==='fade'&&<Tint name="Второй цвет" value={b.tail} change={tail=>assemble({tail})}/>}
    {b.edge==='photo'&&<Art book={book} file={d.media.edge} label="Изображение на обрезе" set={edge=>patch({media:{...d.media,edge}})}/>}
    <div className={css.detailSwitch}><button onClick={()=>send('front')}>Крышка</button><button onClick={()=>send('edge')}>Посмотреть обрез</button></div>
    <Art book={book} file={d.media.frontEnd} label="Передний форзац" set={frontEnd=>{patch({media:{...d.media,frontEnd}});send('endpaper',1)}}/>
    <Art book={book} file={d.media.rearEnd} label="Задний форзац" set={rearEnd=>{patch({media:{...d.media,rearEnd}});send('endpaper',book.pages)}}/>
    <div className={css.detailSwitch}><button disabled={!d.media.frontEnd} onClick={()=>send('endpaper',1)}>В начало</button><button disabled={!d.media.rearEnd} onClick={()=>send('endpaper',book.pages)}>В конец</button></div>
   </div>
  </details>
  <details className={css.vellum}>
   <summary><Bookmark size={16}/>Аксессуары и футляр<ChevronDown size={16}/></summary>
   <div className={css.stockPanel}>
    {([['elastic','Резинка'],['clip','Скрепка'],['seal','Наклейка'],['plastic','Прозрачная обложка'],['box','Съёмный футляр']] as const).map(([k,name])=>
     <label key={k} className={css.check}><input type="checkbox" checked={b[k]} onChange={e=>assemble({[k]:e.target.checked},true)}/>{name}</label>)}
    {(b.elastic||b.seal)&&<Tint name="Цвет аксессуаров" value={b.accent} change={accent=>assemble({accent})}/>}
    {b.seal&&<Art book={book} file={d.media.sticker} label="Макет наклейки" set={sticker=>patch({media:{...d.media,sticker}})}/>}
    {b.box&&<>
     <Tint name="Цвет футляра" value={b.boxColor} change={boxColor=>assemble({boxColor})}/>
     <Art book={book} file={d.media.caseArt} label="Печать на футляре" set={caseArt=>patch({media:{...d.media,caseArt}})}/>
     <Range label="Выдвинуть книгу" v={b.slide} set={slide=>assemble({slide})}/>
     <button className={css.try} onClick={()=>assemble({slide:b.slide>50?0:100},true)}>{b.slide>50?'Надеть футляр':'Снять футляр'}</button>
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
     {a.shape==='svg'&&<>
      <Art key={'svg'+a.page} book={book} stencil file={a.stencil} label="Контур высечки · SVG" set={stencil=>replace({stencil})}/>
      <p>Замкнутые контуры до 2 МБ. Прозрачные области сохранят бумагу.</p>
     </>}
     {a.shape!=='none'&&<>
      <Range label="Размер выреза" v={a.size} min={5} max={84} set={size=>replace({size})}/>
      <Range label="От корешка" v={a.x} min={5} max={95} set={x=>replace({x})}/>
      <Range label="От верха" v={a.y} min={5} max={95} set={y=>replace({y})}/>
     </>}
     <Choice label="Конструкция" options={{wing:'Клапан',concertina:'Гармошка',pocket:'Конверт',poster:'Постер',photo:'Фотография',card:'Карточка'}} v={a.fold} set={fold=>replace({fold,wing:a.wing||75})}/>
     <Range label={a.fold==='wing'?'Раскладной клапан':'Размер вложения'} v={a.wing} max={95} set={wing=>replace({wing})}/>
     {a.wing>0&&<>
      <Art key={a.page} book={book} label={a.fold==='wing'?'Печать на клапане':'Изображение вложения'} file={a.art} set={art=>replace({art})}/>
      <button className={css.try} onClick={()=>send('wing',n)}>{a.fold==='pocket'?'Открыть / закрыть конверт':['photo','card'].includes(a.fold)?'Вынуть / вложить':'Развернуть / сложить'}</button>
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
export function Director({book,visible,settings,apply,send,live,active,current,focus,openRig}:Props&{live:Live;active:boolean;current:number;focus:(i:number)=>void;openRig:(i:number)=>void}){
 const d=settings.design,{scenes}=d;
 const sel=Math.min(current,scenes.length-1),s=scenes[sel];
 const drag=useRef(-1);
 const [thumbs,setThumbs]=useState<Record<number,string>>({});
 const [copied,copy]=useState<Scene|null>(null);
 const [position,setPosition]=useState(.5);
 const song=d.media.music;
 const musicURL=song?'/api?op=art&preview='+book.id+'&file='+song:'';
 const signature=JSON.stringify(settings);
 const playing=live.playing&&!live.paused;
 useEffect(()=>{
  if(!active||!scenes.length||playing)return;
  const token=String(Math.random());
  const request=()=>send('thumbnails',{token});
  function listen(e:MessageEvent){
   if(e.origin!==location.origin||e.source!==document.querySelector<HTMLIFrameElement>('iframe[title^="Предпросмотр книги"]')?.contentWindow)return;
   if(e.data?.type==='sdvig-ready')request();
   if(e.data?.type==='sdvig-thumb'&&e.data.token===token&&typeof e.data.url==='string'&&e.data.url.startsWith('data:image/')){
    setThumbs(prev=>({...prev,[e.data.index]:e.data.url}))
   }
  }
  window.addEventListener('message',listen);
  const later=setTimeout(request,450);
  return ()=>{clearTimeout(later);window.removeEventListener('message',listen);send('thumbnails',null)}
 },[active,playing,signature,scenes.length,book.versionId,send]);
 const rows=planRows(book.pages,false,compactLayout(book.split)) as number[][];
 const at=(p:number)=>rows.findIndex(r=>r.includes(p));
 const here=visible[0]||1;
 const patch=(u:Partial<Design>)=>apply({design:{...d,...u}});
 const timeAt=useRef(.5);
 function selectClip(i:number){
  setPosition(.5);timeAt.current=.5;focus(i);send('cue',i)
 }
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
 function freeze(index:number,at:number){
  if(!scenes[index]||scenes.length>=32)return;
  clearCue();
  const snapshot=stillAt(scenes,index,at),next=scenes.slice();
  next.splice(index+1,0,snapshot);focus(index+1);patch({scenes:next});
  setPosition(.5);timeAt.current=.5;
  cue.current=setTimeout(()=>send('cue',index+1),110)
 }
 const positionOnPause=useEffectEvent((index:number,at:number)=>{
  if(!active||!scenes[index]||!Number.isFinite(at))return;
  if(sel!==index)focus(index);
  const x=+Math.max(0,Math.min(1,at)).toFixed(4);
  timeAt.current=x;setPosition(x)
 });
 const grab=useEffectEvent((index:number,at:number)=>{
  if(active&&Number.isInteger(index)&&Number.isFinite(at))freeze(index,at)
 });
 useEffect(()=>{
  if(!active)return;
  function receive(e:MessageEvent){
   if(e.origin!==location.origin||e.source!==document.querySelector<HTMLIFrameElement>('iframe[title^="Предпросмотр книги"]')?.contentWindow)return;
   if(e.data?.type==='sdvig-moment')grab(e.data.index,e.data.at);
   if(e.data?.type==='sdvig-take'&&e.data.live?.paused)positionOnPause(e.data.live.index,e.data.live.at)
  }
  window.addEventListener('message',receive);return ()=>window.removeEventListener('message',receive)
 },[active]);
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
  <div className={css.directTop}><strong>{scenes.length?'Мой показ':'Готовый показ'}</strong><span>{timecode(scenes.length?duration(scenes):40)}</span></div>
  <div className={css.playLine}>
   <button onClick={()=>send(live.playing?'pause':'play')}>{live.playing&&!live.paused?<Pause size={15}/>:<Play size={15}/>}
   {live.playing?live.ended?'Повторить':live.paused?'Продолжить':'Пауза':'Смотреть'}</button>
   {live.playing&&<button onClick={()=>send('stop')}>Завершить</button>}
  </div>
  <AutoDirector key={book.versionId} active={active} scenes={scenes} rows={rows} current={here} send={send} assemble={(next,play)=>{
   clearCue();timeAt.current=.5;setPosition(.5);focus(0);
   patch({scenes:next});
   send(play?'from':'cue',0)
  }}/>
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
    {scenes.map((item,i)=><button key={i} style={{flex:item.seconds}} onClick={()=>selectClip(i)} aria-pressed={i===(live.playing?live.index:sel)} title={names(shots,item.kind)+' · '+item.seconds+' с'} aria-label={'Показать сцену '+(i+1)}/>)}
   </div>
   <FilmStrip {...{book,scenes,sel,thumbs,move}} select={selectClip} resize={(i,seconds)=>{
    patch({scenes:scenes.map((item,k)=>k===i?{...item,seconds}:item)});focus(i)
   }}/>
   {song&&<SoundWave key={song} src={musicURL} active={active} position={position} scenes={scenes} set={scenes=>patch({scenes})} index={live.playing&&scenes[live.index]?live.index:sel} seek={(index,at)=>{
     clearCue();focus(index);timeAt.current=at;setPosition(at);send('scrub',{index,at})
   }}/>}
   <div className={css.sceneList}>
    {scenes.map((item,i)=><button key={i} draggable onDragStart={()=>{drag.current=i}} onDragEnd={()=>{drag.current=-1}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();move(drag.current,i)}} aria-pressed={sel===i} data-playing={live.playing&&live.index===i}
     onClick={()=>selectClip(i)}><GripVertical size={14}/><small>{timecode(duration(scenes.slice(0,i)))}</small>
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
   <div className={css.detailSwitch}>
    <button onClick={()=>copy(s)}>Скопировать настройки</button>
    <button disabled={!copied} onClick={()=>{
     if(!copied)return;
     edit({...copied,kind:s.kind,page:s.page,seconds:s.seconds,still:s.still})
    }}>Применить</button>
   </div>
   {copied&&<p className={css.note}>Скопированы камера, свет, оформление, движение и звук. Выбери сцену и нажми «Применить».</p>}
   <Lenses s={s} rows={rows} edit={edit}/>
   <ArtDirection s={s} settings={settings} edit={edit}/>
   <Grading key={sel} s={s} edit={edit} position={position} seek={at=>{setPosition(at);timeAt.current=at;clearCue();send('scrub',{index:sel,at})}}/>
   {s.still?<button className={css.try} onClick={()=>edit({still:null})}>Снять стоп-кадр</button>:
    <button className={css.try} disabled={scenes.length>=32} onClick={()=>{
     if(live.playing&&(!live.paused||live.index!==sel))send('grab');
     else freeze(sel,timeAt.current)
    }}>Сохранить момент как сцену{live.playing&&(!live.paused||live.index!==sel)?' · из показа':' · '+(s.seconds*position).toFixed(2)+' с'}</button>}
   <Choice label="Содержание" v={s.kind} set={kind=>edit({kind,camera:null,lock:false,still:null})} options={shots}/>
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
   {s.join==='morph'&&(!needsField(s)||!needsField(scenes[sel-1]))&&<p className={css.note}>Для плавного превращения выбери разлёт в этой и предыдущей сценах.</p>}
   <label className={css.check}><input type="checkbox" checked={d.repeat} onChange={e=>patch({repeat:e.target.checked})}/>Повторять весь показ</label>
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
   <Art book={book} file={d.media.music} label="Музыка · MP3" audio set={music=>patch({media:{...d.media,music},scenes:music?scenes:scenes.map(s=>({...s,bpm:0}))})}/>
   {d.media.music&&<Range label="Музыка" v={d.volume} set={volume=>patch({volume})}/>}
   <label className={css.check}><input type="checkbox" checked={d.fx} onChange={e=>patch({fx:e.target.checked})}/>Шорох бумаги и переплёта</label>
   <p className={css.note}>MP3 до 15 МБ. Зритель включает звук в проигрывателе. Если удалить все сцены, вернётся исходный показ на 40 секунд.</p>
  </>}
 </div>
}
