import assert from 'node:assert/strict';
import test from 'node:test';
import {design,shot} from '../lib/design.mjs';
import {bindings,usesThread} from '../lib/materials.mjs';
import {sample,channel,cubic,layouts} from '../lib/motion.mjs';
import {preferences,opening} from './publication.mjs';
import {movie} from './movie.mjs';
import {timeline,formations} from './performance.mjs';
import {spreadSequence} from './direction.mjs';
import {hashFor,parseHash} from './routes.mjs';
test('Legacy and custom thread settings are gated by actual sewn construction',()=>{
 for(const bindingType of [null,undefined,'','other'])assert.equal(usesThread(preferences({bindingType,thread:'#cd240b'})),false);
 for(const bindingType of Object.keys(bindings)){
  const s=preferences({bindingType,thread:'#7649af'});
  const sewn=['open','singer','knot','flap','japanese','coptic'].includes(bindingType);
  assert.equal(usesThread(s),sewn);
  s.design.threadVisible=false;
  const next=preferences(JSON.parse(JSON.stringify(s)));
  assert.equal(usesThread(next),false);
  next.design.threadVisible=true;
  assert.equal(usesThread(next),sewn);
  assert.equal(next.thread,'#7649af');
 }
});
test('Custom formations survive deep links and interrupted morphs',()=>{
 const flow=timeline(false);
 for(const key of [...Object.keys(layouts),...formations]){
  const open=opening(preferences({view:key,start:3},9));
  assert.equal(parseHash(hashFor(open,9),9).angle,key);
  flow.show(key);
  for(const ms of [57,270,440,204]){
   const f=flow.tick(ms);
   assert.ok(Math.abs(f.weights.reduce((a,b)=>a+b,0)-1)<1e-8);
   assert.ok(f.weights.every(q=>q>=0&&q<=1))
  }
 }
});
test('Graph editing affects the selected track without retiming other tracks',()=>{
 const base=shot({kind:'turn',page:4,seconds:4,move:'arc'});
 const s=shot({...base,tracks:{camera:{curve:[.7,0,1,.6]},sound:{points:[{at:.5,v:0}]},light:{points:[{at:.5,v:1.75}]}}});
 const seq=spreadSequence([[1],[2,3],[4,5]]);
 const frame=v=>movie([v],seq).evaluate(2);
 assert.equal(frame(s).volume,0);
 assert.equal(frame(s).lightGain,1.75);
 assert.equal(frame(base).turn,frame(s).turn);
 assert.notEqual(frame(s).pose.yaw,frame(base).pose.yaw);
 const ch=channel({points:[{at:1,v:22},{at:1,v:.4},{at:-1,v:-1},{at:NaN,v:1}]});
 assert.equal(sample(ch,1),.4);assert.equal(sample(ch,0),0);
 for(const i of [0,.45,1])assert.equal(cubic(i,[0,0,1,1]),i)
});
test('Designer options remain bounded, serialisable and safe to restore',()=>{
 const d=design({skin:'metal',fanCount:27,placed:[{page:4,x:-45},{page:7},{page:1,angle:700}],key:{z:-5},scenes:[{lock:true,blur:230,fy:NaN}],leaves:[{fold:'pocket',flex:80,crease:34}]},6);
 assert.equal(d.placed.length,2);assert.equal(d.placed[0].x,-10);assert.equal(d.fanCount,4);
 assert.equal(d.key.z,.5);assert.equal(d.scenes[0].blur,100);
 assert.deepEqual(design(JSON.parse(JSON.stringify(d)),6),d)
});
