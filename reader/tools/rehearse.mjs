// Run one deterministic geometry rehearsal. Use --live to sample in real time.
// The CLI never needs WebGL, the camera, page assets or a network connection.
import * as T from 'three';
import {setTimeout as delay} from 'node:timers/promises';
import {performance} from 'node:perf_hooks';
import {score,backOf,lightTable,spreadSequence} from '../src/direction.mjs';
import {planRows} from '../src/routes.mjs';
import {scatter} from '../src/scatter.js';
import {ease,spreadFrame} from '../src/performance.mjs';

const seed=Math.abs(parseInt(process.argv[2])||0);
const live=process.argv.includes('--live');
const aspect=[16/9,390/844,1,16/10,21/9,820/1180,844/390,4/3][seed%8];
const selected=1+(98+seed*37)%125, page=selected-selected%2;
const rows=planRows(125),reverse=Array.from({length:126},(_,n)=>backOf(n,125,false));
const sequence=spreadSequence(rows);
const field=scatter(rows,rows.flat().map(n=>({n})),{reverse});
const sheets=field.group.children.slice(0,125);
const lighting={key:0xffffff,edge:0xffeaaa,loc:[-3,2,3]};
const stats={seed,aspect,selected,frames:0,occluded:0,tunnel:0,nonfinite:0,stale:0,peak:0,
 maxAngle:0,at:0,folio:0,cornerHits:0,focusOverlap:0};
const rotation=sheets.map(()=>new T.Quaternion());
const corners=[[-.78,1.14],[.78,1.14],[-.78,-1.14],[.78,-1.14]];
const origin=new T.Vector3(),axis=new T.Vector3(),point=new T.Vector3();
const ray=new T.Raycaster();
const flex=seed%11/10,hinge=.47*(seed%7)/6;
const desk=lightTable(),dt=1000/[24,30,60,48][seed%4];
desk.enter(seed%2?'table':'glass',selected,125,sequence);
const start=performance.now();
for(let i=0;i*dt<40000;i++){
 if(live){
  const gap=start+i*dt-performance.now();
  if(gap>0)await delay(gap)
 }
 const t=i*dt/1000;
 let frame;
 if(t<15){
  const step=Math.floor(t*30);
  if(i%11===0){
   const n=sequence.pages[(seed*71+step*17)%125+1].first;
   desk.select(n);desk.hover=sequence.pages[step%125+1].first;
   if(i%33===0)desk.flip();
   desk.close=i%44===0?n:0;
   const a=desk.leaf(n);
   a.dx=2*Math.sin(n);a.dy=2.8*Math.cos(n)
  }
  desk.step(dt);
  if([...desk.marks.values()].filter(a=>a.focus>.012).length>1)stats.focusOverlap++;
  frame={weights:[1,0,0],expanded:1,clock:t,desk,rx:0,ry:0}
 }else frame=score(t,selected,sequence);
 const before=performance.now();
 field.update({...frame,flex,hinge,page},aspect,.96,lighting,1);
 field.group.updateMatrixWorld(true);
 stats.peak=Math.max(stats.peak,Math.round(performance.now()-before));
 for(const sheet of sheets){
  const prev=rotation[sheet.userData.page-1];
  if(t>15.1&&sheet.visible){
   const degrees=Math.round(prev.angleTo(sheet.quaternion)*180/Math.PI);
   if(degrees>stats.maxAngle){stats.maxAngle=degrees;stats.at=+t.toFixed(3);stats.folio=sheet.userData.page}
  }
  prev.copy(sheet.quaternion);
  if(!Number.isFinite(sheet.matrixWorld.elements[14]+sheet.material.uniforms.curl.value))stats.nonfinite++;
  if(sheet.material.uniforms.ink.value.image.n!==sheet.userData.page)stats.stale++
 }
 if(t>=23&&t<26.9){
  ray.set(origin.set(0,0,36),axis.set(0,0,-1));ray.far=40;
  if(ray.intersectObjects(sheets,false).length)stats.tunnel++
 }
 if(t>=34&&t<36.25&&frame.expanded>.21){
  const p=frame.expanded,move=ease(p);
  const a=-.32*(1-move)*(1-ease((p-.08)/.41)),b=.62*(1-move)*(1-ease((p-.065)/.31));
  const size=spreadFrame(aspect,.93);
  const r=size*(1-move)/(2*Math.tan(25*Math.PI/360))+36*move;
  origin.set(Math.sin(a)*Math.sin(b)*r,-Math.cos(a)*Math.sin(b)*r-.061*(1-move),Math.cos(b)*r+(.12+hinge)*(1-move));
  const focus=sheets[selected-1];
  point.setFromMatrixPosition(focus.matrixWorld);
  axis.subVectors(point,origin);ray.far=axis.length()-.015;ray.set(origin,axis.normalize());
  if(ray.intersectObjects(sheets,false).some(h=>h.object.visible&&h.object!==focus))stats.occluded++
  for(const [x,y] of corners){
   point.set(x,y,0).applyMatrix4(focus.matrixWorld);
   axis.subVectors(point,origin);ray.far=axis.length()-.015;ray.set(origin,axis.normalize());
   if(ray.intersectObjects(sheets,false).some(h=>h.object.visible&&h.object!==focus))stats.cornerHits++
  }
 }
 stats.frames++
}
field.dispose();
console.log(JSON.stringify(stats));
if(stats.stale||stats.nonfinite||stats.tunnel||stats.occluded||stats.focusOverlap||stats.cornerHits||stats.maxAngle>45)process.exitCode=1;
