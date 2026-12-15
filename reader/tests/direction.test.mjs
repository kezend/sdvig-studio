import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {backOf,lightTable,pinchPose,score,cues} from '../src/direction.mjs';
import {silhouette} from '../src/atmosphere.js';
import {hashFor,parseHash,planRows} from '../src/routes.mjs';
import {pdfLayout} from '../src/pdf-layout.mjs';
import {scatter} from '../src/scatter.js';
import {paperGesture} from '../src/gestures.mjs';
import {foley} from '../src/foley.mjs';

const rows=planRows(125),prints=rows.flat().map(n=>({n}));
const reverse=Array.from({length:126},(_,p)=>backOf(p,125,false));
const light={key:0xffffff,edge:0xffeaaa,loc:[-3,2,3]};
function field(){return scatter(rows,prints,{reverse})}

test('the 125 sides, missing backs and inserted sheets match the bound pages',()=>{
 for(let n=1;n<125;n++)assert.equal(reverse[n],n%2?n+1:n-1);
 assert.equal(reverse[125],0);
 assert.equal(backOf(1,10,true),0);assert.equal(backOf(2,10,true),3);
 const layout=pdfLayout([false,true,false,true]);
 assert.equal(backOf(0,6,layout),0);
 assert.deepEqual(layout.rows.flat().map(n=>backOf(n,6,layout)),[2,1,0,5,4,0]);
 assert.equal(backOf(1,1,false),0)
});
test('all new deep links preserve the page and light, stills retain seven indices',()=>{
 for(const page of [1,97,125])for(const look of [4,5,6,7])for(const angle of ['table','glass','show']){
  const parsed=parseHash(hashFor({mode:'orbit',page,look,angle}));
  assert.deepEqual([parsed.mode,parsed.page,parsed.look,parsed.angle],['orbit',page,look,angle])
 }
 assert.equal(parseHash('#frames/8').look,6)
});
test('overlapping, flipping, inspecting and clearing leave the print and registration intact',()=>{
 const d=lightTable(true),s=field();
 d.enter('table',98);d.step(16);
 const render=()=>{
  s.update({expanded:1,clock:0,weights:[1,0,0],page:98,rx:0,ry:0,desk:d,flex:.7},16/9,.72,light,1);
  s.group.updateMatrixWorld(true)
 };
 render();
 const a=s.group.children[97],b=s.group.children[98],prev=a.position.clone();
 assert.equal(a.material.uniforms.verso.value.image.n,97);
 const x=b.position.x,y=b.position.y;
 d.leaf(98).dx=(x-prev.x)/a.scale.x;d.lit=true;d.step(16);render();
 const ray=new T.Raycaster(new T.Vector3(x,y,36),new T.Vector3(0,0,-1));
 assert.equal(s.pick(ray).page,98);
 assert.equal(a.material.uniforms.glass.value,1);
 assert.deepEqual([b.position.x,b.position.y],[x,y]);
 d.flip();d.step(16);render();
 assert.ok(new T.Vector3(0,0,1).applyQuaternion(a.quaternion).z<-.99);
 assert.equal(a.material.uniforms.ink.value.image.n,98);
 d.close=98;d.step(16);render();
 assert.ok(a.position.z>11&&a.scale.x>b.scale.x*4);
 assert.equal(b.material.uniforms.defocus.value,1);
 d.clear();d.step(16);render();assert.ok(a.position.distanceTo(prev)<.00001);
 d.reset();assert.equal(d.marks.size,0);s.dispose()
});
test('the lifted print uses the high resolution cache but never owns or disposes it',()=>{
 const s=field(),hd=new T.Texture(),f=score(33,114);
 let disposed=false;hd.addEventListener('dispose',()=>disposed=true);
 s.update({...f,page:114,flex:.6,hd:n=>n===114?hd:null},1.6,.89,light,1);
 assert.equal(s.group.children[113].material.uniforms.ink.value,hd);
 s.dispose();assert.equal(disposed,false)
});
test('the 40 s sequence is deterministic in both directions, including all seven cues',()=>{
 assert.deepEqual(cues,[0,5,10,15,22,28,34,40]);
 for(let i=0;i<=40*60;i++){
  const f=score(i/60,99);
  assert.ok(Math.abs(f.weights.reduce((a,b)=>a+b)-1)<1e-8);
  assert.ok([...f.weights,f.macro,f.dark,f.shut,f.expanded,f.desk.glass,f.desk.level].every(x=>x>=0&&x<=1));
  assert.equal(f.shut*f.expanded,0)
 }
 assert.equal(score(0,99).dark,1);
 assert.equal(score(3,99).macro,1);
 assert.equal(score(11.1,99).shadow,1);
 assert.equal(score(16,99).shut,0);
 assert.equal(score(19,99).weights[2],1);
 assert.equal(score(32,99).desk.marks.get(99).focus,1);
 assert.equal(score(39.1,99).shut,1);assert.equal(score(40,99).dark,1);
 assert.deepEqual(score(19,99),score(19,99))
});
test('camera axis in the tunnel stays clear on desktop and phone',()=>{
 const s=field(),ray=new T.Raycaster(new T.Vector3(0,0,36),new T.Vector3(0,0,-1),0,40);
 for(const aspect of [16/9,390/844]){
  for(let n=0;n<40;n++){
   const f=score(23+n*.1,98);
   s.update({...f,page:98,flex:.73},aspect,.96,light,1);
   s.group.updateMatrixWorld(true);
   assert.equal(ray.intersectObjects(s.group.children.slice(0,125),false).length,0,'t = '+f.t)
  }
 }
 s.dispose()
});
test('a vertical riffle is distinct from a corner, turn and pan on rotated pages',()=>{
 for(const side of [-1,1]){
  const h={u:.93,v:.53,side,axis:{x:0,y:1}};
  assert.equal(paperGesture(h,130,4),'riffle');
  assert.equal(paperGesture({...h,u:.71},130,4),'pan');
  assert.equal(paperGesture({...h,v:.98},-100,-100*side),'fold');
  assert.equal(paperGesture(h,3,121),'flip')
 }
});
test('pinching a print is mirrored and normalised by palm size',()=>{
 const hand=silhouette(11,1.77);
 assert.equal(hand.length,21);
 const open=pinchPose(hand,1.77);
 hand[4]={...hand[8]};
 const closed=pinchPose(hand,1.77);
 assert.equal(closed.pinch,0);assert.ok(open.pinch>.57);
 assert.equal(closed.x,1-hand[8].x);assert.equal(open.size,closed.size);
 const close=hand.map(p=>({x:p.x*1.5,y:p.y*1.5}));
 assert.ok(pinchPose(close,1.77).size>1.36*closed.size)
});
test('sound is opt-in and disabled playback requires no browser audio device',()=>{
 const a=foley();assert.equal(a.active,false);
 for(const key of ['brush','lift','fold','land','sweep','shut','seam'])a.play(key)
});
