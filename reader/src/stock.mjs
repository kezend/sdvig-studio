// Trim size of a single leaf. The sewn model is authored with 2.8 units
// between the head and tail. The loose sheets use a half-width of one.
export const A4=Object.freeze({width:210,height:297,caliper:.175});
export const aspect=A4.width/A4.height;
export const blockHeight=2.8,blockWidth=blockHeight*aspect;
export const looseHeight=2/aspect;
export const thickness=A4.caliper*blockHeight/A4.height;
export const looseThickness=A4.caliper*2/A4.width;
export const defaults=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});

// The edition was rasterised at 5:7. Centre the untouched print on A4
// and extend its edge by 1.5 mm at head and tail. No horizontal trim,
// no gap in cross-spread art and no anamorphic type. Uploaded PDFs are
// fitted to their own A4 canvas in the loader.
export const printScale=looseHeight/(2*7/5);
export function fitPrint(tex){
 const {width,height}=tex.image||{};
 if(width&&height*5===width*7){
  tex.repeat.y=printScale;
  tex.offset.y=(1-printScale)*.5
 }
 return tex
}

// The baked profile describes the shape of the gutter, not the paper
// length. Sample every row by its arc length in the tilted board frame.
// Both piles retain the same trim even though their curvatures differ.
export function trimRows(N,M,profile){
 const lengths=new Float64Array(N+1),height=new Float64Array(N+1);
 const xAt=i=>profile[3*i];
 return (x,z,C,S)=>{
  for(let j=0;j<=M;j++){
   const row=j*(N+1),inner=xAt(row),start=z[row];
   height[0]=start;
   for(let i=1;i<=N;i++){
    const dx=xAt(row+i)-xAt(row+i-1);
    height[i]=z[row+i];
    const dz=height[i]-height[i-1]+dx*S;
    lengths[i]=lengths[i-1]+Math.sqrt(dx*dx*C*C+dz*dz)
   }
   const scale=blockWidth/lengths[N];
   x[row]=inner;
   for(let i=1,a=1;i<=N;i++){
    const at=i*lengths[N]/N;
    while(a<N&&lengths[a]<at)a++;
    const t=(at-lengths[a-1])/(lengths[a]-lengths[a-1]);
    x[row+i]=inner+scale*(xAt(row+a-1)*(1-t)+xAt(row+a)*t-inner);
    z[row+i]=start+scale*(height[a-1]*(1-t)+height[a]*t-start)
   }
  }
 }
}
