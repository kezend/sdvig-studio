import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {USDZExporter} from 'three/addons/exporters/USDZExporter.js';

import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {bendPrint,drapePrint} from './print-surface.js';

// A macro seam uses three densely tessellated fibres per thread. Sweep a
// single tube on the original stitch centreline for a table-scale model.
function yarnSurface(paths){
 const fibres=paths.map(({pts,r})=>{
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.5);
  return new T.TubeGeometry(curve,Math.max(7,Math.ceil(curve.getLength()/.012)),r,6,false)
 });
 const out=mergeGeometries(fibres);
 for(const g of fibres)g.dispose();
 out.deleteAttribute('uv');return out
}
// Retain the deformed boundary, crease, rounded corners and UVs while
// removing interior vertices that are smaller than a displayed pixel.
function paperSurface(src,[cols,rows],motion=false){
 const step=n=>Math.max(1,Math.floor(n/(motion?24:64)));
 function stops(n){
  const values=[];
  for(let i=0;i<n;i+=(i<5||i>n-7)?1:step(n))values.push(i);
  values.push(n);return values
 }
 const x=stops(cols),y=stops(rows),ids=y.flatMap(j=>x.map(i=>j*(cols+1)+i));
 const geo=new T.BufferGeometry();
 if(motion)geo.sourceIndices=ids;
 for(const kind of ['position','normal','uv','color']){
  const a=src.attributes[kind];if(!a)continue;
  const data=new T.BufferAttribute(new Float32Array(ids.length*a.itemSize),a.itemSize);
  ids.forEach((v,i)=>data.copyAt(i,a,v));
  geo.setAttribute(kind,data)
 }
 const tri=src.index.array,coord=id=>[id%(cols+1),Math.floor(id/(cols+1))];
 const [a,b,c]=[tri[0],tri[1],tri[2]].map(coord);
 const flip=(b[0]-a[0])*(c[1]-a[1])<(b[1]-a[1])*(c[0]-a[0]);
 const index=[];
 for(let j=0;j<y.length-1;j++)for(let i=0;i<x.length-1;i++){
  const p=j*x.length+i,q=p+x.length;
  if(flip)index.push(p,q,p+1,q,q+1,p+1);
  else index.push(p,p+1,q,q,p+1,q+1)
 }
 geo.setIndex(index);
 return geo
}
function reverseSide(geo){
 if(!geo.index)geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
 const a=geo.index.array;
 for(let i=0;i<a.length;i+=3){const tmp=a[i];a[i]=a[i+1];a[i+1]=tmp}
 geo.computeVertexNormals();return geo
}
function repairNormals(geo){
 const attr=geo.attributes.normal,n=new T.Vector3();
 for(let i=0;i<attr.count;i++){
  n.fromBufferAttribute(attr,i);
  if(n.lengthSq()<1e-8)n.set(0,0,1);else n.normalize();
  attr.setXYZ(i,n.x,n.y,n.z)
 }
}

// Bake the current deformed pose, with a clean set of PBR materials.
// This is a static object, so it has no runtime references to the PDF,
// the studio's lights, camera, shaders, controls or availability of WebGL.
function reversePrint(map,face){
 // The reverse uses another printed page, but the opening is cut through
 // both sides of this sheet. Bake its mirrored alpha into the reverse ink.
 if(!face?.userData.cut&&!map?.userData.cut)return map;
 const c=document.createElement('canvas'),source=map?.image||face.image;
 c.width=source.width;c.height=source.height;
 const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
 if(map?.image)ctx.drawImage(source,0,0);
 if(face.userData.cut){
  ctx.globalCompositeOperation='destination-in';ctx.translate(c.width,0);ctx.scale(-1,1);
  ctx.drawImage(face.image,0,0,c.width,c.height)
 }
 const out=new T.CanvasTexture(c);out.colorSpace=T.SRGBColorSpace;out.userData.poseOnly=true;
 return out
}
export function surfaceMesh(obj,settings,verso=false,local=false,src=obj.geometry){
 const m=obj.material;
 if(!src.attributes.position||m.visible===false)return;
 const page=m.uniforms?.ink,thread=obj.name==='Нить · разлёт';
 if(m.isShaderMaterial&&!page&&!thread)return;
 if(obj.name==='Волокна нити')return;
 if(!src.drawRange.count)return;
 const {grid,yarns}=obj.userData;
 const geo=yarns?.length?yarnSurface(yarns):grid?paperSurface(src,grid,local):src.clone();
 const {position,uv}=geo.attributes;
 if(!grid&&!yarns&&src.index&&Number.isFinite(src.drawRange.count)){
  const {start,count}=src.drawRange;if(!count)return;
  geo.setIndex(Array.from(src.index.array.slice(start,start+count)));geo.setDrawRange(0,Infinity)
 }
 geo.clearGroups();
 if(page){
  const u=m.uniforms;
  // The six groups of the printed box use one shader in the player.
  // Bake the reverse side into its own mesh for standard glTF readers.
  const back=src.groups[5];
  if(back&&geo.index){
   const ids=geo.index.array;
   geo.setIndex(Array.from(verso?ids.slice(back.start,back.start+back.count):ids.slice(0,back.start)))
  }
  bendPrint(position,position,uv,u,verso);
  geo.computeVertexNormals()
 }
 // The exporter handles FrontSide and DoubleSide. Flip the back print
 // explicitly; otherwise the reverse ink appears superimposed on the front.
 if(m.side===T.BackSide)reverseSide(geo);
 if(!geo.attributes.normal)geo.computeVertexNormals();
 const u=m.uniforms;
 const map=verso?reversePrint(u.joinSide.value?u.otherHalf.value:u.hasBack.value?u.verso.value:null,page.value):page?.value??m.map;
 const color=m.color?.clone()||u?.paperTint?.value?.clone()||new T.Color(thread?settings.thread:0xffffff);
 const edge=['Срез','Срез листов','Торец страницы','Свободный край'].includes(obj.name);
 if(edge&&settings.design.build.edge!=='paper')color.set(settings.design.build.ink);
 const material=new T.MeshStandardMaterial({color,side:m.side===T.DoubleSide&&!yarns?T.DoubleSide:T.FrontSide,
  roughness:m.roughness??.79,metalness:edge&&settings.design.build.edge==='foil'?.68:m.metalness??0,
  transparent:m.transparent,opacity:m.opacity,alphaTest:page?.value?.userData.cut?.46:m.alphaTest||0,vertexColors:!!(m.vertexColors&&geo.attributes.color)});
 if(uv&&map?.image&&!map.isDataTexture&&map.image.width>1&&map.image.height>1)material.map=map;
 const mesh=new T.Mesh(geo,material);
 mesh.name=obj.name+(verso?' · оборот':'');
 if(!local)geo.applyMatrix4(obj.matrixWorld);
 if(!local&&page&&drapePrint(position,u.cloth?.value))geo.computeVertexNormals();
 repairNormals(geo);
 return mesh
}
export function poseModel(roots,settings,mmPerUnit){
 const model=new T.Group();model.name='Sdvig';
 for(const root of roots){
  if(!root?.visible)continue;
  root.updateWorldMatrix(true,true);
  root.traverseVisible(obj=>{
   if(!obj.isMesh||obj.isInstancedMesh||!obj.geometry)return;
   const node=surfaceMesh(obj,settings);
   if(node)model.add(node);
   if(node&&obj.material.uniforms?.ink)model.add(surfaceMesh(obj,settings,true))
  })
 }
 if(!model.children.length)throw Error('Для экспорта выбери книгу или разлёт.');
 const scale=mmPerUnit/1000;
 model.rotation.x=-Math.PI*.5;model.scale.setScalar(scale);model.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(model,true),centre=bounds.getCenter(new T.Vector3());
 model.position.set(-centre.x,-bounds.min.y,-centre.z);
 model.updateMatrixWorld(true);
 return model
}
export function freeModel(model){
 for(const obj of model.children){
  if(obj.material.map?.userData.poseOnly)obj.material.map.dispose();
  obj.geometry.dispose();obj.material.dispose()
 }
 model.removeFromParent();model.clear()
}
export async function exportModel(model,format){
 const scene=new T.Scene();scene.add(model);scene.updateMatrixWorld(true);
 try{
  if(format==='usdz'){
   // Quick Look culls the back face even for DoubleSide materials.
   for(const node of model.children){
    if(node.material.side!==T.DoubleSide)continue;
    const front=node.geometry,back=reverseSide(front.clone());
    if(!front.index)front.setIndex(Array.from({length:front.attributes.position.count},(_,i)=>i));
    node.geometry=mergeGeometries([front,back]);
    node.material.side=T.FrontSide;front.dispose();back.dispose()
   }
   const exporter=new USDZExporter();
   const bytes=await exporter.parseAsync(scene,{quickLookCompatible:true,maxTextureSize:1536});
   return new Blob([bytes],{type:'model/vnd.usdz+zip'})
  }
  const bytes=await new GLTFExporter().parseAsync(scene,{binary:true,maxTextureSize:2048});
  return new Blob([bytes],{type:'model/gltf-binary'})
 }finally{freeModel(model)}
}
// Only start a camera session from a click inside the viewer. Hit testing
// and rendering stay on the device. The native End Session action exits AR.
let pendingAR;
export function dismissTableAR(){
 pendingAR?.()
}
export function offerTableAR(model,notify){
 dismissTableAR();
 const button=document.createElement('button');button.textContent='Найти стол в AR';
 const cancel=document.createElement('button');cancel.textContent='Отмена';
 const box=document.createElement('div');box.className='guideBar';box.style.zIndex='101';
 box.append(button,cancel);document.body.appendChild(box);
 let closed=false;
 const cleanup=()=>{
  if(closed)return;
  closed=true;
  if(pendingAR===cleanup)pendingAR=null;
  window.removeEventListener('pagehide',cleanup);
  box.remove();freeModel(model)
 };
 pendingAR=cleanup;
 window.addEventListener('pagehide',cleanup,{once:true});
 cancel.onclick=cleanup;
 button.onclick=async()=>{
  if(closed||button.disabled)return;
  button.disabled=cancel.disabled=true;
  button.textContent='Подключение AR…';
  let session,renderer,source,ring,ended=false;
  const clear=()=>{
   if(ended)return;
   ended=true;
   source?.cancel();renderer?.setAnimationLoop(null);
   ring?.material.dispose();ring?.geometry.dispose();renderer?.dispose();cleanup()
  };
  try{
   if(!navigator.xr)throw Error();
   session=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['local-floor']});
   session.addEventListener('end',clear,{once:true});
   if(closed){await session.end();return}
   pendingAR=null;
   box.remove();
   renderer=new T.WebGLRenderer({antialias:true,alpha:true});
   renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');await renderer.xr.setSession(session);
   if(ended)return;
   const viewer=await session.requestReferenceSpace('viewer');
   if(ended)return;
   source=await session.requestHitTestSource({space:viewer});
   if(ended){source.cancel();return}
   const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.01,25);
   const base=new T.Group();base.add(model);base.visible=false;base.matrixAutoUpdate=false;
   ring=new T.Mesh(new T.RingGeometry(.055,.067,46).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xff5532,side:T.DoubleSide}));
   ring.visible=false;ring.matrixAutoUpdate=false;
   const key=new T.DirectionalLight(0xfffbf4,2.1);key.position.set(1,2,-1);
   scene.add(base,ring,key,new T.HemisphereLight(0xffffff,0x9f9b9b,1.8));
   session.addEventListener('select',()=>{
    if(!ring.visible)return;
    base.matrix.copy(ring.matrix);base.matrixWorldNeedsUpdate=true;base.visible=true
   });
   renderer.setAnimationLoop((_,frame)=>{
    if(!frame)return;
    const hit=frame.getHitTestResults(source)[0]?.getPose(renderer.xr.getReferenceSpace());
    ring.visible=!!hit;
    if(hit){ring.matrix.fromArray(hit.transform.matrix);ring.matrixWorldNeedsUpdate=true}
    renderer.render(scene,camera)
   })
  }catch{
   if(ended)return;
   if(session)await session.end().catch(()=>{});
   clear();
   notify('AR недоступен. На iPhone или iPad открой файл USDZ.')
  }
 }
}
