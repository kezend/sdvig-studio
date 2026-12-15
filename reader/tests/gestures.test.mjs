import test from 'node:test';
import assert from 'node:assert/strict';
import {paperGesture,paperMotion,pullProgress,commitPull,wheelTurns} from '../src/gestures.mjs';
import {hashFor,parseHash} from '../src/routes.mjs';

test('a swipe anywhere on paper is a page turn, even at the spine or a corner',()=>{
 for(const side of [-1,1])for(const u of [.01,.4,.6,.8,.99])for(const v of [.04,.5,.95]){
  for(const angle of [0,-.255,.37,Math.PI/2,Math.PI]){
   const x=Math.cos(angle),y=Math.sin(angle),hit={u,v,side,axis:{x,y}};
   for(const distance of [-122,105]){
    const dx=distance*x-4*y,dy=distance*y+4*x;
    assert.equal(paperGesture(hit,dx,dy),'flip');
    assert.ok(Math.abs(paperMotion(dx,dy,hit.axis).across-distance)<.001)
   }
  }
 }
});

test('diagonal folds, horizontal turns and vertical pans remain distinct',()=>{
 for(const side of [-1,1])for(const v of [.03,.97]){
  const hit={u:.94,v,side,axis:{x:1,y:0}};
  const down=v>.5?68:-68;
  assert.equal(paperGesture(hit,-side*69,down),'fold');
  assert.equal(paperGesture(hit,-side*69,6),'flip');
  assert.equal(paperGesture({...hit,u:.5},-side*15,down),'pan')
 }
});

test('small slips and reverse pulls cancel, flicks and sustained pulls commit',()=>{
 for(const span of [290,640,2600]){
  assert.equal(commitPull(8,span,3),false);
  assert.equal(commitPull(-50,span,2),false);
  assert.equal(commitPull(34,span,.7),true);
  assert.equal(commitPull(105,span,.01),true);
  assert.equal(pullProgress(-3,span),0);
  assert.equal(pullProgress(span/2,span),.5);
  assert.ok(pullProgress(span*3,span)>.95)
 }
});

test('trackpad momentum cannot skip spreads',()=>{
 const read=wheelTurns();
 assert.deepEqual([4,18,22,88,33,3,-2,-34].map((dx,i)=>read(dx,i*30)),[0,0,1,0,0,0,0,0]);
 assert.equal(read(-40,600),-1)
});

test('top camera link survives changing page and light',()=>{
 for(const look of [0,1,2,3])for(const page of [1,2,60,114,124]){
  const hash=hashFor({mode:'studio',top:true,page,look});
  const view=parseHash(hash);
  assert.equal(view.top,true);assert.equal(view.page,page);assert.equal(view.look,look)
 }
 assert.equal(hashFor({mode:'studio',page:114,top:true}),'#studio/114?view=top');
 assert.equal(hashFor({mode:'studio',page:114}),'#studio/114');
 assert.equal(parseHash('#binding/top').top,false)
});
