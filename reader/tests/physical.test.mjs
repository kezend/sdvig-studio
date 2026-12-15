import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {makeBook,makeBinding} from '../src/book.js';
import {refinePages,openBinding} from '../src/finish.mjs';
import {hashFor,parseHash} from '../src/routes.mjs';
import * as T from 'three';
const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
test('Both poses use the same printable cover, correct UVs, binding and cloth',()=>{
 const opened=makeBook(model),closed=makeBinding(model);
 const cover=new T.Texture(),other=new T.Texture();
 closed.cover(cover);
 for(const open of [0,1,.5,0]){
  opened.update({open,cover,left:other,right:other,fraction:.27});
  opened.update({open,fraction:.27,turn:.4,front:other,back:other});
  const stamp=opened.group.getObjectByName('Печать'),a=closed.group.getObjectByName('Печать');
  assert.equal(stamp.material.map,cover);assert.equal(a.material.map,cover);
  assert.deepEqual(stamp.geometry.attributes.uv.array,a.geometry.attributes.uv.array);
  for(const g of [stamp.geometry,a.geometry])g.computeBoundingBox();
  assert(stamp.geometry.attributes.normal.getZ(0)<0);
  assert(stamp.geometry.attributes.position.getX(0)>stamp.geometry.attributes.position.getX(2));
  assert(stamp.geometry.boundingBox.getSize(new T.Vector3()).distanceTo(a.geometry.boundingBox.getSize(new T.Vector3()))<.00001);
  assert.equal(stamp.rotation.y,.47*open);
  for(const key of ['Печать','Полотно','Картон','Сгибы','Проколы','Нить'])assert(opened.group.getObjectByName(key));
  assert.equal(openBinding(model).filter(q=>q.mat==='Полотно').length,1)
 }
});
test('Subdivided page follows every baked vertex and the curl stays finite in both directions',()=>{
 const {N,M,rx,ry,right:R}=refinePages(model);
 assert(N*M>=model.N*model.M*8);
 for(let j=0;j<=model.M;j++)for(let i=0;i<=model.N;i++)for(let k=0;k<3;k++)
  assert(Math.abs(R.p[3*(j*ry*(N+1)+i*rx)+k]-model.right.p[3*(j*(model.N+1)+i)+k])<.000001);
 const b=makeBook(model);
 for(const direction of [-1,1])for(const turn of [0,.25,.5,.75,1]){
  b.update({direction,turn,open:turn,curve:1,fraction:.17,foldL:.97,foldR:1,turnFold:.99,upperL:true,turnUpper:direction===1});
  const face=b.group.getObjectByName('Перелистывание').geometry;
  for(const attr of ['position','normal'])assert(face.attributes[attr].array.every(Number.isFinite));
  assert(b.hit(new T.Raycaster(new T.Vector3(.75,0,5),new T.Vector3(0,0,-1))));
  assert.equal(b.hit(new T.Raycaster(new T.Vector3(.75,0,-5),new T.Vector3(0,0,1))),null)
 }
});
test('Camera links keep the current folio and selected view',()=>{
 for(const angle of ['spread','case','seam','reverse']){
  const s=parseHash(hashFor({mode:'orbit',page:54,angle,look:2}));
  assert.deepEqual([s.angle,s.page,s.look],[angle,54,2]);
 }
 assert.equal(parseHash(hashFor({mode:'spine',focus:'macro',page:36})).page,36)
});
