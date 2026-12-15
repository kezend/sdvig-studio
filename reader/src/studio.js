import * as T from 'three';
import {areaShadow,leafShadow,stitchOcclusion,studioLight,tableLight,paperLight,inkRoughness,edgeLight} from './light.js';
import {makeBook,makeBinding} from './book.js';
import {defaults} from './stock.mjs';
import {satin,silkPaper,silkRoughness,repeat} from './satin.mjs';
import {scatter} from './scatter.js';
import {ease,releaseLens,shortArc,spreadFrame,sceneFill} from './performance.mjs';
import {atmosphere,maskShader,beamShader,setShader,floorShader} from './atmosphere.js';
export const sets=['Галерея','Бездна','Сканер','Красная комната'];
export const looks=[
 {name:'Луч',base:0x44444a,key:0xffeed8,loc:[-3.9,1.39,3.91],power:2.12,sky:0xdbebff,fill:1.06,edge:0x8bb5ff,rim:.80,bg:0x10141d,yaw:.37,tilt:.63},
 {name:'Лён',base:0xc4ac8d,key:0xffefde,loc:[-3.4,2.13,3.1],power:1.76,sky:0xfffaff,fill:1.32,edge:0xe1ebff,rim:.84,bg:0x73614b,yaw:-.255,tilt:.757},
 {name:'Кобальт',base:0x193b9d,key:0xd7e7ff,loc:[2.3,-2.48,3.82],power:2.32,sky:0xa0bbff,fill:1.03,edge:0x477bff,rim:1.56,bg:0x060e32,yaw:.23,tilt:.77},
 {name:'Киноварь',base:0xd32e19,key:0xffdfce,loc:[-3.46,1.18,2.55],power:2.18,sky:0xffe3d9,fill:1.05,edge:0xff411c,rim:1.34,bg:0x440e05,yaw:-.18,tilt:.46}
];

export function studio(el,model,invalidate=()=>{}){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,1,.24,120);
 const lightingFX=atmosphere(),air={value:new T.Vector3()};
 const plate=new T.Mesh(new T.PlaneGeometry(460,460),new T.ShaderMaterial({
  depthWrite:false,uniforms:{...lightingFX.uniforms,lit:{value:0},visibleGlass:{value:0}},
  vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`${maskShader}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`
 }));
 plate.position.z=-.42;plate.visible=false;plate.renderOrder=-2;scene.add(plate);
 const book=makeBook(model,innerWidth<700);
 scene.add(book.group);
 const hemi=new T.HemisphereLight(0xffffff,0xb0a294,1);
 hemi.position.set(0,0,10);
 const key=new T.DirectionalLight(),rim=new T.DirectionalLight();
 key.castShadow=true;
 key.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048);
 Object.assign(key.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20});
 key.shadow.camera.updateProjectionMatrix();
 key.shadow.bias=-.000043;key.shadow.normalBias=.00175;
 const softShadow=areaShadow(innerWidth<760);
 const stitches={value:1},stitchMap={value:stitchOcclusion(model)},trace={value:Array.from({length:21},()=>new T.Vector2())};
 const pileHeight={value:new T.Vector2(.14,.14)},closingAngle={value:0};
 const transmission={value:defaults.translucency/100},turnPhase={value:0};
 renderer.shadowMap.autoUpdate=false;
 renderer.shadowMap.needsUpdate=true;
 rim.position.set(1.3,3.9,1.58);
 // A flagged softbox lights only the binding and the underside. The
 // environment remains zero radiance behind the object in flight.
 const bounce=new T.DirectionalLight(0xfff6e9,0);
 bounce.position.set(-1.8,1.1,-3.8);
 scene.add(hemi,key,rim,bounce);
 const noise=document.createElement('canvas');noise.width=noise.height=512;
 const ctx=noise.getContext('2d');ctx.fillStyle='#eee';ctx.fillRect(0,0,512,512);
 let seed=445;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const n of [8,28,100,512]){
  const a=document.createElement('canvas');a.width=a.height=n;
  const ac=a.getContext('2d'),im=ac.createImageData(n,n);
  for(let k=0;k<n*n;k++) {
   const y=255*rand();im.data.set([y,y,y,255],4*k)
  }
  ac.putImageData(im,0,0);ctx.globalAlpha=n===512?.145:.058;
  ctx.drawImage(a,0,0,512,512)
 }
 const grain=new T.CanvasTexture(noise);
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping;grain.repeat.set(54,54);grain.anisotropy=4;
 const floor=new T.Mesh(new T.PlaneGeometry(110,110),new T.MeshStandardMaterial({roughness:.92,map:grain,bumpMap:grain,bumpScale:.0035}));
 floor.position.z=-.003;floor.receiveShadow=true;scene.add(floor);
 const cut=makeBinding(model);
 const fuzz=cut.group.getObjectByName('Волокна нити');
 cut.group.visible=false;scene.add(cut.group);
 // One pair of Cycles light maps per set, projected in scene coordinates.
 // The ground maps contain no book or shadows cast by the book.
 const maps=[],ref={value:new T.Vector3(1,1,1)},lift={value:0},binding={value:0},sun={value:new T.Vector2()},gain={value:1};
 const surf={value:null},flux={value:null},backdrop={value:new T.Color()},travel={value:0};
 const lighting=Array.from({length:4},()=>[]);
 for(const name of ['surface','flux']){
  for(let i=0;i<4;i++){
   const im=new Image(),tex=new T.Texture(im);
   im.src=model.maps[name][i];
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   lighting[i].push(im.decode().then(()=>{tex.needsUpdate=true;invalidate()}).catch(()=>{}));
   if(!maps[i])maps[i]={};
   maps[i][name]=tex
  }
 }
 // Identical height fields to the Blender shaders. Texture follows UVs
 // when a sheet bends. Trilinear minification prevents sparkling in motion.
 const fibre={},flaxAmount={value:0},materials=[];
 for(const name of ['linen','pulp']){
   const im=new Image(),tex=new T.Texture(im);
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6;
   im.src=model.surface3[name];
   materials.push(im.decode().then(()=>{tex.needsUpdate=true;invalidate()}).catch(()=>{}));
   fibre[name]=tex
 }
 // Texture.clone() schedules an upload immediately, even when the image
 // hasn't arrived yet. Keep the two UV scales independent until decode.
 const paperBump=new T.Texture(fibre.pulp.image),clothBump=new T.Texture(fibre.linen.image);
 const coverBump=new T.Texture(fibre.pulp.image);
 for(const tex of [paperBump,coverBump,clothBump]){
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6;
  materials.push(tex.image.decode().then(()=>{tex.needsUpdate=true;invalidate()}).catch(()=>{}))
 }
 coverBump.repeat.set(4.18,5.852);
 paperBump.repeat.set(...repeat);
 const patch=(obj,ground=false)=>{
  const mat=obj.material;
  const paper=!!mat.userData.paper;
  const hasBack=!!mat.userData.back;
  const yarn=obj.name==='Нить';
  const cloth=obj.name==='Полотно';
  const cap=obj.name==='Титул • обложка'||obj.name==='Печать';
  const moving=obj.name.includes('Перелистывание')||obj.userData.moving===true;
  const edges=obj.name==='Срез листов';
  const slips=obj.name==='Свободный край';
  const seam=obj.name==='Сгибы'||obj.name==='Край';
  const receiving=paper&&!moving;
  if(yarn)mat.roughness=.89;
  if(paper){mat.roughness=.685;mat.bumpMap=paperBump;mat.bumpScale=.00016}
  if(cap){mat.bumpMap=coverBump;mat.bumpScale=.032}
  if(cloth){
    mat.bumpMap=clothBump;
    mat.bumpScale=.024;mat.roughness=.81;
  }
  const target=ground?'ground':yarn?'cotton':cloth?'case':paper?(hasBack?(moving?'turn':'leaf'):'under'):cap?'cover':seam?'fold':edges?'edges':slips?'slip':'board';
  mat.customProgramCacheKey=()=>obj.name==='Торец страницы'?(moving?'turnEdge':'pageEdge'):target;
  if(hasBack)mat.userData.show={value:0};
  mat.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,lightingFX.uniforms,{air,closingAngle,windWeight:{value:slips?obj.userData.wind:1}});
   if(ground||receiving)sh.fragmentShader=sh.fragmentShader.replace('#include <shadowmap_pars_fragment>',softShadow);
   Object.assign(sh.uniforms,{pileHeight,stitches,stitchMap,paperTrace:trace,opacityPaper:transmission,turnPhase,floorTex:surf,lightTex:flux,surfaceTex:{value:(ground||cloth)?fibre.linen:fibre.pulp}, flax:flaxAmount,flatRef:ref,layerRise:lift,caseMode:binding,raySlope:sun,brightness:gain,outerColor:backdrop,turnLight:travel});
   if(hasBack){sh.uniforms.reversePrint=mat.userData.back;sh.uniforms.reverseAmount=mat.userData.show}
   sh.vertexShader='varying vec3 worldSheet;varying float paperSpan;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldSheet=(modelMatrix*vec4(transformed,1.)).xyz;paperSpan=abs(position.x);');
   if(!moving&&(paper||slips||obj.name==='Торец страницы')){
    sh.vertexShader='uniform vec3 air;uniform float windWeight;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)
   }
   sh.fragmentShader=[
    'uniform float stitches;',studioLight,maskShader,paper?satin:'',
    receiving?leafShadow:'',
    hasBack?'uniform sampler2D reversePrint; uniform float reverseAmount;':''
   ].join('\n')+'\n'+sh.fragmentShader;
   if(paper||cap)sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',paper?silkRoughness:inkRoughness);
   if(hasBack)sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',[
     '#include <map_fragment>',
     '#ifdef USE_MAP',
     'vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;',
     'float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));',
     'float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;',
     'diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));',
     '#endif'
    ].join('\n'));
   sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',[
    'vec2 coord=worldSheet.xy;',
    'vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));',
    'float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;',
    ...(ground?[tableLight]:[
     'vec2 projection=coord-(worldSheet.z-.123)*raySlope;',
     'vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;',
     'incoming=mix(incoming,vec3(.85),.053)*daylight(projection);',
     'outgoingLight=regular*incoming*brightness;',
     ...(paper||cap?[paper?silkPaper:paperLight,
      moving?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:'',
      receiving?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:''
     ]:[]),
     ...(!cloth&&!yarn&&!paper&&!cap?[edgeLight]:[]),
     ...(edges?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[]),
     ...(slips?['outgoingLight*=vec3(.83,.82,.8);']:[]),
     ...(seam?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[]),
     ...(yarn?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=vec3(1.21,.94,.83)*(.87+.26*loose);
       outgoingLight+=vec3(.175,.043,.021)*pile*brightness*(.7+.6*loose);
     `]:[]),
     ...(cloth?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[])
    ]),
    beamShader,ground?floorShader:setShader,
    ...(receiving||slips?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[]),
    ...(yarn?[`
      // Pick up the cotton fibres but keep the red in the recessed loops.
      outgoingLight*=vec3(1.17,.89,.82);
      outgoingLight+=vec3(.18,.059,.025)*seamLight.x*strip*(.12+pile)*loose;
    `]:[]),
    ...(paper||cap?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[]),
    ...(cap?[`
      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[]),
    paper?'outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);':
      'outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);',
    '#include <opaque_fragment>'
   ].join('\n'))
  }
 };
 patch(floor,true);
 for(const parent of [book.group,cut.group])parent.traverse(o=>{if(o.isMesh)patch(o)});

 const ray=new T.Raycaster();
 let field=null,currentLight=looks[1],lastShut=0,wasLanding=false;
 el.appendChild(renderer.domElement);
 const seams=[];
 for(const root of [book.group,cut.group])root.traverse(o=>{if(['Нить','Волокна нити','Проколы'].includes(o.name))seams.push(o)});
 const api={
  sewing(on){
   stitches.value=+on;for(const o of seams)o.visible=on;
   renderer.shadowMap.needsUpdate=true;invalidate()
  },
  ready:i=>Promise.all([...materials,...(lighting[i]||lighting[1])]),
  mount(rows,images,reverse){
   field?.dispose();
   field=scatter(rows,images,{reverse,uniforms:lightingFX.uniforms,fibres:fibre.pulp,transmission});field.group.visible=false;scene.add(field.group)
  },
  hands:lightingFX.hands,step:lightingFX.step,
  leafAt(x,y){
   ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),camera);
   const hit=field?.pick(ray);
   if(!hit)return null;
   const center=hit.center.project(camera);
   return {page:hit.page,facing:hit.facing,scale:hit.scale,x:(1+center.x)*innerWidth/2,y:(1-center.y)*innerHeight/2}
  },
  unmount(){field?.dispose();field=null},
  maxAnisotropy:renderer.capabilities.getMaxAnisotropy(),
  resize(){
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(5200000/innerWidth/innerHeight)));
   renderer.setSize(innerWidth,innerHeight,false);
   lightingFX.resize(renderer);
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  },
  update(o){
   book.update(o);book.sampleBlock(pileHeight.value);cut.cover(o.cover);lift.value=o.binding?0:o.open;
   renderer.shadowMap.needsUpdate=true;
   transmission.value=o.translucency??defaults.translucency/100;
   turnPhase.value=o.turn==null?0:1;
   if(turnPhase.value)book.sampleLeaf(trace.value);
   travel.value=o.turn==null?0:Math.sin(Math.PI*o.turn);
   for(const obj of book.group.children){
    const m=obj.material?.userData;
    if(m?.show)m.show.value=m.back.value ? transmission.value*(obj.name.includes('Перелистывание')?.062+.245*travel.value:.06) : 0
   }
  },
  light(i,exposure){
   lightingFX.light(i);
   if(i>=4)i=1;
   const s=looks[i];currentLight=s;
   gain.value=exposure;flaxAmount.value=i===1?1:0;
   const mat=floor.material;
   mat.bumpMap=i===1?fibre.linen:grain;
   if(i===1)mat.bumpMap.repeat.set(124.3,124.3);
   mat.bumpScale=i===1?.09:.047;
   mat.needsUpdate=true;
   surf.value=maps[i].surface;flux.value=maps[i].flux;
   sun.value.set(s.loc[0]/s.loc[2],s.loc[1]/s.loc[2]);
   backdrop.value.set(s.bg);
   key.shadow.radius=[1.42,3.55,2.65,2.94][i];renderer.shadowMap.needsUpdate=true;
   hemi.color.set(s.sky);hemi.groundColor.set(s.base).lerp(new T.Color(0xe3d6cc),.45);hemi.intensity=s.fill;
   key.color.set(s.key);key.position.set(...s.loc);key.intensity=s.power;
   rim.color.set(s.edge);rim.intensity=s.rim;
   const norm=new T.Color(s.key).multiplyScalar(s.power*key.position.z/key.position.length());
   norm.add(new T.Color(s.sky).multiplyScalar(s.fill));
   norm.add(new T.Color(s.edge).multiplyScalar(s.rim*rim.position.z/rim.position.length()));
   ref.value.set(norm.r/Math.PI,norm.g/Math.PI,norm.b/Math.PI);
   floor.material.color.set(0xffffff);
   scene.background=new T.Color(s.bg);
  },
  hit(x,y,cover=false,pad=0){
   const pick=(sx,sy)=>{
    ray.setFromCamera(new T.Vector2(2*sx/innerWidth-1,1-2*sy/innerHeight),camera);
    return cover?cut.hit(ray):book.hit(ray)
   };
   // The sewn seam and the strip of board outside the paper should not
   // leak a page drag into the background orbit. Retry only on press.
   let h=pick(x,y);
   if(!h&&pad)h=pick(x+pad,y)||pick(x-pad,y)||pick(x,y+pad)||pick(x,y-pad);
   if(!h)return null;
   // Project the print's horizontal axis at the actual grip height. This
   // includes perspective, zoom, camera roll and the offset of the viewport.
   const a=new T.Vector3(-1.97,h.point.y,h.point.z).project(camera);
   const b=new T.Vector3(1.97,h.point.y,h.point.z).project(camera);
   const dx=(b.x-a.x)*innerWidth*.5,dy=(a.y-b.y)*innerHeight*.5;
   const span=Math.hypot(dx,dy);
   return {...h,axis:span>1?{x:dx/span,y:dy/span,span}:{x:1,y:0,span:innerWidth}}
  },
  render(o){
   const {orbit,open,view,show}=o;
   lightingFX.demo(show);
   air.value.set(...(o.wind||[0,0,0]));
   const macro=show?.macro||0;
   let {yaw,tilt,zoom,panX,panY}=o;
   const progress=show?.expanded||0,pull=ease(progress);
   const transition=o.bindingTravel,shut=transition?.shut??show?.shut??0;
   closingAngle.value=shut;
   if(shut>0)air.value.multiplyScalar(1-ease(shut*3));
   const spine=(!transition&&o.spine)||shut>=.999;
   const bodyScale=1-ease((progress-.115)/.45);
   const drawBlock=!spine&&bodyScale>.044;
   if(book.group.visible!==drawBlock||lastShut!==shut||bodyScale!==book.group.scale.x)renderer.shadowMap.needsUpdate=true;
   book.shut(shut);lastShut=shut;
   book.group.scale.setScalar(bodyScale);
   book.group.position.z=-5*(1-bodyScale);
   bounce.intensity=orbit?2.38:0;
   scene.background.set(orbit?0x000000:backdrop.value);
   book.group.visible=drawBlock;cut.group.visible=!!spine;binding.value=spine?1:0;
   const clean=document.body.classList.contains('clean')||show?.t!=null;
   const fill=clean?.93:sceneFill(innerWidth,innerHeight,orbit);
   const deskLevel=(show?.desk?.level||0)*ease(progress)*show?.weights[0]*(1-ease((show?.desk?.fan||0)+(show?.desk?.ring||0)))||0;
   plate.visible=deskLevel>.005;
   plate.material.uniforms.lit.value=show?.desk?.glass||0;
   plate.material.uniforms.visibleGlass.value=deskLevel;
   let landing=null;
   if(field){
    field.group.visible=progress>0;
    if(progress)landing=field.update({...show,sewn:!!stitches.value},camera.aspect,clean?.96:fill,currentLight,gain.value)
   }
   book.land(drawBlock?landing:null);
   if(wasLanding)renderer.shadowMap.needsUpdate=true;
   wasLanding=!!landing&&drawBlock;
   if(landing&&drawBlock)for(const card of Array.isArray(landing)?landing:[landing]){
    // Both meshes coincide through the short lighting transition. Hand
    // the highlights over before the bound sheet starts to bend.
    const sheet=card.sheet,m=sheet.material;
    m.uniforms.opacity.value=ease((progress-.35)/.09);
    if(progress<.44){
     sheet.visible=progress>.35;
     m.transparent=true;m.depthWrite=false;
     m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-4
    }
    renderer.shadowMap.needsUpdate=true
   }
   const bound=transition?shut:+!!o.spine;
   const focus=transition?.seam??(o.spine?view.seam:0),top=transition?0:o.spine?view.top:0;
   const baseHeight=Math.max((2.29+.76*top)/fill,(3.98-1.62*top)/camera.aspect);
   const blend=T.MathUtils.lerp;
   const closedHeight=blend(orbit?Math.max(3.52/fill,3.93/camera.aspect):baseHeight,Math.max(.76/fill,1.34/camera.aspect),focus);
   const spreadHeight=orbit?spreadFrame(camera.aspect,fill):Math.max(3.71/fill,(camera.aspect<1?5.22:4.69)/camera.aspect);
   const size=blend(spreadHeight,closedHeight,bound);
   const d=blend(size,Math.max(3.56/fill,3.93/camera.aspect),transition?0:shut)/(2*Math.tan(camera.fov*Math.PI/360));
   if(!transition&&(pull||shut)){
    if(progress>0){
     const lens=releaseLens(zoom,progress);
     zoom=lens.zoom;panX*=lens.pan;panY*=lens.pan
    }
    const towards=(a,b)=>a+shortArc(b-a)*(pull||shut);
    yaw=towards(yaw,shut?-.61:0);tilt=towards(tilt,shut?.67:0);
    zoom=blend(zoom,shut?1.05:show.zoom,pull||shut);
    panX=blend(panX,shut?0:show.panX,pull||shut);panY=blend(panY,shut?0:show.panY,pull||shut)
   }
   if(macro>0){
    const glide=ease(show.t/7);
    yaw=blend(yaw,-1.29+.29*glide,macro);
    tilt=blend(tilt,1.351-.125*glide,macro)
   }
   if(shut>0){
    const height=Math.sin(Math.PI*shut);
    zoom*=1-.23*height;
    panY+=innerHeight*.085*height*Math.min(1,camera.aspect)
   }
   if(show?.anchor){
    // Keep the focus print centred until it is clear of the camera.
    tilt=shortArc(tilt)*(1-ease((progress-.065)/.31));
    yaw=shortArc(yaw)*(1-ease((progress-.08)/.41))
   }
   const a=Math.sin(yaw),b=Math.cos(yaw),c=Math.cos(tilt),s=Math.sin(tilt);
   const target=new T.Vector3(0,-.061,.12+.47*open);
   target.lerp(new T.Vector3(-.061-.931*focus,-.048-.487*focus,.087),bound);
   if(!transition)target.lerp(new T.Vector3(-.061,-.048,.087),shut).multiplyScalar(1-pull);
   if(macro>0)target.lerp(new T.Vector3(-.992,-.82+1.09*ease(show.t/7.9),.087),macro);
   // A turn moves the sheet, never the camera in the studio.
   const lens=.81+.18*ease((show?.t||0)/7.9);
   const dist=blend(blend(d,36,pull),Math.max(lens,.49/camera.aspect),macro);
   if(fuzz)fuzz.visible=!!stitches.value&&dist/zoom<2.8;
   camera.up.set(-a*c,b*c,s);
   camera.position.set(a*s*dist,-b*s*dist,c*dist).add(target);
   camera.lookAt(target);
   camera.zoom=zoom;camera.setViewOffset(innerWidth,innerHeight,-panX,-panY-(orbit&&!clean?18:0),innerWidth,innerHeight);
   camera.updateProjectionMatrix();
   floor.visible=!orbit;
   renderer.render(scene,camera);
  }
 };
 api.resize();return api
}
