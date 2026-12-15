import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspectPdf,sourceLayer,folioAt,leftSlot,adjacent,pdfLayout} from '../src/pdf-layout.mjs';
import {spreadAt,planRows} from '../src/routes.mjs';

test('PDF formats keep their existing numbering for cover, sheets and full pairs',()=>{
 assert.deepEqual(pdfLayout([false,false,false]),{format:'single',total:3});
 assert.deepEqual(pdfLayout([true,true]),{format:'spread',total:4});
 assert.deepEqual(pdfLayout([false,...Array(62).fill(true)]),{format:'mixed',total:125});
 for(const layout of [true,false,'mixed']){
  const rows=planRows(125,false,layout);
  rows.forEach((row,i)=>{
   for(const n of row){
    const start=leftSlot(layout,n);
    assert.deepEqual([start,start+1].filter(p=>p>=1&&p<=125),row);
    assert.equal(adjacent(layout,n,-1),rows[i-1]?.[0]||0);
    if(rows[i+1])assert.equal(adjacent(layout,n,1),rows[i+1][0]);
   }
  });
 }
 assert.deepEqual(sourceLayer('mixed',117),{ix:58,pair:true,right:true});
});

test('an insert after 116–117 stays whole, followed by 119–120 in both directions',async()=>{
 const sizes=[false,...Array(58).fill(true),false,...Array(4).fill(true)];
 const book=await inspectPdf({count:sizes.length,size:async i=>({width:sizes[i]?1600:800,height:1120})});
 assert.equal(book.format,'rows');assert.equal(book.total,126);
 assert.deepEqual(planRows(book.total,false,book).slice(58,61),[[116,117],[118],[119,120]]);
 assert.deepEqual(spreadAt(118,126,book),[118]);
 assert.deepEqual(sourceLayer(book,118),{ix:59,pair:false,right:false,slot:118});
 assert.equal(sourceLayer(book,119).ix,60);assert.equal(sourceLayer(book,120).right,true);
 assert.equal(folioAt(book,leftSlot(book,118)),0);
 assert.equal(folioAt(book,leftSlot(book,118)+1),118);
 assert.equal(adjacent(book,116,1),118);assert.equal(adjacent(book,118,1),119);
 assert.equal(adjacent(book,120,-1),118);assert.equal(adjacent(book,118,-1),116);
 assert.equal(adjacent(book,126,1),0);
});

test('multiple inserts at either edge or between spreads retain source slots without phantom pages',()=>{
 for(const sizes of [[true,false],[true,false,false,true],[false,false,true,false,true,false],[true,true,false,false]]){
  const book=pdfLayout(sizes),{total}=book;
  const plan=planRows(total,false,book);
  assert.equal(plan.length,sizes.length);
  assert.deepEqual(plan.flat(),Array.from({length:total},(_,i)=>i+1));
  assert.deepEqual(planRows(total,true,book).flat(),plan.flat());
  plan.forEach((row,i)=>{
   const slot=leftSlot(book,row[0]);
   assert.equal(slot,2*i);
   assert.deepEqual([folioAt(book,slot),folioAt(book,slot+1)].filter(Boolean),row);
   for(const n of row){
    assert.equal(sourceLayer(book,n).ix,i);
    assert.equal(sourceLayer(book,n).pair,sizes[i]);
    assert.equal(adjacent(book,n,1),plan[i+1]?.[0]||0);
    assert.equal(adjacent(book,n,-1),plan[i-1]?.[0]||0);
   }
  })
 }
});
