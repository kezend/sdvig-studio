import * as T from 'three';
import {looseHeight} from './stock.mjs';
import {bendPrint,drapePrint} from './print-surface.js';

// Sample the middle surface. A shared fold or touching corners are valid.
// Crossing an adjacent face with the interior of a free edge is not.
const columns=5,rows=2,stride=columns+1;
const sheet=new T.PlaneGeometry(2,looseHeight,columns,rows);
const source=sheet.attributes.position;
const position=new T.BufferAttribute(new Float64Array(source.array.length),3);
const triangles=[],edges=[];
for(let i=0;i<sheet.index.count;i+=3)triangles.push(Array.from(sheet.index.array.subarray(i,i+3)));
for(let i=0;i<columns;i++)for(const start of [0,rows*stride])edges.push([start+i,start+i+1]);
for(let i=0;i<rows*stride;i+=stride)for(const start of [0,columns])edges.push([start+i,start+i+stride]);

function sample(mesh,spread){
 const u=mesh.material.uniforms;
 bendPrint(source,position,null,u);
 position.applyMatrix4(mesh.matrixWorld);
 drapePrint(position,u.cloth.value);
 const points=Array.from({length:position.count},(_,i)=>new T.Vector3().fromBufferAttribute(position,i));
 const bounds=new T.Box3().setFromPoints(points);
 // Reject separated tilted planes before running the edge tests.
 const normal=new T.Vector3(0,0,1).transformDirection(mesh.matrixWorld);
 const projection=points.map(p=>normal.dot(p));
 const lo=Math.min(...projection),hi=Math.max(...projection);
 const separate=b=>b.points.every(p=>normal.dot(p)>hi+1e-6)||b.points.every(p=>normal.dot(p)<lo-1e-6);
 return {points,bounds,separate,spread,page:mesh.userData.page}
}

const ray=new T.Ray(),hit=new T.Vector3(),face=new T.Plane();
function crosses(a,b){
 for(const [i,j] of edges){
  const start=a.points[i],end=a.points[j];
  ray.origin.copy(start);ray.direction.subVectors(end,start).normalize();
  for(const [x,y,z] of triangles){
   const u=b.points[x],v=b.points[y],w=b.points[z];
   face.setFromCoplanarPoints(u,v,w);
   const from=face.distanceToPoint(start),to=face.distanceToPoint(end);
   // Ignore parallel edges and exact seams on the concertina and cloth.
   if(from*to>=0||Math.min(Math.abs(from),Math.abs(to))<1e-6)continue;
   if(ray.intersectTriangle(u,v,w,false,hit))return true
  }
 }
 return false
}


export function surfacesOf(prints){
 return prints.flatMap((pair,i)=>pair.filter(mesh=>mesh.visible).map(mesh=>sample(mesh,i)))
}
export function findIntersections(surfaces,limit=24){
 const pairs=[];
 surfaces.sort((a,b)=>a.bounds.min.x-b.bounds.min.x);
 for(let i=0;i<surfaces.length;i++){
  const a=surfaces[i];
  for(let j=i+1;j<surfaces.length;j++){
   const b=surfaces[j];
   if(b.bounds.min.x>a.bounds.max.x)break;
   if(a.spread===b.spread||!a.bounds.intersectsBox(b.bounds)||a.separate(b)||b.separate(a))continue;
   if(crosses(a,b)||crosses(b,a)){
    pairs.push(a.page<b.page?[a.page,b.page]:[b.page,a.page]);
    if(pairs.length>=limit)return pairs
   }
  }
 }
 return pairs
}
// Project the actual sheet edges, including any view offset and the
// physical camera. A screen overlap is not a 3D intersection.
function borders(points,matrix){
 let outside=63,cut=0;
 for(const p of points){
  const q=probe.set(p.x,p.y,p.z,1).applyMatrix4(matrix);
  const w=q.w*1.001;
  const code=(q.x<-w?1:0)|(q.x>w?2:0)|(q.y<-w?4:0)|(q.y>w?8:0)|(q.z<-q.w?16:0)|(q.z>q.w?32:0);
  outside&=code;cut|=code;
  if(cut&&!outside)return 'crop'
 }
 return outside?'out':cut?'crop':null
}
const probe=new T.Vector4(),point=new T.Vector3(),vp=new T.Matrix4(),mvp=new T.Matrix4();
function* edgePoints(mesh){
 const {position:p}=mesh.geometry.attributes;
 if(mesh.userData.grid){
  const [nx,ny]=mesh.userData.grid;
  for(let i=0;i<=nx;i++){
   yield point.fromBufferAttribute(p,i);yield point.fromBufferAttribute(p,ny*(nx+1)+i)
  }
  for(let j=1;j<ny;j++){
   yield point.fromBufferAttribute(p,j*(nx+1));yield point.fromBufferAttribute(p,j*(nx+1)+nx)
  }
 }else{
  const step=Math.max(1,Math.floor(p.count/2000));
  for(let i=0;i<p.count;i+=step)yield point.fromBufferAttribute(p,i)
 }
}
export function inspectFrame({camera,prints,roots,cover}){
 const crop=new Set(),out=new Set();
 const classify=(k,p)=>{if(k==='crop')crop.add(p);else if(k==='out')out.add(p)};
 camera.updateMatrixWorld(true);
 vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 let collisions=[];
 if(prints){
  const surfaces=surfacesOf(prints);
  for(const s of surfaces)classify(borders(s.points,vp),s.page);
  collisions=findIntersections(surfaces)
 }else{
  for(const root of roots)if(root?.visible)root.traverseVisible(mesh=>{
   if(!mesh.isMesh||!mesh.geometry?.attributes.position||!mesh.material?.visible||mesh.material.side===T.BackSide)return;
   // The cover texture remains attached to the underside of the open book.
   // It must not be reported as page 1 of every enlarged interior spread.
   if(mesh.name==='Печать'&&!cover)return;
   const page=mesh.material.map?.userData?.page;
   if(!page&&!mesh.userData.grid&&!mesh.userData.cover)return;
   if(!page&&mesh.name==='Свободный край')return;
   mvp.multiplyMatrices(vp,mesh.matrixWorld);
   classify(borders(edgePoints(mesh),mvp),page||'блок')
  })
 }
 return {crop:[...crop],out:[...out].filter(p=>!crop.has(p)),collisions}
}
