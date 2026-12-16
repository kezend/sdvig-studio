import * as T from 'three';
import {ease} from './performance.mjs';
import {papers,finishes} from '../lib/design.mjs';

const blend=(a,b,t)=>a+(b-a)*t;
const colour=(a,b,v)=>'#'+new T.Color(a).lerp(new T.Color(b),v).getHexString();
export function appearance(base,g,background){
 if(!g)return base;
 const d=base.design,room=d.stage;
 const binding=g.binding?colour(base.binding,g.binding,g.cover):base.binding;
 const bindingType=g.type&&g.cover>=.5?g.type:base.bindingType;
 const changes=g.ground&&g.environment>=.5?g.ground:room.ground;
 const from=room.sky==='stock'?(background??0):room.color;
 const stage={...room,ground:changes,sky:g.tint?'color':room.sky,color:g.tint?colour(from,g.tint,g.environment):room.color};
 const spread=g.scatter>=0?blend(d.scatter,g.scatter,g.environment):d.scatter;
 return {...base,binding,bindingType,design:{...d,stage,scatter:Math.min(100,spread+g.beat*17)}}
}
export function gradeMaterial(settings,g,state){
 const {foil,paperTint,stock,paperMaterials,trimMaterials,clothMaterials}=state;
 const d=settings.design,start=papers[settings.paper],end=papers[g?.paper]||start;
 const amount=g?.material||0;
 const mix=(a,b)=>blend(a,b,amount);
 stock.value.set(mix(start.shimmer,end.shimmer),mix(start.roughness,end.roughness),mix(start.tooth,end.tooth));
 paperTint.value.setHex(start.color).lerp(new T.Color(end.color),amount);
 for(const mat of paperMaterials){
  if(mat.map?.userData.leaf?.paper)continue;
  mat.color.copy(paperTint.value);mat.userData.sheetStock.value.copy(stock.value);
  mat.bumpScale=.00016*stock.value.z
 }
 for(const mat of trimMaterials)mat.color.copy(paperTint.value).multiplyScalar(.978);
 for(const mat of clothMaterials)mat.color.set(settings.binding);
 const change=g?.finish&&g.finish!==d.finish;
 const mode=change&&amount>=.5?g.finish:d.finish;
 foil.value.x=Object.keys(finishes).indexOf(mode);
 foil.value.y=d.strength/100*(change?Math.abs(1-2*amount):1)
}
export function filming(camera,focal,field,o){
 const lens=o.optics;
 if(!lens||o.manual)return focal;
 const {lensTime=0,sceneTime=0}=o;
 const aim=field?.group.visible&&lens.focusA?field.locate(lens.focusA):null;
 if(aim){
  const next=field.locate(lens.focusB||lens.focusA);
  if(next)aim.lerp(next,ease((lensTime-.12)/.76));
  if(lens.follow){
   camera.position.add(aim.clone().sub(focal));
   camera.clearViewOffset();camera.lookAt(aim)
  }
  focal=aim
 }
 if(lens.focal&&!o.rig){
  // Dolly with the focal length. A 100 mm shot retains framing while
  // compressing depth and a wide lens reveals more of the environment.
  const scale=lens.focal/54.12;
  const centre=lens.follow&&aim?focal:o.target;
  const relative=camera.position.clone().sub(centre).multiplyScalar(scale);
  camera.position.copy(centre).add(relative);camera.zoom*=scale
 }
 if(lens.move==='orbit'&&!o.rig){
  const orbit=2*Math.PI*lensTime;
  const axis=new T.Vector3(0,0,1);
  const rel=camera.position.clone().sub(focal);
  if(field?.group.visible){
   axis.set(0,1,0);
   camera.up.set(0,1,0)
  }else if(Math.hypot(rel.x,rel.y)<.13*rel.length()){
   rel.applyAxisAngle(new T.Vector3(1,0,0),.63);camera.up.set(0,0,1)
  }
  camera.position.copy(rel.applyAxisAngle(axis,orbit)).add(focal);
  camera.up.applyAxisAngle(axis,orbit);camera.lookAt(focal)
 }
 if(lens.hand){
  const shake=(a,b)=>lens.hand*.00013*(Math.sin(a*sceneTime)+.38*Math.sin(b*sceneTime+1.6));
  camera.rotateX(shake(2.84,8.95));camera.rotateY(shake(1.87,10.42));camera.rotateZ(shake(1.24,6.15)*.63)
 }
 return focal
}
