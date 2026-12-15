// Shared by the page and the service worker. Store only a pending file,
// keyed by its unguessable owner-scoped upload ID. Never store credentials.
import {chunkSize,missingChunks,retention} from './upload-plan.mjs';
const dbName='sdvig-pending-v1';
type Local={blob:Blob;cover?:Blob};
type Cached=Local&{id:string;expires:number};
type Remote={id:string;cacheKey:string|null;stage:string;received:number[];bytes:number;cover:boolean};
function access<T>(fn:(store:IDBObjectStore)=>IDBRequest<T>):Promise<T>{
  return new Promise((resolve,reject)=>{
    const connection=indexedDB.open(dbName,1);
    connection.onupgradeneeded=()=>connection.result.createObjectStore('pending',{keyPath:'id'});
    connection.onerror=()=>reject(connection.error);
    connection.onsuccess=()=>{
      const db=connection.result,tx=db.transaction('pending','readwrite');
      const request=fn(tx.objectStore('pending'));
      tx.oncomplete=()=>{db.close();resolve(request.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}
export async function cached(id:string){return (await access<number>(s=>s.count(id)).catch(()=>0))===1}
export async function stash(id:string,file:File,cover?:Blob){
  await access(store=>store.put({id,cover,blob:file.slice(0,file.size,'application/pdf'),expires:Date.now()+retention}));
}
export async function forget(id:string){await access(store=>store.delete(id)).catch(()=>{})}
export async function clearPending(){
  await access(store=>store.clear()).catch(()=>{});
}
export async function cleanCache(){
  const files=await access<Cached[]>(s=>s.getAll()).catch(()=>[]);
  for(const entry of files)if(entry.expires<Date.now())await forget(entry.id);
}
const running=new Map<string,Promise<void>>();
// Retry transient transport failures. Bad identities, invalid hashes and
// expired operations require the user's attention, never a blind retry.
async function send(path:string,body:Blob,type:string){
  for(let n=0;;n++){
    const response=await fetch(path,{method:'POST',credentials:'same-origin',headers:{'Content-Type':type},body,
      signal:AbortSignal.timeout(180000)}).catch(()=>null);
    if(response?.ok)return;
    const retry=!response||response.status===408||response.status>=500;
    if(n===2||!retry){
      const error=await response?.json().catch(()=>null) as {error?:string}|null|undefined;
      throw Error(error?.error||'Передача приостановлена. Проверь подключение и продолжи загрузку.');
    }
    await new Promise(resolve=>setTimeout(resolve,(n+1)*900))
  }
}
export async function transferFile(id:string,local?:Local){
  const job=running.get(id);
  if(job)return job;
  const work=async()=>{
    const res=await fetch('/api?op=jobs',{credentials:'same-origin',cache:'no-store'});
    if(!res.ok)throw Error('Войди в кабинет и повтори загрузку.');
    const remote=(await res.json() as {jobs:Remote[]}).jobs.find(item=>item.id===id);
    if(!remote)return;
    const cacheKey=remote.cacheKey||id;
    if(remote.stage==='uploading'){
      const cached=local||await access<Cached|undefined>(s=>s.get(cacheKey));
      if(!cached||cached.blob.size!==remote.bytes)throw Error('Выбери исходный PDF, чтобы догрузить недостающие части.');
      const {blob,cover}=cached;
      if(!remote.cover){
        if(!cover)throw Error('Выбери исходный PDF, чтобы подготовить обложку.');
        await send('/api?op=file&kind=mini&index=1&uploadId='+id,cover,cover.type);
      }
      for(const index of missingChunks(blob.size,remote.received)){
        const part=blob.slice(index*chunkSize,(index+1)*chunkSize);
        await send('/api?op=chunk&uploadId='+id+'&index='+index,part,'application/octet-stream')
      }
    }
    await forget(cacheKey);
  };
  const task=(typeof navigator!=='undefined'&&navigator.locks?
    navigator.locks.request('sdvig-'+id,work):work()).then(()=>{}).finally(()=>running.delete(id));
  running.set(id,task);
  return task;
}
let ready:Promise<ServiceWorkerRegistration|null>|undefined;
export function warmWorker(){
  if(!('serviceWorker' in navigator))return Promise.resolve(null);
  if(!ready)ready=navigator.serviceWorker.register('/sdvig-upload.js',{scope:'/'}).then(()=>
    Promise.race([navigator.serviceWorker.ready,new Promise<null>(r=>setTimeout(()=>r(null),3000))])
  ).catch(()=>null);
  return ready;
}
export async function continueUpload(id:string,local?:Local){
  if(!local){
    const registration=await warmWorker();
    if(registration?.active){
      registration.active.postMessage({type:'upload',id});
      const sync=(registration as ServiceWorkerRegistration&{sync?:{register:(tag:string)=>Promise<void>}}).sync;
      if(sync)void sync.register('sdvig-'+id).catch(()=>{});
      return;
    }
  }
  await transferFile(id,local);
}
