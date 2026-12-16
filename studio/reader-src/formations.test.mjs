import assert from 'node:assert/strict';
import test from 'node:test';
import {layouts} from '../lib/motion.mjs';
import {shots} from '../lib/design.mjs';
import {spreadSequence} from './direction.mjs';
import {movie} from './movie.mjs';
import {formations,timeline,duration} from './performance.mjs';
import {spatialMotion} from './spatial.mjs';
import {opening,preferences} from './publication.mjs';
import {hashFor,parseHash,planRows} from './routes.mjs';

import {compositions,route} from './compositions.mjs';
import {fieldForces,fall,delayFor,freezeFlight} from './forces.mjs';
import {forces,linePoints} from '../lib/motion.mjs';
const modes={...Object.fromEntries(Object.keys(compositions).map(key=>[key,layouts[key]])),accordion:'Гармошка',sphere:'Сфера',cascade:'Каскад',vortex:'Вихрь'};
const weightsFor=kind=>formations.map(name=>Number(name===kind));

test('Saved launch views, shared links and movie scenes select the same formation',()=>{
 const sequence=spreadSequence(planRows(9));
 for(const [kind,label] of Object.entries(modes)){
  assert.equal(layouts[kind],label);
  assert.equal(shots[kind],label);
  assert.ok(formations.includes(kind));
  const saved=preferences({view:kind,start:7,design:{scatter:82,scenes:[{kind,page:7}]}},9);
  const restored=preferences(JSON.parse(JSON.stringify(saved)),9);
  assert.equal(restored.design.scatter,82);
  const link=parseHash(hashFor(opening(restored),9),9);
  assert.equal(link.mode,'orbit');
  assert.equal(link.angle,kind);
  assert.equal(link.page,7);

  const scene=movie(restored.design.scenes,sequence);
  const {frame}=scene.evaluate(scene.duration/2);
  assert.equal(frame.page,6);
  assert.deepEqual(frame.weights,weightsFor(kind));
  const still=timeline(true);
  still.show(link.angle);
  assert.deepEqual(still.tick(0).weights,frame.weights);
  assert.equal(still.running,false);
 }
});

test('An interrupted transition resumes from the visible blend and returns to the book',()=>{
 const flow=timeline();
 flow.show('wave');
 flow.tick(duration);
 for(const kind of Object.keys(modes)){
  flow.show('archive');
  const blend=flow.tick(250);
  assert.ok(blend.weights.some(w=>w>0&&w<1));
  flow.show(kind);
  assert.deepEqual(flow.tick(0).weights,blend.weights);
  flow.pause();
  assert.deepEqual(flow.tick(duration),blend);
  flow.pause();
  assert.deepEqual(flow.tick(duration).weights,weightsFor(kind));
 }
 flow.gather();
 assert.equal(flow.tick(duration).expanded,0);
 assert.equal(flow.active,false);
});

test('The concertina keeps neighbouring edges together through a full opening',()=>{
 const motion=spatialMotion();
 const weights=weightsFor('accordion');
 for(const count of [2,3,7,63,300])for(const aspect of [.46,1.78])for(const gap of [0,.5,1]){
  for(const clock of [0,2,4,8,12]){
   const [pose]=motion({weights,expanded:1,clock},count,aspect,.8,{x:1,y:1},gap).active;
   let last;
   for(let n=0;n<count;n++)pose(n,(_,x,y,z,size,pitch,yaw,roll,fold)=>{
    const along=x*Math.cos(roll)+y*Math.sin(roll);
    const half=2*size*Math.cos(fold);
    const depth=z/Math.cos(pitch)+2*size*Math.sin(fold);
    if(last){
     assert.ok(Math.abs(last.edge-(along-half))<1e-8);
     assert.ok(Math.abs(last.depth-depth)<1e-8)
    }
    last={edge:along+half,depth}
   })
  }
 }
});

test('All spatial poses are finite on a single sheet, portrait and landscape, through 300 spreads',()=>{
 const motion=spatialMotion();
 for(const key of Object.keys(compositions))for(const count of [1,2,9,63,300])for(const aspect of [.46,1.8])for(const clock of [0,1.07,5,45]){
  const frame={weights:weightsFor(key),clock,expanded:1};
  const {active}=motion(frame,count,aspect,.8,{x:.82,y:1},.5);
  assert.equal(active.length,1);
  let samples=0;
  for(let n=0;n<count;n++)active[0](n,(w,x,y,z,k,a,b,c,fold)=>{
   assert.equal(w,1);assert.ok(k>0&&[x,y,z,k,a,b,c,fold].every(Number.isFinite),key);
   samples++
  });
  assert.equal(samples,count)
 }
});
test('Mouse samples are clamped and arc-length reparameterised',()=>{
 const points=linePoints([null,[-5,0],[0,0],[0,.1],[0,.15],[NaN],[0,1],[9,1]]);
 assert.deepEqual(points,[[0,0],[0,.1],[0,.15],[0,1],[1,1]]);
 const {at,length}=route(points,4,8);
 assert.equal(length,12);assert.deepEqual(at(.5),[-2,-2]);assert.deepEqual(at(.75),[-1,-4]);
 assert.equal(linePoints(Array.from({length:500},(_,i)=>[i/500,i/500])).length,320)
});
test('A bounced sheet follows gravity and exactly repeats an arbitrary scrub',()=>{
 const spec=forces({gravity:50,wind:80,heading:90,spring:66,spin:70,noise:42,tether:25,x:90,depth:160,axis:'bad'});
 assert.equal(spec.axis,'y');assert.equal(fall(3,6,.6,1),3);
 assert.ok(fall(3,6,.6,1.3)<3);
 assert.equal(fall(3,6,.6,100),3);
 const sample=t=>fieldForces(spec,1.6,.8,t)({x:-2,y:1,z:0},7,.6,.87);
 const pose=sample(1.7);sample(4.3);assert.deepEqual(sample(1.7),pose);
 assert.ok(Object.values(pose).every(Number.isFinite)&&pose.dx>0);
 assert.ok(delayFor(-100,0,.4,0)[0]>delayFor(-100,1,.4,0)[0]);
 assert.equal(freezeFlight({expanded:1,clock:50},{manual:true,progress:35}).expanded,.35)
});

test('A partial morph keeps the same turn through angle and particle wraps',()=>{
 const motion=spatialMotion();
 for(const kind of ['cube','mobius','solar','rain','stairs','drain'])for(const start of [0,127.6]){
  const weights=weightsFor(kind).map(v=>v*.5);
  weights[formations.indexOf('custom')]=.5;
  let previous;
  for(let i=0;i<500;i++){
   const frame={weights,clock:start+i*.005,branchTime:start,expanded:1};
   const [pose]=motion(frame,63,1.32,.68,{x:1,y:1},.5).active;
   const now=[];
   for(let n=0;n<63;n++)pose(n,(weight,...values)=>{
    const row=values.map(value=>weight*value);
    if(previous)for(let k=0;k<row.length;k++){
     const change=Math.abs(row[k]-previous[n][k]);
     assert.ok(change<(k<=2?.6:.24),kind+' jump '+change+' in component '+k)
    }
    now.push(row)
   });
   previous=now
  }
 }
});

test('A trajectory folds back and crosses itself without reversing depth or creating an invisible sheet',()=>{
 const motion=spatialMotion(),weights=weightsFor('path');
 for(const path of [[],[[0,.5],[1,.5],[0,.5]],[[.1,.2],[.9,.8],[.8,.1],[.2,.9]]])for(const count of [2,10,83,300]){
  for(const clock of [0,2.1,4.14,9.5])for(const aspect of [.39,.97,2.1]){
   const [pose]=motion({weights,expanded:1,clock,options:{design:{path}}},count,aspect,.78,{x:1,y:1},.5).active;
   let hi=-Infinity;
   for(let n=0;n<count;n++)pose(n,(_,x,y,z,k,a,b,c,fold)=>{
    const half=k*(2*(Math.abs(b)+Math.abs(fold))+1.415*Math.abs(a)+.002);
    assert.ok(k>0&&z-half>hi);
    hi=z+half
   })
  }
 }
});

test('a palm gather reverses the current pose and leaves regular timing intact',()=>{
 const flow=timeline();
 flow.show('wave');
 const partial=flow.tick(940);
 flow.gather(false,true);
 assert.equal(flow.tick(0).expanded,partial.expanded);
 assert.ok(flow.tick(150).expanded<partial.expanded);
 assert.equal(flow.tick(320).expanded,0);
 flow.show('wave');flow.tick(2500);
 flow.gather(false,true);
 assert.equal(flow.tick(1150).expanded,0);
 flow.show('wave');flow.tick(2500);flow.gather();
 assert.ok(flow.tick(1150).expanded>0);
 assert.equal(flow.tick(650).expanded,0)
});
