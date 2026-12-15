import {transferFile} from './queue';

type Work={waitUntil:(p:Promise<unknown>)=>void;data?:{type?:string;id?:string};tag?:string};
const worker=self as unknown as {skipWaiting:()=>Promise<void>;addEventListener:(name:string,handler:(e:Work)=>void)=>void};
// The service worker cannot paint an error in the original tab. Let any
// same-origin queue tray show it only if the recipient owns this job.
async function transfer(id:string){
  try{await transferFile(id)}
  catch{
    const scope=self as unknown as {clients:{matchAll:(o:{type:string;includeUncontrolled:boolean})=>Promise<Array<{postMessage:(v:unknown)=>void}>>}};
    const windows=await scope.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const tab of windows)tab.postMessage({type:'transfer-paused',id});
    throw Error('Upload paused')
  }
}
worker.addEventListener('install',event=>event.waitUntil(worker.skipWaiting()));
worker.addEventListener('message',event=>{
  const id=event.data?.id;
  if(event.data?.type==='upload'&&id&&/^[a-f0-9-]{36}$/.test(id))event.waitUntil(transfer(id));
});
worker.addEventListener('sync',event=>{
  if(event.tag?.startsWith('sdvig-'))event.waitUntil(transfer(event.tag.slice(6)));
});
