import {ringDelta} from './direction.mjs';
import {ease,sceneFill} from './performance.mjs';
import {looseHeight} from './stock.mjs';

// Projected half-page width, in viewport heights before user magnification.
export const focusUnit=(aspect,fill,wing,crease,browsing)=>
 Math.min(fill*(.918-.065*crease)/looseHeight,aspect*(browsing?.88:.84)/(wing?4:2));

export function limitDetail(view,width,height,wing,crease,browsing,clean){
 const unit=height*focusUnit(width/height,clean?.96:sceneFill(width,height,true),wing,crease,browsing);
 const excess=Math.max(0,view.zoom-1)*unit;
 const x=excess*(wing?2:1),y=excess*looseHeight/2;
 view.panX=Math.min(x,Math.max(-x,view.panX));
 view.panY=Math.min(y,Math.max(-y,view.panY))
}

// Each pair owns a single trajectory. Capture the pose at the instant
// a long jump begins so a second jump can pick up mid-animation.
export function spreadTracks(count){
 const current=Array.from({length:count},()=>({}));
 const start=Array.from({length:count},()=>({}));
 const previous=new Array(count).fill(null);
 return (desk,total,aspect,fill,pair)=>{
  const i=pair.number-1,pose=current[i];
  if(pair.side>0)return pose;
  const seek=desk.seek,from=start[i];
  if(previous[i]!==seek){
   if(seek)Object.assign(from,pose);
   previous[i]=seek
  }
  browsePose(pose,desk,i+1,total,aspect,fill,pair);
  if(seek&&from.scale){
   const w=ease(seek.phase);
   for(const key in pose)pose[key]=from[key]+(pose[key]-from[key])*w
  }
  return pose
 }
}

// Coordinates in the front plane of the flight camera. Perspective is
// applied once at the end so changing the depth never crops the front leaf.
export function browsePose(out,desk,n,total,aspect,fill,pair=null){
 const w=15.96*aspect*.91,h=15.96*fill;
 const f=desk.fan,r=desk.ring,blend=ease(r/(f+r||1));
 const aperture=desk.spread,tilt=desk.pitch;
 const delta=n-desk.fanAt,d=Math.abs(delta);
 const reach=1-Math.exp(-d*(.19+.23*aperture));
 const u=Math.sign(delta)*(.74*reach+.26*d/Math.max(1,total-1));
 const hero=Math.min(h*(pair?.68:.74),w*(pair?.491:.78));
 const halfWidth=(w*.5-hero*(pair?.53:.38))*(.58+.42*aperture);
 const fanX=u*halfWidth;
 const fanY=hero*(.096-(.19+.16*aperture)*u*u);
 // Give the left and right banks different levels even at equal
 // distances from the selected spread. The rear cards lie flat.
 const fanZ=6.4-(pair?8.2:5.3)*reach-.075*d+.018*Math.tanh(delta*3);
 const lifted=1-ease(d);
 const fanH=hero*(1-.32*Math.abs(u));
 // Dense pages behind, open intervals at the front. The angular map
 // remains periodic at the seam, including a one-page imported PDF.
 const radius=total/2;
 const offset=ringDelta(n-desk.ringAt,total);
 const front=Math.tanh(.276*offset)/Math.tanh(.276*radius);
 const theta=1.48*front+(Math.PI-1.48)*offset/radius;
 const x=Math.sin(theta),z=Math.cos(theta),rear=(1-z)/2;
 const ringH=Math.min(h*(pair?.51:.56),w*(pair?.47:.735))*(1-.66*Math.tanh(Math.abs(offset)*.19));
 const ringX=x*w*(.37+.03*tilt);
 const ringY=h*(-.14+rear*(.26+.26*tilt));
 const ringZ=6.4-rear*21-(pair?3.5*Math.tanh(Math.abs(offset)*.55):0)+x*(1-rear)**3;
 const near=1-ease((Math.abs(offset)-.2)/2.8);
 const mix=(a,b)=>a+(b-a)*blend;
 const focus=mix(Math.exp(-d*1.1),near);
 const hover=desk.marks.get(pair?.first||n)?.lift||0;
 const rise=Math.max(0,hover-.19);
 out.z=mix(fanZ,ringZ)+rise*1.45;
 const perspective=1-out.z/36;
 out.x=mix(fanX,ringX)*perspective;
 out.y=(mix(fanY,ringY)+rise*h*.073)*perspective;
 out.scale=mix(fanH,ringH)/looseHeight*perspective;
 // At the rear of the carousel the tangent becomes horizontal.
 // Stand the prints edge-on there, instead of intersecting both
 // sides of the orbit in the same near-coplanar patch.
 out.fold=mix(lifted,1-ease(Math.abs(offset)));
 out.paper=mix(lifted,1-rear);
 out.rx=mix(.055*lifted,(.04+rear*(.09+.38*tilt))*(1-rear));
 out.ry=mix(-u*(.65+.37*aperture)*lifted,.5*theta-.77*x);
 out.rz=mix(-u*(.49+.54*aperture),-.14*x);
 out.curl=.047+.124*(1-focus);
 out.focus=focus;
 out.shade=mix(.51+.49*Math.exp(-d*.34),.39+.34*(1-rear)+.27*near)+rise*.27;
 return out
}
