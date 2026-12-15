// Bundle this test with the same Three.js version as the player.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {makeBinding,makeBook} from '../reader-src/book.js';
import {bindery} from '../reader-src/bindings.js';
import {scatter} from '../reader-src/scatter.js';
import {spreadSequence} from '../reader-src/direction.mjs';
import {planRows} from '../reader-src/routes.mjs';
import {formations,timeline} from '../reader-src/performance.mjs';
import {preferences} from '../reader-src/publication.mjs';
import {bindings,usesThread} from '../lib/materials.mjs';
import {movie} from '../reader-src/movie.mjs';
import {shot} from '../lib/design.mjs';
import {fittings3D} from '../reader-src/ornaments.js';
import * as T from 'three';
const model=JSON.parse(gunzipSync(readFileSync('public/reader/viewer/book.bin')));
const book=makeBook(model,true),cut=makeBinding(model),dress=bindery(book.group,cut.group,()=>{});
const rows=planRows(125),sequence=spreadSequence(rows);
const field=scatter(rows,Array.from({length:125},()=>({width:200,height:300})));
const stroke=field.group.getObjectByName('Нить · разлёт');
let checks=0;
function evaluate(frame,settings){
 field.update({...frame,options:settings,placements:new Map()},1.6,.79,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
 field.group.updateMatrixWorld();
 field.group.traverseVisible(obj=>{
  assert.ok(obj.matrixWorld.elements.every(Number.isFinite),obj.name);
  if(obj.geometry)assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite),obj.name)
 });
 checks++;
}
for(const type of Object.keys(bindings))for(const threadVisible of [true,false,true]){
 const settings=preferences({bindingType:type,thread:'#09ff34',design:{threadVisible}},125);
 dress(settings);
 const visible=[];
 for(const root of [book.group,cut.group])root.traverseVisible(o=>{if(['Нить','Волокна нити','Переплёт · thread','Переплёт · ply'].includes(o.name))visible.push(o)});
 assert.equal(visible.length>0,usesThread(settings),type+' in book');
 for(const kind of ['archive','wave','tunnel','explode','layers']){
  const frame=movie([shot({kind,page:98})],sequence).evaluate(2).frame;
  if(kind==='archive'){
   evaluate(frame,settings);
   assert.equal(stroke.visible,false,'flat light table hides all wires');
   frame.desk.level=0
  }
  evaluate(frame,settings);
  assert.equal(stroke.visible,usesThread(settings),type+' in '+kind);
  assert.equal(field.group.getObjectByName('Стежок тетради').visible,kind==='explode'&&usesThread(settings),type+' loops');
  if(usesThread(settings))assert.equal(stroke.material.uniforms.dye.value.getHexString(),'09ff34')
 }
}
const show=timeline(false);
for(const k of [...formations,...formations.slice().reverse()]){
 show.show(k);
 for(let i=0;i<6;i++)evaluate({...show.tick(480),desk:{sequence,marks:new Map()},page:98,rx:.1,ry:.2},preferences({},125))
}
const extra=fittings3D(book.group,cut.group,()=>{},()=>'',console.warn);
extra.finish(preferences({},125));
const tex=new T.Texture();
for(const fold of ['wing','concertina','pocket']){
 const spec={page:99,width:100,height:100,fold,wing:74,flex:65,crease:20};
 for(const turn of [null,.001,.1,.4,.6,.999,null]){
  const o={cover:tex,open:.1,curve:.2,fraction:.4,turn,turning:turn!=null,turnLeaf:spec,rightLeaf:spec,front:tex,back:tex,left:tex,right:tex,turnFold:.09,
   batch:turn==null?[]:Array(3).fill({spec,front:tex,back:tex})};
  book.update(o);extra.update(o);extra.wing(99);extra.step(80);
  let count=0;book.group.traverseVisible(obj=>{
   if(obj.geometry)assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite),'broken geometry '+obj.name);
   if(obj.name.startsWith('Перелистывание'))count++
  });assert.equal(count,turn==null?0:8);checks++
 }
}
field.dispose();console.log(checks+' geometry states checked across '+Object.keys(bindings).length+' bindings');
