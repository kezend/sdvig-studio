import {formations,shortArc} from './performance.mjs';

import {compositions} from './compositions.mjs';

const {sin,cos,PI,min,max,sqrt}=Math;
const tau=2*PI;
const slots=Object.fromEntries(formations.map((key,i)=>[key,i]));

// Each pose describes the spine, with a single angle between the two wings.
// The same projection and clock are used for playback, scrubbing and export.
function accordion({count,w,h,t,gap,trim},weight){
 const upright=h>w;
 const across=upright?h:w,depth=upright?w:h;
 const roll=upright?1.39:.13;
 const pitch=-.57+.09*sin(t*.71);
 const size=min(depth*.198,across*.32);
 const width=4*size*trim.x;
 const run=min(across*.89,width*count*.93)*(.63+.36*gap);
 // A travelling opening borrows width from its neighbours. Integrating
 // between consecutive edges keeps the pleats touching as they close.
 const focus=count*(.5+.39*sin(t*.4));
 const spread=max(1.25,run/width*.38);
 const at=x=>Math.tanh((x-focus)/spread);
 const start=at(0),scale=1/(at(count)-start);
 // On short books the opening can otherwise exceed the unfolded width.
 // The steepest slope of the normalised tanh is scale / spread.
 const travel=min(.43,(.994*width/run-1/count)/max(.00001,scale/spread-1/count));
 const edge=n=>run*((1-travel)*n/count+travel*(at(n)-start)*scale-.5);
 return (n,add)=>{
  const left=edge(n),right=edge(n+1);
  const fold=Math.acos(min(.996,(right-left)/width));
  const x=(left+right)*.5,z=width*(.23-.5*sin(fold));
  const y=-z*sin(pitch);
  add(weight,x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll),z*cos(pitch),size,pitch,0,roll,fold)
 }
}

function sphere({count,w,h,spin,gap},weight){
 const radius=min(w,h)*(.31+.145*gap)*min(1,sqrt(count/7));
 const size=min(min(w,h)*min(.159,.321/sqrt(count))*(1.09-.18*gap),radius*.814/sqrt(count));
 const roll=-.28;
 // Equal areas per spread along one continuous spiral, so the sewing
 // thread follows the surface instead of crossing the interior.
 return (n,add)=>{
  const latitude=Math.asin(1-2*(n+.5)/count);
  const yaw=shortArc(latitude*sqrt(PI*1.41*count))+spin;
  const x=radius*cos(latitude)*sin(yaw),y=radius*sin(latitude);
  add(weight,x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll),
      radius*cos(latitude)*cos(yaw),size,-latitude,yaw,roll,-.09)
 }
}

function cascade({count,w,h,t,gap},weight){
 const cols=min(count,max(1,Math.round(sqrt(count*w/h*.37))));
 const rows=Math.ceil(count/cols);
 const run=min(w*.64,cols*h*.62)*(.68+.32*gap);
 const drop=h*(.55+.24*gap)*min(1,(rows-1)*.52,.72+rows*.04);
 const size=min(run/cols*.206,h/rows*.37,1.58)*(1.08-.18*gap);
 return (n,add)=>{
  const row=Math.floor(n/cols),length=min(cols,count-row*cols);
  const step=rows===1?0:row/(rows-1)-.5;
  const col=(n%cols-(length-1)*.5)*(row%2?-1:1);
  const pulse=sin(t*1.17-step*6.4-col*.51);
  const z=step*13+.46*pulse;
  // Compensate for perspective at the near end of the staircase.
  const k=1-z/36;
  const x=col*run/cols+step*w*.25;
  const y=-step*drop+size*(.5*pulse-.2*col);
  add(weight,x*k,y*k,z,size*k,-.8+.22*pulse,.12,-.12,.08)
 }
}

function vortex({count,w,h,spin,gap,trim},weight){
 const turns=min(5,max(1,sqrt(count)*.36));
 // Reserve room for the corners of the wider spreads in short books.
 const radius=min(w*min(.395,.272+.013*count),h*.68)*(.67+.33*gap);
 const drop=h*(.49+.18*gap);
 const scale=min(1.34,h/turns*.19,w*.15,radius*.65/sqrt(count));
 return (n,add)=>{
  const u=count===1?.5:n/(count-1);
  const yaw=shortArc(tau*turns*u)+spin;
  const r=radius*(.175+.825*u);
  const z=r*cos(yaw);
  const x=r*sin(yaw)+radius*.12*sin(u*5+spin);
  const y=(u-.55)*drop-z*.225;
  // Keep the outside corners inside one angular step. Near the throat
  // both the radius and the distance between neighbours decrease.
  const sector=r*sin(PI*min(.5,turns/max(1,count-1)))*.444/trim.x;
  add(weight,x,y,z,min(scale*(.28+.72*u),sector),-.34,yaw,.26,.1)
 }
}

export const shapes={accordion,sphere,cascade,vortex,...compositions};
const spatialNames=Object.keys(shapes);
export function spatialMotion(){
 const references={};
 return (frame,count,aspect,fill,trim,gap)=>{
  const active=[],centreWidth=frame.desk?.sequence?.rows[0]?.length||1;
  let total=0,strongest=0;
  for(const key of spatialNames){
   const weight=frame.weights[slots[key]]||0;
   if(!weight){references[key]=null;continue}
   // Keep the angular branch fixed during a morph. A full turn can be
   // discarded only when all the spreads have arrived in this shape.
   const rate=key==='vortex'?-.53:.21,angle=frame.clock*rate;
   if(frame.branchTime!=null)references[key]=frame.branchTime;
   else if(references[key]==null||weight===1&&frame.expanded===1)references[key]=frame.clock;
   const ref=references[key],spin=angle-Math.round(ref*rate/tau)*tau;
   const exposure=weight*frame.expanded;
   active.push(shapes[key]({count,w:15.96*aspect*.9,h:15.96*fill*.94,t:frame.clock,ref,exposure,spin,trim,gap,centreWidth,path:frame.options?.design.path},weight));
   total+=weight;strongest=max(strongest,weight)
  }
  const level=key=>frame.weights[slots[key]]||0;
  const cloth=level('fabric'),pleat=level('accordion');
  const rigid=cloth+pleat+level('path')+level('cube')+level('rooms')+level('domino')+level('mobius')+level('petals')+level('burst')+level('drain');
  return {active,total,strongest,rigid,cloth,pleat,band:level('mobius'),steps:level('stairs'),cascade:level('cascade'),vortex:level('vortex')}
 }
}
