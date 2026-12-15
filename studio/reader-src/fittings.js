import * as T from 'three';
const {PI,cos,sin}=Math;
// Each attachment has a closed and a spread pose. The gutter height is
// independent of the catalogue's scale, so neighbouring formats can share it.
export function fittings(type,{add,box,tube,trim}){
 const cap=(where,material,x,y,z,r,h)=>{
  const g=new T.CylinderGeometry(r,r,h,32);
  g.rotateX(PI/2);g.translate(x,y,z);add(where,material,g)
 };
 if(type==='wire'||type==='coil'){
  const spiral=type==='coil';
  const count=Math.max(5,Math.min(40,Math.round((spiral?26:19)*Math.sqrt(trim.y/trim.x))));
  const step=2.67/count;
  const material=spiral?'enamel':'wire';
  for(const closed of [true,false]){
   const where=closed?'shut':'open';
   const cx=closed?-.993:0,cz=closed?.088:.126;
   const rx=closed?.119:.139,rz=closed?.132:.119;
   const at=(a,y)=>[cx+rx*cos(a),y,cz+rz*sin(a)];
   const segment=(a,b,y,shift=0,n=34)=>Array.from({length:n+1},(_,i)=>at(a+(b-a)*i/n,y+shift*i/n));
   for(let i=0;i<count;i++){
    const base=-1.335+(i+.5)*step;
    const offsets=spiral?[0]:[-.021,.021];
    for(const offset of offsets){
     const y=base+offset;
     const start=closed?.73:.19;
     const loop=spiral?segment(start-PI,start+PI,y-step/2,step):segment(start,start+PI*1.89,y);
     tube(where,material,loop,spiral?.0095:.0068,44);
     if(!spiral&&offset<0){
      const a=start+PI*1.89;
      tube(where,material,[at(a,y),at(a+.06,y+.012),at(a+.06,y+.03),at(a,y+.042)],.0068,12)
     }
    }
    const xs=closed?[-.903]:[-.134,.134];
    for(const x of xs){
     const z=closed?.175:.161;
     if(spiral)cap(where,'hole',x,base,z,.017,.002);
     else box(where,'hole',x,base,z,.034,.073,.0019,.0009)
    }
   }
  }
 }else if(type==='screws'){
  box('shut','linen',-.918,0,.18,.171,2.85,.012,.004);
  box('shut','linen',-.918,0,.006,.171,2.85,.012,.004);
  box('shut','score',-.821,0,.177,.008,2.843,.006);
  for(const y of [-1.184,0,1.184]){
   for(const closed of [true,false]){
    const where=closed?'shut':'open',z=closed?.184:.161,x=closed?-.919:0;
    cap(where,'brass',x,y,z/2,.021,z);
    cap(where,'hole',x,y,z+.001,.05,.004);
    cap(where,'brass',x,y,z+.004,.046,.006);
    cap(where,'gold',x,y,z+.009,.039,.005);
    cap(where,'brass',x,y,z+.013,.033,.005);
    const line=new T.BoxGeometry(.046,.005,.002);
    line.rotateZ(y*.78+.23);line.translate(x,y,z+.016);add(where,'hole',line)
   }
  }
 }else if(type==='japanese'){
  const x=-.859;
  for(const y of [-1.284,-.428,.428,1.284]){
   cap('shut','hole',x,y,.176,.017,.002);
   tube('shut','thread',[[x,y,.159],[x-.01,y,.187],[-.989,y,.185],[-1.011,y,.169],[-1.013,y,.01],[-.99,y,-.003],[x,y,-.004],[x,y,.018]],.0095,64);
   tube('open','thread',[[-.131,y,.146],[-.122,y,.17],[0,y,.169],[.122,y,.17],[.131,y,.146]],.008,28)
  }
  for(const z of [-.006,.187]){
   tube('shut','thread',[[x,-1.286,z],[x,-.428,z],[x,.428,z],[x,1.286,z]],.009,35)
  }
  for(const x of [-.128,.128]){
   tube('open','thread',[[x,-1.284,.166],[x,0,.168],[x,1.284,.166]],.008)
  }
  for(const s of [-1,1]){
   tube('shut','thread',[[x,s*1.284,.175],[x,s*1.303,.187],[x,s*1.425,.186],[x,s*1.442,.159],[x,s*1.442,.024],[x,s*1.425,-.005],[x,s*1.284,-.006]],.009,50)
  }
 }else if(type==='coptic'){
  for(const y of [-1.25,-.84,-.34,.34,.84,1.25]){
   for(let i=0;i<8;i++){
    const z=.032+i*.01435;
    for(const s of [-1,1]){
     tube('shut',s===1?'thread':'ply',[[-.991,y,z],[-1.002,y+s*.019,z+.003],[-1.006,y+s*.02,z+.01],[-1.002,y,z+.017]],.0048,16);
     tube('open','thread',[(new T.Vector3((i-4)*.027,y,.028)).toArray(),[(i-3.5)*.027,y+s*.016,.013],[(i-3)*.027,y,.026]],.004,10)
    }
   }
   for(const s of [-1,1]){
    const z=.087+s*.088;
    tube('shut','thread',[[-.915,y,z-s*.016],[-.919,y,z+s*.007],[-.962,y,z+s*.004],[-1.005,y,z-s*.024],[-1.001,y,z-s*.036]],.0062,26)
   }
  }
 }
}
