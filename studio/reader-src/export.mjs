import {videoSizes,frameCount} from '../lib/render-plan.mjs';
import {sample} from '../lib/motion.mjs';
import {take} from '../lib/design.mjs';
import {needsField} from './movie.mjs';
// Work a second at a time. Avoid holding a PCM copy of the complete film.
export const loopTime=(seconds,duration,loop)=>loop&&seconds>duration?Math.max(0,2*duration-seconds):seconds;
export function mixSecond(run,d,second,music,loop=false){
 const rate=48000;
 const length=Math.max(1,Math.min(rate,Math.round((run.duration*(loop?2:1)-second)*rate)));
 const out=new AudioBuffer({sampleRate:rate,length,numberOfChannels:2});
 const src=music&&[music.getChannelData(0),music.getChannelData(music.numberOfChannels-1)];
 const channels=[out.getChannelData(0),out.getChannelData(1)];
 let noise=second+312,filter=0;
 for(let offset=0;offset<length;offset+=240){
  const t=loopTime(second+offset/rate,run.duration,loop);
  const {scene:s,index,progress}=take(d.scenes,run.times,t);
  const gain=sample(s.tracks.sound,progress,false);
  const page=s.kind==='turn',swipe=needsField(s);
  for(let i=offset;i<Math.min(length,offset+240);i++){
   const now=loopTime(second+i/rate,run.duration,loop);
   const at=now-run.times[index]-(page?.5*s.seconds-.1:0);
   const env=d.fx&&at>=0?Math.exp(-at*(swipe?6:15))*Math.min(1,at*42):0;
   noise=(Math.imul(noise,1664525)+1013904223)>>>0;
   const white=noise/2147483648-1;filter+=.44*(white-filter);
   const paper=env*((white-filter)*(page?.16:.07)+(s.kind==='close'?.12*Math.sin(at*410):0));
   const n=src?Math.floor(now*music.sampleRate)%music.length:0;
   for(let c=0;c<2;c++)channels[c][i]=Math.min(1,Math.max(-1,gain*(paper+(src?src[c][n]*d.volume/100:0))))
  }
 }
 return out
}
export async function encodeFilm(codec,{size,sound,format='mp4',loop=false}, canvas,run,d,url,render,send,guard){
 const {Output,Mp4OutputFormat,WebMOutputFormat,BufferTarget,CanvasSource,AudioBufferSource,canEncodeVideo,canEncodeAudio}=codec;
 if(!videoSizes.includes(size))throw Error('Выбери формат видео.');
 const [width,height]=size.split('x').map(Number),fps=24,bitrate=width*height>3000000?30000000:8500000;
 const alpha=format==='webm',length=run.duration*(loop?2:1);
 const videoCodec=alpha?'vp9':'avc',audioCodec=alpha?'opus':'aac';
 if(!window.VideoEncoder||!await canEncodeVideo(videoCodec,{width,height,bitrate}))throw Error('Кодирование '+(alpha?'VP9':'H.264')+' в выбранном размере недоступно. Попробуй меньшее разрешение или открой в Chrome.');
 if(bitrate*length*(alpha?2:1)/8>600000000)throw Error('Для этого разрешения ролик слишком длинный. Сократи показ или выбери HD.');
 const withSound=sound&&(d.media.music||d.fx);
 if(withSound&&(!window.AudioEncoder||!await canEncodeAudio(audioCodec,{numberOfChannels:2,sampleRate:48000,bitrate:128000})))throw Error('В браузере нет кодировщика '+audioCodec.toUpperCase()+'. Экспортируй без звука или открой в другом браузере.');
 let music;
 if(withSound&&d.media.music){
  const response=await fetch(url(d.media.music));if(!response.ok)throw Error('Не удалось загрузить музыку.');
  music=await new OfflineAudioContext(2,1,48000).decodeAudioData(await response.arrayBuffer())
 }
 guard();
 const plate=document.createElement('canvas');plate.width=width;plate.height=height;
 const ctx=plate.getContext('2d',{alpha});
 const output=new Output({format:alpha?new WebMOutputFormat():new Mp4OutputFormat(),target:new BufferTarget()});
 const video=new CanvasSource(plate,{codec:videoCodec,bitrate,alpha:alpha?'keep':'discard',keyFrameInterval:2});
 const audio=withSound?new AudioBufferSource({codec:audioCodec,bitrate:128000}):null;
 output.addVideoTrack(video,{frameRate:fps});
 if(audio)output.addAudioTrack(audio);
 await output.start();
 try{
  const count=frameCount(length,fps);
  for(let n=0;n<count;n++){
   guard();
   if(audio&&n%fps===0)await audio.add(mixSecond(run,d,n/fps,music,loop));
   await render(loopTime(n/fps,run.duration,loop),width,height,(opacity)=>{
    ctx.globalAlpha=1;
    if(alpha)ctx.clearRect(0,0,width,height);
    else{ctx.fillStyle='#000';ctx.fillRect(0,0,width,height)}
    ctx.globalAlpha=opacity;ctx.drawImage(canvas,0,0,width,height)
   });
   await video.add(n/fps,1/fps);
   if(n%4===0){send({progress:Math.floor(n*100/count)});await new Promise(r=>setTimeout(r,0))}
  }
  guard();await output.finalize();
  return new Blob([output.target.buffer],{type:alpha?'video/webm':'video/mp4'})
 }catch(e){try{await output.cancel()}catch{}throw e}
 finally{plate.width=plate.height=1}
}
