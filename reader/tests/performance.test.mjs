import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {timeline,formations,duration,closeTime,gridLayout} from '../src/performance.mjs';
import {hashFor,parseHash,planRows} from '../src/routes.mjs';
import {pdfLayout} from '../src/pdf-layout.mjs';
import {scatter} from '../src/scatter.js';
import {proofSet} from '../src/proofs.js';
import {makeBook} from '../src/book.js';
import * as T from 'three';

test('route addresses the same spread and lighting in every formation',()=>{
 for(const page of [1,88,114,125])for(const angle of formations){
  const url=hashFor({mode:'orbit',page,look:3,angle});
  const v=parseHash(url);
  assert.deepEqual([v.mode,v.page,v.look,v.angle],['orbit',page,3,angle])
 }
 assert.equal(parseHash('#flight/114?view=bogus').angle,'spread')
});
test('reversing a release never jumps, moving and pausing do not interfere with gathering',()=>{
 const s=timeline();
 s.show('wave');
 assert.equal(s.tick(duration/2).expanded,.5);
 s.gather();
 assert.equal(s.tick(0).expanded,.5);
 assert.ok(s.tick(70).expanded<.5);
 s.show('wave');s.tick(duration);s.pause();
 const at=s.tick(0);assert.equal(s.tick(450).clock,at.clock);
 s.show('archive');s.tick(330);
 const mid=s.tick(0);
 s.show('tunnel');
 assert.deepEqual(s.tick(0).weights,mid.weights);
 assert.deepEqual(s.tick(1500).weights,[0,1,0]);
 s.gather(true);assert.equal(s.tick(900).shut,0);
 assert.equal(s.tick(900).expanded,0);
 const closed=s.tick(closeTime*.6);
 assert.equal(closed.shut,1);assert.equal(closed.dark,0);
 assert.equal(s.tick(closeTime).dark,1);
 assert.equal(s.running,false);
 s.gather();const book=s.tick(2000);
 assert.deepEqual([book.shut,book.dark,s.active,s.finale],[0,0,false,false]);
 s.show('wave');s.reset();assert.equal(s.running,false)
});
test('reduced motion gives still views and immediate return',()=>{
 const s=timeline(true);s.show('archive');
 assert.equal(s.tick(0).expanded,1);assert.equal(s.running,false);
 s.show('wave');assert.deepEqual(s.tick(0).weights,[0,0,1]);
 s.gather(true);assert.equal(s.tick(0).dark,1);
 s.gather();assert.equal(s.tick(0).dark,0)
});
test('all pages stay in printed order, the archive does not wrap across a spread',()=>{
 const rows=planRows(125);
 for(const aspect of [.4,.8,1,1.77,2.4]){
  const layout=gridLayout(rows,aspect,.7);
  assert.deepEqual(layout.map(item=>item.p),rows.flat());
  for(const [a,b] of rows.slice(1)){
   assert.equal(layout[a-1].row,layout[b-1].row);
   assert.ok(layout[a-1].x<layout[b-1].x)
  }
 }
});
test('every formation draws 125 different prints with finite geometry and removes its resources',()=>{
 const input=Array.from({length:125},(_,p)=>({p:p+1}));
 const scene=new T.Scene(),field=scatter(planRows(125),input);
 scene.add(field.group);
 const sheets=field.group.children.slice(0,125);
 const seam=field.group.children.at(-1);
 const light={key:0xffffff,edge:0xfff0e2,loc:[-3,2,3]};
 let disposed=0;
 for(const sheet of sheets){
  const t=sheet.material.uniforms.ink.value;
  t.addEventListener('dispose',()=>disposed++);
  assert.equal(t.image.p,sheet.userData.page)
 }
 const show=timeline();
 for(const aspect of [390/844,1280/720])for(const key of formations){
  show.show(key);
  for(const ms of [95,600,1700,4200]){
   const f=show.tick(ms);
   field.update({...f,rx:0,ry:0,flex:.72,page:114},aspect,.72,light,1);
   field.group.updateMatrixWorld();
   assert.ok(seam.geometry.attributes.position.array.every(Number.isFinite));
   assert.ok(sheets.every(s=>s.matrixWorld.elements.every(Number.isFinite)))
  }
  assert.ok(sheets.every(s=>s.visible))
 }
 field.dispose();assert.equal(disposed,125);assert.equal(scene.children.length,0)
});
test('the finale restores all mesh transforms, materials, original cover and folded sheet',()=>{
 const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
 const b=makeBook(model,true),cover=new T.Texture(),l=new T.Texture(),r=new T.Texture();
 b.update({cover,left:l,right:r,fraction:.9,open:.43,foldL:.85,upperL:true,curve:.6});
 function sample(){
  b.group.updateMatrixWorld(true);
  return b.group.children.map(o=>[o.matrixWorld.elements.slice(),o.material.map?.uuid,o.visible])
 }
 const before=sample(),paper=b.group.getObjectByName('Левая страница').geometry.attributes.position;
 const folded=paper.array.slice();
 b.shut(.6);assert.notDeepEqual(sample(),before);
 b.shut(1);b.shut(.2);b.shut(0);
 assert.deepEqual(sample(),before);assert.deepEqual(paper.array,folded);
 assert.equal(b.group.getObjectByName('Печать').material.map,cover);
 assert.ok(b.group.getObjectByName('Нить'))
});
test('a spread assembled from individual PDF pages renders both prints once',async()=>{
 const seen=[],counts=[];
 const source={render:async ix=>{seen.push(ix);return {canvas:{ix}}}};
 const {rows,images}=await proofSet({source,total:6,split:false,current:()=>true,
  progress:(n,size)=>counts.push([n,size]),fit:c=>c.ix});
 assert.deepEqual(rows,[[1],[2,3],[4,5],[6]]);
 assert.deepEqual(seen,[0,1,2,3,4,5]);
 assert.deepEqual(images,[0,1,2,3,4,5]);
 assert.deepEqual(counts,[[1,4],[2,4],[3,4],[4,4]])
});
test('local PDF previews respect single insertions and discard an interrupted source',async()=>{
 const split=pdfLayout([false,true,false,true]),seen=[];
 const source={render:async ix=>{seen.push(ix);return {canvas:{ix}}}};
 const options={source,split,total:split.total,current:()=>true,progress:()=>{},
  fit:(c,pair,right)=>[c.ix,pair,right]};
 const {rows,images}=await proofSet(options);
 assert.deepEqual(rows,[[1],[2,3],[4],[5,6]]);
 assert.deepEqual(seen,[0,1,2,3]);
 assert.deepEqual(images.map(t=>t[0]),[0,1,1,2,3,3]);
 assert.deepEqual(images.map(t=>t[2]),[false,false,true,false,false,true]);
 let live=true;
 assert.equal(await proofSet({...options,current:()=>live,progress:()=>live=false}),undefined)
});
