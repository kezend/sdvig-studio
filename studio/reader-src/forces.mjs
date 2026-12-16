import {ease} from './performance.mjs';
const {min,max,sin,cos,exp,abs,sqrt,PI}=Math;

// The collision times form a geometric series. Solve each arc analytically
// so a paused, scrubbed or exported take lands on exactly the same frame.
export function fall(distance,g,elasticity,age){
 if(g<=0||distance<=0||age<=0)return 0;
 const arrival=sqrt(2*distance/g);
 if(age<arrival)return .5*g*age*age;
 let t=age-arrival,v=g*arrival*elasticity;
 for(let j=0;j<20&&v>.005;j++){
  const span=2*v/g;
  if(t<span)return distance-t*(v-.5*g*t);
  v*=elasticity;t-=span
 }
 return distance
}
export function delayFor(lag,u,distance,alternate){
 const standard=.035+.257*distance*(1-alternate)+.285*u*alternate;
 const w=abs(lag)/100;
 return [standard*(1-w)+.76*w*(lag<0?1-u:u),.68-.45*w]
}
// The forces act on the hinge, once per spread. Applying them to the
// printed halves independently would tear the gutter during rotation.
export function fieldForces(o,aspect,fill,clock){
 if(!o||!(o.wind||o.gravity||o.noise||o.tether||o.spin||o.spring||o.depth!==100))return null;
 const w=15.96*aspect*.41,h=15.96*fill*.43;
 const dir=o.heading*PI/180,wx=cos(dir)*o.wind/100,wy=sin(dir)*o.wind/100;
 const b=o.spring/100,chaos=o.noise/100,spin=o.spin*PI/180,depth=o.depth/100;
 const tx=w*o.x/100,ty=h*o.y/100,pull=o.tether/100;
 const g=abs(o.gravity)*.063,sign=Math.sign(o.gravity);
 const output={dx:0,dy:0,dz:0,angle:0,curl:0};
 return (p,n,u,lift,mass=1)=>{
  // First-order inertial delay for gusts. A heavier stock also carries
  // more momentum through the wind and falls with less aerodynamic drag.
  const coupling=1/sqrt(mass);
  const t=max(0,clock-.18*(mass-1)*(1-exp(-clock*2))),phase=n*2.39996,windPhase=t*1.63+phase;
  const gust=coupling*(.68+.21*sin(windPhase)+.09*sin(windPhase*2.27))*(1-exp(-2*lift));
  const sway=b*exp(-2.41*lift)*sin(lift*PI*3.6)*sin(lift*PI);
  const x=p.x*(1+sway)+wx*w*.61*gust+chaos*w*.12*(sin(t*1.56+phase)+.36*cos(t*3.35+n));
  const base=p.y*(1+sway)+wy*h*.68*gust+chaos*h*.16*(cos(t*1.79+phase)+.31*sin(t*4.12-n));
  const z=p.z*depth+chaos*2*sin(t*2.1+n*1.1)+(depth-1)*3.2*sin(phase);
  const y=base-sign*fall(max(0,h*.84+sign*base),g*sqrt(mass),.08+.78*b,max(0,t-u*.45));
  const attract=pull*(1+.08*b*sin(3*t+phase))*(.91+.09*lift);
  // Pressure resists crushing the entire block into a mathematical point.
  // The centre still reaches the requested target at full attraction.
  const compression=o.paper&&o.collisions?max(0,attract-.48):0;
  const slack=1-attract+compression*compression/(compression+.25);
  output.dx=lift*(x*slack+tx*attract-p.x);
  output.dy=lift*(y*slack+ty*attract-p.y);
  output.dz=lift*(min(30,z*slack+o.z*attract+.008*u*pull)-p.z);
  output.angle=lift*spin*t;
  output.curl=lift*((.16*chaos+.001*o.wind)*cos(3.41*t+phase)+b*.14*sin(windPhase))*min(1.2,.72+.63*b);
  return output
 }
}
export function freezeFlight(frame,o){
 if(!o?.manual||!frame||frame.anchor||frame.desk?.level||frame.shut)return frame;
 const q=o.progress/100,settle=o.paper&&o.settle;
 const expanded=min(frame.expanded,settle?q*2:q),clock=expanded*2.35;
 return {...frame,expanded,age:settle?max(0,2*q-1)*o.drop:clock,clock,travel:clock}
}

// In-plane inertia depends on grammage. Bending stiffness rises faster
// with caliper. These relative values are calibrated for 140 g/m² satin.
export function response(grams,bulk=1){
 const mass=min(2.5,max(.42,grams/140));
 return {mass,flex:min(1.95,max(.22,(mass*bulk)**-1.42))}
}
export function settling(age,drop,mass,u){
 // A short stagger preserves reading order without landing every sheet at
 // once. The last rebound finishes by drop seconds for every stock.
 const start=.23+.17*u+.08/sqrt(mass);
 const end=min(1,.79+.09*u+.076/sqrt(mass));
 const t=min(1,max(0,(age/drop-start)/(end-start)));
 const slide=ease(t/.8),bounce=max(0,(t-.73)/.27);
 const hop=.125*sin(bounce*PI)*(1-bounce)/sqrt(mass);
 return {slide,hop,rest:ease(t),impact:sin(t*PI)*sin(t*PI)}
}
