import test from 'node:test';
import assert from 'node:assert/strict';
import {scatter} from '../src/scatter.js';
import {spreadSequence} from '../src/direction.mjs';
test('The flight thread follows sewing changes and never floats without a fold',()=>{
 const rows=[[1],[2,3],[4,5]];
 const field=scatter(rows,Array.from({length:5},()=>({width:200,height:300})));
 const stroke=field.group.getObjectByName('Нить · разлёт');
 const desk={sequence:spreadSequence(rows),marks:new Map(),level:0};
 for(const weights of [[0,0,1],[0,1,0],[1,0,0]]){
  for(const sewn of [false,true,false]){
   const frame={expanded:1,clock:1,travel:0,weights,page:2,rx:0,ry:0,desk,sewn};
   field.update(frame,1.4,.8,{loc:[2,1,3],key:0xffffff,edge:0xffffff},1);
   assert.equal(stroke.visible,sewn);
   assert.ok(stroke.geometry.attributes.position.array.every(Number.isFinite));
   field.update({...frame,desk:undefined},1.4,.8,{loc:[2,1,3],key:0xffffff,edge:0xffffff},1);
   assert.equal(stroke.visible,false)
  }
 }
 field.dispose()
});
