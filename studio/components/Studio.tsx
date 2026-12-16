"use client";

import {useEffect,useRef,useState} from 'react';
import {Trash2} from 'lucide-react';
import type {Book} from '@/lib/studio';
import Cabinet,{type LibraryOptions} from './Cabinet';
import {JoinInvitation} from './Team';
import Upload from './Upload';
import History from './History';
import JobTray from './JobTray';
import Share from './Share';
import Editor from './Editor';
import css from './Editor.module.css';

type Props={initial:Book[];user:{name:string;admin?:boolean};signOutUrl:string};
export type Sheet="share"|"stats"|"versions"|"delete"|"upload";
type Modal={type:Sheet;id:string|null;files?:File[];interrupted?:boolean};

import {action} from '@/lib/client';
import {receiveSelection} from '@/lib/github-transfer';
function ConfirmDelete({book,close,removed}:{book:Book;close:()=>void;removed:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  useEffect(()=>{const el=dialog.current!;el.showModal();return ()=>el.close()},[]);
  async function remove() {
    setBusy(true);
    try {
      await action('delete',{bookId:book.id,versionId:book.versionId,updatedAt:book.updatedAt});
      removed();
    } catch(e) {setError((e as Error).message);setBusy(false)}
  }
  return <dialog ref={dialog} className={css.confirm} onCancel={e=>{e.preventDefault();if(!busy)close()}} aria-labelledby="deletename">
    <h2 id="deletename">Удалить «{book.title}»?</h2>
    <p>Все версии PDF и статистика будут удалены без возможности восстановления.{book.token&&' Ссылка на книгу перестанет работать.'}</p>
    {error&&<p role="alert">{error}</p>}
    <div><button disabled={busy} onClick={close}>Отмена</button>
    <button disabled={busy} onClick={remove} className={css.danger}><Trash2 size={17}/>{busy?'Удаляем…':'Удалить'}</button></div>
  </dialog>;
}
export default function Studio({initial,user,signOutUrl}:Props){
  const [books,setBooks]=useState(initial);
  const [options,setOptions]=useState<LibraryOptions>({query:'',filter:'Все',sort:'recent'});
  const [queued,queue]=useState<string|null>(null);
  const [id,setId]=useState<string|null>(null);
  const [modal,setModal]=useState<Modal|null>(null);
  const selected=books.find(book=>book.id===id);
  const target=books.find(book=>book.id===modal?.id);
  function open(editor:Book|null){
    setId(editor?.id||null);
    window.history.replaceState(window.history.state,'',editor?'/?edit='+editor.id:'/');
    window.scrollTo(0,0);
  }
  useEffect(()=>{
    const params=new URLSearchParams(location.search);
    if(params.has('upload')){
      let cancel:(()=>void)|undefined;
      const frame=requestAnimationFrame(()=>{
        window.history.replaceState(window.history.state,'','/');
        cancel=receiveSelection((file,interrupted)=>setModal({type:'upload',id:null,files:file?[file]:undefined,interrupted}));
      });
      return ()=>{cancelAnimationFrame(frame);cancel?.()};
    }
    const selected=initial.find(book=>book.id===params.get("edit"));
    if(selected)setId(selected.id);
  },[initial]);
  useEffect(()=>{
    const refresh=(event:PageTransitionEvent)=>{if(event.persisted)location.reload()};
    window.addEventListener('pageshow',refresh);
    return ()=>window.removeEventListener('pageshow',refresh);
  },[]);
  const change=(updated:Book)=>setBooks(list=>[updated,...list.filter(b=>b.id!==updated.id)]);
  const show=(type:Sheet,book?:Book)=>setModal({type,id:book?.id??null});
  const close=()=>setModal(null);
  return <>
    {!selected&&<JoinInvitation signedIn/>}
    {selected ? <Editor key={selected.id+selected.versionId} book={selected} onChange={change}
      onHome={()=>open(null)} onPanel={type=>show(type,selected)}/> :
      <Cabinet books={books} user={user} signOutUrl={signOutUrl}
        onUpload={files=>setModal({type:'upload',id:null,files})} options={options} setOptions={setOptions} onOpen={open} onShare={b=>show('share',b)}
        onStats={b=>show('stats',b)} onDelete={b=>show('delete',b)}/>}
    <JobTray queued={queued} finished={(list,focus)=>{
       const ready=list.find(b=>b.versionId===focus);
       if(!selected)setBooks(list);
       if(focus){queue(null);if(ready&&!selected&&!modal)open(ready)}
    }}/>
    {modal?.type==='upload'&&<Upload files={modal.files} interrupted={modal.interrupted} book={target||null} onQueued={key=>{close();open(null);queue(key)}} onDone={book=>{change(book);close();open(book)}} onClose={close}/>}
    {target && modal?.type==='share'&&<Share book={target} publicAccess={true} onChange={change} onClose={close}/>}
    {target && (modal?.type==='stats'||modal?.type==='versions')&&<History book={target} initialTab={modal.type}
      onChange={change} onReplace={()=>show('upload',target)} onClose={close}/>}
    {target && modal?.type==='delete'&&<ConfirmDelete book={target} close={close} removed={()=>{
      close();setBooks(list=>list.filter(b=>b.id!==target.id));if(target.id===id)open(null);
    }}/>}
  </>;
}
