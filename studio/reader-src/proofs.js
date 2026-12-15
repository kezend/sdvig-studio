import {impression,frost} from './vellum.mjs';
import {planRows} from './routes.mjs';
import {sourceLayer} from './pdf-layout.mjs';
import {printSize,iso} from '../lib/format.mjs';

// Estimate by actual pixel count. Every proof has a CPU canvas and a mipmapped
// GPU texture. The selected spread switches to HD independently in scatter().
export function proofWidth(total,ratio=iso,compact=false){
 const budget=(compact?4200000:11600000)/total;
 let low=1,high=Math.min(300,Math.floor(Math.sqrt(11250000/total)));
 while(low<high){
  const guess=Math.ceil((low+high)/2);
  const {w,h}=printSize(guess,ratio);
  if(w*h>budget)high=guess-1;
  else low=guess
 }
 return low
}
function free(c){if(c&&typeof c==='object'&&'width' in c)c.width=c.height=1}
const yieldThread=()=>new Promise(resolve=>setTimeout(resolve,0));

// Load lightweight prints only. The full-size book cache is independent
// so gathering the sheets never evicts the reader's current spread.
export async function proofSet({total,source,split,fit,settings,current,progress,ratio=iso}){
 const rows=planRows(total,false,split),images=new Array(total);
 const compact=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4;
 const width=proofWidth(total,ratio,compact);
 let done=0,next=0,lastPaint=performance.now(),failure;
 const active=()=>!failure&&current();
 async function breathe(){
  // Atlas lookups can complete in one chain of microtasks. Yield to controls.
  if(performance.now()-lastPaint>20){lastPaint=performance.now();await yieldThread()}
 }
 async function worker(){
  while(active()&&next<rows.length){
   const row=rows[next++],sources=new Map();
   // A spread can be supplied by two sheets or a single wide one.
   for(const p of row){
    const layer=sourceLayer(split,p);
    if(!sources.has(layer.ix))sources.set(layer.ix,[]);
    sources.get(layer.ix).push({...layer,p})
   }
   await Promise.all([...sources].map(async([ix,parts])=>{
    let canvas;
    try{
     ({canvas}=await source.render(ix,parts[0].pair?width*2:width));
     if(!active())return;
     for(const {p,pair,right} of parts)images[p-1]=fit(canvas,pair,right,width)
    }catch(error){failure=error}
    finally{free(canvas)}
   }));
   if(active())progress(++done,rows.length);
   await breathe()
  }
 }
 let complete=false;
 try{
  await Promise.all(Array.from({length:Math.min(compact?2:4,rows.length)},worker));
  if(failure)throw failure;
  if(!active())return;
  if(settings?.vellum?.length){
   const originals=images.slice();
   try{
    for(const p of settings.vellum){
     if(!active())return;
     const layers=await frost(p,width,{split,total},settings,originals);
     try{images[p-1]=impression(originals[p-1],layers,settings)}
     finally{Object.values(layers).forEach(free)}
     await breathe()
    }
   }finally{
    for(const p of settings.vellum)if(images[p-1]!==originals[p-1])free(originals[p-1])
   }
  }
  if(!active())return;
  complete=true;
  return {rows,images}
 }finally{
  source.releaseThumbs?.();
  if(!complete)images.forEach(free)
 }
}
