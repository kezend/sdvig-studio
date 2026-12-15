import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {A4,blockHeight,defaults,fitPrint} from '../src/stock.mjs';
import {makeBook} from '../src/book.js';
import {scatter} from '../src/scatter.js';

const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
const mm=297/blockHeight;
const near=(actual,expected,epsilon=.001)=>assert.ok(Math.abs(actual-expected)<epsilon,
 `expected ${expected} mm, measured ${actual} mm`);

test('A4 fit keeps the complete 5:7 print square to the millimetre at each resolution',()=>{
 for(const [width,height] of [[1800,2520],[300,420],[2100,2970]]){
  const tex=fitPrint(new T.Texture({width,height}));
  const margin=-tex.offset.y*297/tex.repeat.y;
  near(margin,width===2100?0:1.5);
  near((297-2*margin)/height,210/width);
  near(tex.offset.x,0);near(tex.repeat.x,1)
 }
});

test('flight and book use the same caliper and trim, measured along the gutter arc',()=>{
 const field=scatter([[1],[2,3]],[1,2,3].map(()=>({width:300,height:420})));
 const {width,height,depth}=field.group.children[1].geometry.parameters;
 near(width*297/height,210);
 near(2*width*297/height,420);
 near(depth*297/height,A4.caliper);
 field.dispose();
 const book=makeBook(model,true),v=new T.Vector3(),w=new T.Vector3();
 const N=model.N*2,M=model.M*2;
 for(const [fraction,open,curve] of [[0,0,.12],[.5,.4,.12],[1,1,.12],[.33,.75,1]]){
  book.update({fraction,open,curve,turn:.5});
  for(const name of ['Левая страница','Правая страница','Перелистывание']){
   const front=book.group.getObjectByName(name).geometry.attributes.position;
   const back=book.group.getObjectByName(name+' · оборот').geometry.attributes.position;
   near((front.getY(M*(N+1))-front.getY(0))*mm,297);
   for(let j=0;j<=M;j+=4){
    const start=j*(N+1);
    let length=0;
    for(let i=start;i<start+N;i++){
     length+=v.fromBufferAttribute(front,i).distanceTo(w.fromBufferAttribute(front,i+1));
     if(i%19===0)near(v.distanceTo(w.fromBufferAttribute(back,i))*mm,A4.caliper)
    }
    near(length*mm,210,.025);
   }
  }
 }
});

test('initial controls and reset use a single set of paper settings',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 for(const [key,value] of Object.entries(defaults)){
  const input=html.match(new RegExp('<input[^>]*id="'+key+'"[^>]*>'))?.[0];
  assert.ok(input?.includes('value="'+value+'"'),key)
 }
});
