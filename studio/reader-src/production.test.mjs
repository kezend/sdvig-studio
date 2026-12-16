import test from 'node:test';
import assert from 'node:assert/strict';
import {design,shot,usedMedia,cameraSlot,cameraSetup,lenses} from '../lib/design.mjs';
import {analyse,quantize,audioPosition,timecode} from '../lib/rhythm.mjs';
import {sample} from '../lib/motion.mjs';
import {flights,localFile,localLinks,playerOptions,playerLinks,playerRoute} from '../lib/embed.mjs';
import {planRows,parseHash} from './routes.mjs';
import {movie,stillAt} from './movie.mjs';
import {spreadSequence} from './direction.mjs';
import {loopTime,mixSecond} from './export.mjs';
import {previewFlight} from './catalog.mjs';
import {gifEncoder} from './gif.mjs';
import {angles,photoSizes,photographs} from './stills.mjs';

const sequence=spreadSequence(planRows(125));
const serial=o=>JSON.parse(JSON.stringify(o));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);

test('materials, studio backdrops and inserts round-trip through the edition schema',()=>{
 const id=i=>'a999903a-4062-47a2-8802-00000000000'+i;
 const d=design({stage:{ground:'mirror',sky:'photo',window:'blinds',copies:1000,stack:1e6,reflection:-7,float:29,mount:'plate'},
  media:{sticker:id(0),backdrop:id(1),edge:id(2),frontEnd:id(3),rearEnd:id(4),caseArt:id(5),jacket:'bad'},
  leaves:['poster','photo','card'].map((fold,i)=>({fold,page:i+1,width:76,height:94,wing:88,shape:'svg',stencil:id(i+6)})),
  build:{edge:'foil',board:41,corner:112,elastic:true,clip:true,seal:true,plastic:true,box:true,slide:83,ink:'bad'}},12);
 assert.deepEqual(design(serial(d),12),d);
 assert.deepEqual([d.stage.ground,d.stage.copies,d.stage.stack,d.stage.reflection,d.stage.window],['mirror',7,12,0,'blinds']);
 assert.equal(d.build.corner,100);assert.equal(d.build.board,41);assert.equal(d.build.slide,83);
 assert.deepEqual(d.leaves.map(s=>s.fold),['poster','photo','card']);
 assert.deepEqual(usedMedia(d).sort(),Array.from({length:9},(_,i)=>id(i)));
 assert.equal(d.media.jacket,'');
 assert.equal(design({stage:null,build:null}).stage.ground,'stock')
});
test('three camera setups survive switching, retiming and serialization with independent keys',()=>{
 const keys=[{at:0,p:[-1,3,7],t:[0,0,0],f:24},{at:1,p:[3,2,8],t:[2,3,4],f:50}];
 const a=shot({kind:'dna',seconds:6,keys,move:'arc',focal:24,zoom:90,hand:18,follow:true,focusA:5,focusB:33,dof:60},32);
 let s=a;
 const use=n=>s=shot(serial({...s,...cameraSlot(s,n)}),32);
 use(1);s=shot({...s,move:'orbit',focal:100,hand:31,focusA:7,seconds:4},32);
 const b=cameraSetup(s);
 use(2);s=shot({...s,keys:keys.slice(0,1),zoom:160,focal:85,focusB:17},32);
 const c=cameraSetup(s);
 for(const slot of [0,2,1,0,1,2,0]){
  use(slot);assert.deepEqual(cameraSetup(s),[cameraSetup(a),b,c][slot]);
  assert.equal(s.bank.length,2);assert.equal(s.seconds,4)
 }
 assert.deepEqual(lenses,[24,35,50,85,100]);assert.equal(s.focusB,32)
});
test('a frozen shot retains both sides of a morph and a camera glide after reordering',()=>{
 for(const [kind,join] of [['petals','morph'],['turn','glide'],['open','glide'],['tunnel','morph'],['fan','morph']]){
  const scenes=[shot({kind:'cube',seconds:4,page:36,rate:24,move:'arc',zoom:166}),
   shot({kind,join,seconds:8,page:12,rate:50,reverse:true,move:'slide',bpm:129,beat:54,grade:{paper:'linen',type:'wire',tint:'#aaccdd'}})];
  for(const at of [.125,.375,.5,.75]){
   const expected=movie(scenes,sequence).evaluate(4+at*8);
   const still=shot(serial(stillAt(scenes,1,at)));
   const run=movie([{...still,seconds:1.75},shot({kind:'cover'})],sequence);
   for(const time of [0,.412,1.749]){
    const f=run.evaluate(time);
    for(const key of ['pose','lensTime','frame','clock','rig','lightGain','grade','source','target','turn','binding','closed'])assert.deepEqual(f[key],expected[key],join+' / '+key);
    assert.equal(f.opacity,1)
   }
  }
 }
});
test('reverse begins at the last pose, rates scale movement and ping-pong seams close',()=>{
 for(const kind of ['dna','open','turn','rain','fabric','table']){
  const sample=s=>movie([shot({kind,page:14,seconds:4,join:'cut',...s})],sequence);
  const a=sample({rate:50,reverse:true});
  assert.equal(a.evaluate(0).phase,1);assert.equal(a.evaluate(4).phase,.5);
  const run=sample({loop:true,move:'orbit',rate:50,hand:27});
  const first=run.evaluate(0),last=run.evaluate(4);
  for(const k of ['lensTime','pose','clock','grade','frame','binding','turn','opacity'])assert.deepEqual(first[k],last[k],kind+' '+k);
  near(run.evaluate(.75).phase,run.evaluate(3.25).phase)
 }
});
test('the three design tracks and four exposure, sound and motion tracks have independent clocks',()=>{
 const name=['camera','book','light','sound','stock','binding','set'];
 const tracks=Object.fromEntries(name.map((k,i)=>[k,{points:[{at:.5,v:i/10}]}]));
 const s=shot({seconds:4,tracks,kind:'turn',page:12});
 const f=movie([s],sequence).evaluate(2);
 assert.deepEqual([f.lensTime,sample(s.tracks.book,.5),f.lightGain,f.volume,f.grade.material,f.grade.cover,f.grade.environment],[0,.1,.2,.3,.4,.5,.6])
});
test('waveform estimates a constant beat and quantization moves cuts to the closest beat',()=>{
 const rate=24000,data=new Float32Array(rate*12);
 for(let i=0;i<24;i++)data.fill(.8,i*rate/2,i*rate/2+rate/50);
 const {bpm,levels,seconds}=analyse(data,rate,60);
 assert.equal(seconds,12);assert.equal(bpm,120);assert.equal(Math.max(...levels),1);assert.equal(Math.min(...levels),0);
 const cuts=quantize([{seconds:1.75},{seconds:3.1},{seconds:1.65}],120);
 assert.deepEqual(cuts.map(c=>c.seconds),[2,3,1.5]);
 assert.ok(cuts.every(s=>s.bpm===120))
});

test('waveform, cuts and the displayed clock agree after fractional retiming',()=>{
 const clips=[{seconds:4.28},{seconds:1.75},{seconds:1.275}];
 assert.deepEqual(audioPosition(clips,-1),{index:0,at:0});
 assert.deepEqual(audioPosition(clips,4.28),{index:1,at:0});
 near(audioPosition(clips,4.28+.875).at,.5);
 assert.deepEqual(audioPosition(clips,100),{index:2,at:1});
 assert.equal(audioPosition([],1),null);
 assert.equal(timecode(.1+.2,true),'0,3 с');
 assert.equal(timecode(28.203),'00:28,2');
 assert.equal(timecode(59.999,true),'01:00');
 assert.equal(timecode(125.086),'02:05,09')
});
test('VP9 and MP4 loops reverse the audio with the image and trim the final partial second',()=>{
 const original=globalThis.AudioBuffer;
 globalThis.AudioBuffer=class {
  constructor({length,numberOfChannels,sampleRate}){
   this.length=length;this.sampleRate=sampleRate;this.numberOfChannels=numberOfChannels;
   this.data=Array.from({length:numberOfChannels},()=>new Float32Array(length))
  }
  getChannelData(i){return this.data[i]}
 };
 try{
  const d=design({volume:100,fx:false,scenes:[{seconds:1.25}]});
  const run=movie(d.scenes,sequence);
  const music=new AudioBuffer({length:96000,numberOfChannels:1,sampleRate:48000});
  for(let i=0;i<96000;i++)music.data[0][i]=i/96000;
  assert.equal(mixSecond(run,d,1,music).length,12000);
  const a=mixSecond(run,d,2,music,true);
  assert.equal(a.length,24000);assert.equal(a.data[0][0],.25);
  assert.ok(a.data[1].at(-1)<.00002);assert.deepEqual(a.data[0],a.data[1]);
  assert.equal(loopTime(2.5,1.25,true),0);assert.equal(loopTime(1.25,1.25,true),1.25)
 }finally{
  if(original===undefined)delete globalThis.AudioBuffer;else globalThis.AudioBuffer=original
 }
});
test('GIF uses indexed frames, centisecond delays and an infinite loop',async()=>{
 const gif=gifEncoder(64,48);
 for(let i=0;i<2;i++){
  const data=new Uint8ClampedArray(64*48*4);
  for(let j=0;j<data.length;j++)data[j]=Math.round(128+127*Math.sin(j/9+i));
  gif.add(data,i?9:8)
 }
 const out=gif.finish();assert.equal(out.type,'image/gif');
 const bytes=Buffer.from(await out.arrayBuffer());
 assert.equal(bytes.subarray(0,6).toString(),'GIF89a');assert.equal(bytes.readUInt16LE(6),64);
 assert.equal(bytes.readUInt16LE(8),48);assert.ok(bytes.includes('NETSCAPE2.0'));
 assert.equal(bytes.at(-1),59);
 assert.ok(bytes.includes(Buffer.from([33,249,4,4,8,0,0,0,44])));
 assert.ok(bytes.includes(Buffer.from([33,249,4,4,9,0,0,0,44])))
});
test('photography captures ten distinct cameras and honours alpha and cancellation',async()=>{
 const calls=[],progress=[],files=[];
 const space={canvas:{toBlob(fn,type){fn(new Blob(['pixels'],{type}))}},
  output(...args){calls.push(args)},render(view){calls.push(view)}};
 const start=()=>{},send=({progress:k})=>progress.push(k);
 await photographs({size:photoSizes.at(-1),format:'zip',alpha:true},space,0,start,send,start,o=>{
  files.push(...Object.keys(o));return new Uint8Array(8)
 });
 assert.deepEqual(calls.shift(),[4096,4096,true]);
 assert.equal(files.length,10);assert.equal(angles.length,10);
 assert.equal(new Set(calls.map(c=>[c.tilt,c.yaw,c.zoom].join(','))).size,10);
 assert.equal(progress.length,10);assert.equal(progress.at(-1),99);
 await assert.rejects(photographs({size:photoSizes[0],format:'zip'},space,0,start,send,()=>{throw Error('cancelled')}),/cancelled/);
 await assert.rejects(photographs({size:'70000x70000',format:'png'},space,0,start,send,start),/размер/);
 const photo=await photographs({size:'1920x1080',format:'png'},space,0,start,send,start);
 assert.equal(photo.type,'image/png')
});
test('embedded and hosted players select all 30 formations without leaking editor privileges',()=>{
 assert.equal(Object.keys(flights).length,30);
 for(const flight of Object.keys(flights)){
  const opts={flight,stage:'flight',page:83,aspect:'story',hideMenu:true,skin:'light',accent:'#55bcFF'};
  const a=playerLinks('/reader/index.html?id=public',opts),b=localLinks('Азбука & 123',opts);
  for(const {embed,url} of [a,b]){
   const src=embed.match(/src="([^"]+)"/)[1].replaceAll('&amp;','&');
   const {searchParams,hash}=new URL(src,'https://example.test/reader/');
   assert.equal(parseHash(hash,125).angle,flight);
   assert.equal(parseHash(hash,125).page,83);
   assert.deepEqual(playerOptions(searchParams),{skin:'light',accent:'#55bcFF',hideMenu:true});
   assert.ok(embed.includes('aspect-ratio:9/16')&&!embed.includes('preview='));
   assert.ok(!url.includes('menu=')&&!url.includes('skin='))
  }
 }
 assert.equal(localFile('abc:<>*/?'), 'abc______.html');
 assert.equal(playerOptions(new URLSearchParams('menu=0')),null);
 assert.deepEqual(playerOptions(new URLSearchParams('embed=1&skin=constructor&accent=url(x)')),{hideMenu:false,skin:'glass',accent:''});
 assert.equal(playerRoute({stage:'show',page:4}),'#flight/4?view=show');
 assert.equal(playerRoute({stage:'reading',page:4}),'#reading/spread/4');
 assert.equal(playerRoute({stage:'flight',flight:'__proto__',page:-1}),'#flight/1');
 const bad=localLinks('"><script>/*', {skin:'"><',aspect:'constructor',flight:'"><',page:-1});
 assert.ok(!bad.embed.includes('<script>')&&bad.embed.includes('aspect-ratio:420/297'))
});

test('all catalog cards can be projected at reduced motion and later animation times',()=>{
 for(const kind of Object.keys(flights))for(const time of [0,1.3,36.4,164.6]){
  const pose=previewFlight(kind,time,[],[]);
  for(let i=0;i<22;i++)pose(i,(...coords)=>{
   assert.ok(coords.every(Number.isFinite),kind);assert.ok(coords[4]>0,kind)
  })
 }
});
