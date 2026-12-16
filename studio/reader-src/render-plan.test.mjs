import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {batchSizes,videoSizes,gifSizes,pickTimes,ratioOf,frameCount} from '../lib/render-plan.mjs';
import {forces} from '../lib/motion.mjs';
import {fieldForces,freezeFlight,response,settling} from './forces.mjs';
import {pngArchive} from './sequence.mjs';
import {movie,stillAt} from './movie.mjs';
import {spreadSequence} from './direction.mjs';
import {planRows} from './routes.mjs';
import {shot} from '../lib/design.mjs';

test('batch output spans the three actual viewports at the same tier',()=>{
 for(const list of [videoSizes,gifSizes])for(const size of list){
  const out=batchSizes(size,list===gifSizes);
  assert.deepEqual(out.map(ratioOf),['16:9','9:16','1:1']);
  assert.ok(out.includes(size));
  assert.ok(out.every(s=>list.includes(s)))
 }
 assert.equal(frameCount(12.00000000001,24),288);
 assert.equal(frameCount(5.0001,25,true),251);
 assert.equal(frameCount(2.5,12,true),60)
});
test('sampling never crosses a cut, including the last preview position',()=>{
 const times=[0,1,2.4,3.15];
 for(const samples of [1,3,5,11])for(const at of [0,.5,1]){
  const out=pickTimes(times,1,at,samples);
  assert.equal(out.length,samples);
  assert.ok(out.every((t,i)=>t>=1&&t<2.4&&(!i||t>out[i-1])))
 }
 assert.throws(()=>pickTimes(times,5))
});
test('a segmented sequence keeps consecutive numbers and intact contents',async()=>{
 const ctx={TextEncoder,TextDecoder,Uint8Array,Uint16Array,Int32Array,Uint32Array};
 runInNewContext(readFileSync(new URL('../public/reader/viewer/zip.js',import.meta.url),'utf8'),ctx);
 const {fflate}=ctx;
 const zip=pngArchive(fflate,1500);
 for(let i=0;i<8;i++)zip.add(i,new Uint8Array(512).fill(i));
 const parts=zip.finish();assert.equal(parts.length,4);
 let i=0;
 for(const {blob,first,last} of parts){
  const records=fflate.unzipSync(new Uint8Array(await blob.arrayBuffer()));
  assert.equal(first,i+1);
  for(const [name,bytes] of Object.entries(records)){
   assert.equal(name,'Sdvig_'+String(i+1).padStart(6,'0')+'.png');
   assert.ok(bytes.length===512&&bytes.every(x=>x===i));i++
  }
  assert.equal(last,i)
 }
 assert.equal(i,8)
});
test('paper response is bounded, mass changes gusts and all stock comes to rest',()=>{
 const light=response(60,.95),heavy=response(350,1.21);
 assert.ok(light.flex>heavy.flex&&light.mass<heavy.mass);
 const opt=forces({wind:89,paper:true,settle:true,sag:200,drop:999,shadows:-9});
 assert.deepEqual([opt.sag,opt.shadows,opt.drop],[100,0,18]);
 assert.equal(forces().paper,false);
 const f=fieldForces(opt,1,.8,1.23),p={x:0,y:0,z:0};
 assert.ok(f(p,1,.5,1,light.mass).dx>f(p,1,.5,1,heavy.mass).dx);
 const rest=freezeFlight({expanded:1,clock:3},{...opt,manual:true,progress:100});
 assert.equal(rest.age,18);
 for(const mass of [light.mass,1,heavy.mass])for(const u of [0,.33,1]){
  const final=settling(18,18,mass,u);
  assert.equal(final.rest,1);assert.equal(final.slide,1);assert.ok(final.hop<1e-8);
  assert.deepEqual(settling(7,18,mass,u),settling(7,18,mass,u))
 }
})

test('a morph carries paper contact time across cuts and saved stills',()=>{
 const sequence=spreadSequence(planRows(18));
 const scenes=[shot({kind:'wave',page:2,seconds:5}),shot({kind:'petals',page:4,seconds:4,join:'morph'})];
 const timeline=movie(scenes,sequence);
 assert.equal(timeline.evaluate(5).frame.age,5);
 assert.equal(timeline.evaluate(7).frame.age,2);
 const at=.125;
 const expected=timeline.evaluate(5+at*4).frame.age;
 const frozen=shot(stillAt(scenes,1,at),18);
 assert.equal(frozen.still.age,5);
 const replay=movie([frozen],sequence);
 for(const t of [0,.5,1,3.9])assert.equal(replay.evaluate(t).frame.age,expected)
});
