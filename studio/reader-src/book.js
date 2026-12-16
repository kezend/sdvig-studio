import * as T from 'three';
import {cornerScale} from './rounding.js';
import {openBinding,refinePages} from './finish.mjs';
import {ease} from './performance.mjs';
import {blockWidth,defaults,looseHeight,looseThickness,thickness as caliper,trimRows} from './stock.mjs';

const { PI, sin, cos, exp, max, min, sqrt } = Math;
const clamp = x => max(0, min(1, +x || 0));
const white = 0xfffefc;
function noiseTexture(w,h,pixel) {
  const data = new Uint8Array(4*w*h);
  let seed = 0x03122026;
  const rand = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const i=(x+y*w)*4;
    const p=pixel(x,y,rand);
    data[i]=data[i+1]=data[i+2]=min(255,max(0,p)); data[i+3]=255;
  }
  const tex = new T.DataTexture(data,w,h,T.RGBAFormat);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.generateMipmaps=true;
  tex.magFilter=T.LinearFilter;
  tex.minFilter=T.LinearMipmapLinearFilter;
  tex.anisotropy=4; tex.needsUpdate=true;
  return tex;
}
function bindMap(mesh,map) {
  const m=mesh.material;
  const opening=!!map?.userData.cut;
  if(!!m.alphaTest!==opening){m.alphaTest=opening?.012:0;m.needsUpdate=true}
  const amount=m.userData.paper&&map?.userData.transmission||0;
  if(m.userData.vellum)m.userData.vellum.value=amount;
  if(m.transparent!==!!amount){
    m.transparent=!!amount;m.depthWrite=!amount;m.needsUpdate=true;
    mesh.renderOrder=amount?8:0
  }
  mesh.material.userData.printLink=map||null;
  if ((map||null)===m.map) return;
  if (!!map !== !!m.map) m.needsUpdate=true;
  m.map=map||null;
}
function geometry(coords,ids) {
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  g.setIndex(ids); g.computeVertexNormals();
  return g;
}
function changed(g,width,height,side) {
  // All deforming surfaces are regular strips. Central differences keep the
  // grazing highlight smooth and avoid rebuilding every triangle's normal.
  const p=g.attributes.position.array,n=g.attributes.normal.array;
  for(let j=0;j<height;j++) for(let i=0;i<width;i++) {
    const k=(j*width+i)*3;
    const l=i?k-3:k, r=i===width-1?k:k+3;
    const d=j?k-3*width:k,u=j===height-1?k:k+3*width;
    const ax=p[r]-p[l],ay=p[r+1]-p[l+1],az=p[r+2]-p[l+2];
    const bx=p[u]-p[d],by=p[u+1]-p[d+1],bz=p[u+2]-p[d+2];
    const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;
    const scale=side/sqrt(max(1e-22,x*x+y*y+z*z));
    n[k]=x*scale;n[k+1]=y*scale;n[k+2]=z*scale;
  }
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;
  g.boundingSphere=null;
}
function mesh(parent,name,g,m,cast=true) {
  const obj = new T.Mesh(g,m);obj.name=name;
  obj.castShadow=cast; obj.receiveShadow=true;
  parent.add(obj);return obj;
}

const tones={'Полотно':0x142544,'Форзац':0xe9e3d0,'Фальц':0x493933,'Картон':0xb19c80,'Срез':0xe8e4d6,'Сгибы':0xf2ebdc,'Край':0xd5cabe,'Проколы':0x4c2014,'Нить':0xcd240b,'Печать':0xf9f5ee};
function assemble(model,id,parent){
  const sets=new Map(),boards=[];
  function material(key,side) {
    const code=side+'-'+key;
    if(!sets.has(code))sets.set(code,{key,side,p:[],i:[]});
    return sets.get(code)
  }
  for(const item of id==='bindings'?openBinding(model):model[id]){
    const side=item.side||0;
    const set=material(item.mat,side),base=set.p.length/3;
    if(item.print)set.print=item.print;
    for(const n of item.p)set.p.push(n);
    for(const n of item.i)set.i.push(n+base)
  }
  // Thread paths are shared with Blender but swept again in the browser, at a
  // smaller tessellation. Loop crossovers have real thickness and occlusion.
  const set=material('Нить',0),fuzz=[],pinches=[];
  set.shading=[];
  for(const yarn of model.threadpaths[id]){
    const path=new T.CatmullRomCurve3(yarn.pts.map(q=>new T.Vector3(...q)),false,'catmullrom',.5);
    // At normal viewing distance the seam is subpixel. The closed macro
    // view sweeps three helices around a transported frame like the Cycles yarn.
    const length=path.getLength(), strands=3;
    const steps=Math.max(10,Math.ceil(length/(id==='closed'?.00182:.00245)));
    const frames=path.computeFrenetFrames(steps,false),pts=path.getSpacedPoints(steps);
    const seg=id==='closed'?12:9;
    if(id==='closed'){
      // Short loops join the signatures. Compress the paper at those sewing
      // stations, keeping the path, pitch and coloured yarn exactly in place.
      if(length<.1)pinches.push(pts[0],pts[steps]);
      for(let j=2;j<steps-1;j+=5){
        const x=pts[j],phase=sin(x.y*1317+x.z*728)*PI;
        const a=frames.normals[j],b=frames.binormals[j],t=frames.tangents[j];
        const out=a.clone().multiplyScalar(cos(phase)).addScaledVector(b,sin(phase));
        const root=x.clone().addScaledVector(out,yarn.r*.88);
        const tip=root.clone().addScaledVector(out,yarn.r*(.64+.31*sin(x.y*2574)));
        const middle=tip.clone().lerp(root,.34).addScaledVector(t,.0013);
        tip.addScaledVector(t,.0031+.0017*cos(phase));
        fuzz.push(...root.toArray(),...middle.toArray(),...middle.toArray(),...tip.toArray())
      }
    }
    for(let strand=0;strand<strands;strand++) {
      const base=set.p.length/3;
      for(let j=0;j<=steps;j++){
        const t=j*length/steps;
        const phase=t*PI*2/.0164+2*PI*strand/strands+.082*sin(t*136);
        const r=yarn.r*(1+.036*sin(t*184)+.017*sin(t*563));
        const dye=.962+.045*cos(4.1*strand+.7)+.026*sin(t*97+strand);
        const c=.47*r,d=.58*r;
        const at=pts[j],A=frames.normals[j],B=frames.binormals[j];
        for(let k=0;k<seg;k++){
          const a=k*2*PI/seg+phase;
          const x=c*cos(phase)+d*cos(a),y=c*sin(phase)+d*sin(a);
          set.p.push(at.x+x*A.x+y*B.x,at.y+x*A.y+y*B.y,at.z+x*A.z+y*B.z);
          const ao=.76+.24*cos(a-phase);
          const level=ao*dye;
          set.shading.push(level,level*(1+.07*sin(strand*2)),level);
          if(j){
            const i=base+j*seg+k,l=base+j*seg+(k+1)%seg;
            // The short diagonal follows the twist instead of cutting
            // through the next ring, which facets the cotton on closeups.
            set.i.push(i-seg,l-seg,i,l-seg,l,i)
          }
        }
      }
    }

  }
  if(fuzz.length){
    const strands=new T.BufferGeometry();
    strands.setAttribute('position',new T.Float32BufferAttribute(fuzz,3));
    const loose=new T.LineSegments(strands,new T.LineBasicMaterial({color:0xbf331b,transparent:true,opacity:.27,depthWrite:false}));
    loose.name='Волокна нити';parent.add(loose)
  }
  let title;
  for(const {side,key,p,i,shading,print} of sets.values()) {
    const m=new T.MeshStandardMaterial({color:tones[key]||white,roughness:key==='Нить'?.73:.87,side:T.DoubleSide});
    if(key==='Сгибы'&&pinches.length){
      for(let j=0;j<p.length;j+=3){
        if(p[j]>-.99)continue;
        let closest=16;
        for(const v of pinches){
          const dy=(p[j+1]-v.y)*102,dz=(p[j+2]-v.z)*131;
          closest=min(closest,dy*dy+dz*dz)
        }
        p[j]+=.00106*exp(-closest)*min(1,(-.99-p[j])*170)
      }
    }
    const geo=geometry(p,i);
    if(shading){
      geo.setAttribute('color',new T.Float32BufferAttribute(shading,3));m.vertexColors=true
    }
    if(key==='Печать'){
      const uv=[],source=print||p;
      for(let j=0;j<source.length;j+=3)uv.push((source[j]-.031)/1.979+.5,source[j+1]/2.846+.5);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    }
    if(key==='Полотно'){
      const uv=[];for(let j=0;j<p.length;j+=3)uv.push((side||1)*p[j]*2.85+p[j+2],p[j+1]*2.85+p[j+2]);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    }
    const obj=mesh(parent,key,geo,m,true);
    obj.userData.board=side;
    if(key==='Нить')obj.userData.yarns=model.threadpaths[id];
    if(key==='Печать')title=obj;
    if(side)boards.push({obj,side})
  }
  return {boards,title}
}
export function makeBinding(model){
  const group=new T.Group();group.name='Открытый корешок';
  const {title}=assemble(model,'closed',group);
  return {group,cover:map=>map&&bindMap(title,map),hit:ray=>ray.intersectObject(title,false)[0]}
}

export function makeBook(model,compact=false) {
  const group = new T.Group(); group.name='Сдвиг · Блок';
  const {N,M,left:L,right:R,split,rx,ry}=refinePages(model,compact), K=(M+1)*(N+1);
  const {boards,title}=assemble(model,'bindings',group);
  // Flexible linen joints keep the endpapers attached as both boards rise.
  const hinges=[-1,1].map(s=>{
    const n=12,g=new T.PlaneGeometry(1,1,n,1);
    const o=mesh(group,'Шарнир',g,new T.MeshStandardMaterial({color:0xc9baa4,side:T.DoubleSide,roughness:.9}));
    o.userData.board=s;
    return ()=>{
      const p=g.attributes.position;
      for(let i=0;i<=n;i++){
        const t=i/n;
        const x=profile.layFlat?.004*(1-t)+(.017*C+.004*S)*t:.084*(1-t)+(.119*C+.004*S)*t;
        const z=.046*(1-t)+(base+boardRise(s)+.119*S-.004*C)*t+.003*sin(t*PI);
        p.setXYZ(i,s*x,1.398,z);p.setXYZ(i+n+1,s*x,-1.398,z)
      }
      p.needsUpdate=true;g.computeVertexNormals();g.boundingSphere=null
    }
  });
  const base=model.base,pulp=model.pulp;
  function paper(side) {
    return new T.MeshStandardMaterial({color:white,roughness:.84,side,
      shadowSide:T.DoubleSide,vertexColors:true});
  }

  // Local u runs from sewn edge to fore-edge on both sides. Images on the verso
  // need a mirrored u, not a mirrored texture shared with an adjacent page.
  function sheet(s,label,withBack) {
    const src=s<0?L:R, geo=geometry(src.p,src.i);
    geo.attributes.position.setUsage(T.DynamicDrawUsage);
    const uv=new Float32Array(2*K), uvBack=new Float32Array(2*K), rgb=new Float32Array(3*K);
    for(let k=0;k<K;k++) {
      const u=(k%(N+1))/N, v=Math.floor(k/(N+1))/M;
      uv[2*k]=(s<0?1-u:u);uvBack[2*k]=1-uv[2*k];
      uv[2*k+1]=uvBack[2*k+1]=v;
      const c=1-.32*exp(-60*u)-.045*exp(-15*u)-.018*Math.pow(u,15);
      rgb[3*k]=rgb[3*k+1]=rgb[3*k+2]=c;
    }
    geo.setAttribute('color',new T.BufferAttribute(rgb,3));
    geo.setAttribute('uv',new T.BufferAttribute(uv,2));
    const face=mesh(group,label,geo,paper(T.FrontSide));
    face.userData.grid=[N,M];
    const obj={s,geo,face};face.material.userData.paper=true;face.userData.board=s;
    if(withBack) {
      const b=new T.BufferGeometry();
      b.setIndex(geo.getIndex());
      for(const name of ['position','normal','color']) b.setAttribute(name,geo.attributes[name]);
      b.setAttribute('uv',new T.BufferAttribute(uvBack,2));
      obj.verso=mesh(group,label+' · оборот',b,paper(T.BackSide),false);
      obj.verso.userData.board=s;obj.verso.userData.grid=[N,M];
      face.material.userData.back={value:null};obj.verso.material.userData.back={value:null};
      obj.verso.material.userData.paper=true;
    }
    return obj;
  }
  const left=sheet(-1,'Левая страница',true),right=sheet(1,'Правая страница',true);
  const underL=sheet(-1,'Левый блок',false),underR=sheet(1,'Правый блок',false);
  const fly=sheet(1,'Перелистывание',true);
  const follows=Array.from({length:3},(_,i)=>sheet(1,'Перелистывание '+(i+2),true));
  function ink(sheet,face,back){
    bindMap(sheet.face,face);bindMap(sheet.verso,back);
    sheet.face.material.userData.back.value=back||null;
    sheet.verso.material.userData.back.value=face||null;
  }
  let blank;
  function blankVeil(other){
    if(!blank){
      blank=new T.DataTexture(new Uint8Array([249,250,247,90]),1,1);
      blank.colorSpace=T.SRGBColorSpace;
    }
    const t=other.userData.transmission;
    if(blank.userData.transmission!==t){
      blank.userData.transmission=t;blank.image.data[3]=Math.round(255*(1-t));blank.needsUpdate=true;
    }
    return blank
  }
  const pageTargets=[left.face,right.face,left.verso,right.verso];
  const path=[];
  for(let i=0;i<N;i++)path.push(i);
  for(let j=0;j<M;j++)path.push(j*(N+1)+N);
  for(let i=N;i>=0;i--)path.push(M*(N+1)+i);
  const row=path.length;
  // The compressed block is not folded, so it needs fewer cross-sections
  // than the free sheet. Sample exactly at the original registration points.
  const blockPath=path.filter(k=>(k%(N+1))%rx===0&&Math.floor(k/(N+1))%ry===0);
  const blockRow=blockPath.length;
  // Three rings per leaf form a recessed seam, a bright lip and the cut face.
  // The cross section is viewable even from table height, without a normal map.
  const layers=63*3;
  const stripe=noiseTexture(256,512,(x,y,r)=>{
    const n=y>>3;
    return [187,215,237,245,249,241,231,199][y%8]+8*(r()-.5)+5*sin(n*2.455)+2*cos(.5*x+n);
  });
  function cutEdge(s){
    const p=new Float32Array(3*blockRow*(layers+1)),uv=new Float32Array(2*blockRow*(layers+1)),ids=[];
    const rgb=new Float32Array(p.length);
    for(let j=0;j<=layers;j++)for(let i=0;i<blockRow;i++){
      const k=j*blockRow+i;uv[2*k]=i/(blockRow-1)*7;uv[2*k+1]=j/(3*64);
      const leaf=Math.floor(j/3);
      const a=[.64,1,.94][j%3]*(.977+.023*cos(1.32*leaf))*(leaf%8===0&&j%3===0?.81:1);
      rgb[3*k]=a;rgb[3*k+1]=a*.996;rgb[3*k+2]=a*.984;
      if(j<layers&&i<blockRow-1){
        if(s>0)ids.push(k,k+1,k+1+blockRow,k,k+1+blockRow,k+blockRow);
        else ids.push(k,k+1+blockRow,k+1,k,k+blockRow,k+1+blockRow);
      }
    }
    const g=geometry(p,ids);g.setAttribute('uv',new T.BufferAttribute(uv,2));
    g.setAttribute('color',new T.BufferAttribute(rgb,3));
    const mat=new T.MeshStandardMaterial({map:stripe,color:0xfffdf8,roughness:.8,vertexColors:true,side:T.DoubleSide});
    mesh(group,'Срез листов',g,mat).userData.board=s;
    return {g,s};
  }
  const edges=[cutEdge(-1),cutEdge(1)];
  // A narrow perimeter joins both surfaces of a curled or lifted sheet.
  function thickness(leaf){
    const ids=[],v=new Float32Array(row*6);
    for(let i=1;i<row;i++){const j=i*2;ids.push(j-2,j-1,j,j,j-1,j+1)}
    const g=geometry(v,ids);
    const m=new T.MeshStandardMaterial({color:white,roughness:.78,side:T.DoubleSide});
    const border=mesh(group,'Торец страницы',g,m,false);
    border.userData.board=leaf.s;
    border.userData.moving=leaf===fly||follows.includes(leaf);
    const back=leaf.verso.geometry;
    back.setAttribute('position',leaf.geo.attributes.position.clone().setUsage(T.DynamicDrawUsage));
    leaf.rim=border;
    leaf.thicken=()=>{
      const front=leaf.geo.attributes.position.array,n=leaf.geo.attributes.normal.array;
      const reverse=back.attributes.position.array,q=g.attributes.position.array;
      for(let i=0;i<front.length;i++)reverse[i]=front[i]-caliper*(leaf.gauge||profile.caliper||1)*n[i];
      for(let i=0;i<row;i++){
        const k=3*path[i];
        for(let d=0;d<3;d++){q[i*6+d]=front[k+d];q[i*6+3+d]=reverse[k+d]}
      }
      g.attributes.position.needsUpdate=back.attributes.position.needsUpdate=true;
      g.computeVertexNormals();g.boundingSphere=back.boundingSphere=null;
    }
  }
  [left,right,fly,...follows].forEach(thickness);
  let f,angle,C,S,bend;
  // Adjust the Blender profile for the growing and shrinking piles. A small
  // fixed base remains at the sewn edge even on the first and last spread.
  const zR=new Float32Array(K),zL=new Float32Array(K);
  const xR=new Float32Array(K),xL=new Float32Array(K);
  const trim=trimRows(N,M,R.p);
  const airR=new Float32Array(K),airL=new Float32Array(K);
  // Two separate sheets below each print. Only the free edges are revealed.
  // Their rise decays into the pile, leaving a real air gap at the corners.
  const slips=edges.flatMap(({s})=>[0,.47].map(lift=>{
    const src=s<0?L:R,g=geometry(src.p,src.i);
    const mat=new T.MeshStandardMaterial({color:lift?white:0xf9f8f4,roughness:.82,side:T.DoubleSide});
    const slip=mesh(group,'Свободный край',g,mat);
    slip.userData.grid=[N,M];slip.userData.board=s;slip.userData.wind=lift?.69:.36;
    return {g,s,lift,slip}
  }));
  function roundLeaf(p,format){
    if(!profile.corner)return;
    const width=blockWidth*(format?.width||100)/100,height=2.8*(format?.height||100)/100;
    const radius=profile.corner*.0032;
    const start=Math.max(0,Math.floor(N*(1-radius/width)));
    for(let j=0;j<=M;j++){
      const dy=Math.min(j,M-j)*height/M;
      if(dy>=radius)continue;
      for(let i=N;i>=start;i--){
        const dx=(N-i)*width/N;
        const ratio=cornerScale(dx,dy,radius);
        if(!ratio)continue;
        const k=(j*(N+1)+i)*3;
        const offset=i-(radius-dx)*ratio*N/width;
        const t=Math.floor(offset),w=offset-t,a=(j*(N+1)+t)*3;
        for(let l=0;l<3;l++)p[k+l]=p[a+l]*(1-w)+p[a+l+3]*w;
        p[k+1]+=(j<M*.5?1:-1)*(radius-dy)*ratio
      }
    }
  }
  function floatSheet({g,s,lift,slip}){
    const z=s>0?zR:zL,air=s>0?airR:airL;
    const stack=s<0?f:1-f;
    slip.visible=stack>.024&&bend>0;
    if(!slip.visible)return;
    const p=g.attributes.position.array;
    for(let k=0;k<K;k++){
      const u=(k%(N+1))/N,x=(s>0?xR:xL)[k],y=R.p[k*3+1];
      const free=air[k],extend=free*(lift?.11:.23);
      const dx=extend*u;
      p[k*3]=s*(x+dx)*C;
      p[k*3+1]=y*(1+extend*.33);
      p[k*3+2]=z[k]+S*(x+dx)-.0036-(1-lift)*free;
    }
    roundLeaf(p);
    changed(g,N+1,M+1,s)
  }
  function edgeRise(u,y,s){
    const v=y/1.4,tip=(1-s*v)*.5;
    const phase=2.3*s+f*7;
    const curl=.014*u**4*(.81+.19*sin(3*y+phase))+
      (.031*tip**5+.017*(1-tip)**6)*u**3+.006*v**8*(1-exp(-4*u));
    const amount=min(1,(s>0?1-f:f)*18)*min(1,bend*3.9)*(1+.34*bend);
    return curl*amount
  }
  let profile={pile:1,ridge:1,flexibility:1,open:0},styleChanged=false;
  // Open sewn signatures: the two printed faces meet at a shared plane.
  // Let the boards follow the piles below it, never bend the artwork down
  // to a fixed common board height. Keep a thin sheet at either end.
  const plane=()=>base+Math.max(.074,pulp*profile.pile)+.004;
  function boardRise(side){
    if(!profile.layFlat)return 0;
    const pages=side<0?f:1-f;
    return plane()-base-max(.004,pulp*pages*profile.pile)
  }
  function setProfile(next){
    if(!!next.layFlat!==!!profile.layFlat){
      for(const sheet of [left,right,underL,underR,fly,...follows]){
        const color=sheet.geo.attributes.color;
        for(let i=0;i<=N;i++){
          const u=i/N;
          const shade=1-.018*Math.pow(u,15)-(next.layFlat?0:.32*exp(-60*u)+.045*exp(-15*u));
          for(let k=i;k<K;k+=N+1)color.setXYZ(k,shade,shade,shade)
        }
        color.needsUpdate=true
      }
    }
    profile=next;styleChanged=true
  }
  function heights() {
    const last=N+1;
    if(profile.layFlat){
      const z=plane();
      for(let i=0;i<=N;i++){
        const u=i/N, x=blockWidth*u;
        // The optional curvature control raises the paper from the same
        // hinge. Zero is an exact plane even for the first and last pair.
        const arc=bend*.12*sin(PI*u);
        for(let k=i;k<K;k+=last){
          xL[k]=xR[k]=x;
          zL[k]=zR[k]=z+arc;
          airL[k]=airR[k]=0
        }
      }
      return
    }
    for(let i=0;i<=N;i++) {
      const u=i/N;
      const d=(f-split)*pulp*(1-exp(-10*u))*profile.pile;
      const rise=bend*.115*sin(PI*u)*(1.25-.65*u);
      const hinge=C+(1-C)*exp(-12*u);
      for(let k=i;k<K;k+=last) {
        // A slight cross-grain wave is pinned to the binding, never to the camera.
        const y=R.p[k*3+1],phase=PI*f*10,relief=(.65*bend+.23*Math.abs(f-split))*u*u;
        const wave=relief*(.012*sin(3.2*y+2*u+phase)+.003*cos(6*y-u*3));
        airR[k]=edgeRise(u,y,1);airL[k]=edgeRise(u,y,-1);
        const baked=R.p[k*3+2]-base;
        const fold=(baked-pulp*(1-split))*(profile.ridge-1)*(1-exp(-30*u))*exp(-6*u);
        const block=(baked+fold)*profile.pile;
        zR[k]=base+max(.003,(block-d+rise+wave+airR[k])*hinge);
        zL[k]=base+max(.003,(block+d+rise-.86*wave+airL[k])*hinge);
      }
    }
    trim(xR,zR,C,S);trim(xL,zL,C,S)
  }
  function edgeShape({g,s}) {
    const p=g.attributes.position.array,z=s<0?zL:zR,air=s<0?airL:airR;
    const stack=s<0?f:1-f, count=3*max(1,Math.round(stack*63));
    const floor=base+boardRise(s);
    g.setDrawRange(0,6*(blockRow-1)*count);
    for(let j=0;j<=count;j++){
      const leaf=Math.floor(j/3),step=j%3;
      const linear=(leaf+[0,.19,.82][step])/(count/3);
      const t=linear+.0017*sin(leaf*.785398)*sin(linear*PI);
      const loosen=(1-t)*(.004+.008*stack);
      const section=.0015*sin(leaf*.77)+.00064*cos(leaf*2.71)+.00125*sin(t*11)+.00029*(leaf%8-3.5);
      const bevel=j===count?0:(step===0?-.00049:.00024);
      const ox=(profile.layFlat?.014:.116)*(1-t),grain=section*(1-t*t*t*t);
      for(let i=0;i<blockRow;i++){
        const k=blockPath[i],idx=3*(j*blockRow+i),x=(s>0?xR:xL)[k],y=R.p[k*3+1];
        const u=(k%(N+1))/N;
        const spread=t*air[k]*.23;
        const dx=ox*exp(-8*u)+u*(loosen+grain+bevel+spread);
        p[idx]=s*(x+dx)*C;
        p[idx+1]=y*(1+spread*.33+.58*bevel+.0005*(1-t)+.53*grain+.00046*sin(leaf*1.2+3*x)*(1-t));
        const loose=min(.55*(z[k]-floor),.004*(1-exp(-4*x))+.014*u**4);
        p[idx+2]=floor+S*(x+dx)+t*(z[k]-floor-air[k]-.0036*min(1,air[k]*1000))+(t**5-t)*loose;
        if(profile.corner){
          const radius=profile.corner*.0032,ex=blockWidth*(1-u),ey=1.4-Math.abs(y);
          const ratio=cornerScale(ex,ey,radius);
          p[idx]-=s*C*(radius-ex)*ratio;p[idx+1]-=Math.sign(y)*(radius-ey)*ratio;
          p[idx+2]-=S*(radius-ex)*ratio
        }
      }
    }
    changed(g,blockRow,count+1,s);
  }
  // Resample the Blender simulation in time and across the fibres. The returning
  // leaf starts from the other side, so we mirror the lag as well as the path.
  const delayField=new Float32Array(17*9);
  let backwards=false, suction=0, flexibility=1, grip=.18;
  function elasticFrame(t) {
    if(!model.elastic)return;
    const k=Math.acos(1-2*(backwards?1-t:t))*48/PI;
    const a=Math.min(47,Math.floor(k)),w=k-a;
    const x=model.elastic[a],y=model.elastic[a+1],sign=backwards?-1:1;
    for(let n=0;n<153;n++)delayField[n]=sign*(x[n]+w*(y[n]-x[n]));
  }
  function delay(u,v) {
    const x=u*16,y=v*8,i=Math.min(15,x|0),j=Math.min(7,y|0),a=x-i,b=y-j,k=j*17+i;
    const f=delayField;
    return (f[k]*(1-a)+f[k+1]*a)*(1-b)+(f[k+17]*(1-a)+f[k+18]*a)*b;
  }

  function shape({s,geo,verso,thicken},t,fold,upper,isFly,offset) {
    const p=geo.attributes.position.array;
    const h=sin(PI*t),a=PI*t,upperSign=upper?1:-1;
    if(isFly){fold*=Math.abs(cos(a));elasticFrame(t)}
    const length=.66*sqrt(fold),radius=.052;
    const limit=PI*.952*Math.pow(fold,.53);
    for(let j=0;j<=M;j++) {
      const v=j/M;
      let X=0,Z=0,ang=0;
      const abscissa=(isFly?t>.5:s<0)?xL:xR;
      const corner=abscissa[j*(N+1)+N]+1.4;
      for(let i=0;i<=N;i++) {
        const k=i+j*(N+1),n=k*3,u=i/N;
        let x=abscissa[k], y=R.p[n+1], rise=0;
        const d=(x+upperSign*y-corner+length)*Math.SQRT1_2;
        if(fold>0&&d>0){
          const b=min(limit,d/radius),tail=max(0,d-radius*b);
          const moved=(radius*sin(b)+tail*cos(b)-d)*Math.SQRT1_2;
          x+=moved;y+=upperSign*moved;rise=radius*(1-cos(b))+tail*sin(b);
        }
        if(isFly){
          if(!i){
            X=x*C*(1-2*t);Z=(zR[k]*(1-t)+zL[k]*t)+x*S;ang=angle
          }else{
            // Cross sections retain their arc length. The binding fixes the
            // derivative at the fold, the hand raises the lower corner first.
            const mid=u-.5/N;
            const sr=(zR[k]-zR[k-1])/(xR[k]-xR[k-1])+S,sl=(zL[k]-zL[k-1])/(xL[k]-xL[k-1])+S;
            const ar=Math.atan2(sr,C),al=PI-Math.atan2(sl,C);
            const bend=h*((1.67*cos(a)+.94)*(mid-.44)+.37*sin(PI*(1.45*mid-.48*t))-.17);
            // Pulling high twists the top edge first. Release travels diagonally
            // back to the opposite corner and damps out before the sheet lands.
            const lead=(grip-.5)*2*(v-.5),time=backwards?1-t:t;
            const lag=h*((.24+.49*mid)*lead+.086*sin(3*a+1.4*mid));
            const flutter=.088*h*mid**2*sin(12*time-3.5*mid-2*lead)*Math.exp(-3.2*(time-.73)**2);
            const ripple=.027*h*mid**3*sin(4*a+3*v+2*mid);
            ang=ar*(1-t)+al*t+flexibility*(.87*bend+(backwards?-1:1)*(.87*lag+flutter)+ripple+delay(mid,v)*(.24+.76*mid))*(1-exp(-8*mid))*(1-.48*angle);
            ang=Math.max(ar,Math.min(al,ang));
            const step=blockWidth/N;
            X+=step*cos(ang);Z+=step*sin(ang)
          }
          const twist=angle+(PI-2*angle)*t,delta=x-abscissa[k];
          if(t>.5)rise=-rise;
          p[n]=X+delta*cos(twist)-rise*sin(twist);
          p[n+1]=y+flexibility*((.5-grip)*.082*h*u**1.65*(.68+.18*cos(PI*v))+.008*sin(2*a)*u*u);
          p[n+2]=Z+delta*sin(twist)+rise*cos(twist)+offset;
        }else{
          if(!offset&&s===(backwards?-1:1)&&suction){
            const free=1-Math.abs(v-grip);
            rise+=suction*(.078*u**4*free**3+.015*u**3*free);
            x-=suction*.0031*u**4*free**4
          }
          p[n]=s*(x*C-rise*S);
          p[n+1]=y;
          p[n+2]=(s<0?zL[k]:zR[k])+x*S+rise*C+offset;
        }
      }
    }
    const format=geo.userData.leaf;
    if(format&&(format.width!==100||format.height!==100)){
      // Trim the live arc from the binding, preserving the original curvature.
      const copy=geo.userData.copy||(geo.userData.copy=new Float32Array(p.length));
      copy.set(p);
      for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
        const u=i*format.width/100,v=Math.max(0,Math.min(M,M/2+(j-M/2)*format.height/100));
        const l=Math.floor(u),r=Math.floor(v),dx=u-l,dy=v-r;
        const k=(j*(N+1)+i)*3;
        const a=(r*(N+1)+l)*3,b=l<N?a+3:a,c=r<M?a+(N+1)*3:a,d=c+b-a;
        for(let q=0;q<3;q++)p[k+q]=((1-dx)*copy[a+q]+dx*copy[b+q])*(1-dy)+((1-dx)*copy[c+q]+dx*copy[d+q])*dy;
        p[k+2]+=.002
      }
    }
    roundLeaf(p,format);
    changed(geo,N+1,M+1,s);
    if(verso)thicken();
  }

  let prev={};
  function update(o) {
    releaseLanding();
    if(compression)pressBlock(0);
    if(o.cover)bindMap(title,o.cover);
    const nextF=clamp(o.fraction),nextOpen=clamp(o.open),nextBend=clamp(o.curve);
    const leafChanged=left.geo.userData.leaf!==o.leftLeaf||right.geo.userData.leaf!==o.rightLeaf;
    for(const [sheet,spec] of [[left,o.leftLeaf],[right,o.rightLeaf],[fly,o.turnLeaf]]){
      sheet.geo.userData.leaf=spec;
      sheet.gauge=spec?.weight?spec.weight/140:profile.caliper
    }
    const rebuild=leafChanged||styleChanged||f!==nextF||prev.open!==nextOpen||bend!==nextBend;
    const fl=clamp(Math.max(o.foldL,(o.leftLeaf?.crease||0)/100)),fr=clamp(Math.max(o.foldR,(o.rightLeaf?.crease||0)/100)),turning=o.turn!=null;
    styleChanged=false;
    f=nextF;bend=nextBend;angle=profile.layFlat?.47*nextOpen:profile.open+(.47-profile.open)*nextOpen;C=cos(angle);S=sin(angle);
    const lastSide=backwards?-1:1,lastGrip=grip;
    grip=clamp(o.grip??.18);backwards=o.direction===-1;flexibility=(.36+clamp(o.flexLeaf??defaults.flexLeaf/100))*profile.flexibility*(o.turnLeaf?.weight?Math.pow((profile.weight||140)/o.turnLeaf.weight,.65):1);
    flexibility*=1.6-.012*(o.turnLeaf?.flex??50);
    const p=turning?(backwards?1-o.turn:o.turn):0;
    const last=suction;
    suction=turning?flexibility*(Math.min(1,p*17)*Math.exp(-((p-.105)**2)/.0067)+.15*Math.exp(-((p-.29)**2)/.0012)):0;
    if(suction<.0001)suction=0;
    if(rebuild) {
      for(const {obj,side} of boards) {
        obj.rotation.y=-side*angle;
        // The authored boards have an extra .111 inset for a curved
        // spine. Slide them under the print when the signatures lie flat.
        const inset=profile.layFlat?.102:0;
        obj.position.set(side*(base*S-inset*C),0,base*(1-C)+boardRise(side)-inset*S);
      }
      hinges.forEach(h=>h());heights(); edges.forEach(edgeShape);slips.forEach(floatSheet);
    }
    for(const [page,under,fold,upper,was,wasUpper,face,back,below,t] of [
      [left,underL,fl,!!o.upperL,prev.l,prev.ul,o.left,o.leftBack,o.leftUnder,1],
      [right,underR,fr,!!o.upperR,prev.r,prev.ur,o.right,o.rightBack,o.rightUnder,0]
    ]) {
      // A dog-ear must not carry a frozen patch of the print below.
      // Keep the contact proof until both physical surfaces are ready.
      if(fold>0&&face?.userData.raw&&below){
        const film=face.userData.raw;
        ink(page,film,back?.userData.raw||blankVeil(film));
      }else ink(page,face,back);
      const lift=page.s===(backwards?-1:1)?suction:0;
      const wasLift=page.s===lastSide?last:0;
      if(rebuild||lift!==wasLift||lift&&grip!==lastGrip||fold!==was||upper!==wasUpper) shape(page,t,fold,upper,false,0);
      const spec=page.geo.userData.leaf;
      const showUnder=!!(spec&&(spec.shape!=='none'||spec.width<100||spec.height<100))||fold>0||!!lift;
      under.source=below;
      const underVisible=under.face.visible;
      under.face.visible=showUnder;
      if(showUnder) {
        bindMap(under.face,below);
        if(rebuild||!underVisible)shape(under,t,0,false,false,-.00315);
      }
    }
    fly.rim.visible=fly.face.visible=fly.verso.visible=turning;
    if(turning) {
      const face=o.front?.userData.raw||o.front,back=o.back?.userData.raw||o.back;
      ink(fly,face,back);
      // A physical blank slot still carries the other side's stock.
      if(!back&&face?.userData.transmission)bindMap(fly.verso,blankVeil(face));
      if(!face&&back?.userData.transmission)bindMap(fly.face,blankVeil(back));
      shape(fly,clamp(o.turn+(o.batch?.length||0)*.042*sin(PI*o.turn)),clamp(o.turnFold),!!o.turnUpper,true,.00195);
    }
    for(let i=0;i<follows.length;i++){
      const leaf=follows[i],item=o.batch?.[i];
      leaf.rim.visible=leaf.face.visible=leaf.verso.visible=!!item;
      if(!item)continue;
      leaf.geo.userData.leaf=item.spec;
      leaf.gauge=item.spec?.weight?item.spec.weight/140:profile.caliper;
      ink(leaf,item.front,item.back);
      const phase=o.turn+((o.batch.length-2*(i+1))*.042)*sin(PI*o.turn);
      flexibility=(.36+clamp(o.flexLeaf??.6))*profile.flexibility*(1.6-.012*(item.spec?.flex??50))*Math.pow((profile.weight||140)/(item.spec?.weight||profile.weight||140),.65);
      shape(leaf,clamp(phase),(item.spec?.crease||0)/100,false,true,.00195+(2*o.turn-1)*.0019*(i+1))
    }
    prev={open:nextOpen,l:fl,r:fr,ul:!!o.upperL,ur:!!o.upperR};
  }
  function hit(raycaster) {
    group.updateWorldMatrix(true,true);
    const h=raycaster.intersectObjects(pageTargets,false)[0];
    if(!h)return null;
    if(raycaster.ray.direction.z>0){
      const obstruction=raycaster.intersectObjects(boards.map(b=>b.obj),false)[0];
      if(obstruction&&obstruction.distance<h.distance)return null;
    }
    const side=h.object===left.face||h.object===left.verso?-1:1;
    let u=side<0?1-h.uv.x:h.uv.x;
    if(h.object===left.verso||h.object===right.verso)u=1-u;
    return {side,u,v:h.uv.y,point:h.point};
  }
  // Three traces are enough to follow the twist for diffuse occlusion.
  function sampleLeaf(out) {
    const p=fly.geo.attributes.position.array;
    for(let j=0;j<3;j++)for(let i=0;i<7;i++){
      const k=3*(Math.round(j*M/2)*(N+1)+Math.round(i*N/6));
      out[7*j+i].set(p[k],p[k+2]);
    }
  }
  function sampleBlock(out){
    const middle=Math.round(M/2)*(N+1)+N;
    out.set(zL[middle]-airL[middle],zR[middle]-airR[middle]);
  }
  // The chosen proof becomes the actual top sheet of the book. Work
  // from its saved, fully shaped surface on every frame, including when
  // scrubbing backwards. Neither the crease nor the print UVs are reset.
  const landing=new Map(),savedSlots=[new Float32Array(3*K),new Float32Array(3*K)];
  const point=new T.Vector3(),local=new T.Matrix4();
  function releaseLanding(only){
    for(const [side,{page,under,visible,saved}] of landing){
      if(only&&only!==side)continue;
      page.geo.attributes.position.array.set(saved);
      changed(page.geo,N+1,M+1,page.s);
      page.thicken();under.face.visible=visible;
      landing.delete(side)
    }
  }
  function land(value){
    if(!value){releaseLanding();return}
    const proofs=Array.isArray(value)?value:[value];
    for(const side of landing.keys())if(!proofs.some(p=>p.side===side))releaseLanding(side);
    for(const proof of proofs)landSide(proof)
  }
  function landSide(proof){
    if(proof.progress<=.078||proof.progress>=.53){releaseLanding(proof.side);return}
    const {side,reversed,matrix,twist,curl,progress}=proof;
    const page=side<0?left:right,under=side<0?underL:underR;
    const p=page.geo.attributes.position.array,uv=page.geo.attributes.uv.array;
    const saved=savedSlots[side<0?0:1];
    if(!landing.has(side)){
      saved.set(p);
      landing.set(side,{page,under,visible:under.face.visible,saved});
      if(!under.face.visible){
        bindMap(under.face,under.source);
        shape(under,0,0,false,false,-.0035)
      }
      under.face.visible=true
    }
    group.updateWorldMatrix(true,false);
    local.copy(group.matrixWorld).invert().multiply(matrix);
    const face=reversed?-1:1;
    for(let i=0;i<K;i++){
      const x=face*(2*uv[i*2]-1),y=looseHeight*(uv[i*2+1]-.5);
      const k=curl+twist*y,a=x*k;
      // Same arc and paper thickness as the flight mesh, even on the verso.
      const dx=Math.abs(k)<.0001?x:sin(a)/k;
      const dz=Math.abs(k)<.0001?0:2*sin(a*.5)**2/k;
      point.set(dx,y,dz+face*looseThickness/2).applyMatrix4(local);
      // Contact rolls from the binding towards the fore-edge.
      const u=(i%(N+1))/N,start=.078+.055*(1-u);
      const w=ease((progress-start)/(.35-start)),j=3*i;
      p[j]=saved[j]+(point.x-saved[j])*w;
      p[j+1]=saved[j+1]+(point.y-saved[j+1])*w;
      p[j+2]=saved[j+2]+(point.z-saved[j+2])*w+.075*u*u*sin(PI*w)
    }
    changed(page.geo,N+1,M+1,side);
    page.thicken()
  }
  // Fold the complete left stack about the centre of the sewn block.
  // Capture the uncompressed profile once, including creases. The boards
  // close around a fixed thickness, divided between the two piles according
  // to the current spread. Evaluating from that profile makes seeking safe.
  let compression=0;
  const surfaces=[];
  function prepareBlock(){
    const add=(g,s,depth=0,edge=false,page=null)=>{
      const positions=g.attributes.position.array;
      const rows=edge?g.drawRange.count/(6*(blockRow-1))+1:M+1;
      const width=edge?blockRow:N+1;
      const original=positions.slice(0,rows*width*3);
      const target=new Float32Array(original.length);
      const pile=.005+.095*(s<0?f:1-f);
      for(let k=0;k<rows*width;k++){
        const i=k*3,j=edge?blockPath[k%blockRow]*3:i;
        const level=edge?Math.floor(k/width)/(rows-1):1;
        const thick=(pile-depth)*level;
        const x=blockWidth*((j/3)%(N+1))/N+.082+(edge?.0015*sin(5.2*level*rows)*(1-level):0);
        target[i]=s*(x*C-thick*S);
        target[i+1]=R.p[j+1];
        target[i+2]=base+x*S+thick*C;
      }
      surfaces.push({g,s,original,target,width,rows,page})
    };
    for(const {g,s} of edges)add(g,s,0,true);
    for(const {g,s,slip,lift} of slips)if(slip.visible)add(g,s,.0027-.001*lift);
    for(const p of [left,right,underL,underR])if(p.face.visible)add(p.geo,p.s,p.verso?0:.0035,false,p);
  }
  function pressBlock(amount){
    if(compression===amount)return;
    if(!compression)prepareBlock();
    compression=amount;
    for(const {g,s,original,target,width,rows,page} of surfaces){
      const p=g.attributes.position.array;
      if(!amount)p.set(original);
      else for(let j=0;j<original.length;j++)p[j]=original[j]+(target[j]-original[j])*amount;
      changed(g,width,rows,s);
      if(page?.verso)page.thicken()
    }
    if(!amount)surfaces.length=0
  }
  const hinges3D=[new T.Matrix4(),new T.Matrix4()],pivot=new T.Matrix4(),spine=new T.Matrix4();
  let hinged=false;
  function shut(t){
    if(t)releaseLanding();
    if(!t&&!hinged)return;
    hinged=t>0;
    const z=.0873;
    const q=clamp((t-.05)/.78);
    pressBlock(q*q*(3-2*q));
    // The eight signatures follow the bisector of the boards. Compress
    // the pitch from the open to the closed spacing in the baked model,
    // while carrying the actual sewn strands with their sewing holes.
    spine.makeTranslation(-.987*t,0,.068+.0204*t);
    spine.multiply(pivot.makeRotationY(PI*t*.5));
    spine.multiply(pivot.makeScale(1-(1-.01435/.027)*compression,1,1-.42*compression));
    spine.multiply(pivot.makeTranslation(0,0,-.068));
    for(let i=0;i<2;i++){
      // Remove each board's opening angle about the pastedown first.
      // Then pivot the front cover around the centre of the text block.
      const m=hinges3D[i].makeTranslation(-1.0695*t,0,z);
      m.multiply(pivot.makeRotationY(i?0:PI*t));
      m.multiply(pivot.makeTranslation(0,0,base-z));
      m.multiply(pivot.makeRotationY((i?1:-1)*angle*t));
      m.multiply(pivot.makeTranslation(0,0,-base))
    }
    for(const obj of group.children){
      obj.updateMatrix();
      obj.matrixAutoUpdate=!hinged;
      if(hinged){
        const side=obj.userData.board;
        if(side)obj.matrix.premultiply(hinges3D[side>0?1:0]);
        else obj.matrix.premultiply(spine)
      }
    }
  }
  return {group,update,hit,sampleLeaf,sampleBlock,shut,land,setProfile};
}
