import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {timeline,ease,releaseLens,shortArc,spreadFrame} from '../src/performance.mjs';
import {score,backOf,lightTable,bindingCamera,spreadSequence} from '../src/direction.mjs';
import {makeBook,makeBinding} from '../src/book.js';
import {planRows} from '../src/routes.mjs';
import {scatter} from '../src/scatter.js';
import {looseHeight,looseThickness} from '../src/stock.mjs';

const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
const light={key:0xffffff,edge:0xffeaaa,loc:[-3,2,3]};
function setup(){
 const rows=planRows(125),reverse=Array.from({length:126},(_,p)=>backOf(p,125,false));
 const field=scatter(rows,rows.flat().map(n=>({n})),{reverse});
 const render=(frame,aspect=16/9)=>{
  const proof=field.update({page:98,flex:.72,hinge:0,...frame},aspect,.96,light,1);
  field.group.updateMatrixWorld(true);
  return proof
 };
 return {field,render,sheets:field.group.children.slice(0,125)}
}

test('the text block fits inside the original boards at every opening angle and folio extreme',()=>{
 const b=makeBook(model,true),caseMesh=makeBinding(model).group;
 const bounds=o=>new T.Box3().setFromObject(o,true);
 const title=bounds(caseMesh.getObjectByName('Печать'));
 for(const f of [0,.5,1])for(const open of [0,.57,1]){
  b.update({open,fraction:f,foldL:.98,upperL:true,foldR:.82,curve:1});
  const l=b.group.getObjectByName('Левая страница'),r=b.group.getObjectByName('Правая страница');
  const before=l.geometry.attributes.position.array.slice();
  b.shut(1);b.group.updateMatrixWorld(true);
  const a=bounds(l),c=bounds(r),cover=bounds(b.group.getObjectByName('Печать'));
  assert.ok(title.min.distanceTo(cover.min)<.00001&&title.max.distanceTo(cover.max)<.00001);
  assert.ok(a.max.z<.145&&a.min.z>c.max.z&&c.min.z>.031);
  assert.ok(a.max.x<1.01&&c.max.x<1.01);
  b.shut(.6);b.shut(.9);b.shut(0);
  assert.deepEqual(l.geometry.attributes.position.array,before)
 }
});

test('a long sequence of picks preserves the physical and raycast order of an overlapping stack',()=>{
 const {field,render,sheets}=setup(),desk=lightTable(true);
 desk.enter('table',1);desk.step(0);
 const frame={expanded:1,clock:0,weights:[1,0,0],rx:0,ry:0,desk};
 render(frame);
 const x=sheets[50].position.x,y=sheets[50].position.y,scale=sheets[0].scale.x;
 const ray=new T.Raycaster(new T.Vector3(x,y,36),new T.Vector3(0,0,-1));
 for(let k=0;k<200;k++){
  const n=1+(k*17)%125,a=desk.leaf(n);
  if(!a.order||k===0){
   a.dx=(x-sheets[n-1].position.x)/scale;a.dy=(y-sheets[n-1].position.y)/scale
  }
  desk.select(n);desk.select(n);desk.step(0);
  if(k%11===0||k===199){
   render(frame);
   const stacked=sheets.filter(s=>desk.marks.get(s.userData.page)?.order)
    .sort((a,b)=>a.renderOrder-b.renderOrder);
   for(let j=1;j<stacked.length;j++)assert.ok(stacked[j].position.z>stacked[j-1].position.z);
   assert.equal(field.pick(ray).page,n);
   assert.ok(desk.leaf(n).order<=125)
  }
 }
 field.dispose()
});

test('rapid arrows with an enlarged sheet keep a single print in focus',()=>{
 const d=lightTable();d.enter('glass',25);d.close=25;
 for(let i=0;i<180;i++){
  if(i>=40&&i<90&&i%3===0)d.select(i);
  d.step(16);
  assert.ok([...d.marks.values()].filter(a=>a.focus>.012).length<=1)
 }
 assert.equal(d.close,87);assert.equal(d.leaf(87).focus,1)
});

test('switching formations mid-flip keeps turning through the same half revolution',()=>{
 const {render,sheets,field}=setup();
 for(const [hz,aspect] of [[24,4/3],[30,390/844],[60,16/9]]){
  const d=lightTable(),s=timeline(),sheet=sheets[98],prev=new T.Quaternion();
  s.show('archive');d.enter('glass',99);
  const dt=1000/hz;
  for(let i=0;i<5*hz;i++){
   if(i===hz||i===3*hz)d.flip();
   if(i===Math.ceil(3.19*hz)){d.leave();s.show('wave')}
   d.step(dt);
   const f=s.tick(dt);
   render({...f,rx:0,ry:0,hinge:.47,desk:d},aspect);
   if(i&&sheet.visible)assert.ok(prev.angleTo(sheet.quaternion)<Math.PI/4,'flip at '+i+' / '+hz);
   prev.copy(sheet.quaternion)
  }
 }
 field.dispose()
});

test('the helix and ribbon morph repeat exactly when scrubbed in either direction',()=>{
 const {field,render,sheets}=setup();
 function sample(t){
  render(score(t,99));
  return sheets.map(s=>s.matrixWorld.elements.slice())
 }
 for(const time of [21.9,22.3,27.5,28.2]){
  sample(19);
  const before=sample(time);
  sample(25.92);
  assert.deepEqual(sample(time),before)
 }
 field.dispose()
});

test('the selected print lands without a floating shadow or a neighbour crossing its centre',()=>{
 const {field,render,sheets}=setup();
 const ray=new T.Raycaster(),focus=new T.Vector3(),eye=new T.Vector3(0,0,36);
 for(const aspect of [390/844,1,16/9])for(const n of [1,48,99,125]){
  for(let i=0;i<54;i++){
   const f=score(34+i/25,n);
   render({...f,page:n-n%2},aspect);
   const picked=sheets[n-1];
   assert.ok(picked.visible);
   if(f.expanded<.94)assert.ok(field.group.children.slice(125,250).every(s=>!s.visible));
   focus.setFromMatrixPosition(picked.matrixWorld).sub(eye);
   ray.far=focus.length()-.01;ray.set(eye,focus.normalize());
   assert.equal(ray.intersectObjects(sheets,false).filter(h=>h.object.visible&&h.object!==picked).length,0)
  }
 }
 field.dispose()
});

test('the portrait release never changes the direction of rotation in a single frame',()=>{
 const {field,render,sheets}=setup();
 const last=sheets.map(()=>new T.Quaternion());
 for(let i=0;i<110;i++){
  const t=15+i/30;
  render({...score(t,11),page:10,hinge:.47/6},390/844);
  for(const [j,obj] of sheets.entries()){
   if(i&&obj.visible)assert.ok(last[j].angleTo(obj.quaternion)<Math.PI/6,'folio '+(j+1)+' at '+t);
   last[j].copy(obj.quaternion)
  }
 }
 field.dispose()
});

test('front and verso align with the physical sheet before contact, including reversed scrubbing',()=>{
 const b=makeBook(model,true),{render,field}=setup();
 for(const [index,back,page,side] of [[99,false,98,1],[98,false,98,-1],[116,true,114,1],[115,true,116,-1]]){
  b.update({fraction:page/125,open:1,curve:.92,foldL:.91,foldR:.63,upperL:true});
  const face=b.group.getObjectByName(side===1?'Правая страница':'Левая страница');
  const {position,uv}=face.geometry.attributes;
  const original=position.array.slice();
  const d=lightTable(true);d.enter('glass',index);
  if(back)d.flip();
  d.step(1);
  const place=p=>{
   const scale=1-ease((p-.115)/.45);
   b.group.scale.setScalar(scale);b.group.position.z=-5*(1-scale);
   const proof=render({weights:[1,0,0],expanded:p,desk:d,anchor:index,clock:30,
     rx:.18,ry:-.37,hinge:.47,page},390/844);
   b.land(proof);b.group.updateMatrixWorld(true);
   return proof
  };
  const proof=place(.395);
  assert.equal(proof.side,side);assert.equal(proof.reversed,back);
  const sign=back?-1:1;
  for(let i=0;i<position.count;i+=113){
   const x=(uv.getX(i)*2-1)*sign,y=(uv.getY(i)-.5)*looseHeight;
   const k=proof.curl+proof.twist*y;
   const point=new T.Vector3(Math.sin(k*x)/k,y,(1-Math.cos(k*x))/k+sign*looseThickness/2).applyMatrix4(proof.matrix);
   const actual=new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(face.matrixWorld);
   assert.ok(point.distanceTo(actual)<1e-5)
  }
  place(.186);const partial=position.array.slice();
  place(.29);place(.186);
  assert.deepEqual(position.array,partial);
  place(.06);
  assert.deepEqual(position.array,original);
  place(.25);b.shut(.6);b.shut(0);
  assert.deepEqual(position.array,original)
 }
 field.dispose()
});

test('both halves land together and release their own saved geometry',()=>{
 const b=makeBook(model,true),{render,field}=setup(),d=lightTable(true);
 b.update({fraction:104/125,open:.8,curve:.55,foldL:.82,foldR:.45});
 const faces=['Левая страница','Правая страница'].map(name=>b.group.getObjectByName(name).geometry.attributes.position.array);
 const original=faces.map(a=>a.slice());
 d.enter('fan',105,125,spreadSequence(planRows(125)));d.flip();d.step(1);
 const proof=render({expanded:.38,weights:[1,0,0],page:104,rx:0,ry:0,clock:0,desk:d,anchor:d.selected});
 assert.deepEqual(proof.map(p=>[p.sheet.userData.page,p.side,p.reversed]),[[104,-1,false],[105,1,false]]);
 b.land(proof);
 for(let i=0;i<2;i++)assert.notDeepEqual(faces[i],original[i]);
 b.land(proof[1]);
 assert.deepEqual(faces[0],original[0]);assert.notDeepEqual(faces[1],original[1]);
 b.land(null);
 assert.deepEqual(faces,original);
 field.dispose()
});

test('the 40-second show carries intact spreads through archive, wave, tunnel, focus and landing',()=>{
 const {render,sheets,field}=setup(),rows=planRows(125),sequence=spreadSequence(rows);
 const point=(s,x,y)=>{
  const k=s.material.uniforms.curl.value;
  return new T.Vector3(Math.abs(k)<.0001?x:Math.sin(k*x)/k,y,
   Math.abs(k)<.0001?0:(1-Math.cos(k*x))/k).applyMatrix4(s.matrixWorld)
 };
 for(let i=0;i<=215;i++){
  const f=score(15+i/10,99,sequence);
  const landed=render({...f,hinge:.41,page:98},390/844);
  if(landed)assert.deepEqual(landed.map(proof=>proof.sheet.userData.page),[98,99]);
  for(const [l,r] of rows.slice(1)){
   const a=sheets[l-1],b=sheets[r-1];
   assert.equal(a.visible,b.visible);
   if(!a.visible)continue;
   const y=(i%2?1:-1)*looseHeight/2;
   assert.ok(point(a,1,y).distanceTo(point(b,-1,y))<.002*a.scale.x,'pair '+l+' at '+f.t)
  }
 }
 field.dispose()
});

test('a change of spread during contact restores the correct underprint and crease',()=>{
 const b=makeBook(model,true),{render,field}=setup();
 const blank=b.group.getObjectByName('Правый блок');
 const sheet=b.group.getObjectByName('Правая страница');
 const params={open:.55,curve:.18,fraction:.4};
 const prev=new T.Texture(),next=new T.Texture();
 b.update({...params,foldR:.78,rightUnder:prev});
 b.update({...params,rightUnder:next});
 const original=sheet.geometry.attributes.position.array.slice();
 b.land(render({...score(35.9,99),expanded:.225}));
 assert.equal(blank.visible,true);
 assert.equal(blank.material.map,next);
 b.update(params);
 assert.equal(blank.visible,false);
 assert.deepEqual(sheet.geometry.attributes.position.array,original);
 field.dispose()
});

test('switching from wave to ring never reverses the interpolation arc',()=>{
 const {render,sheets,field}=setup(),desk=lightTable(),dt=1000/48;
 desk.enter('ring',68,125,spreadSequence(planRows(125)));
 const previous=sheets.map(()=>new T.Quaternion());
 for(let i=0;i<36;i++){
  desk.step(dt);
  const archive=ease((i+1)*dt/1450);
  render({expanded:1,clock:25.65+i*dt/1000,desk,weights:[archive,0,1-archive]},1.6);
  sheets.forEach(({quaternion},k)=>{
   if(i)assert.ok(quaternion.angleTo(previous[k])<.27,'turn at folio '+(k+1));
   previous[k].copy(quaternion)
  })
 }
 field.dispose()
});

test('pausing during release or a change of formation freezes the geometry until the next command',()=>{
 const s=timeline();
 s.show('wave');s.tick(710);s.pause();
 const opening=s.tick(0);assert.equal(s.running,false);
 assert.deepEqual(s.tick(500),opening);
 s.pause();s.tick(2100);s.show('tunnel');s.tick(640);s.pause();
 const mid=s.tick(0);
 assert.deepEqual(s.tick(1030),mid);
 s.gather();assert.equal(s.tick(1900).expanded,0)
});

test('the manual seam shot clears the cover in either direction without jumping scale',()=>{
 const spread={shut:0,seam:0,yaw:-.32,tilt:.62,zoom:1.08,panX:0,panY:0};
 const close={shut:1,seam:1,yaw:-1.016,tilt:1.286,zoom:1.76,panX:0,panY:0};
 for(const [a,b] of [[spread,close],[close,spread]]){
  let prev=a;
  assert.deepEqual(bindingCamera(a,b,0),a);
  for(let i=1;i<=180;i++){
   const x=bindingCamera(a,b,i/180);
   assert.ok(Object.values(x).every(Number.isFinite));
   assert.ok(x.seam<.00001||x.shut===1);
   assert.ok(Math.abs(x.zoom-prev.zoom)<.024);
   assert.ok(Math.abs(x.shut-prev.shut)<.02);
   prev=x
  }
  assert.deepEqual(prev,b)
 }
});

test('a zoomed and panned reader frames the release before the ribbon fans out',()=>{
 for(const zoom of [.55,1,1.08,2,6,12]){
  let prev=releaseLens(zoom,0);
  assert.ok(Math.abs(prev.zoom-zoom)<1e-8);
  assert.equal(prev.pan,1);
  for(let i=1;i<=100;i++){
   const pos=releaseLens(zoom,i/100);
   assert.ok(pos.zoom<=prev.zoom&&pos.zoom>=.55);
   assert.ok(pos.pan<=prev.pan&&pos.pan>=0);
   if(i>=26){assert.ok(pos.zoom<=1.08);assert.equal(pos.pan,0)}
   prev=pos
  }
 }
});

test('a seam close-up after a long free orbit never rewinds the completed rotations',()=>{
 const spread={shut:0,seam:0,yaw:-.32,tilt:.62,zoom:1.08,panX:0,panY:0};
 const seam={shut:1,seam:1,yaw:-1.016,tilt:1.286,zoom:1.76,panX:0,panY:0};
 for(const turns of [-12,-2,2,8,17]){
  let prev={...seam,yaw:seam.yaw+Math.PI*2*turns,tilt:seam.tilt-Math.PI*4*turns};
  const start=prev;
  for(let i=1;i<=120;i++){
   const next=bindingCamera(start,spread,i/120);
   for(const axis of ['yaw','tilt'])assert.ok(Math.abs(shortArc(next[axis]-prev[axis]))<.04);
   prev=next
  }
 }
});

test('linen corners stay in the shot across square-window resizing',()=>{
 const b=makeBook(model,true),v=new T.Vector3(),target=new T.Vector3();
 const yaw=-.32,tilt=.62;
 const cam=new T.PerspectiveCamera(25,1,.24,120);
 cam.zoom=1.08;cam.up.set(-Math.sin(yaw)*Math.cos(tilt),Math.cos(yaw)*Math.cos(tilt),Math.sin(tilt));
 const corners=b.group.children.filter(o=>['Полотно','Форзац','Картон','Печать'].includes(o.name));
 for(const side of [-1,1])assert.ok(corners.some(o=>o.userData.board===side));
 for(const open of [0,.5,1]){
  b.update({open,fraction:.9,curve:.95});b.group.updateMatrixWorld(true);
  for(const ratio of [.46,.99,1,1.01,1.17,1.25,1.31,1.4,1.78,2.4]){
   cam.aspect=ratio;
   const distance=spreadFrame(ratio,.93)/(2*Math.tan(25*Math.PI/360));
   target.set(0,-.061,.12+.47*open);
   cam.position.set(Math.sin(yaw)*Math.sin(tilt),-Math.cos(yaw)*Math.sin(tilt),Math.cos(tilt)).multiplyScalar(distance).add(target);
   cam.lookAt(target);cam.updateMatrixWorld();cam.updateProjectionMatrix();
   for(const cover of corners){
    const p=cover.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
     v.fromBufferAttribute(p,i).applyMatrix4(cover.matrixWorld).project(cam);
     assert.ok(Math.max(Math.abs(v.x),Math.abs(v.y))<.96,'corner at aspect '+ratio+' opening '+open)
    }
   }
  }
 }
});
