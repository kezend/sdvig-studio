import {leftSlot,folioAt,sourceLayer} from './pdf-layout.mjs';

// A verso belongs to the leaf being turned. The page on the stack is two
// slots away. Empty sides of a single sheet must stay blank.
export function layers(split,p,total,vellum){
 const left=leftSlot(split,p),right=folioAt(split,left)!==p;
 const slot=left+Number(right),step=right?1:-1;
 const at=d=>{const n=folioAt(split,slot+d*step);return n>0&&n<=total?n:0};
 const below=at(2);
 return {reverse:at(1),below,deep:below&&vellum.includes(below)?at(4):0};
}
function paper(w,h){
 const c=document.createElement('canvas');
 c.width=w;c.height=h;return c;
}
async function raw(p,width,{split,source,fit}){
 const {ix,pair,right}=sourceLayer(split,p);
 const {canvas}=await source.render(ix,Math.max(120,width*(pair?2:1)));
 try{return fit(canvas,pair,right,width)}
 finally{canvas.width=canvas.height=1}
}
// Blur by resampling instead of CSS filters. This also works in Safari and
// preserves opaque, crisp ink even when the background transmits 95%.
export async function frost(p,width,context,settings,preloaded){
 const {split,total}=context;
 const stack=layers(split,p,total,settings.vellum);
 const proofs={nextIsFilm:settings.vellum.includes(stack.below)};
 for(const [key,n] of Object.entries(stack)){
  if(!n)continue;
  const w=Math.min(key==='deep'?228:key==='reverse'?510:765,Math.max(52,Math.round(width*.48)));
  const img=preloaded?preloaded[n-1]:await raw(n,w,context);
  const c=paper(w,Math.min(1800,Math.max(1,Math.round(w*img.height/img.width)))),ctx=c.getContext('2d');
  if(key==='reverse'){ctx.translate(w,0);ctx.scale(-1,1)}
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(img,0,0,w,c.height);
  if(!preloaded)img.width=img.height=1;
  proofs[key]=c;
 }
 return proofs;
}
// Separate unprinted paper from process ink. White ink and its knockout are
// visual proofs calculated from the flattened page, never spot colour plates.
export function pigment(bytes,mode){
 const white=mode==='white',solid=mode==='opaque';
 for(let i=0;i<bytes.length;i+=4){
  const level=255-Math.min(bytes[i],bytes[i+1],bytes[i+2]);
  if(level<=3){bytes[i+3]=0;continue}
  const ink=level/255;
  if(white){
   bytes[i]=255;bytes[i+1]=254;bytes[i+2]=249;bytes[i+3]=243*ink;
  }else if(solid){
   bytes[i+3]=255*Math.min(1,ink*3.8);
  }else{
   const darkness=1-(bytes[i]*.2126+bytes[i+1]*.7152+bytes[i+2]*.0722)/255;
   bytes[i+3]=ink*(168+80*darkness);
   for(let j=0;j<3;j++)bytes[i+j]=255-(255-bytes[i+j])/ink;
  }
 }
 return bytes
}
function inkPlate(src,mode){
 const c=paper(src.width,src.height),ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(src,0,0);
 const pixels=ctx.getImageData(0,0,c.width,c.height);
 pigment(pixels.data,mode);
 ctx.putImageData(pixels,0,0);return c
}
// The stationary and moving images come from the same film. The lower stack
// appears baked only in the contact proof. It stays behind during a turn.
export function impression(print,proofs,settings,out=paper(print.width,print.height),film=null){
 const {width:w,height:h}=print,ctx=out.getContext('2d');
 const t=settings.translucency/100,mode=settings.vellumInk;
 if(!proofs.ink||proofs.mode!==mode){
  proofs.ink=inkPlate(print,mode);
  proofs.verso=proofs.reverse&&inkPlate(proofs.reverse,mode);
  proofs.mode=mode;
 }
 const surface=film||paper(w,h),veil=surface.getContext('2d');
 veil.save();veil.clearRect(0,0,w,h);
 veil.fillStyle='#f7f8f6';veil.globalAlpha=1-t;veil.fillRect(0,0,w,h);
 if(proofs.verso){
  veil.globalAlpha=t*(mode==='white'?.74:.53);
  veil.drawImage(proofs.verso,0,0,w,h)
 }
 veil.globalAlpha=1;veil.drawImage(proofs.ink,0,0);veil.restore();
 ctx.save();
 ctx.fillStyle='#faf9f7';ctx.fillRect(0,0,w,h);
 ctx.imageSmoothingQuality='high';
 const soften=(image)=>{
  const amount=(settings.design?.diffusion??45)/100;
  if(!amount)return image;
  const reduced=paper(Math.max(32,Math.round(image.width/(1+amount**2*11))),Math.max(32,Math.round(image.height/(1+amount**2*11))));
  reduced.getContext('2d').drawImage(image,0,0,reduced.width,reduced.height);
  return reduced
 };
 if(proofs.deep){
  ctx.drawImage(proofs.deep,0,0,w,h);
  ctx.globalAlpha=1-t*.84;ctx.fillStyle='#f9faf8';ctx.fillRect(0,0,w,h);
  ctx.globalAlpha=1;
 }
 if(proofs.below){
  if(proofs.nextIsFilm){
   if(!proofs.nextInk||proofs.nextMode!==mode){
    proofs.nextInk=inkPlate(proofs.below,mode);proofs.nextMode=mode
   }
   ctx.drawImage(proofs.nextInk,0,0,w,h);
  }else ctx.drawImage(soften(proofs.below),0,0,w,h)
 }
 ctx.drawImage(surface,0,0);ctx.restore();
 if(!film)surface.width=surface.height=1;
 return out
}
export async function proof(p,img,context,settings){
 if(!settings.vellum.includes(p))return img;
 const proofs=await frost(p,img.width,context,settings);
 const result=impression(img,proofs,settings);
 img.width=img.height=1;
 return result;
}
