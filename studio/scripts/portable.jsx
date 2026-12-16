import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import {initialSettings} from '../lib/studio';
import {design,usedMedia} from '../lib/design.mjs';
import {compress,inspect,layoutFor} from '../lib/upload';
import {localFile} from '../lib/embed.mjs';
import {trimOf} from '../lib/format.mjs';
import Editor from '../components/Editor';
import '../app/globals.css';

const read=id=>JSON.parse(document.getElementById(id).textContent);
const base=read('edition'),template=read('player');
const escaped=value=>JSON.stringify(value).replaceAll('<','\\u003c');
const dataURL=file=>new Promise((resolve,reject)=>{
 const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(file)
});
const db=new Promise((resolve,reject)=>{
 const q=indexedDB.open('sdvig-offline-v1',1);
 q.onupgradeneeded=()=>q.result.createObjectStore('books');
 q.onsuccess=()=>resolve(q.result);q.onerror=reject
});
async function store(key,value){
 const conn=await db;
 return new Promise((resolve,reject)=>{
  const t=conn.transaction('books',value?'readwrite':'readonly');
  const obj=t.objectStore('books'),q=value?obj.put(value,key):obj.get(key);
  t.oncomplete=()=>resolve(q.result);t.onabort=()=>reject(t.error)
 })
}
function ready(data){
 const book=data.book;
 window.sdvigOffline={
  data,
  preview:true,
  copies:async()=>await store('copies-'+book.versionId)||[],
  html:template.replace('/*MODEL*/','window.portEditor=true;window.port=window.parent.sdvigOffline.data;'),
  async art(file){
   if(!/^image\/(png|jpeg|webp)$|^audio\/mpeg$/.test(file.type))throw Error('Поддерживаются JPG, PNG, WebP и MP3.');
   const id=crypto.randomUUID();data.media[id]=await dataURL(file);
   await store('file-'+id,data.media[id]);return id
  },
  async save(draft){
   const b={...data.book,...draft,updatedAt:Date.now()};
   const {title,author,settings}=data.book;
   const key='copies-'+b.versionId,at=b.updatedAt;
   const copies=await store(key).catch(()=>[])||[];
   if(!copies[0]||at-copies[0].at>60000){
    await store(key,[{at,draft:{title,author,settings}},...copies.slice(0,11)]).catch(()=>{})
   }
   await store(b.versionId,b).catch(()=>{throw Error('Браузер запретил запись. Сохрани книгу кнопкой «Скачать HTML».')});
   data.book=b;return b
  },
  download(draft){
   const media=Object.fromEntries(usedMedia(draft.settings.design).map(id=>[id,data.media[id]]));
   const payload={...data,media,book:{...data.book,...draft}};
   const html=template.replace('/*MODEL*/',()=> 'window.port='+escaped(payload)+';');
   const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=UTF-8'}));
   const a=document.createElement('a');a.href=url;a.download=localFile(draft.title);a.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
 };
 return book
}
async function load(data){
 const found=await store(data.book.versionId).catch(()=>null);
 if(found?.settings){
  found.settings.design=design(found.settings.design,found.pages);data.book=found;
 }
 // A recovery draft may reference media even before the first full save.
 const {book}=data,copies=await store('copies-'+book.versionId).catch(()=>[])||[];
 const assets=[book,...copies.map(a=>a.draft)];
 try{const item=JSON.parse(localStorage.getItem('sdvig:recovery:'+book.id+':'+book.versionId));if(item?.value?.settings?.design)assets.push(item.value)}catch{}
 for(const id of new Set(assets.flatMap(a=>usedMedia(a.settings.design))))data.media[id]??=await store('file-'+id).catch(()=>null)
 return ready(data)
}
async function importPDF(file,report){
 const signal=new AbortController().signal;
 const source=await inspect(file,signal,true);
 try{
  const split=layoutFor(source.sheets,'auto'),trim=trimOf(source.sheets,split),images=[];
  const id='pdf-'+source.digest;
  // Reserve enough space for every page and the base64 data URL header.
  let remaining=210000000;
  for(let i=0;i<split.length;i++){
   report('Лист '+(i+1)+' из '+split.length);
   const {canvas}=await source.pdf.render(i,split[i]?2350:1720,{signal,previewOnly:true});
   try{
    const budget=3*Math.floor((remaining/(split.length-i)-32)/4);
    const url=await dataURL(await compress(canvas,.9,budget));
    images.push(url);remaining-=url.length;
   }finally{canvas.width=canvas.height=1}
  }
  return load({book:{...base.book,versionId:id,author:'',split,trim,pages:split.length+split.filter(Boolean).length,title:file.name.slice(0,-4),settings:{...initialSettings,view:'studio',start:split.length>1?2:1}},media:{},images,geometry:base.geometry})
 }finally{await source.pdf.close()}
}
function Root({initial}){
 const [book,set]=useState(initial),[status,info]=useState(''),[busy,wait]=useState(false);
 const [session,next]=useState(0);
 async function open(file,flush){
  if(busy)return;
  wait(true);info('Сохраняем изменения…');
  try{
   if(!await flush()&&!window.confirm('Не удалось сохранить правки. Открыть другую книгу без сохранения?')){
    info('');return
   }
   info(file?'Проверяем PDF…':'Открываем демо…');
   const b=file?await importPDF(file,info):await load(base);
   set(b);next(v=>v+1);info('')
  }catch(e){info(e.message)}
  finally{wait(false)}
 }
 const importer={open,busy,demo:book.versionId===base.book.versionId};
 return <>
  <div inert={busy}><Editor key={session} book={book} onChange={set} importer={importer}/></div>
  {status&&<div className="file-progress" role="status">{status}{!busy&&<button onClick={()=>info('')}>Закрыть</button>}</div>}
 </>
}
load(base).then(initial=>createRoot(document.getElementById('root')).render(<Root initial={initial}/>))
