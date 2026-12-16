import {sampleCamera} from '../lib/camera.mjs';
import {ease,shortArc,formations,clamp01} from './performance.mjs';
import {take,timelineOf} from '../lib/design.mjs';
import {sample} from '../lib/motion.mjs';

const onDesk=k=>['fan','ring','table','archive'].includes(k);
export const needsField=s=>!!s&&(onDesk(s.kind)||formations.includes(s.kind));
const closed=k=>['cover','spine','end','back'].includes(k);
const poses={
 cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],
 spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]
};
const mix=(a,b,t)=>a+(b-a)*t;
function lens(s,q){
 const [yaw,tilt,zoom]=poses[s.kind]||[0,0,1];
 const pose=s.camera||{yaw,tilt,zoom,x:0,y:0};
 const t=ease(q),u=t-.5;
 const z=s.move==='in'?1+.19*t:s.move==='out'?1+.19*(1-t):1;
 return {yaw:pose.yaw+(s.move==='arc'?u*1.05:s.move==='swing'?.34*Math.sin(q*Math.PI):0),
  tilt:pose.tilt+(s.move==='arc'?.1*Math.sin(q*Math.PI):0),zoom:pose.zoom*s.zoom/100*z,
  x:pose.x+(s.move==='slide'?u*.23:0),y:pose.y}
}
function motionAt(s,start,at){
 const elapsed=s.still?.at??at;
 const progress=s.loop?.5-.5*Math.cos(elapsed*2*Math.PI):elapsed;
 const rate=(s.rate??100)/100;
 const distance=progress*Math.min(1,rate);
 const phase=clamp01(s.reverse?1-distance:distance);
 const book=sample(s.tracks?.book,phase),camera=sample(s.tracks?.camera,phase);
 const seconds=s.still?.length??s.seconds;
 const base=s.still?.start??start;
 const clock=base+book*seconds*Math.max(rate,1);
 const music=(base+progress*seconds)*(s.bpm||0)/60;
 const beat=s.bpm?(s.beat/100)*Math.exp(-8*(music-Math.floor(music))):0;
 return {phase,progress,book,camera,seconds,clock,beat,age:phase*seconds}
}
export function shotFrame(sequence,scenes,times,t){
 const {index,scene:s,progress:raw}=take(scenes,times,t);
 const {phase,progress,book:q,camera:lensTime,clock,beat,seconds}=motionAt(s,times[index],raw);
 const lightGain=sample(s.tracks?.light,phase,false)*(1+beat*.19),volume=sample(s.tracks?.sound,raw,false);
 const prior=scenes[index-1],prev=s.still?{kind:s.still.kind,page:s.still.page}:prior,next=scenes[index+1],kind=s.kind;
 const ramp=Math.min(.68,s.seconds*.24);
 const pose=lens(s,lensTime);
 const morph=s.join==='morph'&&needsField(prev)&&needsField(s);
 const alpha=morph?ease(progress/.67):ease(progress*seconds/Math.min(seconds*.42,1.45));
 const before=s.still||(prior&&(morph||s.join==='glide')?motionAt(prior,times[index-1],1):null);
 const fromPose=s.still?s.still.pose:before?lens(prior,before.camera):null;
 if((s.join==='glide'||morph)&&fromPose){
  const from=fromPose;
  for(const key of Object.keys(pose)){
   const diff=pose[key]-from[key];
   pose[key]=from[key]+(key==='yaw'||key==='tilt'?shortArc(diff):diff)*alpha
  }
 }
 pose.zoom*=1+beat*.036;
 const fade=s.join==='fade'&&!s.loop&&!s.still?ease(raw*s.seconds/ramp):1;
 const end=next?.join==='fade'&&!next.still&&!s.loop&&!s.still?ease((1-raw)*s.seconds/ramp):1;
 const view={seam:+(kind==='end'||kind==='spine'),head:+(kind==='end'),top:+(kind==='back')};
 const shut=kind==='open'?1-ease((q-.11)/.78):kind==='close'?ease((q-.11)/.78):0;
 let frame=null;
 const dst=sequence.pages[s.page],target=dst.first;
 let source=target,turn=null;
 if(kind==='turn'&&sequence.rows.length>1){
  const backward=prev?sequence.pages[prev.page].number>dst.number:false;
  const dir=dst.number===1?-1:dst.number===sequence.rows.length?1:backward?-1:1;
  source=sequence.rows[dst.number-1-dir][0];
  const length=Math.min(.97,2.4/(s.speed/100)/seconds);
  turn=ease((q-.5)/length+.5)
 }
 if(needsField(s)){
  const from=morph?prev.kind:kind;
  const level=k=>mix(+(from===k),+(kind===k),alpha);
  const position=sequence.pages[morph?prev.page:s.page].number;
  const desk={sequence,paired:true,level:mix(+onDesk(from),+onDesk(kind),alpha),glass:0,fan:level('fan'),ring:level('ring'),spread:.59,crease:.08,
   pitch:.23,fanAt:mix(position,dst.number,alpha),ringAt:mix(position,dst.number,alpha),marks:new Map(),hover:0,selected:target};
  const weights=formations.map(name=>mix(+(name===(onDesk(from)?'archive':from)),+(name===(onDesk(kind)?'archive':kind)),alpha));
  // A morph can begin with the preceding shot already on the table.
  // Keep its contact state on the boundary, including a frozen take.
  const age=morph?mix(before?.age??0,phase*seconds,ease(progress/.4)):phase*seconds;
  frame={t:clock,age,branchTime:s.still?.start??times[index],clock:morph?mix(before?.clock??clock,clock,alpha):clock,expanded:1,weights,
   travel:(morph?mix(before?.book??q,q,alpha):q)*7.8,zoom:pose.zoom,
   panX:0,panY:0,rx:pose.tilt,ry:pose.yaw,desk,pointed:0,page:target,anchor:0};
 }
 const rig=sampleCamera(s.keys,lensTime);
 const grade={...s.grade,material:sample(s.tracks?.stock,phase),cover:sample(s.tracks?.binding,phase),environment:sample(s.tracks?.set,phase),beat};
 return {index,s,lightGain,volume,rig,pose,view,phase,lensTime,clock,grade,closed:closed(kind),
  binding:kind==='open'||kind==='close'?{shut,seam:0}:null,frame,opacity:Math.min(fade,end),target,source,turn}
}
export function stillAt(scenes,index,at){
 const s=scenes[index],prev=scenes[index-1],times=timelineOf(scenes);
 const end=prev?motionAt(prev,times[index-1],1):null;
 return {...s,still:s.still||{start:times[index],at:clamp01(at),kind:prev?.kind||'',page:prev?.page||s.page,length:s.seconds,
  clock:end?.clock??0,age:end?.age??0,book:end?.book??1,pose:end?lens(prev,end.camera):null}}
}
export function movie(scenes,sequence){
 const times=timelineOf(scenes);
 return {times,duration:times.at(-1),evaluate:t=>shotFrame(sequence,scenes,times,t)}
}
