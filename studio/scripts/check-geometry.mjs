// Bundle this test with the same Three.js version as the player.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {makeBinding,makeBook} from '../reader-src/book.js';
import {bindery} from '../reader-src/bindings.js';
import {scatter} from '../reader-src/scatter.js';
import {looseHeight,looseThickness} from '../reader-src/stock.mjs';
import {printPicker,droop} from '../reader-src/print-surface.js';
import {checkContacts} from './spread-contacts.mjs';
import {inspectFrame} from '../reader-src/inspection.js';
import {spreadSequence} from '../reader-src/direction.mjs';
import {planRows} from '../reader-src/routes.mjs';
import {formations,timeline} from '../reader-src/performance.mjs';
import {preferences} from '../reader-src/publication.mjs';
import {bindings,usesThread} from '../lib/materials.mjs';
import {movie} from '../reader-src/movie.mjs';
import {shot} from '../lib/design.mjs';
import {poseModel,freeModel} from '../reader-src/model.js';
import {fittings3D} from '../reader-src/ornaments.js';
import * as T from 'three';
const model=JSON.parse(gunzipSync(readFileSync('public/reader/viewer/book.bin')));
const book=makeBook(model,true),cut=makeBinding(model),dress=bindery(book.group,cut.group,()=>{});
const rows=planRows(125),sequence=spreadSequence(rows);
const field=scatter(rows,Array.from({length:125},()=>({width:200,height:300})));
const stroke=field.group.getObjectByName('Нить · разлёт');
import {compositions} from '../reader-src/compositions.mjs';
const moving=['accordion','sphere','cascade','vortex',...Object.keys(compositions)];
let checks=0;
function evaluate(frame,settings,aspect=1.6){
 field.update({...frame,options:settings,placements:new Map()},aspect,.79,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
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
 for(const kind of ['archive','wave','tunnel','explode','layers',...moving]){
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
// Compare the distances between spread centres. Moving the whole group or
// changing the camera alone must not count as a working spacing control.
const prints=rows.map(row=>row.map(n=>field.group.getObjectByName('Лист '+n)));
for(const aspect of [1.6,.5])for(const kind of moving){
 const run=movie([shot({kind,page:98})],sequence);
 const distances=[0,100].map(scatter=>{
  evaluate(run.evaluate(2).frame,preferences({bindingType:'open',design:{scatter}},125),aspect);
  const centers=prints.map(pair=>{
   const center=new T.Vector3();
   for(const sheet of pair){
    assert.ok(sheet.visible&&sheet.scale.x>0&&sheet.scale.y>0,kind+' '+sheet.name);
    center.add(sheet.position)
   }
   return center.divideScalar(pair.length)
  });
  return centers.slice(1).map((p,i)=>p.distanceTo(centers[i]))
 });
 assert.ok(distances[0].some((d,i)=>Math.abs(distances[1][i]-d)>1e-5),kind+' spacing at aspect '+aspect);
}
// Validate both the final shader inputs and the static GLB/USDZ surface
// conversion, including a hand-drawn line, moving cloth and groups in motion.
for(const sign of [-1,1])for(const axis of ['x','y','z']){
 const opts=preferences({bindingType:'glue',design:{
  forces:{gravity:100*sign,noise:100,wind:100,heading:171*sign,tether:53,x:100*sign,y:-100*sign,z:12*sign,
   spring:100,spin:180*sign,lag:100*sign,depth:sign>0?200:0,axis},
  path:[[0,1],[.5,.1],[.9,.9],[0,1]]}},125);
 for(const kind of moving){
  const run=movie([shot({kind,page:98,seconds:4})],sequence);
  for(const time of [.24,1.56,3.8])evaluate(run.evaluate(time).frame,opts,sign>0?.47:1.88);
  if(!['fabric','path','mobius'].includes(kind))continue;
  const model=poseModel([field.group],opts,297/2.8);
  const a=model.children.filter(node=>/^Лист [0-9]+$/.test(node.name));
  const b=model.children.filter(node=>node.name.endsWith(' · оборот'));
  assert.equal(a.length,125,kind+' front faces');assert.equal(b.length,a.length,kind+' verso faces');
  for(const node of model.children)for(const attr of Object.values(node.geometry.attributes)){
   assert.ok(attr.array.every(Number.isFinite),kind+' static export, '+node.name)
  }
  const bounds=new T.Box3().setFromObject(model,true);
  assert.ok(Math.abs(bounds.min.y)<1e-6&&bounds.max.y>0,kind+' rests on its AR placement plane');
  freeModel(model);assert.equal(model.children.length,0);checks++
 }
}
// Round only the free edge. A shared mesh for each side keeps the
// printed faces intact and can be restored without touching the PDF.
const initial=prints[1][0].geometry;
for(const corner of [100,42,0,85,0]){
 field.finish(corner,()=>null);
 for(const [j,obj] of prints[1].entries()){
  const {geometry:g}=obj;
  assert.equal(g.groups.length,6);
  assert.equal(g===initial,corner===0);
  const a=g.attributes.position;
  const side=j===0?-1:1;
  let inner=-Infinity,outer=-Infinity;
  for(let i=0;i<a.count;i++){
   const x=a.getX(i)*side,y=Math.abs(a.getY(i));
   if(x>.99999)outer=Math.max(outer,y);
   if(x<-.99999)inner=Math.max(inner,y)
  }
  assert.ok(inner>1.41);
  if(corner)assert.ok(outer<inner-.001);else assert.equal(outer,inner);
  checks++
 }
}
// A pair may overlap its neighbour on screen, but the entire sheet,
// including the corners and the reverse, must stay in its own depth
// interval at a tight turn, a hairpin and a self-crossing.
for(const pages of [1,2,9,18,125,164,600]){
 const sequence=spreadSequence(planRows(pages));
 const layout=scatter(sequence.rows,Array.from({length:pages},()=>({width:200,height:300})));
 const prints=sequence.rows.map(row=>row.map(n=>layout.group.getObjectByName('Лист '+n)));
 const run=movie([shot({kind:'path',page:1,seconds:20,move:'still'})],sequence);
 for(const path of [[],[[0,.5],[1,.5],[0,.5]],[[0,0],[1,1],[0,1],[1,0]],[[.22,.63],[.23,.64]]]){
  for(const [aspect,scatter] of [[.45,0],[.97,50],[1.75,100]])for(const t of [0,1.42,5.08,13.3]){
   const options=preferences({bindingType:'glue',design:{path,scatter}},pages);
   layout.update({...run.evaluate(t).frame,options},aspect,.79,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
   layout.group.updateMatrixWorld();
   let last=-Infinity;
   for(const pair of prints){
    let hi=-Infinity;
    for(const obj of pair){
     const u=obj.material.uniforms;
     assert.ok(!u.twist.value&&!u.curl.value);
     const z=obj.matrixWorld.elements;
     const half=Math.abs(z[2])+looseHeight*.5*Math.abs(z[6])+looseThickness*.5*Math.abs(z[10]);
     assert.ok(z[14]-half>last,`trajectory interpenetration at ${pages} pages, ${t}s, ${obj.name}`);
     hi=Math.max(hi,z[14]+half)
    }
    last=hi
   }
   checks++
  }
 }
 layout.dispose()
}
// Test the settled poses with both a single cover and a first spread.
// Include a solo back sheet on a narrow phone and a dense double-page PDF.
for(const [pages,split,aspect,fill,gap,x=1,y=1] of [
 [5,false,.45,.79,0],[18,false,.97,.79,50],[44,true,1.8,.82,100,1,.58],
 [125,false,1.65,.79,50],[151,true,.55,.53,13],[164,true,.97,.79,50],
 [164,false,.45,.66,50,.48],[600,true,.47,.79,50]
]){
 const rows=planRows(pages,false,split),sequence=spreadSequence(rows);
 const layout=scatter(rows,Array.from({length:pages},()=>({width:200,height:300})),{trim:{x,y}});
 const prints=rows.map(row=>row.map(n=>layout.group.getObjectByName('Лист '+n)));
 const options=preferences({bindingType:'glue',design:{scatter:gap}},pages);
 for(const kind of [...formations,'fan','ring','table']){
  const run=movie([shot({kind,page:Math.min(48,pages),seconds:30,move:'still'})],sequence);
  for(const t of [0,11/12,3.54,66/13,8.27,15.2]){
   layout.update({...run.evaluate(t).frame,options,placements:new Map()},aspect,fill,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
   layout.group.updateMatrixWorld();
   checkContacts(prints,kind+' at '+t+'s, '+pages+' pages');checks++
  }
 }
 layout.dispose()
}
// Extreme deflection with thin paper on three display ratios. Rigid
// connected layouts have to keep the edges of the entire band joined.
for(const [pages,split,weight,aspects,gap] of [
 [125,false,60,[1,.5625,1.77],0],[164,true,80,[.6,.97],50],[600,true,80,[.535],50]
]){
 const rows=planRows(pages,false,split),sequence=spreadSequence(rows);
 const layout=scatter(rows,Array.from({length:pages},()=>({width:200,height:300})));
 const options=preferences({bindingType:'glue',design:{weight,scatter:gap,forces:{paper:true,sag:100}}},pages);
 for(const aspect of aspects)for(const kind of formations){
  const run=movie([shot({kind,seconds:12,move:'still'})],sequence);
  for(const t of [.1,.9,2.48,4.95,5.96,9.1]){
   layout.update({...run.evaluate(t).frame,options,placements:new Map()},aspect,.9,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
   layout.group.updateMatrixWorld();
   checkContacts(layout.prints,kind+' with live paper at '+t+'s, '+pages+' pages');checks++
  }
 }
 layout.dispose()
}
{
 const rows=planRows(3),sequence=spreadSequence(rows);
 const layout=scatter(rows,Array.from({length:3},()=>({width:200,height:300})));
 const camera=new T.PerspectiveCamera(25,1.6,.24,120);
 camera.position.z=36;camera.updateMatrixWorld();
 const placed=[{page:1,x:0,y:0,z:0,angle:0,tilt:0,scale:1},{page:2,x:.5,y:0,z:0,angle:30,tilt:30,scale:.77}];
 const custom=movie([shot({kind:'custom',seconds:12,move:'still'})],sequence);
 const prints=layout.prints;
 function frameAt(t,forces={},weight=140){
  const options=preferences({bindingType:'glue',design:{weight,forces:{paper:true,...forces},placed}},3);
  layout.update({...custom.evaluate(t).frame,options,placements:new Map(placed.map(p=>[p.page,p]))},1.6,.9,{loc:[1,3,5],key:0xffffff,edge:0xffffff},1);
  layout.group.updateMatrixWorld();checks++;
  return inspectFrame({camera,prints})
 }
 const raw=frameAt(1.25,{collisions:false});
 assert.ok(raw.collisions.length>0,'preflight catches an actual crossing');
 assert.deepEqual(frameAt(1.25),{crop:[],out:[],collisions:[]});
 const m=prints[1][0].material.uniforms;
 assert.ok(m.proximity.value.x>0);
 assert.equal(droop(1,looseHeight/2,m.flexure.value),0,'hinge remains attached');
 const light=droop(-1,looseHeight/2,m.flexure.value);
 frameAt(1.25,{shadows:0},350);
 assert.ok(Math.abs(droop(-1,looseHeight/2,m.flexure.value))<Math.abs(light));
 assert.equal(m.proximity.value.x,0);
 camera.zoom=8;camera.updateProjectionMatrix();
 assert.ok(frameAt(1.25).crop.length,'preflight detects cropped page');
 camera.zoom=1;camera.updateProjectionMatrix();
 const settings={wind:58,gravity:20,settle:true,drop:4};
 const coordinates=t=>{frameAt(t,settings);return prints.flat().map(sheet=>[...sheet.matrixWorld.elements,...sheet.material.uniforms.flexure.value.toArray()])};
 const first=coordinates(1.55),settled=coordinates(4.25);
 assert.notDeepEqual(first,settled);
 assert.deepEqual(first,coordinates(1.55),'seeking reproduces the same physical state');
 const last=coordinates(9);
 for(const [i,s] of settled.entries())s.forEach((n,j)=>assert.ok(Math.abs(n-last[i][j])<1e-6,'no residual motion on the table'));
 checkContacts(prints,'resting leaves');layout.dispose()
}
// Cast through the actual print. The foreground cut-out must expose the
// sheet behind it, including on the reverse of a rotated print.
{
 const geo=new T.BoxGeometry(2,looseHeight,looseThickness,32,16,1);
 const paper=z=>{
  const obj=new T.Mesh(geo,new T.ShaderMaterial({uniforms:{curl:{value:0},twist:{value:0},cloth:{value:new T.Vector2()}}}));
  obj.position.z=z;obj.updateMatrixWorld();return obj
 };
 const near=paper(1),far=paper(0),alpha=new Uint8ClampedArray(8*8*4).fill(255);
 for(let y=0;y<8;y++)for(let x=0;x<4;x++)alpha[4*(y*8+x)+3]=0;
 const ink={userData:{cut:true},image:{width:8,height:8,getContext:()=>({getImageData:()=>({data:alpha})})}};
 const hit=printPicker(geo,[near,far],[ink,{userData:{}}]);
 const at=(x,from=6)=>hit.pick(new T.Raycaster(new T.Vector3(x,0,from),new T.Vector3(0,0,-1)));
 assert.equal(at(-.5).object,far);
 assert.equal(at(.5).object,near);
 near.rotation.y=Math.PI;near.updateMatrixWorld();
 assert.ok(at(-.5).back);assert.equal(at(.5).object,far);
 near.rotation.y=0;near.position.z=-.12;near.updateMatrixWorld();
 const u=near.material.uniforms;
 u.curl.value=1;
 assert.equal(at(.74).object,near,'curved edge rises above the next sheet');
 assert.equal(at(.94).object,far,'the curved edge retracts');
 u.curl.value=0;u.cloth.value.set(1,0);
 assert.equal(at(.8).object,near,'cloth wave rises above the next sheet');
 u.cloth.value.set(0,0);
 assert.equal(at(.8).object,far);
 hit.dispose();geo.dispose();near.material.dispose();far.material.dispose();checks+=8
}
const show=timeline(false);
for(const k of [...formations,...formations.slice().reverse()]){
 show.show(k);
 for(let i=0;i<6;i++)evaluate({...show.tick(480),desk:{sequence,marks:new Map()},page:98,rx:.1,ry:.2},preferences({},125))
}
const extra=fittings3D(book.group,cut.group,()=>{},()=>'',console.warn);
extra.finish(preferences({},125));
const tex=new T.Texture();
for(const fold of ['wing','concertina','pocket','poster','photo','card']){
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
