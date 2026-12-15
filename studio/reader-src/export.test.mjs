import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeFilm,mixSecond} from './export.mjs';
import {design} from '../lib/design.mjs';

const settings=design({fx:true,scenes:[{kind:'turn',seconds:1},{kind:'layers',seconds:1}]});
const run={duration:2,times:[0,1,2]};
class PCM {
 constructor({numberOfChannels,length,sampleRate}){
  this.sampleRate=sampleRate;this.numberOfChannels=numberOfChannels;this.length=length;
  this.track=Array.from({length:numberOfChannels},()=>new Float32Array(length))
 }
 getChannelData(i){return this.track[i]}
}
test('Sound track supplies bounded stereo samples and can mute a whole scene',t=>{
 const old=globalThis.AudioBuffer;
 t.after(()=>{globalThis.AudioBuffer=old});
 globalThis.AudioBuffer=PCM;
 const song=new PCM({numberOfChannels:1,length:790,sampleRate:22050});
 song.track[0].fill(.8);
 const mix=mixSecond(run,settings,0,song);
 assert.equal(mix.sampleRate,48000);assert.equal(mix.length,48000);
 assert.equal(mix.numberOfChannels,2);
 assert.ok(mix.track[1].every(v=>Math.abs(v)<=1));assert.ok(mix.track[0].some(v=>v>0));
 const muted=design({...settings,scenes:settings.scenes.map(s=>({...s,tracks:{sound:{points:[{at:0,v:0},{at:1,v:0}]}}}))});
 assert.ok(mixSecond(run,muted,1,song).track[0].every(v=>v===0))
});
test('Export schedules 24 frames per second for portrait and landscape, draws each before encoding and handles cancellation',async t=>{
 // No browser encoder in Node. Check the renderer/encoder contract, not the codec.
 const keys=['window','AudioBuffer','document'],saved=keys.map(k=>globalThis[k]);
 t.after(()=>keys.forEach((k,i)=>globalThis[k]=saved[i]));
 globalThis.AudioBuffer=PCM;
 globalThis.window={VideoEncoder:true,AudioEncoder:true};
 const frames=[],audio=[];
 let drawn=0,stopped=false;
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},drawImage(){drawn++}})})};
 const codec={
  Output:class{
   constructor(opts){this.target=opts.target}
   addVideoTrack(_,opts){assert.equal(opts.frameRate,24)}
   addAudioTrack(){}
   start(){}
   cancel(){stopped=true}
   finalize(){this.target.buffer=new ArrayBuffer(16)}
  },
  Mp4OutputFormat:class{},BufferTarget:class{},
  CanvasSource:class{add(time,duration){assert.equal(drawn,frames.length+1);assert.equal(duration,1/24);frames.push(time)}},
  AudioBufferSource:class{add(buffer){audio.push(buffer.length)}},
  canEncodeAudio:()=>true,canEncodeVideo:()=>true
 };
 for(const size of ['3840x2160','2160x3840','1920x1080','1080x1920','1280x720']){
  frames.length=audio.length=drawn=0;
  const render=(at,w,h,copy)=>{assert.equal(w+'x'+h,size);assert.equal(at,drawn/24);copy(1)};
  const start=guard=>encodeFilm(codec,{size,sound:true},{},run,settings,null,render,()=>{},guard);
  const out=await start(()=>{});
  assert.equal(out.type,'video/mp4');
  assert.equal(frames.length,48);assert.equal(frames.at(-1),47/24);
  assert.deepEqual(audio,[48000,48000]);
  frames.length=audio.length=drawn=0;stopped=false;
  await assert.rejects(start(()=>{if(drawn>1)throw Error('Cancelled')}),/Cancelled/);
  assert.equal(stopped,true)
 }
});
