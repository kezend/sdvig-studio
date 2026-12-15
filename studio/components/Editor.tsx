"use client";

import {useCallback,useEffect,useRef,useState,useEffectEvent} from 'react';
import {Workshop,Video,Slider} from './Workshop';
import {Tools,tabs,type Panel} from './Tools';
import {Undo2,Redo2,Search,SlidersHorizontal,BookOpen,Layers,Sun,Film,Globe,Ellipsis,ChartColumn,MessageCircle,Check,ChevronDown,ChevronLeft,CloudCheck,History,LoaderCircle,Maximize2,Minimize2,Palette,RefreshCw,Share2,Upload} from "lucide-react";
import {trimLabel} from '@/lib/format.mjs';
import {Materials,Director,type Live} from './Design';
import {Vellum,Binding} from './Materials';
import {action} from '@/lib/client';
import {views,type Book,type Settings} from '@/lib/studio';
import type {Sheet} from './Studio';
import css from './Editor.module.css';
import {Review} from './Team';
import {CameraStudio} from './CameraStudio';

type Props={book:Book;onChange:(b:Book)=>void;onHome:()=>void;onPanel:(s:Sheet)=>void};
type Draft=Pick<Book,"title"|"author"|"settings">;
const swatches=[['#142544','Синий'],['#272623','Угольный'],['#ddd7c8','Льняной'],['#923631','Бордовый'],['#e73119','Красный'],['#345042','Хвойный']];

const editTime=()=>performance.now();
const icons=[BookOpen,Layers,Sun,Film,Globe];
type Offline={html:string;copies:()=>Promise<{at:number;draft:Draft}[]>;save:(draft:Draft)=>Promise<Book>;download:(draft:Draft)=>void};
const localStudio=()=>typeof window==='undefined'?undefined:(window as Window & {sdvigOffline?:Offline}).sdvigOffline;
const current=(b:Draft)=>({title:b.title,author:b.author,settings:b.settings});
const same=(a:Draft,b:Draft)=>JSON.stringify(current(a))===JSON.stringify(current(b));

export default function Editor({book,onHome,onPanel,onChange}:Props){
  const offline=book.id==='local-sdvig'?localStudio():undefined;
  const [tools,menu]=useState<Panel|null>(null);
  const [floating,show]=useState(false);
  const [recovery,recover]=useState<Draft|null>(null);
  const [undo,setUndo]=useState<Draft[]>([]),[redo,setRedo]=useState<Draft[]>([]);
  const group=useRef({key:'',at:0});
  const storageKey='sdvig:recovery:'+book.id+':'+book.versionId;
  const [draft,setDraft]=useState<Draft>(()=>current(book));
  const [format,setFormat]=useState(book.trim);
  const [visible,showPages]=useState<number[]>([book.settings.start]);
  const destination=useRef<number|null>(null);
  const ready=useRef(false);
  const reviewer=book.role==='reviewer';
  const [section,tab]=useState(reviewer?4:0);
  const [loaded,markReady]=useState(false);
  const sessionKey=storageKey+':panel';

  useEffect(()=>{
    if(reviewer||!loaded||!visible[0])return;
    try{sessionStorage.setItem(sessionKey,JSON.stringify({section,page:visible[0]}))}catch{}
  },[sessionKey,loaded,reviewer,section,visible]);
  const [camera,rig]=useState<number|null>(null);
  const [selected,focus]=useState(0);
  const [mount,panel]=useState<HTMLDivElement|null>(null);
  const rigOpen=camera!==null&&section===3&&!reviewer;
  const [live,setLive]=useState<Live>({playing:false,paused:false,index:0});
  const inspector=useRef<HTMLElement>(null);
  const frame=useRef<HTMLIFrameElement>(null);
  const latest=useRef(draft);
  const send=useCallback((cmd:string,data?:unknown)=>{
    if(cmd==='thumbnails'){
      frame.current?.contentWindow?.postMessage({type:'sdvig-thumbnails',data},location.origin);return
    }
    if(cmd==='move'){
      frame.current?.contentWindow?.postMessage({type:'sdvig-move',data},location.origin);return
    }
    frame.current?.contentWindow?.postMessage({type:'sdvig-preview',...latest.current,cmd,data},location.origin)
  },[]);
  function finishRig(){
    rig(null);send('stop');inspector.current?.scrollTo(0,0)
  }
  const [large,expand]=useState(false);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  const inFlight=useRef<Promise<boolean>|null>(null);
  const saved=useRef(book);
  const {settings}=draft;
  const changed=!same(draft,book);
  useEffect(()=>{saved.current=book},[book]);
  function changeTab(k:number,target?:string){
    if(reviewer&&k!==4)return;
    if(rigOpen)finishRig();else if(k!==3&&live.playing)send('stop');
    tab(k);show(false);
    requestAnimationFrame(()=>{
     const root=inspector.current;if(!root)return;
     root.scrollTo(0,0);
     if(!target){if(innerWidth<=800)root.scrollIntoView({block:'start'});return}
     const match=Array.from(root.querySelectorAll<HTMLElement>('label,summary,button,div,[aria-label]')).find(el=>!el.closest('[hidden]')&&(el.getAttribute('aria-label')===target||el.tagName==='SUMMARY'&&el.textContent?.trim().startsWith(target)||el.firstChild?.textContent?.trim().startsWith(target)&&el.firstChild?.nodeType===3||el.childElementCount<=2&&el.textContent?.trim()===target));
     if(match?.tagName==='SUMMARY')match.parentElement?.setAttribute('open','');
     if(k===2&&match?.tagName==='BUTTON')match.click();
     match?.scrollIntoView({block:'center',behavior:'smooth'});
     match?.animate([{backgroundColor:'#ffd8cf'},{backgroundColor:'transparent'}],{duration:900})
    })
  }
  function saveRecovery(value:Draft){
    try{localStorage.setItem(storageKey,JSON.stringify({value,updatedAt:saved.current.updatedAt}))}catch{}
  }
  function historyStep(forward=false){
    const from=forward?redo:undo,target=from.at(-1);if(!target||reviewer)return;
    const prev=latest.current;
    (forward?setUndo:setRedo)(items=>[...items.slice(-49),prev]);
    (forward?setRedo:setUndo)(from.slice(0,-1));
    group.current.at=0;setError('');latest.current=target;saveRecovery(target);setDraft(target)
  }
  function edit(update:Partial<Draft>) {
    if(reviewer)return;
    setError('');
    const previous=latest.current,next={...previous,...update};
    if(same(previous,next))return;
    const key=update.settings?Object.keys(next.settings).filter(k=>next.settings[k as keyof Settings]!==previous.settings[k as keyof Settings]).join('/')+':'+Object.keys(next.settings.design).filter(k=>next.settings.design[k as keyof typeof next.settings.design]!==previous.settings.design[k as keyof typeof next.settings.design]).join('/'):Object.keys(update).join('/');
    const now=editTime();
    if(group.current.key!==key||now-group.current.at>460||!(document.activeElement instanceof HTMLInputElement)||document.activeElement.type==='checkbox')setUndo(items=>[...items.slice(-49),previous]);
    group.current={key,at:now};setRedo([]);
    latest.current=next;saveRecovery(next);
    setDraft(latest.current);
  }
  function apply(update:Partial<Settings>){
    edit({settings:{...latest.current.settings,...update}});
  }
  function sync(){
    if(!ready.current)return;
    frame.current?.contentWindow?.postMessage({type:'sdvig-preview',...latest.current,destination:destination.current},location.origin);
    destination.current=null;
  }
  function goto(page:number){destination.current=page;sync()}
  const resume=useEffectEvent(()=>{
    if(reviewer)return;
    try{
      const data=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(data?.value?.settings&&data.value.title!==undefined&&!same(data.value,book))recover(data.value);
    }catch{}
    try{
      const s=JSON.parse(sessionStorage.getItem(sessionKey)||'null');
      if(Number.isInteger(s?.section)&&s.section>=0&&s.section<tabs.length)tab(s.section);
      if(Number.isInteger(s?.page)&&s.page>0&&s.page<=book.pages)goto(s.page);
    }catch{}
  });
  useEffect(()=>{
    const id=requestAnimationFrame(()=>resume());
    return ()=>cancelAnimationFrame(id)
  },[sessionKey]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
     if(reviewer||rigOpen||tools||document.querySelector('dialog[open]'))return;
     if(e.code==='Escape'){expand(false);show(false)}
     if((e.metaKey||e.ctrlKey)&&e.code==='KeyK'){e.preventDefault();menu('search')}
     if((e.metaKey||e.ctrlKey)&&e.code==='KeyZ'&&!(e.target instanceof HTMLInputElement)&&!(e.target instanceof HTMLTextAreaElement)){e.preventDefault();historyStep(e.shiftKey)}
    }
    function shortcut(e:MessageEvent){
     if(e.origin!==location.origin||e.source!==frame.current?.contentWindow||e.data?.type!=='sdvig-shortcut')return;
     if(e.data.code==='Escape')expand(false);
     if(!reviewer&&!rigOpen&&e.data.code==='KeyK')menu('search');
     if(!reviewer&&!rigOpen&&e.data.code==='KeyZ')historyStep(e.data.shift)
    }
    window.addEventListener('keydown',key);window.addEventListener('message',shortcut);
    return ()=>{window.removeEventListener('keydown',key);window.removeEventListener('message',shortcut)}
  });
  useEffect(()=>{
    frame.current?.contentWindow?.postMessage({type:'sdvig-clean',value:large},location.origin)
  },[large,loaded]);
  const handleCamera=useEffectEvent((data:MessageEvent['data'])=>{
    const {design}=latest.current.settings;
    apply({design:{...design,scenes:design.scenes.map((item,k)=>k===data.index?{...item,camera:data.camera}:item)}})
  });
  useEffect(()=>{
    function listen(e:MessageEvent) {
      if(e.origin!==location.origin||e.source!==frame.current?.contentWindow)return;
      if(e.data?.type==='sdvig-take')setLive(e.data.live);
      if(e.data?.type==='sdvig-camera')handleCamera(e.data);
      if(e.data?.type==='sdvig-ready'){ready.current=true;markReady(true);if(e.data.trim)setFormat(e.data.trim);sync()}
      if(e.data?.type==='sdvig-position'&&Array.isArray(e.data.pages))showPages(e.data.pages);
    }
    function key(e:KeyboardEvent){if(e.key==='Escape')expand(false)}
    window.addEventListener('message',listen);
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('message',listen);window.removeEventListener('keydown',key)};
  },[]);
  useEffect(()=>{
    const id=setTimeout(sync,80);
    return ()=>clearTimeout(id);
  },[draft]);
  function flush():Promise<boolean> {
    if(inFlight.current)return inFlight.current;
    if(same(latest.current,saved.current))return Promise.resolve(true);
    async function persist(){
      setSaving(true);
      try {
        while(!same(latest.current,saved.current)){
          const posting=latest.current;
          if(!posting.title.trim())throw new Error('Введи название книги.');
          const b=saved.current;
          const {book:result}=offline?{book:await offline.save(posting)}:await action<{book:Book}>('save',{bookId:b.id,versionId:b.versionId,updatedAt:b.updatedAt,...posting});
          saved.current=result;
          onChange(result);
          if(latest.current===posting){
            try{const item=JSON.parse(localStorage.getItem(storageKey)||'null');if(item?.value&&same(item.value,posting))localStorage.removeItem(storageKey)}catch{}
            latest.current=current(result);setDraft(latest.current)}
        }
        setError('');
        return true;
      } catch(e){setError((e as Error).message);return false}
      finally{setSaving(false)}
    }
    inFlight.current=persist().finally(()=>{inFlight.current=null});
    return inFlight.current;
  }
  const autosave=useEffectEvent(()=>{if(!error)void flush()});
  useEffect(()=>{
    if(!changed)return;
    const before=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue=true};
    window.addEventListener("beforeunload",before);
    const id=setTimeout(()=>autosave(),850);
    return ()=>{clearTimeout(id);window.removeEventListener('beforeunload',before)};
  },[draft,changed,error]);
  async function go(target:Sheet|'home'){
    if(await flush()){if(target==='home')onHome();else onPanel(target)}
  }
  const state=book.role?(reviewer?'Рецензент':'Редактор'):!book.token?'Черновик':changed||book.dirty?'Есть правки':'Опубликована';
  return <main className={css.editor} data-large={large} data-review={reviewer}>
    <header className={css.header}>
      {offline?<strong className={css.localTitle}>Сдвиг</strong>:<button onClick={()=>go('home')} className={css.home} aria-label="Вернуться к книгам">
        <ChevronLeft size={18}/><svg width="26" viewBox="0 0 37 32" fill="currentColor" aria-hidden><path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/></svg>Мои книги
      </button>}
      <span className={css.status}>{state}</span>
      <span className={css.space}/>
      {!reviewer&&!rigOpen&&<div className={css.controls}>
       <button aria-label="Поиск функций" title="Поиск · ⌘ K" onClick={()=>menu('search')}><Search size={16}/><span>⌘ K</span></button>
       <button aria-label="Отменить действие" title="Отменить · ⌘ Z" disabled={!undo.length} onClick={()=>historyStep()}><Undo2 size={17}/></button>
       <button aria-label="Повторить действие" title="Повторить · ⇧ ⌘ Z" disabled={!redo.length} onClick={()=>historyStep(true)}><Redo2 size={17}/></button>
       <button aria-label="История действий" title="История действий" onClick={()=>menu('history')}><History size={17}/></button>
       <button aria-label="Мои пресеты" title="Мои пресеты" onClick={()=>menu('presets')}><SlidersHorizontal size={17}/></button>
      </div>}
      <div className={css.save} role="status">{saving?<LoaderCircle size={16}/>:<CloudCheck size={17}/>}
        {saving?'Сохранение…':error?'Ошибка сохранения':changed?'Есть изменения':'Сохранено'}</div>
      {!book.role&&!offline&&<><button onClick={()=>go('stats')} title="Статистика" aria-label="Статистика"><ChartColumn size={18}/><span>Статистика</span></button>
      <button className={css.publish} onClick={()=>go('share')}>
        {book.token?<Share2 size={17}/>:<Upload size={17}/>}
        {book.token?'Поделиться':'Опубликовать'}
      </button></>}
      {offline&&<button className={css.publish} onClick={()=>offline.download(draft)}>Скачать книгу</button>}
    </header>
    {!reviewer&&<nav aria-label="Редактор" className={css.rail}>{tabs.map((name,i)=>{
     const Icon=icons[i];return <button key={i} title={name} aria-label={name} aria-pressed={section===i} onClick={()=>changeTab(i)}><Icon size={20}/>{name}</button>
    })}</nav>}
    <div className={css.live} data-camera={rigOpen}>
      <iframe style={rigOpen?{height:'calc(100% - 142px)'}:undefined} allow="fullscreen; autoplay" allowFullScreen ref={frame} srcDoc={offline?.html} src={offline?undefined:'/reader/index.html?preview='+book.id}
        title={'Предпросмотр книги «'+book.title+'»'} onLoad={sync}/>
      {!large&&!rigOpen&&!reviewer&&<div className={css.context}>
       <button aria-label="Действия с разворотом" aria-expanded={floating} onClick={()=>show(!floating)}>{visible.join('–')}<Ellipsis size={15}/></button>
       {floating&&<div>
         <button onClick={()=>changeTab(1,'Калька')}>Калька</button>
         <button onClick={()=>changeTab(1,'Особые листы')}>Особый лист</button>
         <button onClick={()=>{show(false);send('macro','page')}}>Рассмотреть бумагу</button>
         <button onClick={()=>changeTab(3)}>Анимация</button>
       </div>}
      </div>}
      {rigOpen&&loaded&&settings.design.scenes[camera]&&<CameraStudio key={camera} index={camera} scene={settings.design.scenes[camera]} frame={frame} send={send} mount={mount} finish={finishRig}
       save={keys=>{
        const d=latest.current.settings.design;
        apply({design:{...d,scenes:d.scenes.map((s,k)=>k===camera?{...s,keys}:s)}});sync()
       }}/>}
    </div>
    <aside ref={inspector} className={css.inspector}>
      <div className={css.top}><h1>{rigOpen?'Камера':reviewer?'Обсуждение':tabs[section]}</h1>
        <button onClick={()=>{if(rigOpen)finishRig();expand(true)}} title="Скрыть панель" aria-label="Скрыть панель"><Maximize2 size={18}/></button>
      </div>
      {recovery&&<div className={css.error} role="status">В этом браузере остались несохранённые правки.
        <button onClick={()=>{edit(recovery);recover(null)}}>Восстановить</button>
        <button onClick={()=>{try{localStorage.removeItem(storageKey)}catch{}recover(null)}}>Оставить текущую версию</button>
      </div>}
      {error&&<div className={css.error} role="alert">{error}
        <button onClick={flush}>Повторить</button>
        <button onClick={()=>{edit(current(saved.current));setError('')}}>Отменить правки</button>
      </div>}
      <div ref={panel} hidden={!rigOpen}/>
      <div className={css.group} hidden={section!==4}>
       {!reviewer&&!book.role&&<section className={css.settings}>
         <div className={css.heading}>{offline?'Автономная книга':'Доступ и совместная работа'}</div>
         <button className={css.try} onClick={()=>offline?offline.download(draft):go('share')}><Share2 size={16}/>{offline?'Скачать HTML':book.token?'Настроить доступ':'Опубликовать книгу'}</button>
         {!offline&&<button className={css.try} onClick={()=>go('stats')}><ChartColumn size={17}/>Статистика чтения</button>}
       </section>}
       {!reviewer&&<Video send={send} ready={loaded} active={settings.design.scenes.length>0}/>}
       {section===4&&!offline&&<section className={css.settings}><div className={css.heading}><MessageCircle size={16}/> Обсуждение</div><Review book={book} visible={visible} goto={goto} pending={changed||saving}/></section>}
      </div>
      {!reviewer&&<>
      <div className={css.group} hidden={section!==0}>
      <section className={css.settings}>
      <label className={css.field}>Название<input type="text" value={draft.title} maxLength={120} onChange={e=>edit({title:e.target.value})}/></label>
      <label className={css.field}>Автор<input type="text" placeholder="Имя или студия" maxLength={120} value={draft.author} onChange={e=>edit({author:e.target.value})}/></label>
      </section><section className={css.settings}>

      <Binding {...{settings,apply,goto}} pages={book.pages}/>
      <div className={css.label}>Цвет переплёта <span>{settings.binding.toUpperCase()}</span></div>
      <div className={css.colors} role="group" aria-label="Цвет переплёта">
        {swatches.map(([color,name])=><button key={color} title={name} onClick={()=>apply({binding:color})} aria-label={name}
          aria-pressed={color===settings.binding} style={{backgroundColor:color,color:color==='#ddd7c8'?'#111':'white'}}>
          {color===settings.binding&&<Check size={16}/>}</button>)}
        <label title="Свой цвет" style={{borderColor:settings.binding}}><Palette size={16}/><input aria-label="Свой цвет переплёта" type="color" value={settings.binding} onChange={e=>apply({binding:e.target.value})}/></label>
      </div>
      </section><section className={css.settings}>
      <Slider name="Инерция" value={settings.design.inertia} change={inertia=>apply({design:{...settings.design,inertia}})}/>
      <Slider name="Листов за раз" min={1} max={4} unit="" value={settings.design.fanCount} change={fanCount=>apply({design:{...settings.design,fanCount}})}/>
      <div className={css.row}>
        <label className={css.field}>При открытии
          <span className={css.select}><select value={settings.view} onChange={e=>apply({view:e.target.value as Settings['view']})}>
            {Object.entries(views).map(([v,name])=><option key={v} value={v}>{name}</option>)}
          </select><ChevronDown size={16}/></span>
        </label>
        <label className={css.field}>Страница
          <input key={book.versionId+settings.start} type="number" min="1" max={book.pages} defaultValue={settings.start}
            onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}}
            onBlur={e=>{const start=Math.min(book.pages,Math.max(1,Math.round(Number(e.target.value)||1)));e.target.value=String(start);apply({start})}}/>
        </label>
      </div>
      <div className={css.rowInfo}><span>{book.pages} стр.</span><span>{trimLabel(format)}</span></div>
      {!book.role&&!offline&&<div className={css.actions}>
        <button onClick={()=>go('versions')}><History size={17}/>Версии · {book.versionCount}</button>
        <button onClick={()=>go('upload')}><RefreshCw size={16}/>Заменить PDF</button>
      </div>}
      </section></div>
      <div className={css.group} hidden={section!==1}>
       <Materials {...{settings,apply,book,visible,goto,send}}/>
       <Vellum {...{settings,apply,visible,goto}} pages={book.pages} split={book.split}/>
      </div>
      {section===2&&<div className={css.group}><Workshop {...{book,settings,apply,visible,send}}/></div>}
      <div className={css.group} hidden={section!==3||rigOpen}><Director active={section===3&&!rigOpen} current={selected} focus={focus} openRig={k=>{rig(k);inspector.current?.scrollTo(0,0)}} {...{settings,apply,book,visible,goto,send,live}}/></div>
      </>}
    </aside>
    {tools&&<Tools name={tools} close={()=>menu(null)} navigate={changeTab} past={undo} draft={draft} restore={edit} book={book} local={offline?.copies}/>}
    {large&&<button className={css.reopen} onClick={()=>expand(false)}><Minimize2 size={16}/>Оформление</button>}
  </main>;
}
