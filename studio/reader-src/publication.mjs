import {demoPublication} from './demo.mjs';
import {trimOf,validTrim,iso} from '../lib/format.mjs';
import {materials} from '../lib/materials.mjs';
import {pdfLayout,selectedLeaves} from './pdf-layout.mjs';

class PublicationError extends Error { name='PublicationError' }

import {design,papers} from '../lib/design.mjs';
export {papers};
const lights={studio:1,soft:4,contrast:0};
import {layouts} from '../lib/motion.mjs';
const forms=[...Object.keys(layouts),'show','fan','ring','wave','tunnel','table','archive'];
const views=['case','studio','read','orbit',...forms];

export function preferences(settings={},total=1){
 const {paper,light,binding,start,view}=settings;
 return {
  design:design(settings.design,total),
  paper:typeof paper==='string'&&Object.hasOwn(papers,paper)?paper:'silk',
  light:Object.hasOwn(lights,light)?light:'studio',
  binding:typeof binding==='string'&&/^#[a-f0-9]{6}$/i.test(binding)?binding:'#142544',
  start:Math.min(total,Math.max(1,Math.round(Number(start))||1)),
  view:views.includes(view)?view:'case',...materials(settings,total)
 }
}

export function leafSettings(settings,split,total){
 const value=preferences(settings,total);
 value.vellum=selectedLeaves(split,value.vellum,total);
 return value
}
export function opening({view,start,light}){
 const mode=view==='case'?'spine':forms.includes(view)?'orbit':view;
 return {mode,page:start,look:lights[light],one:false,focus:'case',angle:forms.includes(view)?view:'spread'}
}

export function parseLayout({count,split}){
 if(!Number.isInteger(count)||count<1||count>300||!Array.isArray(split)||
  count!==split.length||split.some(x=>typeof x!=='boolean'))throw new PublicationError('Повреждён список страниц');
 const layout=pdfLayout(split);
 const sp=layout.format==='rows'?layout:layout.format==='mixed'?'mixed':layout.format==='spread';
 return {total:layout.total,split:sp}
}

// Reuse the in-flight sheet for both facing pages. Retain small thumbnails
// only, so large publications do not accumulate full-resolution scans.
function assetSource(key,versionId,count){
 const mini=new Map(),hd=new Map();
 function sheet(index,kind){
  const cache=kind==='hd'?hd:mini;
  if(cache.has(index))return cache.get(index);
  const img=new Image();
  img.decoding='async';
  img.src='/api?'+new URLSearchParams({op:'asset',...key,versionId,index:String(index),kind});
  const ready=img.decode().then(()=>img).catch(e=>{
   if(cache.get(index)===ready)cache.delete(index);
   throw e
  });
  cache.set(index,ready);
  if(cache.size>(kind==='hd'?2:16))cache.delete(cache.keys().next().value);
  return ready
 }
 return {
  count,
  async size(ix){const image=await sheet(ix+1,'mini');return {width:image.naturalWidth,height:image.naturalHeight}},
  async render(ix,width){
   if(!Number.isInteger(ix)||ix<0||ix>=count)throw Error('Нет такого листа');
   const img=await sheet(ix+1,width<=640?'mini':'hd');
   const canvas=document.createElement('canvas');
   canvas.width=img.naturalWidth;
   canvas.height=img.naturalHeight;
   canvas.getContext('2d',{alpha:false}).drawImage(img,0,0);
   return {canvas}
  }
 }
}

let parser;
function pdfEngine(){
 if(window.PDFEngine)return Promise.resolve(window.PDFEngine);
 if(!parser)parser=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='viewer/pdf_engine.js';
  script.onload=()=>resolve(window.PDFEngine);
  script.onerror=()=>{parser=null;reject(Error('Не удалось загрузить модуль чтения PDF.'))};
  document.head.appendChild(script)
 });
 return parser
}
// Reader requests just the six-sheet group it needs. Never expose the private PDF.
// Pin a group while rendering, including both halves of a spread.
function pdfSheets(key,versionId,count){
 const groups=new Map();
 let closed=false;
 function evict(){
  for(const [k,item] of groups){
   if(!closed&&groups.size<=3)break;
   if(item.users===0){
    groups.delete(k);
    item.loading.then(doc=>doc.close()).catch(()=>{})
   }
  }
 }
 async function load(group){
  const url='/api?'+new URLSearchParams({op:'asset',...key,versionId,index:String(group),kind:'sheet'});
  const [engine,bytes]=await Promise.all([pdfEngine(),fetch(url).then(r=>{
    if(!r.ok)throw Error('Этот выпуск уже изменился. Обнови страницу.');
    return r.arrayBuffer()
  })]);
  return engine.open(new Uint8Array(bytes))
 }
 return {count,size(ix){return this.render(ix,0)},async render(ix,width){
  if(closed||!Number.isInteger(ix)||ix<0||ix>=count)throw Error('Нет такого листа');
  const group=Math.floor(ix/6);
  const rec=groups.get(group)||{loading:load(group),users:0};
  groups.delete(group);groups.set(group,rec);rec.users++;
  try{
   const doc=await rec.loading;
   return width?await doc.render(ix%6,width,{previewOnly:true}):await doc.size(ix%6)
  }catch(err){
   if(groups.get(group)===rec)groups.delete(group);
   if(rec.users===1)rec.loading.then(doc=>doc.close()).catch(()=>{});
   throw err
  }finally{rec.users--;evict()}
 },async close(){closed=true;evict()}}
}

function unlock(id,read){
 const panel=document.getElementById('accessGate');
 const field=panel.querySelector('input'),note=panel.querySelector('[role=alert]');
 const button=panel.querySelector('button'),single=panel.querySelector('a');
 single.hidden=window.parent===window;
 const url=new URL(location.href);
 url.searchParams.delete('embed');
 single.href=url.href;
 panel.hidden=false;field.focus();
 return new Promise(resolve=>{
  panel.onsubmit=async e=>{
   e.preventDefault();if(button.disabled)return;
   note.textContent='';button.disabled=true;
   try{
    const reply=await fetch('/api?op=unlock',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({id,password:field.value})});
    if(!reply.ok){
     note.textContent=(await reply.json()).error||'Пароль не подошёл.';
     field.select();return
    }
    const manifest=await read();
    if(manifest.status===403){note.textContent='Разреши cookies для этого сайта или открой ссылку в отдельном окне.';return}
    panel.hidden=true;field.value='';panel.onsubmit=null;resolve(manifest)
   }catch{note.textContent='Не удалось проверить пароль. Проверь подключение.'}
   finally{button.disabled=false}
  }
 })
}
export async function publication(query){
 // The dedicated GitHub edition reads only the packaged, versioned WebPs.
 // Query parameters must never turn this page into a cloud preview.
 if(typeof document!=='undefined'&&document.documentElement?.dataset?.edition==='sdvig'){
  const book=demoPublication(leafSettings);
  book.standalone=true;
  book.settings.view='case';book.settings.start=book.firstPage;
  return book
 }
 const preview=query.get('preview'),id=query.get('id');
 if(!preview&&!id&&query.get('demo')==='sdvig')return demoPublication(leafSettings);
 if(!preview&&!id)throw new PublicationError('Ссылка на книгу неполная.');
 const key=preview?{preview}:{id};
 const read=()=>fetch('/api?'+new URLSearchParams({op:'manifest',...key}),{cache:'no-store'});
 let response=await read();
 if(!preview&&response.status===403&&typeof document!=='undefined')response=await unlock(id,read);
 if(!response.ok)throw new PublicationError(response.status===401||response.status===403?'Войдите в студию, чтобы посмотреть черновик.':'Книга недоступна. Возможно, автор закрыл доступ.');
 const data=await response.json();
 const {total,split}=parseLayout(data);
 if(!preview&&data.download&&typeof document!=='undefined'){
  const file=document.getElementById('downloadPdf');
  file.href='/api?'+new URLSearchParams({op:'download',id,versionId:data.versionId});file.hidden=false
 }
 return {
  hideMenu:query.get('embed')==='1'&&query.get('menu')==='0',
  artwork:file=>'/api?'+new URLSearchParams({op:'art',...key,file}),
  preview:!!preview,id:preview?null:id,versionId:data.versionId,
  title:data.title||'Книга',author:data.author||'',
  settings:leafSettings(data.settings,split,total),
  source:data.format==='sheets'?pdfSheets(key,data.versionId,data.count):assetSource(key,data.versionId,data.count),
  total,split,trim:data.trim,sheets:data.split,estimated:data.format!=='sheets'
 }
}

// Previously published releases have no stored trim. Derive their proportions
// from a few actual sheets of this immutable release, not today's draft.
export async function paperSize(edition){
 if(validTrim(edition.trim))return edition.trim;
 const {source,sheets}=edition;
 const indices=[...new Set([0,1,Math.floor(sheets.length/2),sheets.length-1])].filter(i=>i<sheets.length);
 const sizes=await Promise.all(indices.map(i=>source.size(i).catch(()=>null)));
 const t=trimOf(sizes.map(s=>s||{}),indices.map(i=>sheets[i]));
 return validTrim(t)?{...t,estimated:edition.estimated}:{w:iso,h:1,estimated:true};
}

// Only count a spread while it is actually on screen. No cookies, session IDs
// or persistent identifiers are needed. Suspend the clock in background tabs.
export function readingTime({id,versionId}){
 if(!id)return ()=>{};
 let current=0,previous=0,started=null,opened=false;
 let visible=!document.hidden,intersecting=true;
 const send=(kind,seconds)=>{
  fetch('/api?op=event',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id,versionId,page:current,kind,seconds})}).catch(()=>{})
 };
 function flush(){
  if(started===null)return;
  const seconds=Math.min(60,Math.floor((performance.now()-started)/1000));
  if(seconds>0)send('time',seconds);
  started=null
 }
 function run(){
  if(!current||!visible||!intersecting||started!==null)return;
  if(!opened){opened=true;send('open')}
  if(previous!==current){send('visit');previous=current}
  started=performance.now()
 }
 function visibility(next){
  visible=next;
  if(!visible)flush();
  else run()
 }
 document.addEventListener('visibilitychange',()=>visibility(!document.hidden));
 window.addEventListener('pagehide',()=>visibility(false));
 window.addEventListener('pageshow',()=>visibility(!document.hidden));
 if(window.parent!==window&&'IntersectionObserver' in window){
  intersecting=false;
  const observer=new IntersectionObserver(([entry])=>{
   intersecting=entry.isIntersecting;
   if(intersecting)run();else flush()
  });
  observer.observe(document.documentElement)
 }
 setInterval(()=>{flush();run()},30000);
 return page=>{
  if(page===current)return;
  flush();
  current=page;
  run()
 }
}
