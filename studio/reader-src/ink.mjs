// Sample only miniature proofs. No pixels or document text leave the reader.
export function inkScore(rgba,width){
 let sum=0,squares=0,colour=0,edges=0;
 const line=new Float32Array(width);
 const pixels=rgba.length/4;
 for(let i=0;i<pixels;i++){
  const r=rgba[4*i]/255,g=rgba[4*i+1]/255,b=rgba[4*i+2]/255,a=rgba[4*i+3]/255;
  const light=1-a+a*(.2126*r+.7152*g+.0722*b);
  sum+=light;squares+=light*light;
  colour+=a*(Math.max(r,g,b)-Math.min(r,g,b));
  const x=i%width;
  if(x&&Math.abs(light-line[x-1])>.13)edges++;
  if(i>=width&&Math.abs(light-line[x])>.13)edges++;
  line[x]=light
 }
 const contrast=Math.min(1,2.4*Math.sqrt(Math.max(0,squares/pixels-(sum/pixels)**2)));
 const chroma=colour/pixels,detail=Math.min(1,edges/pixels*2);
 return {contrast,chroma,edges:detail,blank:contrast<=.045&&detail<=.025&&chroma<=.16}
}
export async function inspectProofs(images,current){
 const thumb=document.createElement('canvas'),result=[];
 thumb.width=48;thumb.height=60;
 const ctx=thumb.getContext('2d',{willReadFrequently:true});
 if(!ctx)return [];
 for(const image of images){
  if(!current())return [];
  ctx.clearRect(0,0,48,60);
  ctx.drawImage(image,0,0,48,60);
  result.push(inkScore(ctx.getImageData(0,0,48,60).data,48));
  if(result.length%20===0)await new Promise(r=>setTimeout(r,0))
 }
 return result
}
