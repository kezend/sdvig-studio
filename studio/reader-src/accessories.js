import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// All coordinates are in the unscaled binding model. The same parent
// transform gives each accessory the actual trim and thickness of the book.
export function accessories(group,book,art){
 const kit=new T.Group();kit.name='Принадлежности';group.add(kit);
 const elastic=new T.Group(),sleeve=new T.Group();kit.add(elastic,sleeve);
 const band=new T.MeshStandardMaterial({roughness:.82}),silver=new T.MeshStandardMaterial({color:0xd9d8d1,metalness:.38,roughness:.23});
 const shell=new T.MeshStandardMaterial({roughness:.73,side:T.DoubleSide});
 function add(parent,name,geo,mat,x,y,z){
  const o=new T.Mesh(geo,mat);o.name=name;o.castShadow=o.receiveShadow=true;
  o.position.set(x,y,z);parent.add(o);return o
 }
 function box(parent,name,w,h,d,m,x,y,z){
  return add(parent,name,new RoundedBoxGeometry(w,h,d,2,Math.min(.01,d*.41,w*.41,h*.41)),m,x,y,z)
 }
 for(const s of [-1,1]){
  box(elastic,'Резинка',.097,2.911,.013,band,.706,0,.09+s*.124);
  box(elastic,'Резинка',.096,.013,.253,band,.706,s*1.451,.09)
 }
 const clipCurve=new T.CatmullRomCurve3([
  [-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],
  [.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],
  [-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]
 ].map(v=>new T.Vector3(...v)));
 const clip=add(kit,'Скрепка',new T.TubeGeometry(clipCurve,124,.009,9,false),silver,-.45,1.428,.202);
 clip.rotation.z=.14;
 const sticker=new T.MeshStandardMaterial({roughness:.43,alphaTest:.32});
 const seal=add(kit,'Наклейка',new T.CircleGeometry(.253,72),sticker,-.514,-.86,.203);
 seal.rotation.z=-.194;
 const stickerPrint=add(kit,'Печать на наклейке',new T.PlaneGeometry(.58,.58),new T.MeshStandardMaterial({roughness:.43,alphaTest:.24}),-.514,-.86,.203);
 stickerPrint.rotation.z=-.194;
 const foil=new T.MeshPhysicalMaterial({color:0xe9f9ff,roughness:.19,transparent:true,opacity:.22,clearcoat:1,depthWrite:false,side:T.DoubleSide});
 foil.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)
 };
 const film=box(kit,'Прозрачная обложка',2.128,2.901,.225,foil,-.012,0,.09);
 film.castShadow=false;film.renderOrder=10;
 // An open-ended slipcase with a thumb notch and a printed outside face.
 const shape=new T.Shape();
 shape.moveTo(-1.1,-1.49);shape.lineTo(1.09,-1.49);shape.lineTo(1.09,-.294);
 shape.bezierCurveTo(.8,-.25,.8,.25,1.09,.294);
 shape.lineTo(1.09,1.49);shape.lineTo(-1.1,1.49);shape.closePath();
 const panel=new T.ExtrudeGeometry(shape,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004});
 const uv=panel.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/2.19+.5,uv.getY(i)/2.98+.5);
 const front=add(sleeve,'Футляр · лицо',panel,shell.clone(),0,0,.26);
 add(sleeve,'Футляр · оборот',panel,shell,0,0,-.085);
 for(const side of [-1,1])box(sleeve,'Футляр · торец',2.2,.027,.342,shell,-.006,side*1.482,.099);
 box(sleeve,'Футляр · корешок',.029,2.963,.342,shell,-1.095,0,.098);
 const openClip=clip.clone();book.add(openClip);openClip.name='Скрепка · лист';
 openClip.userData.board=1;
 const print=(obj,map,color)=>{
  obj.material.color.set(map?0xffffff:color);
  if(obj.material.map!==map){obj.material.map=map||null;obj.material.needsUpdate=true}
 };
 let slide=0,target=0,value;
 function animate(){
  sleeve.position.set(-2.44*slide,.14*slide,.115*Math.sin(Math.PI*slide));
  sleeve.rotation.z=.052*slide
 }
 return {
  assign(d){
   const b=d.build;
   elastic.visible=b.elastic;band.color.set(b.accent);
   clip.visible=openClip.visible=b.clip;film.visible=b.plastic;
   const photo=art(d.media.sticker);
   seal.visible=b.seal&&!photo;stickerPrint.visible=b.seal&&!!photo;
   sticker.color.set(b.accent);print(stickerPrint,photo,b.accent);
   if(photo){
    const ratio=photo.image.width/photo.image.height;
    stickerPrint.scale.set(Math.min(1,ratio),Math.min(1,1/ratio),1)
   }
   const z=d.media.jacket?.203:.18;
   seal.position.z=stickerPrint.position.z=z+.003;
   clip.position.z=z;
   sleeve.visible=b.box;shell.color.set(b.boxColor);
   print(front,art(d.media.caseArt),b.boxColor);
   if(value!==b.slide){value=b.slide;target=slide=value/100}
   animate()
  },
  update(right){
   if(!openClip.visible)return;
   const p=right.geometry.attributes.position;
   const k=p.count-1;
   openClip.position.set(p.getX(k)-.31,p.getY(k)+.012,p.getZ(k)+.006)
  },
  get open(){return target>.5},
  get extension(){return sleeve.visible?slide:0},
  toggle(){target=target>.5?0:1;return target},
  step(ms){
   if(slide===target)return false;
   slide=Math.abs(slide-target)<.002?target:target+(slide-target)*Math.exp(-ms*.006);
   animate();return true
  }
 }
}
