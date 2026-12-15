import test from 'node:test';
import assert from 'node:assert/strict';
import {basis, keyframe, cameraKeys, dot, moveCamera, rigZoom, sampleCamera, sub} from '../lib/camera.mjs';
import {design,shot} from '../lib/design.mjs';
import {movie} from './movie.mjs';

const near=(x,y,e=.0001)=>assert.ok(Math.abs(x-y)<e,x+' != '+y);
const radius=k=>Math.hypot(...sub(k.p,k.t));
const start=keyframe({at:0,p:[0,0,8],curve:'linear',aspect:1.75});
const end=keyframe({at:1,p:[8,0,0],f:85,r:90,aspect:1.75});
const sequence={rows:[[1],[2,3]],pages:{1:{first:1,number:1},2:{first:2,number:2},3:{first:2,number:2}}};

test('Untrusted draft poses are bounded, ordered and deduplicated',()=>{
 const keys=cameraKeys([null,end,{},start,{at:0,p:[Infinity,0,0],t:[0,0,0],aspect:9,curve:'__proto__',f:800}]);
 assert.deepEqual(keys.map(k=>k.at),[0,1]);
 assert.equal(keys[0].curve,'smooth');
 assert.equal(keys[0].f,450);
 assert.equal(keys[0].aspect,6);
 assert.ok(radius(keys[0])>=.09);
 assert.deepEqual(cameraKeys(keys),keys);
});
test('Linear, hold and orbit preserve their authored endpoints and target',()=>{
 const m=sampleCamera([start,end],.5);
 assert.deepEqual(m.p,[4,0,4]);near(m.r,45);near(m.f,65);
 for(const q of [0,.3,.5,.75,.99]){
  const keys=[{...start,curve:'arc'},end];
  near(radius(sampleCamera(keys,q)),8);
  assert.deepEqual(sampleCamera([{...start,curve:'hold'},end],q).p,start.p);
 }
 const opposite={...end,p:[0,0,-8]};
 near(radius(sampleCamera([{...start,curve:'arc'},opposite],.5)),8);
 assert.deepEqual(sampleCamera([start,end],1),end);
});
test('Dolly, orbit, target, roll, lens and pan are independent moves',()=>{
 const k=moveCamera(start,'orbit',.25,.13);
 near(radius(k),8);assert.deepEqual(k.t,start.t);assert.notDeepEqual(k.p,start.p);
 const pan=moveCamera(k,'pan',.2,.3);near(radius(pan),8);
 assert.deepEqual(moveCamera(k,'aim',.2,.3).p,k.p);
 assert.ok(radius(moveCamera(k,'travel',.1,-.1))<8);
 assert.ok(moveCamera(k,'lens',.1,.1).f<k.f);
 const {direction,right,up}=basis(moveCamera(k,'roll',.3,.3));
 near(dot(direction,up),0);near(dot(direction,right),0);near(dot(up,right),0);near(dot(up,up),1);
});
test('Narrow viewports contain the authored width and wide ones retain the height',()=>{
 const base=rigZoom(start,32,1.75);
 near(rigZoom(start,32,.5)/.5,base/1.75);
 near(rigZoom(start,32,2.1),base);
});
test('Published film, scrubbing in reverse and retimed scenes use the same poses',()=>{
 for(const seconds of [1,9,45]){
  const scenes=design({scenes:[{page:1,seconds:4},{page:2,kind:'turn',seconds,keys:[end,start]}]}).scenes;
  const film=movie(scenes,sequence);
  assert.equal(film.evaluate(2).rig,null);
  for(const t of [.5,.8,.2,.4,0,1]) {
   const frame=film.evaluate(4+t*seconds);
   near(frame.rig.p[0],8*t);near(frame.rig.p[2],8*(1-t));assert.equal(frame.target,2);
  }
  assert.deepEqual(shot(scenes[1]).keys,[start,end]);
 }
});
test('Full-sized timeline fits the save limit, without truncating keys on reload',()=>{
 const keys=Array.from({length:20},(_,i)=>({...start,at:i/19,p:[-21.12345,-22.12345,-24.12345],t:[-66.12345,-67.12345,-65.12345],f:179.12345,r:-1078.12345,aspect:1.12345}));
 const d=design({scenes:Array(32).fill({keys}),leaves:Array(48).fill({page:1})});
 assert.equal(d.scenes[31].keys.length,20);
 assert.ok(JSON.stringify(d).length+8192<196608);
 assert.deepEqual(design(JSON.parse(JSON.stringify(d))),d);
});
