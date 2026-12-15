import {usesThread} from '../lib/materials.mjs';
import {fittings} from './fittings.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Dimensions use the baked cover's coordinates, with the head along +Y.
// The book's live board matrices carry their own trim through the closing arc.
export function bindery(book,cut,patch,trim={x:1,y:1}){
 let last='',parts=[],dyes=[];
 const originals=[...book.children,...cut.children];
 const artwork=originals.filter(o=>o.name==='Печать').map(o=>[o.geometry.attributes.uv,o.geometry.attributes.uv.array.slice()]);
 const stitch=['Нить','Волокна нити','Проколы'];
 function remove(){
  for(const obj of parts){obj.removeFromParent();obj.geometry.dispose();obj.material.dispose()}
  parts=[];dyes=[];
 }
 function build(type){
  remove();
  const open=type==='open',cloth=['case5','case9','case8'].includes(type);
  for(const obj of originals){
   if(stitch.includes(obj.name))obj.visible=open;
   if(['Нить','Волокна нити'].includes(obj.name))dyes.push([obj.material,'thread',1]);
   if(['Сгибы','Край'].includes(obj.name)&&obj.parent===cut)obj.visible=open||['otabind','swiss','coptic','japanese','screws','wire','coil'].includes(type);
   if(['Сгибы','Край'].includes(obj.name)&&obj.parent===book)obj.visible=!['knot','staples','singer','wire','coil'].includes(type);
  }
  // Refit the entire printed rectangle on the free area of each front board.
  // Immutable UVs avoid drift after successive changes of binding.
  const band=({case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112})[type]??.022;
  const inset=open?0:(band+.001)/1.979;
  for(const [uv,base] of artwork){
   for(let i=0;i<uv.count;i++)uv.setXY(i,(base[2*i]-inset)/(1-inset),.5+(base[2*i+1]-.5)/(1-inset));
   uv.needsUpdate=true
  }
  if(open)return;
  // Collect like materials into one draw call per moving part. Do not retain
  // a complete copy of the book, or of any previous style, on a colour edit.
  const bins=new Map();
  function add(where,kind,geo){
   if(geo.index){const flat=geo.toNonIndexed();geo.dispose();geo=flat}
   const id=where+'/'+kind;
   if(!bins.has(id))bins.set(id,{where,kind,list:[]});
   bins.get(id).list.push(geo);
  }
  function box(where,kind,x,y,z,w,h,d,r=.0018){
   const g=new RoundedBoxGeometry(w,h,d,3,Math.min(w/2,h/2,d/2,r));
   g.translate(x,y,z);add(where,kind,g)
  }
  function board(front,kind,x,y,z,w,h,d,r){
   box('shut',kind,x,y,z,w,h,d,r);
   box(front?'front':'back',kind,(front?-1:1)*(x+1.0695),y,front?.1746-z:z,w,h,d,r)
  }
  function tube(where,kind,points,r,n=28){
   const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
   add(where,kind,new T.TubeGeometry(path,n,r,12,false));
  }
  const pamphlet=['singer','staples','knot'].includes(type);
  const otabind=type==='otabind',flap=type==='flap';
  const metalPair=type==='wire',coil=type==='coil',loops=metalPair||coil;
  const posts=type==='screws',sideSewn=type==='japanese',chain=type==='coptic',swiss=type==='swiss';
  const skin=cloth&&type!=='case8'||swiss?'linen':'paper',height=cloth?2.858:2.847;
  const x=otabind?-1.078:swiss?-1.045:type==='case5'?-1.037:type==='case8'?-1.024:type==='case9'?-.999:pamphlet?-1.018:-1.002;
  const d=type==='case8'?.039:cloth?.018:.009;
  const edge=type==='case9'?'ivory':skin;
  // A continuous return, from the back to the front, instead of a solid
  // rectangular bar. The camera can look into the gap at either end.
  function shell(points,material,span){
   const profile=new T.Shape(points.map(([x,z])=>new T.Vector2(x,z)));
   const g=new T.ExtrudeGeometry(profile,{steps:1,depth:span,bevelEnabled:false});
   g.rotateX(Math.PI/2);g.translate(0,span/2,0);
   add('shut',material,g);
  }
  if(pamphlet||otabind||type==='case5'||swiss){
   const start=-.941;
   const path=[];
   const curve=pamphlet?.037:swiss?.005:otabind?.045:.032;
   const radius=pamphlet?.087:otabind?.084:.086;
   for(let i=0;i<=36;i++){
    const a=i/36*Math.PI;
    path.push([x-d*.5+curve*(1-Math.sin(a)),.0875-radius*Math.cos(a)])
   }
   const inner=path.map(([px,pz])=>[px+d*.73,.0875+(pz-.0875)*(1-d*4)]);
   shell([[start,.0875-radius],...path,[start,.0875+radius],[start,inner.at(-1)[1]],...inner.reverse(),[start,inner.at(-1)[1]]],skin,height);
  }else if(!loops&&!posts&&!chain&&!sideSewn){
   box('shut',skin,x,0,.0875,d,type==='case9'?2.805:height,type==='case9'?.126:.171,.008);
  }
  if(!loops&&!posts&&!chain&&!sideSewn)box('open',skin,swiss?.04:0,0,.008,otabind?.36:swiss?.39:.24,height,.013,.005);
  for(const top of [true,false]){
   const z=top?.164:.011;
   const to=type==='case8'?-.959:-.948;
   if(!pamphlet&&!otabind&&!swiss&&!loops&&!posts&&!chain&&!sideSewn&&type!=='case5')
    box('shut',skin,(x+to)/2,0,type==='case9'?(top?.147:.028):z,to-x+.008,height,type==='case9'?.006:.019,.005);
   const z0=top?.1757:.0004;
   if(band>.001){
    board(top,edge,-.962+band/2,0,z0,band,height,.0036,.0014);
    if(!pamphlet&&!loops)board(top,'score',-.963+band,0,z0,.0036,height-.004,.0039,.0015)
   }
   if(type==='glue'||otabind){
    const folds=otabind?[-.917,-.879]:[-.9];
    for(const fold of folds){
     board(top,'score',fold,0,z0,.0036,height-.004,.0028,.001);
     board(top,'ivory',fold+.0029,0,z0,.0013,height-.004,.0022,.0005)
    }
   }
   if(type==='case9'||type==='case8'||type==='case5'){
    const lip=type==='case8'?'lining':type==='case5'?'linen':'ivory';
    for(const sy of [-1,1]){
     board(top,lip,.031,sy*1.426,z,1.987,.009,.023,.003);
     if(type==='case8')board(top,'paper',.031,sy*1.43,z0,1.99,.016,.009,.003)
    }
    board(top,lip,1.021,0,z,.009,2.851,.023,.003);
    if(type==='case8'){
     board(top,'paper',-.951,0,z,.02,2.861,.033,.005);
     box('shut','score',-.978,0,z,.011,2.845,.023,.004)
    }
    if(type==='case9')board(top,'ivory',-.964,0,z,.017,2.855,.029,.003);
   }
  }
  if(swiss){
   box('shut','linen',-.98,0,.059,.046,2.798,.068,.008);
   box('open','linen',.066,0,.029,.104,2.80,.018);
   box('open','linen',-.17,0,.033,.118,2.844,.004);
   box('open','score',-.227,0,.034,.004,2.842,.004)
  }
  if(loops||posts||sideSewn||chain){
   fittings(type,{add,box,tube,trim});
  }
  if(otabind){
   for(let i=0;i<8;i++){
    const z=.038+i*.01435;
    tube('shut','ivory',[[-.986,-1.401,z-.006],[-.999,-1.401,z],[-.986,-1.401,z+.006]],.00145,12);
    tube('shut','ivory',[[-.986,1.401,z-.006],[-.999,1.401,z],[-.986,1.401,z+.006]],.00145,12);
   }
   for(const side of [-1,1])box('open','ivory',side*.129,0,.016,.034,2.808,.009)
  }
  if(type==='case5'){
   // Woven headbands at both ends. The narrow return is visible from above.
   for(const side of [-1,1]){
    box('shut','ivory',-.991,side*1.405,.088,.018,.012,.114);
    for(let i=0;i<16;i++){
     const z=.034+i*.0071;
     tube('shut',i%2?'gold':'linen',[[-.99,side*1.397,z],[-.997,side*1.413,z+.002],[-.984,side*1.407,z+.003]],.0033,10)
    }
   }
   // Cut ribbons with a slight bias and a satin ridge at the head.
   for(let i=0;i<3;i++){
    const kind=['ruby','gold','blue'][i],z=.055+i*.032;
    const ribbon=(where,x,y,z)=>{
     const g=new T.PlaneGeometry(.056,.22,6,24),a=g.attributes.position;
     for(let k=0;k<a.count;k++){
      const u=a.getX(k),t=a.getY(k)/.22+.5;
      a.setXYZ(k,x+u+(.018+i*.059)*t*t,y+(.222+i*.033)*t+u*.36*t,z+.021*Math.sin(t*5+i*.6)+.002*Math.cos(u*115))
     }
     g.computeVertexNormals();add(where,kind,g)
    };
    ribbon('shut',-.915,1.377,z);ribbon('open',.118+i*.039,1.373,.047+i*.008);
   }
  }
  if(flap){
   for(const sy of [-1,1]){
    tube('shut','ivory',[[.275,sy*1.424,.033],[.91,sy*1.424,.033],[1.028,sy*1.424,.029],[1.026,sy*1.424,.009],[.956,sy*1.424,.006]],.0028,46)
   }
   board(true,'paper',1.022,0,.158,.016,2.844,.033,.005);
   board(true,'paper',.692,0,.144,.664,2.839,.005);
   board(true,'score',.36,0,.144,.004,2.839,.005);
   board(false,'paper',1.022,0,.018,.012,2.844,.034,.005);
   board(false,'paper',.658,0,.0305,.728,2.839,.005);
   board(false,'score',.294,0,.0305,.004,2.839,.005);
   for(const s of [-1,1])board(false,'ivory',.65,s*1.421,.026,.732,.004,.004);
   for(let i=0;i<8;i++)box('shut','thread',-.985,1.401,.037+i*.01435,.019,.004,.003)
  }
  if(pamphlet){
   const wire=type==='staples',hand=type==='knot',yarn=wire?'wire':'thread';
   // Coordinates in seam-local space. The end of each run disappears
   // through its puncture, on the outside and along the inside gutter.
   for(const outside of [true,false]){
    const where=outside?'shut':'open';
    const point=(y,h=0,t=0)=>outside?[x-d/2-h,y,.088+t]:[t,y,.057+h];
    const hole=(y)=>{
     const g=new T.SphereGeometry(hand?.013:.0062,12,8);
     g.scale(...(outside?[.34,1,1]:[1,1,.34]));g.translate(...point(y,.0008));
     add(where,'hole',g)
    };
    if(wire){
     for(const y of [-.68,.68]){
      const lo=y-.077,hi=y+.077;
      hole(lo);hole(hi);
      if(outside)tube(where,yarn,[point(lo,-.01),point(lo,.003),point(lo+.009,.005),point(hi-.009,.005),point(hi,.003),point(hi,-.01)],.0037,36);
      else for(const s of [-1,1])tube(where,yarn,[point(y+s*.077,-.009),point(y+s*.077,.004),point(y+s*.064,.006),point(y+s*.022,.003)],.0034,18)
     }
    }else if(!hand){
     for(let i=0;i<43;i++){
      const y=-1.333+i*.062,t=.0008*Math.sin(i*12.23);
      hole(y);
      tube(where,yarn,[point(y,-.003,t),point(y+.006,.003,t),point(y+.031,.004,t),point(y+.056,.003,t),point(y+.062,-.003,t)],.003,16)
     }
     hole(1.333);
     if(outside)tube(where,yarn,[point(1.333),point(1.384,.008),point(1.421,.012,.008),point(1.457,.028,.018)],.0024)
    }else{
     // Three twisted plies, a pair of opposed loops and two free tails.
     const twist=(coords,r)=>{
      const curve=new T.CatmullRomCurve3(coords.map(c=>new T.Vector3(...point(...c))));
      const n=Math.max(24,Math.ceil(curve.getLength()*222));
      const frames=curve.computeFrenetFrames(n,false);
      for(let j=0;j<3;j++){
       const pts=[];
       for(let k=0;k<=n;k++){
        const a=k*.89+j*2*Math.PI/3;
        pts.push(curve.getPointAt(k/n).addScaledVector(frames.normals[k],r*.49*Math.cos(a)).addScaledVector(frames.binormals[k],r*.49*Math.sin(a)).toArray())
       }
       tube(where,j===1?'ply':'thread',pts,r*.59,n)
      }
     };
     for(const y of [-1.12,0,1.12])hole(y);
     for(const s of [-1,1]){
      twist([[0,-.004],[s*.022,.010],[s*.53,.009],[s*1.102,.009],[s*1.12,-.004]],.0083);
      if(outside){
       twist([[s*.005,.008],[s*.019,.021,.009],[s*.013,.043,.013],[-s*.013,.041,.002],[-s*.017,.026,-.003],[0,.018,.011]],.009);
       if(s<0)twist([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082);
       else twist([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082)
      }
     }
    }
   }
  }
  const colours={brass:0xcc9955,wire:0xd9dfe1,hole:0x261815,ivory:0xeee5d3,lining:0x2449af,ruby:0xb31032,blue:0x223d86,gold:0xefad27};
  for(const {where,kind,list} of bins.values()){
   const geometry=mergeGeometries(list);
   list.forEach(g=>g.dispose());
   const metal=kind==='wire'||kind==='brass',weave=kind==='linen';
   const mat=new T.MeshStandardMaterial({color:colours[kind]??0xffffff,side:T.DoubleSide,
    roughness:metal?.23:weave?.86:['ruby','blue','gold'].includes(kind)?.34:.66,metalness:metal?.57:0});
   if(!Object.hasOwn(colours,kind))dyes.push([mat,['thread','ply'].includes(kind)?'thread':'binding',kind==='score'?.39:kind==='ply'?.7:1]);
   const obj=new T.Mesh(geometry,mat);
   // Compress the brochure and its boards, but keep the thread round.
   // The knot and its tails sit around the middle of the folded edge.
   if(where==='shut'&&pamphlet&&['thread','ply','wire','hole'].includes(kind))obj.userData.atFold=true;
   obj.name=weave?'Ткань':'Переплёт · '+kind;
   if(kind==='enamel'){mat.roughness=.24;mat.metalness=.14}
   if(kind==='thread'||kind==='ply'||kind==='wire')mat.roughness=metal?.18:.82;
   obj.castShadow=true;obj.receiveShadow=true;
   const parent=where==='shut'?cut:where==='open'?book:book.children.find(c=>c.userData.board===(where==='front'?-1:1)&&c.name==='Форзац');
   parent.add(obj);parts.push(obj);patch(obj)
  }
 }
 return (settings,depth=1)=>{
  if(last!==settings.bindingType){build(settings.bindingType);last=settings.bindingType}
  const sewn=usesThread(settings);
  for(const obj of originals)if(stitch.includes(obj.name))obj.visible=sewn&&last==='open';
  for(const obj of parts)if(['Переплёт · thread','Переплёт · ply'].includes(obj.name))obj.visible=sewn;
  for(const obj of parts)if(obj.userData.atFold){
   obj.scale.z=1/depth;
   obj.position.z=.088*(1-1/depth)
  }
  for(const [mat,key,scale] of dyes)mat.color.set(settings[key]).multiplyScalar(scale);
 }
}
