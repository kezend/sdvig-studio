import assert from 'node:assert/strict';
import test from 'node:test';
import {bookProfile,design,papers,shots,shot,duration,timelineOf,usedMedia} from '../lib/design.mjs';
import {movie} from './movie.mjs';
import {spreadSequence} from './direction.mjs';
import {planRows} from './routes.mjs';
import {pdfLayout,physicalLeaf} from './pdf-layout.mjs';

test('legacy settings keep normal stock and default screening',()=>{
 const d=design();
 assert.equal(d.weight,140);
 assert.deepEqual(usedMedia(d),[]);
 assert.deepEqual(d.scenes,[]);
 const base={depth:1,pile:1,flexibility:1};
 assert.deepEqual(bookProfile(base),{...base,caliper:1});
 const light=bookProfile(base,60),heavy=bookProfile(base,350);
 assert.ok(light.depth<heavy.depth&&light.flexibility>heavy.flexibility);
 assert.ok(bookProfile(base,120,papers.cotton).pile>bookProfile(base,120,papers.coated).pile)
});

test('book assets and scene settings retain only supported fields',()=>{
 const id='12345678-402a-45e6-b410-000000000000';
 const result=design({weight:800,ribbon:52,finish:'constructor',media:{front:id,back:'a/b',other:id},
  leaves:[{page:40},{page:3,art:id,weight:4,shape:'window',width:-2}],
  scenes:[{page:99,kind:'toString',seconds:0,light:35,background:'url(a)',camera:{yaw:NaN,x:3.5}}]},6);
 assert.equal(result.ribbon,6);
 assert.equal(result.weight,350);
 assert.equal(result.finish,'plain');
 assert.equal(result.leaves.length,1);
 assert.equal(result.leaves[0].width,35);
 assert.equal(result.leaves[0].weight,60);
 assert.deepEqual(usedMedia(result),[id,id]);
 assert.deepEqual(result.scenes[0],shot({page:6,seconds:1,light:7,camera:{x:3}}));
 assert.deepEqual(design(JSON.parse(JSON.stringify(result)),6),result);
 const max=design({scenes:Array(90).fill({kind:'cover',seconds:102,camera:{}}),leaves:Array(90).fill({page:1,art:id})},100);
 assert.equal(max.scenes.length,32);assert.equal(max.leaves.length,48);
 assert.ok(JSON.stringify(max).length<50000);
 assert.equal(duration(max.scenes),32*45)
});

test('a scene uses complete spreads including mixed PDF sheets and a solo cover',()=>{
 for(const layout of [true,false,'mixed',pdfLayout([true,false,true,false,true])]){
  const n=layout.total||7,rows=planRows(n,false,layout),seq=spreadSequence(rows);
  const scenes=Object.keys(shots).map((kind,i)=>shot({page:i%n+1,kind,join:i%2?'glide':'fade',move:'arc',seconds:2},n));
  const run=movie(scenes,seq);
  assert.deepEqual(run.times,timelineOf(scenes));
  for(let i=0;i<scenes.length;i++)for(const elapsed of [0,.5,1,1.995]){
   const f=run.evaluate(i*2+elapsed);
   assert.equal(f.index,i);
   assert.ok(rows.some(row=>row[0]===f.target&&row.includes(scenes[i].page)));
   assert.ok(Object.values(f.pose).every(Number.isFinite));
   assert.ok(f.opacity>=0&&f.opacity<=1)
  }
  assert.equal(run.evaluate(run.duration).index,scenes.length-1)
 }
 assert.deepEqual(physicalLeaf('mixed',3,7),[3,4]);
 assert.deepEqual(physicalLeaf('mixed',4,7),[3,4])
});

test('scrubbing to a turn keeps direction, both pages and speed',()=>{
 const seq=spreadSequence([[1],[2,3],[4,5],[6,7]]);
 for(const [prev,src,dst] of [[6,6,4],[2,2,4],[2,2,1],[1,4,6]]){
  const pair=speed=>movie([shot({page:prev,seconds:1}),shot({page:dst,kind:'turn',seconds:6,speed})],seq);
  const run=pair(100);
  assert.equal(run.evaluate(1).source,src);
  assert.equal(run.evaluate(7).target,dst);
  assert.equal(run.evaluate(1).turn,0);
  assert.equal(run.evaluate(7).turn,1);
  assert.ok(Math.abs(run.evaluate(4).turn-.5)<.00001);
  assert.ok(pair(220).evaluate(4.4).turn>pair(40).evaluate(4.4).turn);
  const before=run.evaluate(3.75);
  run.evaluate(6.7);
  assert.deepEqual(run.evaluate(3.75),before)
 }
 const single=movie([shot({kind:'turn'})],spreadSequence([[1]]));
 assert.equal(single.evaluate(1).turn,null)
});
