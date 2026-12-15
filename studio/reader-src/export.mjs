import {sample} from '../lib/motion.mjs';
import {take} from '../lib/design.mjs';
// Work a second at a time. Avoid holding a PCM copy of the complete film.
export function mixSecond(run,d,second,music){
 const rate=48000;
 const out=new AudioBuffer({sampleRate:rate,length:rate,numberOfChannels:2});
 const src=music&&[music.getChannelData(0),music.getChannelData(music.numberOfChannels-1)];
 const channels=[out.getChannelData(0),out.getChannelData(1)];
 let noise=second+312,filter=0;
 for(let offset=0;offset<rate;offset+=240){
  const t=second+offset/rate;
  const {scene:s,index,progress}=take(d.scenes,run.times,t);
  const gain=sample(s.tracks.sound,progress,false);
  const page=s.kind==='turn',swipe=['wave','archive','layers','gravity','fan','gallery','explode','tunnel','custom'].includes(s.kind);
  for(let i=offset;i<offset+240;i++){
   const now=second+i/rate;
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
export async function encodeFilm(codec,{size,sound},canvas,run,d,url,render,send,guard){
 const {Output,Mp4OutputFormat,BufferTarget,CanvasSource,AudioBufferSource,canEncodeVideo,canEncodeAudio}=codec;
 if(!['1280x720','1920x1080','1080x1920','3840x2160','2160x3840'].includes(size))throw Error('Выбери формат видео.');
 const [width,height]=size.split('x').map(Number),fps=24,bitrate=width*height>3000000?30000000:8500000;
 if(!window.VideoEncoder||!await canEncodeVideo('avc',{width,height,bitrate}))throw Error('Кодирование H.264 в выбранном размере недоступно. Попробуй меньшее разрешение или открой в Chrome.');
 if(bitrate*run.duration/8>600000000)throw Error('Для этого разрешения ролик слишком длинный. Сократи показ или выбери HD.');
 const withSound=sound&&(d.media.music||d.fx);
 if(withSound&&(!window.AudioEncoder||!await canEncodeAudio('aac',{numberOfChannels:2,sampleRate:48000,bitrate:128000})))throw Error('В браузере нет кодировщика AAC. Экспортируй без звука или открой в другом браузере.');
 let music;
 if(withSound&&d.media.music){
  const response=await fetch(url(d.media.music));if(!response.ok)throw Error('Не удалось загрузить музыку.');
  music=await new OfflineAudioContext(2,1,48000).decodeAudioData(await response.arrayBuffer())
 }
 guard();
 const plate=document.createElement('canvas');plate.width=width;plate.height=height;
 const ctx=plate.getContext('2d',{alpha:false});
 const output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()});
 const video=new CanvasSource(plate,{codec:'avc',bitrate,keyFrameInterval:2});
 const audio=withSound?new AudioBufferSource({codec:'aac',bitrate:128000}):null;
 output.addVideoTrack(video,{frameRate:fps});
 if(audio)output.addAudioTrack(audio);
 await output.start();
 try{
  const count=run.duration*fps;
  for(let n=0;n<count;n++){
   guard();
   if(audio&&n%fps===0)await audio.add(mixSecond(run,d,n/fps,music));
   await render(n/fps,width,height,(opacity)=>{
    ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
    ctx.globalAlpha=opacity;ctx.drawImage(canvas,0,0,width,height)
   });
   await video.add(n/fps,1/fps);
   if(n%4===0){send({progress:Math.floor(n*100/count)});await new Promise(r=>setTimeout(r,0))}
  }
  guard();await output.finalize();
  return new Blob([output.target.buffer],{type:'video/mp4'})
 }catch(e){try{await output.cancel()}catch{}throw e}
 finally{plate.width=plate.height=1}
}
