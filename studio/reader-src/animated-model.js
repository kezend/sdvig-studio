import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {surfaceMesh} from './model.js';
import {looseCorners} from './rounding.js';
import {looseHeight,looseThickness} from './stock.mjs';
import {bendPrint,drapePrint} from './print-surface.js';

const v=new T.Vector3(),q=new T.Quaternion(),scale=new T.Vector3(),inverse=new T.Matrix4();
const tick=()=>new Promise(r=>setTimeout(r,0));
const unit=new T.Vector3(1,1,1);
function motion(node){
 const times=[],positions=[],rotations=[],scales=[];
 const previous=new T.Quaternion();
 function sample(t,p,rotation,s){
  times.push(t);positions.push(p.x,p.y,p.z);
  const sign=previous.dot(rotation)<0?-1:1;
  previous.set(sign*rotation.x,sign*rotation.y,sign*rotation.z,sign*rotation.w);
  rotations.push(previous.x,previous.y,previous.z,previous.w);
  scales.push(s.x,s.y,s.z)
 }
 function addTracks(tracks,always=false){
  node.position.fromArray(positions);node.quaternion.fromArray(rotations);node.scale.fromArray(scales);
  for(const [name,values,stride] of [['position',positions,3],['quaternion',rotations,4],['scale',scales,3]]){
   const varying=values.some((x,i)=>Math.abs(x-values[i%stride])>1e-6);
   if(!varying&&!(always&&name==='position'))continue;
   const Clip=stride===4?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
   tracks.push(new Clip(node.uuid+'.'+name,times,values))
  }
 }
 return {node,sample,addTracks}
}
// Rigid transforms have a high sample rate. Bake only the changing local
// shape as sparse key poses, using one-hot weights for linear interpolation.
function shapes(mesh,source,proxy){
 const geometry=mesh.geometry,base=geometry.attributes.position;
 const times=[],keys=[],normals=[],targets=[];
 const page=source.material.uniforms?.ink;
 const map=geometry.sourceIndices;
 let version=-1;
 function record(t){
  const pos=source.geometry.attributes.position;
  if(!page&&version===pos.version)return;
  version=pos.version;
  const attr=base.clone();
  if(page){
   const u=source.material.uniforms;
   bendPrint(proxy.attributes.position,attr,null,u);
   if(u.cloth.value.x>.001){
    attr.applyMatrix4(source.matrixWorld);drapePrint(attr,u.cloth.value);
    attr.applyMatrix4(inverse.copy(source.matrixWorld).invert())
   }
  }else if(map){map.forEach((v,i)=>attr.copyAt(i,pos,v))}
  else if(pos.count===attr.count)attr.copyArray(pos.array);
  else return;
  const differs=(a,b)=>a.array.some((value,j)=>Math.abs(value-b.array[j])>1e-5);
  times.push(t);
  if(!differs(attr,base)){keys.push(-1);return}
  if(targets.length&&!differs(attr,targets.at(-1))){keys.push(targets.length-1);return}
  const draft=new T.BufferGeometry();
  draft.setIndex(geometry.index);draft.setAttribute('position',attr);
  draft.computeVertexNormals();
  // glTF stores deltas. Unused vertices on the reverse have zero normals
  // and do not participate in the drawn triangles.
  keys.push(targets.length);targets.push(attr);normals.push(draft.attributes.normal);
  draft.dispose()
 }
 function finish(tracks){
  if(!targets.length)return;
  geometry.morphAttributes.position=targets;
  geometry.morphAttributes.normal=normals;
  mesh.updateMorphTargets();
  const values=keys.flatMap(k=>targets.map((_,j)=>Number(j===k)));
  tracks.push(new T.NumberKeyframeTrack(mesh.uuid+'.morphTargetInfluences',times,values))
 }
 return {record,finish}
}
function keyNode(object,settings,proxy){
 const printed=object.material.uniforms?.ink;
 const node=new T.Group();node.name=object.name||'Деталь';
 const keys=motion(node),bends=[];
 for(const back of printed?[false,true]:[false]){
  const mesh=surfaceMesh(object,settings,back,true,proxy);
  if(!mesh)return;
  node.add(mesh);
  if(printed||object.userData.grid||object.name==='Нить · разлёт'||object.name==='Торец страницы'||object.name==='Срез листов'){
   bends.push(shapes(mesh,object,proxy))
  }
 }
 return {node,keys,bends,object,active:false}
}
// glTF has no standard visibility channel. Hide inactive pieces by taking
// their scale to zero immediately either side of the change in visibility.
function updateNode(entry,t,active,record,step){
 const {object,keys,bends}=entry;
 object.matrixWorld.decompose(v,q,scale);q.normalize();
 const edge=Math.max(0,t-step*.001);
 if(active){
  if(!entry.active&&t>0){
   if(!entry.seen)keys.sample(0,v,q,zero);
   keys.sample(edge,v,q,zero)
  }
  keys.sample(t,v,q,scale);
  if(record||!entry.active)for(const bend of bends)bend.record(t);
  entry.seen=true
 }else if(entry.active){
  keys.sample(edge,v,q,scale);keys.sample(t,v,q,zero)
 }
 entry.active=active
}
const zero=new T.Vector3();
function setCamera(track,camera,focus,metres,world,t){
 // Keep a standard glTF perspective lens. Convert optical zoom and
 // off-centre framing to a dolly at the focus distance.
 const dir=v.subVectors(camera.position,focus);
 const distance=dir.length()/camera.zoom;
 dir.multiplyScalar(1/camera.zoom).add(focus);
 const view=camera.view;
 if(view?.enabled){
  const h=distance*2*Math.tan(camera.fov*Math.PI/360);
  dir.add(new T.Vector3(view.offsetX/view.fullWidth*h*camera.aspect,-view.offsetY/view.fullHeight*h,0).applyQuaternion(camera.quaternion))
 }
 dir.applyQuaternion(world).multiplyScalar(metres);
 q.multiplyQuaternions(world,camera.quaternion).normalize();
 track.sample(t,dir,q,unit)
}
export async function animatedModel({scene=0,ratio='16:9'},space,run,render,send,guard,height){
 if(!Number.isInteger(scene)||scene<0||scene>=run.times.length-1)throw Error('Выбери сцену для 3D-модели.');
 const [w,h]=ratio==='9:16'?[216,384]:ratio==='1:1'?[288,288]:[384,216];
 const start=run.times[scene],duration=run.times[scene+1]-start;
 const title='Sdvig · '+(scene+1);
 const stage=new T.Scene(),group=new T.Group(),lens=new T.PerspectiveCamera(25,w/h,.001,100);
 group.name=title;group.rotation.x=-Math.PI*.5;lens.name='StudioCamera';
 stage.add(group,lens);
 const cameraTrack=motion(lens),tracks=[],nodes=new Map();
 const samples=Math.ceil(duration*16);
 const base=new T.BoxGeometry(2,looseHeight,looseThickness,12,8,1);
 const proxies=new Map();
 let maxTextureSize=1536;
 try{
  for(let i=0;i<=samples;i++){
   guard();
   const t=duration*i/samples;
   await render(start+Math.min(t,duration-.00001),w,h,()=>{
    const {roots,mmPerUnit,camera,focusPoint,settings,prints}=space.capture(height);
    if(prints)maxTextureSize=768;
    const metres=mmPerUnit*.001;group.scale.setScalar(metres);
    setCamera(cameraTrack,camera,focusPoint,metres,group.quaternion,t);
    const active=new Set(),poses=prints?8:16;
    const record=i===0||Math.floor(i*poses/samples)!==Math.floor((i-1)*poses/samples);
    for(const root of roots)root.traverseVisible(obj=>{
     if(!obj.isMesh||obj.isInstancedMesh||!obj.geometry||!obj.material.visible||obj.name==='Волокна нити')return;
     const ink=obj.material.uniforms?.ink;
     if(obj.material.isShaderMaterial&&!ink&&obj.name!=='Нить · разлёт')return;
     const id=obj.uuid+'-'+(obj.material.map?.uuid||'');
     let entry=nodes.get(id);
     if(!entry){
      let proxy;
      if(ink){
       const side=obj.material.uniforms.joinSide.value||1;
       const radius=settings.design.build.corner*.0032;
       if(!proxies.has(side))proxies.set(side,radius?looseCorners(base,side,radius,looseHeight):base);
       proxy=proxies.get(side)
      }
      entry=keyNode(obj,settings,proxy);
      if(!entry)return;
      nodes.set(id,entry);group.add(entry.node)
     }
     active.add(entry)
    });
    for(const entry of nodes.values())updateNode(entry,t,active.has(entry),record,duration/samples)
   },true);
   if(i%3===0){send({progress:Math.floor(78*i/samples),step:'Движение · '+(i+1)+' / '+(samples+1)});await tick()}
  }
  guard();
  if(!nodes.size)throw Error('Сцена не содержит доступных поверхностей.');
  cameraTrack.addTracks(tracks,true);
  for(const {keys,bends} of nodes.values()){
   keys.addTracks(tracks);
   for(const bend of bends)bend.finish(tracks)
  }
  stage.updateMatrixWorld(true);
  send({progress:82,step:'Упаковка GLB'});
  await tick();guard();
  const clip=new T.AnimationClip(title,duration,tracks);
  const result=await new GLTFExporter().parseAsync(stage,{binary:true,animations:[clip],maxTextureSize});
  guard();
  if(!result.byteLength)throw Error('Не удалось упаковать GLB.');
  return new Blob([result],{type:'model/gltf-binary'})
 }finally{
  group.traverse(mesh=>{
   if(!mesh.isMesh)return;
   if(mesh.material.map?.userData.poseOnly)mesh.material.map.dispose();
   mesh.geometry.dispose();mesh.material.dispose()
  });
  for(const geo of new Set([base,...proxies.values()]))geo.dispose();
  stage.clear()
 }
}
