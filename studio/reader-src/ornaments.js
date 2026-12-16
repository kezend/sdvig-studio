import * as T from 'three';
import {accessories} from './accessories.js';
import {physicalLeaf} from './pdf-layout.mjs';

export function leafOptions(d,split,total){
 const slots=new Map();
 for(const a of d.leaves)for(const p of physicalLeaf(split,a.page,total))slots.set(p,a);
 return slots;
}
// The same cut is mirrored around the hinge on the verso.
export function dieCut(source,leaf,left,stencil){
 if(!leaf||leaf.shape==='none'&&leaf.width===100&&leaf.height===100)return source;
 const {width:w,height:h}=source;
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d');
 // Fit the unmodified print into a shorter or narrower sheet, at the spine.
 const shrink=Math.min(leaf.width,leaf.height);
 const dw=w*shrink/leaf.width,dh=h*shrink/leaf.height;
 if(dw<w||dh<h){
  ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
 }
 ctx.drawImage(source,left?w-dw:0,(h-dh)*.5,dw,dh);
 if(leaf.shape==='none')return c;
 const x=w*(left?1-leaf.x/100:leaf.x/100),y=h*leaf.y/100;
 const a=w*leaf.width/100,b=h*leaf.height/100;
 const size=Math.max(1,Math.min(a,b)*leaf.size/200);
 const rx=size*w/a,ry=size*h/b;
 if(leaf.shape==='svg'){
  if(stencil){
   const f=Math.max(stencil.width,stencil.height),w=rx*2*stencil.width/f,h=ry*2*stencil.height/f;
   ctx.save();ctx.translate(x,y);if(left)ctx.scale(-1,1);
   ctx.globalCompositeOperation='destination-out';ctx.drawImage(stencil,-w/2,-h/2,w,h);ctx.restore()
  }
  return c
 }
 const carve=(inset,erase)=>{
  ctx.beginPath();
  const r=rx+inset,s=ry+inset;
  if(leaf.shape==='circle'||leaf.shape==='oval')ctx.ellipse(x,y,r,leaf.shape==='circle'?s:s*1.48,0,0,Math.PI*2);
  else{
   const half=leaf.shape==='slot'?s*.22:s;
   ctx.roundRect(x-r,y-half,r*2,half*2,Math.min(half,r*.06))
  }
  ctx.globalCompositeOperation=erase?'destination-out':'source-over';
  ctx.fillStyle=erase?'black':'rgba(57,41,20,.32)';ctx.fill()
 };
 carve(Math.max(1,w*.0018),false);carve(0,true);
 return c
}

export function fittings3D(book,cut,refresh,url,problem){
 const group=new T.Group();cut.add(group);
 const live=new Map(),opening=new Map();
 let config,previous,ready=Promise.resolve(),slip=0,target=0;
 const white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);
 white.needsUpdate=true;
 function mesh(parent,g,m){
  const o=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.72,side:T.DoubleSide,...m}));
  o.castShadow=o.receiveShadow=true;o.visible=false;parent.add(o);return o
 }
 function plane(parent,w,h,x,y,z,rot=0){
  const o=mesh(parent,new T.PlaneGeometry(w,h),{});
  o.position.set(x,y,z);o.rotation.y=rot;return o
 }
 const back=plane(group,1.976,2.844,.031,0,-.0017,Math.PI);
 const rearBoard=book.children.find(o=>o.name==='Форзац'&&o.userData.board===1);
 const backOpen=plane(rearBoard||book,1.898,2.838,1.061,0,-.002,Math.PI);
 const seam=plane(group,.163,2.835,-1.03,0,.088,-Math.PI/2);
 const jacket=new T.Group();group.add(jacket);
 const front=plane(jacket,2.113,2.886,-.013,0,.195);
 const rear=plane(jacket,2.113,2.886,-.013,0,-.014,Math.PI);
 const shell=mesh(jacket,new T.BoxGeometry(.012,2.886,.216),{color:0xe6e1d7});shell.position.set(-1.073,0,.091);
 const under=mesh(jacket,new T.BoxGeometry(.26,2.878,.005),{color:0xf4eee2});under.position.set(.916,0,.182);
 const hem=mesh(jacket,new T.BoxGeometry(.012,2.882,.021),{color:0xf4eee2});hem.position.set(1.043,0,.187);
 const ribbon=mesh(book,new T.PlaneGeometry(1,1,6,80),{roughness:.41});
 const closedRibbon=mesh(group,new T.PlaneGeometry(1,1,6,28),{roughness:.41});
 const flaps=[-1,1].map(side=>({side,sheet:book.children.find(o=>o.name===(side<0?'Левая страница':'Правая страница')),obj:mesh(book,new T.PlaneGeometry(1,1,40,36),{}),amount:0,goal:0}));
 function map(obj,texture){
  obj.visible=!!texture;
  if(obj.material.map!==texture){obj.material.map=texture||null;obj.material.needsUpdate=true}
 }
 const fly={side:1,sheet:book.children.find(o=>o.name==='Перелистывание'),obj:mesh(book,new T.PlaneGeometry(1,1,40,36),{}),amount:0,goal:0};
 for(const f of flaps)f.obj.userData.board=f.side;
 const src=id=>live.get(id)?.texture;
 const kit=accessories(group,book,src);
 function assign(){
  kit.assign(config.design);
  const m=config.design.media;
  map(back,src(m.back));map(backOpen,src(m.back));map(seam,src(m.spine));
  const on=!!src(m.jacket);
  map(front,src(m.jacket));map(rear,src(m.back)||src(m.jacket));
  jacket.visible=on&&slip<.997;shell.visible=under.visible=hem.visible=on;
  seam.position.x=({case5:-1.049,case8:-1.045,case9:-1.010,otabind:-1.089,swiss:-1.053,open:-1.012})[config.bindingType]||-1.026;
  seam.scale.x=config.bindingType==='case9'?.74:1;
  refresh()
 }
 function load(id){
  if(live.has(id))return live.get(id).promise;
  const entry={};live.set(id,entry);
  const img=new Image();img.src=url(id);
  entry.promise=img.decode().then(()=>{
   if(live.get(id)!==entry)return;
   const f=Math.min(1,2304/Math.max(img.naturalWidth,img.naturalHeight));
   const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*f));c.height=Math.max(1,Math.round(img.naturalHeight*f));
   const ctx=c.getContext('2d');
   if(id!==config.design.media.sticker&&!config.design.leaves.some(f=>f.stencil===id)){
    ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height)
   }
   ctx.drawImage(img,0,0,c.width,c.height);
   const tex=entry.texture=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   assign()
  }).catch(()=>{if(live.get(id)===entry)problem('Не удалось загрузить изображение оформления.')});
  return entry.promise
 }
 function finish(next){
  const d=next.design;
  if(config?.design.media.jacket!==d.media.jacket)target=slip=0;
  config=next;
  const ids=new Set(Object.keys(d.media).filter(k=>k!=='music').map(k=>d.media[k]).filter(Boolean));
  for(const a of d.leaves){if(a.wing&&a.art)ids.add(a.art);if(a.stencil)ids.add(a.stencil)}
  for(const [id,v] of live)if(!ids.has(id)){v.texture?.dispose();live.delete(id)}
  ready=Promise.all([...ids].map(load));
  ribbon.material.color.set(d.ribbonColor);closedRibbon.material.color.copy(ribbon.material.color);
  assign()
 }
 function grid(f){
  const a=f.sheet.geometry.attributes;
  let w=1;while(w<a.uv.count&&a.uv.getY(w)===a.uv.getY(0))w++;
  return {pos:a.position,w,h:a.uv.count/w-1}
 }
 function flapPosition(f,o){
  const {side,obj}=f,a=f.leaf;
  const moving=f===fly;
  obj.visible=!!a?.wing&&(!moving||o.turning);
  if(!obj.visible)return;
  map(obj,src(a.art)||white);
  obj.material.color.set(a.art?0xffffff:0xf5f2e9);
  const p=obj.geometry.attributes.position,uv=obj.geometry.attributes.uv;
  const {pos,w,h}=grid(f);
  const theta=(1-f.amount)*Math.PI;
  const span=a.wing*.0196*a.width/100;
  for(let i=0;i<p.count;i++){
   const v=uv.getY(i)*h,row=Math.floor(v),t=v-row;
   const k=(row+1)*w-1,j=Math.min(pos.count-1,k+w);
   const u=side===1?uv.getX(i):1-uv.getX(i);
   const x=pos.getX(k)*(1-t)+pos.getX(j)*t,z=pos.getZ(k)*(1-t)+pos.getZ(j)*t;
   let y=pos.getY(k)*(1-t)+pos.getY(j)*t;
   // Extend the current edge tangent when open. A folded flap hugs the
   // deformed sheet, including while its free corner travels over the gutter.
   const slope=Math.atan2(pos.getZ(k)-pos.getZ(k-1),side*(pos.getX(k)-pos.getX(k-1)));
   const angle=theta+slope;
   const lift=.006+.017*Math.sin(u*Math.PI)*Math.sin(theta);
   const length=span*u;
   let xx=x+side*(length*Math.cos(angle)-lift*Math.sin(slope)),zz=z+length*Math.sin(angle)+lift*Math.cos(slope);
   if(a.fold==='poster'){
     const spanPanel=span*.72;
     // Four panels, accordion folded from the free edge. A thin stepped
     // offset separates the layers at rest and disappears as they unfold.
     xx=x;zz=z+.011;
     for(let q=0;q<4;q++){
      const delta=Math.min(1,Math.max(0,4*u-q))*spanPanel;
      const unfold=Math.max(0,Math.min(1,f.amount*1.48-.16*q));
      const hinge=slope+(q%2===0?Math.PI-.016:.014)*(1-unfold);
      xx+=side*delta*Math.cos(hinge);zz+=delta*Math.sin(hinge)
     }
   }else if(a.fold==='photo'||a.fold==='card'){
     const phase=f.amount,arc=Math.sin(Math.PI*phase);
     const width=span*(a.fold==='photo'?.8:.91),height=width*(a.fold==='photo'?1.14:.614);
     const angle=side*(.14+.52*phase+.24*arc);
     const dx=(uv.getX(i)-.5)*width,dy=(uv.getY(i)-.5)*height;
     xx=side*(.84+phase*1.57)+dx*Math.cos(angle)-dy*Math.sin(angle);
     y=.33-1.64*phase+dx*Math.sin(angle)+dy*Math.cos(angle);
     zz=(.046+Math.max(.16,z))*(1-phase)+.021+arc*(.49+dx*.17+dy*.21)
   }else if(a.fold==='concertina'){
     // Three hinged panels, each with a constant arc length.
     const reach=span/1.6,alpha=(1-f.amount)*Math.PI*.975+.025;
     xx=x;zz=z+.007;
     for(let q=0;q<3;q++){
       const delta=Math.min(1,Math.max(0,3*u-q))*reach;
       const hinge=slope+(q%2===0?alpha:.015);
       xx+=side*delta*Math.cos(hinge);zz+=delta*Math.sin(hinge)
     }
   }else if(a.fold==='pocket'){
     const half=Math.abs(u-.5)*2;
     const opening=Math.max(0,(v/h-.58)/.42);
     const pocket=(.58+.29*half)*Math.min(1,v/h/.58);
     const lip=opening*(.36-.29*half);
     y=pos.getY(0)+(pos.getY(h*w)-pos.getY(0))*(pocket+lip*(1-2*f.amount));
     xx=x-side*length*Math.cos(slope);
     zz=z-side*(x-xx)*Math.sin(slope)+.035+.05*Math.sin(u*Math.PI)+lip*.9*Math.sin(f.amount*Math.PI)+.02*opening;
   }else if(f.amount<.5){
    const col=(w-1)*u*a.wing/100,idx=k-Math.floor(col),mix=col%1;
    const lo=Math.min(pos.count-1,idx+w);
    const sample=fn=>(fn(idx)*(1-mix)+fn(idx-1)*mix)*(1-t)+(fn(lo)*(1-mix)+fn(lo-1)*mix)*t;
    const keep=(1-2*f.amount)**3;
    const nx=Math.atan2(pos.getZ(idx)-pos.getZ(idx-1),side*(pos.getX(idx)-pos.getX(idx-1)));
    xx+=(sample(i=>pos.getX(i))-side*lift*Math.sin(nx)-xx)*keep;
    zz+=(sample(i=>pos.getZ(i))+lift*Math.cos(nx)-zz)*keep
   }
   p.setXYZ(i,xx,y,zz)
  }
  p.needsUpdate=true;obj.geometry.computeVertexNormals();obj.geometry.boundingSphere=null
 }
 function tape(obj,closed,o){
  const p=obj.geometry.attributes.position,uv=obj.geometry.attributes.uv;
  const offset=config.design.ribbon,here=o.ribbonHere;
  obj.visible=!!offset;
  if(!obj.visible)return;
  const side=o.ribbonSide??(offset<o.page?-1:1);
  obj.userData.board=side;
  const {pos,w,h}=grid(flaps[side===1?1:0]);
  for(let i=0;i<p.count;i++){
   const u=uv.getX(i)-.5,t=1-uv.getY(i);
   // As the bound sheet leaves the ribbon behind, retain the hanging tail.
   const exposed=closed?0:o.ribbonExposure??(here?1:0);
   const q=1-(.11+.89*exposed)*(1-t);
   const y=1.392-q*3.1+(t>.98?u*.04:0);
   const x=.145+.326*q+.066*Math.sin(5.1*q);
   const j=Math.round(Math.max(0,Math.min(1,.5+y/2.8))*h)*w+Math.round(x/1.98*(w-1));
   const z=y< -1.4?Math.max(.007,.04-(Math.abs(y)-1.4)*.13):here||o.ribbonExposure>0?pos.getZ(j)+.011:.041;
   p.setXYZ(i,(closed?-.956+x:side*x)+u*.063,y,(closed?.105:z)+.002*Math.cos(u*6)+.012*Math.sin(21*q)*Math.max(0,q-.9)*4)
  }
  p.needsUpdate=true;obj.geometry.computeVertexNormals();obj.geometry.boundingSphere=null
 }
 function update(o){
  previous=o;kit.update(flaps[1].sheet);
  for(const f of flaps){
   const a=f.side<0?o.leftLeaf:o.rightLeaf;
   const id=a?.page;
   if(f.leaf?.page!==id)f.amount=opening.get(id)??0;
   f.leaf=a;f.goal=opening.get(id)??0;
   flapPosition(f,o)
  }
  fly.leaf=o.turnLeaf;
  fly.amount=opening.get(fly.leaf?.page)??0;
  flapPosition(fly,o);
  tape(ribbon,false,o);tape(closedRibbon,true,o)
 }
 function step(ms){
  let running=kit.step(ms);
  const smooth=(x,y)=>{
   if(x===y)return y;
   running=true;if(Math.abs(x-y)<.002)return y;
   return x+(y-x)*(1-Math.exp(-ms*.007))
  };
  slip=smooth(slip,target);
  jacket.position.set(2.46*slip,0,.22*Math.sin(Math.PI*slip));
  jacket.rotation.z=.09*Math.sin(Math.PI*slip);
  jacket.visible=!!front.material.map&&slip<.997;
  if(previous)for(const f of flaps){
   if(f.amount===f.goal)continue;
   f.amount=smooth(f.amount,f.goal);flapPosition(f,previous)
  }
  return running
 }
 return {finish,update,step,get ready(){return ready},file:src,art:key=>src(config?.design.media[key]),get front(){return src(config.design.media.front)},get mask(){return src(config.design.media.mask)},
  get caseOpen(){return kit.open},get caseExtension(){return kit.extension},toggleCase(){const v=kit.toggle();refresh();return v},
  get center(){return flaps.reduce((sum,f)=>sum+f.side*f.amount*(f.leaf?.wing||0)*.0098*(f.leaf?.fold==='poster'?2.88:f.leaf?.fold==='concertina'?1.87:['card','photo'].includes(f.leaf?.fold)?.53:1),0)},
  get extension(){return Math.max(0,...[...flaps,fly].map(f=>f.amount*(f.leaf?.wing||0)/100*(f.leaf?.fold==='poster'?3.26:f.leaf?.fold==='concertina'?1.9:1)))},
  get unwrapped(){return !!target},
  toggleJacket(){target=1-target;refresh();return target},
  wing(p){const f=flaps.find(f=>f.leaf?.page===p);if(f){f.goal=1-f.goal;opening.set(p,f.goal);refresh()}}
 }
}
