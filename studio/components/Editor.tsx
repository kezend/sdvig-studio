"use client";

import {useCallback,useEffect,useRef,useState,useEffectEvent} from 'react';
import {Catalog} from './Catalog';
import {Moon,SunMedium,PanelLeft,PanelRight,PanelRightClose,PanelRightOpen,GripHorizontal,Columns2,X,CloudAlert,Cloud,CheckCheck,PanelBottomOpen,PanelBottomClose,FileUp,Download,BookOpenText} from 'lucide-react';
import {Workshop,Slider} from './Workshop';
import {Embed} from './Embed';
import {Delivery} from './Delivery';
import {Tools,tabs,type Panel} from './Tools';
import {Undo2,Redo2,Search,SlidersHorizontal,BookOpen,Layers,Sun,Film,Globe,Ellipsis,ChartColumn,MessageCircle,Check,ChevronDown,ChevronLeft,CloudCheck,History,LoaderCircle,Maximize2,Minimize2,Palette,RefreshCw,Share2,Upload} from "lucide-react";
import {trimLabel} from '@/lib/format.mjs';
import {Materials,Director,type Live} from './Design';
import {Vellum,Binding} from './Materials';
import {action} from '@/lib/client';
import {views,type Book,type Settings} from '@/lib/studio';
import {flights} from '@/lib/embed.mjs';
import {studioOptions} from '@/lib/motion.mjs';
import {design as normalizeDesign} from '@/lib/design.mjs';
import type {Sheet} from './Studio';
import css from './Editor.module.css';
import {Review} from './Team';
import {CameraStudio} from './CameraStudio';

type LocalImport={busy:boolean;demo:boolean;open:(file:File|null,flush:()=>Promise<boolean>)=>void};
type Props={book:Book;onChange:(b:Book)=>void;onHome:()=>void;onPanel:(s:Sheet)=>void;importer?:LocalImport};
type Draft=Pick<Book,"title"|"author"|"settings">;
const swatches=[['#142544','Синий'],['#272623','Угольный'],['#ddd7c8','Льняной'],['#923631','Бордовый'],['#e73119','Красный'],['#345042','Хвойный']];

const editTime=()=>performance.now();
const icons=[BookOpen,Layers,Sun,Film,Globe];
type Offline={html:string;copies:()=>Promise<{at:number;draft:Draft}[]>;save:(draft:Draft)=>Promise<Book>;download:(draft:Draft)=>void};
const localStudio=()=>typeof window==='undefined'?undefined:(window as Window & {sdvigOffline?:Offline}).sdvigOffline;
const current=(b:Draft)=>({title:b.title,author:b.author,settings:b.settings});
const same=(a:Draft,b:Draft)=>JSON.stringify(current(a))===JSON.stringify(current(b));

export default function Editor({book,onHome,onPanel,onChange,importer}:Props){
  const offline=book.id==='local-sdvig'?localStudio():undefined;
  const [tools,menu]=useState<Panel|null>(null);
  const [floating,show]=useState(false);
  const [extras,more]=useState(false);
  const [tall,enlarge]=useState(false);
  const moreButton=useRef<HTMLButtonElement>(null);
  const morePanel=useRef<HTMLDivElement>(null);
  const spreadMenu=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!extras&&!floating)return;
    function dismiss(e:Event){
      const el=e.target;
      if(!(el instanceof Node)||!morePanel.current?.contains(el)&&!moreButton.current?.contains(el))more(false);
      if(!(el instanceof Node)||!spreadMenu.current?.contains(el))show(false);
    }
    const blur=()=>{if(document.activeElement===frame.current){more(false);show(false)}};
    document.addEventListener('pointerdown',dismiss);
    document.addEventListener('focusin',dismiss);
    window.addEventListener('blur',blur);
    return ()=>{
      document.removeEventListener('pointerdown',dismiss);
      document.removeEventListener('focusin',dismiss);
      window.removeEventListener('blur',blur)
    }
  },[extras,floating]);
  const [recovery,recover]=useState<Draft|null>(null);
  const [undo,setUndo]=useState<Draft[]>([]),[redo,setRedo]=useState<Draft[]>([]);
  const group=useRef({key:'',at:0});
  const storageKey='sdvig:recovery:'+book.id+':'+book.versionId;
  const [draft,setDraft]=useState<Draft>(()=>current(book));
  const [format,setFormat]=useState(book.trim);
  const [visible,showPages]=useState<number[]>([book.settings.start]);
  // The current preview can differ from the saved launch view. Keep it
  // across inspector tabs, including selections inside the player.
  const [previewView,setPreviewView]=useState<string>(Object.hasOwn(flights,book.settings.view)?book.settings.view:'book');
  const pendingView=useRef<string|null>(null);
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
    if(cmd==='layout'&&typeof data==='string'){
      setPreviewView(data);
      if(!ready.current){pendingView.current=data;return}
    }
    if(cmd==='guides'){
      frame.current?.contentWindow?.postMessage({type:'sdvig-guides',data},location.origin);return
    }
    if(cmd==='analyse'){
      frame.current?.contentWindow?.postMessage({type:'sdvig-analyse',data},location.origin);return
    }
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
  const preference=(key:string,base:string)=>{try{return window.localStorage.getItem('sdvig-ui-'+key)||base}catch{return base}};
  const [quick,simplify]=useState(!reviewer&&preference('mode','pro')==='quick');
  const [dark,theme]=useState(preference('theme','light')==='dark');
  const [left,dock]=useState(preference('side','right')==='left');
  const [hidden,collapse]=useState(false);
  const [floatingPanel,position]=useState<{x:number;y:number}|null>(null);
  useEffect(()=>{
    if(!floatingPanel)return;
    const clamp=()=>position(p=>p&&({x:Math.max(4,Math.min(p.x,innerWidth-(inspector.current?.offsetWidth||360)-4)),
     y:Math.max(4,Math.min(p.y,innerHeight-(inspector.current?.offsetHeight||500)-4))}));
    window.addEventListener('resize',clamp);
    return ()=>window.removeEventListener('resize',clamp)
  },[floatingPanel]);
  const grab=useRef<{x:number;y:number}|null>(null);
  const [reference,compare]=useState(''),[capturing,capture]=useState(false);
  function persist(key:string,value:string){try{localStorage.setItem('sdvig-ui-'+key,value)}catch{}}
  function mode(name:string){
   send('guides','');compare('');collapse(false);show(false);more(false);
   if(name==='present'){expand(true);return}
   if(live.playing)send('stop');
   simplify(name==='quick');persist('mode',name);inspector.current?.scrollTo(0,0)
  }
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  const inFlight=useRef<Promise<boolean>|null>(null);
  const saved=useRef(book);
  const {settings}=draft;
  const changed=!same(draft,book);
  useEffect(()=>{saved.current=book},[book]);
  function changeTab(k:number,target?:string){
    if(reviewer&&k!==4)return;
    if(quick)mode('pro');collapse(false);send('guides','');
    if(rigOpen)finishRig();
    else if(k===4&&live.playing){if(!live.paused)send('pause')}
    else if(k!==3&&live.playing)send('stop');
    tab(k);show(false);more(false);
    requestAnimationFrame(()=>{
     const root=inspector.current;if(!root)return;
     root.scrollTo(0,0);
     if(!target){
       if(root.scrollHeight<=root.clientHeight&&root.getBoundingClientRect().top>innerHeight*.7)root.scrollIntoView({block:'start'})
       return;
     }
     const match=Array.from(root.querySelectorAll<HTMLElement>('label,summary,button,div,[aria-label]')).find(el=>!el.closest('[hidden]')&&(el.getAttribute('aria-label')===target||el.tagName==='SUMMARY'&&el.textContent?.trim().startsWith(target)||el.firstChild?.textContent?.trim().startsWith(target)&&el.firstChild?.nodeType===3||el.childElementCount<=2&&el.textContent?.trim()===target));
     if(match?.tagName==='SUMMARY')match.parentElement?.setAttribute('open','');
     for(let p=match?.parentElement;p&&p!==root;p=p.parentElement)if(p.tagName==='DETAILS')p.setAttribute('open','');
     if((k===2||k===4)&&match?.tagName==='BUTTON')match.click();
     const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     requestAnimationFrame(()=>{
       match?.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});
       if(!reduced)match?.animate([{backgroundColor:'#ffd8cf'},{backgroundColor:'transparent'}],{duration:900})
     })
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
  function restoreDraft(value:Draft){
    edit({...value,settings:{...value.settings,design:normalizeDesign(value.settings.design,book.pages)}})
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
      // A page jump switches the preview back to the bound book.
      if(!Object.hasOwn(flights,settings.view)&&settings.view!=='show'&&Number.isInteger(s?.page)&&s.page>0&&s.page<=book.pages)goto(s.page);
    }catch{}
  });
  useEffect(()=>{
    const id=requestAnimationFrame(()=>resume());
    return ()=>cancelAnimationFrame(id)
  },[sessionKey]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
     if(reviewer||rigOpen||tools||document.querySelector('dialog[open]'))return;
     if(e.code==='Escape'){
       if(extras){more(false);moreButton.current?.focus();return}
       if(floating){show(false);spreadMenu.current?.querySelector('button')?.focus();return}
       expand(false);compare('');send('guides','')
     }
     if((e.metaKey||e.ctrlKey)&&e.code==='KeyK'){e.preventDefault();more(false);show(false);menu('search')}
     if((e.metaKey||e.ctrlKey)&&e.code==='KeyZ'&&!(e.target instanceof HTMLInputElement)&&!(e.target instanceof HTMLTextAreaElement)){e.preventDefault();historyStep(e.shiftKey)}
    }
    function shortcut(e:MessageEvent){
     if(e.origin!==location.origin||e.source!==frame.current?.contentWindow||e.data?.type!=='sdvig-shortcut')return;
     if(e.data.code==='Escape'){expand(false);compare('');send('guides','')}
     if(!reviewer&&!rigOpen&&e.data.code==='KeyK')menu('search');
     if(!reviewer&&!rigOpen&&e.data.code==='KeyZ')historyStep(e.data.shift)
    }
    window.addEventListener('keydown',key);window.addEventListener('message',shortcut);
    return ()=>{window.removeEventListener('keydown',key);window.removeEventListener('message',shortcut)}
  });
  useEffect(()=>{
    frame.current?.contentWindow?.postMessage({type:'sdvig-clean',value:large||!!reference&&!rigOpen},location.origin)
  },[large,loaded,reference,rigOpen]);
  const acceptGuides=useEffectEvent((data:Record<string,unknown>)=>{
    const d=latest.current.settings.design;
    const {placed,key,rim,lamps}=studioOptions({...d,...data},book.pages);
    apply({design:{...d,placed,key,rim,lamps}})
  });
  const handleCamera=useEffectEvent((data:MessageEvent['data'])=>{
    const {design}=latest.current.settings;
    apply({design:{...design,scenes:design.scenes.map((item,k)=>k===data.index?{...item,camera:data.camera}:item)}})
  });
  useEffect(()=>{
    function listen(e:MessageEvent) {
      if(e.origin!==location.origin||e.source!==frame.current?.contentWindow)return;
      if(e.data?.type==='sdvig-adjust'&&e.data.data)acceptGuides(e.data.data);
      if(e.data?.type==='sdvig-reference'){
        capture(false);
        if(typeof e.data.url==='string'&&e.data.url.startsWith('data:image/'))compare(e.data.url)
      }
      if(e.data?.type==='sdvig-take')setLive(e.data.live);
      if(e.data?.type==='sdvig-camera')handleCamera(e.data);
      if(e.data?.type==='sdvig-ready'){
        ready.current=true;markReady(true);if(e.data.trim)setFormat(e.data.trim);
        if(pendingView.current){
          destination.current=null;
          send('layout',pendingView.current);pendingView.current=null
        }else sync()
      }
      if(e.data?.type==='sdvig-position'&&Array.isArray(e.data.pages)){
        showPages(e.data.pages);
        if(typeof e.data.view==='string'&&!pendingView.current)setPreviewView(Object.hasOwn(flights,e.data.view)?e.data.view:'book')
      }
    }
    function key(e:KeyboardEvent){if(e.key==='Escape')expand(false)}
    window.addEventListener('message',listen);
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('message',listen);window.removeEventListener('keydown',key)};
  },[send]);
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
  const saveLabel=saving?'Сохранение…':error?'Ошибка сохранения':changed?'Есть изменения':offline?'Сохранено на устройстве':'Сохранено';
  const logo=<svg width="25" viewBox="0 0 37 32" fill="currentColor" aria-hidden><path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/></svg>;
  return <main className={css.editor} data-expanded={tall&&!rigOpen} data-offline={!!offline} data-camera={rigOpen} data-large={large} data-review={reviewer} data-dark={dark} data-left={left}
    data-undocked={!!floatingPanel&&!rigOpen} data-collapsed={hidden&&!rigOpen} data-quick={quick}>
    <header className={css.header}>
      {offline?<><strong className={css.localTitle}>{logo}<span>Сдвиг</span></strong>
        {importer&&<>
          <label className="open-pdf"><FileUp size={16}/>Открыть PDF<input className={css.fileInput} type="file" aria-label="Открыть PDF" accept=".pdf,application/pdf" disabled={importer.busy} onChange={e=>{
            const file=e.target.files?.[0];e.target.value='';if(file)importer.open(file,flush)
          }}/></label>
          {!importer.demo&&<button disabled={importer.busy} onClick={()=>importer.open(null,flush)}>К демо</button>}
        </>}
      </>:<button onClick={()=>go('home')} className={css.home} aria-label="Вернуться к книгам">
        <ChevronLeft size={17}/>{logo}<span>Мои книги</span>
      </button>}
      <div className={css.document}>
        <strong title={draft.title}>{draft.title||'Без названия'}</strong>
        <span className={css.status}>{state}</span>
      </div>
      <div className={css.save} role="status" title={saveLabel} data-error={!!error}>
        {saving?<LoaderCircle className={css.spin} size={17}/>:error?<CloudAlert size={18}/>:changed?<Cloud size={17}/>:offline?<CheckCheck size={17}/>:<CloudCheck size={18}/>}
        <span>{saveLabel}</span>
      </div>
      {!reviewer&&!rigOpen&&<div className={css.toolsRow}>
      <label className={css.workspace}>
       <span aria-hidden>{quick?'Быстрый':'Профи'}</span>
       <select aria-label="Режим работы" value={quick?'quick':'pro'} onChange={e=>mode(e.target.value)}>
        <option value="quick">Быстрый</option><option value="pro">Профессиональный</option><option value="present">Презентация</option>
       </select><ChevronDown size={15}/>
      </label>
      <div className={css.controls}>
       {hidden&&<button className={css.restore} title="Развернуть панель" aria-label="Развернуть панель" onClick={()=>collapse(false)}><PanelRightOpen size={18}/></button>}
       <button aria-label="Поиск функций" title="Поиск · ⌘ K" onClick={()=>menu('search')}><Search size={16}/><span>⌘ K</span></button>
       <button aria-label="Отменить действие" title="Отменить · ⌘ Z" disabled={!undo.length} onClick={()=>historyStep()}><Undo2 size={17}/></button>
       <button aria-label="Повторить действие" title="Повторить · ⇧ ⌘ Z" disabled={!redo.length} onClick={()=>historyStep(true)}><Redo2 size={17}/></button>
       <button ref={moreButton} className={css.more} aria-label="Ещё инструменты" aria-controls="editor-extras" aria-expanded={extras} onClick={()=>more(!extras)}><Ellipsis size={20}/></button>
       <div ref={morePanel} className={css.extras} id="editor-extras" data-open={extras} onClick={e=>{if((e.target as Element).closest('button'))more(false)}}>
       <button aria-label="История действий" title="История действий" onClick={()=>menu('history')}><History size={17}/><span>История действий</span></button>
       <button title={capturing?'Готовлю вариант А':'Сравнить оформление'} disabled={capturing||!loaded} aria-busy={capturing} aria-label="Сравнить оформление" aria-pressed={!!reference}
        onClick={()=>{if(reference)compare('');else{capture(true);send('guides',{action:'snapshot',vertical:innerWidth<=940})}}}>
        {capturing?<LoaderCircle size={17} className={css.spin}/>:<Columns2 size={17}/>}<span>{reference?'Закрыть сравнение':'Сравнить оформление'}</span>
       </button>
       <button title="Тёмная тема" aria-label="Тёмная тема" aria-pressed={dark} onClick={()=>{theme(!dark);persist('theme',dark?'light':'dark')}}>{dark?<SunMedium size={17}/>:<Moon size={17}/>}<span>{dark?'Светлая тема':'Тёмная тема'}</span></button>
       <button aria-label="Мои пресеты" title="Мои пресеты" onClick={()=>menu('presets')}><SlidersHorizontal size={17}/><span>Мои пресеты</span></button>
       {!book.role&&!offline&&<button className={css.phoneStats} onClick={()=>go('stats')}><ChartColumn size={17}/>Статистика</button>}
       </div>
      </div>
      </div>}
      {!book.role&&!offline&&<><button className={css.stats} onClick={()=>go('stats')} title="Статистика" aria-label="Статистика"><ChartColumn size={18}/><span>Статистика</span></button>
      <button className={css.publish} onClick={()=>go('share')}>
        {book.token?<Share2 size={17}/>:<Upload size={17}/>}
        <span>{book.token?'Поделиться':'Опубликовать'}</span>
      </button></>}
      {offline&&<button className={css.publish} onClick={()=>offline.download(draft)}><Download size={17}/><span>Скачать книгу</span></button>}
    </header>
    {!reviewer&&<nav aria-label="Редактор" className={css.rail}>{tabs.map((name,i)=>{
     const Icon=icons[i];return <button key={i} title={name} aria-label={name} aria-pressed={!quick&&section===i} onClick={()=>changeTab(i)}><Icon size={21} strokeWidth={1.75}/><span>{name}</span></button>
    })}</nav>}
    <div className={css.live} data-camera={rigOpen} data-split={!!reference&&!rigOpen&&!large}>
      {reference&&!rigOpen&&!large&&<>
        <div className={css.reference}><img src={reference} alt="Зафиксированный вариант оформления"/><span>А · Зафиксировано</span></div>
        <div className={css.variant}><span>Б · Сейчас</span><button aria-label="Закрыть сравнение" onClick={()=>compare('')}><X size={15}/></button></div>
      </>}
      <iframe style={rigOpen?{height:'calc(100% - 142px)'}:undefined} allow="fullscreen; autoplay; xr-spatial-tracking" ref={frame} srcDoc={offline?.html} src={offline?undefined:'/reader/index.html?preview='+book.id}
        title={'Предпросмотр книги «'+book.title+'»'} onLoad={sync}/>
      {rigOpen&&loaded&&settings.design.scenes[camera]&&<CameraStudio key={camera} index={camera} scene={settings.design.scenes[camera]} frame={frame} send={send} mount={mount} finish={finishRig}
       save={keys=>{
        const d=latest.current.settings.design;
        apply({design:{...d,scenes:d.scenes.map((s,k)=>k===camera?{...s,keys}:s)}});sync()
       }}/>}
    </div>
    <aside ref={inspector} className={css.inspector} style={floatingPanel&&!rigOpen?{left:floatingPanel.x,top:floatingPanel.y}:undefined}>
      <div className={css.top}><h1>{rigOpen?'Камера':reviewer?'Обсуждение':quick?'Быстрый выбор':tabs[section]}</h1>
      {!large&&!rigOpen&&!reviewer&&!reference&&<div ref={spreadMenu} className={css.context}>
       <button aria-label="Действия с разворотом" title="Действия с разворотом" aria-expanded={floating} onClick={()=>show(!floating)}><BookOpenText size={15}/><span className={css.folio}>Стр.</span>{visible.join('–')}<ChevronDown size={14}/></button>
       {floating&&<div>
         <button onClick={()=>changeTab(1,'Калька')}>Калька</button>
         <button onClick={()=>changeTab(1,'Особые листы')}>Особый лист</button>
         <button onClick={()=>{show(false);send('macro','page')}}>Рассмотреть бумагу</button>
         <button onClick={()=>changeTab(3)}>Анимация</button>
       </div>}
      </div>}
        {!reviewer&&!rigOpen&&<div className={css.dock}>
         <button className={css.tall} aria-pressed={tall} title={tall?'Показать книгу':'Увеличить панель'} aria-label={tall?'Показать книгу':'Увеличить панель'} onClick={()=>enlarge(!tall)}>{tall?<PanelBottomClose size={18}/>:<PanelBottomOpen size={18}/>}</button>
         <button title="Перетащить панель" aria-label="Перетащить панель" onDoubleClick={()=>position(null)}
          onPointerDown={e=>{const rect=inspector.current!.getBoundingClientRect();grab.current={x:e.clientX-rect.x,y:e.clientY-rect.y};e.currentTarget.setPointerCapture(e.pointerId)}}
          onPointerMove={e=>{if(!grab.current||!e.currentTarget.hasPointerCapture(e.pointerId))return;position({
           x:Math.max(4,Math.min(innerWidth-(inspector.current?.offsetWidth||360)-4,e.clientX-grab.current.x)),
           y:Math.max(4,Math.min(innerHeight-Math.min(inspector.current?.offsetHeight||500,innerHeight*.76)-6,e.clientY-grab.current.y))})}}
          onLostPointerCapture={()=>{grab.current=null}}><GripHorizontal size={16}/></button>
         <button aria-label={floatingPanel?'Закрепить панель':left?'Панель справа':'Панель слева'} title={floatingPanel?'Закрепить панель':left?'Панель справа':'Панель слева'} onClick={()=>{
          if(floatingPanel)position(null);else{dock(!left);persist('side',left?'right':'left')}
         }}>{left?<PanelRight size={17}/>:<PanelLeft size={17}/>}</button>
         <button title="Свернуть панель" aria-label="Свернуть панель" onClick={()=>{enlarge(false);collapse(true)}}><PanelRightClose size={17}/></button>
        </div>}
        <button onClick={()=>{if(rigOpen)finishRig();mode('present')}} title="Скрыть панель" aria-label="Скрыть панель"><Maximize2 size={18}/></button>
      </div>
      {recovery&&<div className={css.error} role="status">В этом браузере остались несохранённые правки.
        <button onClick={()=>{restoreDraft(recovery);recover(null)}}>Восстановить</button>
        <button onClick={()=>{try{localStorage.removeItem(storageKey)}catch{}recover(null)}}>Оставить текущую версию</button>
      </div>}
      {error&&<div className={css.error} role="alert">{error}
        <button onClick={flush}>Повторить</button>
        <button onClick={()=>{edit(current(saved.current));setError('')}}>Отменить правки</button>
      </div>}
      <div ref={panel} hidden={!rigOpen}/>
      {quick&&!rigOpen&&<Catalog view={previewView} settings={settings} apply={apply} send={send}/>}
      <div className={css.group} hidden={quick||section!==4}>
       {!reviewer&&!book.role&&<section className={css.settings}>
         <div className={css.heading}>{offline?'Автономная книга':'Доступ и совместная работа'}</div>
         <button className={css.try} onClick={()=>offline?offline.download(draft):go('share')}><Share2 size={16}/>{offline?'Скачать HTML':book.token?'Настроить доступ':'Опубликовать книгу'}</button>
         {!offline&&<button className={css.try} onClick={()=>go('stats')}><ChartColumn size={17}/>Статистика чтения</button>}
       </section>}
       {!reviewer&&<Delivery key={book.versionId} preview={frame} send={send} ready={loaded} settings={settings} current={selected}
        jump={({index,at})=>{focus(index);changeTab(3);send('scrub',{index,at})}}/>}
       {!reviewer&&offline&&<Embed title={draft.title} pages={book.pages} here={visible[0]}/>}
       {section===4&&!offline&&<section className={css.settings}><div className={css.heading}><MessageCircle size={16}/> Обсуждение</div><Review book={book} visible={visible} goto={goto} pending={changed||saving}/></section>}
      </div>
      {!reviewer&&<>
      <div className={css.group} hidden={quick||section!==0}>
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
      <div className={css.group} hidden={quick||section!==1}>
       <Materials {...{settings,apply,book,visible,goto,send}}/>
       <Vellum {...{settings,apply,visible,goto}} pages={book.pages} split={book.split}/>
      </div>
      {!quick&&section===2&&<div className={css.group}><Workshop view={previewView} {...{book,settings,apply,visible,send}}/></div>}
      <div className={css.group} hidden={quick||section!==3||rigOpen}><Director active={!quick&&section===3&&!rigOpen} current={selected} focus={focus} openRig={k=>{rig(k);inspector.current?.scrollTo(0,0)}} {...{settings,apply,book,visible,goto,send,live}}/></div>
      </>}
    </aside>
    {tools&&<Tools name={tools} close={()=>menu(null)} navigate={changeTab} past={undo} draft={draft} restore={restoreDraft} book={book} local={offline?.copies}/>}
    {large&&<button className={css.reopen} onClick={()=>expand(false)}><Minimize2 size={16}/>В редактор</button>}
  </main>;
}
