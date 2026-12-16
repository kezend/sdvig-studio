import * as T from 'three';
import {pinchPose} from './direction.mjs';

// The same mask is projected on the floor, book block and free leaves. Only
// points, never a camera image, are painted into this low-resolution texture.
export const maskShader=`
 uniform sampler2D palmMask;
 uniform vec2 bufferSize;
 uniform float handAmount;
 uniform vec4 rig;
 uniform float beam;
 uniform vec2 seamLight;
 float handShade(float height){
  if(handAmount<.001)return 1.;
  vec2 st=gl_FragCoord.xy/bufferSize;
  st+=vec2(.024,-.017)*height;
  return 1.-.69*handAmount*texture2D(palmMask,st).r;
 }
`;
export const beamShader=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`;
export const setShader=`
 vec3 rimNormal=normalize(inverseTransformDirection(normal,viewMatrix));
 float grazingEdge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.1);
 float lip=smoothstep(.04,1.,dot(rimNormal,normalize(vec3(.84,.72,.24))));
 vec3 cleanLight=regular*brightness;
 vec3 studioBase=mix(outgoingLight,cleanLight,.16);
 vec3 gallery=mix(outgoingLight,cleanLight,.43)*vec3(1.,1.014,1.027);
 float grazingRim=grazingEdge*grazingEdge;
 vec3 blackRoom=studioBase*(.83+.58*lip)+vec3(.08,.095,.11)*(grazingRim+.033*lip);
 vec3 scan=studioBase*(.115+.42*spill+1.38*slit)+vec3(.14,.16,.18)*slit*(.14+grazingRim);
 vec3 redRoom=studioBase*vec3(1.19,.084,.063)+vec3(.18,.005,.002)*(.65*lip+grazingRim);
 outgoingLight=outgoingLight*(1.-lightSum)+gallery*rig.x+blackRoom*rig.y+scan*rig.z+redRoom*rig.w;
 // A soft strip travels along the sewn edge, picking up each stitch in
 // sequence. Its footprint follows the binding, not the camera viewport.
 float raking=worldSheet.y-seamLight.y+.26*(worldSheet.x+.99);
 float strip=exp(-raking*raking*10.4);
 float pool=exp(-raking*raking*1.72);
 float reach=exp(-max(0.,worldSheet.x+.98)*1.13);
 outgoingLight*=mix(vec3(1.),vec3(.28,.306,.34)+reach*vec3(1.,.959,.913)*(.71*pool+.42*strip),seamLight.x);
`;
export const floorShader=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;

// A staged sweep for the optional automatic performance. A real tracked
// hand replaces the cue if the viewer explicitly started the camera.
export function silhouette(t,aspect){
 const turn=.24*Math.sin(t*1.8),x=1.13-(t-9.7)*.285;
 const pts=[[0,.4],[-.23,.25],[-.39,.12],[-.50,-.02],[-.57,-.16],
 [-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],
 [-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],
 [.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],
 [.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]];
 return pts.map(([a,b],i)=>{
  const u=a+.027*Math.sin(i*.45+t*3),v=b+.04*Math.cos(i*.23+t*3);
  return {x:1-x-.55*(u*Math.cos(turn)-v*Math.sin(turn))/aspect,
          y:.61+.55*(v*Math.cos(turn)+u*Math.sin(turn))}
 })
}

export function atmosphere(){
 const mask=document.createElement('canvas'),skeleton=document.createElement('canvas');
 const ctx=mask.getContext('2d'),pen=skeleton.getContext('2d');
 const tex=new T.CanvasTexture(mask);tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
 const rig={value:new T.Vector4(0,0,0,0)},beam={value:0},bufferSize={value:new T.Vector2()};
 const palmMask={value:tex},handAmount={value:0},target=new T.Vector4(0,0,0,0);
 const seamLight={value:new T.Vector2()};
 let time=0,live=[],wasDemo=false,started=false;
 function resize(renderer){
  renderer.getDrawingBufferSize(bufferSize.value);
  const w=Math.max(112,Math.round(270*innerWidth/innerHeight));
  if(mask.width!==w||mask.height!==270)tex.dispose();
  mask.width=skeleton.width=w;
  mask.height=skeleton.height=270;
  tex.needsUpdate=true;
  draw(live)
 }
 function draw(sets){
  const w=mask.width,h=mask.height;
  ctx.fillStyle='black';ctx.fillRect(0,0,w,h);
  for(const hand of sets){
   if(hand?.length!==21)continue;
   const scale=Math.max(.4,Math.min(1.65,pinchPose(hand,w/h).size*4.8));
   const x=i=>(1-hand[i].x)*w,y=i=>hand[i].y*h;
   pen.clearRect(0,0,w,h);pen.fillStyle=pen.strokeStyle='white';pen.lineCap=pen.lineJoin='round';
   const trace=(ids,width,fill=false)=>{
    pen.lineWidth=width*scale;pen.beginPath();
    for(const i of ids)pen.lineTo(x(i),y(i));
    if(fill){pen.closePath();pen.fill()}
    pen.stroke()
   };
   trace([0,1,2,5,9,13,17],21,true);
   for(const i of [1,5,9,13,17]){
    trace([i,i+1,i+2],i===1?15:12);
    trace([i+2,i+3],i===17?8:10)
   }
   pen.lineWidth=35*scale;pen.beginPath();pen.moveTo(x(0),y(0));
   pen.lineTo(x(0)+(x(0)-x(9))*4,y(0)+(y(0)-y(9))*4);pen.stroke();
   ctx.filter='blur('+(3.6+Math.max(0,1.55-scale)*5.5)+'px)';
   ctx.drawImage(skeleton,0,0);ctx.filter='none'
  }
  tex.needsUpdate=true
 }
 return {
  uniforms:{rig,beam,bufferSize,palmMask,handAmount,seamLight},resize,
  hands(sets){
   if(!live.length&&!sets.length)return false;
   live=sets;
   if(live.length)draw(live);
   handAmount.value=live.length?1:0;
   return true
  },
  light(i){
   target.set(+(i===4),+(i===5),+(i===6),+(i===7));
   if(!started){rig.value.copy(target);started=true}
  },
  step(dt){
   const delta=rig.value.clone().sub(target).length();
   if(delta>0)rig.value.lerp(target,delta<.0005?1:1-Math.exp(-dt/163));
   time+=dt/1000;beam.value=2.86*Math.sin(time*.74);
   return delta>0||rig.value.z>0
  },
  demo(f,seconds){
   if(Number.isFinite(seconds)){
    rig.value.copy(target);beam.value=2.86*Math.sin(seconds*.74)
   }
   const run=Math.min(1,(f?.t||0)/7.6);
   seamLight.value.set(f?.macro||0,-1.12+1.88*run*run*(3-2*run));
   if(!live.length&&f?.shadow){
    draw([silhouette(f.t,innerWidth/innerHeight)]);handAmount.value=f.shadow;wasDemo=true
   }else if(wasDemo){
    wasDemo=false;draw(live);handAmount.value=live.length?1:0
   }
  }
 }
}
