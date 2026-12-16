import * as T from 'three';

// Clip the original triangles, interpolating their UVs and vertex colours.
// Moving the four corner vertices of the print would stretch its artwork.
function trim(source,side,radius,edge){
 source.computeBoundingBox();
 const {min,max}=source.boundingBox;
 const end=side<0?-min.x:max.x,head=Math.max(max.y,-min.y);
 const attrs=Object.entries(source.attributes),width=attrs.reduce((n,[,a])=>n+a.itemSize,0);
 const points=Array.from({length:source.attributes.position.count},(_,i)=>attrs.flatMap(([,a])=>Array.from({length:a.itemSize},(_,j)=>a.getComponent(i,j))));
 const corners=[-1,1].map(sign=>Array.from({length:14},(_,k)=>{
  const t=k*Math.PI/26,nx=Math.cos(t)*side,ny=Math.sin(t)*sign;
  const x=side*(end-radius)+nx*radius,y=sign*(head-radius)+ny*radius;
  return {x,y,nx,ny,d:nx*x+ny*y}
 }));
 const indices=source.index?.array||points.map((_,i)=>i),output=[];
 for(let i=0;i<indices.length;i+=3){
  let poly=[points[indices[i]],points[indices[i+1]],points[indices[i+2]]];
  for(const arc of corners)for(const {nx,ny,d} of arc){
   if(!poly.length)break;
   const distance=a=>nx*a[0]+ny*a[1]-d;
   if(poly.every(a=>distance(a)<1e-7))continue;
   const next=[];
   for(let j=0;j<poly.length;j++){
    const a=poly[j],b=poly[(j+1)%poly.length],p=distance(a),q=distance(b);
    if(p<=0)next.push(a);
    if((p>0)!==(q>0))next.push(a.map((x,k)=>x+(b[k]-x)*p/(p-q)))
   }
   poly=next
  }
  for(let j=1;j<poly.length-1;j++)output.push(poly[0],poly[j],poly[j+1])
 }
 // Finish the exposed curved sides. A pastedown spans both covers in
 // the source mesh, so skip its wall across the depth of the book.
 if((edge||max.z-min.z<.05)&&max.z-min.z>.0001){
  const at=(p,z)=>attrs.flatMap(([k,a])=>k==='position'?[p.x,p.y,z]:k==='normal'?[p.nx,p.ny,0]:k==='uv'?[p.x,p.y]:Array(a.itemSize).fill(.92));
  for(const arc of corners)for(let i=1;i<arc.length;i++){
   const a=arc[i-1],b=arc[i];
   output.push(at(a,min.z),at(b,min.z),at(a,max.z),at(a,max.z),at(b,min.z),at(b,max.z))
  }
 }
 if(!output.length||output[0].length!==width)return source;
 const g=new T.BufferGeometry();
 let cursor=0;
 for(const [key,a] of attrs){
  const data=new Float32Array(output.length*a.itemSize);
  for(let i=0;i<output.length;i++)for(let j=0;j<a.itemSize;j++)data[i*a.itemSize+j]=output[i][cursor+j];
  g.setAttribute(key,new T.BufferAttribute(data,a.itemSize));cursor+=a.itemSize
 }
 g.normalizeNormals();return g
}
export function boardCorners(open,closed){
 const layers=[...open.children,...closed.children].filter(o=>['Полотно','Форзац','Картон','Печать','Срез'].includes(o.name)).map(o=>({o,source:o.geometry,r:0}));
 return b=>{
  for(const layer of layers){
   const {o,source}=layer,edge=o.name==='Срез';
   const radius=(edge?b.corner:b.board)*.0032;
   if(radius===layer.r)continue;
   if(o.geometry!==source)o.geometry.dispose();
   o.geometry=radius?trim(source,o.userData.board||1,radius,edge):source;
   layer.r=radius
  }
 }
}
// A continuous square-to-quarter-circle map. The cut is performed in
// material coordinates before the sheet thickness and perimeter are built.
export function cornerScale(x,y,r){
 if(!r||x>=r||y>=r)return 0;
 const a=r-x,b=r-y;
 return 1-Math.max(a,b)/Math.hypot(a,b)
}

// Preserve the six face groups of the box so it keeps a printable back
// in the GLB and USDZ files. Concentrate grid lines along the cut edge.
export function looseCorners(source,side,radius,height){
 const geo=source.clone(),p=geo.attributes.position;
 const half=height/2;
 for(let i=0;i<p.count;i++){
  const x=Math.sin(p.getX(i)*Math.PI/2),y=half*Math.sin(p.getY(i)*Math.PI/height);
  const a=1-side*x,b=half-Math.abs(y),f=cornerScale(a,b,radius);
  p.setXY(i,x-side*(radius-a)*f,y-Math.sign(y)*(radius-b)*f)
 }
 geo.computeBoundingBox();geo.computeBoundingSphere();
 return geo
}
