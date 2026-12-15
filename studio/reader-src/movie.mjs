import {sampleCamera} from '../lib/camera.mjs';
import {ease,shortArc} from './performance.mjs';
import {take,timelineOf} from '../lib/design.mjs';

import {sample,layouts} from '../lib/motion.mjs';
export const needsField=s=>[...Object.keys(layouts),'fan','archive','wave','tunnel'].includes(s.kind);
const closed=k=>['cover','spine','end','back'].includes(k);
const poses={
 cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],
 spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]
};
function lens(s,q){
 const [yaw,tilt,zoom]=poses[s.kind]||[0,0,1];
 const pose=s.camera||{yaw,tilt,zoom,x:0,y:0};
 const t=ease(q),u=t-.5;
 const z=s.move==='in'?1+.19*t:s.move==='out'?1+.19*(1-t):1;
 return {yaw:pose.yaw+(s.move==='arc'?u*1.05:s.move==='swing'?.34*Math.sin(q*Math.PI):0),
  tilt:pose.tilt+(s.move==='arc'?.1*Math.sin(q*Math.PI):0),zoom:pose.zoom*s.zoom/100*z,
  x:pose.x+(s.move==='slide'?u*.23:0),y:pose.y}
}
export function shotFrame(sequence,scenes,times,t){
 const {index,scene:s,progress:elapsed}=take(scenes,times,t);
 const q=sample(s.tracks?.book,elapsed),lensTime=sample(s.tracks?.camera,elapsed);
 const lightGain=sample(s.tracks?.light,elapsed,false),volume=sample(s.tracks?.sound,elapsed,false);
 const prev=scenes[index-1],next=scenes[index+1],kind=s.kind;
 const ramp=Math.min(.68,s.seconds*.24);
 const pose=lens(s,lensTime);
 if(s.join==='glide'&&prev){
  const from=lens(prev,1),alpha=ease(elapsed*s.seconds/Math.min(s.seconds*.42,1.45));
  for(const key of Object.keys(pose)){
   const diff=pose[key]-from[key];
   pose[key]=from[key]+(key==='yaw'||key==='tilt'?shortArc(diff):diff)*alpha
  }
 }
 const fade=s.join==='fade'?ease(elapsed*s.seconds/ramp):1;
 const end=next?.join==='fade'?ease((1-elapsed)*s.seconds/ramp):1;
 const view={seam:+(kind==='end'||kind==='spine'),head:+(kind==='end'),top:+(kind==='back')};
 const shut=kind==='open'?1-ease((q-.11)/.78):kind==='close'?ease((q-.11)/.78):0;
 let frame=null;
 const dst=sequence.pages[s.page],target=dst.first;
 let source=target,turn=null;
 if(kind==='turn'&&sequence.rows.length>1){
  const backward=prev?sequence.pages[prev.page].number>dst.number:false;
  const dir=dst.number===1?-1:dst.number===sequence.rows.length?1:backward?-1:1;
  source=sequence.rows[dst.number-1-dir][0];
  const length=Math.min(.97,2.4/(s.speed/100)/s.seconds);
  turn=ease((q-.5)/length+.5)
 }
 if(needsField(s)){
  const fan=kind==='fan',archive=kind==='archive'||fan,tunnel=kind==='tunnel';
  const desk={sequence,paired:true,level:+archive,glass:0,fan:+fan,ring:0,spread:.59,crease:.08,pitch:.23,fanAt:dst.number,ringAt:dst.number,marks:new Map(),hover:0,selected:target};
  const custom=Object.hasOwn(layouts,kind);
  frame={t,clock:t+(q-elapsed)*s.seconds,expanded:1,weights:[+archive,+tunnel,+(!tunnel&&!archive&&!custom),...Object.keys(layouts).map(x=>+(x===kind))],travel:q*7.8,zoom:pose.zoom,
   panX:0,panY:0,rx:pose.tilt,ry:pose.yaw,desk,pointed:0,page:target,anchor:0};
 }
 const rig=sampleCamera(s.keys,lensTime);
 return {index,s,lightGain,volume,rig,pose,view,closed:closed(kind),binding:kind==='open'||kind==='close'?{shut,seam:0}:null,frame,opacity:Math.min(fade,end),target,source,turn}
}
export function movie(scenes,sequence){
 const times=timelineOf(scenes);
 return {times,duration:times.at(-1),evaluate:t=>shotFrame(sequence,scenes,times,t)}
}
