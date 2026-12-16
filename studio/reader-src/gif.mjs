// An adaptive local palette preserves coloured ink alongside greys and
// light paper. Work on one frame at a time; no canvas array is retained.
const bytes=(...n)=>Uint8Array.of(...n);
const word=n=>[n&255,n>>>8&255];
const text=s=>new TextEncoder().encode(s);
function quantize(data){
 const length=data.length/4,hist=new Uint32Array(32768),map=new Uint8Array(32768);
 const sums=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)];
 const ids=new Uint16Array(length),bins=[];
 for(let i=0;i<length;i++){
  const k=4*i,id=(data[k]>>3)<<10|(data[k+1]>>3)<<5|data[k+2]>>3;
  if(!hist[id]++)bins.push(id);
  for(let c=0;c<3;c++)sums[c][id]+=data[k+c];
  ids[i]=id
 }
 const pack=values=>{
  let count=0;const min=[31,31,31],max=[0,0,0];
  for(const id of values){
   count+=hist[id];
   for(let c=0;c<3;c++){
    const v=id>>(c*5)&31;
    if(v<min[c])min[c]=v;if(v>max[c])max[c]=v
   }
  }
  const span=max.map((n,i)=>(n-min[i])*[.8,1.1,1][i]),range=Math.max(...span);
  return {values,count,shift:span.indexOf(range)*5,score:range*Math.sqrt(count)}
 };
 const boxes=[pack(bins)];
 while(boxes.length<256){
  let j=0;
  for(let i=1;i<boxes.length;i++)if(boxes[i].score>boxes[j].score)j=i;
  const {values,count,shift,score}=boxes[j];if(!score)break;
  values.sort((a,b)=>(a>>shift&31)-(b>>shift&31));
  let n=0,pivot=0;
  while(pivot<values.length-1&&n<count*.5)n+=hist[values[pivot++]];
  boxes[j]=pack(values.slice(0,pivot));boxes.push(pack(values.slice(pivot)))
 }
 const palette=new Uint8Array(768);
 for(let i=0;i<boxes.length;i++){
  const {values,count}=boxes[i];
  for(const id of values)map[id]=i;
  for(let c=0;c<3;c++)palette[i*3+c]=Math.round(values.reduce((n,id)=>n+sums[c][id],0)/count)
 }
 const pixels=new Uint8Array(length);
 for(let i=0;i<length;i++)pixels[i]=map[ids[i]];
 return {palette,pixels}
}
function compress(indices){
 const output=[];
 let bits=9,word=0,used=0,n=258;
 const emit=code=>{
  word|=code<<used;used+=bits;
  while(used>=8){output.push(word&255);word>>>=8;used-=8}
 };
 emit(256);
 const table=new Map();
 let prefix=indices[0];
 for(let i=1;i<indices.length;i++){
  const k=indices[i],pair=(prefix<<8)|k,found=table.get(pair);
  if(found!==undefined){prefix=found;continue}
  emit(prefix);
  if(n<4096){
   table.set(pair,n++);
   // The decoder creates each entry one code later than the encoder.
   if(n>(1<<bits)&&bits<12)bits++
  }else{
   emit(256);table.clear();n=258;bits=9
  }
  prefix=k
 }
 emit(prefix);if(n===(1<<bits)&&bits<12)bits++;emit(257);
 if(used)output.push(word&255);
 const frames=new Uint8Array(output.length+Math.ceil(output.length/255)+1);
 let p=0;
 for(let i=0;i<output.length;i+=255){
  const count=Math.min(255,output.length-i);
  frames[p++]=count;frames.set(output.slice(i,i+count),p);p+=count
 }
 return frames
}
export function gifEncoder(width,height){
 const size=[...word(width),...word(height)];
 const parts=[text('GIF89a'),bytes(...size,0x70,0,0,0x21,0xff,11),text('NETSCAPE2.0'),bytes(3,1,0,0,0)];
 let total=0;
 return {
  add(data,centiseconds){
   const {palette,pixels}=quantize(data);
   const blocks=compress(pixels);
   parts.push(bytes(0x21,0xf9,4,4,...word(centiseconds),0,0,0x2c,0,0,0,0,...size,0x87),palette,bytes(8),blocks);
   total+=blocks.byteLength+800;
   if(total>235000000)throw Error('GIF больше 235 МБ. Уменьши разрешение или сократи показ.')
  },
  finish(){return new Blob([...parts,bytes(0x3b)],{type:'image/gif'})}
 }
}
export async function encodeGif({size,loop},canvas,run,render,send,guard){
 if(!['480x270','640x360','360x640','480x480'].includes(size))throw Error('Выбери размер GIF.');
 const [width,height]=size.split('x').map(Number),fps=12;
 const plate=document.createElement('canvas');plate.width=width;plate.height=height;
 const ctx=plate.getContext('2d',{alpha:false,willReadFrequently:true});
 const length=run.duration*(loop?2:1),count=Math.ceil(length*fps);
 if(count>1440)throw Error('Для GIF сократи показ до двух минут с учётом повтора.');
 const output=gifEncoder(width,height);
 try{
  for(let i=0;i<count;i++){
   guard();
   const t=i/fps;
   await render(t>run.duration?length-t:t,width,height,opacity=>{
    ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
    ctx.globalAlpha=opacity;ctx.drawImage(canvas,0,0,width,height)
   });
   output.add(ctx.getImageData(0,0,width,height).data,Math.round((i+1)*100/fps)-Math.round(i*100/fps));
   if(i%3===0){send({progress:Math.floor(i*100/count)});await new Promise(r=>setTimeout(r,0))}
  }
  guard();return output.finish()
 }finally{plate.width=plate.height=1}
}
