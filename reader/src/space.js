import {inspectPdf,sourceLayer,folioAt,leftSlot,adjacent} from './pdf-layout.mjs';
import {parseHash,hashFor,spreadAt,planRows,names,chapters} from './routes.mjs';
import {paperMotion,paperGesture,pullProgress,commitPull,wheelTurns,dogear} from './gestures.mjs';
import {flatplan} from './plan.js';
import * as T from 'three';
import {studio,looks,sets} from './studio.js';
import {backOf,isDesk,isBrowse,leafNumber,specialView,lightTable,pinchPose,score,cues,bindingCamera,spreadSequence} from './direction.mjs';
import {foley} from './foley.mjs';
import {formations,timeline,ease,shortArc} from './performance.mjs';
import {proofSet} from './proofs.js';
import {limitDetail} from './browse.mjs';
import {aspect as pageRatio,defaults,fitPrint,printScale} from './stock.mjs';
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
 if('DecompressionStream' in window){
  try{return await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).json()}catch(e){console.info('gzip fallback')}
 }
 await injectScript('viewer/zip.js');
 return JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await blob.arrayBuffer()))))
}
function data(id){const n=$(id),v=JSON.parse(n.textContent);n.remove();return v}
const pages=data('prints'),photos=data('photos'),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const mobile=()=>innerWidth<680&&innerHeight>innerWidth;
let space=null,mode='studio',look=1,source=null,split=false,total=pages.length,page=114,one=mobile(),zoom=1,panX=0,panY=0,yaw=.31,tilt=.54,dirty=true,paused=false,autoplay=false,elapsed=0,playing=null,activeCorner='RB',flight=true;
let revision=0,request=0,busy=false,flash,helpTimer,customName='',tempDoc=null,tempLayout=null,format='single',openRequest=0;
const dogears=new Map(),store=new Map(),foldOf=p=>dogears.get(p)||{amount:0,upper:false};
const physical=()=>mode==='studio'||mode==='orbit'||mode==='spine',single=()=>mode==='read'&&one;
const first=p=>leftSlot(split,p),folio=slot=>folioAt(split,slot),valid=p=>p>=1&&p<=total;
const ids=p=>single()?[p]:[folio(first(p)),folio(first(p)+1)];
const views={case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}};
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
 select('[data-form]','form',selected==='glass'?'table':selected);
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
 job.ready=proofSet({pages,total,source,split,fit,current:()=>reel===job,progress:(n,length)=>{
  job.count=n;if(requestedForm)$('motion').textContent=n+' / '+length;
  if(film?.loading)$('time40').textContent=n+' / '+length
 }}).then(result=>{
  if(!result||reel!==job)return false;
  job.sequence=spreadSequence(result.rows);
  space.mount(result.rows,result.images,Array.from({length:total+1},(_,n)=>backOf(n,total,split)));
  return true
 }).catch(e=>{
  if(reel===job){reel=null;console.warn('Разлёт',e)}
  return false
 });
 return job.ready
}
function prepareStage(unbind=false){
 if(!space||!physical()||busy||playing||plan.active()||!$('import').hidden)return false;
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
function gather(close=false){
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
 requestedForm=null;show.gather(close);
 if(!show.active){returning=null;desk.reset()}
 audio.play(show.active?'sweep':'seam',.24);
 frame=show.tick(0);showUI();recordRoute(true)
}
function collect(close=false){
 if(desk.active||desk.selected&&show.goal==='out'&&!requestedForm)openPrint(close);
 else gather(close)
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
 return !film&&!routing&&$('thumbs').hidden&&!$('movie').open&&!$('linkSheet').open&&$('import').hidden&&!document.hidden
}
on('scatter',()=>scatterInto());on('gather',()=>collect());
on('backForm',()=>adjacentForm(-1));on('nextForm',()=>adjacentForm(1));
on('curtain',finale);
on('motion',()=>{if(paused)hands.resume();show.pause();showUI()});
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
async function openPrint(close=false){
 if(!desk.selected||busy||show.goal!=='out')return;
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
  page=n;opening=0;busy=false;present();gather(close)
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
 const saved={key:show.target,clock:frame.clock,travel:frame.travel,moving:show.moving,view:{...framing}};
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
on('fpTable',()=>navigate({mode:'orbit',page:plan.page,angle:'table',look:1}));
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
  button.title=audio.active?'Выключить звук бумаги':'Включить звук бумаги';
  button.setAttribute('aria-label',button.title);
  button.onclick=async()=>{try{await audio.toggle();updateAudio()}catch{notify('Браузер не разрешил воспроизвести звук.')}}
 }
}
updateAudio();

// The seven cues are evaluated from a single clock. Seeking or dropping
// a frame never loses the chosen page or queues a turn after a cut.
function filmUI(){
 $('pause40').innerHTML=icon(film.paused?'play':'pause');
 $('pause40').title=film.t===40?'Повторить показ':film.paused?'Продолжить':'Пауза';
 $('pause40').setAttribute('aria-label',$('pause40').title);
 $('direct').classList.toggle('retain',film.paused||film.loading);
 $('time40').textContent=film.loading?'… / 40':String(Math.floor(film.t)).padStart(2,'0')+' / 40';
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
 film=null;$('direct').hidden=true;document.body.classList.remove('screening');
 if(before&&mode==='orbit'){
  flightPose(before.angleKey);
  ({yaw,tilt,zoom,panX,panY,view,rotateMode}=before);
  spin(before.flight);cameraButtons();
  $('zoom').textContent=Math.round(100*zoom)+'%'
 }
 $('stage').style.opacity='';space?.light(look,amount('exposure'));dirty=true
}
async function playFilm(){
 const before={angleKey,yaw,tilt,zoom,panX,panY,view:{...view},flight,rotateMode};
 if(film||!prepareStage())return;
 if(document.body.classList.contains('clean'))clean();
 resetShow();flightPose('spread');frameReset();
 const run=film={t:0,paused:false,loading:true,before};
 document.body.classList.add('screening');$('direct').hidden=false;filmUI();
 $('stage').style.opacity='0';recordRoute(true);
 const ok=await mountProofs();
 if(film!==run)return;
 if(!ok){endScreen();recordRoute(true);notify('Не загрузились страницы для показа.');return}
 space.light(5,1.08);run.loading=false;
 renderCue(0);audio.play('seam',-.5)
}
function renderCue(seconds,sound=false){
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
 renderCue(dir<0?(cues.filter(n=>n<film.t-.2).at(-1)||0):(cues.find(n=>n>film.t+.01)??40))
}
function leaveFilm(){
 if(!film)return;
 endScreen();showUI();recordRoute(true);$('play40').focus()
}
on('play40',playFilm);on('exit40',leaveFilm);
on('pause40',()=>{
 if(!film||film.loading)return;
 if(film.t>=40)renderCue(0);
 film.paused=!film.paused;filmUI()
});
on('prevCue',()=>stepCue(-1));on('nextCue',()=>stepCue(1));
$('clock40').oninput=()=>{if(film&&!film.loading)renderCue(val('clock40'))};
// The demo has an open sewn spine. User files start without stitching.
let demoSewn=new URLSearchParams(location.search).get('thread')!=='0',sewn=demoSewn;
function setSewing(value){
 sewn=!!value;
 select('[data-sewing]','sewing',+sewn);
 for(const button of all('[data-flight="seam"],[data-closeup="seam"]'))button.textContent=sewn?'Шов':'Корешок';
 document.querySelector('[data-closeup="macro"]').title=sewn?'Рассмотреть нить и сгибы':'Рассмотреть сгибы';
 // These photographs and the pre-rendered short film show the actual
 // stitched demo, so only offer them when that edition is on screen.
 for(const a of all('[data-mode="shot"]'))a.hidden=!!source||!sewn;
 space?.sewing(sewn);dirty=true;
}
all('[data-sewing]').forEach(button=>button.onclick=()=>{
 setSewing(button.dataset.sewing==='1');
 if(source)return;
 demoSewn=sewn;
 const url=new URL(location.href);
 url.searchParams.set('thread',sewn?'1':'0');
 history.replaceState(history.state,'',url)
});
function restorePaper(){
 try{
  const saved=localStorage.getItem('sdvig-paper-v2');
  const values=JSON.parse(saved||localStorage.getItem('sdvig-paper-v1')||'{}');
  if(!saved&&values.curve===19&&values.flexLeaf===72&&values.translucency===38){
   for(const id of ['curve','flexLeaf','translucency'])delete values[id]
  }
  for(const id of Object.keys(defaults)){
   if(Number.isFinite(values[id]))range(id,clamp(values[id],+($(id).min||0),+($(id).max||100)))
  }
 }catch{}
}
function rememberPaper(){
 try{localStorage.setItem('sdvig-paper-v2',JSON.stringify(Object.fromEntries(Object.keys(defaults).map(id=>[id,val(id)]))))}catch{}
}

let view={...views.case},focusKey='case',dolly=null;
function closeup(name,animate=true){
 focusKey=name;
 const end=views[name];select('[data-closeup]','closeup',name);
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const a=Math.atan2(Math.sin(end.yaw-yaw),Math.cos(end.yaw-yaw));
  dolly={ms:0,from:{...view,yaw:end.yaw-a,tilt,panX,panY,zoom},to:{...end,panX:0,panY:0,zoom:end.zoom||1}};
 }else{
  dolly=null;view={...end};yaw=end.yaw;tilt=end.tilt;zoom=end.zoom||1;panX=panY=0;$('zoom').textContent=Math.round(zoom*100)+'%';
 }
 dirty=true
}
const next=dir=>single()?page+dir:adjacent(split,page,dir);
const val=id=>Number($(id).value),amount=id=>val(id)/100;
function notify(text,time=3100){clearTimeout(flash);$('notice').textContent=text;$('notice').hidden=false;flash=setTimeout(()=>$('notice').hidden=true,time)}
function helptext(txt){clearTimeout(helpTimer);$('caption').textContent=txt;helpTimer=setTimeout(()=>$('caption').textContent='',6200)}
function range(id,n){const el=$(id);if(n!=null)el.value=n;const lo=Number(el.getAttribute('min')||0),hi=Number(el.getAttribute('max')||100);el.style.setProperty('--pct',100*(Number(el.value)-lo)/Math.max(hi-lo,1)+'%');const out=el.previousElementSibling?.querySelector('output');if(out)out.textContent=el.value+'%'}
function select(q,key,v){all(q).forEach(b=>{const yes=b.dataset[key]===String(v);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes)})}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function fit(img,sp,right,w=1400){
 const c=canvas(w,Math.round(w/pageRatio)),ctx=c.getContext('2d'),sw=img.width/(sp?2:1),sh=img.height,r=Math.min(w/sw,c.height/sh);
 ctx.fillStyle='white';ctx.fillRect(0,0,w,c.height);ctx.imageSmoothingQuality='high';
 ctx.drawImage(img,sp&&right?sw:0,0,sw,sh,(w-sw*r)/2,(c.height-sh*r)/2,sw*r,sh*r);return c
}
function texture(record,p){
 const tex=new T.Texture(record.image);tex.userData.page=p;tex.colorSpace=T.SRGBColorSpace;
 if(p!==1)fitPrint(tex);
 tex.anisotropy=Math.min(8,space.maxAnisotropy);tex.needsUpdate=true;record.map=tex
}
function loadPage(p){
 if(!valid(p))return Promise.resolve();
 if(store.has(p))return store.get(p).load;
 const token=revision,pdf=source,sp=split;
 const record={};store.set(p,record);
 record.load=(async()=>{
   let image;
   if(pdf){
    const {ix,pair,right}=sourceLayer(sp,p);
    const {canvas:c}=await pdf.render(ix,pair?3024:2048,{previewOnly:true});
    try{
     if(token!==revision||store.get(p)!==record)return;
     image=fit(c,pair,right)
    }finally{c.width=c.height=1}
   }else{
    image=new Image();image.src=pages[p-1];
    try{await image.decode()}catch{image.src=pages[p-1]+'&retry=1';await image.decode()}
   }
   if(token!==revision||store.get(p)!==record)return;
   record.image=image;
   if(space)texture(record,p);
   return record
 })().catch(e=>{if(store.get(p)===record)store.delete(p);throw e});
 return record.load
}
function release(p){const r=store.get(p);r?.map?.dispose();store.delete(p)}
function evict(){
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
function map(p){return store.get(p)?.map||null}
function sync(){
 if(!space)return;
 const a=first(page),t=playing;
 const l=t?t.left:a,r=t?t.right:a+1;
 const ink=slot=>map(folio(slot));
 const fl=foldOf(folio(l)),fr=foldOf(folio(r));
 // At the binding the turning corner has straightened. The new face
 // should recover its own crease, never the previous side's dog-ear.
 const ft=foldOf(folio(t&&(t.pos<.5?t.front:t.back)));
 const leftFree=t?ease((1-t.pos)/.28):1,rightFree=t?ease(t.pos/.28):1;
 const fraction=p=>clamp((first(p)-(split===true?1:0))/(split?.slots?.length||2*Math.ceil(total/2)),0,1);
 space.update({cover:map(1),binding:mode==='spine'||caseInAir(),
  left:ink(l),right:ink(r),front:ink(t?.front),back:ink(t?.back),leftUnder:ink(l-2),rightUnder:ink(r+2),leftBack:ink(l-1),rightBack:ink(r+1),
  direction:t?.dir,turn:t?t.pos:null,turnFold:ft.amount,turnUpper:ft.upper,
  foldL:fl.amount*leftFree,foldR:fr.amount*rightFree,upperL:fl.upper,upperR:fr.upper,
  grip:t?.grip,translucency:amount('translucency'),open:amount('open'),curve:amount('curve'),flexLeaf:amount('flexLeaf'),
  fraction:t?lerp(fraction(page),fraction(t.target),t.progress):fraction(page)
 });
 dirty=true
}
// The printed contents have four columns staggered vertically on page 2.
// Ratios in the reference crop remain valid at either texture resolution.
function linkContents(visible){
 const toc=$('toc');toc.replaceChildren();
 toc.hidden=!!source||!visible.includes(2);
 if(toc.hidden)return;
 const count=visible.length;
 for(const [i,[n,title]] of chapters.slice(2).entries()){
  const a=document.createElement('a');
  const [x,start,offset]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18];
  const y=start+(i-offset)*21.6;
  const label=title+' · '+n;
  a.href=urlFor({mode:'read',page:n,one});
  a.title=label;a.setAttribute('aria-label',label);a.draggable=false;
  a.style.left=100*(visible.indexOf(2)+x/432)/count+'%';
  a.style.top=100*(.5+(y/605-.5)/printScale)+'%';a.style.width=100*(408-x)/(432*count)+'%';
  a.style.height=100*21.5/(605*printScale)+'%';
  a.onclick=e=>{
   if(a.moved){a.moved=false;e.preventDefault();return}
   if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
   e.preventDefault();navigate({mode:'read',page:n,one});
  };
  toc.append(a)
 }
}
on('contents',()=>navigate({mode:'read',page:2,one:true}));
function renderFlat(){
 const wrap=$('flat').firstElementChild;wrap.replaceChildren();
 const visible=ids(page).filter(valid),solo=visible.length===1;
 $('flat').classList.toggle('one',solo);linkContents(visible);
 for(const p of visible){
  const img=store.get(p)?.image;
  if(!img){wrap.appendChild(document.createElement('span'));continue}
  if(img.tagName==='IMG'){img.alt='Страница '+p}
  img.style.width=solo?'100%':'50%';img.style.height='100%';img.style.display='block';
  wrap.appendChild(img)
 }
 dirty=true
}
function transform(){
 if(physical()){
  const performanceFrame=mode==='orbit'&&(film||inShow())?{...frame,...framing,desk:returning||desk,anchor:returning?.selected,hd:map,...film?.frame,
    pointed:film?0:pointed,page:folio(first(page))||page-1,flex:amount('flexLeaf'),hinge:.47*amount('open')}:null;
  space.render({yaw,tilt,zoom,panX,panY,wind,open:amount('open'),orbit:mode==='orbit',spine:mode==='spine'||caseInAir(),
   bindingTravel:mode==='orbit'&&!film?dolly?.binding:null,view,show:performanceFrame});return
 }
 if(mode==='read'){
  const w=$('flat').firstElementChild,ratio=pageRatio*(ids(page).filter(valid).length===1?1:2);
  const clean=document.body.classList.contains('clean');
  const h=Math.max(120,Math.min(innerHeight-(clean?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/ratio));
  w.style.width=h*ratio+'px';w.style.height=h+'px';
  w.style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')';
  const toc=$('toc');
  if(!toc.hidden){toc.style.width=w.style.width;toc.style.height=w.style.height;toc.style.transform='translate(-50%,-50%) '+w.style.transform}
 }else $('shot').style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')'
}
function cornerPage(){return folio(first(page)+(activeCorner[0]==='R'?1:0))}
function reflectCorner(){
 const p=cornerPage(),f=foldOf(p);range('fold',f.upper===(activeCorner[1]==='T')?Math.round(f.amount*100):0);
 $('fold').disabled=!valid(p);select('[data-corner]','corner',activeCorner)
}
function controls(){
 const ns=ids(page).filter(valid);
 $('number').innerHTML=ns.join(' – ')+'<small>/ '+total+'</small>';
 $('prev').disabled=!valid(next(-1));$('next').disabled=!valid(next(1));
 $('play').disabled=$('prev').disabled&&$('next').disabled;
 $('scrub').max=total;$('goto').max=total;range('scrub',page);
 $('layout').hidden=mode!=='read';$('physical').hidden=!physical();
 $('original').hidden=!source;$('contents').hidden=!!source;
 $('zoom').textContent=Math.round(100*zoom)+'%';
 select('[data-view]','view',one?'one':'pair');
 if(!valid(cornerPage()))activeCorner=valid(folio(first(page)))?'LB':'RB';
 reflectCorner()
}
function present(){
 playing=null;elapsed=0;evict();controls();
 if(mode==='read')renderFlat();else if(physical()){sync();if(!map(1))loadPage(1).then(sync).catch(()=>notify('Не удалось отобразить обложку'))}
 dirty=true;if(mode!=='shot')warm();recordRoute(autoplay)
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
 const count=mode==='shot'?photos.length:8;
 look=(i+count)%count;
 const s=looks[look]||{name:mode!=='shot'?sets[look-4]:look===4?'Шов':look===5?'Переплёт':'Лён · оборот'};$('lit').textContent=s.name;
 select('[data-set]','set',look);
 $('rigs').classList.toggle('on',look>=4);
 document.body.classList.toggle('galleryLight',mode!=='shot'&&look===4);
 all('[data-light]').forEach((b,i)=>{b.classList.toggle('here',+b.dataset.light===look);b.setAttribute('aria-pressed',+b.dataset.light===look);b.setAttribute('aria-label',b.title)});
 space?.light(mode==='shot'&&look>=4?1:look,amount('exposure'));
 if(mode==='shot'){$('shot').src=photos[look];$('snap').querySelector('p').textContent=(look===4||look===5)?'Blender Cycles · открытый корешок':'Blender Cycles · '+((look===3||look===6)?'116–117':look===0?'114–117':'114–115')+' · Сдвиг';$('snap').querySelector('h2').textContent='0'+(look+1)+'  /  '+s.name}
 if(reframe)resetCamera();
 dirty=true
}
function makeTurn(target,held=false){
 const old=first(page),to=first(target),a=Math.min(old,to),b=Math.max(old,to),dir=to>old?1:-1;
 audio.play('lift',dir*.53);
 return {front:a+1,back:b,left:a,right:b+1,dir,pos:dir===1?0:1,
  progress:0,start:0,finish:1,target,ms:0,duration:1080,grip:.18,held}
}
function positionTurn(a,progress){
 if(a.progress<.43&&progress>=.43)audio.play('brush',-a.dir*.21);
 a.progress=progress;a.pos=a.dir>0?progress:1-progress;sync()
}
const turnReady=p=>ids(p).every(n=>!valid(n)||!!map(n));
function pullSheet(d){
 d.pending=false;
 if(busy||!valid(d.target)||!turnReady(d.target)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(!playing){
  playing=makeTurn(d.target,true);playing.grip=d.hit.v
 }
 if(playing.held)positionTurn(playing,pullProgress(d.distance,d.span))
}
async function go(p,animate=true,fast=false){
 if(mode==='shot'||!valid(p)||playing||busy||inShow())return;
 if(caseInAir())flightPose('spread');
 const old=first(page),to=first(p),dir=to>old?1:-1,token=++request;
 busy=true;cacheTask++;
 try{
  const need=new Set([folio(to),folio(to+1),...ids(page)]);
  for(const n of [to,to+1])if(foldOf(folio(n)).amount)for(const d of [1,2])need.add(folio(n+(n===to?-d:d)));
  for(const n of need){await loadPage(n);if(token!==request)return}
  if(animate&&physical()&&Math.abs(to-old)===2&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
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
 if(mode==='shot'){shade(look+d);recordRoute();return}
 if(mode==='spine'){openFromCover();return}
 if(caseInAir()){flightPose('spread',true);recordRoute();return}
 if(manual)auto(false);
 if(valid(next(d)))go(next(d));else if(!manual)auto(false)
}
function setMode(k,exact=false,top=false){
 resetShow();
 if(!exact&&(k==='shot'||mode==='shot')&&look>=4&&k!==mode)look=1;
 if(k==='orbit'&&!exact)angleKey='spread';
 drag=null;pointers.clear();pinch=null;
 dolly=null;
 if(!space&&k==='spine'){k='shot';look=4}
 if(!space&&(k==='studio'||k==='orbit'))k='read';
 if(k==='shot'&&(source||!sewn))k='read';
 if(!exact&&space&&k==='shot'&&mode==='spine')look=focusKey==='seam'?4:5;
 if(!exact&&k==='shot'&&look===1&&page>=116&&page<118&&!source)look=6;
 if(playing){if(!playing.held&&playing.finish!==0)page=playing.target;playing=null}
 if(busy){request++;busy=false}
 mode=k;topDown=k==='studio'&&top;rotateMode=false;
 surface.style.cursor='';document.body.dataset.mode=k;if(k!=='read')$('toc').hidden=true;
 all('#modes a').forEach(a=>a.classList.toggle('on',a.dataset.mode===k));
 $('stage').hidden=!physical();$('flat').hidden=k!=='read';$('shot').hidden=$('snap').hidden=k!=='shot';
 if(k==='shot'){auto(false);closePanel('tweak');helptext('Студийные рендеры · меняй свет стрелками или кнопками слева')}
 else if(k==='spine'){auto(false);closePanel('tweak');helptext(sewn?'Открытый корешок · выбери «Шов» или поверни книгу мышью':'Поверни книгу мышью или рассмотри корешок в макро')}
 else if(k==='orbit')helptext('Разлёт · X     /     Финал · C     /     Скрыть меню · H');
 else if(k==='read')helptext('Двойной клик приближает страницу · тяни, чтобы сдвинуть');
 else helptext('Листай по странице · вращай за фон · тяни уголок по диагонали');
 shade(look);present()
 if(k==='orbit'&&!source)mountProofs()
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
 const delta=now-previous,dt=Math.min(66,delta);previous=now;
 if(!routing&&!paused&&$('thumbs').hidden&&!document.hidden){
  if(physical()&&!film?.paused&&space?.step(dt))dirty=true;
  if(film){
   if(!film.loading&&!film.paused)renderCue(film.t+Math.min(500,delta)/1000,true)
  }else if(mode==='orbit')advanceShow(dt);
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
  try{transform()}catch(e){console.error(e);if(physical())fallback()}
 }
 requestAnimationFrame(tick)
}
function fallback(){
 space=null;unavailable=true;all('#modes [data-mode=studio],#modes [data-mode=orbit]').forEach(b=>b.setAttribute('aria-disabled','true'));
 look=1;setMode('shot');notify('В этом браузере 3D недоступно. Семь ракурсов есть в «Кадрах», страницы в «Чтении».',8000)
}

// Navigation, local files and the contact sheet
const panels={tweak:'gear',handpanel:'gesture',help:'info',import:null};
function closePanel(id){
 const panel=$(id);if(panel.hidden)return;
 panel.hidden=true;
 if(panels[id])$(panels[id]).classList.remove('on');
 if(id==='handpanel'){connecting=false;hands.stop();setPause(false);camUI(false)}
 if(id==='import'&&tempDoc){tempDoc.close().catch(()=>{});tempDoc=null;tempLayout=null}
}
function panel(id,show=$(id).hidden){
 Object.keys(panels).forEach(key=>{if(key!==id&&key!=='handpanel')closePanel(key)});
 if(!show){closePanel(id);return}
 $(id).hidden=false;if(panels[id])$(panels[id]).classList.add('on');
 $('panels').scrollTop=id==='handpanel'?$('panels').scrollHeight:0
}
all('.close').forEach(b=>b.onclick=()=>closePanel(b.closest('section').id));
on('gesture',()=>panel('handpanel'));on('gear',()=>panel('tweak'));on('info',()=>panel('help'));
all('[data-closeup]').forEach(b=>b.onclick=()=>{closeup(b.dataset.closeup);recordRoute()});
all('[data-detail]').forEach(b=>b.querySelector('i').style.backgroundImage='url('+photos[b.dataset.light].replace('still-','mini-').replace('.jpg','.webp')+')');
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
 if(desk.active){navigate({mode:k,page:currentPage(),one,look:k==='shot'&&look>=4?1:look,focus:focusKey});return}
 if((!space&&['studio','orbit','spine'].includes(k))||busy||routing||mode==='shot'){
  navigate({mode:k,page,one,look:(k==='shot'||mode==='shot')&&look>=4?1:look,focus:focusKey});
 }else setMode(k,false,mode==='spine'&&focusKey==='top')
});
all('[data-light]').forEach(b=>b.onclick=()=>{lightMenu(false);shade(+b.dataset.light,mode!=='spine'&&mode!=='orbit');recordRoute()});
all('[data-corner]').forEach(b=>{b.title=({LT:'Слева сверху',LB:'Слева снизу',RT:'Справа сверху',RB:'Справа снизу'})[b.dataset.corner];b.onclick=()=>{activeCorner=b.dataset.corner;reflectCorner()}});
all('[data-view]').forEach(b=>b.onclick=()=>{one=b.dataset.view==='one';resetCamera();present()});
all('[data-format]').forEach(b=>b.onclick=()=>{format=b.dataset.format;select('[data-format]','format',format)});
for(const id of ['open','curve','flexLeaf','translucency','exposure','fold','interval']){
 range(id);$(id).oninput=()=>{
  range(id);
  if(id!=='interval'&&id!=='fold')rememberPaper();
  if(id==='fold')foldTo(amount(id));
  else if(id==='exposure')shade(look,false);
  else if(id==='interval')$('seconds').textContent=val(id)+' с';
  else sync()
 }
}
on('unfold',()=>{relax=null;dogears.delete(folio(first(page)));dogears.delete(folio(first(page)+1));reflectCorner();sync()});
on('reset',()=>{setSewing(!source&&demoSewn);for(const [id,value] of Object.entries(defaults))range(id,value);rememberPaper();shade(look);sync()});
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
function urlFor(s){return hashFor(s,total,split)}
function navLinks(){
 const page=currentPage();
 for(const a of all('#modes a')){
  const k=a.dataset.mode;
  const nextState=k==='plan'?{mode:k,page}:{mode:k,page,top:topDown||mode==='spine'&&focusKey==='top',look:look>3&&((k==='shot')!==(mode==='shot'))?1:look,one,focus:focusKey};
  a.href=urlFor(nextState);
  if(mode===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 for(const a of all('.share'))a.hidden=!!source;
}
function recordRoute(replace=false){
 if(!initialised||routing)return;
 navLinks();
 if(source)return;
 const s=state(),hash=urlFor(s);
 const label=s.mode==='plan'?'':s.mode==='spine'?'':s.mode==='shot'?' · '+(look+1):' · '+ids(s.page).filter(valid).join('–');
 document.title='Сдвиг · '+names[s.mode]+label;
 if(hash===location.hash)return;
 if(replace)history.replaceState({sdvig:true},'',hash);
 else history.pushState({sdvig:true},'',hash);
}
function hidePlan(){plan.hide();planOwnsEntry=false}
function closeGallery(){
 if(!plan.active())return;
 if(planOwnsEntry&&!source){history.back();return}
 hidePlan();
 if(prePlan){prePlan=null;recordRoute(true)}
 else navigate({mode:'read',page:plan.page,one:mobile(),look:1},true);
}
function overview(focus=false,fromURL=false,to=currentPage(),individual=false,center=true){
 if(!plan.active())prePlan=fromURL?null:state();
 cancelDrag();if(playing){playing=null;sync()}
 auto(false);if(busy){request++;busy=false}
 Object.keys(panels).forEach(closePanel);
 if(document.body.classList.contains('clean'))clean();
 plan.show({pages,sourceLayer,total,pdf:source,split,page:to,individual,center},focus);
 if(!fromURL){planOwnsEntry=!source;recordRoute()}
}
const plan=flatplan({pages,fit,close:closeGallery,changed:()=>recordRoute(true),open:s=>navigate(s)});
on('gallerybtn',()=>overview());on('number',()=>overview(true));
async function share(){
 if(source)return;
 const address=new URL(location.href);address.hash=urlFor(state());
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
   space=studio($('stage'),await geometry(),()=>{dirty=true});space.sewing(sewn);
   for(const [n,r] of store)if(r.image&&!r.map)texture(r,n);
   $('stage').firstElementChild.addEventListener('webglcontextlost',e=>{e.preventDefault();unavailable=true;fallback()});
  }catch(error){console.warn(error);unavailable=true}
 })();
 await enginePromise;
}
async function navigate(s,replace=false,fromURL=false){
 if(s.mode==='shot'&&(source||!sewn))s={...s,mode:'read'};
 resetShow();
 const task=++routeRun;
 const needed=s.mode==='plan'?0:(s.page||1);
 routing=true;auto(false);request++;cacheTask++;busy=false;
 playing=null;dolly=null;drag=null;pointers.clear();pinch=null;
 if($('movie').open)$('movie').close();
 if($('linkSheet').open)$('linkSheet').close();
 closePanel('tweak');closePanel('help');
 if(s.mode==='plan'){
  overview(false,fromURL,s.page,s.individual,s.page>1);
  initialised=true;routing=false;$('loading').hidden=true;
  if(!fromURL)recordRoute(replace);else{navLinks();document.title='Сдвиг · Флэтплан'}
  return;
 }
 const needsGPU=['spine','studio','orbit'].includes(s.mode);
 if(needsGPU&&!space&&!unavailable&&!plan.active())$('loading').hidden=false;
 busy=true;
 try{
  const promises=[];
  if(needsGPU)promises.push(engine().then(()=>space?.ready(s.look??look)));
  if(s.mode!=='shot'){
   const visible=spreadAt(needed,total,split);
   for(const p of visible)promises.push(loadPage(p));
   if(needsGPU)promises.push(loadPage(1));
  }
  await Promise.all(promises);
  if(task!==routeRun)return;
  // Keep the selected thumbnails visible until the new print, binding
  // and light are ready. Never flash the previous spread on slow links.
  hidePlan();prePlan=null;
  page=needed;if(s.one!==undefined)one=s.one;
  if(s.focus)focusKey=s.focus;
  if(s.mode==='orbit')angleKey=formations.includes(s.angle)||specialView(s.angle)?'spread':s.angle||'spread';
  look=s.look??(look>3?1:look);
  busy=false;
  if(needsGPU&&!space){
   if(!initialised&&s.mode==='studio'&&!location.hash)fallback();
   else{setMode(s.mode==='spine'?'shot':'read');notify('3D недоступно в этом браузере. Можно читать и смотреть кадры.')}
  }else{
   setMode(s.mode,true,s.top);
   if(s.mode==='orbit'&&(formations.includes(s.angle)||isDesk(s.angle)))scatterInto(s.angle);
   if(s.mode==='orbit'&&s.angle==='show')playFilm()
  }
 }catch(err){
  if(task!==routeRun)return;
  busy=false;console.error(err);
  if(!initialised||(!space&&physical()))setMode('shot');
  notify('Не удалось загрузить страницу. Проверь подключение и попробуй ещё раз.');
 }finally{
  if(task===routeRun){
   initialised=true;routing=false;busy=false;$('loading').hidden=true;
   if(!fromURL)recordRoute(replace);
   else{
    navLinks();
    document.title='Сдвиг · '+names[mode]+(['read','studio','orbit'].includes(mode)?' · '+ids(page).filter(valid).join('–'):'');
   }
  }
 }
}
function followHash(){
 const s=parseHash(location.hash,pages.length,mobile());
 if(source){
  const target=location.hash;
  hidePlan();routing=true;
  replaceSource(null,false).then(()=>{routing=false;if(!source&&location.hash===target)navigate(s,true,true)});
  return
 }
 navigate(s,true,true)
}
window.addEventListener('hashchange',followHash);
async function importFile(f){
 if(!f)return;
 if(!/\.pdf$/i.test(f.name)&&f.type!=='application/pdf'){notify('Выбери PDF-файл');return}
 auto(false);if(plan.active()){hidePlan();if(!space&&physical())setMode('read');recordRoute(true)}closePanel('import');
 const n=++openRequest;
 let doc;
 try{
  notify('Читаю PDF…',30000);
  if(!window.PDFEngine)await injectScript('viewer/pdf_engine.js');
  doc=await window.PDFEngine.open(new Uint8Array(await f.arrayBuffer()));
  const detected=await inspectPdf(doc,()=>n===openRequest);
  if(!detected||n!==openRequest){await doc.close();return}
  $('notice').hidden=true;
  if(tempDoc)tempDoc.close().catch(()=>{});
  tempLayout=detected;format=detected.format;
  $('asSheets').hidden=format!=='rows';$('pdfmode').classList.toggle('mixedRows',format==='rows');
  $('sheetHint').hidden=format!=='rows';$('titleHint').hidden=format==='rows';
  select('[data-format]','format',format);customName=f.name;
  $('filedesc').textContent=f.name+' · '+doc.count+' л. PDF';
  tempDoc=doc;panel('import',true)
 }catch(e){console.error(e);if(doc)doc.close().catch(()=>{});notify('Не удалось прочитать файл. Проверь, что PDF открывается без пароля.')}
}
async function replaceSource(doc,sp){
 resetShow(true);
 const prior={source,split,total,page,store:new Map(store),mode,sewn},rev=++revision;
 request++;cacheTask++;busy=true;playing=null;auto(false);
 source=doc;split=sp;total=doc?(sp?.total??(sp==='mixed'?doc.count*2-1:doc.count*(sp?2:1))):pages.length;page=doc?1:114;
 store.clear();$('loading').hidden=false;
 try{
  for(const p of new Set([1,folio(first(page)),folio(first(page)+1)]))await loadPage(p);
  if(rev!==revision)return;
  prior.store.forEach(v=>v.map?.dispose());prior.source?.close().catch(()=>{});
  dogears.clear();busy=false;setSewing(!doc&&demoSewn);
  if(mode==='shot'||!space&&physical())mode=space?'studio':'read';
  setMode(mode);
  notify((doc?customName:'Генеративный дизайн')+' · '+total+' стр.')
 }catch(e){
  console.error(e);if(rev!==revision)return;
  revision++;source=prior.source;setSewing(prior.sewn);split=prior.split;total=prior.total;page=prior.page;
  doc?.close().catch(()=>{});store.forEach(v=>v.map?.dispose());store.clear();
  prior.store.forEach((v,k)=>{if(v.image)store.set(k,v)});busy=false;present();
  notify('Не удалось показать новый документ. Предыдущая книга сохранена.')
 }finally{$('loading').hidden=true}
}
on('pdf',()=>$('file').click());on('sourcebtn',()=>$('file').click());
on('original',()=>{closePanel('tweak');replaceSource(null,false)});
$('file').onchange=e=>{importFile(e.target.files[0]);e.target.value=''};
on('applyPDF',()=>{if(tempDoc){
 const doc=tempDoc,layout=format==='rows'?tempLayout:format==='mixed'?'mixed':format==='spread';
 tempDoc=null;tempLayout=null;closePanel('import');replaceSource(doc,layout)
}});
window.addEventListener('dragover',e=>e.preventDefault());
window.addEventListener('drop',e=>{e.preventDefault();if(!busy)importFile(e.dataTransfer.files[0])});
// No camera or MediaPipe request before the opt-in here.
function camUI(active){
 $('cam').hidden=!active;$('startcam').textContent=active?'Выключить камеру':'Включить камеру'
}
const hands=window.SdvigHands.create({
 video:$('video'),canvas:$('pose'),
 landmarks(sets,t,aspect){
  space?.hands(sets);dirty=true;
  if(sets.length!==1||film||!canGesture()||!physical()||paused){
   if(grip)finishLeaf();
   if(desk.active)desk.hover=0;
   return !!film
  }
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
  if(!inShow()&&!caseInAir()&&mode!=='spine'&&!reduced){
   const hit=space.hit((1-hand[8].x)*innerWidth,hand[8].y*innerHeight);
   if(hit)wind[hit.side>0?1:0]=.085*hit.u
  }
  return false
 },
 next:()=>handTurn(1),prev:()=>handTurn(-1),
 spread:out=>{if(canGesture())out?scatterInto():collect()},
 finish:()=>{if(canGesture()&&show.goal!=='closed')finale()},
 zoom:k=>{if(canGesture()&&!paused&&!show.finale)zoomTo(zoom*k)},
 paused:setPause,
 status:(msg,kind)=>{
  $('handstatus').textContent=msg||'Камера выключена';
  if(kind==='off'||kind==='error'){camUI(false);setPause(false);document.body.classList.remove('camera-live')}
  if(kind==='ready'||kind==='tracking'){camUI(true);if(hands.active)document.body.classList.add('camera-live')}
 }
});
let connecting=false;
on('startcam',async()=>{
 if(connecting||hands.active){hands.stop();connecting=false;camUI(false);setPause(false);return}
 connecting=true;$('startcam').textContent='Отменить';
 try{const ok=await hands.start();camUI(ok);if(ok)document.body.classList.add('camera-live')}catch(e){console.error(e);camUI(false);$('handstatus').textContent='Не удалось включить камеру.'}finally{connecting=false}
});
on('freeze',()=>hands.resume());on('stopmini',()=>closePanel('handpanel'));
on('rehearse',async()=>{
 if(mode!=='orbit')await navigate({mode:'orbit',page,look:look>3?1:look});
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
 if(drag?.link)drag.link.moved=true;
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
 settleCamera();const link=e.target?.closest?.('#toc a');if(link)link.moved=false;
 (link||surface).setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x,y});
 if(pointers.size===2){
  if(desk.held||desk.scrubbing||desk.preview!=null)finishLeaf();
  if(playing?.held){playing=null;sync()}
  if(drag?.link)drag.link.moved=true;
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
 drag={id:e.pointerId,link,x,y,lastX:x,lastY:y,pan,detail,sample:now,distance:0,speed:0,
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
 d.moved=true;if(d.link)d.link.moved=true;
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
   if(abort||paused){playing=null;sync();return}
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
 if(d.moved||d.link)return;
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
window.addEventListener('keydown',e=>{if($('movie').open||$('linkSheet').open||routing)return;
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
 else if(k==='home')desk.active?browseTo(1):go(1,false);
 else if(k==='end')desk.active?browseTo(desk.count):go(total,false);
 else if(k===' '&&mode!=='shot')$(inField()?'motion':'play').click();
 else if(k==='0'){topDown=false;resetCamera();if(mode==='studio')recordRoute(true)}
 else if(k==='t'||k==='е')overhead();
 else if(k==='='||k==='+')zoomTo(zoom*1.23);
 else if(k==='-')zoomTo(zoom/1.23);
 else if(k==='h'||k==='р')clean();
 else if(k==='g'||k==='п')overview();
 else if(/^[1-8]$/.test(k)&&physical()){shade(+k-1,false);recordRoute()}
 else if(/^[1-7]$/.test(k)&&mode==='shot'){shade(+k-1);recordRoute()}
});
function init(){
 setSewing(demoSewn);restorePaper();followHash();
 requestAnimationFrame(tick)
}
const theater=$('movie');
$('startMovie').onclick=()=>{
 if(!theater.open)theater.showModal();
 $('clip').play().catch(()=>{});
};
$('endMovie').onclick=()=>theater.close();
theater.onclose=()=>{$('clip').pause();$('startMovie').focus()};
theater.onclick=e=>{if(e.target===theater)theater.close()};
init();
