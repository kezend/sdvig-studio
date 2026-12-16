import {playerOptions} from '../lib/embed.mjs';
import {guides} from './guides.js';
import {frost,impression} from './vellum.mjs';
import {frameScale,iso,printSize,trimLabel} from '../lib/format.mjs';
import {publication,paperSize,leafSettings,opening as initialView,readingTime,papers} from './publication.mjs';
import {usesThread} from '../lib/materials.mjs';
import {sourceLayer,folioAt,leftSlot,adjacent} from './pdf-layout.mjs';
import {parseHash,hashFor,spreadAt,planRows,names} from './routes.mjs';
import {paperMotion,paperGesture,pullProgress,commitPull,wheelTurns,dogear} from './gestures.mjs';
import {flatplan} from './plan.js';
import * as T from 'three';
import {studio,looks,sets} from './studio.js';
import {backOf,isDesk,isBrowse,leafNumber,specialView,lightTable,pinchPose,score,cues,bindingCamera,spreadSequence} from './direction.mjs';
import {foley} from './foley.mjs';
import {formations,timeline,ease,shortArc} from './performance.mjs';
import {inspectProofs} from './ink.mjs';
import {proofSet} from './proofs.js';
import {limitDetail} from './browse.mjs';
import {defaults} from './stock.mjs';
import {dieCut,leafOptions} from './ornaments.js';
import {keyframe} from '../lib/camera.mjs';
import {duration} from '../lib/design.mjs';
import {timecode} from '../lib/rhythm.mjs';
import {layouts} from '../lib/motion.mjs';
import {encodeFilm} from './export.mjs';
import {encodeSequence} from './sequence.mjs';
import {inspectEdit} from './preflight.js';
import {animatedModel} from './animated-model.js';
import {encodeGif} from './gif.mjs';
import {photographs} from './stills.mjs';
import {exportModel,offerTableAR,dismissTableAR} from './model.js';
import {needsField,movie} from './movie.mjs';
let pageRatio=iso,leafMap=new Map(),endpaper=0;
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q)),on=(id,fn)=>$(id).onclick=fn;
const paths={
sun:'M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
crease:'M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2',
sound:'M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14',
mute:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5',
scatter:'M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z',
archive:'M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z',
tunnel:'M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4',
wave:'M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0',
fan:'M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11',
overhead:'M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3',
link:'M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8',
page:'M5 3h10l4 4v14H5ZM14 3v5h5',
list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
spine:'M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3',
box:'M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5',
read:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
orbit:'M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2',
camera:'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
upload:'M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5',
hand:'M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z',
help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01',
full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
left:'M21 12H3m8-8-8 8 8 8',right:'M3 12h18m-8-8 8 8-8 8',play:'M6 4v16l14-8Z',pause:'M8 5v14m8-14v14',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M5 5l14 14M19 5 5 19',
sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
eye:'M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
all('[data-i]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icon(b.dataset.i));if(b.title)b.setAttribute('aria-label',b.title)});
const injectScript=src=>new Promise((resolve,reject)=>{
 const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script)
});
async function geometry(){
 const r=await fetch('viewer/book.bin');
 if(!r.ok)throw new Error('Не загрузилась геометрия книги');
 const blob=await r.blob();
 // A host can negotiate gzip on top of the original compressed payload
 // or serve it already decoded.
 if(new Uint8Array(await blob.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await blob.text());
 if('DecompressionStream' in window){
  try{return await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).json()}catch{console.info('gzip fallback')}
 }
 await injectScript('viewer/zip.js');
 return JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await blob.arrayBuffer()))))
}
let edition,firstPage=1,track=()=>{};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const mobile=()=>innerWidth<680&&innerHeight>innerWidth;
let space=null,mode='studio',look=1,source=null,split=false,total=1,page=1,one=mobile(),zoom=1,panX=0,panY=0,yaw=.31,tilt=.54,dirty=true,paused=false,autoplay=false,elapsed=0,playing=null,activeCorner='RB',flight=true;
let request=0,busy=false,flash,helpTimer;
const dogears=new Map(),store=new Map(),foldOf=p=>dogears.get(p)||{amount:0,upper:false};
const physical=()=>mode==='studio'||mode==='orbit'||mode==='spine',single=()=>mode==='read'&&one;
const first=p=>leftSlot(split,p),folio=slot=>folioAt(split,slot),valid=p=>p>=1&&p<=total;
const ids=p=>!valid(p)?[]:single()?[p]:[folio(first(p)),folio(first(p)+1)];
const views={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}};
let topDown=false,rotateMode=false;
let angleKey='spread',spinStart=null;
const caseInAir=()=>mode==='orbit'&&(angleKey==='case'||angleKey==='seam');
function spin(on){
 flight=!!on;
 spinStart=on?{yaw,tilt,ms:0}:null;
 $('circle').classList.toggle('on',flight);
 $('circle').setAttribute('aria-pressed',String(flight));
 $('circle').title=flight?'Остановить облёт':'Включить облёт';
}
function flightPose(key,animate=false){
 const previous=caseInAir();
 const start=dolly?.binding||{shut:+previous,seam:previous?view.seam:0,panX,panY,yaw,tilt,zoom};
 angleKey=key;spin(false);dolly=null;rotateMode=false;cameraButtons();
 const target={
  spread:{yaw:-.32,tilt:.62,zoom:1.08},
  reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},
  case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},
  seam:{...views.seam,zoom:1.76}
 }[key];
 const end={...target,panX:0,panY:0};
 select('[data-flight]','flight',key);
 if(animate&&!reduced&&start.shut!==+caseInAir()){
  const to={...end,shut:+caseInAir(),seam:target.seam||0};
  dolly={ms:0,duration:1080+580*(start.seam+to.seam),from:start,to,binding:start}
 }else if(animate&&!reduced){
  // Both axes are free in flight. A long orbit must not rewind its
  // completed revolutions when a preset view is selected.
  dolly={ms:0,duration:660,from:{...view,panX,panY,
   yaw:end.yaw-shortArc(end.yaw-yaw),tilt:end.tilt-shortArc(end.tilt-tilt),zoom},to:end};
 }else{
  if(caseInAir())view={...target};
  ({yaw,tilt,panX,panY,zoom}=end);
  $('zoom').textContent=Math.round(100*zoom)+'%'
 }
 dirty=true
}
// The performance is layered on flight. The original framing, page, light,
// dog-ears and high-resolution textures stay in the reader during the show.
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=timeline(reduced),desk=lightTable(reduced),audio=foley();
let film=null,grip=null,relax=null,riffle=0,returning=null;
const wind=[0,0,0];
const neutralFrame={rx:0,ry:0,panX:0,panY:0,zoom:1};
const framing={...neutralFrame};
let deskView=null,reframe=null,opening=0;
function frameMove(to){
 reframe={from:{...framing},to,ms:0};
 frameAdvance(reduced?380:0)
}
function frameAdvance(dt){
 if(!reframe)return;
 const {from,to}=reframe;
 const k=ease((reframe.ms+=dt)/380);
 for(const name in framing)framing[name]=lerp(from[name],to[name],k);
 if(k===1)reframe=null;
 $('zoom').textContent=Math.round(100*framing.zoom)+'%';dirty=true
}
let frame=show.tick(0),reel=null,requestedForm=null;
let returnShot=null,pointed=0,probe=null;
function clearProbe(){
 if(pointed)dirty=true;
 probe=null;pointed=0
}
const inField=()=>!!requestedForm||show.active;
const inShow=()=>inField()||show.finale;
function frameReset(){
 reframe=null;Object.assign(framing,neutralFrame);
 $('zoom').textContent='100%';dirty=true
}
function containDetail(){
 if(!desk.active||!desk.close||reframe)return;
 const side=desk.sequence.pages[desk.close].side;
 limitDetail(framing,innerWidth,innerHeight,side,side?desk.crease:0,desk.browsing,document.body.classList.contains('clean'))
}
function frameZoom(q,x=innerWidth/2,y=innerHeight/2){
 reframe=null;
 const value=clamp(q,.42,7),r=value/framing.zoom;
 framing.panX=framing.panX*r+(x-innerWidth/2)*(1-r);
 framing.panY=framing.panY*r+(y-innerHeight/2)*(1-r);
 framing.zoom=value;$('zoom').textContent=Math.round(100*value)+'%';dirty=true
}
function showUI(){
 const active=inField(),ending=show.goal==='closed';
 document.body.classList.toggle('performing',active);
 document.body.classList.toggle('ending',ending);
 $('formations').hidden=!active;
 $('showplay').hidden=!active||desk.active||!!returning;
 deskUI();
 $('motion').disabled=!!requestedForm||show.goal!=='out';
 if(requestedForm)$('motion').textContent=(reel?.count||0)+' / '+(reel?.length||planRows(total,false,split).length);
 else $('motion').innerHTML=icon(show.moving?'pause':'play')+(show.moving?'Пауза':'Продолжить');
 const selected=requestedForm|| (desk.active?desk.layout:show.target);
 const view=selected==='glass'?'table':selected;
 $('spatial').value=compactForms.matches||Object.hasOwn(layouts,view)?view:'';
 select('[data-form]','form',view);
 if(!active)$('zoom').textContent=Math.round(100*zoom)+'%';
 $('stage').style.opacity=frame.dark?String(1-frame.dark):'';
 dirty=true
}
function resetShow(drop=false){
 returnShot=null;clearProbe();
 if(film)endScreen();
 deskView=reframe=null;cancelOpen();
 desk.reset();grip=null;riffle=0;relax=null;returning=null;
 lightMenu(false);
 requestedForm=null;show.reset();frame=show.tick(0);
 if(drop){reel=null;space?.unmount()}
 showUI()
}
function mountProofs(){
 if(reel)return reel.ready;
 const job=reel={count:0,length:planRows(total,false,split).length};
 job.ready=proofSet({total,source,split,fit,ratio:pageRatio,settings:edition.settings,current:()=>reel===job,progress:(n,length)=>{
  job.count=n;if(requestedForm)$('motion').textContent=n+' / '+length;
  if(film?.loading)$('time40').textContent=n+' / '+length
 }}).then(result=>{
  if(!result||reel!==job)return false;
  job.sequence=spreadSequence(result.rows);
  if(edition.preview)job.proofs=result.images;
  space.mount(result.rows,result.images,Array.from({length:total+1},(_,n)=>backOf(n,total,split)),n=>leafMap.get(n));
  return true
 }).catch(e=>{
  if(reel===job){reel=null;console.warn('Разлёт',e)}
  return false
 });
 return job.ready
}
function prepareStage(unbind=false){
 if(!space||!physical()||busy||playing||plan.active())return false;
 if(paused)hands.resume();
 auto(false);cancelDrag();closePanel('tweak');closePanel('help');
 if(mode!=='orbit')setMode('orbit');
 settleCamera();spin(false);
 if(caseInAir())flightPose('spread',unbind);
 helptext('');rotateMode=false;cameraButtons();return true
}
async function scatterInto(key=show.target,resume=null){
 if(film)return;
 if((desk.active&&key===desk.layout)||(!desk.active&&!requestedForm&&show.goal==='out'&&key===show.target))return;
 cancelOpen();
 if(!prepareStage(true))return;
 returnShot=null;clearProbe();
 const entry=currentPage();
 desk.leave();grip=null;returning=deskView=null;
 requestedForm=key;
 if(show.active)frameMove(resume?.view||neutralFrame);else frameReset();
 showUI();
 const mounted=await mountProofs();
 if(requestedForm!==key||mode!=='orbit')return;
 requestedForm=null;
 if(mounted){
  desk.sequence=reel.sequence;
  if(isDesk(key)){
   desk.enter(key,entry,total);selectPrint(desk.selected);
   helptext(isBrowse(key)?'Тяни вбок — выбрать разворот · вверх — увеличить · F — сгиб':
    'Тяни за любую половину · клик приближает разворот · F — сгиб');
   show.show('archive')
  }else{
   show.show(key,resume);
   const action=key==='wave'?'Тяни вдоль волны':key==='tunnel'?'Тяни вверх или вниз':'Тяни за фон для вращения';
   helptext(action+' · клик — увеличить разворот')
  }
  if(dolly?.binding)dolly.release=true;else audio.play('sweep',-.18);
 }
 else notify('Не удалось загрузить страницы. Повтори разлёт.');
 frame=show.tick(0);showUI();recordRoute(true)
}
function gather(close=false,gesture=false){
 if(film)return;
 if(!inShow()&&!close)return;
 cancelOpen();
 if(!prepareStage())return;
 clearProbe();returnShot=null;
 if(desk.active){
  if(desk.selected===leader(page)){
   returning={...desk,marks:new Map([...desk.marks].map(([n,a])=>[n,{...a}]))}
  }
  desk.leave();grip=null;deskView=null;
 }
 if(framing.zoom!==1||framing.panX||framing.panY||reframe)frameMove({...neutralFrame,rx:framing.rx,ry:framing.ry});
 requestedForm=null;show.gather(close,gesture);
 if(!show.active){returning=null;desk.reset()}
 audio.play(show.active?'sweep':'seam',.24);
 frame=show.tick(0);showUI();recordRoute(true)
}
function collect(close=false,gesture=false){
 if(desk.active||desk.selected&&show.goal==='out'&&!requestedForm)openPrint(close,gesture);
 else gather(close,gesture)
}
function finale(){collect(show.goal!=='closed')}
function toggleScatter(){if(requestedForm||show.goal==='out')collect();else scatterInto()}
function adjacentForm(direction){
 const i=formations.indexOf(requestedForm||show.target);
 scatterInto(formations[(i+direction+formations.length)%formations.length])
}
function advanceShow(dt){
 frameAdvance(dt);
 containDetail();
 if(dolly?.binding)return;
 if(probe&&show.goal==='out'&&!desk.active&&!drag&&frame.expanded===1){
  probe.ms+=dt;
  if(probe.ms>=42){
   probe.ms=0;
   const n=leader(space.leafAt(probe.x,probe.y)?.page||0);
   if(pointed!==n){pointed=n;dirty=true}
   surface.style.cursor=n?'pointer':'grab'
  }
 }
 if(desk.step(dt))dirty=true;
 if(drag?.seeking)return;
 if(desk.active&&frame.expanded===1&&frame.weights[0]===1)return;
 if(!show.running)return;
 const active=show.active,wasClosing=show.finale;
 const shut=frame.shut;
 frame=show.tick(dt);
 if(!show.active&&active){returning=null;desk.reset()}
 if(shut<.96&&frame.shut>=.96)audio.play('shut');
 $('stage').style.opacity=frame.dark?String(1-frame.dark):'';
 if(active!==show.active||wasClosing!==show.finale)showUI();
 dirty=true
}
function handTurn(dir){
 if(!canGesture())return;
 if(show.goal==='closed'){gather();return}
 turn(dir)
}
function canGesture(){
 return !film&&!routing&&$('thumbs').hidden&&!$('linkSheet').open&&!document.hidden
}
on('scatter',()=>scatterInto());on('gather',()=>collect());
on('backForm',()=>adjacentForm(-1));on('nextForm',()=>adjacentForm(1));
on('curtain',finale);
on('motion',()=>{if(paused)hands.resume();show.pause();showUI()});
let cursor;
addEventListener('pointermove',e=>{cursor={x:(e.clientX/innerWidth-.5)*15.96,y:(.5-e.clientY/innerHeight)*15.96}});
document.addEventListener('pointerleave',()=>cursor=null);
const compactForms=matchMedia('(max-width: 620px)');
function populateForms(){
 const menu=$('spatial');
 menu.length=1;
 $('formations').classList.toggle('compact',compactForms.matches);
 if(compactForms.matches){
  for(const button of all('[data-form]'))menu.add(new Option(button.textContent.trim(),button.dataset.form))
 }
 for(const [key,name] of Object.entries(layouts))menu.add(new Option(name,key))
}
populateForms();
compactForms.addEventListener('change',()=>{populateForms();showUI()});
$('spatial').onchange=e=>scatterInto(e.target.value);
all('[data-form]').forEach(b=>b.onclick=()=>scatterInto(b.dataset.form));

// Keep links in printed page numbers and use spread ordinals for gestures.
const leader=p=>desk.sequence?.pages[p]?.first??p;
const currentPage=()=>desk.selected&&(desk.active||show.goal==='out'&&!film)?desk.selected:page;
const deskReady=()=>desk.active&&frame.expanded===1&&frame.weights[0]===1&&desk.level>.96;
function cancelOpen(){
 if(opening&&opening===request){request++;busy=false}
 opening=0
}
function deskUI(){
 const active=desk.active,p=desk.selected;
 document.body.classList.toggle('atDesk',active);
 document.body.classList.toggle('browsing',desk.browsing);
 document.body.classList.toggle('glassDesk',active&&desk.lit);
 $('shapeTune').hidden=$('browseScrub').hidden=!desk.browsing;
 $('deskbar').hidden=!active;
 if(!active)return;
 const {number,label,side}=desk.sequence.pages[p];
 if(desk.browsing){
  const ring=desk.layout==='ring';
  $('shapeTune').querySelector('span').textContent=ring?'Наклон':'Размах';
  range('shapeAmount',Math.round((ring?desk.incline:desk.aperture)*100));
  $('browseScrub').max=desk.count;range('browseScrub',number);
  $('browseScrub').disabled=desk.count===1;
  $('browseScrub').setAttribute('aria-valuetext',label+' · '+number+' из '+desk.count)
 }
 $('tidy').title=desk.browsing?'Сбросить ракурс и сгиб':'Вернуть развороты на места';
 $('lightBox').classList.toggle('on',desk.lit);
 $('lightBox').setAttribute('aria-pressed',String(desk.lit));
 $('examine').textContent=(desk.close?'− ':'+ ')+label;
 $('examine').title=(desk.close?'Отдалить ':'Приблизить ')+(side?'разворот ':'лист ')+label;
 $('leafPrev').disabled=desk.count<2||number<=1&&desk.layout!=='ring';
 $('leafNext').disabled=desk.count<2||number>=desk.count&&desk.layout!=='ring';
 const fold=$('turnLeaf'),pressed=!!side&&desk.folded;
 fold.disabled=!side;
 fold.title=!side?'Одиночный лист без сгиба':pressed?'Расправить разворот · F':'Согнуть разворот · F';
 fold.classList.toggle('on',pressed);
 fold.setAttribute('aria-pressed',String(pressed));
 $('toSpread').title='Открыть в книге · '+label;
 for(const key of ['turnLeaf','leafPrev','leafNext','examine','toSpread','tidy'])$(key).setAttribute('aria-label',$(key).title);
 dirty=true
}
let qualityTimer;
function selectPrint(n){
 if(!valid(n)||!desk.active)return;
 n=leader(n);
 if(n!==desk.selected)cancelOpen();
 desk.select(n);deskUI();recordRoute(true);
 clearTimeout(qualityTimer);
 if(desk.browsing)qualityTimer=setTimeout(()=>{if(desk.active&&desk.selected===n&&!busy)loadProof(n)},85);
 else loadProof(n)
}
function loadProof(n){
 const media=p=>desk.sequence.rows[desk.sequence.pages[p].number-1];
 const keep=new Set([1,...media(n),...ids(page),...ids(next(1)),...ids(next(-1))]);
 for(const [p,a] of desk.marks)if(a.focus>.012)for(const id of media(p))keep.add(id);
 for(const p of store.keys())if(!keep.has(p))release(p);
 Promise.all(media(n).map(p=>loadPage(p))).then(()=>{dirty=true}).catch(()=>{
  if(desk.active&&desk.selected===n)notify('Пока доступна только миниатюра')
 })
}
function inspectPrint(p=desk.selected){
 if(!desk.active)return;
 helptext('');
 p=leader(p);
 cancelOpen();
 const back=desk.close===p;
 if(back&&returnShot){
  const saved=returnShot;
  scatterInto(saved.key,saved);
  return
 }
 if(!back&&p!==desk.selected)selectPrint(p);
 if(!desk.close)deskView={...framing};
 desk.close=back?0:p;desk.held=desk.hover=0;
 frameMove(back&&deskView?deskView:neutralFrame);
 if(back)deskView=null;
 deskUI();audio.play(back?'land':'lift')
}
function flipPrint(){
 if(!desk.active||!desk.sequence.pages[desk.selected].side)return;
 cancelOpen();
 desk.flip();deskUI();recordRoute(true);audio.play('fold',.22)
}
async function openPrint(close=false,gesture=false){
 if(!desk.selected||busy||show.goal!=='out')return;
 if(currentPage()<firstPage)return navigate({mode:'spine',page:firstPage,focus:'case',look});
 const n=currentPage(),token=opening=++request;
 busy=true;cacheTask++;
 try{
  const need=new Set(ids(n).filter(valid));
  const left=first(n);
  for(const slot of [left,left+1]){
   if(foldOf(folio(slot)).amount)for(const d of [1,2])need.add(folio(slot+(slot===left?-d:d)))
  }
  await Promise.all([...need].map(loadPage));
  if(token!==request||currentPage()!==n||show.goal!=='out')return;
  // An old close-up or a rear view belongs to the previous selection.
  // Reset behind the full table, before the new print comes into view.
  if(n!==page||Math.cos(tilt)<0)flightPose('spread');
  page=n;opening=0;busy=false;present();gather(close,gesture)
 }catch{
  if(token===request)notify('Не удалось загрузить разворот. Попробуй ещё раз.')
 }finally{if(opening===token)opening=0;if(token===request)busy=false}
}
function startLeaf(x,y){
 if(!deskReady()||desk.close||busy||reframe)return null;
 const h=space.leafAt(x,y);
 if(!h)return null;
 if(desk.browsing)return beginBrowse(x,y,h.page);
 selectPrint(h.page);
 const p=leader(h.page),a=desk.leaf(p);
 desk.held=p;audio.play('lift',x/innerWidth*2-1);
 return {x,y,p,ox:a.x,oy:a.y,scale:h.scale*innerHeight*framing.zoom/15.96,
  cx:h.x,cy:h.y}
}
function moveLeaf(held,x,y){
 if(held.browse){moveBrowse(held,x,y);return}
 const a=desk.leaf(held.p);
 // Leave a handle on screen even when the pointer leaves the window.
 const dx=clamp(x-held.x,12-held.cx,innerWidth-12-held.cx);
 const dy=clamp(y-held.y,12-held.cy,innerHeight-12-held.cy);
 a.dx=held.ox+dx/held.scale;a.dy=held.oy-dy/held.scale;
 dirty=true
}
function finishLeaf(){
 if(desk.held)audio.play('land',0,.52);
 grip=null;desk.preview=null;desk.held=desk.scrubbing=0;dirty=true
}
function beginBrowse(x,y,p=0){
 desk.hover=0;
 p=leader(p);
 return {browse:true,x,y,p:p||desk.selected,hit:p,origin:desk.index,
  pitch:clamp(innerWidth*.064,31,96),axis:'',time:performance.now(),last:x,speed:0}
}
function moveBrowse(a,x,y){
 const dx=x-a.x,dy=y-a.y;
 if(!a.axis&&Math.hypot(dx,dy)>6)a.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
 if(a.axis==='x'){
  const raw=a.origin-dx/a.pitch;
  const count=desk.count;
  desk.scrubbing=desk.layout==='ring'?((raw-1)%count+count)%count+1:clamp(raw,1,count);
  browseTo(raw);
  const t=performance.now();
  a.speed=(a.last-x)/Math.max(12,t-a.time);a.time=t;a.last=x;
  surface.style.cursor='grabbing';dirty=true
 }else if(a.axis==='y'){
  if(!desk.close&&a.hit&&desk.selected!==a.hit)selectPrint(a.hit);
  const span=clamp(innerHeight*.155,72,148);
  desk.preview=clamp((desk.close?1:0)-dy/span,0,1);
  desk.held=dy<-8&&!desk.close?desk.selected:0;dirty=true
 }
}
function endBrowse(d,e,abort){
 const a=d.leaf;
 desk.preview=null;
 desk.scrubbing=desk.hover=desk.held=0;
 if(abort){browseTo(a.origin);return}
 if(!d.moved){
  if(desk.close)inspectPrint();
  else if(a.hit===desk.selected)inspectPrint();
  else if(a.hit)selectPrint(a.hit)
 }else if(a.axis==='x'){
  const speed=performance.now()-a.time<85?a.speed:0;
  const extra=Math.abs(speed)>.48?clamp(speed*76/a.pitch,-3,3):0;
  browseTo(a.origin-(e.clientX-a.x)/a.pitch+extra)
 }else if(a.axis==='y'){
  const dy=e.clientY-a.y;
  if(desk.close?dy>32:dy< -32)inspectPrint()
 }
 dirty=true
}
async function examineFlyingLeaf(p){
 if(!valid(p)||desk.active||show.goal!=='out'||film)return;
 const saved={key:show.target,clock:frame.clock,age:frame.age,travel:frame.travel,moving:show.moving,view:{...framing}};
 desk.select(p);
 await scatterInto('fan');
 if(desk.active&&desk.layout==='fan'&&desk.selected===leader(p)&&!desk.close){
  returnShot=saved;inspectPrint(p);
 }
}
function browseTo(value){
 if(!desk.active)return;
 const number=leafNumber(value,desk.count,desk.layout==='ring');
 if(number!==desk.index)selectPrint(desk.sequence.rows[number-1][0])
}
on('leafNext',()=>browseTo(desk.index+1));on('leafPrev',()=>browseTo(desk.index-1));
$('browseScrub').oninput=()=>browseTo(val('browseScrub'));
$('shapeAmount').oninput=()=>{
 const v=amount('shapeAmount');
 if(desk.layout==='ring')desk.incline=v;else desk.aperture=v;
 range('shapeAmount');dirty=true
};
on('lightBox',()=>{desk.lit=!desk.lit;deskUI();recordRoute(true)});
on('examine',()=>inspectPrint());on('turnLeaf',flipPrint);on('toSpread',()=>openPrint());
on('tidy',()=>{
 cancelOpen();deskView=null;frameMove(neutralFrame);
 if(desk.browsing){
  desk.close=desk.hover=desk.held=0;
  desk.folded=false;
  if(desk.layout==='ring')desk.incline=.6;else desk.aperture=.68
 }else desk.clear();
 deskUI();recordRoute(true)
});
on('fpTable',()=>navigate({mode:'orbit',page:plan.page,angle:'table',look}));
function lightMenu(visible){
 $('lightMenu').hidden=!visible;
 $('rigs').setAttribute('aria-expanded',String(visible))
}
on('rigs',()=>lightMenu($('lightMenu').hidden));
all('[data-set]').forEach(b=>b.onclick=()=>{
 shade(+b.dataset.set,false);lightMenu(false);recordRoute()
});
window.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#lights'))lightMenu(false)});
function updateAudio(){
 for(const button of all('.sound')){
  button.innerHTML=icon(audio.active?'sound':'mute');
  button.setAttribute('aria-pressed',String(audio.active));
  button.title=(audio.active?'Выключить':'Включить')+(button.closest('#direct')?' звук показа':' звук бумаги');
  button.setAttribute('aria-label',button.title);
  button.onclick=async()=>{try{await audio.toggle();updateAudio();soundtrack(true)}catch{notify('Браузер не разрешил воспроизвести звук.')}}
 }
}
updateAudio();

let recording;
async function exportFilm(options={}){
 if(!edition.preview)return;
 const send=data=>parent.postMessage({type:'sdvig-export',job:options.job,...data},location.origin);
 if(recording){send({error:'Рендер уже выполняется.'});return}
 dismissTableAR();
 const token=recording={cancel:false},d=edition.settings.design;
 const {format='mp4'}=options,inspect=format==='inspect',encoded=['mp4','webm','gif','sequence'].includes(format);
 const video=encoded||format==='animated'||inspect&&!!d.scenes.length;
 let run,output=false,restore=0,wasPlaying=false,oldEndpaper=endpaper,oldPage=page;
 const initial=new Set(store.keys());
 const inert=document.body.inert;
 document.body.inert=true;
 document.body.classList.add('rendering');
 function guard(){
  if(token.cancel||run&&film!==run)throw Error('Экспорт остановлен.');
  if(!space)throw Error('3D-сцена недоступна.')
 }
 async function wait(){
  const start=performance.now();
  while(routing||busy||run?.loading||requestedForm){
   if(token.cancel)throw Error('Экспорт остановлен.');
   if(performance.now()-start>60000)throw Error('Не удалось загрузить сцену за минуту.');
   await new Promise(r=>setTimeout(r,30))
  }
 }
 try{
  send({progress:0,step:'Подготовка'});
  await wait();
  if(!video&&(!physical()||!space||plan.active()||playing))await navigate({mode:'studio',page,look},true);
  await engine();guard();
  run=film;
  if(run){wasPlaying=!run.paused;run.paused=true;soundtrack(false)}
  await wait();guard();
  oldPage=page;oldEndpaper=endpaper;
  if(!video){
   await space.ready(run?.shot?.s.light??look);guard();
   if(['glb','usdz','ar'].includes(format)){
    transform();
    const model=space.model(edition.trim?.h||297);
    if(format==='ar'){offerTableAR(model,notify);send({done:true});return}
    const blob=await exportModel(model,format);
    guard();send({blob,format});return
   }
   if(inspect){
    const live=async(t,w,h,copy)=>{
     guard();output=true;space.output(w,h);transform();copy(run?.shot?.opacity??1)
    };
    const report=await inspectEdit(options,space,null,live,send,guard);
    guard();send({report,done:true});return
   }
   if(!['png','zip'].includes(format))throw Error('Выбери формат файла.');
   if(format==='zip'){
    if(!window.fflate)await injectScript('viewer/zip.js');
    const spread=page===1&&total>1?2:page;
    await Promise.all(shotPages({source:spread,target:spread}).map(loadPage));
    guard();restore=page;page=spread;sync(null)
   }
   output=true;
   const blob=await photographs(options,space,amount('open'),transform,send,guard,window.fflate?.zipSync);
   guard();send({blob,format});return
  }
  if(!d.scenes.length)throw Error('Добавь хотя бы одну сцену.');
  if(['mp4','webm'].includes(format)&&!window.SdvigCodec)await injectScript('viewer/encoder.js');
  if(format==='sequence'&&!window.fflate)await injectScript('viewer/zip.js');
  if(d.scenes.some(needsField)&&!await mountProofs())throw Error('Не удалось подготовить листы для разлёта.');
  guard();
  // Use an independent timeline. Exporting a batch must not close the
  // current flight, switch the selected page or seek the user's film.
  ++cacheTask;
  const timeline=movie(d.scenes,spreadSequence(planRows(total,false,split)));
  let index=-1,width=0,height=0,preflight=0;
  const progress=data=>send({...data,progress:preflight+Math.floor(data.progress*(100-preflight)/100)});
  const alpha=format==='webm'||format==='sequence'&&options.alpha;
  async function render(t,w,h,copy,sampleOnly=false){
   guard();
   const shot=timeline.evaluate(t);
   if(index!==shot.index){
    const required=shotPages(shot);
    for(const p of store.keys())if(!initial.has(p)&&!required.includes(p))release(p);
    space.light(shot.s.light,1.05);
    await Promise.all([space.ready(shot.s.light),...required.map(loadPage)]);
    guard();index=shot.index
   }
   if(width!==w||height!==h){space.output(w,h,alpha);output=true;width=w;height=h}
   try{
    if(!sampleOnly)space.step(1000/(format==='gif'?12:options.fps||24));
    arrangeTurn(shot);paintShot(shot,t,null,sampleOnly);copy(shot.opacity,shot)
   }finally{page=oldPage;endpaper=oldEndpaper}
  }
  if(inspect||encoded&&options.check){
   const report=await inspectEdit(options,space,timeline,render,data=>send({...data,progress:inspect?data.progress:Math.floor(data.progress*.1)}),guard);
   guard();
   if(inspect){send({report,done:true});return}
   preflight=10;send({report,progress:preflight,step:'Рендер'})
  }
  if(format==='sequence'){
   const parts=await encodeSequence(options,space.canvas,timeline,render,progress,guard,window.fflate);
   guard();send({parts,format});return
  }
  const blob=format==='animated'?await animatedModel(options,space,timeline,render,progress,guard,edition.trim?.h||297):
   format==='gif'?await encodeGif(options,space.canvas,timeline,render,progress,guard):
   await encodeFilm(window.SdvigCodec,options,space.canvas,timeline,d,edition.artwork,render,progress,guard);
  guard();send({blob,format})
 }catch(e){send({error:token.cancel?'Экспорт остановлен.':e.message||'Ошибка экспорта.'})}
 finally{
  document.body.classList.remove('rendering');document.body.inert=inert;
  if(output)space?.output();
  recording=null;
  if(space){
   if((restore||video)&&(!token.cancel||token.userCancel)){
    page=restore||oldPage;endpaper=oldEndpaper;
    space.light(film?.shot?.s.light??look,film?.shot?1.05:amount('exposure'));
    if(film?.shot)arrangeTurn(film.shot);else sync();
    for(const p of store.keys())if(!initial.has(p)&&!ids(page).includes(p)&&p!==1)release(p)
   }
   if(wasPlaying&&film===run){run.paused=false;soundtrack(true)}
  }
  dirty=true
 }
}
function reportFilm(){
 if(recording)return;
 if(!edition?.preview)return;
 const index=film?.shot?.index||0;
 const at=film?.shot&&film.paused&&!film.loading&&!film.editing?
  clamp((film.t-film.custom.times[index])/film.shot.s.seconds,0,1):null;
 window.parent.postMessage({type:'sdvig-take',live:{playing:!!film,paused:!!film?.paused,ended:!!film&&film.t>=film.duration,index,at}},location.origin)
}
function soundtrack(seek=false){
 const run=film;if(!run?.custom)return;
 const d=edition.settings.design;
 const m=run.music;
 if(!m)return;
 m.volume=Math.min(1,d.volume/100*(run.shot?.volume??1));
 if(!audio.active||run.paused||run.loading||document.hidden){m.pause();return}
 if(seek&&m.duration>0)m.currentTime=run.t%m.duration;
 if(m.paused)m.play().catch(()=>{if(film===run&&audio.active&&!run.paused)notify('Чтобы услышать музыку, нажми кнопку звука.')})
}
document.addEventListener('visibilitychange',()=>soundtrack(true));
async function directAction(cmd,n=0){
 if(cmd==='stop'){if(film)leaveFilm();return}
 if(cmd==='pause'){if(film)$('pause40').click();return}
 if(film)endScreen();
 if(mode!=='orbit'||!space||plan.active())await navigate({mode:'orbit',page,look,angle:'spread'},true);
 if(space)await playFilm(n,cmd==='cue')
}
function shotPages(shot){
 const need=new Set([1,...spreadAt(shot.source,total,split),...spreadAt(shot.target,total,split)]);
 for(const n of [...need]){
  const spec=leafMap.get(n);
  if(!spec)continue;
  const slot=first(n),left=folio(slot)===n,below=folio(slot+(left?-2:3));
  if(valid(below))need.add(below)
 }
 return [...need]
}
function arrangeTurn({source:from,target:to,turn}){
 if(turn!=null){
  const a=Math.min(first(from),first(to)),b=Math.max(first(from),first(to)),dir=to>from?1:-1;
  if(turn<=0){page=from;sync()}
  else if(turn>=1){page=to;sync()}
  else{
   page=from;
   sync({front:a+1,back:b,left:a,right:b+1,dir,pos:dir===1?turn:1-turn,progress:turn,target:to,grip:.18})
  }
 }else{page=to;sync(null)}
}
function customFrame(t,sound=false){
 const run=film;
 if(run.editing){
  const limit=run.custom.times[run.editing.index+1]-.00001;
  if(t>=limit){run.paused=true;t=limit}
 }
 const shot=run.custom.evaluate(t);
 const changed=run.shot?.index!==shot.index;
 const previous=run.t;
 run.t=t;
 const needs=changed?shotPages(shot):[];
 if(changed&&needs.some(p=>!store.get(p)?.map)){
  const requestId=++run.request;
  run.loading=true;filmUI();
  Promise.all(needs.map(loadPage)).then(()=>{
   if(film!==run||requestId!==run.request)return;
   run.loading=false;customFrame(t,false);filmUI()
  }).catch(()=>{if(film===run){leaveFilm();notify('Не удалось загрузить разворот для показа.')}});
  return
 }
 const {s,target:to,turn}=shot;
 run.shot=shot;
 if(run.music)run.music.volume=Math.min(1,shot.volume*edition.settings.design.volume/100);
 if(changed){
  space.light(s.light,1.05);
  page=to;
  const next=run.custom.times[shot.index+1];
  const keep=new Set([...needs,...shotPages({source:run.before.page,target:run.before.page})]);
  const prefetched=next<run.duration?shotPages(run.custom.evaluate(next)):[];
  for(const p of prefetched)keep.add(p);
  for(const p of store.keys())if(!keep.has(p))release(p);
  for(const p of prefetched)loadPage(p).catch(()=>{});
  if(sound&&edition.settings.design.fx)audio.play(needsField(s)?'sweep':shot.closed?'seam':'brush',.22,.7*shot.volume);
  sync();
  track(to)
 }
 if(turn!=null){
  arrangeTurn(shot);
  if(sound&&edition.settings.design.fx&&previous<run.custom.times[shot.index]+s.seconds*.5&&t>=run.custom.times[shot.index]+s.seconds*.5)audio.play('lift',Math.sign(to-shot.source)*.48,shot.volume)
 }
 $('stage').style.opacity=run.editing?'1':String(shot.opacity);
 if(t>=run.duration)run.paused=true;
 if(changed||!sound||run.paused||Math.floor(previous)!==Math.floor(t))filmUI();else range('clock40',t);
 if(!sound||changed)soundtrack(true);
 if(run.music&&edition.preview&&!recording&&!run.editing&&
    (!sound||run.paused||changed||Math.floor(t*24)!==Math.floor(previous*24))){
  parent.postMessage({type:'sdvig-clock',time:t},location.origin)
 }
 dirty=true
}
function paintShot(shot,t,edit,sampleOnly=false){
 const {pose,frame:live,view,closed,binding,s,rig,index}=shot;
 space.render({sampleOnly,optics:s,grade:shot.grade,lensTime:shot.lensTime,sceneTime:shot.clock,manual:!!edit?.manual,lightGain:shot.lightGain,time:t,index,rig:edit?.manual??rig,measure:!!edit,background:s.background,yaw:pose.yaw,tilt:pose.tilt,panX:pose.x*innerWidth,panY:pose.y*innerHeight,zoom:pose.zoom,wind:[0,0,0],open:amount('open'),orbit:true,
  spine:closed,bindingTravel:binding,view,show:live?{...live,hd:map,panX:pose.x*innerWidth,panY:pose.y*innerHeight,flex:amount('flexLeaf')}:null});
 }
function directRender(){
 const edit=film.editing,{index,s}=film.shot;
 paintShot(film.shot,film.t,edit);
 if(edit&&(!edit.reply||!film.paused||edit.report)){
  const at=(film.t-film.custom.times[index])/s.seconds;
  window.parent.postMessage({type:'sdvig-rig',index,at,pose:space.eye(),paused:film.paused},location.origin);
  edit.reply=true;edit.report=false
 }
}
async function rigCommand(o){
 if(!edition.preview||!Number.isInteger(o?.index)||!edition.settings.design.scenes[o.index])return;
 if(o.action==='start'){
  if(film)endScreen();
  if(mode!=='orbit'||!space||plan.active())await navigate({mode:'orbit',page,look,angle:'spread'},true);
  if(space)await playFilm(o.index,true,{index:o.index,at:o.at||0});
  return
 }
 const e=film?.editing;
 if(!e||e.index!==o.index||film.loading)return;
 if(o.action==='hand'){
  if(!film.paused){film.paused=true;filmUI()}
  e.manual=keyframe(o.pose);dirty=true;return
 }
 e.manual=null;e.report=true;
 const {times}=film.custom;
 const from=times[e.index],to=times[e.index+1];
 if(o.action==='play'){
  if(film.t>=to-.0001)customFrame(from);
  film.paused=!film.paused;filmUI();dirty=true
 }else{
  film.paused=true;
  customFrame(from+clamp(o.at,0,1)*(to-from))
 }
}
function filmUI(){
 $('clock40').max=film.duration;
 if(film.editing){film.editing.report=true;$('direct').hidden=true}
 reportFilm();soundtrack();
 $('pause40').innerHTML=icon(film.paused?'play':'pause');
 $('pause40').title=film.t===film.duration?'Повторить показ':film.paused?'Продолжить':'Пауза';
 $('pause40').setAttribute('aria-label',$('pause40').title);
 $('direct').classList.toggle('retain',film.paused||film.loading);
 const display=sec=>film.duration<60?String(Math.floor(sec)).padStart(2,'0'):Math.floor(sec/60)+':'+String(Math.floor(sec)%60).padStart(2,'0');
 $('time40').textContent=(film.loading?'…':display(film.t))+' / '+display(film.duration);
 range('clock40',film.t)
}
let fadeControls;
function wakeControls(){
 if(!film)return;
 $('direct').classList.add('awake');clearTimeout(fadeControls);
 fadeControls=setTimeout(()=>$('direct').classList.remove('awake'),1500)
}
window.addEventListener('pointermove',wakeControls);
window.addEventListener('pointerdown',wakeControls);
function endScreen(){
 clearTimeout(fadeControls);$('direct').classList.remove('awake');
 const before=film.before;
 if(film.music){film.music.pause();film.music.removeAttribute('src');film.music.load()}
 if(film.custom){page=before.page;sync();warm()}
 film=null;controls();reportFilm();$('direct').hidden=true;document.body.classList.remove('screening');
 if(before&&mode==='orbit'){
  flightPose(before.angleKey);
  ({yaw,tilt,zoom,panX,panY,view,rotateMode}=before);
  spin(before.flight);cameraButtons();
  $('zoom').textContent=Math.round(100*zoom)+'%'
 }
 $('stage').style.opacity='';space?.light(look,amount('exposure'));dirty=true
}
async function playFilm(index=0,inspect=false,editing=null){
 if(!Number.isInteger(index))index=0;
 const before={page,angleKey,yaw,tilt,zoom,panX,panY,view:{...view},flight,rotateMode};
 if(film||!prepareStage())return;
 if(document.body.classList.contains('clean'))clean();
 resetShow();flightPose('spread');frameReset();
 const d=edition.settings.design;
 const custom=d.scenes.length?movie(d.scenes,spreadSequence(planRows(total,false,split))):null;
 ++cacheTask;
 const run=film={editing,t:0,paused:inspect,loading:true,before,custom,duration:custom?.duration||40,request:0};
 if(custom&&d.media.music){
  const m=run.music=new Audio(edition.artwork(d.media.music));m.loop=true;
  m.onloadedmetadata=()=>{if(film===run)soundtrack(true)}
 }
 document.body.classList.add('screening');$('direct').hidden=false;filmUI();
 $('stage').style.opacity='0';recordRoute(true);
 const ok=(custom&&!(editing?needsField(d.scenes[index]):d.scenes.some(needsField)))||await mountProofs();
 if(film!==run)return;
 if(!ok){endScreen();recordRoute(true);notify('Не загрузились страницы для показа.');return}
 run.loading=false;
 if(custom){
  const start=custom.times[index]||0;
  renderCue(start+custom.evaluate(start).s.seconds*(editing?editing.at:inspect?.5:0));
  return
 }
 space.light(5,1.08);
 renderCue(0);audio.play('seam',-.5)
}
function renderCue(seconds,sound=false){
 if(!film)return;
 if(film.custom)return customFrame(clamp(seconds,0,film.duration),sound);
 const prev=film.t,t=film.t=clamp(seconds,0,40);
 if(sound)for(const [time,key,side] of [[.42,'brush',-.5],[4.9,'seam',-.3],[10.5,'lift',.36],[12.1,'seam',-.53],[14.5,'land',-.6],[15,'sweep',-.65],[15.6,'sweep',.65],[20.7,'sweep',.48],[22.6,'brush',-.7],[23.6,'lift',.6],[24.1,'brush',-.53],[25.3,'lift',.46],[27.5,'sweep',.3],[29.42,'land',0],[30.4,'lift',-.37],[34.3,'sweep',-.47],[35.3,'sweep',.63],[36.7,'land',0],[37.4,'seam',-.7],[38.94,'shut',0]]){
  if(prev<time&&t>=time)audio.play(key,side)
 }
 film.frame=score(t,page,reel.sequence);
 $('stage').style.opacity=String(1-film.frame.dark);
 if(t===40)film.paused=true;
 if(!sound||t===40||Math.floor(prev)!==Math.floor(t))filmUI();else range('clock40',t);
 dirty=true
}
function stepCue(dir){
 if(!film||film.loading)return;
 const marks=film.custom?.times||cues;
 renderCue(dir<0?(marks.filter(n=>n<film.t-.2).at(-1)||0):(marks.find(n=>n>film.t+.01)??film.duration))
}
function leaveFilm(){
 if(!film)return;
 endScreen();showUI();recordRoute(true);$('play40').focus()
}
on('play40',playFilm);on('exit40',leaveFilm);
on('pause40',()=>{
 if(!film||film.loading)return;
 if(film.t>=film.duration)renderCue(0);
 film.paused=!film.paused;filmUI()
});
on('prevCue',()=>stepCue(-1));on('nextCue',()=>stepCue(1));
$('clock40').oninput=()=>{if(film&&!film.loading)renderCue(val('clock40'))};
let view={...views.case},focusKey='case',dolly=null;
function closeup(name,animate=true){
 focusKey=name;
 detailButtons();
 const end={head:0,...views[name]};
 if(name==='seam'&&['knot','singer','staples'].includes(edition.settings.bindingType)){
  end.zoom=edition.settings.bindingType==='knot'?1.68:1.55;
  end.tilt=1.36;end.yaw=-1.24;
 }
 select('[data-closeup]','closeup',name);
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const a=Math.atan2(Math.sin(end.yaw-yaw),Math.cos(end.yaw-yaw));
  dolly={ms:0,from:{head:0,...view,yaw:end.yaw-a,tilt,panX,panY,zoom},to:{...end,panX:0,panY:0,zoom:end.zoom||1}};
 }else{
  dolly=null;view={...end};yaw=end.yaw;tilt=end.tilt;zoom=end.zoom||1;panX=panY=0;$('zoom').textContent=Math.round(zoom*100)+'%';
 }
 dirty=true
}
const next=dir=>{
 const p=single()?page+dir:adjacent(split,page,dir);
 return p>=firstPage?p:0
};
const val=id=>Number($(id).value),amount=id=>val(id)/100;
function notify(text,time=3100){clearTimeout(flash);$('notice').textContent=text;$('notice').hidden=false;flash=setTimeout(()=>$('notice').hidden=true,time)}
function helptext(txt){clearTimeout(helpTimer);$('caption').textContent=txt;helpTimer=setTimeout(()=>$('caption').textContent='',6200)}
function range(id,n){const el=$(id);if(n!=null)el.value=n;const lo=Number(el.getAttribute('min')||0),hi=Number(el.getAttribute('max')||100);el.style.setProperty('--pct',100*(Number(el.value)-lo)/Math.max(hi-lo,1)+'%');const out=el.previousElementSibling?.querySelector('output');if(out)out.textContent=el.value+'%'}
function select(q,key,v){all(q).forEach(b=>{const yes=b.dataset[key]===String(v);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes)})}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function fit(img,sp,right,width=1400){
 const {w,h}=printSize(width,pageRatio);
 const c=canvas(w,h),ctx=c.getContext('2d'),sw=img.width/(sp?2:1),sh=img.height,r=Math.min(w/sw,c.height/sh);
 ctx.fillStyle='white';ctx.fillRect(0,0,w,c.height);ctx.imageSmoothingQuality='high';
 // Keep a wide print contiguous. Any extra stock belongs at the outer
 // trims, never between the two facing halves of the artwork.
 const x=sp?right?0:w-sw*r:(w-sw*r)/2;
 ctx.drawImage(img,sp&&right?sw:0,0,sw,sh,x,(c.height-sh*r)/2,sw*r,sh*r);return c
}
function stockTexture(record,p){
 const leaf=leafMap.get(p),base=first(p),left=folio(base)===p;
 const stencil=leaf?.shape==='svg'&&leaf.stencil?space?.extras.file(leaf.stencil)?.image:null;
 if(leaf?.shape==='svg'&&leaf.stencil&&!stencil){
  // finish() can replace a pending texture between this edit and the
  // next microtask. Repaint only if the page still owns this stencil.
  Promise.resolve().then(()=>space?.extras.ready).then(()=>{
   if(store.get(p)===record&&leafMap.get(p)?.stencil===leaf.stencil&&space?.extras.file(leaf.stencil)){
    stockTexture(record,p);if(physical())sync();dirty=true
   }
  })
 }
 const paint=(tex,img)=>{
  tex.userData.leaf=leaf;
  tex.userData.cut=!!leaf&&leaf.shape!=='none';
  const prior=tex.image;
  tex.image=dieCut(img,leaf,left,stencil);
  if(prior!==img&&prior!==tex.image&&prior!==record.print)prior.width=prior.height=1;
  tex.needsUpdate=true
 };
 paint(record.map,record.image);
 if(record.film)paint(record.map.userData.raw,record.film)
}
function texture(record,p){
 const make=img=>{
  const tex=new T.Texture(img);tex.userData.page=p;tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=Math.min(16,space.maxAnisotropy);tex.needsUpdate=true;return tex
 };
 const tex=record.map=make(record.image);
 if(record.print){
  const raw=tex.userData.raw=make(record.film);

  raw.userData.transmission=edition.settings.translucency/100;
 }
 if(p===1)tex.userData.cover=make(record.print||record.image);
 stockTexture(record,p);
}
function loadPage(p){
 if(!valid(p))return Promise.resolve();
 if(store.has(p))return store.get(p).load;
 const record={};store.set(p,record);
 record.load=(async()=>{
   const {ix,pair,right}=sourceLayer(split,p);
   const compact=navigator.deviceMemory<=4||innerWidth<=760&&total>50;
   const {canvas:c}=await source.render(ix,compact?(pair?2048:1440):pair?3024:2048);
   try{
    if(store.get(p)!==record)return;
    // The edition is already cropped to its trim. Keep the source pixels
    // through the turn instead of scaling down and then magnifying again.
    record.image=edition.demo&&!pair&&(!compact||c.width<=1200)?c:fit(c,pair,right,compact?(edition.demo?1200:960):1400);
   }finally{if(record.image!==c)c.width=c.height=1}
   const settings=edition.settings;
   if(settings.vellum.includes(p)){
    record.print=record.image;
    record.proofs=await frost(p,record.print.width,{source,fit,total,split},settings);
    if(store.get(p)!==record)return;
    record.film=canvas(record.print.width,record.print.height);
    record.image=impression(record.print,record.proofs,edition.settings,undefined,record.film);
   }
   if(space&&!record.map)texture(record,p);
   return record
 })().catch(e=>{if(store.get(p)===record)store.delete(p);throw e});
 return record.load
}
function release(p){
 const r=store.get(p);store.delete(p);
 if(!r)return;
 disposeRecord(r)
}
function disposeRecord(r){
 for(const c of Object.values(r.proofs||{}))if(c instanceof HTMLCanvasElement)c.width=c.height=1;
 for(const tex of [r.map,r.map?.userData.raw,r.map?.userData.cover])if(tex?.image instanceof HTMLCanvasElement&&!tex.image.isConnected)tex.image.width=tex.image.height=1;
 r.map?.userData.raw?.dispose();r.map?.userData.cover?.dispose();
 if(r?.film)r.film.width=r.film.height=1;r?.map?.dispose();
 if(r?.print&&!r.print.isConnected)r.print.width=r.print.height=1;
 if(r.image&&!r.image.isConnected)r.image.width=r.image.height=1;
}
function evict(){
 clearReplaced();
 const a=split?.rows?page:first(page);
 for(const p of store.keys())if(p!==1&&(p<a-3||p>a+4))release(p)
}
let cacheTask=0;
async function warm(){
 const a=first(page),task=++cacheTask;
 for(const p of [a+2,a+3,a-1,a-2].map(folio)){
  if(task!==cacheTask||busy||playing)return;
  try{await loadPage(p);if(task===cacheTask&&!playing&&physical())sync()}catch{}
 }
}
// Preserve the currently bound ink until the replacement sheet arrives.
const replacing=new Map();
function replacePage(p){
 const record=store.get(p);store.delete(p);
 if(!record?.map)return;
 if(replacing.has(p))disposeRecord(replacing.get(p));
 replacing.set(p,record)
}
function clearReplaced(){
 for(const record of replacing.values())disposeRecord(record);
 replacing.clear()
}
function map(p){return store.get(p)?.map||replacing.get(p)?.map||null}
function sync(t=playing){
 if(!space)return;
 // When a drag comes all the way back, the original print is already
 // flat. Do not stack a second, independently shaded copy over it.
 if(t?.held&&t.progress===0)t=null;
 if(t||film||endpaper&&first(page)!==first(endpaper))endpaper=0;
 const a=first(page);
 const l=t?t.left:a,r=t?t.right:a+1;
 const ink=slot=>map(folio(slot));
 const fl=foldOf(folio(l)),fr=foldOf(folio(r));
 // At the binding the turning corner has straightened. The new face
 // should recover its own crease, never the previous side's dog-ear.
 const ft=foldOf(folio(t&&(t.pos<.5?t.front:t.back)));
 const leftFree=t?ease((1-t.pos)/.28):1,rightFree=t?ease(t.pos/.28):1;
 const fraction=p=>clamp((first(p)-(split===true?1:0))/(split?.slots?.length||2*Math.ceil(total/2)),0,1);
 const d=edition.settings.design;
 const leftLeaf=leafMap.get(folio(l)),rightLeaf=leafMap.get(folio(r));
 const turnLeaf=t&&(leafMap.get(folio(t.front))||leafMap.get(folio(t.back)));
 const mark=d.ribbon?first(d.ribbon):-10,ribbonHere=mark===a,arrives=t&&mark===first(t.target);
 const reveal=t?(ribbonHere?1-ease(t.progress/.5):arrives?ease((t.progress-.5)/.5):0):+ribbonHere;
 const batch=[];
 if(t&&t.back-t.front>1)for(let k=t.front+2;k<t.back&&batch.length<3;k+=2)batch.push({front:ink(k),back:ink(k+1),spec:leafMap.get(folio(k))||leafMap.get(folio(k+1))});
 space.update({batch,leftLeaf,rightLeaf,turnLeaf,turning:!!t,page,
  firstSpread:!t&&first(page)===first(1)&&(!folio(l)||endpaper===1),
  lastSpread:!t&&first(page)===first(total)&&(!folio(r)||endpaper===total),ribbonHere,ribbonExposure:reveal,
  ribbonSide:(ribbonHere||arrives)?(folio(mark)===d.ribbon?-1:1):mark<a?-1:1,
  cover:map(1)?.userData.cover||map(1),binding:mode==='spine'||caseInAir(),
  left:ink(l),right:ink(r),front:ink(t?.front),back:ink(batch.length?t.front+1:t?.back),leftUnder:ink(l-2),rightUnder:ink(r+2),leftBack:ink(l-1),rightBack:ink(r+1),
  direction:t?.dir,turn:t?t.pos:null,turnFold:ft.amount,turnUpper:ft.upper,
  foldL:fl.amount*leftFree,foldR:fr.amount*rightFree,upperL:fl.upper,upperR:fr.upper,
  grip:t?.grip,translucency:amount('translucency'),open:amount('open'),curve:amount('curve'),flexLeaf:amount('flexLeaf'),
  // With an open spine the print plane never moves. Transfer a single
  // sheet to the other stack at the hinge, avoiding a full rebuild per pixel.
  fraction:t?lerp(fraction(page),fraction(t.target),edition.demo&&t.back-t.front===1?Math.round(t.progress):t.progress):fraction(page)
 });
 dirty=true
}
function renderFlat(){
 const wrap=$('flat').firstElementChild;wrap.replaceChildren();
 const visible=ids(page).filter(valid),solo=visible.length===1;
 $('flat').classList.toggle('one',solo);
 for(const p of visible){
  const img=store.get(p)?.image;
  if(!img){wrap.appendChild(document.createElement('span'));continue}
  img.setAttribute('role','img');img.setAttribute('aria-label','Страница '+p);
  img.style.width=solo?'100%':'50%';img.style.height='100%';img.style.display='block';
  wrap.appendChild(img)
 }
 edition.contents?.(wrap,visible,one);
 dirty=true
}
function transform(){
 if(physical()&&film?.shot)return directRender();
 if(physical()){
  const performanceFrame=mode==='orbit'&&(film||inShow())?{...frame,...framing,cursor,desk:returning||desk,anchor:returning?.selected,hd:map,...film?.frame,
    pointed:film?0:pointed,page:folio(first(page))||page-1,flex:amount('flexLeaf'),hinge:.47*amount('open')}:null;
  space.render({yaw,tilt,zoom,panX,panY,wind,open:amount('open'),orbit:mode==='orbit',spine:mode==='spine'||caseInAir(),
   bindingTravel:mode==='orbit'&&!film?dolly?.binding:null,view,show:performanceFrame});authorGuides?.update();return
 }
 if(mode==='read'){
  const w=$('flat').firstElementChild,ratio=pageRatio*(ids(page).filter(valid).length===1?1:2);
  const clean=document.body.classList.contains('clean');
  const h=Math.max(120,Math.min(innerHeight-(clean?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/ratio));
  w.style.width=h*ratio+'px';w.style.height=h+'px';
  w.style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')';
 }
}
function cornerPage(){return folio(first(page)+(activeCorner[0]==='R'?1:0))}
function reflectCorner(){
 const p=cornerPage(),f=foldOf(p);range('fold',f.upper===(activeCorner[1]==='T')?Math.round(f.amount*100):0);
 $('fold').disabled=!valid(p);select('[data-corner]','corner',activeCorner)
}
function detailButtons(){
 if(!edition)return;
 const d=edition.settings.design;
 const shut=mode==='spine'||caseInAir();
 $('rear').hidden=mode!=='spine'||!d.media.back;
 $('rear').textContent=focusKey==='back'?'Лицевая сторона':'Задняя крышка';
 $('inside').hidden=shut||!physical()||!(d.media.frontEnd&&first(page)===first(1)||d.media.rearEnd&&first(page)===first(total));
 $('inside').textContent=endpaper?'К страницам':'Форзац';
 $('sleeve').hidden=!shut||!d.build.box;
 $('sleeve').textContent=space?.extras.caseOpen?'Надеть футляр':'Снять футляр';
 $('unwrap').hidden=!shut||!d.media.jacket;
 $('unwrap').textContent=space?.extras.unwrapped?'Надеть суперобложку':'Снять суперобложку';
 $('bookmark').hidden=!d.ribbon||!physical();
 for(const [i,id] of ['panelLeft','panelRight'].entries()){
  const p=folio(first(page)+i),leaf=leafMap.get(p);
  const el=$(id);el.hidden=shut||!physical()||!leaf?.wing;
  el.dataset.page=p;
  el.textContent=({concertina:'Гармошка',pocket:'Конверт',poster:'Постер',photo:'Фото',card:'Карточка'}[leaf?.fold]||'Клапан')+' · '+p
 }
 $('bookDetails').hidden=inShow()||film||![...$('bookDetails').children].some(el=>!el.hidden);
}
on('rear',()=>{closeup(focusKey==='back'?'case':'back');recordRoute()});
on('inside',()=>{
 endpaper=endpaper?0:first(page)===first(1)&&edition.settings.design.media.frontEnd?1:total;
 sync();detailButtons()
});
on('sleeve',()=>{$('sleeve').textContent=space.extras.toggleCase()?'Надеть футляр':'Снять футляр'});
on('unwrap',()=>{$('unwrap').textContent=space.extras.toggleJacket()?'Надеть суперобложку':'Снять суперобложку'});
on('bookmark',()=>navigate({mode:'studio',page:edition.settings.design.ribbon,one:false,look},true));
for(const id of ['panelLeft','panelRight'])on(id,()=>space.extras.wing(leafMap.get(+$(id).dataset.page)?.page));
function controls(){
 detailButtons();
 const ns=ids(page).filter(valid);
 $('number').innerHTML=ns.join(' – ')+'<small>/ '+total+'</small>';
 $('prev').disabled=!valid(next(-1));$('next').disabled=!valid(next(1));
 $('play').disabled=$('prev').disabled&&$('next').disabled;
 $('scrub').min=$('goto').min=firstPage;$('scrub').max=$('goto').max=total;range('scrub',page);
 $('layout').hidden=mode!=='read';$('physical').hidden=!physical();
 $('zoom').textContent=Math.round(100*zoom)+'%';
 select('[data-view]','view',one?'one':'pair');
 if(!valid(cornerPage()))activeCorner=valid(folio(first(page)))?'LB':'RB';
 reflectCorner()
}
function present(){
 playing=null;elapsed=0;evict();controls();
 if(mode==='read')renderFlat();else if(physical()){sync();if(!map(1))loadPage(1).then(()=>sync()).catch(()=>notify('Не удалось отобразить обложку'))}
 dirty=true;warm();recordRoute(autoplay)
}
function auto(b){
 autoplay=b;elapsed=0;$('play').innerHTML=icon(b?'pause':'play');$('play').title=b?'Пауза':'Автопоказ';$('play').setAttribute('aria-label',$('play').title)
}
function cameraButtons(){
 for(const [id,yes] of [['topView',topDown],['rotateView',rotateMode]]){
  $(id).classList.toggle('on',yes);$(id).setAttribute('aria-pressed',yes)
 }
}
function resetCamera(){
 if(inField()){frameReset();return}
 dolly=null;rotateMode=false;cameraButtons();
 if(mode==='spine'){closeup(focusKey,false);return}
 if(mode==='orbit'){flightPose(angleKey);return}
 panX=panY=0;zoom=1;const camera=looks[look]||looks[1];
 tilt=topDown?0:camera.tilt;yaw=topDown?0:camera.yaw;
 $('zoom').textContent='100%';flight=true;dirty=true
}
function overhead(){
 if(mode!=='studio'||busy||playing)return;
 const from={yaw,tilt,panX,panY,zoom};
 topDown=!topDown;resetCamera();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const delta=yaw-from.yaw;
  from.yaw=yaw-Math.atan2(Math.sin(delta),Math.cos(delta));
  dolly={ms:0,duration:460,from,to:{yaw,tilt,panX,panY,zoom}}
 }
 recordRoute()
}
function openFromCover(){setMode('studio',false,focusKey==='top')}
// A quick swipe while the overhead button is animating must use the
// selected camera for both picking and rendering, never an in-between pose.
function settleCamera(){
 if(!dolly)return;
 if(mode==='studio'||mode==='orbit'||mode==='spine'&&focusKey==='top'){
  if(mode==='spine'||caseInAir())view={...dolly.to};
  ({yaw,tilt,panX,panY,zoom}=dolly.to);
  $('zoom').textContent=Math.round(zoom*100)+'%';
  dolly=null;
  transform()
 }
 dolly=null
}
function zoomTo(z,x=innerWidth/2,y=innerHeight/2){
 if(inField()){frameZoom(framing.zoom*z/zoom,x,y);return}
 if(dolly){const factor=z/zoom;settleCamera();z=zoom*factor}
 if(mode==='orbit')spin(false);
 const q=clamp(z,.55,mode==='orbit'||mode==='spine'?12:6),ratio=q/zoom;
 panX=panX*ratio+(x-innerWidth/2)*(1-ratio);panY=panY*ratio+(y-innerHeight/2)*(1-ratio);
 if(q<=1){panX=0;panY=0}
 zoom=q;$('zoom').textContent=Math.round(100*zoom)+'%';dirty=true
}
function shade(i,reframe=true){
 const count=8;
 look=(i+count)%count;
 const s=looks[look]||{name:sets[look-4]};$('lit').textContent=s.name;
 select('[data-set]','set',look);
 $('rigs').classList.toggle('on',look>=4);
 document.body.classList.toggle('galleryLight',look===4);
 all('[data-light]').forEach(b=>{b.classList.toggle('here',+b.dataset.light===look);b.setAttribute('aria-pressed',+b.dataset.light===look);b.setAttribute('aria-label',b.title)});
 space?.light(look,amount('exposure'));
 if(reframe)resetCamera();
 dirty=true
}
function makeTurn(target,held=false){
 const old=first(page),to=first(target),a=Math.min(old,to),b=Math.max(old,to),dir=to>old?1:-1;
 audio.play('lift',dir*.53);
 return {front:a+1,back:b,left:a,right:b+1,dir,pos:dir===1?0:1,
  progress:0,start:0,finish:1,target,ms:0,duration:790+edition.settings.design.inertia*6,grip:.18,held}
}
function positionTurn(a,progress){
 if(a.progress<.43&&progress>=.43)audio.play('brush',-a.dir*.21);
 a.progress=progress;a.pos=a.dir>0?progress:1-progress;sync()
}
const turnReady=p=>ids(p).every(n=>!valid(n)||!!store.get(n)?.map);
function pullSheet(d){
 d.pending=false;
 if(busy||!valid(d.target)||!turnReady(d.target)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(!playing){
  playing=makeTurn(d.target,true);playing.grip=d.hit.v
 }
 if(playing.held)positionTurn(playing,pullProgress(d.distance,d.span))
}
async function go(p,animate=true,fast=false){
 if(!valid(p)||playing||busy||inShow())return;
 p=Math.max(firstPage,p);
 if(caseInAir())flightPose('spread');
 const old=first(page),to=first(p),token=++request;
 busy=true;cacheTask++;
 try{
  const need=new Set([folio(to),folio(to+1),...ids(page)]);
  if(animate&&Math.abs(to-old)<=8)for(let k=Math.min(old,to)+1;k<=Math.max(old,to);k++)need.add(folio(k));
  for(const n of [to,to+1])if(foldOf(folio(n)).amount||leafMap.has(folio(n)))for(const d of [1,2])need.add(folio(n+(n===to?-d:d)));
  for(const n of need){await loadPage(n);if(token!==request)return}
  if(animate&&physical()&&Math.abs(to-old)<=8&&to!==old&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   playing=makeTurn(p);
   if(fast)playing.duration=168;
   sync()
  }else{
   page=p;present()
  }
 }catch(e){if(token===request){console.error(e);notify('Не удалось открыть страницу '+p);auto(false);controls()}}
 finally{if(token===request){busy=false;if(!playing)warm()}}
}
function turn(d,manual=true){
 if(paused)return;
 if(desk.active){browseTo(desk.index+d);return}
 if(show.goal==='closed'){gather();return}
 if(inField()){adjacentForm(d);return}
 if(show.finale)return;
 if(mode==='spine'){openFromCover();return}
 if(caseInAir()){flightPose('spread',true);recordRoute();return}
 if(manual)auto(false);
 if(valid(next(d))){
   let dest=next(d);
   if(physical())for(let i=1;i<edition.settings.design.fanCount;i++){
    const more=adjacent(split,dest,d);if(!valid(more)||more<firstPage||more===dest)break;dest=more
   }
   go(dest)
  }else if(!manual)auto(false)
}
function setMode(k,exact=false,top=false){
 resetShow();
 if(k==='orbit'&&!exact)angleKey='spread';
 drag=null;pointers.clear();pinch=null;
 dolly=null;
 if(!space&&(k==='studio'||k==='orbit'||k==='spine'))k='read';
 if(playing){if(!playing.held&&playing.finish!==0)page=playing.target;playing=null}
 if(busy){request++;busy=false}
 mode=k;topDown=k==='studio'&&top;rotateMode=false;
 surface.style.cursor='';document.body.dataset.mode=k;
 all('#modes a').forEach(a=>a.classList.toggle('on',a.dataset.mode===k));
 $('stage').hidden=!physical();$('flat').hidden=k!=='read';
 if(k==='spine'){auto(false);closePanel('tweak');helptext('Выбери «Корешок» или поверни книгу мышью')}
 else if(k==='orbit')helptext('Разлёт · X     /     Финал · C     /     Скрыть меню · H');
 else if(k==='read')helptext('Двойной клик приближает страницу · тяни, чтобы сдвинуть');
 else helptext('Листай по странице · вращай за фон · тяни уголок по диагонали');
 shade(look);present()
}
function foldTo(v){
 relax=null;
 const p=cornerPage();if(!valid(p))return;
 if(v>0)dogears.set(p,{amount:clamp(v,0,1),upper:activeCorner[1]==='T'});else dogears.delete(p);
 reflectCorner();sync()
}
function setPause(x){paused=x;$('freeze').hidden=!x}
let previous=0;
function tick(now){
 if(recording){previous=now;requestAnimationFrame(tick);return}
 const delta=now-previous,dt=Math.min(66,delta);previous=now;
 if(!routing&&!paused&&$('thumbs').hidden&&!document.hidden){
  if(physical()&&!film?.paused&&space?.step(dt))dirty=true;
  if(film){
   if(!film.loading&&!film.paused){
    const time=film.t+Math.min(500,delta)/1000;
    if(time>=film.duration&&!film.editing&&film.custom&&edition.settings.design.repeat)renderCue(time%film.duration,false);
    else renderCue(time,true)
   }
  }else if(mode==='orbit')advanceShow(show.active&&show.goal!=='out'?Math.min(120,delta):dt);
  if(physical()&&!film){
   if(riffle&&!playing&&!busy&&!inShow()){
    const dir=Math.sign(riffle);
    if(valid(next(dir))){riffle-=dir;go(next(dir),true,true)}
    else riffle=0
   }
   if(relax){
    const r=relax;
    if(r.p!==cornerPage()||playing)relax=null;
    else{
     r.ms+=dt;
     const u=Math.min(1,r.ms/580);
     foldTo(lerp(r.from,r.to,1-(1-u)**3));
     if(u<1)relax=r
    }
   }
   if(wind[0]+wind[1]>.0001){
    wind[2]+=dt*.011;
    for(let i=0;i<2;i++)wind[i]*=Math.exp(-dt/141);
    if(wind[0]+wind[1]<=.0001)wind.fill(0);
    dirty=true
   }
   if(playing&&!reduced){
    const side=playing.dir>0?1:0;
    wind[side]=Math.max(wind[side],(.018+.042*amount('flexLeaf'))*Math.sin(Math.PI*playing.progress)**2)
   }
  }
  if(drag?.pending)pullSheet(drag);
  if(dolly){
   const a=dolly;a.ms+=dt;const m=clamp(a.ms/(a.duration||660),0,1),q=m*m*(3-2*m);
   const currentView=a.binding?bindingCamera(a.from,a.to,m):mode==='spine'||caseInAir()?view:{};
   if(a.binding){
    a.binding=currentView;
    view={...currentView,top:0}
   }else for(const key of Object.keys(a.to))currentView[key]=lerp(a.from[key],a.to[key],q);
   ({yaw,tilt,panX,panY,zoom}=currentView);$('zoom').textContent=Math.round(100*zoom)+'%';
   dirty=true;if(m===1){if(a.release)audio.play('sweep',-.18);dolly=null}
  }
  if(playing){
   const a=playing;
   if(!a.held){
    a.ms+=dt;const m=clamp(a.ms/a.duration,0,1);
    if(m>=1){
     if(a.finish)page=a.target;
     const side=a.dir*(a.finish?-1:1);
     if(!reduced)wind[side>0?1:0]=(a.duration<200?.084:.046)*(.45+.65*amount('flexLeaf'));
     audio.play('land',side*.51,a.duration<200?.7:1);present()
    }
    else positionTurn(a,lerp(a.start,a.finish,.5-.5*Math.cos(m*Math.PI)))
   }
  }else if(autoplay&&!busy&&(elapsed+=dt)>=val('interval')*1000){elapsed=0;turn(1,false)}
  if(mode==='orbit'&&flight&&spinStart&&!playing?.held){
   // A closed path passing above and beneath the book. A pause or a grab
   // freezes the angle exactly, resuming does not jump to the top.
   const t=(spinStart.ms+=dt)*.00022;
   yaw=spinStart.yaw+.37*Math.sin(t)+.5*t;
   tilt=spinStart.tilt+t;
   dirty=true
  }
 }
 if(dirty&&!routing&&$('thumbs').hidden){
  dirty=false;
  try{space?.adapt(delta,now,mode==='orbit'&&inField());transform()}catch(e){console.error(e);if(physical())fallback()}
 }
 requestAnimationFrame(tick)
}
function fallback(){
 space=null;unavailable=true;all('#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable').forEach(b=>b.setAttribute('aria-disabled','true'));
 setMode('read');notify('В этом браузере 3D недоступно. Книга открыта в режиме чтения.',6000)
}

// Navigation and the contact sheet
const panels={tweak:'gear',handpanel:'gesture',help:'info'};
const compactHands=matchMedia('(max-width:860px), (max-height:590px) and (orientation:landscape), (pointer:coarse) and (max-width:1180px)');
function helpTopic(gestures){
 $('helpHands').setAttribute('aria-pressed',String(gestures));
 $('helpBook').setAttribute('aria-pressed',String(!gestures));
 $('bookGuide').hidden=gestures;
 $('handGuide').hidden=compactHands.matches&&!gestures;
 $('panels').scrollTop=0
}
function handControls(){
 const live=compactHands.matches&&document.body.classList.contains('camera-live');
 const button=$('gesture');
 const title=live?'Выключить камеру':'Управление руками';
 button.title=title;button.setAttribute('aria-label',title);
 const suspended=!$('help').hidden||!$('tweak').hidden;
 button.setAttribute('aria-expanded',String(!live&&!$('handpanel').hidden&&!(compactHands.matches&&suspended)));
 $('info').setAttribute('aria-expanded',String(!$('help').hidden));
 $('handpanel').classList.toggle('suspended',suspended)
}
function handLayout(){
 const small=compactHands.matches,cam=$('cam'),video=$('video');
 document.body.classList.toggle('compact-hands',small);
 // The detector keeps the same stream and overlay across rotations.
 const container=small?$('gesture'):$('handpanel');
 if(cam.parentNode!==container){
  const before=small?null:$('handstatus');
  if(container.moveBefore)container.moveBefore(cam,before);
  else container.insertBefore(cam,before);
  if(video.srcObject&&video.paused)video.play().catch(()=>{})
 }
 if(small)$('help').append($('handGuide'));
 else $('handpanel').insertBefore($('handGuide'),$('startcam'));
 handControls();
 helpTopic(small&&!$('handpanel').hidden)
}
compactHands.addEventListener('change',handLayout);
handLayout();
on('helpBook',()=>helpTopic(false));
on('helpHands',()=>helpTopic(true));
function closePanel(id){
 const panel=$(id);if(panel.hidden)return;
 panel.hidden=true;
 if(panels[id])$(panels[id]).classList.remove('on');
 if(id==='handpanel'){connecting=null;hands.stop()}
 handControls()
}
function panel(id,show=$(id).hidden){
 Object.keys(panels).forEach(key=>{if(key!==id&&key!=='handpanel')closePanel(key)});
 if(!show){closePanel(id);return}
 $(id).hidden=false;if(panels[id])$(panels[id]).classList.add('on');
 if(id==='help')helpTopic(compactHands.matches&&!$('handpanel').hidden);
 handControls();
 $('panels').scrollTop=id==='handpanel'?$('panels').scrollHeight:0
}
all('.close').forEach(b=>b.onclick=()=>closePanel(b.closest('section').id));
on('gesture',()=>{
 const prompt=compactHands.matches&&!hands.active&&$('handpanel').classList.contains('suspended');
 panel('handpanel',prompt||$('handpanel').hidden)
});
on('gear',()=>panel('tweak'));on('info',()=>panel('help'));
all('[data-closeup]').forEach(b=>b.onclick=()=>{closeup(b.dataset.closeup);recordRoute()});
on('openbook',openFromCover);
all('[data-flight]').forEach(b=>b.onclick=()=>{
 if(busy||playing)return;
 auto(false);flightPose(b.dataset.flight,true);recordRoute()
});
on('circle',()=>{settleCamera();spin(!flight)});
on('topView',overhead);
on('rotateView',()=>{
 if(mode==='orbit')spin(false);
 rotateMode=!rotateMode;cameraButtons();surface.style.cursor=rotateMode?'grab':'';
 helptext(rotateMode?'Вращение включено · нажми ещё раз для листания':'Листай по странице · вращай за фон')
});
all('#modes a').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 const k=a.dataset.mode;
 if(k==='plan'){overview();return}
 if(k===mode&&!routing){if(desk.active)openPrint();else if(inShow())gather();return}
 if(desk.active){navigate({mode:k,page:currentPage(),one,look,focus:focusKey});return}
 if((!space&&['studio','orbit','spine'].includes(k))||busy||routing){
  navigate({mode:k,page,one,look,focus:focusKey});
 }else setMode(k,false,mode==='spine'&&focusKey==='top')
});
all('[data-light]').forEach(b=>b.onclick=()=>{lightMenu(false);shade(+b.dataset.light,mode!=='spine'&&mode!=='orbit');recordRoute()});
all('[data-corner]').forEach(b=>{b.title=({LT:'Слева сверху',LB:'Слева снизу',RT:'Справа сверху',RB:'Справа снизу'})[b.dataset.corner];b.onclick=()=>{activeCorner=b.dataset.corner;reflectCorner()}});
all('[data-view]').forEach(b=>b.onclick=()=>{one=b.dataset.view==='one';resetCamera();present()});
for(const id of ['open','curve','flexLeaf','translucency','exposure','fold','interval']){
 range(id);$(id).oninput=()=>{
  range(id);
  if(id==='fold')foldTo(amount(id));
  else if(id==='exposure')shade(look,false);
  else if(id==='interval')$('seconds').textContent=val(id)+' с';
  else sync()
 }
}
on('unfold',()=>{relax=null;dogears.delete(folio(first(page)));dogears.delete(folio(first(page)+1));reflectCorner();sync()});
on('reset',()=>{for(const [id,value] of Object.entries(defaults))range(id,id==='curve'&&edition.settings.bindingType==='open'?0:value);shade(initialView(edition.settings).look);sync()});
on('zoom',()=>{resetCamera()});on('plus',()=>zoomTo(zoom*1.24));on('minus',()=>zoomTo(zoom/1.24));
on('prev',()=>turn(-1));on('next',()=>turn(1));on('play',()=>{if(paused)hands.resume();auto(!autoplay);if(autoplay&&!valid(next(1)))go(1,false)});
function clean(){document.body.classList.toggle('clean');dirty=true}
on('hide',clean);on('restore',clean);
on('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else clean()}catch{clean()}});
$('scrub').oninput=()=>{range('scrub');$('number').textContent=val('scrub')+' / '+total};
$('scrub').onchange=()=>{auto(false);if(playing||busy){controls();return}go(val('scrub'),false)};
// Links work on static hosts. A manual move gets its own history entry,
// while automatic playback and changes to the same view replace the last one.
let routing=false,routeRun=0,initialised=false,prePlan=null,planOwnsEntry=false;
function state(){
 if(plan.active())return {mode:'plan',page:plan.page,individual:plan.individual};
 return {mode,page:currentPage(),look,one,angle:film?'show':requestedForm||(desk.active?desk.lit?'glass':desk.layout:show.goal==='out'?show.target:angleKey),focus:focusKey,top:topDown};
}
function urlFor(s){return hashFor(s,total,split,initialView(edition.settings).look)}
function navLinks(){
 const page=currentPage();
 for(const a of all('#modes a')){
  const k=a.dataset.mode;
  const nextState=k==='plan'?{mode:k,page}:{mode:k,page,top:topDown||mode==='spine'&&focusKey==='top',look,one,focus:focusKey};
  a.href=urlFor(nextState);
  if(mode===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 for(const a of all('.share'))a.hidden=edition.preview;
}
function reflectLocation(){
 const s=state(),spread=spreadAt(s.page,total,split);
 const number=['plan','spine'].includes(s.mode)?'':' · '+(single()?s.page:spread.join('–'));
 document.title=edition.title+' · '+names[s.mode]+number;
 if(edition.preview&&window.parent!==window){
  const pages=s.mode==='spine'||caseInAir()?[1]:single()?[s.page]:spread;
  try{sessionStorage.setItem('sdvig-spread:'+new URLSearchParams(location.search).get('preview'),String(pages[0]||s.page))}catch{}
  const view=s.mode==='orbit'?(s.angle==='glass'?'table':s.angle):'book';
  window.parent.postMessage({type:'sdvig-position',pages,view},location.origin)
 }
 track(s.mode==='plan'?0:spread[0]);
 navLinks();
 return urlFor(s)
}
function recordRoute(replace=false){
 if(!initialised||routing)return;
 const hash=reflectLocation();
 if(hash===location.hash)return;
 if(replace||edition.preview||window.parent!==window)history.replaceState({sdvig:true},'',hash);
 else history.pushState({sdvig:true},'',hash);
}
function hidePlan(){plan.hide();planOwnsEntry=false}
function closeGallery(){
 if(!plan.active())return;
 if(planOwnsEntry){history.back();return}
 hidePlan();
 if(prePlan){prePlan=null;recordRoute(true)}
 else navigate({mode:'read',page:plan.page,one:false,look:initialView(edition.settings).look},true);
}
function overview(focus=false,fromURL=false,to=currentPage(),individual=false,center=true){
 if(!plan.active())prePlan=fromURL?null:state();
 cancelDrag();if(playing){playing=null;sync()}
 auto(false);if(busy){request++;busy=false}
 Object.keys(panels).forEach(closePanel);
 if(document.body.classList.contains('clean'))clean();
 plan.show({sourceLayer,total,pdf:source,settings:edition.settings,split,firstPage,page:Math.max(to,firstPage),individual,center},focus);
 if(!fromURL){planOwnsEntry=!edition.preview&&window.parent===window;recordRoute()}
}
const plan=flatplan({fit,close:closeGallery,changed:()=>recordRoute(true),open:s=>navigate(s)});
on('gallerybtn',()=>overview());on('number',()=>overview(true));
async function share(){
 if(edition.preview)return;
 const address=new URL(location.href);address.search='';if(edition.demo){if(!edition.standalone)address.searchParams.set('demo',edition.demo)}else address.searchParams.set('id',edition.id);
 if(!usesThread(edition.settings))address.searchParams.set('thread','0');
 address.hash=urlFor(state());
 try{
  await navigator.clipboard.writeText(address.href);
  notify('Ссылка скопирована',1750)
 }catch{
  $('address').value=address.href;$('linkSheet').showModal();$('address').select()
 }
}
all('.share').forEach(b=>b.onclick=share);on('closeLink',()=>$('linkSheet').close());
let enginePromise,unavailable=false;
async function engine(){
 if(space||unavailable)return;
 if(!enginePromise)enginePromise=(async()=>{
  try{
   space=studio($('stage'),await geometry(),()=>{dirty=true},frameScale(pageRatio),total,edition.artwork,notify);
   space.finish(papers[edition.settings.paper],edition.settings);
   for(const [n,r] of store)if(r.image&&!r.map&&(!r.print||r.proofs))texture(r,n);
   $('stage').firstElementChild.addEventListener('webglcontextlost',e=>{e.preventDefault();unavailable=true;fallback()});
  }catch(error){console.warn(error);space=null;unavailable=true}
 })();
 await enginePromise;
}
async function navigate(s,replace=false,fromURL=false){
 const skippedCover=firstPage>1&&(s.page||1)<firstPage;
 if(skippedCover)s={...s,page:firstPage};
 resetShow();
 const task=++routeRun;
 const needed=s.mode==='plan'?0:(s.page||1);
 routing=true;auto(false);request++;cacheTask++;busy=false;
 playing=null;dolly=null;drag=null;pointers.clear();pinch=null;
 if($('linkSheet').open)$('linkSheet').close();
 closePanel('tweak');closePanel('help');
 if(s.mode==='plan'){
  if(!initialised)look=initialView(edition.settings).look;
  overview(false,fromURL,s.page,s.individual,s.page>1);
  initialised=true;routing=false;$('loading').hidden=true;
  if(!fromURL||skippedCover)recordRoute(replace||skippedCover);else reflectLocation();
  return;
 }
 const needsGPU=['spine','studio','orbit'].includes(s.mode);
 if(needsGPU&&!space&&!unavailable&&!plan.active())$('loading').hidden=false;
 busy=true;
 try{
  const promises=[];
  if(needsGPU)promises.push(engine().then(()=>space?.ready(s.look??look)));
  const visible=spreadAt(needed,total,split);
  const stack=needsGPU&&visible.some(p=>leafMap.has(p))?shotPages({source:needed,target:needed}):visible;
  for(const p of stack)promises.push(loadPage(p));
  if(needsGPU)promises.push(loadPage(1));
  await Promise.all(promises);
  if(task!==routeRun)return;
  // Keep the selected thumbnails visible until the new print, binding
  // and light are ready. Never flash the previous spread on slow links.
  hidePlan();prePlan=null;
  page=needed;if(s.one!==undefined)one=s.one;
  if(s.focus)focusKey=s.focus;
  if(s.mode==='orbit')angleKey=formations.includes(s.angle)||specialView(s.angle)?'spread':s.angle||'spread';
  look=s.look??look;
  busy=false;
  if(needsGPU&&!space){
   fallback()
  }else{
   setMode(s.mode,true,s.top);
   clearReplaced();
   if(s.mode==='orbit'&&(formations.includes(s.angle)||isDesk(s.angle)))scatterInto(s.angle);
   if(s.mode==='orbit'&&s.angle==='show')playFilm()
  }
 }catch(err){
  if(task!==routeRun)return;
  busy=false;console.error(err);
  if(!initialised||(!space&&physical()&&!plan.active())){showError('Не загрузились страницы. Проверьте соединение или откройте ссылку заново.');return}
  notify('Не удалось загрузить страницу. Проверь подключение и попробуй ещё раз.');
 }finally{
  if(task===routeRun){
   initialised=true;routing=false;busy=false;$('loading').hidden=true;
   if($('error').hidden){if(!fromURL||skippedCover&&location.hash)recordRoute(replace||skippedCover);else reflectLocation()}
  }
 }
}
function followHash(){
 if(!edition)return;
 const start=initialView(edition.settings);
 return navigate(location.hash?parseHash(location.hash,total,false,start.look):start,true,true)
}
window.addEventListener('hashchange',followHash);
// No camera or MediaPipe request before the opt-in here.
function camUI(active){
 const focused=document.activeElement===$('startcam');
 $('cam').hidden=!active;$('startcam').textContent=active?'Выключить камеру':'Включить камеру';
 document.body.classList.toggle('camera-live',active);
 handControls();
 if(active&&compactHands.matches&&focused)$('gesture').focus({preventScroll:true})
}
const hands=window.SdvigHands.create({
 video:$('video'),canvas:$('pose'),
 landmarks(sets,t,aspect){
  if(space?.hands(sets))dirty=true;
  if(sets.length!==1||film||!canGesture()||!physical()||paused){
   if(grip)finishLeaf();
   if(desk.active)desk.hover=0;
   return !!film
  }
  // As palms meet the tracker may return just the nearer hand. Do not
  // let that hand pause the return or swipe the sheets back into flight.
  if(show.active&&show.goal!=='out')return true;
  const hand=sets[0],pose=pinchPose(hand,aspect);
  const x=pose.x*innerWidth,y=pose.y*innerHeight;
  if(desk.active){
   if(grip){
    if(pose.pinch>.57){if(grip.closed)inspectPrint();finishLeaf();return true}
    if(!desk.close&&pose.size>grip.size*1.36)inspectPrint(grip.p);
    if(!desk.close)moveLeaf(grip,x,y);
    return true
   }
   desk.hover=deskReady()&&!desk.close?leader(space.leafAt(x,y)?.page||0):0;
   if(pose.pinch<.30){
    if(desk.close){grip={p:desk.close,size:pose.size,closed:true};return true}
    const leaf=startLeaf(x,y);
    if(leaf)grip={...leaf,size:pose.size};
    return true
   }
   return false
  }
  if(!playing&&!inShow()&&!caseInAir()&&mode!=='spine'&&!reduced){
   const hit=space.hit((1-hand[8].x)*innerWidth,hand[8].y*innerHeight);
   if(hit)wind[hit.side>0?1:0]=.085*hit.u
  }
  return false
 },
 next:()=>handTurn(1),prev:()=>handTurn(-1),
 spread:out=>{if(!canGesture())return;if(out)scatterInto();else collect(false,true)},
 finish:()=>{if(canGesture()&&show.goal!=='closed')finale()},
 zoom:k=>{if(canGesture()&&!paused&&!show.finale)zoomTo(zoom*k)},
 paused:setPause,
 status:(msg,kind)=>{
  $('handstatus').textContent=msg||'Камера выключена';
  $('handstatus').dataset.state=kind;
  if(kind==='off'||kind==='error'){camUI(false);setPause(false)}
  if((kind==='ready'||kind==='tracking')&&hands.active&&$('cam').hidden)camUI(true)
 }
});
let connecting=null;
on('startcam',async()=>{
 if(connecting||hands.active){connecting=null;hands.stop();return}
 const attempt=connecting={};
 $('startcam').textContent='Отменить';
 try{
  const ok=await hands.start();
  if(connecting===attempt&&ok&&$('cam').hidden)camUI(true)
 }catch(e){
  if(connecting!==attempt)return;
  console.error(e);camUI(false);$('handstatus').dataset.state='error';$('handstatus').textContent='Не удалось включить камеру.'
 }finally{if(connecting===attempt)connecting=null}
});
on('freeze',()=>hands.resume());on('stopmini',()=>closePanel('handpanel'));
on('rehearse',async()=>{
 if(compactHands.matches)closePanel('help');
 if(mode!=='orbit')await navigate({mode:'orbit',page,look});
 if(mode==='orbit'&&!document.body.classList.contains('clean'))clean()
});
const surface=$('touch'),pointers=new Map(),wheelTurn=wheelTurns();
let drag=null,pinch=null,lastTap=0;
function touches(){
 const [a,b]=Array.from(pointers.values());
 return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}
}
function cancelDrag(){
 clearProbe();
 if(desk.held||desk.scrubbing||desk.preview!=null)finishLeaf();
 if(playing?.held){playing=null;sync()}
 drag=null;pinch=null;pointers.clear();surface.style.cursor=''
}
function motion(d,x,y){
 const dx=x-d.x,dy=y-d.y;
 return d.hit?paperMotion(dx,dy,d.hit.axis):{across:dx,down:dy}
}
surface.oncontextmenu=e=>e.preventDefault();
surface.onpointerdown=e=>{
 if(film)return;
 if(show.finale){if(show.goal==='closed')gather();return}
 if(paused||busy||routing||playing&&!playing.held)return;
 const x=e.clientX,y=e.clientY;
 settleCamera();
 surface.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x,y});
 if(pointers.size===2){
  if(desk.held||desk.scrubbing||desk.preview!=null)finishLeaf();
  if(playing?.held){playing=null;sync()}
  pinch=touches();drag=null;lastTap=0;return
 }
 if(pointers.size!==1)return;
 const cover=mode==='spine'&&focusKey==='top'||caseInAir();
 const hit=physical()&&!inField()&&(mode!=='spine'||cover)?space.hit(x,y,cover,e.pointerType==='touch'?14:7):null;
 // Above fit, a one-finger drag reads a detail without changing spreads.
 const detail=desk.active&&!!desk.close&&framing.zoom>1.015;
 const pan=e.button===2||e.shiftKey||e.button===1||detail;
 const orbit=physical()&&(e.altKey||rotateMode);
 let type='orbit';
 if(pan||!physical())type='pan';
 else if(!orbit&&hit)type=cover?(caseInAir()?'orbit':'cover'):'paper';
 else if(!orbit&&zoom>=1.55&&mode!=='orbit')type='pan';
 if(mode==='orbit')spin(false);
 const now=performance.now();
 drag={id:e.pointerId,x,y,lastX:x,lastY:y,pan,detail,sample:now,distance:0,speed:0,
  threshold:e.pointerType==='touch'?7:4,type,hit,moved:false};
 if(desk.browsing&&!pan&&deskReady())drag.leaf=beginBrowse(x,y,desk.close||space.leafAt(x,y)?.page);
 else if(desk.active&&!pan)drag.leaf=startLeaf(x,y);
 else if(inField()&&!pan&&frame.expanded===1&&show.goal==='out'){
  drag.print=space.leafAt(x,y)?.facing;
  clearProbe()
 }
 if(type==='paper'||type==='cover')auto(false)
};
function movePointer(e){
 if(paused||film)return;
 const x=e.clientX,y=e.clientY;
 if(!pointers.has(e.pointerId)){
  if(deskReady()&&!desk.close&&!grip){
   desk.hover=leader(space.leafAt(x,y)?.page||0);
   surface.style.cursor=desk.hover?'pointer':'grab';dirty=true;return
  }
  if(!desk.active&&inField()&&frame.expanded===1&&show.goal==='out'&&e.pointerType!=='touch'){
   probe={x,y,ms:probe?.ms??42};return
  }
  if(physical()&&!playing&&e.pointerType==='mouse'){
   const cover=mode==='spine'&&focusKey==='top'||caseInAir();
   const h=!inShow()&&!rotateMode&&!e.altKey&&(mode!=='spine'||cover)?space.hit(x,y,cover):null;
   surface.style.cursor=e.shiftKey?'move':!h?'grab':!cover&&dogear(h)?
    (h.side*(h.v-.5)>0?'nesw-resize':'nwse-resize'):cover||h.u>.75?'pointer':'ew-resize'
  }return
 }
 pointers.set(e.pointerId,{x,y});
 if(pointers.size===2&&pinch){
  const p=touches();zoomTo(zoom*p.d/Math.max(1,pinch.d),p.x,p.y);
  if(inField()){framing.panX+=p.x-pinch.x;framing.panY+=p.y-pinch.y}
  else{panX+=p.x-pinch.x;panY+=p.y-pinch.y}
  pinch=p;dirty=true;return
 }
 const d=drag;if(!d||e.pointerId!==d.id)return;
 const dx=x-d.x,dy=y-d.y;
 if(!d.moved&&Math.hypot(dx,dy)<d.threshold)return;
 const {across,down}=motion(d,x,y);
 if(!d.moved){
  lastTap=0;
  if(d.print&&show.goal==='out'&&!desk.active&&!e.altKey){
   const wave=show.target==='wave'&&frame.weights[2]===1,tunnel=show.target==='tunnel'&&frame.weights[1]===1;
   const vertical=tunnel||innerWidth/innerHeight<.88;
   if((wave||tunnel)&&(vertical?Math.abs(dy)>=Math.abs(dx):Math.abs(dx)>=Math.abs(dy))){
    d.seeking={start:wave?frame.clock:frame.travel,vertical,span:wave?9.52:Math.PI/.236}
   }
  }
  if(d.type==='paper'){
   d.type=paperGesture(d.hit,dx,dy);
   if(d.type==='fold'){
    audio.play('fold',d.hit.side*.7);
    activeCorner=(d.hit.side<0?'L':'R')+(d.hit.v>.5?'T':'B');reflectCorner();d.start=amount('fold')
   }else if(d.type==='flip'){
    d.dir=across<0?1:-1;
    d.span=Math.max(100,Math.min(d.hit.axis.span,innerWidth*1.2));
    d.target=next(d.dir);
    if(valid(d.target)&&!turnReady(d.target)){
     // Retain the latest pointer distance even if the next print is cold.
     Promise.all(ids(d.target).filter(valid).map(loadPage)).then(()=>{
      if(drag===d&&!busy)pullSheet(d)
     }).catch(()=>{})
    }
   }
  }else if(d.type==='orbit'&&topDown){topDown=false;cameraButtons();recordRoute(true)}
 }
 d.moved=true;
 if(inField()){
  if(d.seeking){
   const a=d.seeking;
   show.seek(a.start+a.span*(a.vertical?-dy/innerHeight:dx/innerWidth));
   frame=show.tick(0);surface.style.cursor='grabbing'
  }else if(d.leaf)moveLeaf(d.leaf,x,y);
  else if(d.pan||desk.active){reframe=null;framing.panX+=x-d.lastX;framing.panY+=y-d.lastY}
  else{
   framing.ry+=(x-d.lastX)*.004;
   framing.rx+=(y-d.lastY)*.004
  }
  dirty=true
 }else if(d.type==='riffle'){
  d.steps=Math.min(9,Math.floor(Math.abs(down)/21));
  if(!reduced)wind[d.hit.side>0?1:0]=.135
 }else if(d.type==='fold'){
  const a=-d.hit.side*across+(d.hit.v>.5?1:-1)*down;
  foldTo(d.start+a/Math.max(58,d.hit.axis.span*.245))
 }else if(d.type==='flip'){
  const now=performance.now(),dist=-across*d.dir;
  if(dist!==d.distance){
   const dt=Math.max(8,now-d.sample);
   d.speed=(dist-d.distance)/dt;
   d.sample=now;d.distance=dist
  }
  // Generate geometry once per display frame, including on fast pens.
  d.pending=true;surface.style.cursor='grabbing'
 }else if(d.type==='pan'){
  if(!d.hit||d.pan||zoom>1.01){
   panX+=x-d.lastX;panY+=y-d.lastY;dirty=true
  }
 }else if(d.type==='orbit'){
  if(!reduced){
   const gust=Math.min(.09,.0027*Math.hypot(x-d.lastX,y-d.lastY));
   wind[x>d.lastX?0:1]=gust
  }
  flight=false;yaw-=(x-d.lastX)*.007;
  tilt=mode==='orbit'?tilt+(y-d.lastY)*.006:clamp(tilt+(y-d.lastY)*.006,0,1.374);dirty=true
 }
 d.lastX=x;d.lastY=y
}
surface.onpointermove=movePointer;
surface.onpointerleave=()=>{clearProbe();if(!desk.held&&desk.hover){desk.hover=0;surface.style.cursor='';dirty=true}};
function endDrag(e,abort=false){
 if(!pointers.has(e.pointerId))return;
 const d=drag;
 if(!abort&&d&&d.id===e.pointerId&&(e.clientX!==d.lastX||e.clientY!==d.lastY))movePointer(e);
 pointers.delete(e.pointerId);if(pointers.size<2)pinch=null;
 if(!d||e.pointerId!==d.id)return;
 drag=null;surface.style.cursor='';
 if(d.seeking){
  if(abort){show.seek(d.seeking.start);frame=show.tick(0);dirty=true}
  return
 }
 if(desk.active){
  if(d.detail&&!d.moved&&!abort){frameMove(neutralFrame);return}
  if(d.leaf?.browse){endBrowse(d,e,abort);return}
  if(abort&&d.leaf){
   const a=desk.leaf(d.leaf.p);a.dx=d.leaf.ox;a.dy=d.leaf.oy
  }
  if(d.leaf)finishLeaf();
  if(!d.moved&&!abort&&!d.pan&&(desk.close||d.leaf))inspectPrint(d.leaf?.p);
  return
 }
 if(d.print&&!abort&&!d.moved&&inField()){examineFlyingLeaf(d.print);return}
 if(d.type==='riffle'){
  if(!abort&&d.steps){riffle=d.steps*d.hit.side;audio.play('brush',d.hit.side*.53)}
  return
 }
 if(d.type==='fold'){
  const v=amount('fold');
  const to=abort?d.start:v<.34?0:v*.82;
  if(reduced)foldTo(to);else relax={p:cornerPage(),from:v,to,ms:0};
  return
 }
 const dx=e.clientX-d.x,dy=e.clientY-d.y;
 const swipe=Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.3;
 if(d.type==='flip'){
  const speed=performance.now()-d.sample<100?d.speed:0;
  const finish=!abort&&!paused&&valid(d.target)&&commitPull(d.distance,d.span,speed);
  if(!abort&&d.pending&&!paused)pullSheet(d);
  if(playing?.held){
   const a=playing;
   if(abort||paused||(!finish&&a.progress===0)){playing=null;sync();return}
   a.held=false;a.start=a.progress;a.finish=finish?1:0;
   a.duration=135+Math.abs(a.finish-a.progress)*(finish?465:370);
  }else if(finish)turn(d.dir);
  return
 }
 if(abort||paused)return;
 if(d.type==='cover'&&(!d.moved||swipe)){openFromCover();return}
 if(d.type==='paper'){
  if(dogear(d.hit)){
   audio.play('fold',d.hit.side*.65);
   activeCorner=(d.hit.side<0?'L':'R')+(d.hit.v>.5?'T':'B');reflectCorner();
   foldTo(amount('fold')>.4?0:.77);return
  }
  if(d.hit.u>.75){turn(d.hit.side);return}
 }
 if(!physical()&&zoom<=1&&swipe){
  panX=panY=0;dirty=true;turn(dx<0?1:-1);return
 }
 if(d.moved)return;
 const t=performance.now();
 if(lastTap&&t-lastTap<340){
  lastTap=0;
  if(inField()){
   if(framing.zoom>1.01)frameReset();else frameZoom(2.1,e.clientX,e.clientY)
  }else if(zoom>1.01){zoomTo(1)}else zoomTo(2.05,e.clientX,e.clientY);
  return
 }
 lastTap=t;
 if(!physical()&&zoom<=1&&(d.x<innerWidth*.18||d.x>innerWidth*.82))turn(d.x<innerWidth/2?-1:1)
}
surface.onpointerup=e=>endDrag(e);
surface.onpointercancel=surface.onlostpointercapture=e=>endDrag(e,true);
window.addEventListener('blur',cancelDrag);
let wheelDistance=0,wheelStamp=0;
surface.addEventListener('wheel',e=>{
 e.preventDefault();if(film||paused||drag||pinch||routing||show.finale)return;
 const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;
 if(desk.active&&desk.close&&framing.zoom>1.015&&!e.ctrlKey&&!e.metaKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){
  reframe=null;framing.panX-=e.deltaX*unit;framing.panY-=e.deltaY*unit;dirty=true;return
 }
 if(desk.browsing&&!desk.close&&!e.ctrlKey&&!e.metaKey){
  const now=performance.now(),delta=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*unit;
  if(now-wheelStamp>180||delta*wheelDistance<0)wheelDistance=0;
  wheelStamp=now;wheelDistance+=clamp(delta,-104,104);
  const step=Math.trunc(wheelDistance/64);
  if(step){wheelDistance-=64*step;browseTo(desk.index+step)}
  return
 }
 if(!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.25){
  const dir=wheelTurn(e.deltaX*unit,performance.now());
  if(dir)turn(dir);
  return
 }
 if(!playing)zoomTo(zoom*Math.exp(clamp(-e.deltaY*unit*(e.ctrlKey?.009:.0015),-.4,.4)),e.clientX,e.clientY)
},{passive:false});
window.addEventListener('resize',()=>{space?.resize();dirty=true});
window.addEventListener('keydown',e=>{if($('linkSheet').open||routing||!initialised)return;
 if(film){
  if([' ','Escape','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();
  if(e.key==='Escape')leaveFilm();
  else if(e.key===' ')$('pause40').click();
  else if(e.key==='ArrowRight')stepCue(1);
  else if(e.key==='ArrowLeft')stepCue(-1);
  return
 }
 if(e.key==='Escape'){
  if(!$('thumbs').hidden)closeGallery();
  else if(compactHands.matches&&!$('help').hidden)closePanel('help');
  else if(!$('lightMenu').hidden)lightMenu(false);
  else if(desk.close)inspectPrint();
  else if(show.goal==='closed'||inField())gather();
  else if(document.body.classList.contains('clean'))clean();
  else Object.keys(panels).forEach(closePanel);
  return
 }
 const k=e.key.toLowerCase();
 const sheetKey=desk.active&&['f','а','enter',' '].includes(k);
 const sliderShortcut=desk.browsing&&(
  e.target===$('browseScrub')&&(sheetKey||['arrowleft','arrowright','pageup','pagedown','home','end'].includes(k))
  ||e.target===$('shapeAmount')&&sheetKey);
 if((e.key===' '&&e.target?.tagName==='BUTTON'&&!inShow())||(!sliderShortcut&&['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))||e.target?.isContentEditable||!$('thumbs').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
 if(sheetKey){
  e.preventDefault();
  if(e.repeat)return;
  if(k==='enter')openPrint();else if(k===' ')inspectPrint();else flipPrint();
  return
 }
 if(physical()&&(e.code==='KeyC'||k==='c'||k==='с'||e.code==='KeyX'||k==='x'||k==='ч')){
  e.preventDefault();
  if(!e.repeat){
   if(e.code==='KeyC'||k==='c'||k==='с')finale();
   else toggleScatter()
  }
  return
 }
 if(show.finale){if(show.goal==='closed'&&!e.repeat)gather();return}
 if(['arrowleft','arrowright','pageup','pagedown',' ','home','end'].includes(k))e.preventDefault();
 if(mode==='spine'&&(k===' '||k==='enter')){openFromCover();return}
 if(k==='arrowright'||k==='pagedown')turn(1);
 else if(k==='arrowleft'||k==='pageup')turn(-1);
 else if(k==='home'){if(desk.active)browseTo(1);else go(1,false)}
 else if(k==='end'){if(desk.active)browseTo(desk.count);else go(total,false)}
 else if(k===' ')$(inField()?'motion':'play').click();
 else if(k==='0'){topDown=false;resetCamera();if(mode==='studio')recordRoute(true)}
 else if(k==='t'||k==='е')overhead();
 else if(k==='='||k==='+')zoomTo(zoom*1.23);
 else if(k==='-')zoomTo(zoom/1.23);
 else if(k==='h'||k==='р')clean();
 else if(k==='g'||k==='п')overview();
 else if(/^[1-8]$/.test(k)&&physical()){shade(+k-1,false);recordRoute()}
});

function showError(message){
 track(0);
 $('loading').hidden=true;
 $('error').querySelector('p').textContent=message;
 $('error').hidden=false;
 $('retry').onclick=()=>location.reload()
}
function identify(){
 const {title,author,settings}=edition;
 $('bookTitle').textContent=$('edition').textContent=title;
 $('brand').title=[title,author].filter(Boolean).join(' · ');
 $('byline').textContent=author;
 $('byline').hidden=!author;
 $('stockName').textContent=papers[settings.paper].label+' · '+settings.design.weight+' г/м²';
 const length=duration(settings.design.scenes)||40;
 const label=timecode(length,true);
 const launch=$('play40');launch.title='Показ · '+label;launch.setAttribute('aria-label',launch.title);
 if(launch.lastChild?.nodeType===3)launch.lastChild.nodeValue='Показ '+label;
 $('linkHint').hidden=edition.preview;
 $('loading').firstElementChild.textContent=title
}
// A thumbnail is an actual 3D frame. Load ink outside the draw section,
// then render and restore the active camera before the browser can paint.
let thumbnailJob=0;
const thumbnailCache=new Map();
async function thumbnails(request){
 const job=++thumbnailJob;
 if(!request?.token||recording||!edition?.preview)return;
 const cancelled=()=>job!==thumbnailJob||recording||film&&!film.paused||!!film?.editing;
 const d=edition.settings.design;
 if(!d.scenes.length)return;
 await engine();if(!space||cancelled())return;
 const run=movie(d.scenes,spreadSequence(planRows(total,false,split)));
 const style=JSON.stringify({...edition.settings,design:{...d,scenes:null}});
 for(let i=0;i<d.scenes.length;i++){
  if(cancelled())return;
  const shot=run.evaluate(run.times[i]+d.scenes[i].seconds*.5);
  const key=style+JSON.stringify([run.times[i],d.scenes[i-1],d.scenes[i]]);
  try{
   if(!thumbnailCache.has(key)){
    if(needsField(shot.s)&&!await mountProofs())continue;
    const required=shotPages(shot),extra=required.filter(p=>!store.has(p));
    await Promise.all([space.ready(shot.s.light),...required.map(loadPage)]);
    if(cancelled()||!space)return;
    const prev=page;
    try{
     space.light(shot.s.light,1.05);space.output(352,198);
     arrangeTurn(shot);paintShot(shot,run.times[i]+shot.s.seconds*.5,null);
     thumbnailCache.set(key,space.canvas.toDataURL('image/webp',.84));
     if(thumbnailCache.size>64)thumbnailCache.delete(thumbnailCache.keys().next().value)
    }finally{
     page=prev;space.output();
     if(film?.shot){
      space.light(film.shot.s.light,1.05);arrangeTurn(film.shot);directRender()
     }else{
      space.light(look,amount('exposure'));sync();if(physical())transform()
     }
     const persist=new Set([1,...spreadAt(page,total,split),...(film?.shot?shotPages(film.shot):[])]);
     if(!busy&&!playing)for(const p of extra)if(!persist.has(p)&&Math.abs(p-page)>4)release(p);
     dirty=true
    }
    await new Promise(resolve=>requestAnimationFrame(resolve))
   }
   if(cancelled())return;
   parent.postMessage({type:'sdvig-thumb',token:request.token,index:i,url:thumbnailCache.get(key)},location.origin)
  }catch(e){console.warn('Превью сцены',e)}
 }
}
let previewChange=0,authorGuides,capturing;
function guideCommand(mode){
 if(!edition.preview||!space)return;
 if(mode?.action==='snapshot'){
  // Capture the reference at the same aspect as the live half. Restoring
  // synchronously avoids ever showing a stretched intermediate canvas.
  const w=Math.round(innerWidth*(mode.vertical?1:.5)),h=Math.round(innerHeight*(mode.vertical?.5:1));
  const scale=Math.min(2,devicePixelRatio||1);
  document.body.classList.add('studio-clean');
  try{
   space.output(Math.round(w*scale),Math.round(h*scale));transform();
   parent.postMessage({type:'sdvig-reference',url:space.canvas.toDataURL('image/webp',.94)},location.origin)
  }finally{space.output();document.body.classList.remove('studio-clean');dirty=true}
  return
 }
 if(!['lights','select',''].includes(mode))return;
 authorGuides??=guides(()=>space,()=>edition.settings,(data,live)=>{
  if(live){
   space.lamps(data);dirty=true
  }else parent.postMessage({type:'sdvig-adjust',data},location.origin)
 });
 authorGuides.show(mode)
}
async function captureReference(options){
 // If the user switches style B as the last PDF sheets of A arrive, keep
 // those edits queued until this single frame has been rendered.
 const started=performance.now();
 try{
  while(routing||busy||requestedForm||film?.loading){
   if(performance.now()-started>30000)throw Error('Не удалось подготовить развороты для сравнения.');
   await new Promise(resolve=>setTimeout(resolve,30))
  }
  if(!physical()||!space)throw Error('Открой 3D-вид для сравнения.');
  if(recording)throw Error('Дождись завершения экспорта.');
  await space.ready(film?.shot?.s.light??look);
  guideCommand(options)
 }catch(e){
  notify(e.message||'Не удалось зафиксировать вариант.');
  parent.postMessage({type:'sdvig-reference',url:null},location.origin)
 }
}
async function analyseEdition(token){
 let metrics=[];
 try{
  await engine();
  if(space&&await mountProofs()){
   const job=reel;
   if(job?.proofs){
    job.analysis??=inspectProofs(job.proofs,()=>job===reel);
    metrics=await job.analysis
   }
  }
 }catch{/* Page order also works for an unreadable proof. */}
 parent.postMessage({type:'sdvig-analysis',token,metrics},location.origin)
}
async function preview(event){
 if(event.source!==window.parent||event.origin!==location.origin)return;
 if(capturing&&event.data?.cmd!=='cancel-export')await capturing;
 if(event.data?.type==='sdvig-guides'&&event.data.data?.action==='snapshot'&&edition?.preview){
  capturing=captureReference(event.data.data).finally(()=>{capturing=null});return capturing
 }
 if(event.data?.type==='sdvig-guides'&&edition?.preview)return guideCommand(event.data.data);
 if(event.data?.type==='sdvig-analyse'&&edition?.preview)return analyseEdition(event.data.data?.token);
 if(event.data?.type==='sdvig-thumbnails'&&edition?.preview)return thumbnails(event.data.data);
 if(event.data?.type==='sdvig-clean'&&edition?.preview){document.body.classList.toggle('studio-clean',!!event.data.value);dirty=true;return}
 if(event.data?.type==='sdvig-move'&&edition?.preview)return rigCommand(event.data.data);
 if(event.data?.type!=='sdvig-preview')return;
 if(recording&&event.data.cmd==='cancel-export'){recording.userCancel=true;recording.cancel=true;return}
 if(recording&&event.data.cmd!=='export'){
  if(!event.data.cmd&&event.data.destination==null){
   const pending=leafSettings({...edition.settings,...event.data.settings},split,total);
   if(JSON.stringify(pending)===JSON.stringify(edition.settings))return
  }
  recording.cancel=true;recording.userCancel=false
 }
 const {title,author,settings,destination:n}=event.data;
 if(authorGuides?.active&&(n!=null||event.data.cmd&&event.data.cmd!=='guides'))authorGuides.show('');
 const prev=edition.settings;
 if(typeof title==='string')edition.title=title.trim()||'Без названия';
 if(typeof author==='string')edition.author=author.trim();
 const next=edition.settings=leafSettings({...prev,...settings},split,total);
 identify();
 const d=next.design;
 if(film&&JSON.stringify(d)!==JSON.stringify(prev.design)&&event.data.cmd!=='pause'){
  if(film.editing&&d.scenes[film.editing.index]){
   film.custom=movie(d.scenes,spreadSequence(planRows(total,false,split)));
   film.duration=film.custom.duration;
   if(!film.loading&&film.shot)film.shot=film.custom.evaluate(film.t)
  }else endScreen()
 }
 const leafChange=JSON.stringify(d.leaves)!==JSON.stringify(prev.design.leaves);
 if(leafChange){
  const before=leafMap;
  leafMap=leafOptions(d,split,total);
  for(const [p,rec] of store)if(rec.map&&(before.has(p)||leafMap.has(p)))stockTexture(rec,p)
 }
 if(d.forces.paper&&d.forces.settle&&(!prev.design.forces.paper||!prev.design.forces.settle)&&show.active&&!desk.active&&!film){show.relaunch();frame=show.tick(0);showUI()}
 const editPhysical=['weight','wear','ribbon','ribbonColor','finish','strength','media','lamps','key','rim','skin','fiber','diffusion','scatter','placed','inertia','fanCount','threadVisible','forces','path','stage','build'].some(k=>JSON.stringify(d[k])!==JSON.stringify(prev.design[k]));
 if(leafChange||editPhysical||['paper','binding','bindingType','thread'].some(k=>next[k]!==prev[k])){space?.finish(papers[next.paper],next);if(physical()&&space)sync()}
 detailButtons();
 if(next.light!==prev.light)shade(initialView(next).look,false);
 // Compare bindings without moving a manually framed camera or leaving
 // the end-on view. A flat preview must enter the 3D model first.
 const compare=n===-3;
 const jump=compare?(!['studio','spine'].includes(mode)||plan.active()||busy||playing):Number.isInteger(n)&&n>=-2&&n<=total&&
  (n<=0||!['studio','read'].includes(mode)||routing||plan.active()||busy||playing||!ids(page).includes(n));
 const selection=next.vellum.join()!==prev.vellum.join();
 const density=(d.diffusion!==prev.design.diffusion||next.translucency!==prev.translucency||next.vellumInk!==prev.vellumInk)&&next.vellum.length;
 if(selection||density){
  if(reel){reel=null;space?.unmount()}
  for(const [p,rec] of store){
   if(selection&&(next.vellum.includes(p)||prev.vellum.includes(p))){
    if(p===1||ids(page).includes(p))replacePage(p);else release(p);
   }else if(density&&rec.film&&rec.proofs){
    impression(rec.print,rec.proofs,next,rec.image,rec.film);
    if(rec.map){stockTexture(rec,p);rec.map.needsUpdate=true;rec.map.userData.raw.needsUpdate=true;rec.map.userData.raw.userData.transmission=next.translucency/100}
   }
  }
 }
 if(jump){
  previewChange++;
  if(n===-2)return navigate({mode:'studio',page:page===1&&total>1?2:page,one:false,look},true);
  return navigate(n>0?{mode:mode==='read'?'read':'studio',page:n,one:false,look}:{mode:'spine',page,look,focus:n===-1?'head':'seam'},true)
 }
 if(selection||density){
  if(plan.active()||inShow()||routing||busy||playing){
   if(next.view===prev.view&&next.start===prev.start)return navigate(state(),true);
  }else if(selection){
   const rev=++previewChange;
   const pending=[...new Set([...spreadAt(page,total,split),1])];
   try{await Promise.all(pending.map(loadPage))}
   catch{notify('Не удалось показать кальку. Проверь подключение.');return}
   if(rev!==previewChange)return;
   if(mode==='read')renderFlat();else sync();
   clearReplaced();
   warm()
  }else if(physical())sync();
  dirty=true
 }
 // Attribute changes may arrive while a different spread is loading.
 // Apply the latest light after the navigation settles, without a new pose.
 if(!event.data.cmd&&(next.start!==prev.start||next.view!==prev.view)){
  const change=++previewChange;
  await navigate(initialView(next),true);
  if(change!==previewChange)return;
  if(next.light!==edition.settings.light)shade(initialView(edition.settings).look,false)
 }
 if(event.data.cmd){await authorAction(event.data.cmd,event.data.data);return}
 if(!routing)reflectLocation()
}
async function authorAction(cmd,n){
 if(cmd==='export')return exportFilm(n);
 if(cmd==='grab'){
  if(!film?.custom||!film.shot||film.loading||!edition.preview)return;
  film.paused=true;filmUI();
  const {s,index}=film.shot;
  const at=clamp((film.t-film.custom.times[index])/s.seconds,0,1);
  parent.postMessage({type:'sdvig-moment',index,at},location.origin);return
 }
 if(cmd==='scrub'){
  if(!Number.isInteger(n?.index)||!edition.settings.design.scenes[n.index])return;
  if(!film?.custom||film.editing||film.shot?.index!==n.index)await directAction('cue',n.index);
  if(film?.custom){film.paused=true;customFrame(film.custom.times[n.index]+clamp(n.at,0,.999999)*edition.settings.design.scenes[n.index].seconds)}
  return
 }
 if(cmd==='drop'){
  if(!show.active||film||desk.active)await navigate({mode:'orbit',page,look,angle:'wave'},true);
  show.relaunch();frame=show.tick(0);showUI();dirty=true;return
 }
 if(cmd==='layout'){
  if(n!=='book'&&!formations.includes(n)&&!isDesk(n))return;
  authorGuides?.show('');
  if(film)endScreen();
  // Load the target in one navigation. Reporting an intermediate bound
  // spread unmounts the path editor while the first stroke is starting.
  if(mode!=='orbit'||plan.active()||busy||routing||playing){
   return navigate({mode:'orbit',page,look,angle:n==='book'?'spread':n},true)
  }
  if(n==='book'){gather();recordRoute(true);return}
  return scatterInto(n)
 }
 if(cmd==='macro'){
  if(film)leaveFilm();
  if(n==='thread')return navigate({mode:'spine',page,look,focus:'macro'},true);
  await navigate({mode:'studio',page:page===1&&total>1?2:page,look,one:false},true);
  if(space){topDown=true;tilt=.25;yaw=0;zoom=8;panX=-1.05*innerHeight*zoom/5.4;panY=0;dirty=true;$('zoom').textContent='800%'}
  return
 }
 if(cmd==='rig')return rigCommand(n);
 if(cmd==='play'||cmd==='from'||cmd==='cue'||cmd==='stop'||cmd==='pause')return directAction(cmd,n);
 if(film)leaveFilm();
 if(cmd==='capture'){
  if(mode!=='studio'){notify('Сначала открой ракурс разворота');return}
  window.parent.postMessage({type:'sdvig-camera',index:n,camera:{yaw,tilt,zoom,x:panX/innerWidth,y:panY/innerHeight}},location.origin);
  return
 }
 if(cmd==='frame'||cmd==='wing'){
  if(mode!=='studio'||!ids(page).includes(n)||cmd==='frame')await navigate({mode:'studio',page:n,one:false,look},true);
  if(cmd==='wing')space?.extras.wing(leafMap.get(n)?.page);
  return
 }
 if(cmd==='edge'){
  await navigate({mode:'spine',page,look,focus:'case'},true);
  dolly=null;yaw=1.28;tilt=1.22;zoom=1.13;dirty=true;return
 }
 if(cmd==='endpaper'){
  await navigate({mode:'studio',page:n,one:false,look},true);
  endpaper=n;sync();detailButtons();return
 }
 if(cmd==='jacket'&&mode==='spine'){$('unwrap').click();return}
 const focus=cmd==='back'?'back':cmd==='spine'?'seam':'case';
 await navigate({mode:'spine',page,look,focus},true);
 if(cmd==='jacket')$('unwrap').click();
}
function setupSewing(){
 // Viewers can hide an existing seam locally. They cannot introduce
 // one if this binding has none or the author made a threadless edition.
 if(edition.preview||!usesThread(edition.settings))return;
 $('stitchChoice').hidden=false;
 function toggle(on){
  edition.settings.design.threadVisible=on;
  select('[data-sewing]','sewing',+on);
  if(space){space.finish(papers[edition.settings.paper],edition.settings);if(physical())sync()}
  dirty=true
 }
 toggle(new URLSearchParams(location.search).get('thread')!=='0');
 for(const button of all('[data-sewing]'))button.onclick=()=>toggle(button.dataset.sewing==='1')
}
async function init(){
 try{
  edition=await publication(new URLSearchParams(location.search));
  if(edition.settings.bindingType==='open')range('curve',0);
  ({total,source,split,firstPage=1}=edition);setupSewing();
  document.body.classList.toggle('editing',!!edition.preview);
  const chrome=!edition.preview&&playerOptions(new URLSearchParams(location.search));
  if(chrome){
   document.body.dataset.player=chrome.skin;
   if(chrome.accent){
    const brightness=new T.Vector3(...new T.Color(chrome.accent).toArray()).dot(new T.Vector3(.2126,.7152,.0722));
    document.body.style.setProperty('--player-accent',chrome.accent);
    document.body.style.setProperty('--player-ink',brightness>.179?'#101012':'#fff')
   }
  }
  leafMap=leafOptions(edition.settings.design,split,total);
  edition.trim=await paperSize(edition);
  pageRatio=edition.trim.w/edition.trim.h;
  document.documentElement.style.setProperty('--trim',String(pageRatio));
  $('pageSize').textContent=trimLabel(edition.trim);
  track=readingTime(edition);
  identify();
  await followHash();
  if(edition.hideMenu||chrome?.hideMenu)document.body.classList.add('clean');
  if(!$('error').hidden)return;
  requestAnimationFrame(tick);
  if(edition.preview&&window.parent!==window){
   window.addEventListener('message',preview);
   addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&['KeyK','KeyZ'].includes(e.code)||e.code==='Escape'){
     if(e.code!=='Escape')e.preventDefault();
     parent.postMessage({type:'sdvig-shortcut',code:e.code,shift:e.shiftKey},location.origin)
    }
   },true);
   window.parent.postMessage({type:'sdvig-ready',trim:edition.trim},location.origin)
  }
 }catch(e){
  console.warn(e);
  showError(e.name==='PublicationError'?e.message:'Проверьте соединение и повторите попытку.')
 }
}
init();
