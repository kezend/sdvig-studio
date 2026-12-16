import {looseHeight} from './stock.mjs';
import {ease,shortArc} from './performance.mjs';

const {sin,cos,PI,max,min,sqrt,ceil,round,exp,abs,hypot}=Math;
const tau=2*PI;
const fract=x=>x-Math.floor(x);
const rand=(i,k=0)=>fract(sin(63.164*i+71.19*k+1.539)*43758.5453);
const frac=(n,count)=>count<2?.5:n/(count-1);

// atan2 wraps at ±π. A 2π jump is invisible after arrival but becomes
// a half turn in the middle of a 50/50 morph. Follow the analytic phase
// and subtract whole turns only at the reference time of the transition.
const unroll=(angle,phase,start)=>angle+tau*(round((phase-angle)/tau)-round(start/tau));
// A cycling sheet disappears before it re-enters. During a morph it
// also has a contribution from another pose, so taper the wrapping
// term alone on both sides of the discontinuity.
const cycleWeight=(weight,exposure,edge)=>exposure>=1?weight:weight*ease(edge/(1-exposure));

// The point returned by each motion is the hinge of a complete spread.
// Euler angles follow the local X, then Y, then Z convention of scatter.
function dna({count,w,h,t,gap},weight){
 const levels=ceil(count/2),wide=w>h*1.1;
 const run=(wide?w:h)*(.6+.25*gap),r=(wide?h:w)*(.21+.08*gap)*min(1,.72+count*.08);
 const turns=min(3.75,max(.44,levels/12));
 // The opposite strand can be the nearest neighbour half a turn away.
 // A spread fits inside a sphere with radius sqrt(2² + 1.415²) * size.
 let size=min(run/levels*.65,r*.40,(wide?w:h)*.11,1.3);
 for(let i=1;i<levels&&run*i/(levels-1)<size*4.94;i++){
  const arc=PI*turns*i/(levels-1);
  const chord=2*r*min(abs(sin(arc)),abs(cos(arc)));
  size=min(size,hypot(run*i/(levels-1),chord)/4.94)
 }
 return (n,add)=>{
  const u=frac(n>>1,levels),a=u*tau*turns+PI*(n%2)+t*.75;
  const z=r*sin(a),x=r*cos(a),y=(u-.5)*run;
  add(weight,wide?y:x,wide?-x:y,z,size,-.22,.7*cos(a),wide?-.36:1.16,.11)
 }
}
function mobius({count,w,h,t,ref=t,gap,trim},weight){
 const r=min(max(w,h)*.338,min(w,h)*.44)*(.76+.26*gap);
 const strips=max(1,round(sqrt(count/8))),cols=ceil(count/strips);
 const size=min(1.25,2*r*sin(PI/max(3,cols))*.236/trim.x,r*.84/(looseHeight*strips*trim.y));
 const upright=w<h;
 const pitch=-.88+.12*sin(t*.4);
 // The long edge is tangent to the ring. A half twist exchanges the
 // two sides of the band on completion of one entire lap.
 return (n,add)=>{
  const u=tau*Math.floor(n/strips)/cols,a=u+t*.21;
  const offset=(n%strips-(strips-1)*.5)*size*2.83*trim.y;
  const twist=.5*(u+.48*t)+.26-tau*round((.5*(u+.48*ref)+.26)/tau);
  const c=cos(a),s=sin(a),p=cos(pitch),q=sin(pitch);
  const x=(r-offset*cos(twist))*c,y=(r-offset*cos(twist))*s,z=offset*sin(twist);
  const rx=Math.atan2(-q*s,p)+twist;
  const ry=Math.asin(-q*c);
  const rz=unroll(Math.atan2(p*c,-s),a+PI/2,u+ref*.21+PI/2);
  // Project the unrolled radius onto the frame around the tangent.
  const Y=y*p-z*q;
  add(weight,upright?-Y:x,upright?x:Y,y*q+z*p,size,rx,ry,rz+(upright?PI/2:0),0)
 }
}
// Assign consecutive folios to the same ring. The outer rings receive
// more paper, in proportion to their circumference. No empty slots are
// reserved for a short book or for the incomplete final spread.
function bands(count,lanes,core){
 let first=0;
 const total=lanes*(lanes+1)*.5+lanes*core;
 const rows=Array.from({length:lanes},(_,j)=>{
  const next=round(count*((j+1)*(j+2)*.5+(j+1)*core)/total);
  const row={first,last:next,index:j,count:next-first};
  first=next;return row
 });
 return n=>rows.find(r=>n<r.last)
}
function petals({count,w,h,t,gap,trim},weight){
 const rings=max(1,round(sqrt(count/4.5))),outer=min(w,h)*(.4+.092*gap);
 const lane=bands(count,rings,.4);
 return (n,add)=>{
  const {first,index,count:total}=lane(n),u=(index+1)/rings;
  const a=shortArc(tau*(n-first)/total+index*2.39996)+.25*sin(t*.4+.54*u);
  const closed=.5+.5*cos(t*1.03+u*1.35);
  const scallop=cos(7*a+.23*t);
  // All petals in one ring hinge at the same radius. Banking each
  // towards its neighbour lays the tips over one another like a fan.
  const tilt=.085+.69*closed+.18*(1-u);
  const length=outer*min(.68,(.25+.19*u)*1.75*(.93+.07*scallop)/sqrt(rings));
  const hinge=count===1?0:outer*(.20/rings+.55*index/max(1,rings-1)+.1);
  const k=min(1.47,length/(4*max(trim.x,.91*trim.y)),outer*(.12+u)*2.46/max(4,total)/trim.y);
  const r=count===1?0:hinge+2*k*trim.x*cos(tilt);
  const z=outer*.67*(1-u)+2*k*trim.x*sin(tilt);
  add(weight,r*cos(a),r*sin(a),z,k,.40+.16*closed,-tilt,a,0)
 }
}
function solar({count,w,h,t,ref=t,gap,trim,centreWidth=2},weight){
 const lanes=min(7,max(1,round(sqrt((count-1)/5.5))));
 const span=.79+.2*gap,wide=w>=h;
 const amax=min(w*.46,h*.76)*span,bmax=min(h*.46,w*.76)*span;
 const minor=min(amax,bmax);
 const lane=bands(count-1,lanes,.5);
 // Imported spreads can have two pages in the centre, without a solo
 // cover. Leave their full diagonal clear of the innermost orbit.
 const extent=hypot(centreWidth*trim.x,looseHeight*.5*trim.y);
 const core=min(min(minor*.225,1.22)/max(trim.x,trim.y*.84),minor*(.21+.42/lanes)/extent);
 return (n,add)=>{
  if(!n){add(weight,0,0,.2,core,.22,.38*sin(t*.58),-.13,.1);return}
  const {first,index:j,count:total}=lane(n-1);
  const u=(j+1)/lanes;
  const speed=.21+.77*(1-u),base=tau*(n-1-first)/total+j*2.17,angle=base+t*speed;
  const radius=.23+.77*u;
  const x=radius*amax*cos(angle),y=radius*bmax*sin(angle);
  const z=minor*radius*.68*(wide?sin(angle):cos(angle));
  // Foreshortening is compensated at the centres so that each orbit
  // has a visible lane, even when it passes behind the central spread.
  const k=1-z/36,roll=.1*sin(.12*t+j*.87);
  const spacing=minor*.77/lanes;
  // Bound the width by the shortest chord, not the mean arc length.
  // On an elongated orbit neighbours bunch up near the major axis.
  const chord=2*minor*radius*sin(PI/max(3,total));
  const size=min(1.06,spacing*.31/trim.y,chord/(4.56*trim.x));
  const tangent=unroll(Math.atan2(bmax*cos(angle),-amax*sin(angle)),angle+PI/2,base+PI/2+ref*speed);
  add(weight,k*(x*cos(roll)-y*sin(roll)),k*(x*sin(roll)+y*cos(roll)),z,
    size*(.84+.16*u)*(.9+.15*cos(2*angle+j)),-.27+.26*sin(angle),.27*cos(angle),tangent+roll,.048)
 }
}
function rain({count,w,h,t,gap,exposure=1},weight){
 // Falling paths in one depth band never cross. Offset the bands by
 // different fractions of a column and vary the speed of every print.
 const cols=min(count,max(1,round(sqrt(count*w/(h*2.15))))),bands=ceil(count/cols);
 const dx=w*(.59+.24*gap)/cols;
 const size=min(w*.134,h*.156,sqrt(w*h/(14*count))*.83,dx/5.6,4.2/bands);
 return (n,add)=>{
  const row=Math.floor(n/cols),col=n%cols-(min(cols,count-row*cols)-1)*.5;
  const u=count===1?.5+.33*sin(t*.63):fract(rand(n)+t*(.058+.062*rand(n,1)));
  const edge=min(u,1-u)/.09,fade=ease(edge);
  const a=t*(1.15+rand(n,4))+n;
  const x=(col+(rand(row,2)-.5)*.81)*dx+sin(a)*size*.28;
  const z=((row-(bands-1)*.5)*5.56+.25*cos(a))*size;
  add(cycleWeight(weight,exposure,edge),x,h*(.5-u)*1.12*(1-z/36),z,size*(.01+.99*fade),
    -.28+.84*sin(a*.86),.64*cos(a),.28*sin(a*.53),.08*sin(a*1.3))
 }
}
function flock({count,w,h,t,gap},weight){
 const r=min(w,h)*(.12+.14*gap);
 const cols=max(1,round(sqrt(count*.84))),bands=ceil(count/cols);
 // Each group follows the leading bird with a delay. A rotating set of
 // neighbours leaves room for a complete wing stroke in every group.
 const size=min(r*(count===1?.72:.36),sqrt(w*h/count)*.185,3.8/bands);
 const point=(v,u)=>[.24*w*sin(v*.84)+r*.5*cos(u*7+v),.22*h*sin(v*1.3+.32)+.04*h*cos(v*3)];
 return (n,add)=>{
  const row=Math.floor(n/cols),width=min(cols,count-row*cols);
  const u=frac(row,bands),v=.79*t-2.85*u,a=row*2.4+v+tau*(n%cols)/width;
  const [x,y]=point(v,u),next=point(v+.02,u),wing=sin(4.2*t+u*9+rand(n)*.6);
  const dist=width<2?0:r*(.53+.53*u)*(.93+.14*rand(n,1));
  const k=width<2?size:min(size,r*(.53+.53*u)*.368*sin(PI/width));
  const z=(row-(bands-1)*.5)*5.5*size+1.6*cos(.72*t);
  add(weight,x+dist*cos(a),y+dist*sin(a),z,k*(.73+.33*rand(n,3)),
    -.48+.19*wing,.26*cos(a),Math.atan2(next[1]-y,abs(next[0]-x)+.015)*.6,.48*wing)
 }
}
function domino({count,w,h,t,gap},weight){
 const cols=min(count,max(2,round(sqrt(count*w/h*2.35)))),rows=ceil(count/cols);
 const step=min(w*.72/cols,h*.45/rows)*(.69+.31*gap);
 const size=min(step*.57,h*.134);
 const cycle=(.5-.5*cos(t*.74))*(count+3)-1;
 const yaw=-.32,pitch=.46,sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch);
 return (n,add)=>{
  const row=Math.floor(n/cols),col=n%cols,dir=row%2?-1:1;
  const tilt=ease((cycle-n)/2.75)*1.17;
  const x=(col-(min(cols,count-row*cols)-1)*.5)*step*dir+dir*1.414*size*sin(tilt);
  const y=1.414*size*(cos(tilt)-.43),z=(row-(rows-1)*.5)*size*4.38;
  const X=x*cy+z*sy,Z=z*cy-x*sy;
  const proj=sy*dir*sin(tilt);
  // Pivot around the foot. The preceding spread reaches the next one
  // before the centre of mass of the latter starts to move.
  add(weight,X,y*cp-Z*sp,y*sp+Z*cp,size,
      Math.atan2(sp*cos(tilt)-cp*proj,-sp*dir*sin(tilt)-cp*sy*cos(tilt)),
      Math.asin(cy*cp),Math.atan2(cy*sp,-sy),.01)
 }
}
function rooms({count,w,h,t,gap},weight){
 const side=ceil(sqrt(count*.36)),floors=ceil(count/(side*side));
 const size=min(w/(side*5.45),h/(side*2.41+floors*2.95),1.25)*(.8+.2*gap);
 const step=4.09*size,angle=.59+.22*sin(t*.42);
 return (n,add)=>{
  const col=n%side,row=Math.floor(n/side)%side,floor=Math.floor(n/(side*side));
  const partition=(row+col+floor)%3===1;
  const x=(col-(side-1)*.5)*step,y=(row-(side-1)*.5)*step;
  const z=(floor-(floors-1)*.5)*2.92*size;
  const d=x*sin(angle)+y*cos(angle);
  const yaw=angle+(partition?PI/2:0);
  const pitch=.51;
  add(weight,x*cos(angle)-y*sin(angle),z*cos(pitch)+d*sin(pitch),d*cos(pitch)-z*sin(pitch),
     size,Math.atan2(-cos(pitch)*cos(yaw),sin(pitch)),Math.asin(-cos(pitch)*sin(yaw)),Math.atan2(sin(pitch)*sin(yaw),cos(yaw)),0)
 }
}
function stairs({count,w,h,t,ref=t,gap,trim,exposure=1},weight){
 const turns=min(6,max(.66,count/17)),r=min(w*.339,h*.375)*(.73+.28*gap);
 const size=min(1.37,r*.345/trim.x,r*turns*2.04/count/trim.y);
 const pitch=.48,sp=sin(pitch),cp=cos(pitch);
 return (n,add)=>{
  const phase=time=>count<5?frac(n,count):(n+.5-time*min(3,count*.085))/count;
  const around=time=>{
   const q=phase(time);
   return (q*turns+(count<5?0:Math.floor(q)*(round(turns)-turns)))*tau+time*.49
  };
  const u=count<5?phase(t):fract(phase(t)),a=around(t);
  const start=around(ref)+PI/2;
  const local=a+PI/2,s=sin(local),c=cos(local);
  const z=r*cos(a),y=(u-.5)*h*(.53+.09*gap);
  const edge=count<5?1:min(u,1-u)*min(count,24),fade=.01+.99*ease(edge);
  add(cycleWeight(weight,exposure,edge),r*sin(a),y*cp-z*sp,y*sp+z*cp,size*fade,
      Math.atan2(sp,cp*c)-PI/2,Math.asin(cp*s),unroll(Math.atan2(sp*s,c),local,start),.008)
 }
}
function cube({count,w,h,t,ref=t,gap,trim},weight){
 const side=min(w,h)*(.41+.16*gap),cols=max(1,round(sqrt(ceil(count/6)*.71))),rows=ceil(ceil(count/6)/cols);
 const size=min(side/(4.04*cols*trim.x),side/(2.86*rows*trim.y));
 const angle=.67+.36*t,pitch=-.36+.14*sin(t*.5);
 return (n,add)=>{
  const face=n%6,i=Math.floor(n/6),top=face>=4,sign=face===4?1:-1;
  const offset=top?0:shortArc(face*PI/2),a=angle+offset;
  const x=((i%cols+.5)/cols-.5)*side,y=(.5-(Math.floor(i/cols)+.5)/rows)*side;
  const dy=top?sign*side*.5:y,dz=top?-sign*y:side*.5;
  const X=x*cos(a)+dz*sin(a),Z=-x*sin(a)+dz*cos(a);
  const p=sin(pitch),q=cos(pitch);
  // Rotating both the centre and the local basis by the same matrix
  // keeps all six faces square while the cube is spinning.
  add(weight,X,dy*q-Z*p,dy*p+Z*q,size,Math.atan2(p,q*cos(a))-(top?sign*PI/2:0),
      Math.asin(q*sin(a)),unroll(Math.atan2(p*sin(a),cos(a)),-a,-(.67+.36*ref+offset)),0)
 }
}
function drain({count,w,h,t,ref=t,gap,exposure=1},weight){
 const r=min(w,h)*(.275+.15*gap),size=min(r*.31,r*.91/sqrt(count));
 return (n,add)=>{
  const phase=time=>count===1?.58+.31*cos(time*.64):n/count-time*.104;
  const around=time=>(phase(time)*2.34-.34*Math.floor(phase(time)))*tau+time*.58;
  const u=fract(phase(t)),a=around(t);
  const k=.054+.946*sqrt(u),edge=min(u,1-u)*15;
  const start=around(ref)+1.24;
  add(cycleWeight(weight,exposure,edge),r*k*cos(a),r*k*sin(a),-9*(1-u)**2+1.3*u,size*(.012+k*ease(edge)),
      -.19+.75*(1-u),.09+.52*(1-u),a+1.24-tau*round(start/tau),.15*(1-ease((count-100)/120)))
 }
}
function float({count,w,h,t,gap},weight){
 // Drift a sparse volume as a whole. Separate the independent oscillations
 // by a cell diagonal so two tumbling corners cannot pass through each other.
 const levels=max(1,round(Math.cbrt(count)*1.48)),span=.52+.28*gap;
 const cols=min(count,max(1,round(sqrt(count*w/(levels*h))))),rows=ceil(count/(levels*cols));
 const bands=ceil(count/(cols*rows)),dx=w*span/cols,dy=h*span/rows;
 const size=min(w*.145,h*.18,.24*sqrt(w*h/count),dx/6.92,dy/6.92,3.5/bands);
 const turn=.24*sin(t*.4),c=cos(turn),s=sin(turn);
 return (n,add)=>{
  const layer=Math.floor(n/(cols*rows)),row=Math.floor(n/cols)%rows;
  const a=t*(.22+.24*rand(n,5))+n*1.21;
  const x=dx*(n%cols-(cols-1)*.5+.32*sin(t*.72+layer*2.4))+.54*size*cos(a);
  const y=dy*(row-(rows-1)*.5+.37*cos(t*.62+layer*1.75))+.54*size*sin(a*1.1);
  const z=size*(6.85*(layer-(bands-1)*.5)+.46*sin(a*.74));
  add(weight,x*c+z*s,y,z*c-x*s+1.5*sin(t*.33),size*(.76+.41*rand(n)),
    sin(a*.5)*.8,cos(a*.77)*.95,(rand(n,1)-.5)*1.16+.63*sin(a*.4),.09*sin(a))
 }
}
function burst({count,w,h,t,gap},weight){
 const cols=max(1,round(sqrt(count*1.2))),bands=ceil(count/cols);
 const reach=.64+.35*gap,unit=min(w,h)*.40*reach;
 const size=min(w*.14,h*.157,sqrt(w*h/count)*.19,3.65/bands,unit*.358*sin(PI/max(cols,2)));
 const q=fract((t+1.6)/7.6),v=(1-exp(-q*6.4))*(1-ease((q-.775)/.225));
 // Before the tips clear each other the prints share a flat stack.
 // Open the wings only once their radial and depth spacing are sufficient.
 const tumble=ease((v-.48)/.42);
 return (n,add)=>{
  const row=Math.floor(n/cols),width=min(cols,count-row*cols);
  const u=frac(row,bands),a=shortArc(row*2.39996+.5+tau*(n%cols)/width);
  const radius=.49+.47*sqrt(u);
  const r=v*reach*radius;
  const k=min(size,unit*radius*.39*sin(PI/max(width,2)));
  const z=size*((row-(bands-1)*.5)*5.1*v+.024*(n-(count-1)*.5));
  add(weight,w*.4*r*cos(a),h*(.41*r*sin(a)+(1-v)*.135*(u-.5)),z,k*(.32+.68*v*v),
    tumble*cos(n)*1.34,tumble*sin(n*.71)*1.01,v*a,.16*tumble*(1-v))
 }
}
function fabric({count,w,h,gap,trim},weight){
 const cols=min(count,max(1,round(sqrt(count*w/h*.71*trim.y/trim.x)))),rows=ceil(count/cols);
 const size=min(w/(cols*4*trim.x),h/(rows*looseHeight*trim.y))*(.69+.235*gap);
 // Displacement is sampled from one continuous surface in the vertex
 // shader, including each shared edge, even when the cloth rotates.
 return (n,add)=>{
  const row=Math.floor(n/cols),i=n%cols,col=row%2?cols-1-i:i;
  add(weight,4*trim.x*size*(col-(cols-1)*.5),looseHeight*trim.y*size*((rows-1)*.5-row),0,size,0,0,0,0)
 }
}
export const defaultPath=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];
// Sum arc length in screen units. A stylus dwelling on one point does
// not bunch up dozens of prints. Tangents use a two-sided finite difference.
export function route(points,w,h){
 const line=points?.length>1?points:defaultPath;
 const p=line.map(([x,y])=>[(x-.5)*w,(.5-y)*h]),lengths=[0];
 for(let i=1;i<p.length;i++)lengths.push(lengths[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 const length=lengths.at(-1);
 const at=u=>{
  const d=max(0,min(1,u))*length;
  let lo=0,hi=p.length-1;
  while(hi>lo+1){const mid=(lo+hi)>>1;if(lengths[mid]<d)lo=mid;else hi=mid}
  const k=(d-lengths[lo])/max(.000001,lengths[hi]-lengths[lo]);
  return [p[lo][0]+k*(p[hi][0]-p[lo][0]),p[lo][1]+k*(p[hi][1]-p[lo][1])]
 };
 return {at,length}
}
function path({count,w,h,t,gap,path:points,trim},weight){
 const span=.59+.29*gap;
 const {at,length}=route(points,w*span,h*span);
 const steps=max(1,count-1),delta=min(.065,.75/steps);
 // Keep the ribbon legible on a long book without piling a fixed minimum
 // width over many neighbours. The spacing dial also opens the overlaps.
 const fit=max(.7,trim.x,trim.y*.82);
 const size=min(1.34,w*.14,h*.16,max(.048,length*(.59-.23*gap)/(steps*fit)));
 // A plane rotating about a corner can cut the adjacent one even with
 // different centre depths. Reserve each spread a whole slice, including
 // the outer tips of both wings. Keep depth bounded on a long pen stroke
 // and reduce pitch and curl with the available clearance.
 const step=min(.85*size,9/steps),lean=step/(.85*size);
 return (n,add)=>{
  const u=frac(n,count),[x,y]=at(u),a=at(u-delta),b=at(u+delta);
  let dx=b[0]-a[0],dy=b[1]-a[1];
  if(hypot(dx,dy)<.00001){dx=x-a[0];dy=y-a[1]}
  const angle=Math.atan2(dy,dx);
  const z=step*steps*(u-.5+.017*sin(t*.94+u*8))+.3*sin(t*.71);
  const perspective=1-z/36;
  add(weight,x*perspective,y*perspective,z,size*perspective,
      .069*lean*sin(t+u*9),.076*lean,angle,.018*lean)
 }
}

export const compositions={dna,mobius,petals,solar,rain,flock,domino,rooms,stairs,cube,drain,float,burst,fabric,path};
