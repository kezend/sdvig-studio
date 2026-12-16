// Run with the same Three.js used by build-reader, from studio/.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {makeBook} from '../reader-src/book.js';
import {blockWidth} from '../reader-src/stock.mjs';
import {demoInfo,demoPublication} from '../reader-src/demo.mjs';
import {leafSettings} from '../reader-src/publication.mjs';
import {structure} from '../lib/materials.mjs';
import {bookProfile,papers} from '../lib/design.mjs';
const {settings:s}=demoPublication(leafSettings);
const data=JSON.parse(gunzipSync(readFileSync('public/reader/viewer/book.bin')));
let points=0;
for(const small of [false,true]){
 const m=makeBook(data,small),profile=bookProfile(structure(s.bindingType,demoInfo.total),s.design.weight,papers[s.paper]);
 assert.equal(s.bindingType,'open');
 m.setProfile({...profile,corner:s.design.build.corner,layFlat:true});
 const left=m.group.getObjectByName('Левая страница'),right=m.group.getObjectByName('Правая страница');
 const [width,height]=left.userData.grid;
 const at=(page,turn=null)=>m.update({fraction:page/128,page,open:0,curve:0,flexLeaf:.37,foldL:0,foldR:0,translucency:.15,turn});
 for(let page=2;page<=126;page+=2){
  at(page);
  const z=left.geometry.attributes.position.getZ(0);
  for(const [mesh,side] of [[left,-1],[right,1]]){
   const {position:p,normal:n,uv,color}=mesh.geometry.attributes;
   for(let k=0;k<p.count;k++){
    if(p.getZ(k)!==z||n.getZ(k)<.99999)throw Error('Non-planar at '+page+'/'+k);
    points++
   }
   for(let row=0;row<=height;row++){
    const k=(width+1)*row;
    assert.ok(Math.abs(p.getX(k))<1e-7,'Gap at '+page);
    assert.ok(Math.abs(p.getX(k+width)-side*blockWidth)<.00001);
    assert.equal(uv.getX(k),side<0?1:0);
    assert.equal(uv.getX(k+width),side<0?0:1);
    assert.equal(color.getX(k),1,'Printed centre must remain undimmed');
   }
  }
 }
 at(116,.5);
 const fly=m.group.getObjectByName('Перелистывание').geometry.attributes.position;
 assert.ok(fly.getZ(width)>1.2);
 at(116);
}
console.log('63 spreads × 2 detail levels,',points,'vertices. Full UV coverage and exact coplanarity. Turning leaf still lifts.');
