// Fractions of scene time survive cuts, reordering and retiming.
export const tracks={camera:'Камера',book:'Книга',light:'Свет',sound:'Звук',stock:'Материал',binding:'Переплёт',set:'Среда'};
export const layouts={
 gravity:'Гравитация',explode:'Взрыв-схема',gallery:'Галерея',layers:'Слои',custom:'Композиция',
 accordion:'Гармошка',sphere:'Сфера',cascade:'Каскад',vortex:'Вихрь',
 dna:'ДНК',mobius:'Лента Мёбиуса',petals:'Цветок',solar:'Солнечная система',
 rain:'Дождь',flock:'Рой',domino:'Домино',rooms:'Архитектура',stairs:'Бесконечная лестница',
 cube:'Куб',drain:'Водоворот',float:'Невесомость',burst:'Взрыв из корешка',fabric:'Ткань',path:'Траектория'
};
export const skins={paper:'Бумага',cloth:'Ткань',vinyl:'Винил',metal:'Металл',plastic:'Пластик',board:'Фактурный картон'};
export const neutral=[0,0,1,1];
const val=(v,min,max,d)=>Number.isFinite(v)?+Math.min(max,Math.max(min,v)).toFixed(4):d;
export const clamp=v=>val(v,0,1,0);
export function channel(input={},progress=true){
 const curve=neutral.map((d,i)=>val(input?.curve?.[i],0,1,d));
 const points=new Map();
 if(Array.isArray(input?.points))for(const p of input.points.slice(0,16)){
  if(!Number.isFinite(p?.at)||!Number.isFinite(p.v))continue;
  const at=clamp(p.at);points.set(at,{at,v:val(p.v,0,progress?1:2,1)})
 }
 return {curve,points:[...points.values()].sort((a,b)=>a.at-b.at)}
}
export function channels(o){
 return {camera:channel(o?.camera),book:channel(o?.book),light:channel(o?.light,false),sound:channel(o?.sound,false),stock:channel(o?.stock),binding:channel(o?.binding),set:channel(o?.set)}
}
export function cubic(x,[a,b,c,d]){
 if(x<=0||x>=1||a===b&&c===d)return x;
 const bez=(t,l,r)=>t*(3*(1-t)*((1-t)*l+t*r)+t*t);
 let lo=0,hi=1;
 for(let i=0;i<17;i++){
  const t=(lo+hi)*.5;
  if(bez(t,a,c)<x)lo=t;else hi=t;
 }
 return bez((lo+hi)*.5,b,d)
}
export function sample(ch,t,progress=true){
 if(!ch)return progress?t:1;
 let l={at:0,v:progress?0:1},r={at:1,v:1};
 for(const p of ch.points){if(p.at<=t)l=p;else{r=p;break}}
 if(l.at===t||r.at<=l.at)return l.v;
 return l.v+(r.v-l.v)*cubic((t-l.at)/(r.at-l.at),ch.curve)
}
export function lamp(o={}){
 return {x:val(o?.x,-8,8,-3),y:val(o?.y,-8,8,2),z:val(o?.z,.5,8,5),gain:val(o?.gain,0,2,1)}
}
export function placement(o={}){
 return {page:val(Math.round(o.page),1,600,1),x:val(o.x,-10,10,0),y:val(o.y,-7,7,0),z:val(o.z,-14,12,0),scale:val(o.scale,.15,3,1),angle:val(o.angle,-180,180,0),tilt:val(o.tilt,-85,85,0)}
}
export function forces(o={}){
 return {
  paper:o?.paper===true,collisions:o?.collisions!==false,sag:val(o?.sag,0,100,60),shadows:val(o?.shadows,0,100,68),
  settle:o?.settle===true,drop:val(o?.drop,1,18,4),
  gravity:val(o?.gravity,-100,100,0),wind:val(o?.wind,0,100,0),heading:val(o?.heading,-180,180,0),
  noise:val(o?.noise,0,100,0),tether:val(o?.tether,0,100,0),
  x:val(o?.x,-100,100,0),y:val(o?.y,-100,100,0),z:val(o?.z,-12,12,0),
  spring:val(o?.spring,0,100,0),lag:val(o?.lag,-100,100,0),
  spin:val(o?.spin,-180,180,0),axis:['x','y','z'].includes(o?.axis)?o.axis:'y',
  depth:val(o?.depth,0,200,100),manual:o?.manual===true,progress:val(o?.progress,0,100,100)
 }
}
export function linePoints(v){
 if(!Array.isArray(v))return [];
 const points=[];
 for(const a of v.slice(0,320)){
  if(!Array.isArray(a)||!Number.isFinite(a[0])||!Number.isFinite(a[1]))continue;
  const x=clamp(a[0]),y=clamp(a[1]),last=points.at(-1);
  if(!last||Math.hypot(x-last[0],y-last[1])>.001)points.push([x,y])
 }
 return points
}
export function studioOptions(d,pages){
 const placed=new Map();
 if(Array.isArray(d.placed))for(const item of d.placed.slice(0,300))if(Number.isInteger(item?.page)&&item.page<=pages&&item.page>0)placed.set(item.page,placement(item));
 return {forces:forces(d.forces),path:linePoints(d.path),threadVisible:d.threadVisible!==false,skin:typeof d.skin==='string'&&Object.hasOwn(skins,d.skin)?d.skin:'paper',lamps:d.lamps===true,
  key:lamp(d.key),rim:lamp(d.rim??{x:2,y:4,z:2}),placed:[...placed.values()],
  scatter:val(d.scatter,0,100,50),inertia:val(d.inertia,0,100,48),fanCount:val(Math.round(d.fanCount),1,4,1),
  diffusion:val(d.diffusion,0,100,45),fiber:val(d.fiber,0,100,40)}
}
export function optics(s){
 return {tracks:channels(s.tracks),dof:val(s.dof,0,100,0),blur:val(s.blur,0,100,0),
  lock:s.lock===true,fx:val(s.fx,0,100,50),fy:val(s.fy,0,100,50)}
}
