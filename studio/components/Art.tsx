'use client';
import {useEffect,useRef,useState} from 'react';
import {ImagePlus,Music2,X} from 'lucide-react';
import type {Book} from '@/lib/studio';
import {svgStencil} from '@/lib/stencil';
import css from './Editor.module.css';
export function Art({book,label,file,set,audio=false,stencil=false}:{book:Book;label:string;file:string;set:(file:string)=>void;audio?:boolean;stencil?:boolean}){
 const [pending,busy]=useState(false),[error,fail]=useState('');
 const input=useRef<HTMLInputElement>(null),latest=useRef(set);
 useEffect(()=>{latest.current=set},[set]);
 const alive=useRef(true);
 useEffect(()=>{alive.current=true;return ()=>{alive.current=false}},[]);
 async function upload(f:File){
  busy(true);fail('');
  try{
   if(stencil)f=await svgStencil(f);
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
  <input hidden ref={input} type="file" aria-label={label} accept={stencil?'image/svg+xml,.svg':audio?'audio/mpeg,.mp3':'image/png,image/jpeg,image/webp'} onChange={e=>{const f=e.target.files?.[0];if(f)void upload(f);e.target.value=''}}/>
  <button disabled={pending} onClick={()=>input.current?.click()} title={file?'Заменить файл':'Загрузить файл'}>
   {audio?<Music2 size={16}/>:file?<img alt="" src={'/api?op=art&preview='+book.id+'&file='+file}/>:<ImagePlus size={16}/>}
   {label}<span>{pending?'Загрузка…':file?'Заменить':'Добавить'}</span>
  </button>
  {file&&<button aria-label={'Убрать · '+label} onClick={()=>set('')}><X size={15}/></button>}
  {error&&<p role="alert">{error}</p>}
 </div>
}
