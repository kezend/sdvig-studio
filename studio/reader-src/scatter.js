import {printPicker} from './print-surface.js';
import {looseCorners} from './rounding.js';
import {dieCut} from './ornaments.js';
import {papers} from '../lib/design.mjs';
import {usesThread} from '../lib/materials.mjs';
import * as T from 'three';
import {ease,gridLayout} from './performance.mjs';
import {paperContacts} from './paper-contact.js';
import {delayFor,fieldForces,response,settling} from './forces.mjs';
import {spatialMotion} from './spatial.mjs';
import {maskShader} from './atmosphere.js';
import {browsePose,spreadTracks,focusUnit} from './browse.mjs';
import {looseHeight,looseThickness,fitPrint,defaults} from './stock.mjs';
import {satin,repeat} from './satin.mjs';

const {sin,cos,PI,max,min,abs}=Math;
const mix=(a,b,t)=>a+(b-a)*t;
const V=T.Vector3;

// Integrate the bend along an arc. UV coordinates stay in the original
// print frame. Different parts of the leaf trail the sewn edge in flight.
const vertexShader=`
 uniform float curl, twist;
 uniform vec4 flexure,neighbourA,neighbourB;
 uniform vec2 cloth;
 uniform vec3 lightDir;
 uniform float browseLight;
 uniform mat4 beforeLeaf,afterLeaf;
 uniform vec4 bendPair;
 uniform vec2 proximity;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 // Project into the neighbour's sheet coordinates. Only the side of
 // this leaf facing that neighbour receives the soft contact shadow.
 vec3 droop(vec2 at, vec4 f){
   float edge=.5+.5*at.x*f.w;
   float t=at.y/${looseHeight/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/looseHeight}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${looseHeight/2});
   vec2 xy=clamp(q.xy,-bounds,bounds);
   float k=bend.x+bend.y*xy.y;
   vec3 delta=vec3(xy,.5*k*xy.x*xy.x+droop(xy,sheetFlex).x)-q;
   float rr=dot(delta,delta);
   float facing=dot(mat3(other)*axis,delta)*inversesqrt(.001+rr);
   float wrap=.24+.76*smoothstep(-.19,.7,facing);
   float ambient=wrap/(1.+8.5*rr);
   if(browseLight<.001)return ambient;
   // Project the softbox onto the adjacent sheet. The caster must be in
   // front of this receiver. Widen the penumbra with their separation.
   vec3 dir=normalize(mat3(other)*ray);
   float gap=delta.z*sign(dir.z);
   float distanceToLight=gap/max(.14,abs(dir.z));
   vec2 outside=abs(q.xy+dir.xy*distanceToLight)-bounds;
   float edge=length(max(outside,0.))+min(0.,max(outside.x,outside.y));
   float width=.115+.255*clamp(distanceToLight,0.,2.);
   float veil=(1.-smoothstep(-.48*width,width,edge))*smoothstep(.0,.13,gap);
   veil*=smoothstep(.1,.45,abs(dir.z))/(1.+.21*gap*gap);
   return mix(ambient,max(.39*ambient,veil),browseLight);
 }
 void main(){
   paperUV=position.xy/vec2(2.,${looseHeight})+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float halfSin=sin(a*.5);
   float dz=abs(k)<.0001?0.:2.*halfSin*halfSin/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   vec3 sag=droop(position.xy,flexure);
   dz+=sag.x;tangent.z+=sag.y;crossGrain.z+=sag.z;
   vec3 axis=cross(tangent,crossGrain);
   paperNormal=normalMatrix*axis;
   vec3 local=vec3(dx,y,dz+position.z);
   vec4 p=modelViewMatrix*vec4(local,1.);
   if(cloth.x>.001){
    vec3 world=(modelMatrix*vec4(local,1.)).xyz;
    float a=world.x*.68+world.y*.28-cloth.y*1.27;
    float b=world.y*.94-world.x*.16+cloth.y*.8;
    float z=cloth.x*(.72*sin(a)+.32*sin(b));
    vec2 g=cloth.x*vec2(.4896*cos(a)-.0512*cos(b),.2016*cos(a)+.3008*cos(b));
    p+=viewMatrix*vec4(0.,0.,z,0.);
    paperNormal-=mat3(viewMatrix)*vec3(g,0.)*length(paperNormal);
   }
   vec3 ray=vec3(0.,0.,1.);
   if(browseLight>.001)ray=(normalize(-p.xyz)+.14*lightDir)*normalMatrix;
   contactShade=1.;
   if(proximity.x>0.)contactShade-=proximity.x*shelter(local,axis*face,beforeLeaf,bendPair.xy,neighbourA,ray);
   if(proximity.y>0.)contactShade-=proximity.y*shelter(local,axis*face,afterLeaf,bendPair.zw,neighbourB,ray);
   contactShade=max(.34,contactShade);
   eyeRay=-p.xyz;
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`;
const fragmentShader=`
 ${maskShader}
 ${satin}
 uniform sampler2D ink,verso,fibres,otherHalf;
 uniform float onTable,glass,hasBack,picked,focal,defocus,printScale;
 uniform vec3 lightDir, tint, paperTint;
 uniform float gain, shade, mist, opacity, joinSide, transmission;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 void main(){
   vec2 st=paperUV;
   vec3 n=normalize(paperNormal);
   bool back=face<-.5;
   if(back){st.x=1.-st.x;n=-n;}
   vec2 uv=vec2(st.x,(st.y-.5)*printScale+.5);
   vec2 rev=vec2(1.-uv.x,uv.y);
   // A through cut belongs to this physical sheet. Even when the
   // reverse shows the other half of a spread the hole stays in place.
   vec4 recto=texture2D(ink,back?rev:uv,1.55*defocus);
   #ifdef DIE_CUT
    if(recto.a<.46)discard;
   #endif
   vec3 front=recto.rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?uv:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,uv,1.55*defocus).rgb;
   vec3 transmitted=back?front:behind;
   vec2 surface=paperUV*vec2(${repeat.join(',')});
   float pulp=silkTooth(fibres,surface,texture2D(fibres,surface).r-.549);
   float inkLevel=1.-dot(printRGB,vec3(.21,.72,.07));
   printRGB*=paperTint*(1.+pulp*(.132-.061*inkLevel)-.046*inkLevel);
   printRGB*=mix(vec3(1.),transmitted,(transmission*.06+.31*glass*(1.-.67*focal))*(1.-.55*pulp));
   float key=max(dot(n,lightDir),0.);
   float rim=pow(max(0.,1.-abs(n.z)),3.);
   float falloff=1.-mist*smoothstep(23.,108.,depth);
   float glint=silkLight(n,normalize(eyeRay),lightDir,inkLevel,pulp);
   vec3 softbox=mix(tint,vec3(1.),.78-.24*inkLevel);
   vec3 diffuse=printRGB*(vec3(.352,.351,.348)+softbox*.91*key);
   vec2 edge=min(st,1.-st)/max(fwidth(st),vec2(.0001));
   if(joinSide*(paperUV.x-.5)<0.)edge.x=10000.;
   float cut=1.-smoothstep(.0,.72,min(edge.x,edge.y));
   vec3 colour=((diffuse+glint*softbox)*contactShade+cut*.075)*shade;
   float body=.715+.35*abs(dot(n,lightDir));
   colour=mix(colour,printRGB*(body+.145*glass)+glint*(1.-.6*glass),onTable);
   float gutter=joinSide<0.?1.-paperUV.x:paperUV.x;
   float fold=abs(joinSide)*(1.-.5*glass);
   colour*=1.-fold*(.31*exp(-gutter*93.)+.099*exp(-gutter*23.));
   colour+=printRGB*fold*.025*shade*exp(-pow(abs(gutter-.074)*16.,2.));
   float line=1.-smoothstep(.75,1.8,min(edge.x,edge.y));
   colour=mix(colour,vec3(.96,.034,.012),line*picked);
   colour*=mix(1.,.092+.18*glass,defocus);
   if(abs(face)<.5)colour=vec3(.83,.824,.81)*shade*contactShade*(.54+.46*key);
   float sweep=exp(-pow(abs((gl_FragCoord.x/bufferSize.x-.5)*5.-beam),2.)*5.);
   colour*=mix(vec3(1.),vec3(1.13,.14,.12),rig.w*(1.-onTable));
   colour*=1.+rig.z*(1.-onTable)*(sweep*1.1-.64)+rig.y*(rim*.6-.13)*(1.-onTable);
   colour*=handShade((36.-depth)*.18);
   gl_FragColor=vec4(colour*gain*falloff*falloff,opacity*(1.-glass*.29*(1.-.94*focal)));
   #include <colorspace_fragment>
 }`;

// One continuous sewn line. Reuse its rings instead of allocating and
// uploading a new TubeGeometry and material on every animation frame.
function filament(count,lightDir,mist){
 const sides=9,steps=max(24,count*6);
 const points=Array.from({length:max(2,count)},()=>new V());
 const path=new T.CatmullRomCurve3(points,false,'catmullrom',.42);
 const g=new T.BufferGeometry(),indices=[];
 const p=new T.BufferAttribute(new Float32Array((steps+1)*sides*3),3).setUsage(T.DynamicDrawUsage);
 const n=new T.BufferAttribute(new Float32Array(p.array.length),3).setUsage(T.DynamicDrawUsage);
 const colour=new T.BufferAttribute(new Float32Array(p.array.length),3);
 const cx=[],cy=[];
 for(let j=0;j<sides;j++){
  cx.push(cos(2*PI*j/sides));cy.push(sin(2*PI*j/sides))
 }
 for(let i=0;i<=steps;i++)for(let j=0;j<sides;j++){
  const a=i*sides+j,b=i*sides+(j+1)%sides;
  const intensity=.9+.1*cos(j*6*PI/sides+i*.89);
  colour.setXYZ(a,intensity,intensity,intensity);
  if(i)indices.push(a-sides,b-sides,a,b-sides,b,a)
 }
 g.setAttribute('position',p);g.setAttribute('color',colour);g.setAttribute('normal',n);g.setIndex(indices);
 const mesh=new T.Mesh(g,new T.ShaderMaterial({
  side:T.DoubleSide,vertexColors:true,uniforms:{lightDir,mist,dye:{value:new T.Color()}},
  vertexShader:`varying vec3 yarn,axis; varying float depth;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    depth=-p.z;yarn=color;axis=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`varying vec3 yarn,axis; varying float depth;
   uniform vec3 lightDir,dye;uniform float mist;
   void main(){
    vec3 n=normalize(axis);
    float diffuse=max(0.,dot(n,lightDir));
    float sheen=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),12.);
    vec3 colour=yarn*dye*(.52+.92*diffuse)+vec3(.065)*sheen;
    float fade=1.-mist*smoothstep(23.,108.,depth);
    gl_FragColor=vec4(colour*fade*fade,1.);
    #include <colorspace_fragment>
   }`
 }));
 mesh.name='Нить · разлёт';mesh.frustumCulled=false;
 const at=new V(),next=new V(),tangent=new V(),u=new V(),v=new V();
 function update(radius,length=count){
  mesh.visible=radius>.0001&&length>1;
  if(!mesh.visible)return;
  if(path.points.length!==length)path.points=points.slice(0,length);
  path.getPoint(0,at);u.set(0,0,1);
  for(let i=0;i<=steps;i++){
   path.getPoint(min(1,(i+1)/steps),next);
   if(i<steps)tangent.subVectors(next,at).normalize();
   if(Math.abs(tangent.dot(u))>.99)u.set(0,1,0);
   v.crossVectors(tangent,u).normalize();u.crossVectors(v,tangent);
   for(let j=0;j<sides;j++){
    const a=cx[j],b=cy[j],x=a*u.x+b*v.x,y=a*u.y+b*v.y,z=a*u.z+b*v.z;
    n.setXYZ(i*sides+j,x,y,z);
    p.setXYZ(i*sides+j,at.x+radius*x,at.y+radius*y,at.z+radius*z)
   }
   at.copy(next)
  }
  p.needsUpdate=n.needsUpdate=true
 }
 return {mesh,points,update}
}

export function scatter(rows,images,{trim={x:1,y:1},uniforms={},fibres=null,reverse=[],leafAt=()=>null,transmission={value:defaults.translucency/100}}={}){
 const group=new T.Group();group.name='Разлёт';
 const geo=new T.BoxGeometry(2,looseHeight,looseThickness,32,16,1);
 // The contact shadow stays on the glass. Its footprint narrows as the
 // page turns edge-on and the penumbra widens as it leaves the surface.
 const shadowGeo=new T.PlaneGeometry(4,4.8);
 function shadowMaterial(){return new T.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${looseHeight/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}
 const cloth={value:new T.Vector2()},onTable={value:0},glass={value:0};
 const browseLight={value:0};
 const lightDir={value:new V()},tint={value:new T.Color()},gain={value:1},mist={value:0};
 const prints=images.map(image=>{
  const ink=fitPrint(new T.Texture(image));
  ink.colorSpace=T.SRGBColorSpace;ink.anisotropy=4;ink.needsUpdate=true;
  return ink
 });
 const sheets=rows.flat().map(n=>{
  const ink=prints[n-1],verso=prints[reverse[n]-1];
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{
   flexure:{value:new T.Vector4(0,0,0,0)},neighbourA:{value:new T.Vector4(0,0,0,0)},neighbourB:{value:new T.Vector4(0,0,0,0)},
   beforeLeaf:{value:new T.Matrix4()},afterLeaf:{value:new T.Matrix4()},bendPair:{value:new T.Vector4()},proximity:{value:new T.Vector2()},
   ...uniforms,cloth,onTable,glass,transmission,browseLight,printScale:{value:ink.repeat.y},verso:{value:verso||ink},otherHalf:{value:ink},hasBack:{value:+!!verso},fibres:{value:fibres},picked:{value:0},
   ink:{value:ink},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir,tint,gain,mist
  }});
  const sheet=new T.Mesh(geo,mat);
  sheet.name='Лист '+n;sheet.userData.page=n;
  group.add(sheet);return sheet
 });
 // Reuse the original proof on removal. An SVG or a custom format only
 // regenerates the affected low-res canvases, never the entire PDF.
 const lefts=new Set(rows.filter(row=>row.length>1).map(row=>row[0]));
 let corner=0,rounded=[];
 function finish(radius,file){
  if(corner!==radius){
   for(const g of rounded)g.dispose();
   corner=radius;
   rounded=corner?[-1,1].map(side=>looseCorners(geo,side,corner*.0032,looseHeight)):[]
  }
  for(const sheet of sheets){
   const n=sheet.userData.page,ink=prints[n-1],left=lefts.has(n),leaf=leafAt(n);
   sheet.geometry=corner?rounded[left?0:1]:geo;
   const stencil=leaf?.shape==='svg'&&leaf.stencil?file(leaf.stencil)?.image:null;
   const prev=ink.userData;
   if(!leaf&&!prev.leaf||prev.leaf===leaf&&prev.stencil===stencil)continue;
   const base=images[n-1];
   if(ink.image!==base)ink.image.width=ink.image.height=1;
   ink.image=dieCut(base,leaf,left,stencil);
   ink.needsUpdate=true;
   prev.leaf=leaf;prev.stencil=stencil;prev.cut=!!leaf&&leaf.shape!=='none';
   // Opaque sheets can use early depth rejection while the stack closes.
   if(!!sheet.material.defines.DIE_CUT!==prev.cut){
    if(prev.cut)sheet.material.defines.DIE_CUT=1;
    else delete sheet.material.defines.DIE_CUT;
    sheet.material.needsUpdate=true
   }
   const m=sheet.material.uniforms;
   if(uniforms.paperTint)m.paperTint=leaf?.paper?{value:new T.Color(papers[leaf.paper].color)}:uniforms.paperTint;
   // Refresh the shader's uniform reference if a special stock is removed.
   sheet.material.uniformsNeedUpdate=true
  }
 }
 const shadows=sheets.map(()=>{const s=new T.Mesh(shadowGeo,shadowMaterial());s.visible=false;group.add(s);return s});
 const count=sheets.length,thread=filament(count,lightDir,mist);group.add(thread.mesh);
 const contacts=paperContacts(sheets,rows);
 const masses=new Float32Array(count),softness=new Float32Array(count);
 const lightRotation=new T.Quaternion(),flatRotation=new T.Quaternion();
 const placed=new V(),hook=new V(),tmp=new T.Quaternion();
 const euler=new T.Euler(0,0,0,'ZYX'),section=new T.Euler(0,0,0,'YXZ');
 const ribbon=new T.Quaternion(),portraitTurn=new T.Quaternion();
 const vertical=new V(0,0,1);
 const inverse=sheets.map(()=>new T.Matrix4());
 const edgeTint=new T.Color();
 const pose={},browseRotation=new T.Quaternion(),browsePosition=new V();
 const relative=new T.Quaternion(),stepRotation=new T.Quaternion();
 const track=spreadTracks(rows.length);
 const joint=new V(),axisX=new V(1,0,0),axisY=new V(0,1,0),hingeRotation=new T.Quaternion();
 // Keep the inner edge on the hinge after the vertex shader curves the paper.
 function join(center,rotation,side,angle,scale,curl,gap){
  rotation.multiply(hingeRotation.setFromAxisAngle(axisY,-side*angle));
  const width=abs(curl)<.0001?1:sin(curl)/curl;
  const depth=abs(curl)<.0001?0:(1-cos(curl))/curl;
  center.add(joint.set(side*(width+gap),0,-depth).applyQuaternion(rotation).multiplyScalar(scale))
 }
 let grid,pivots,ratio,coverage,sequence;
 const rollTurns=new Float32Array(count).fill(NaN);
 const levels=new Float32Array(count);
 const stack=Array.from({length:count},(_,i)=>i);
 const pairs=rows.map(row=>row[0]-1);
 // Local contact heights in units of half a page. Sheets elsewhere on
 // the glass should stay flat even after a stack of 125 selections.
 function stackHeights(desk){
  const marks=desk.marks;
  const layers=sequence?pairs:stack,cells=sequence?pivots:grid;
  layers.sort((a,b)=>(marks.get(a+1)?.order||0)-(marks.get(b+1)?.order||0)||a-b);
  for(let k=0;k<layers.length;k++){
   const i=layers[k],cell=cells[i],a=marks.get(i+1);
   let floor=0;
   if(a?.order){
    for(let j=0;j<k;j++){
     const below=layers[j],b=marks.get(below+1);
     const width=sequence?cell.span+cells[below].span+.02:2.02;
     const x=abs((cell.x-cells[below].x)/cell.scale+a.x-(b?.x||0));
     if(x>=width)continue;
     const y=abs((cell.y-cells[below].y)/cell.scale+a.y-(b?.y||0));
     if(y>=looseHeight+.02)continue;
     const overlap=ease(min(width-x,looseHeight+.02-y)/.08);
     floor=max(floor,overlap*(levels[below]+.035+.19*(b?.lift||0)))
    }
   }
   levels[i]=floor+.56*(a?.lift||0)+1.2*sin(PI*ease(a?.turn||0))
  }
 }
 // The separated boards, sewn loops and signatures stay in the same
 // world coordinate system as the print meshes during a transition.
 const parts=new T.Group();group.add(parts);
 const board=new T.BoxGeometry(2.07*trim.x,2.93*trim.y,.084);
 const jacket=new T.MeshStandardMaterial({roughness:.65});
 const strand=new T.MeshStandardMaterial({roughness:.86});
 const loop=new T.TorusGeometry(.24,.016,8,56);
 for(const side of [-1,1]){
  const panel=new T.Mesh(board,jacket);panel.position.set(side*3.42,side*3.75,side*2.7);
  panel.rotation.set(-.88,-.14,-.24);panel.scale.setScalar(1.46);parts.add(panel)
 }
 const loops=Array.from({length:Math.ceil(rows.length/5)},()=>{
  const hoop=new T.Mesh(loop,strand);hoop.name='Стежок тетради';hoop.visible=false;group.add(hoop);
  return hoop
 });
 const drift=new Map(),motion=spatialMotion();
 function update(frame,aspect,fill,light,brightness){
  let proof=null;
  const {expanded,clock:t,travel=0,weights:[archive,tunnel,wave],page,rx,ry,flex=defaults.flexLeaf/100}=frame;
  const pull=ease(expanded);
  const [gravity=0,explode=0,gallery=0,layers=0,custom=0]=frame.weights.slice(3);
  const opts=frame.options,space=opts?.design;
  const sewn=usesThread(opts);
  if(sewn)thread.mesh.material.uniforms.dye.value.set(opts.thread);
  const amount=.45+.011*(space?.scatter??50);
  const span=min(1,aspect*1.22,fill*1.38);
  parts.visible=explode*pull>.001;
  if(parts.visible){
   jacket.color.set(opts?.binding||'#142544');if(sewn)strand.color.set(opts.thread);

   parts.scale.setScalar(explode*pull*span*amount)
  }
  const desk=frame.desk,d=(desk?.level||0)*archive;
  sequence=desk?.sequence;
  const units=sequence?rows.length:count;
  const spatial=motion(frame,units,aspect,fill,trim,(space?.scatter??50)/100);
  cloth.value.set(spatial.cloth*pull,t);
  const forces=space?.forces,applyForces=fieldForces(forces,aspect,fill,t);
  const paper=!!forces?.paper&&!frame.anchor&&d<.999;
  const alive=paper?ease((expanded-.22)/.68)*(1-d):0;
  if(alive){
   for(let i=0;i<count;i++){
    const stock=prints[i].userData.leaf;
    const r=response(stock?.weight||space.weight||140,papers[stock?.paper||opts.paper]?.bulk);
    softness[i]=r.flex;
    if(sequence){
     const pair=sequence.pages[i+1],n=pair.number-1;
     if(pair.side<=0)masses[n]=r.mass;else masses[n]=(masses[n]+r.mass)*.5
    }else masses[i]=r.mass
   }
  }
  const landingAge=frame.age??max(0,t-(frame.branchTime||0));
  // Connected concertina and cloth edges cannot flutter independently.
  // In a dense stack the free deflection is limited by the layer pitch.
  const linked=spatial.pleat+spatial.cloth+spatial.band;
  const boundPose=spatial.rigid+layers+explode+wave+spatial.steps;
  const bendRoom=1-linked-(spatial.rigid-linked)*.975-.9*spatial.steps-.55*spatial.cascade
   -layers*(1-min(1,1.02*amount/units))-explode*(1-min(1,1.12*amount/units))-wave*(1-min(1,3.2/units));
  const constrained=boundPose>.99999&&max(spatial.strongest,wave,layers,explode)>.99999&&expanded===1;
  const restTime=alive&&forces.settle?landingAge/forces.drop:0;
  const resting=ease((restTime-.4)/.6)*alive;
  const releaseStock=alive&&forces.collisions?ease((restTime-.1)/.215)*alive:0;
  const traffic=ease((units-30)/135);
  if(releaseStock&&spatial.cloth)cloth.value.x*=1-releaseStock;
  if(resting){
   parts.scale.multiplyScalar(1-resting);parts.visible=parts.visible&&resting<.999;
   cloth.value.x*=1-resting
  }
  const extras=gravity+explode+gallery+layers+custom+spatial.total;
  const threadSpines=!!sequence;
  for(const hoop of loops)hoop.visible=false;
  const browsing=ease((desk?.fan||0)+(desk?.ring||0));
  browseLight.value=browsing*d*pull;
  if(alive)browseLight.value=max(browseLight.value,alive);
  onTable.value=d*pull*(1-browsing);glass.value=(desk?.glass||0)*onTable.value;
  if(aspect!==ratio||fill!==coverage){
   ratio=aspect;coverage=fill;grid=gridLayout(rows,aspect,fill);
   pivots=rows.flatMap(row=>{
    const first=grid[row[0]-1],last=grid[row.at(-1)-1];
    const center={...first,x:(first.x+last.x)*.5,span:row.length};
    return row.map(()=>center)
   });

  }
  lightDir.value.fromArray(light.loc).normalize();
  tint.value.set(light.key).lerp(edgeTint.set(light.edge),.11);
  gain.value=brightness;mist.value=.91*tunnel;
  group.rotation.set(rx*pull,ry*pull,0,'YXZ');
  const collective=alive&&forces.collisions?boundPose*alive:0;
  group.position.set(0,0,0);
  // A force acting on a connected surface or a compressed stack acts at
  // its centre of mass. Fade back to free bodies while they come apart.
  if(applyForces&&collective>0){
   const f=applyForces(group.position,0,.5,collective*(1-resting),space.weight/140);
   group.position.set(f.dx,f.dy,f.dz);
   if(f.angle)group.rotateOnAxis(forces.axis==='z'?vertical:forces.axis==='y'?axisY:axisX,f.angle)
  }
  const portrait=aspect<.88;
  // Fit the whole envelope of the moving ribbon, not just its first pose.
  const fit=portrait?min(fill*.695,aspect*.88):min(1.28,fill*1.32,aspect*.536);
  const crowd=ease((units-32)/100);
  const waveSize=(sequence?1.02:1.27)*(1-crowd*(portrait?.18:.07));
  const lane=min(1,aspect/.95);
  // Withdraw the camera from the helix first. Only then let nearby
  // sheets drift towards its optical axis. Keep the start at folio 1
  // regardless of the time the audience spent in the other formations.
  const approach=ease((min(tunnel,expanded)-.45)/.55);
  const corridor=ease((units-1)/14);
  const passage=max(0,units-(sequence?16:28))*.5*(1-cos(travel*.236))*approach;
  // Stretch the parade in depth before bringing its projected centres
  // together. The same corridor works in reverse on the way to the desk.
  const coil=1-(1-tunnel)**2;
  const compact=4*tunnel*(1-tunnel);
  const release=1-.19*sin(PI*expanded)**2;
  const pointer=desk?.held||desk?.hover;
  const hover=(sequence?pivots:grid)[pointer-1],held=desk?.marks.get(pointer);
  let raised=0;
  if(d>0){
   stackHeights(desk);
   for(const a of desk.marks.values())raised=max(raised,ease(a.focus))
  }
  for(let i=0;i<count;i++){
   const sheet=sheets[i],idx=i+1,m=sheet.material.uniforms;
   const pair=sequence?.pages[idx],cell=pair?pivots[i]:grid[i];
   const leader=pair?.first||idx,wing=pair?.side||0;
   const n=(pair?.number||idx)-1,u=n/max(1,units-1);
   const state=desk?.marks.get(leader),selected=desk?.selected===leader;
   const close=ease(state?.focus||0),height=state?.lift||0;
   const crease=wing&&selected?desk.crease||0:0;
   m.joinSide.value=wing;
   const offsetX=cell.x+(state?.x||0)*cell.scale,offsetY=cell.y+(state?.y||0)*cell.scale;
   const breeze=hover&&!desk.close?Math.exp(-((hover.x+(held?.x||0)*cell.scale-offsetX)**2+
     (hover.y+(held?.y||0)*cell.scale-offsetY)**2)/(cell.scale**2*9)):0;
   const back=reverse[idx],shadow=shadows[i];
   const detail=selected||close||expanded<.68&&(idx===page||idx===page+1);
   m.ink.value=(detail&&frame.hd?.(idx))||prints[i];
   m.otherHalf.value=(detail&&wing&&frame.hd?.(idx-wing))||prints[i-wing];
   m.verso.value=(detail&&back&&frame.hd?.(back))||prints[back-1]||prints[i];
   m.focal.value=onTable.value*close;
   m.defocus.value=d*pull*raised*(1-close)*ease((expanded-.58)/.42);
   m.picked.value=frame.pointed===leader?1:selected&&frame.t==null?onTable.value*(1-close)*ease((expanded-.7)/.3):0;
   m.opacity.value=1;sheet.material.polygonOffset=false;
   m.proximity.value.set(0,0);
   m.flexure.value.set(0,0,0,0);
   sheet.material.transparent=glass.value>.001;sheet.material.depthWrite=!sheet.material.transparent;
   const anchor=frame.anchor===leader;
   const distance=abs(leader-page)/count;
   const gathering=frame.anchor&&!anchor;
   const [delay,ramp]=gathering?[.32+.27*distance,.635-.25*distance]:delayFor(forces?.lag||0,u,distance,spatial.vortex);
   const mass=alive?masses[n]:1;
   const slowdown=alive*(Math.sqrt(mass)-1)*.52;
   const lift=ease((expanded-delay)/ramp-slowdown*sin(PI*ease((expanded-delay)/ramp))*.32);
   sheet.visible=lift>.0002;
   const reversed=!!(!pair&&state?.back&&back);
   const facePage=reversed?back:idx;
   const side=anchor?(wing||(facePage===page?-1:1)):(leader<=page?-1:1);
   const bank=wing?(leader<page?-1:1):side;
   const origin=wing?0:side;
   const swish=sin(PI*lift);
   const phi=u*PI*2.35-t*.66-.91;
   const depth=cos(phi);
   const arch=.35*sin(t*.71+cell.x*.22+cell.row*.63);
   const orbit=n*.604+travel*.19;
   const clearance=(1-approach)*(1-ease((n-passage)/18));
   // On a very short edition there are no distant leaves at the back
   // of the tunnel. Keep its entrance in view, also on a narrow phone.
   const radius=mix(min(3,units*.48),4.72,corridor)+.38*sin(n*.158+t*.55)+clearance*3.1;
   const z=mix(13-n*2,36-(12.4+(n-passage)*(sequence?1.19:.765))*lane,corridor);
   // Freeze the branch of the angle during a morph so a rotating leaf
   // cannot suddenly flip through 180 degrees midway to the next shape.
   const roll=orbit-PI/2;
   if(frame.t!=null){
    const ref=frame.branchTime!=null||frame.t<26.9?0:(26.9-21.7)*1.47;
    rollTurns[i]=Math.round((n*.604+ref*.19-PI/2)/(2*PI))
   }else if(tunnel===0||(tunnel===1&&lift===1)||Number.isNaN(rollTurns[i]))rollTurns[i]=Math.round(roll/(2*PI));
   // A travelling, twisted ribbon. Each page is a separate curved surface.
   const length=portrait?17.1:20.1;
   const wx=(u-.5)*length+.55*sin(phi);
   const wy=3.10*sin(phi)+.41*sin(2*phi+.34);
   const wz=4.05*depth*fit*release;
   const waveX=(portrait?-wy:wx)*fit*release,waveY=(portrait?wx:wy)*fit*release;
   const gx=cell.x,gy=cell.y+arch*.21;
   placed.set(
    (gx*archive+waveX*wave)*(1-tunnel)+radius*cos(orbit)*lane*coil,
    (gy*archive+waveY*wave)*(1-tunnel)+radius*sin(orbit)*lane*coil,
    (arch-cell.x**2*.008)*archive+(z-16*clearance)*tunnel+wz*wave
   );
   let size=(archive*cell.scale+tunnel*lane*(sequence?1.035:1.29)+wave*fit*release*waveSize)*(1-.44*compact);
   let ax=.07*sin(t+cell.row)*archive-.46*tunnel;
   let ay=-cell.x*.015*archive+.2*tunnel;
   let az=.012*sin(t+cell.x*.21)*archive;
   let fold=0;
   if(extras){
    // Work in spread coordinates until the last join. Both halves must
    // see identical offsets and rotations even with a pointer between them.
    const add=(w,x,y,z,k,a=0,b=0,c=0,crease=0)=>{
     placed.x+=w*x;placed.y+=w*y;placed.z+=w*z;
     size+=w*k;ax+=a*w;ay+=b*w;az+=c*w;fold+=w*crease
    };
    for(const shape of spatial.active)shape(n,add);
    if(gravity){
     // Adjacent cells move in different depth bands. Limit the idle
     // excursion to one cell even in the densest mobile layout.
     const edge=cell.scale,range=min(amount,1.74*edge);
     const x=cell.x*1.03+sin(t*.72+n*3.8)*.72*range,y=cell.y+cos(t*.81+n*1.19)*.64*range;
     const tier=(Math.round(2*cell.x/(4.58*edge))&2)+(cell.row&1);
     const z=units<3?1.6*sin(n*.45+t*.46):edge*((tier-1.5)*2.8+.32*sin(n*.45+t*.46));
     let v=drift.get(leader);
     // Scrubs and renders are functions of time, independent of any
     // inertia left by the mouse in the interactive preview.
     if(frame.t!=null)v=null;
     else if(!v&&frame.cursor){v={x:0,y:0,dx:0,dy:0,t};drift.set(leader,v)}
     if(v){
      const dt=min(.05,max(0,t-v.t));v.t=t;
      const dx=x-(frame.cursor?.x??0)*aspect,dy=y-(frame.cursor?.y??0);
      const f=frame.cursor?amount*65/(1+dx*dx+dy*dy)**1.62:0;
      for(const dir of ['x','y']){
       v['d'+dir]=((v['d'+dir]+dt*(f*(dir==='x'?dx:dy)-v[dir]*14))*Math.exp(-dt*3.8));
       v[dir]+=v['d'+dir]*dt
      }
     }
     add(gravity,x+(v?.x||0),y+(v?.y||0),z,edge*.87,.3*cos(n+t),.29*sin(t+n*.86),.14*cos(t*.62+n)+(v?.x||0)*.13)
    }
    const ratio=span*amount;
    if(explode){
     const stack=Math.floor(n/5),step=(stack*1.3+n*.27)/max(1,Math.floor((units-1)/5)*1.3+(units-1)*.27)-.5;
     add(explode,step*4.85*ratio,step*7.5*ratio,step*5.7*ratio,span*1.42,-.92,.1,-.28)
    }
    if(layers){
     const j=u-.5;
     add(layers,j*9*ratio,j*5*ratio,j*14*ratio,1.72*span,-.42,-.65,.08)
    }
    if(gallery){
     // Use the long side for a row of three, centring the incomplete
     // last row. Move a passing row aside before it clips the camera.
     const vertical=aspect<fill*1.14,row=Math.floor(n/3),r=Math.ceil(units/3);
     const width=min(3,units-row*3),col=n%3-(width-1)/2;
     const travel=(r-1)*(.5-.5*cos(t*min(.18,5/max(1,r-1))));
     const z=18+(travel-row)*7.9;
     const pitch=(vertical?3.2:4.48)*(.91+.21*amount);
     const length=7.98*(vertical?fill:aspect),cross=7.98*(vertical?aspect:fill);
     const k=min(1.14,cross/(vertical?4.6:3.26),length/((width-1)*pitch+(vertical?3.08:4.24)));
     const along=col*pitch*k,pass=ease((z-18)/13)*(cross*.64+k*2.7)*(row%2?-1:1);
     add(gallery,vertical?pass:along,vertical?along:pass,z,k,vertical?.32*col:0,vertical?0:-.42*col)
    }
    if(custom){
     const v=frame.placements?.get(leader);
     if(v)add(custom,v.x*min(1,aspect),v.y,v.z,v.scale,0,v.tilt*PI/180,v.angle*PI/180);
     else add(custom,cell.x,cell.y,-.35+sin(n*.47)*.3,cell.scale*.94)
    }
   }
   // Interpolate signed joint angles instead of asking the quaternion to
   // choose a shortest path anew at every frame. In portrait that path
   // changes sign when the transported sheet passes a half revolution.
   tmp.setFromEuler(euler.set(ax*lift,ay*lift,(az+(roll-2*PI*rollTurns[i])*tunnel)*lift));
   if(wave){
    // Transport each section along the analytic tangent of the wave.
    // Twist about that tangent to fan out along the inner radius.
    const dx=length/(2.35*PI)+.55*depth;
    const dy=3.1*depth+.82*cos(2*phi+.34),dz=-4.05*sin(phi);
    ribbon.setFromEuler(section.set(
     Math.atan2(dy,Math.hypot(dx,dz))*wave*lift,Math.atan2(-dx,-dz)*wave*lift,
     (.54*depth+.19*sin(phi+.73))*wave*lift));
    if(portrait)ribbon.premultiply(portraitTurn.setFromAxisAngle(vertical,PI/2*wave*lift));
    tmp.premultiply(ribbon)
   }
   const flutter=sin(n*.145+4.4*lift);
   sheet.position.set(
    mix(origin,placed.x,lift)+swish*(bank*(portrait?.31:.92)+.24*flutter),
    placed.y*lift+swish*.69*sin(n*.112+lift*2),
    mix(.084+.025*(1-distance),placed.z,lift)+swish*(.93+.49*flutter)
   );
   sheet.scale.setScalar(mix(.984,size,lift)*(1-(portrait?.21:.07)*swish));
   sheet.quaternion.setFromEuler(euler.set(0,-origin*(frame.hinge||0)*(1-lift),0)).multiply(tmp);
   if(swish)sheet.rotateY(swish*(-bank*.62+.17*flutter));
   let angle=mix(frame.hinge||0,.04*archive+.11*tunnel+.07*wave*(1-crowd)+fold,lift)+swish*.15*flex;
   m.curl.value=(.13*archive+.33*tunnel+.21*wave+.082*sin(n*.17+1.45*t))*lift+swish*bank*.56*flex;
   if(wing)m.curl.value*=.45;
   m.curl.value*=1-.88*extras;m.twist.value=0;
   m.twist.value=(.057+.035*wave)*sin(t*1.18+n*.122)*lift+swish*.13*flutter*flex;
   // A solo endpaper travels at the same pitch as the paired prints.
   // Their gutters suppress twist, so match that bend at the free end too.
   if(wave&&sequence&&!wing){m.curl.value*=1-.55*wave;m.twist.value*=1-wave}
   m.shade.value=mix(.59,1,lift)*(.97-.21*wave*(1-depth)-.035*cos(n*.84));
   if(frame.pointed===leader)m.shade.value+=.22;
   const tableMix=d*lift;
   let flip=0;
   const contact=(frame.anchor?ease((expanded-.94)/.06):ease((tableMix-.84)/.16))*(1-browsing);
   shadow.visible=contact>.001&&close<.56;
   sheet.renderOrder=tableMix>.8?2+(state?.order||0)+(close>.05?1000000:0):0;
   if(tableMix>0){
    const level=height*.56+breeze*.047,spin=ease(state?.turn||0);
    const high=sin(spin*PI);
    const dz=.012+cell.scale*(levels[leader-1]+.047*breeze);
    const top=11.4*close;
    placed.set(mix(offsetX,0,close),mix(offsetY,0,close),dz+top);
    sheet.position.lerp(placed,tableMix);
    const scale=mix(cell.scale,15.96*focusUnit(aspect,fill,wing,crease,false)*(1-top/36),close);
    angle=mix(angle,.018+.04*close+.48*crease,tableMix);
    sheet.scale.setScalar(mix(sheet.scale.x,scale,tableMix));
    // Keep an explicit signed rotation for the verso. A shortest-path
    // slerp switches hemispheres when the lift tips past 180 degrees.
    flip=PI*spin*ease(tableMix);
    tmp.setFromEuler(euler.set((-.12*level-.023*breeze)*(1-close),.08*height*(1-close),.016*sin(n*3.1)*(height+breeze)*(1-close)));
    sheet.quaternion.slerp(tmp,tableMix);
    m.curl.value=mix(m.curl.value,(.013+.006*cos(n*7)+level*.24+high*.34)*(1-.68*close),tableMix);
    m.twist.value=mix(m.twist.value,(.009+.028*breeze)*sin(i*.28)*(1-close),tableMix);
    if(shadow.visible){
     const h=min(1,dz/cell.scale+close*4),s=shadow.material.uniforms;
     s.width.value=max(.07,abs(cos(PI*spin)));
     s.penumbra.value=.067+.54*h;
     s.opacity.value=(.39-.23*h)*contact*(1-ease(close/.56))*(1-.65*high);
     shadow.scale.set(cell.scale,cell.scale,1);
     shadow.position.set(sheet.position.x+cell.scale*(.029+.22*h),sheet.position.y-cell.scale*(.041+.31*h),-.04);
     shadow.renderOrder=1
    }
    if(gathering){
     // Return in two banks. Keep the optical axis clear for the one
     // lifted sheet and settle the rest before it reaches the gutter.
     const bend=sin(PI*lift);
     sheet.position.set(
      mix(origin,placed.x,lift)+bank*bend*((wing?2.1:1.17)+.46*distance),
      placed.y*lift+bend*(.28*sin(cell.row*1.17)+.29*bank),
      mix(.078+.042*(1-distance),min(placed.z,1.65),lift)+bend*(.55+.48*distance));
     sheet.scale.setScalar(mix(.984,cell.scale,lift));
     sheet.quaternion.setFromEuler(euler.set(0,-origin*(frame.hinge||0),0)).slerp(tmp,lift);
     flip=PI*spin*lift;
     sheet.rotateY(-bank*bend*.62);
     if(shadow.visible){
      shadow.position.x=sheet.position.x+cell.scale*.03;
      shadow.position.y=sheet.position.y-cell.scale*.04
     }
     m.curl.value=mix(.04,m.curl.value,lift)+bend*.28*bank*flex;
     m.twist.value*=lift
    }
   }
   if(browsing>0&&tableMix>0){
    const b=pair?track(desk,units,aspect,fill,pair):browsePose(pose,desk,n+1,units,aspect,fill);
    const influence=browsing*(gathering?ease((lift-.33)/.67):tableMix);
    const flipHeight=pair?0:Math.sin(ease(state?.turn||0)*PI);
    if(pair)flip*=1-influence;
    browsePosition.set(b.x*(1-close),b.y*(1-close),mix(b.z+flipHeight*3.25,11.4,close));
    const focusScale=15.96*focusUnit(aspect,fill,wing,crease,true)*(1-11.4/36);
    const scale=mix(b.scale,focusScale,close);
    const curl=mix((wing?.048:b.curl)*b.paper+.16*flipHeight,.011,close);
    browseRotation.setFromEuler(euler.set(b.rx*(1-close),b.ry*(1-close),b.rz*(1-close)));
    angle=mix(angle,.06*b.paper+.48*desk.crease*b.fold,influence);
    sheet.position.lerp(browsePosition,influence);
    sheet.scale.setScalar(mix(sheet.scale.x,scale,influence));
    // Apply the tilt relative to the table. The wave can be more than
    // half a turn from the ring, causing a direct slerp to reverse path
    // as the two move. This smaller rotation stays on one continuous arc.
    if(influence===1)sheet.quaternion.copy(browseRotation);
    else{
     relative.copy(tmp).invert().multiply(browseRotation);
     sheet.quaternion.multiply(stepRotation.identity().slerp(relative,influence))
    }
    if(browsing>.5)sheet.renderOrder=close>.05?1000000:2;
    m.curl.value=mix(m.curl.value,curl,influence);
    m.twist.value=mix(m.twist.value,.03*sin(idx*.48)*(1-close)*b.paper,influence);
    m.shade.value=mix(m.shade.value,mix(b.shade,1,close),influence)
   }
   const rigid=spatial.rigid+layers+explode+wave*crowd*.88;
   if(rigid){
    const flat=1-rigid*lift;
    m.twist.value*=flat;m.curl.value*=flat
   }
   if(spatial.cloth){
    const woven=spatial.cloth*lift;
    if(!wing&&units>1)sheet.translateX((n===0?1:-1)*sheet.scale.x*trim.x*woven)
   }
   if(applyForces&&!anchor&&!gathering&&lift>0&&collective<1){
    const f=applyForces(sheet.position,n,u,lift*(1-tableMix*.96)*(1-collective),mass);
    sheet.position.x+=f.dx;sheet.position.y+=f.dy;sheet.position.z+=f.dz;
    if(f.angle){
     if(forces.axis==='x')sheet.rotateX(f.angle);
     else if(forces.axis==='z')sheet.rotateZ(f.angle);
     else sheet.rotateY(f.angle)
    }
    m.curl.value+=f.curl;
    angle+=f.curl*.45
   }
   let rest=0;
   if(alive&&lift>0){
    const air=alive*lift,freeMotion=forces.collisions?max(0,bendRoom):1,phase=t*2.35+n*2.39996-.29*mass;
    const breeze=freeMotion*(.026+forces.wind*.00076+forces.noise*.00055)*air/Math.sqrt(mass);
    sheet.rotateX(breeze*sin(phase));
    sheet.rotateZ(.43*breeze*cos(phase*.83));
    if(forces.settle){
     const landing=settling(landingAge,forces.drop,mass,u);
     const slide=air*landing.slide;
     rest=air*landing.rest;
     const z=cell.scale*(.022+landing.hop+1.25*landing.impact);
     sheet.position.lerp(placed.set(cell.x,cell.y,z),slide);
     // Release alternate pleats into separate depth bands before unfolding.
     if(spatial.pleat&&releaseStock){
      const liftOff=releaseStock*(1-slide)*spatial.pleat*cell.scale;
      const lanes=units>110?10:units>40?7:4;
      sheet.position.z+=liftOff*((n*3)%lanes-(lanes-1)*.5)*2.32
     }
     // Let tightly nested forms clear their neighbours before the folds
     // open. At contact the sheets expand to the registered table grid.
     const transit=mix(sheet.scale.x,min(sheet.scale.x,cell.scale*(.73-.17*traffic-.15*spatial.pleat)),releaseStock);
     const dock=mix(slide,ease((slide-.78)/.22),releaseStock);
     sheet.scale.setScalar(mix(transit,cell.scale,dock));
     sheet.quaternion.slerp(flatRotation,slide);
     angle=mix(angle,.004,slide);
     m.curl.value=mix(m.curl.value,.008+landing.hop*.24,slide);
     m.twist.value*=1-slide;
     m.shade.value=mix(m.shade.value,1,slide);
     if(slide>.6){
      const shadowInk=shadow.material.uniforms;
      shadow.visible=true;
      shadowInk.width.value=1;shadowInk.opacity.value=ease((slide-.6)/.4)*(.16+.22*rest);
      shadowInk.penumbra.value=.07+.53*(1-rest);
      shadow.position.set(sheet.position.x+.028*cell.scale,sheet.position.y-.035*cell.scale,-.04);
      shadow.scale.set(cell.scale,cell.scale,1)
     }
    }
    const free=wing||(n===0?1:-1);
    const bend=freeMotion*softness[i]*air*(1-rest)*forces.sag*.01;
    const facing=1-2*(sheet.quaternion.x**2+sheet.quaternion.y**2);
    const load=-.174*facing+.048*sin(phase)+(.04+forces.wind*.0013)*sin(phase*1.6);
    m.flexure.value.set(bend*load,bend*(.092+.101*cos(phase+free)),bend*(.063-.124*sin(phase*.81-free)),free)
   }
   if(anchor){
    // Let the chosen folio travel down the centre of the frame while
    // the surrounding folios return to the two sides of the binding.
    const move=ease((1-expanded)/.29),landing=ease((expanded-.145)/.47);
    const hinge=frame.hinge||0;
    const face=reversed?PI:0;
    const size=mix(.984,wing?min(1.38,aspect*2.15):min(1.86,aspect*3.1),landing);
    placed.set(0,0,.14+hinge+4.9*landing);
    if(wing){
     tmp.setFromEuler(euler.set(-.12*landing,0,0));
     angle=mix(angle,hinge+.13*landing,move)
    }else{
     placed.x=side*(1-.59*landing);
     tmp.setFromEuler(euler.set(-.12*landing,-side*(hinge+.13*landing),0))
    }
    sheet.position.lerp(placed,move);
    sheet.scale.setScalar(mix(sheet.scale.x,size,move));
    sheet.quaternion.slerp(tmp,move);
    flip=mix(flip,face,move);
    sheet.renderOrder=1000001;
    m.curl.value=mix(m.curl.value,.086*landing,move);
    m.twist.value*=1-move;
    m.shade.value=mix(m.shade.value,1,move);
    sheet.visible=expanded>.136;
    if(reversed&&back!==idx)m.verso.value=frame.hd?.(back)||prints[back-1]
   }
   if(flip)sheet.rotateY(flip);
   const stock=prints[i].userData.leaf;
   const scaleX=trim.x*(stock?stock.width*.01:1),scaleY=trim.y*(stock?stock.height*.01:1);
   sheet.scale.x*=scaleX;sheet.scale.y*=scaleY;sheet.scale.z*=trim.x;
   // A solo cover is one wing of the concertina. Its inner edge must
   // follow the hinge just like a paired spread, including the seam below.
   if(spatial.pleat&&!wing&&units>1&&!anchor){
    const side=n===0?1:-1;
    sheet.rotateY(-side*angle*spatial.pleat*(1-rest));
    sheet.translateX(side*sheet.scale.x*spatial.pleat*lift*(1-rest))
   }
   if(shadow.visible){shadow.scale.x*=scaleX;shadow.scale.y*=scaleY}
   if(sewn&&threadSpines&&wing<=0){
    // A single stitch per hinge avoids a tight loop between two nearly
    // coincident control points when the wave becomes a helix.
    const foot=-looseHeight/2+.009;
    // A standalone front or back sheet is centred on its print. Sample
    // the same arc as the vertex shader to find its actual inside edge.
    const edge=wing?0:n===0?-1:1,k=m.curl.value+m.twist.value*foot;
    const dx=abs(k)<.0001?edge:sin(k*edge)/k;
    const dz=abs(k)<.0001?0:(1-cos(k*edge))/k;
    hook.set(dx,foot,dz).multiply(sheet.scale).applyQuaternion(sheet.quaternion).add(sheet.position);
    if(explode*pull>.001&&n%5===0){
     const hoop=loops[n/5],size=sheet.scale.y*explode*pull;
     hoop.visible=true;hoop.quaternion.copy(sheet.quaternion);hoop.rotateX(PI/2);
     hoop.scale.set(size*.64,size*.33,size);
     hoop.position.set(0,.24*sheet.scale.y,0).applyQuaternion(sheet.quaternion).add(hook)
    }
    thread.points[n].set(0,-.55+1.1*u,.108).lerp(hook,pull)
   }
   // All motion above describes the spine. Offset the two halves only
   // after blending, so morphs and interrupted gestures cannot split them.
   if(wing){
    m.twist.value=0;
    join(sheet.position,sheet.quaternion,wing,angle,sheet.scale.x,m.curl.value,.0006*(1-spatial.rigid*lift));
    if(shadow.visible){
     shadow.position.x+=joint.x;
     shadow.position.y+=joint.y;
     shadow.material.uniforms.width.value=cos(angle)
    }
   }
   if(anchor&&expanded<.53&&expanded>.078){
    sheet.updateWorldMatrix(true,false);
    const incoming={sheet,side,reversed,progress:expanded,matrix:sheet.matrixWorld,curl:m.curl.value,twist:m.twist.value};
    proof=proof?[proof,incoming]:incoming
   }

  }
  const landing=forces?.settle&&landingAge>forces.drop*.26;
  if(alive&&forces.collisions&&resting<.999&&(!constrained||landing)){
   const bodies=contacts.resolve(sequence,masses,alive);
   if(sewn&&threadSpines)for(const {index,offset} of bodies){
    thread.points[index].addScaledVector(offset,alive*pull);
    if(index%5===0&&loops[index/5]?.visible)loops[index/5].position.addScaledVector(offset,alive)
   }
  }
  // The desk and bound book have their own shadows.
  const baseline=(.36*wave+.44*tunnel+.57*browseLight.value+.46*spatial.total)*ease((expanded-.44)/.43);
  const strength=alive?mix(baseline,forces.shadows*.0061,alive):baseline;
  if(strength>.001){
   const near=alive?contacts.neighbours(sequence,lightDir.value,lightRotation.copy(group.quaternion).invert()):null;
   for(let i=0;i<count;i++){
    sheets[i].updateMatrix();
    inverse[i].copy(sheets[i].matrix).invert()
   }
   for(let i=0;i<count;i++){
    const sheet=sheets[i],m=sheet.material.uniforms;
    if(!sheet.visible)continue;
    const pair=sequence?.pages[i+1],index=pair?.side>0?-1:0;
    const wrap=units>2?ease(desk?.ring||0)*browseLight.value:0;
    const before=near?near.first[i]:pair?(rows[pair.number-2]||(wrap?rows.at(-1):null))?.at(index)-1:i-1;
    const after=near?near.second[i]:pair?(rows[pair.number]||(wrap?rows[0]:null))?.at(index)-1:i+1;
    if(sheets[before]?.visible){
     const a=sheets[before].material.uniforms;
     m.beforeLeaf.value.multiplyMatrices(inverse[before],sheet.matrix);
     m.bendPair.value.x=a.curl.value;m.bendPair.value.y=a.twist.value;
     m.neighbourA.value.copy(a.flexure.value);
     m.proximity.value.x=strength*(!near&&pair?.number===1?wrap:1)
    }
    if(sheets[after]?.visible){
     const b=sheets[after].material.uniforms;
     m.afterLeaf.value.multiplyMatrices(inverse[after],sheet.matrix);
     m.bendPair.value.z=b.curl.value;m.bendPair.value.w=b.twist.value;
     m.neighbourB.value.copy(b.flexure.value);
     m.proximity.value.y=strength*(!near&&pair?.number===units?wrap:1)
    }
   }
  }
  // Draw only a confirmed seam after the moving folds line up.
  const laced=ease((max(archive,tunnel,wave,explode,layers,spatial.strongest)-.81)/.19);
  const radius=.019*wave+.015*tunnel+.017*archive+.023*explode+.014*layers+.016*spatial.total*span;
  thread.update(+sewn*radius*(1-resting)*ease((expanded-.8)/.18)*(1-d)*laced,threadSpines?units:0)
  return proof
 }
 // Each print has its own material, so the default material sort draws
 // hidden layers in page order. Draw the nearest opaque layers first.
 const sight=new V();
 function frontToBack(camera){
  camera.getWorldDirection(sight).applyQuaternion(tmp.copy(group.quaternion).invert());
  for(const sheet of sheets){
   if(sheet.visible&&!sheet.material.transparent&&!sheet.renderOrder)
    sheet.renderOrder=sight.dot(sheet.position)
  }
 }
 const picker=printPicker(geo,sheets,prints);
 function pick(ray){
  if(!grid)return null;
  const hit=picker.pick(ray);
  if(!hit)return null;
  const page=hit.object.userData.page;
  const verso=sequence?page-sequence.pages[page].side:reverse[page]||page;
  const facing=hit.back?verso:page;
  return {page,facing,scale:grid[0].scale,center:hit.object.getWorldPosition(new V())}
 }
 function dispose(){
  for(const t of prints){
   t.dispose();
   // Only the low-resolution field canvases belong to this layer.
   if(t.image?.tagName==='CANVAS')t.image.width=t.image.height=1
  }
  for(const image of images)if(image?.tagName==='CANVAS')image.width=image.height=1;
  for(const g of rounded)g.dispose();
  for(const s of sheets)s.material.dispose();
  picker.dispose();shadowGeo.dispose();for(const s of shadows)s.material.dispose();
  board.dispose();jacket.dispose();strand.dispose();loop.dispose();drift.clear();geo.dispose();thread.mesh.geometry.dispose();thread.mesh.material.dispose();
  group.removeFromParent()
 }
 function locate(page){
  const sheet=sheets[page-1];
  if(!sheet?.visible)return null;
  const c=sheet.getWorldPosition(new V()),pair=sequence?.pages[page];
  if(pair?.side){
   const other=sheets[page-pair.side-1];
   if(other?.visible)c.lerp(other.getWorldPosition(new V()),.5)
  }
  return c
 }
 function anchors(camera,placements){
  if(!sequence||!pivots)return [];
  const width=Math.min(1,camera.aspect);
  return rows.map(row=>{
   const page=row[0],grid=pivots[page-1];
   const p=placements.get(page)||{page,x:grid.x/width,y:grid.y,z:-.35+sin((sequence.pages[page].number-1)*.47)*.3,angle:0,tilt:0,scale:grid.scale*.94};
   const v=locate(page);
   if(!v)return null;
   const projected=v.project(camera);
   return {page,x:(projected.x+1)*.5,y:(1-projected.y)*.5,p}
  }).filter(Boolean)
 }
 return {group,update,pick,locate,anchors,finish,dispose,frontToBack,prints:rows.map(row=>row.map(n=>sheets[n-1]))}
}
