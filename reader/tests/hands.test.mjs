import test from 'node:test';
import assert from 'node:assert/strict';
import '../viewer/hands.js';

const {recognizer}=globalThis.SdvigHands;
// Screen-space hand tracks, mirrored back to webcam coordinates. No webcam
// or network access needed, including on machines without a GPU.
function hand(x,shape='open',gap=.3){
 const p=[
  [0,1.02],[.35,.7],[.56,.47],[.65,.19],[.76,-.17],
  [.4,0],[.38,-.4],[.36,-.64],[.35,-.88],
  [.1,-.05],[.1,-.48],[.09,-.74],[.09,-1.02],
  [-.19,0],[-.2,-.42],[-.21,-.65],[-.22,-.87],
  [-.47,.09],[-.55,-.21],[-.59,-.4],[-.63,-.59]
 ];
 if(shape!=='open')for(const i of [8,12,16,20]){
  if(shape==='pinch'&&i===8)continue;
  p[i-1][1]=-.12;p[i][1]=.28
 }
 if(shape==='pinch')p[4]=[.35+gap,-.88];
 return p.map(([a,b])=>({x:1-x-.14*a,y:.48+.187*b}))
}
function track(){
 const events=[];
 const rec=recognizer({spread:out=>events.push(out?'out':'in'),finish:()=>events.push('end'),
  next:()=>events.push('next'),prev:()=>events.push('prev'),paused:on=>events.push(on?'pause':'resume'),
  zoom:()=>events.push('zoom')});
 let t=0;
 function add(...hands){return rec.pushFrame(hands,t+=55)}
 function pair(gap){
  const marks=[hand(.5-gap/2),hand(.5+gap/2)];
  if(t%2)marks.reverse();
  add(...marks)
 }
 return {add,pair,events}
}
test('two opposite palms trigger one command per movement even when landmark order swaps',()=>{
 const {pair,add,events}=track();
 for(let i=0;i<11;i++)pair(.22+.045*i);
 for(let i=0;i<25;i++)pair(.67);
 for(let i=0;i<10;i++)pair(.67-.05*i);
 for(let i=0;i<6;i++)add(hand(.43-i*.059));
 for(let i=0;i<20;i++)add();
 assert.deepEqual(events,['out','in'])
});
test('a tracking gap, fingers moving or jitter cannot start the show',()=>{
 const {add,pair,events}=track();
 for(let i=0;i<20;i++)pair(.18+.015*Math.sin(i));
 for(let i=0;i<10;i++)add();
 for(let i=0;i<20;i++)pair(.63);
 for(let i=0;i<20;i++)add(hand(.22,'fist'),hand(.75));
 assert.deepEqual(events,[])
});
test('a single steady fist closes once, a brief fist does not, pinch zoom stays independent',()=>{
 const {add,events}=track();
 for(let i=0;i<7;i++)add(hand(.5,'fist'));
 for(let i=0;i<10;i++)add();
 assert.deepEqual(events,[]);
 for(let i=0;i<26;i++)add(hand(.5,'fist'));
 assert.deepEqual(events,['end']);
 for(let i=0;i<10;i++)add();
 for(let i=0;i<25;i++)add(hand(.5,'pinch',.18+.04*i));
 assert.deepEqual([...new Set(events)],['end','zoom'])
});
test('swiping or stopping a single palm remains distinct from the two-hand show',()=>{
 const {add,events}=track();
 for(let i=0;i<11;i++)add(hand(.76-i*.041));
 for(let i=0;i<18;i++)add();
 for(let i=0;i<16;i++)add(hand(.62));
 for(let i=0;i<15;i++)add();
 for(let i=0;i<16;i++)add(hand(.62));
 assert.deepEqual(events,['next','pause','resume'])
});
