// A single set of boards for both poses. The front cover opens by a
// half-turn around the Y axis, including its printed face and pastedown.
// Keep the source-space UVs so type reads normally from below the book.
export function openBinding(model) {
 const core=model.bindings.filter(q=>!['Полотно','Форзац','Картон','Печать'].includes(q.mat));
 const parts=model.closed.filter(q=>['Полотно','Форзац','Картон','Печать'].includes(q.mat));
 const title=parts.find(q=>q.mat==='Печать');
 const inner=Math.min(...title.p.filter((_,i)=>i%3===0));
 const thickness=title.p[2]+.0007;
 for(const q of parts){
  const front=q.p[2]>.1,side=front?-1:1;
  const p=q.p.map((v,i)=>i%3===0?side*(v-inner+.111):i%3===2&&front?thickness-v:v);
  core.push({...q,p,side,print:q.mat==='Печать'?q.p:null});
 }
 return core
}

// Interpolate the baked Blender profile, retaining the original nodes at
// integer sample locations. Twice the detail across the gutter, four times
// along the short curl. One-sided derivatives avoid flat spots at the edges.
export function refinePages(model,compact=false) {
 const rx=2,ry=compact?2:4,n=model.N,m=model.M,N=n*rx,M=m*ry;
 const src=model.right.p,mid=new Float32Array((N+1)*(m+1)*3);
 function sample(a,k,step,i,count,t){
  const b=a[k],c=a[k+step],l=i===0?2*b-c:a[k-step],r=i+2>count?2*c-b:a[k+step*2];
  return b+.5*t*(c-l+t*(2*l-5*b+4*c-r+t*(3*(b-c)+r-l)))
 }
 const right={p:new Float32Array((N+1)*(M+1)*3),i:[]},left={p:new Float32Array(right.p.length),i:[]};
 for(const [mesh,a] of [[right,src],[left,model.left.p]]){
  for(let j=0;j<=m;j++)for(let x=0;x<=N;x++){
   const i=Math.min(n-1,Math.floor(x/rx));
   for(let k=0;k<3;k++)mid[(j*(N+1)+x)*3+k]=sample(a,(j*(n+1)+i)*3+k,3,i,n,x/rx-i);
  }
  for(let y=0;y<=M;y++){
   const j=Math.min(m-1,Math.floor(y/ry));
   for(let x=0;x<=N;x++){
    const h=y*(N+1)+x;
    for(let k=0;k<3;k++)mesh.p[3*h+k]=sample(mid,(j*(N+1)+x)*3+k,(N+1)*3,j,m,y/ry-j);
    if(x<N&&y<M){
     const b=h+N+1;
     if(mesh===right)mesh.i.push(h,h+1,b+1,h,b+1,b);
     else mesh.i.push(h,b+1,h+1,h,b,b+1)
    }
   }
  }
 }
 return {N,M,right,left,split:model.split,rx,ry}
}
