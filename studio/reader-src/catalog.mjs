import {shapes} from './spatial.mjs';
const {sin,cos,PI}=Math;

// Lightweight projections are drawn in a 2D context. A catalog of many
// moving thumbnails never instantiates its own WebGL contexts or PDF copies.
export function previewFlight(kind,t,path,placed){
 const count=22;
 if(Object.hasOwn(shapes,kind)){
  const motion=shapes[kind]({count,w:17,h:11.4,t,spin:t*(kind==='vortex'?-.53:.21),gap:.5,trim:{x:1,y:1},path},1);
  if(kind!=='fabric')return motion;
  return (i,add)=>motion(i,(weight,x,y,z,k)=>{
   const a=x*.68+y*.28-t*1.27,b=y*.94-x*.16+t*.8;
   add(weight,x,y,.72*sin(a)+.32*sin(b),k,.2*cos(a)+.3*cos(b),-.49*cos(a)+.05*cos(b),0)
  })
 }
 return (i,add)=>{
  const u=i/(count-1),x=u-.5,q=i*2.39996;
  if(kind==='wave'){
   const a=u*PI*2.35-t*.66;
   add(1,x*15,2.4*sin(a),4*cos(a),.44,cos(a)*.7,.64,sin(a));return
  }
  if(kind==='tunnel'||kind==='ring'){
   const a=i*PI*2/count+t*.27;
   if(kind==='ring')add(1,6.6*cos(a),2.6*sin(a),7*sin(a),.56,.54,.35*cos(a),0);
   else add(1,4.7*cos(i*.75+t*.56),4.3*sin(i*.75+t*.56),12-u*32,.59,-.34,.46,i*.75+t*.56);
   return
  }
  if(kind==='fan'){
   const a=x*2.3+.36*sin(t*.71);
   add(1,7.7*sin(a),7.7*cos(a)-6,2.75*u,1.21,.31,.05,-a);return
  }
  if(kind==='layers'||kind==='explode'){
   const offset=kind==='explode'?Math.floor(i/5)*1.5+i*.15-4.5:9*x;
   add(1,offset,offset*.76,offset,1.01,-1.06,.22*sin(t*.9),-.26);return
  }
  if(kind==='gallery'){
   const col=i%3-1,row=Math.floor(i/3);
   add(1,col*5.2,.72*col,18+(3.5*(1-cos(t*.45))-row)*7.9,.8,0,-col*.48,0);return
  }
  const opts=kind==='custom'?placed?.[i]:null;
  if(opts){add(1,opts.x,opts.y,opts.z,opts.scale,0,opts.tilt*PI/180,opts.angle*PI/180);return}
  const wander=kind==='gravity'?.67:kind==='table'?.22:0;
  add(1,(i%5-2)*3.1+wander*cos(t+q),(2-Math.floor(i/5))*2.2+wander*sin(t+q),
      wander*3*sin(q+t*.73),.62,wander*cos(q+t),.4*wander*sin(t+i),wander*.32*sin(q-t))
 }
}
