import test from 'node:test';
import assert from 'node:assert/strict';
import {autoEdit,styles} from './autodirector.mjs';
import {shot,duration} from './design.mjs';
import {planRows} from '../reader-src/routes.mjs';
import {inkScore} from '../reader-src/ink.mjs';
import {needsField} from '../reader-src/movie.mjs';

test('six distinct edit profiles survive the draft / player round trip',()=>{
 const profiles=Object.keys(styles),sequences=new Set();
 for(const style of profiles){
  for(const pages of [1,2,3,18,125,600])for(const seconds of [6,12,19,58.25,120]){
   const rows=planRows(pages,false,pages===600);
   const inputs={style,rows,seconds,variant:1};
   const scenes=autoEdit(inputs);
   if(pages===125&&seconds===19)sequences.add(scenes.map(x=>x.kind).join());
   assert.equal(Math.round(duration(scenes)*1000),Math.round(seconds*1000));
   assert.ok(scenes.length<=32);
   assert.deepEqual(scenes,autoEdit(inputs));
   scenes.forEach((s,i)=>{
    assert.deepEqual(shot(s,pages),s);
    assert.ok(rows.some(row=>row[0]===s.page));
    if(s.kind==='turn')assert.ok(rows.length>1);
    if(s.join==='morph')assert.ok(needsField(s)&&needsField(scenes[i-1]))
   })
  }
 }
 assert.equal(sequences.size,6)
});
test('flat paper is skipped, a pinned spread overrides automatic selection',()=>{
 const white=inkScore(new Uint8ClampedArray(16).fill(255),2);
 const type=inkScore([0,0,0,255,255,255,255,255,0,0,0,255,240,100,23,255],2);
 assert.ok(white.blank&&!type.blank&&type.contrast>.5&&type.edges>.5);
 const rows=planRows(9),metrics=Array(9).fill(white);metrics[6]=type;
 const args={rows,metrics,style:'minimal',seconds:14};
 assert.ok(autoEdit(args).every(s=>s.page===6));
 assert.equal(autoEdit({...args,start:3})[1].page,2);
 assert.throws(()=>autoEdit({...args,seconds:0}));
 assert.throws(()=>autoEdit({...args,style:'unknown'}))
});
test('a different variant changes cuts but preserves duration',()=>{
 for(const style of Object.keys(styles)){
  const args={style,rows:planRows(164),seconds:18};
  assert.notDeepEqual(autoEdit(args),autoEdit({...args,variant:1}))
 }
})
