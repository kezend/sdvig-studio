// The spread is an address. A performance only moves prints in 3D space.
// No page data, page number or editor layout is mutated by the timeline.
import {layouts} from '../lib/motion.mjs';
export const formations=['archive','tunnel','wave',...Object.keys(layouts)];
export const duration=2350, closeTime=2380;
export const clamp01=x=>Math.min(1,Math.max(0,x));
export const shortArc=radians=>Math.atan2(Math.sin(radians),Math.cos(radians));
// Horizontal clearance includes the projecting linen corners, not
// just the sheet. Use the same envelope on either side of a square.
export const spreadFrame=(aspect,fill)=>Math.max(3.99/fill,5.68/aspect);
export function sceneFill(width,height,orbit){
 const narrow=width<=860&&(height>590||height>=width);
 return Math.max(.4,Math.min(.82,1-((narrow?251:156)+(orbit?52:0))/height))
}
export function ease(x){
 const t=clamp01(x);
 return t*t*(3-2*t)
}
// Release the reader's magnification before the leaves start to fan out.
// Relative magnification is logarithmic so the centre never flies away
// from an off-centre zoom. The reader's own framing is left untouched.
export function releaseLens(zoom,progress){
 const t=1-ease(progress/.26);
 const fit=Math.min(1.08,zoom);
 const value=fit*Math.pow(zoom/fit,t);
 return {zoom:value,pan:t*value/zoom}
}
export function timeline(reduced=false){
 let age=0,previousAge=0,target='wave',clock=0,travel=0,expanded=0,closing=0,goal='book',moving=!reduced;
 let mix=1,weights=formations.map(name=>Number(name===target)),from=weights,frozen=false,returnTime=1760;
 return {
  get target(){return target},
  get goal(){return goal},
  get moving(){return moving},
  get active(){return goal==='out'||expanded>0},
  get finale(){return goal==='closed'||closing>0},
  get running(){return frozen?false:goal==='closed'?closing<1:goal==='out'?
   closing>0||expanded<1||mix<1||moving:expanded>0||closing>0},
  pause(){moving=!moving;frozen=!moving&&goal==='out'},
  relaunch(){previousAge=age=0;moving=true;frozen=false},
  show(key,resume=null){
   const index=formations.indexOf(key);
   if(index===-1)return;
   frozen=false;
   if(key!==target||goal!=='out'){
    previousAge=age+previousAge*(1-ease(mix));age=0
   }
   if(key!==target){
    from=weights.slice();mix=expanded>0&&!reduced?0:1;target=key;
    if(mix===1)weights=formations.map(name=>Number(name===key))
   }
   if(goal!=='out')moving=!reduced;
   goal='out';
   if(resume){
    clock=resume.clock;age=resume.age??0;previousAge=0;
    travel=key==='tunnel'?resume.travel:0;
    moving=resume.moving
   }
   if(reduced){expanded=1;closing=0}
  },
  // An explicit gesture may seek even while paused. Releasing it must
  // not restart a paused scene or change the global animation speed.
  seek(time){
   if(goal!=='out'||expanded<1||mix<1||!Number.isFinite(time))return;
   if(target==='wave')clock=time;
   if(target==='tunnel')travel=time
  },
  gather(close=false,gesture=false){
   frozen=false;
   returnTime=gesture?1150:1760;
   goal=close?'closed':'book';
   if(reduced){expanded=0;closing=close?1:0}
  },
  reset(){
   previousAge=age=expanded=closing=clock=travel=0;goal='book';mix=1;frozen=false;
   weights=formations.map(name=>Number(name===target))
  },
  tick(ms){
   if(frozen)ms=0;
   if(goal!=='closed'&&closing>0)closing=clamp01(closing-ms/1380);
   else if(goal!=='out'&&expanded>0)expanded=clamp01(expanded-ms/returnTime);
   else if(goal==='closed')closing=clamp01(closing+ms/closeTime);
   else if(goal==='out')expanded=clamp01(expanded+ms/duration);
   if(mix<1){
    mix=clamp01(mix+ms/1450);
    const t=ease(mix);
    weights=from.map((w,i)=>w+(Number(formations[i]===target)-w)*t)
   }
   if(moving&&expanded>0){
    clock+=ms/1000;age+=ms/1000;
    travel+=ms/1000*ease((weights[1]-.7)/.3)*ease((expanded-.7)/.3)
   }
   if(!expanded||!weights[1]&&target!=='tunnel')travel=0;
   if(!expanded&&goal!=='out'){clock=0;mix=1;weights=formations.map(name=>Number(name===target))}
   return {expanded,clock,age:age+previousAge*(1-ease(mix)),travel,weights,shut:ease(closing/.52),dark:ease((closing-.67)/.33)}
  }
 }
}

// Keep spread pairs together including the unprinted side opposite a solo leaf.
export function gridLayout(rows,aspect,fill){
 const cols=Math.min(rows.length,Math.max(1,Math.round(Math.sqrt(rows.length*aspect/fill*3.55/4.58))));
 const lines=Math.ceil(rows.length/cols);
 const scale=Math.min(15.96*aspect*.935/(4.58*cols+.5),15.96*fill/(3.55*lines+.5));
 const layout=[];
 for(let i=0;i<rows.length;i++){
  const row=Math.floor(i/cols),col=i%cols;
  const n=Math.min(cols,rows.length-row*cols);
  const x=(col+(row%2?cols-n:0)-(cols-1)/2)*4.58;
  for(const [j,p] of rows[i].entries()){
   const side=rows[i].length>1?j*2-1:p===1&&rows.length>1?1:0;
   layout.push({p,x:(x+side*1.012)*scale,y:((lines-1)/2-row)*3.55*scale,row,scale})
  }
 }
 return layout
}
