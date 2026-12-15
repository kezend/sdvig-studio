import {ease,clamp01,shortArc} from './performance.mjs';
import {leftSlot,folioAt} from './pdf-layout.mjs';

export const deskViews=['table','glass','fan','ring'];
export const isBrowse=key=>key==='fan'||key==='ring';
export const isDesk=key=>deskViews.includes(key);
export const leafNumber=(value,count,loop=false)=>loop?((Math.round(value)-1)%count+count)%count+1:Math.max(1,Math.min(count,Math.round(value)));
export const ringDelta=(value,count)=>value-count*Math.round(value/count);
export function spreadSequence(rows){
 const pages=[];
 rows.forEach((row,i)=>{
  const first=row[0],last=row.at(-1),label=row.join('–');
  row.forEach((p,j)=>pages[p]={first,last,label,number:i+1,side:row.length===1?0:j===0?-1:1})
 });
 return {rows,pages}
}
export const specialView=key=>isDesk(key)||key==='show';
// In a close-up the lens first needs to clear the cover's sweep. At the
// other end, wait for the physical cover before moving in to the thread.
export function bindingCamera(from,to,time){
 const t=clamp01(time);
 const a=from.seam*.38,b=1-to.seam*.38;
 const q=ease((t-a)/(b-a)),focus=from.seam>0?1-ease(t/Math.max(.001,a)):ease((t-b)/Math.max(.001,1-b));
 const seam=from.seam>0?from.seam*focus:to.seam*focus;
 const middle={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0};
 const frame={shut:from.shut+(to.shut-from.shut)*q,seam};
 for(const name in middle){
  const start=from.seam?middle[name]:from[name],end=to.seam?middle[name]:to[name];
  const angle=name==='yaw'||name==='tilt';
  const body=start+(angle?shortArc(end-start):end-start)*q;
  const delta=(from.seam?from:to)[name]-body;
  frame[name]=body+(angle?shortArc(delta):delta)*focus
 }
 return t===0?{...from}:t===1?{...to}:frame
}
export function backOf(p,total,split){
 if(p<1||p>total)return 0;
 const l=leftSlot(split,p),n=folioAt(split,folioAt(split,l)===p?l-1:l+2);
 return n>=1&&n<=total?n:0
}

// Store offsets in page widths. Resizing the viewport cannot reorder prints
// or rescale the amount of overlap between two sheets.
export function lightTable(reduced=false){
 // Only distinct sheets consume a layer. Reselecting the top print is
 // idempotent, including the pointer-down / click pair on the same print.
 const stack=[];
 const marks=new Map();
 function leaf(p){
  if(!marks.has(p))marks.set(p,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:false,focus:0});
  return marks.get(p)
 }
 const rest={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:false,lit:false,
  layout:'table',count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,
  sequence:null,folded:false,crease:0,seek:null};
 const api={...rest,marks,leaf,
  get browsing(){return api.active&&isBrowse(api.layout)},
  get paired(){return !!api.sequence},
  get index(){return api.paired?api.sequence.pages[api.selected]?.number||1:api.selected},
  enter(key,p,count=0,sequence=null){
   api.layout=isBrowse(key)?key:'table';
   api.active=true;api.lit=key==='glass';
   if(sequence)api.sequence=sequence;
   api.count=api.paired?api.sequence.rows.length:count;
   if(api.paired||!api.selected)api.select(p);
   if(!api.fan)api.fanAt=api.index;
   if(!api.ring)api.ringAt=api.index
  },
  select(p){
   if(!p)return;
   if(api.paired)p=api.sequence.pages[p].first;
   api.selected=p;
   const index=stack.indexOf(p);
   if(index!==stack.length-1||index<0){
    if(index>=0)stack.splice(index,1);
    stack.push(p);
    for(let i=Math.max(0,index<0?stack.length-1:index);i<stack.length;i++)leaf(stack[i]).order=i+1
   }
   if(api.close)api.close=p
  },
  flip(){
   if(!api.selected)return;
   if(api.paired){
    if(api.sequence.pages[api.selected].side)api.folded=!api.folded;
    return
   }
   const a=leaf(api.selected);a.back=!a.back
  },
  clear(){
   api.close=api.held=api.hover=0;
   api.folded=false;
   for(const a of marks.values()){a.dx=a.dy=0;a.back=false}
  },
  leave(){api.active=false;api.lit=false;api.preview=null;api.scrubbing=api.held=api.hover=api.close=0},
  reset(){marks.clear();stack.length=0;Object.assign(api,rest)},
  step(ms){
   let changed=false;
   const follow=(o,key,to,period,limit=Infinity)=>{
    const d=to-o[key];if(d===0)return;
    const r=reduced?1:1-Math.exp(-ms/period);
    const change=reduced?d:Math.max(-limit,Math.min(limit,d*r));
    o[key]=Math.abs(d)<.0006?to:o[key]+change;
    changed=true
   };
   follow(api,'level',+api.active,api.active?135:210);
   follow(api,'glass',+api.lit,120);
   follow(api,'fan',+(api.active&&api.layout==='fan'),153);
   follow(api,'ring',+(api.active&&api.layout==='ring'),153);
   follow(api,'crease',+api.folded,142);
   if(api.seek){
    api.seek.phase+=Math.min(ms,50)/440;
    if(api.seek.phase>=1)api.seek=null;
    changed=true
   }
   if(api.fan||api.ring){
    const target=api.scrubbing||api.sequence?.pages[api.selected]?.number||api.selected;
    const count=api.sequence?.rows.length||api.count;
    // A long seek must not spin the front spread through the camera in a
    // single frame. Short drags still follow the pointer without a ramp.
    const pace=Math.min(1,ms/26);
    const offset=count?ringDelta(target-api.ringAt,count):target-api.ringAt;
    const distance=api.layout==='ring'?offset:target-api.fanAt;
    if(api.browsing&&!reduced&&Math.abs(distance)>6){
     // Jump to a distant chapter in one motion. The renderer interpolates
     // from each spread's last position, including an interrupted jump.
     api.seek={phase:0};
     api.fanAt=target;api.ringAt+=offset;changed=true
    }else{
     if(!api.fan)api.fanAt=target;
     else follow(api,'fanAt',target,api.scrubbing?36:116,pace*1.14);
     if(!api.ring)api.ringAt+=offset;
     else follow(api,'ringAt',api.ringAt+offset,api.scrubbing?36:122,pace*.88)
    }
    follow(api,'spread',api.aperture,90);
    follow(api,'pitch',api.incline,90);
   }
   if(api.hover)leaf(api.hover);
   // Finish lowering a previous proof before another crosses the centre.
   // Reevaluate the destination every frame so repeated arrows coalesce.
   const target=api.close||(api.preview!=null?api.selected:0);
   const lowering=target&&[...marks].some(([p,a])=>p!==target&&a.focus>.012);
   for(const [p,a] of marks){
    follow(a,'x',a.dx,p===api.held?23:110);
    follow(a,'y',a.dy,p===api.held?23:110);
    follow(a,'turn',+a.back,174);
    const lifting=api.browsing&&p===api.selected&&api.preview!=null;
    const focus=lowering?0:lifting?api.preview:+(api.close===p);
    follow(a,'focus',focus,lifting?32:target!==p&&target?49:108);
    follow(a,'lift',p===api.held?1:p===(api.held||api.hover)&&!api.close?.68:p===api.selected?.19:0,96)
   }
   return changed
  }
 };
 return api
}

export const cues=[0,5,10,15,22,28,34,40];
// Absolute cues keep scrubbing, pause and slow frames deterministic. Travel
// can continue while the camera is inside the helix, never while gathering.
export function score(t,p,sequence=null){
 if(sequence)p=sequence.pages[p].first;
 t=clamp01(t/40)*40;
 const ramp=(a,b)=>ease((t-a)/(b-a));
 const tunnel=ramp(20.3,22.9)*(1-ramp(26.9,29.4)),archive=ramp(26.9,29.4);
 const level=ramp(27.5,29.5),focus=ramp(30,32);
 const desk={sequence,paired:!!sequence,level,glass:ramp(28,30)*(1-ramp(34,35.7)),selected:p,
   marks:new Map([[p,{x:0,y:0,order:2,turn:0,lift:focus,focus}]]),hover:0};
 return {
   t,weights:[archive,tunnel,Math.max(0,1-tunnel-archive)],clock:t,
   expanded:ramp(15,18.55)*(1-ramp(34,36.98)),travel:Math.max(0,Math.min(t,26.9)-21.7)*1.47,
   shut:1-ramp(11.25,14.55)+ramp(37,39.02),
   dark:1-ramp(.14,2.25)+ramp(39.15,40),
   macro:1-ramp(4.55,9.95),shadow:ramp(9.7,10.7)*(1-ramp(12,13.85)),
   rx:.18*Math.sin(t*.63)*(1-ramp(20.3,21.98)),ry:.32*Math.sin((t-16)*.49)*(1-ramp(20.3,21.98)),
   panX:0,panY:0,zoom:1,desk,anchor:t>=34?p:0
 }
}
export function pinchPose(hand,aspect=4/3){
 const dist=(i,j)=>Math.hypot((hand[i].x-hand[j].x)*aspect,hand[i].y-hand[j].y);
 return {x:1-(hand[8].x+hand[4].x)*.5,y:(hand[8].y+hand[4].y)*.5,
  size:dist(0,9),pinch:dist(4,8)/Math.max(.02,dist(5,17))}
}
