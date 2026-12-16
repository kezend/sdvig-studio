export const videoSizes=['1280x720','720x1280','720x720','1920x1080','1080x1920','1080x1080','3840x2160','2160x3840','2160x2160'];
export const gifSizes=['480x270','640x360','360x640','480x480'];
export const pngRates=[12,24,25,30,60];
export const plates=[
 {ratio:'16:9',width:512,height:288},
 {ratio:'9:16',width:288,height:512},
 {ratio:'1:1',width:384,height:384}
];
export function ratioOf(size){
 const [x,y]=size.split('x').map(Number);
 return x===y?'1:1':x>y?'16:9':'9:16'
}
export function batchSizes(size,gif=false){
 if(gif)return [size==='480x270'?size:'640x360','360x640','480x480'];
 const side=Math.min(...size.split('x').map(Number));
 return videoSizes.filter(s=>Math.min(...s.split('x').map(Number))===side)
}
export function frameCount(duration,fps,loop=false){
 return Math.max(1,Math.ceil(duration*fps*(loop?2:1)-1e-7))
}
export function frameName(index){return 'Sdvig_'+String(index+1).padStart(6,'0')+'.png'}
export function pickTimes(times,index,at=.5,samples=1){
 const start=times[index],duration=times[index+1]-start;
 if(!Number.isFinite(duration)||duration<=0)throw Error('Выбери сцену монтажа.');
 const t=v=>start+duration*Math.max(0,Math.min(.999999,v));
 return samples===1?[t(at)]:Array.from({length:samples},(_,i)=>t(i/(samples-1)))
}
