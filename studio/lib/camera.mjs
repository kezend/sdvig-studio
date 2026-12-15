// Scene times are fractional. Retiming a scene never moves a key out of range.
export const curves={smooth:'Плавно',linear:'Линейно',arc:'По орбите',in:'С разгоном',out:'С замедлением',hold:'Ступень'};
export const maxKeys=20;
const number=(n,min,max,base=0)=>Number.isFinite(n)?Number(Math.min(max,Math.max(min,n)).toFixed(5)):base;
export const add=(a,b)=>a.map((v,i)=>v+b[i]);
export const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export const scale=(a,k)=>a.map(x=>x*k);
export const unit=a=>scale(a,1/(Math.hypot(...a)||1));
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0);
const vector=(v,def)=>def.map((x,i)=>number(v?.[i],-68,68,x));
export function keyframe(k={}){
 const t=vector(k.t,[0,0,0]),p=vector(k.p,[0,0,8]);
 if(Math.hypot(...sub(p,t))<.09)p[2]=t[2]+(t[2]>0?-.1:.1);
 return {at:number(k.at,0,1),p,t,r:number(k.r,-1080,1080),f:number(k.f,9,450,45),aspect:number(k.aspect,.2,6,1.42),
  curve:typeof k.curve==='string'&&Object.hasOwn(curves,k.curve)?k.curve:'smooth'}
}
export function cameraKeys(v){
 const unique=new Map();
 if(Array.isArray(v))for(const item of v.slice(0,maxKeys)){
  if(!item||!Array.isArray(item.p)||!Array.isArray(item.t)||!Number.isFinite(item.at))continue;
  const key=keyframe(item);unique.set(key.at,key)
 }
 return Array.from(unique.values()).sort((a,b)=>a.at-b.at)
}
// Shape-preserving Hermite slopes keep the camera within each keyed interval.
function tangent(p,x,y,h0,h1){
 if(!(h0>0&&h1>0))return 0;
 const a=(x-p)/h0,b=(y-x)/h1;
 return a*b<=0?0:3*(h0+h1)/((2*h1+h0)/a+(2*h0+h1)/b)
}
function orbit(a,b,u){
 const l=Math.hypot(...a),h=Math.hypot(...b),x=unit(a),y=unit(b);
 const c=Math.min(1,Math.max(-1,dot(x,y))),angle=Math.acos(c);
 let side=sub(y,scale(x,c));
 if(Math.hypot(...side)<1e-7)side=cross(x,Math.abs(x[1])<.9?[0,1,0]:[1,0,0]);
 return scale(add(scale(x,Math.cos(u*angle)),scale(unit(side),Math.sin(u*angle))),l+(h-l)*u)
}
export function sampleCamera(keys,at){
 if(!keys?.length)return null;
 const j=keys.findIndex(k=>k.at>at);
 if(j<=0)return {...keys[j===0?0:keys.length-1],at};
 const a=keys[j-1],b=keys[j],p=keys[j-2]||a,n=keys[j+1]||b;
 const h=b.at-a.at,u=(at-a.at)/h;
 if(a.curve==='hold')return {...a,at};
 const ease=u*u*(3-2*u);
 const alpha=a.curve==='linear'?u:a.curve==='in'?u*u:a.curve==='out'?1-(1-u)**2:ease;
 const mix=(l,x,y,r)=>{
  const base=x+(y-x)*alpha;
  if(a.curve!=='smooth')return base;
  const m0=p.curve==='smooth'?tangent(l,x,y,a.at-p.at,h):0;
  const m1=b.curve==='smooth'?tangent(x,y,r,h,n.at-b.at):0;
  return base+h*(m0*u*(u-1)**2+m1*u*u*(u-1))
 };
 const vec=k=>a[k].map((x,i)=>mix(p[k][i],x,b[k][i],n[k][i]));
 const t=vec('t');
 let pos=vec('p');
 if(a.curve==='arc'||Math.hypot(...sub(pos,t))<.08)pos=add(t,orbit(sub(a.p,a.t),sub(b.p,b.t),alpha));
 return {at,t,p:pos,r:mix(p.r,a.r,b.r,n.r),f:mix(p.f,a.f,b.f,n.f),aspect:mix(p.aspect,a.aspect,b.aspect,n.aspect),curve:a.curve}
}
// Fit the whole authored frame when moving between landscape and portrait.
export function rigZoom(k,fov,aspect){
 return k.f*Math.tan(fov*Math.PI/360)/12*Math.min(1,aspect/(k.aspect||aspect))
}
export function basis(k){
 const direction=unit(sub(k.t,k.p));
 const right=unit(cross(direction,Math.abs(direction[1])>.999999?[0,0,1]:[0,1,0]));
 const up=cross(right,direction),a=k.r*Math.PI/180;
 return {direction,right:add(scale(right,Math.cos(a)),scale(up,Math.sin(a))),up:sub(scale(up,Math.cos(a)),scale(right,Math.sin(a)))}
}
export function moveCamera(k,tool,dx,dy){
 const {right,up,direction}=basis(k),range=Math.hypot(...sub(k.p,k.t));
 const pan=add(scale(right,-dx*range*24/k.f),scale(up,dy*range*24/k.f));
 const distance=Math.min(62,Math.max(.18,range*Math.exp(dy*2.9)));
 const offset=sub(k.p,k.t);
 const spin=(v,ax,a)=>add(add(scale(v,Math.cos(a)),scale(cross(ax,v),Math.sin(a))),scale(ax,dot(ax,v)*(1-Math.cos(a))));
 let p=k.p,t=k.t,r=k.r,f=k.f;
 if(tool==='orbit')p=add(t,spin(spin(offset,up,-dx*3.4),right,-dy*3.4));
 if(tool==='pan'){p=add(p,pan);t=add(t,pan)}
 if(tool==='aim')t=sub(t,pan);
 if(tool==='travel')p=sub(t,scale(direction,distance));
 if(tool==='roll')r+=dx*240;
 if(tool==='lens')f*=Math.exp(-dy*2);
 return keyframe({...k,p,t,r,f})
}
