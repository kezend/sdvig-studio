import {githubOrigin,matches,pickup,ticketKey} from './github.mjs';
import {maxPDF} from './upload-plan.mjs';

// Called only on the authenticated new-book screen. Receiving a file
// opens the same preview as dropping it in the library. It never submits.
export function receiveSelection(open:(file?:File,interrupted?:boolean)=>void){
 let ticket:string|null=null;
 try{
  ticket=pickup(sessionStorage.getItem(ticketKey));
  sessionStorage.removeItem(ticketKey)
 }catch{}
 const owner=window.opener;
 if(!ticket||!owner||owner.closed){open(undefined,!!ticket);return}
 const timer=window.setTimeout(()=>finish(),3500);
 function stop(){
  window.clearTimeout(timer);
  window.removeEventListener('message',receive)
 }
 function finish(file?:File){
  stop();
  try{window.opener=null}catch{}
  open(file,!file)
 }
 function receive(event:MessageEvent){
  if(!matches(event,owner,githubOrigin,ticket,'sdvig:pdf'))return;
  const file=event.data.file;
  if(!(file instanceof File)||!file.size||file.size>maxPDF){finish();return}
  try{owner.postMessage({type:'sdvig:received',ticket},githubOrigin)}catch{}
  finish(file)
 }
 window.addEventListener('message',receive);
 try{owner.postMessage({type:'sdvig:ready',ticket},githubOrigin)}catch{finish()}
 return stop
}
