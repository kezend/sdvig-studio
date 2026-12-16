import {studioOptions,optics,layouts} from './motion.mjs';
import {bindings} from './materials.mjs';
import {cameraKeys} from './camera.mjs';
// The same bounded, serialisable settings travel from draft to public edition.
export const papers={
 silk:{label:'Сатин',color:0xfffefc,shimmer:1,roughness:0,tooth:1,bulk:1},
 matte:{label:'Матовая',color:0xf7f8f6,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},
 warm:{label:'Кремовая',color:0xffeed3,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},
 coated:{label:'Мелованная',color:0xfcfdff,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},
 offset:{label:'Офсетная',color:0xf6f5ee,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},
 cotton:{label:'Хлопок',color:0xfff9ec,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},
 kraft:{label:'Крафт',color:0xcca478,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},
 gloss:{label:'Глянец',color:0xffffff,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},
 linen:{label:'Лён',color:0xf3ebd8,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}
};
export const finishes={plain:'Без отделки',gold:'Золотая фольга',silver:'Серебряная фольга',copper:'Медная фольга',relief:'Конгрев',stamp:'Слепое тиснение',varnish:'Выборочный лак'};
export const grounds={stock:'По свету',white:'Белая циклорама',glass:'Стекло',steel:'Шлифованный металл',linen:'Ткань',stone:'Бетон',wood:'Дерево',mirror:'Зеркало',none:'Без стола'};
export const skies={stock:'По сцене',color:'Цвет',gradient:'Градиент',photo:'Своё изображение'};
export const mounts={none:'Без подиума',disc:'Круглый подиум',block:'Выставочный блок',plate:'Стеклянная витрина'};
export const edges={paper:'Бумага',ink:'Краска',foil:'Металлик',fade:'Градиент',photo:'Печать на обрезе'};
export const shapes={svg:'Контур SVG',none:'Без высечки',circle:'Круг',window:'Окно',oval:'Овал',slot:'Прорезь'};
export const shots={cover:'Обложка',spine:'Корешок',end:'С торца',back:'Задняя крышка',open:'Раскрытие',spread:'Разворот',over:'Сверху',turn:'Перелистывание',wave:'Волна',archive:'Архив',tunnel:'Тоннель',fan:'Веер',ring:'Орбита',table:'3D-стол',...layouts,close:'Закрытие'};
export const moves={still:'Статика',in:'Наезд',out:'Отъезд',arc:'Облёт',slide:'Скольжение',swing:'По дуге',orbit:'Облёт 360°'};
export const joins={fade:'Через чёрный',cut:'Склейка',glide:'Движение камеры',morph:'Из разлёта в разлёт'};
export const lights=['Луч','Лён','Кобальт','Киноварь','Галерея','Бездна','Сканер','Красная комната'];
export const mediaKeys=['front','back','spine','jacket','mask','music','backdrop','edge','frontEnd','rearEnd','sticker','caseArt'];
const val=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(v,b)):d;
const num=(v,a,b,d)=>Math.round(val(v,a,b,d));
const one=(dict,v,d)=>typeof v==='string'&&Object.hasOwn(dict,v)?v:d;
const file=v=>typeof v==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(v)?v:'';
const hex=(c,d)=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c)?c:d;
const arr=(v,n)=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object').slice(0,n):[];
export function scenery(o={}){
 return {ground:one(grounds,o?.ground,'stock'),sky:one(skies,o?.sky,'stock'),color:hex(o?.color,'#f1ede5'),second:hex(o?.second,'#837d76'),
  reflection:num(o?.reflection,0,100,65),window:one({none:1,panes:1,blinds:1},o?.window,'none'),drift:num(o?.drift,0,100,30),
  mount:one(mounts,o?.mount,'none'),standColor:hex(o?.standColor,'#f3efe6'),height:num(o?.height,5,120,42),
  copies:num(o?.copies,1,7,1),stack:num(o?.stack,1,12,1),float:num(o?.float,0,100,0)}
}
export function assembly(o={}){
 return {corner:num(o?.corner,0,100,0),board:num(o?.board,0,100,0),
  edge:one(edges,o?.edge,'paper'),ink:hex(o?.ink,'#be482a'),tail:hex(o?.tail,'#4033c4'),
  elastic:o?.elastic===true,clip:o?.clip===true,seal:o?.seal===true,plastic:o?.plastic===true,box:o?.box===true,
  accent:hex(o?.accent,'#dd442c'),boxColor:hex(o?.boxColor,'#21334c'),slide:num(o?.slide,0,100,0)}
}
export const lenses=[24,35,50,85,100];
export function cameraSetup(s={},pages=600){
 const c=s.camera;
 const {tracks,...lens}=optics(s);
 return {...lens,keys:cameraKeys(s.keys),move:one(moves,s.move,'in'),zoom:num(s.zoom,55,300,100),
  focal:lenses.includes(s.focal)?s.focal:0,hand:num(s.hand,0,100,0),follow:s.follow===true,
  focusA:num(s.focusA,0,pages,0),focusB:num(s.focusB,0,pages,0),
  camera:c&&typeof c==='object'?{yaw:val(c.yaw,-30,30,0),tilt:val(c.tilt,-7,7,.6),zoom:val(c.zoom,.4,10,1),x:val(c.x,-3,3,0),y:val(c.y,-3,3,0)}:null}
}
export function cameraSlot(s,slot){
 const bank=s.bank.filter(b=>b.slot!==s.slot&&b.slot!==slot);
 bank.push({slot:s.slot,...cameraSetup(s)});
 const other=s.bank.find(b=>b.slot===slot);
 return {...(other||cameraSetup({...s,keys:[],camera:null,move:slot===1?'arc':'still',focal:slot===1?35:85})),bank,slot}
}
// A frozen transition stores only the boundary values it needs from the
// preceding shot. It can be moved without capturing a nested scene tree.
function edgePose(o){
 return o&&typeof o==='object'?{x:val(o.x,-4,4,0),y:val(o.y,-4,4,0),yaw:val(o.yaw,-40,40,0),tilt:val(o.tilt,-9,9,0),zoom:val(o.zoom,.1,42,1)}:null
}
export function shot(s={},pages=600){
 const g=s.grade||{},p=s.still;
 const bank=new Map();
 for(const a of arr(s.bank,3))if(Number.isInteger(a.slot)&&a.slot>=0&&a.slot<3)bank.set(a.slot,{slot:a.slot,...cameraSetup(a,pages)});
 return {...cameraSetup(s,pages),tracks:optics(s).tracks,kind:one(shots,s.kind,'spread'),page:num(s.page,1,pages,1),
  seconds:+val(s.seconds,1,45,5).toFixed(3),light:num(s.light,0,7,5),background:hex(s.background,'#000000'),
  join:one(joins,s.join,'fade'),speed:num(s.speed,40,220,100),slot:num(s.slot,0,2,0),bank:[...bank.values()],
  rate:num(s.rate,10,200,100),reverse:s.reverse===true,loop:s.loop===true,bpm:s.bpm?num(s.bpm,40,240,120):0,beat:num(s.beat,0,100,30),
  still:p&&typeof p==='object'?{at:val(p.at,0,1,.5),start:val(p.start,0,1440,0),length:val(p.length,1,45,5),
   kind:one(shots,p.kind,''),page:num(p.page,1,pages,1),clock:val(p.clock,0,1620,0),
   age:val(p.age,0,45,0),book:val(p.book,0,1,1),pose:edgePose(p.pose)}:null,
  grade:{paper:one(papers,g.paper,''),finish:one(finishes,g.finish,''),binding:hex(g.binding,''),type:one(bindings,g.type,''),
   ground:one(grounds,g.ground,''),tint:hex(g.tint,''),scatter:val(g.scatter,-1,100,-1)}
 }
}
export function insert(s={},pages=600){
 return {fold:one({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},s.fold,'wing'),flex:num(s.flex,0,100,50),crease:num(s.crease,0,100,0),page:num(s.page,1,pages,1),shape:one(shapes,s.shape,'none'),x:num(s.x,5,95,58),y:num(s.y,5,95,48),size:num(s.size,5,84,38),
  width:num(s.width,35,100,100),height:num(s.height,35,100,100),wing:num(s.wing,0,95,0),art:file(s.art),stencil:file(s.stencil),
  paper:one(papers,s.paper,''),weight:s.weight?num(s.weight,60,350,140):0}
}
export function design(d={},pages=600){
 d=d||{};
 return {...studioOptions(d,pages),stage:scenery(d.stage),build:assembly(d.build),weight:num(d.weight,60,350,140),finish:one(finishes,d.finish,'plain'),strength:num(d.strength,0,100,80),wear:num(d.wear,0,100,0),
  ribbon:num(d.ribbon,0,pages,0),ribbonColor:hex(d.ribbonColor,'#da3524'),
  media:Object.fromEntries(mediaKeys.map(k=>[k,file(d.media?.[k])])),
  leaves:arr(d.leaves,48).filter(s=>s.page>=1&&s.page<=pages).map(s=>insert(s,pages)),
  repeat:d.repeat===true,scenes:arr(d.scenes,32).map(s=>shot(s,pages)),volume:num(d.volume,0,100,50),fx:d.fx!==false}
}
export function bookProfile(standard,weight=140,paper=papers.silk){
 const stiffness=weight/140;
 const bulk=Math.max(.56,Math.min(1.75,stiffness**.72*paper.bulk));
 return {...standard,depth:standard.depth*bulk,pile:standard.pile*bulk,
  flexibility:standard.flexibility*Math.pow(stiffness,-.65),caliper:stiffness*paper.bulk}
}
export function usedMedia(d){return [...Object.values(d.media),...d.leaves.flatMap(s=>[s.art,s.stencil])].filter(Boolean)}
export function duration(scenes){return scenes.reduce((n,s)=>n+s.seconds,0)}
export function timelineOf(scenes){
 const times=[0];for(const s of scenes)times.push(times.at(-1)+s.seconds);
 return times
}
export function take(scenes,times,t){
 const index=Math.max(0,Math.min(scenes.length-1,times.findLastIndex(x=>x<=t)));
 return {index,scene:scenes[index],progress:val((t-times[index])/scenes[index].seconds,0,1,0)}
}
