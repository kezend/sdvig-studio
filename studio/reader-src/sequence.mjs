import {frameCount,frameName,pngRates,videoSizes} from '../lib/render-plan.mjs';
import {loopTime} from './export.mjs';
import {png} from './stills.mjs';

// PNGs are already compressed. Pass each through a streaming ZIP and
// detach its array promptly. Parts remain independently readable in AE.
export function pngArchive(fflate,limit=384*1024*1024){
 const parts=[];
 let zip,bytes,blocks,failed,first=0,last=0;
 function close(){
  if(!zip)return;
  zip.end();
  if(failed)throw failed;
  parts.push({first,last,blob:new Blob(blocks,{type:'application/zip'})});
  zip=blocks=null
 }
 function add(index,data){
  if(zip&&bytes+data.length>limit)close();
  if(!zip){
   bytes=0;blocks=[];first=index+1;
   zip=new fflate.Zip((error,chunk)=>{
    if(error){failed=error;return}
    bytes+=chunk.byteLength;
    blocks.push(chunk.length>65536?new Blob([chunk]):chunk)
   })
  }
  last=index+1;
  const entry=new fflate.ZipPassThrough(frameName(index));
  zip.add(entry);entry.push(data,true);
  if(failed)throw failed
 }
 return {add,finish(){close();return parts}}
}
export async function encodeSequence(options,canvas,run,render,send,guard,fflate){
 const {fps=24,alpha,loop,size,scene=-1}=options;
 if(!pngRates.includes(fps)||!videoSizes.includes(size))throw Error('Проверь частоту и размер PNG.');
 if(!Number.isInteger(scene)||scene< -1||scene>=run.times.length-1)throw Error('Сцена больше не существует.');
 const [w,h]=size.split('x').map(Number);
 const start=scene<0?0:run.times[scene];
 const length=scene<0?run.duration:run.times[scene+1]-start;
 const count=frameCount(length,fps,loop);
 const plate=document.createElement('canvas');plate.width=w;plate.height=h;
 const ctx=plate.getContext('2d',{alpha}),files=pngArchive(fflate);
 try{
  for(let n=0;n<count;n++){
   guard();
   const t=Math.min(length-.000001,loopTime(n/fps,length,loop));
   await render(start+t,w,h,opacity=>{
    ctx.globalAlpha=1;
    if(alpha)ctx.clearRect(0,0,w,h);
    else{ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)}
    ctx.globalAlpha=opacity;ctx.drawImage(canvas,0,0,w,h)
   });
   const blob=await png(plate);
   guard();files.add(n,new Uint8Array(await blob.arrayBuffer()));
   send({progress:Math.floor((n+1)*99/count),step:'PNG · '+(n+1)+' / '+count})
  }
  guard();return files.finish()
 }finally{plate.width=plate.height=1}
}
