import * as T from 'three';
import {looseHeight,looseThickness} from './stock.mjs';

const {abs,min,max,sin,cos,sqrt}=Math;
const V=T.Vector3;
const half=looseHeight*.5;
const scratch=new V(),offset=new V(),axis=new V(),push=new V();
const baseX=new V(1,0,0),baseY=new V(0,1,0),baseZ=new V(0,0,1);

// Oriented slabs around the curved surface. Fit the chord to the
// gravitational droop so a soft sheet isn't treated as a thick block.
function slab(sheet,index){
 return {sheet,index,center:new V(),axes:[new V(),new V(),new V()],r:[0,0,0],extent:new V(),body:null}
}
function radius(s,dir){
 const {r,axes}=s;
 return r[0]*abs(axes[0].dot(dir))+r[1]*abs(axes[1].dot(dir))+r[2]*abs(axes[2].dot(dir))
}
function fit(a,body){
 const {sheet,axes,center,r,extent}=a,{scale,quaternion}=sheet;
 const u=sheet.material.uniforms,f=u.flexure.value;
 const k=u.curl.value,twist=abs(u.twist.value)*half;
 const angle=Math.atan(.5*f.x*f.w*scale.z/Math.max(scale.x,1e-10));
 axes[0].set(cos(angle),0,sin(angle)).applyQuaternion(quaternion);
 axes[1].copy(baseY).applyQuaternion(quaternion);
 axes[2].crossVectors(axes[0],axes[1]);
 const lift=looseThickness*.55+.002+.27*abs(k)+.51*twist+max(abs(f.y),abs(f.z));
 r[0]=scale.x*cos(angle)+scale.z*abs(sin(angle))*(lift+.635*abs(f.x));r[1]=half*scale.y;
 r[2]=scale.z*(lift+.135*abs(f.x));
 center.set(0,0,scale.z*(.25*k+.375*f.x)).applyQuaternion(quaternion).add(sheet.position);
 extent.set(radius(a,baseX),radius(a,baseY),radius(a,baseZ));
 a.body=body
}
// Minimum displacement along a separating axis. Six face normals and
// nine edge cross products also handle skew, almost edge-on collisions.
// Once a contact is confirmed move both wings to the same side of
// the chosen separating plane. Opposite corrections at a fold can
// otherwise cancel out on the next iteration.
function clearPair(a,b,dir,along,ra,rb){
 let aLo=-ra,aHi=ra,bLo=along-rb,bHi=along+rb;
 const x=a.center.dot(dir);
 for(const n of a.body.slabs)if(n!==a&&n.sheet.visible){
  const y=n.center.dot(dir)-x,r=radius(n,dir);
  aLo=min(aLo,y-r);aHi=max(aHi,y+r)
 }
 for(const n of b.body.slabs)if(n!==b&&n.sheet.visible){
  const y=n.center.dot(dir)-x,r=radius(n,dir);
  bLo=min(bLo,y-r);bHi=max(bHi,y+r)
 }
 const forward=aHi-bLo,back=bHi-aLo;
 return forward<back||forward===back&&a.index<b.index?forward:-back
}
function separate(a,b,whole){
 offset.subVectors(b.center,a.center);
 if(abs(offset.x)>=a.extent.x+b.extent.x||abs(offset.y)>=a.extent.y+b.extent.y||abs(offset.z)>=a.extent.z+b.extent.z)return false;
 let best=Infinity;
 for(let k=0;k<15;k++){
  let dir;
  if(k<6)dir=k<3?a.axes[k]:b.axes[k-3];
  else{
   axis.crossVectors(a.axes[Math.floor((k-6)/3)],b.axes[k%3]);
   const len=axis.lengthSq();
   if(len<1e-10)continue;
   dir=axis.multiplyScalar(1/sqrt(len))
  }
  const along=offset.dot(dir);
  const ra=radius(a,dir),rb=radius(b,dir),penetration=ra+rb-abs(along);
  if(penetration<=1e-6)return false;
  if(penetration>=best)continue;
  const travel=whole?clearPair(a,b,dir,along,ra,rb):(along<0||along===0&&b.index<a.index)?-penetration:penetration;
  if(abs(travel)<best){best=abs(travel);push.copy(dir).multiplyScalar(Math.sign(travel))}
 }
 push.multiplyScalar(best+2e-5);
 return true
}
function move(body,amount){
 body.offset.addScaledVector(push,amount);
 for(const a of body.slabs)a.center.addScaledVector(push,amount)
}
function left(a){return a.center.x-a.extent.x}
function byLeft(a,b){return left(a)-left(b)||a.index-b.index}
export function paperContacts(sheets,rows){
 const faces=sheets.map(slab);
 const bank=list=>list.map((row,i)=>({slabs:row.map(p=>faces[p-1]),index:i,offset:new V(),mass:1}));
 const paired=bank(rows),single=bank(sheets.map((_,i)=>[i+1]));
 const ordered=[];
 // Start from the analytical pose on every frame. This makes seeking and
 // reverse playback independent of the order in which frames were drawn.
 function resolve(sequence,masses,amount){
  const bodies=sequence?paired:single;
  ordered.length=0;
  for(const body of bodies){
   body.offset.set(0,0,0);body.mass=masses[body.index];
   for(const a of body.slabs)if(a.sheet.visible){fit(a,body);ordered.push(a)}
  }
  for(let iter=0;iter<20;iter++){
   ordered.sort(byLeft);
   let changed=false;
   for(let i=0;i<ordered.length;i++){
    const a=ordered[i],A=a.body,right=a.center.x+a.extent.x;
    for(let j=i+1;j<ordered.length;j++){
     const b=ordered[j],B=b.body;
     if(left(b)>right)break;
     if(A===B||!separate(a,b,iter>=3))continue;
     changed=true;
     const share=A.mass/(A.mass+B.mass);
     move(A,share-1);move(B,share)
    }
   }
   if(!changed)break
  }
  for(const body of bodies)for(const a of body.slabs)a.sheet.position.addScaledVector(body.offset,amount);
  return bodies
 }
 // Rank real spatial neighbours instead of page numbers. Contact occlusion
 // is two-sided. A light-facing caster also gets a projected soft shadow.
 const first=new Int32Array(sheets.length),second=new Int32Array(sheets.length);
 const weight=new Float32Array(sheets.length),other=new Float32Array(sheets.length);
 const light=new V();
 function neighbours(sequence,direction,rotation){
  first.fill(-1);second.fill(-1);weight.fill(0);other.fill(0);
  light.copy(direction).applyQuaternion(rotation);
  const bodies=sequence?paired:single;
  for(const body of bodies)for(const a of body.slabs)a.body=body;
  function add(i,j,value){
   if(value>weight[i]){second[i]=first[i];other[i]=weight[i];weight[i]=value;first[i]=j}
   else if(value>other[i]){other[i]=value;second[i]=j}
  }
  for(let i=0;i<sheets.length;i++){
   const a=sheets[i];if(!a.visible)continue;
   for(let j=i+1;j<sheets.length;j++){
    const b=sheets[j];if(!b.visible||faces[i].body===faces[j].body)continue;
    const r=max(a.scale.x,a.scale.y)+max(b.scale.x,b.scale.y);
    scratch.subVectors(b.position,a.position);
    const d=scratch.lengthSq()/(r*r);
    if(d>10)continue;
    const along=scratch.dot(light)/r;
    const gap=max(0,d-.78*along*along);
    const shade=(1-d*.1)/(1+gap);
    add(i,j,shade*(along>0?1:.48));
    add(j,i,shade*(along<0?1:.48))
   }
  }
  return {first,second}
 }
 return {resolve,neighbours}
}
