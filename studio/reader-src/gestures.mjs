// A drag is classified once, in a coordinate frame frozen at pointer down.
// Positive across is toward the right edge of the spread, down is toward the foot.
export function paperMotion(dx,dy,axis){
 const {x,y}=axis;
 return {across:x*dx+y*dy,down:x*dy-y*dx}
}
export const dogear=h=>!!h&&h.u>.8&&(h.v>.86||h.v<.14);

export function paperGesture(hit,dx,dy){
 const {across,down}=paperMotion(dx,dy,hit.axis);
 // A diagonal pull toward the centre bends a corner. A lateral swipe on
 // exactly the same corner has the same meaning as on the rest of the page.
 if(dogear(hit)&&-across*hit.side>0&&down*(hit.v>.5?1:-1)>Math.abs(across)*.52)return 'fold';
 if(hit.u>.875&&!dogear(hit)&&Math.abs(down)>Math.abs(across)*1.75)return 'riffle';
 if(Math.abs(across)>=Math.abs(down)*.72)return 'flip';
 return 'pan'
}

export function pullProgress(distance,span){
 // Full pull follows the projected width of the spread. The cosine gives
 // the lift angle of a leaf whose outer edge is moving with the pointer.
 const x=Math.min(.998,Math.max(0,distance/Math.max(1,span)));
 return Math.acos(1-2*x)/Math.PI
}

export function commitPull(distance,span,velocity){
 const threshold=Math.max(28,Math.min(82,span*.15));
 return distance>=threshold||(distance>=Math.max(14,threshold*.36)&&velocity>.33)
}

// Trackpads send a stream of small events, including an inertial tail. One
// burst advances at most one spread, irrespective of rendering speed.
export function wheelTurns(){
 let last=-Infinity,sum=0,done=false;
 return (dx,now)=>{
  if(now-last>185){sum=0;done=false}
  last=now;
  if(done)return 0;
  if(sum*dx<0)sum=0;
  sum+=dx;
  if(Math.abs(sum)<32)return 0;
  done=true;return Math.sign(sum)
 }
}
