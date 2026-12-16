import * as T from 'three';
import {looseHeight} from './stock.mjs';

// Polynomial cantilever deflection. Both the value and the derivative
// vanish at the hinge. Only the free corners receive the fourth-order lift.
export function droop(x,y,f){
 if(!f||!f.w)return 0;
 const edge=(.5+.5*x*f.w)**2;
 return f.x*edge+(y>0?f.y:f.z)*edge*edge*(y/(looseHeight*.5))**4
}
// CPU counterpart of the vertex shader. Both picking and the static model
// must see the same creases, rounded corners and world-space cloth as WebGL.
export function bendPrint(source,position,uv,uniforms,verso=false){
 const curl=uniforms.curl.value,twist=uniforms.twist.value;
 for(let i=0;i<source.count;i++){
  const x=source.getX(i),y=source.getY(i),z=source.getZ(i)+droop(x,y,uniforms.flexure?.value),k=curl+twist*y;
  if(uv)uv.setXY(i,(verso?-.5:.5)*x+.5,y/looseHeight+.5);
  if(Math.abs(k)<.0001)position.setXYZ(i,x,y,z);
  else position.setXYZ(i,Math.sin(k*x)/k,y,z+2*Math.sin(k*x*.5)**2/k)
 }
}
export function drapePrint(position,cloth){
 if(!cloth||cloth.x<=.001)return false;
 const {x:amount,y:t}=cloth;
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i);
  position.setZ(i,position.getZ(i)+amount*(.72*Math.sin(x*.68+y*.28-t*1.27)+.32*Math.sin(y*.94-x*.16+t*.8)))
 }
 return true
}

// Read the stencil once per low-resolution proof. Alpha lives in the
// physical front coordinates even if the facing ink is the other half.
const masks=new WeakMap();
function opaque(ink,uv){
 if(!ink?.userData.cut||!ink.image?.getContext)return true;
 const c=ink.image,{width,height}=c;
 let pixels=masks.get(c);
 if(!pixels){
  const data=c.getContext('2d').getImageData(0,0,width,height).data;
  pixels=new Uint8Array(width*height);
  for(let i=0;i<pixels.length;i++)pixels[i]=data[i*4+3];
  masks.set(c,pixels)
 }
 const x=Math.min(width-1,Math.max(0,Math.floor(width*uv.x)));
 const y=Math.min(height-1,Math.max(0,Math.floor(height*(1-uv.y))));
 return pixels[y*width+x]>=118
}

export function printPicker(base,sheets,prints){
 // All sheets use the same box topology. One scratch mesh is enough,
 // and a conservative sphere culls all but the candidates under the ray.
 const geometry=base.clone(),{position,uv}=geometry.attributes;
 const proxy=new T.Mesh(geometry,sheets[0]?.material);
 geometry.deleteAttribute('normal');
 const bounds=geometry.boundingSphere=new T.Sphere(),hits=[];
 const half=looseHeight/2;
 function pick(ray){
  let best=null;
  for(let i=0;i<sheets.length;i++){
   const sheet=sheets[i];
   if(!sheet.visible)continue;
   const {matrixWorld:matrix,scale,material}=sheet;
   const u=material.uniforms,cloth=u.cloth.value;
   const order=material.transparent?sheet.renderOrder:0;
   if(best&&order<best.order)continue;
   const f=u.flexure?.value;
   const bend=(f?Math.abs(f.x)+Math.max(Math.abs(f.y),Math.abs(f.z)):0)+(Math.abs(u.curl.value)+half*Math.abs(u.twist.value))*.5;
   bounds.center.setFromMatrixPosition(matrix);
   bounds.radius=Math.hypot(scale.x,half*scale.y,(bend+.002)*scale.z)+1.04*cloth.x;
   if(!ray.ray.intersectsSphere(bounds))continue;
   if(best&&order===best.order&&bounds.center.distanceTo(ray.ray.origin)>best.distance+bounds.radius)continue;
   bendPrint(sheet.geometry.attributes.position,position,prints[i].userData.cut?uv:null,u);
   position.applyMatrix4(matrix);
   drapePrint(position,cloth);
   hits.length=0;
   proxy.raycast(ray,hits);
   for(const hit of hits){
    if(best&&order===best.order&&best.distance<=hit.distance)continue;
    if(!opaque(prints[i],hit.uv))continue;
    best={object:sheet,distance:hit.distance,order,back:hit.faceIndex*3>=base.groups[5].start}
   }
  }
  return best
 }
 return {pick,dispose:()=>geometry.dispose()}
}
