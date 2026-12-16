import {useEffect,useRef,useState} from 'react';
import {FileText,FolderOpen,Upload,X,CheckCircle2} from 'lucide-react';
import Landing from '../components/Landing';
import {libraryBase,libraryOrigin,lifetime,matches} from '../lib/github.mjs';
import {maxPDF,maxSheets,MiB,pdfSizeError} from '../lib/upload-plan.mjs';
import '../app/globals.css';
import './portal.css';

const upload=libraryBase+'github?upload=1';
const formatSize=(bytes:number)=>(bytes<MiB?Math.ceil(bytes/1024)+' КБ':
 (bytes/MiB).toLocaleString('ru-RU',{maximumFractionDigits:1})+' МБ');
type Status='empty'|'checking'|'selected'|'waiting'|'done';

export default function Portal(){
 const dialog=useRef<HTMLDialogElement>(null);
 const input=useRef<HTMLInputElement>(null);
 const request=useRef(0);
 const disconnect=useRef<(()=>void)|null>(null);
 const [file,setFile]=useState<File|null>(null);
 const [drag,setDrag]=useState(false);
 const [error,message]=useState('');
 const [status,setStatus]=useState<Status>('empty');
 const waiting=status==='waiting', done=status==='done';
 function reset(){
  request.current++;
  disconnect.current?.();
  setFile(null);
  setStatus('empty');
  message('');
 }
 function show(){
  if(dialog.current&&!dialog.current.open)dialog.current.showModal()
 }
 function pick(){input.current?.click()}
 async function select(files:File[]){
  if(!files.length)return;
  reset();
  const index=request.current;
  show();
  if(files.length!==1){message('Выберите один PDF за раз.');return}
  const pdf=files[0];
  if(!pdf.size){message('Файл пуст. Выберите другой PDF.');return}
  if(pdf.size>maxPDF){message(pdfSizeError);return}
  setStatus('checking');
  try{
   const header=await pdf.slice(0,1024).text();
   if(index!==request.current)return;
   if(header.includes('%PDF-')){setFile(pdf);setStatus('selected');return}
   message('Нужен файл в формате PDF. Выберите другой файл.')
  }catch{
   if(index!==request.current)return;
   message('Не удалось прочитать файл. Выберите его ещё раз.')
  }
  setStatus('empty')
 }
 useEffect(()=>{
  const isFile=(e:DragEvent)=>e.dataTransfer?.types.includes('Files');
  function over(e:DragEvent){
   if(!isFile(e))return;
   e.preventDefault();
   if(e.dataTransfer)e.dataTransfer.dropEffect=disconnect.current?'none':'copy';
   if(!disconnect.current)setDrag(true)
  }
  function leave(e:DragEvent){if(e.relatedTarget===null)setDrag(false)}
  function drop(e:DragEvent){
   if(!isFile(e))return;
   e.preventDefault();setDrag(false);
   if(!disconnect.current)void select(Array.from(e.dataTransfer?.files??[]))
  }
  window.addEventListener('dragover',over);
  window.addEventListener('dragleave',leave);
  window.addEventListener('drop',drop);
  if(new URLSearchParams(location.search).get('upload')==='1')show();
  return ()=>{
   window.removeEventListener('dragover',over);
   window.removeEventListener('dragleave',leave);
   window.removeEventListener('drop',drop);
   disconnect.current?.()
  }
 },[]);
 function send(){
  if(!file||waiting)return;
  message('');
  if(!window.crypto?.randomUUID){message('Для этого браузера выберите загрузку в библиотеке.');return}
  const ticket=crypto.randomUUID();
  const target=window.open(upload+'#'+ticket,'_blank');
  if(!target){message('Браузер заблокировал новую вкладку. Разрешите её или выберите загрузку в библиотеке.');return}
  const started=Date.now();
  setStatus('waiting');
  let sent=false;
  const watch=window.setInterval(()=>{
   if(target.closed)retry('Вкладка закрыта. Можно продолжить с тем же PDF.');
   else if(Date.now()-started>lifetime)retry('Время ожидания истекло. Повторите переход в студию.')
  },750);
  function stop(){
   window.clearInterval(watch);
   window.removeEventListener('message',listen);
   disconnect.current=null
  }
  function retry(text:string){stop();message(text);setStatus('selected')}
  function listen(event:MessageEvent){
   if(!sent&&matches(event,target,libraryOrigin,ticket,'sdvig:ready')){
    try{
     // Structured cloning preserves the File. No base64, URL payload or server upload.
     target!.postMessage({type:'sdvig:pdf',ticket,file},libraryOrigin);sent=true
    }catch{retry('Не удалось передать PDF. Выберите загрузку в библиотеке.')}
   }else if(sent&&matches(event,target,libraryOrigin,ticket,'sdvig:received')){
    stop();setFile(null);setStatus('done')
   }
  }
  disconnect.current=stop;
  window.addEventListener('message',listen)
 }
 return <>
  <Landing signedIn onUpload={pick}/>
  <input type="file" hidden accept="application/pdf,.pdf" ref={input} aria-label="Выбрать PDF"
   onChange={e=>{const files=Array.from(e.currentTarget.files??[]);e.currentTarget.value='';void select(files)}}/>
  {drag&&!dialog.current?.open&&<div className="drop-cover" role="status"><Upload/>Отпустите PDF, чтобы добавить книгу</div>}
  <dialog className="import" ref={dialog} aria-labelledby="upload-label" data-drag={drag}
   onClose={()=>{
    // A queued native close event can arrive after a second file was dropped.
    if(dialog.current?.open)return;
    reset();
    if(new URLSearchParams(location.search).has('upload'))history.replaceState(null,'',location.pathname)
   }}>
   <div className="import-head">
    <h2 id="upload-label">{done?'PDF передан в студию':'Новая книга'}</h2>
    <button type="button" aria-label="Закрыть" onClick={()=>dialog.current?.close()}><X size={21}/></button>
   </div>
   {file&&<div className="picked">
    <FileText size={26}/><div><strong>{file.name}</strong><span>{formatSize(file.size)}</span></div>
    {!waiting&&<button type="button" onClick={pick}>Заменить</button>}
   </div>}
   {!file&&!done&&<button type="button" className="drop-target" onClick={pick} disabled={status==='checking'}>
    <Upload size={28}/>{status==='checking'?'Проверяем файл…':'Выбрать PDF'}
    <span>Можно перетащить сюда файл до {maxPDF/MiB} МБ и {maxSheets} листов</span>
   </button>}
   <p role="status">{done?'Продолжите в открытой вкладке. Проверьте развороты и создайте книгу. Ссылка появится после публикации.':
    waiting?'Продолжите в открытой вкладке. Оставьте эту страницу открытой до передачи PDF.':
    'Войдите в «Мои книги» и проверьте развороты. Сначала книга сохранится как черновик. Вы сами решите, когда открыть доступ по ссылке.'}</p>
   {error&&<p role="alert">{error}</p>}
   {file&&!waiting&&<button className="import-main" type="button" onClick={send}><FolderOpen size={20}/>Продолжить в студии</button>}
   {waiting&&<button type="button" className="retry" onClick={()=>{disconnect.current?.();setStatus('selected')}}>Отменить передачу</button>}
   {done?<button type="button" className="import-main" onClick={()=>dialog.current?.close()}><CheckCircle2 size={20}/>Готово</button>:
    <a href={upload} className="use-library">Выбрать PDF в библиотеке</a>}
  </dialog>
 </>
}
