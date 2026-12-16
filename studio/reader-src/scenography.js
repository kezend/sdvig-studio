import * as T from 'three';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {grounds,skies} from '../lib/design.mjs';

// The same projection illuminates the ground, printed faces and exposed
// edge, so a moving blind casts one continuous shadow over the model.
const skyShader=`
 uniform vec3 skyTop,skyFoot;
 uniform sampler2D skyPhoto;
 uniform vec4 skyInfo;
 vec3 skyAt(vec2 uv){
  if(skyInfo.x>2.5){
   vec2 st=(uv-.5)*vec2(min(1.,skyInfo.y),min(1.,1./skyInfo.y))+.5;
   return texture2D(skyPhoto,st).rgb;
  }
  if(skyInfo.x>1.5)return mix(skyFoot,skyTop,smoothstep(-.1,1.08,uv.y*.88+uv.x*.12));
  return skyTop;
 }
`;
export const stageShader=skyShader+`
 uniform vec4 roomLight;
 uniform vec3 edgeA,edgeB;
 uniform sampler2D edgeArt;
 uniform float edgeStyle;
 float gobo(vec3 p){
  if(roomLight.x<.5)return 1.;
  vec2 hit=p.xy-p.z*vec2(-.76,.46);
  vec2 q=mat2(.93,.367,-.367,.93)*hit+vec2(.38,.6)+vec2(.74,.52)*sin(roomLight.y);
  float softness=.035+.018*abs(p.z);
  if(roomLight.x>1.5){
   float band=abs(fract(q.y*1.83)-.5);
   return .55+.57*smoothstep(.15-softness,.15+softness,band);
  }
  vec2 muntin=smoothstep(vec2(.037-softness),vec2(.037+softness),abs(q));
  float reach=1.-smoothstep(2.2,2.95,max(abs(q.x),abs(q.y)));
  return .58+.64*muntin.x*muntin.y*reach;
 }
`;
export const floorFinish=`
 // Neutral seamless sweep or a continuous photo backing with real contact shadows.
 float finishId=roomLight.z;
 if(finishId>.5||skyInfo.x>.5){
   vec2 screen=gl_FragCoord.xy/skyInfo.zw;
   vec3 tint=skyAt(screen);
   vec3 base=skyInfo.x>.5?tint:vec3(1.);
   vec2 uv=coord;
   float fleck=texture2D(surfaceTex,uv*.74).g-.51;
   if(finishId>1.5&&finishId<2.5){
    base*=vec3(.69,.82,.83)*(.9+.12*abs(sin(uv.x*.43-uv.y*.24)));
   }else if(finishId>2.5&&finishId<3.5){
    float brush=texture2D(surfaceTex,uv*vec2(.04,4.)).g-.54;
    float line=.5+.5*cos(.88*uv.x+.39*uv.y);
    base*=vec3(.62,.67,.72)*(.4+.56*line+.12*brush+.048*tooth);
   }else if(finishId>3.5&&finishId<4.5){
    base*=vec3(.66,.56,.47)*(.76+.87*fleck+.075*tooth);
   }else if(finishId>4.5&&finishId<5.5){
    float haze=texture2D(surfaceTex,uv*.037).g;
    float grit=texture2D(surfaceTex,uv*.32).r;
    base*=vec3(.55,.53,.49)*(.42+.23*grit+.29*haze+.115*tooth);
   }else if(finishId>5.5&&finishId<6.5){
    float wave=sin(uv.y*3.1+sin(uv.x*1.4))+sin(uv.y*1.3+uv.x*.63);
    float ring=sin(uv.y*51.+wave*3.9+1.5*sin(uv.y*9.));
    float seam=1.-smoothstep(.0,.012,abs(fract(uv.y*1.63)-.5));
    float grain=texture2D(surfaceTex,vec2(uv.x*.19,uv.y*2.7)).g-.49;
    base*=vec3(.51,.249,.102)*(.84+.084*ring+.088*wave+.23*grain+.07*tooth-.34*seam);
   }else if(finishId>6.5)base*=vec3(.19,.21,.23);
   vec3 shade=clamp(regular*1.17,vec3(.27),vec3(1.));
   vec3 contact=mix(ao,vec3(1.),roomLight.w);
   outgoingLight=base*shade*contact*brightness;
   if(finishId>1.5)outgoingLight*=1.09-.12*smoothstep(.45,5.1,length(uv));
 }
`;
export const edgeFinish=`
 if(edgeStyle>.5){
   float vertical=clamp(worldSheet.y/2.82+.5,0.,1.);
   float across=clamp(worldSheet.z/.18,0.,1.);
   vec3 shade=edgeA;
   if(edgeStyle>3.5)shade=texture2D(edgeArt,vec2(across,vertical)).rgb;
   else if(edgeStyle>2.5)shade=mix(edgeB,edgeA,vertical);
   float lum=dot(outgoingLight,vec3(.27,.57,.16));
   if(edgeStyle>1.5&&edgeStyle<2.5){
    vec3 shine=reflect(-normalize(vViewPosition),normalize(normal));
    float streak=pow(.5+.5*sin(shine.x*9.+shine.z*6.),6.);
    outgoingLight=shade*(.31+lum*1.19+streak*.67)+vec3(.96,.91,.8)*streak*.36;
   }else outgoingLight=shade*(.19+lum*1.05);
 }
`;
export function stageUniforms(){
 return {
  skyInfo:{value:new T.Vector4(0,1,1,1)},skyTop:{value:new T.Color()},skyFoot:{value:new T.Color()},
  skyPhoto:{value:null},roomLight:{value:new T.Vector4()},edgeA:{value:new T.Color()},edgeB:{value:new T.Color()},
  edgeArt:{value:null},edgeStyle:{value:0}
 }
}
function makeMirror(scene){
 const mirror=new Reflector(new T.PlaneGeometry(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});
 mirror.material.transparent=true;mirror.material.depthWrite=false;
 mirror.material.uniforms.intensity={value:0};
 mirror.material.fragmentShader='uniform float intensity;\n'+mirror.material.fragmentShader.replace('blendOverlay( base.rgb, color ), 1.0','base.rgb, intensity');
 mirror.renderOrder=-2;mirror.name='Зеркальная поверхность';scene.add(mirror);
 return mirror
}
// Secondary copies share one set of buffers and the live print. A tall
// stack costs four instanced draw calls, regardless of the number of copies.
function makeCopies(root){
 const cover=new T.MeshStandardMaterial({roughness:.65}),page=new T.MeshStandardMaterial({roughness:.8});
 const skin=new T.MeshStandardMaterial({roughness:.63}),spine=new T.MeshStandardMaterial({roughness:.79});
 const parts=[
  [new RoundedBoxGeometry(2.066,2.875,.179,2,.014),cover,0,0,.0895],
  [new RoundedBoxGeometry(1.991,2.81,.131,2,.009),page,.043,0,.09],
  [new T.PlaneGeometry(2.026,2.853),skin,.008,0,.1805],
  [new T.PlaneGeometry(.171,2.827),spine,-1.035,0,.0895]
 ];
 const dummy=new T.Object3D();
 const layers=parts.map(([geo,mat,x,y,z],i)=>{
  const mesh=new T.InstancedMesh(geo,mat,84);
  mesh.name='Тираж · '+['Крышки','Обрез','Печать','Корешок'][i];mesh.frustumCulled=false;
  mesh.castShadow=i===0;mesh.receiveShadow=true;root.add(mesh);
  const local=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,i===3?-Math.PI/2:0,0)),new T.Vector3(1,1,1));
  return {mesh,local}
 });
 return (s,d,scale,coverArt,art,depth,base,width)=>{
  let n=0;
  cover.color.set(s.binding);page.color.set(d.build.edge==='paper'?'#f4f0e5':d.build.ink);
  for(const [m,tex] of [[skin,coverArt],[spine,art('spine')]]){
   m.color.set(tex?0xffffff:s.binding);
   if(m.map!==tex){m.map=tex||null;m.needsUpdate=true}
  }
  for(let col=0;col<d.stage.copies;col++){
   const j=Math.ceil(col/2),sign=col%2?-1:1;
   const layersInColumn=col?d.stage.stack:d.stage.stack-1;
   for(let i=0;i<layersInColumn;i++){
    const x=col?sign*(width+1.28+2.35*(j-1))*scale.x:0;
    const y=col?(.64*j-.28)*scale.y:0;
    dummy.position.set(x,y,base+depth*i);
    dummy.rotation.set(0,0,.046*Math.sin(i*2.3+col)+(col?sign*-.12:0));
    dummy.scale.set(scale.x,scale.y,depth/.184);dummy.updateMatrix();
    for(const {mesh,local} of layers)mesh.setMatrixAt(n,new T.Matrix4().multiplyMatrices(dummy.matrix,local));
    n++
   }
  }
  for(const {mesh} of layers){mesh.visible=!!n;mesh.count=n;mesh.instanceMatrix.needsUpdate=true}
 }
}
export function scenography(scene,floor,trim,u,renderer){
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthWrite:false,depthTest:false,uniforms:u,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}',
  fragmentShader:skyShader+'varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);\n#include <colorspace_fragment>\n}'
 }));
 sky.name='Задник';sky.frustumCulled=false;sky.renderOrder=-20;scene.add(sky);
 const decor=new T.Group();decor.name='Экспозиция';scene.add(decor);
 const propag=new T.Group();decor.add(propag);
 const copies=makeCopies(propag);
 const plinth=new T.MeshStandardMaterial({roughness:.64});
 const circle=new T.Mesh(new T.CylinderGeometry(1,1,1,96),plinth);
 const square=new T.Mesh(new RoundedBoxGeometry(2,2,1,3,.036),plinth);
 circle.name='Подиум';square.name='Выставочный блок';circle.rotation.x=Math.PI/2;
 for(const m of [circle,square]){m.castShadow=true;m.receiveShadow=true;decor.add(m)}
 let mirror,clock=0,key='',cover;
 return {
  step(ms,stage){
   if(!stage?.float&&!(stage?.drift&&stage.window!=='none'))return false;
   clock+=Math.min(100,ms)*.001;return true
  },
  prepare(s,art,front,depth,closed,fly,orbit,transparent,t){
   const d=s.design,v=d.stage,b=d.build;
   const photo=art('backdrop'),image=photo?.image,at=t??clock;
   const {width:w,height:h}=renderer.domElement;
   const kind=v.sky==='photo'&&!photo?'color':v.sky;
   const surface=Object.keys(grounds).indexOf(v.ground);
   const custom=kind!=='stock'||surface>0||v.mount!=='none'||v.copies>1||v.stack>1||!!v.float||v.window!=='none';
   sky.visible=!transparent&&(kind!=='stock'||v.ground==='white');
   u.skyTop.value.set(kind==='stock'?'#ffffff':v.color);u.skyFoot.value.set(v.second);
   u.skyPhoto.value=photo||null;u.skyInfo.value.set(Object.keys(skies).indexOf(kind),image?w*image.height/h/image.width:1,w,h);
   const elevation=v.float*.011,stack=depth*(v.stack-1),height=v.mount==='none'?0:v.height*.01;
   const lifted=elevation*(1+.166*Math.sin(at*1.41));
   const shift=stack+height;
   u.roomLight.value.set(['none','panes','blinds'].indexOf(v.window),at*v.drift*.013,surface,Math.min(1,shift*4+lifted*3));
   u.edgeA.value.set(b.ink);u.edgeB.value.set(b.tail);u.edgeArt.value=art('edge')||null;
   u.edgeStyle.value=b.edge==='photo'&&!art('edge')?1:['paper','ink','foil','fade','photo'].indexOf(b.edge);
   const width=closed?1.06:2.08;
   const span=(width+Math.ceil((v.copies-1)/2)*2.35)*trim.x;
   const signature=[closed,v.copies,v.stack,depth,s.binding,b.ink,b.edge,d.media.spine,!!art('spine')].join('|');
   if(key!==signature||front!==cover){
    copies(s,d,trim,front,art,depth,-stack,width);key=signature;cover=front;
    renderer.shadowMap.needsUpdate=true
   }
   floor.position.z=-.004-shift;
   decor.visible=!fly;
   square.visible=v.mount==='block'||v.mount==='plate';circle.visible=v.mount==='disc';
   square.scale.set(span+.49,trim.y*1.88,height);
   const radius=Math.hypot(span,trim.y*1.62)+.27;
   circle.scale.set(radius,height,radius);
   square.position.z=circle.position.z=-stack-height*.5-.003;
   plinth.color.set(v.standColor);
   if(plinth.transparent!==(v.mount==='plate')){
    plinth.transparent=v.mount==='plate';plinth.opacity=plinth.transparent?.43:1;
    plinth.roughness=plinth.transparent?.09:.56;plinth.needsUpdate=true
   }
   const visible=!transparent&&!fly&&v.ground!=='none'&&(!orbit||custom);
   const reflect=visible&&['glass','steel','mirror'].includes(v.ground)&&v.reflection>0;
   if(reflect&&!mirror)mirror=makeMirror(scene);
   if(mirror){
    mirror.visible=reflect;mirror.position.z=floor.position.z+.002;
    mirror.material.uniforms.intensity.value=v.reflection*.01*(v.ground==='mirror'?1:v.ground==='glass'?.52:.29)
   }
   return {visible,custom,lifted,shift,at,pitch:elevation*.073*Math.cos(at*1.23),yaw:elevation*.08*Math.sin(at*.92),
    scale:v.copies>1?Math.max(1,span/width*.92):1+Math.min(.6,(shift+elevation)*.215)}
  },
  orient(up){
   if(mirror)mirror.visible=mirror.visible&&up
  }
 }
}
