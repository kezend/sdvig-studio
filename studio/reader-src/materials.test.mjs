import test from 'node:test';
import assert from 'node:assert/strict';
import {bindings,pageRange,ranges,materials,defaultMaterials} from '../lib/materials.mjs';
import {parseLayout,preferences} from './publication.mjs';
import {layers} from './vellum.mjs';
test('page list is canonical, bounded and reversible',()=>{
 assert.deepEqual(pageRange('7, 2–4, 3, 5 — 6',8),[2,3,4,5,6,7]);
 for(const x of ['9','0','3-2','2---3','1.5','4–800','1к'])assert.equal(pageRange(x,8),null);
 assert.deepEqual(pageRange('',8),[]);
 const p=[1,3,4,5,7,12,16,17,600];
 assert.deepEqual(pageRange(ranges(p),600),p);
 assert.equal(ranges(p),'1, 3–5, 7, 12, 16–17, 600');
});
test('material settings survive publication, shorter editions and old books',()=>{
 assert.deepEqual(materials({},5),defaultMaterials);
 assert.equal(Object.keys(bindings).length,16);
 for(const type of Object.keys(bindings)){
  const s=preferences({bindingType:type,thread:'#d92567',translucency:74,vellum:[4,3,3,6,2]},4);
  assert.deepEqual(s.vellum,[2,3,4]);assert.equal(s.bindingType,type);assert.equal(s.thread,'#d92567');
  assert.equal(s.translucency,74);
 }
 assert.deepEqual(materials({bindingType:'toString',thread:'blue',vellum:['2',0,3.8]},3),defaultMaterials)
});
test('vellum sees through the correct stack, never across the gutter',()=>{
 assert.deepEqual(layers(false,3,8,[3,5]),{below:5,reverse:4,deep:7});
 assert.deepEqual(layers(false,4,8,[4]),{below:2,reverse:3,deep:0});
 assert.deepEqual(layers(false,2,8,[2]),{below:0,reverse:1,deep:0});
 assert.deepEqual(layers(true,2,6,[2]),{below:4,reverse:3,deep:0});
 assert.deepEqual(layers('mixed',5,5,[5]),{below:0,reverse:0,deep:0});
 const {split,total}=parseLayout({count:4,split:[true,false,true,false]});
 assert.deepEqual(layers(split,2,total,[2]),{below:3,reverse:0,deep:0});
 assert.deepEqual(layers(split,4,total,[4]),{below:0,reverse:3,deep:0})
})

import {iso,autoSplit,trimOf,frameScale,printSize,trimLabel} from '../lib/format.mjs';
import {physicalLeaf,selectedLeaves,compactLayout} from './pdf-layout.mjs';
import {pigment} from './vellum.mjs';
import {leafSettings,paperSize} from './publication.mjs';
import {families,structure,swatch} from '../lib/materials.mjs';

const pt=(w,h)=>({width:w*72/25.4,height:h*72/25.4});
test('true PDF trim survives a mix of covers and spreads and legacy releases',async()=>{
 const sheets=[pt(85,270),pt(170,270),pt(170,270),pt(85,270)];
 const split=autoSplit(sheets);
 assert.deepEqual(split,[false,true,true,false]);
 const trim=trimOf(sheets,split);
 assert.deepEqual(trim,{w:85,h:270,mixed:false});
 assert.equal(trimLabel(trim),'85 × 270 мм');
 assert.deepEqual(trimOf([pt(125,315),pt(360,180),pt(360,180)],[false,true,true]),{w:180,h:180,mixed:true});
 assert.equal(trimLabel(trimOf([pt(297,210)],[false])),'А4 · 297 × 210 мм');
 assert.deepEqual(await paperSize({trim}),trim);
 const old=await paperSize({sheets:split,source:{size:async i=>sheets[i]},estimated:true});
 assert.deepEqual(old,{...trim,estimated:true});
 assert.equal(trimOf([{width:NaN,height:2}],[false]),null);
});
test('texture, board and opening have the same aspect at portrait and landscape extremes',()=>{
 for(const r of [.02,.15,85/270,iso,1,240/135,4,50]){
  const {x,y}=frameScale(r);
  assert.ok(Math.abs(iso*x/y-r)<1e-8);
  for(const n of [180,1400]){
   const {w,h}=printSize(n,r);
   assert.ok(w>0&&w<=n&&h>0&&h<=2600);
   assert.ok(Math.abs(w/r-h)<=.5001)
  }
 }
});
test('turning a physical sheet preserves its stock in both directions, including empty slots',()=>{
 for(const raw of [[false,false,false,false,false],[false,true,true],[true,true,true],[true,false,true,false],[false,false,true,false,true]]){
  const split=compactLayout(raw),total=raw.length+raw.filter(Boolean).length;
  for(let n=1;n<=total;n++){
   const leaf=physicalLeaf(split,n,total);
   assert.ok(leaf.includes(n));
   assert.deepEqual(leafSettings({vellum:[n]},split,total).vellum,leaf);
   for(const face of leaf){
    assert.deepEqual(physicalLeaf(split,face,total),leaf);
    assert.equal(layers(split,face,total,leaf).reverse,leaf.find(k=>k!==face)||0)
   }
  }
 }
 assert.deepEqual(selectedLeaves(false,[3,4,9,-1],7),[3,4]);
 assert.deepEqual(selectedLeaves(true,[1,2],6),[1,2,3]);
 assert.deepEqual(selectedLeaves(compactLayout([true,false,true,false]),[2],6),[2]);
});
test('three print processes preserve bare stock and separate process and opaque ink',()=>{
 const paint=(mode,c)=>[...pigment(new Uint8ClampedArray([...c,255]),mode)];
 for(const mode of ['white','process','opaque']){
  assert.equal(paint(mode,[255,255,255])[3],0);
  assert.equal(materials({vellumInk:mode},2).vellumInk,mode)
 }
 const red=[255,0,0];
 assert.ok(paint('process',red)[3]<paint('opaque',red)[3]);
 assert.deepEqual(paint('opaque',red),[255,0,0,255]);
 assert.deepEqual(paint('white',[0,0,0]),[255,254,249,243]);
 assert.equal(materials({vellumInk:['opaque']},1).vellumInk,'process');
 assert.equal(materials({translucency:105},1).translucency,95)
});
test('every selectable binding has a physical profile and colour pair',()=>{
 assert.deepEqual(Object.values(families).flat().sort(),Object.keys(bindings).sort());
 for(const key of Object.keys(bindings)){
  assert.equal(swatch[key].length,2);
  assert.ok(structure(key,120).depth>0)
 }
 assert.ok(structure('singer',12).depth<structure('case5',12).depth);
 assert.ok(structure('otabind',96).open<structure('glue',96).open);
 assert.ok(structure('japanese',120).flexibility<structure('wire',120).flexibility)
});
