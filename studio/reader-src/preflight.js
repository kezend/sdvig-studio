import {plates,pickTimes,ratioOf} from '../lib/render-plan.mjs';
import {inspectFrame} from './inspection.js';

function still(canvas,opacity){
 const image=document.createElement('canvas');
 image.width=canvas.width;image.height=canvas.height;
 const ctx=image.getContext('2d',{alpha:false});
 ctx.globalAlpha=opacity;ctx.drawImage(canvas,0,0);
 const url=image.toDataURL('image/webp',.94);
 image.width=image.height=1;
 return url
}
export async function inspectEdit(options,space,run,render,send,guard){
 const {index=0,at=.5,samples=1,size,format,scene=-1}=options;
 const manual=format==='inspect',count=run?run.times.length-1:0;
 const formats=manual?plates:plates.filter(v=>v.ratio===ratioOf(size));
 if(!formats.length||!Number.isFinite(at)||!Number.isInteger(index)||index<0||index>=Math.max(1,count))throw Error('Выбери сцену для проверки.');
 const checks=run?(manual&&[1,5,11].includes(samples)?samples:3):1;
 const start=scene<0?0:scene;
 const target=run?pickTimes(run.times,index,at)[0]:0;
 const list=[];
 if(manual)list.push({index,t:target,preview:true});
 if(checks>1)for(let i=start;i<(scene<0?count:scene+1);i++){
  for(const t of pickTimes(run.times,i,at,checks))if(!manual||Math.abs(t-target)>1e-6)list.push({index:i,t,preview:false})
 }
 const issues=[],frames=[];
 let done=0;
 for(const {index:i,t,preview} of list){
  guard();
  for(const {ratio,width,height} of formats){
   const details={index:i,t,at:run?(t-run.times[i])/(run.times[i+1]-run.times[i]):0,ratio};
   await render(t,width,height,opacity=>{
    if(preview)frames.push({...details,url:still(space.canvas,opacity)});
    const result=inspectFrame(space.capture());
    if(result.crop.length||result.out.length||result.collisions.length)issues.push({...details,...result})
   },!preview)
  }
  done++;
  send({progress:Math.floor(done*99/list.length),step:'Проверка · '+done+' / '+list.length});
  if(done%2===0)await new Promise(r=>setTimeout(r,0))
 }
 return {frames,issues,samples:done*formats.length}
}
