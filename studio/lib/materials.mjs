// One-based printed folios, never PDF indices or spread numbers.
export const bindings={
 open:['Открытый корешок','Сшитые тетради и жёсткие крышки'],
 staples:['Скобы','Две металлические скобы по сгибу'],
 singer:['Зингер','Частая машинная строчка по корешку'],
 knot:['Стежок и узелок','Хлопковый шнур с двумя свободными концами'],
 glue:['Клеевой · КБС','Прямой корешок с биговкой у обложки'],
 otabind:['Отабинд','Корешок обложки отстаёт от блока'],
 case5:['Твёрдый № 5','Тканевая полоса и три ленты ляссе'],
 case8:['Переплёт № 8','Отдельная накладка на корешке и две жёсткие сторонки'],
 case9:['Переплёт № 9','Льняная окантовка блока между накладными крышками'],
 flap:['Три сгиба','Сшитые тетради и обложка с загнутым клапаном'],
 swiss:['Швейцарский','Блок закреплён на задней стороне обложки. Передняя открывается отдельно'],
 coptic:['Коптский','Открытые сгибы соединены цепочками из нитей'],
 japanese:['Японский · ёцумэ-тодзи','Четыре прокола вдоль края. Шнур охватывает корешок и углы'],
 wire:['Двойная пружина · Wire-O','Парные металлические петли и прямоугольная перфорация'],
 coil:['Спираль','Непрерывная цветная спираль и круглые отверстия'],
 screws:['Винты','Три латунные головки на жёсткой планке у края']
};
// This catalogue describes the visible sewing on the model, not an
// assumption about techniques hidden underneath a case or behind tape.
const sewn=new Set(['open','singer','knot','flap','japanese','coptic']);
export const hasStitches=type=>sewn.has(type);
export const usesThread=s=>!!s&&hasStitches(s.bindingType)&&s.design?.threadVisible!==false;
export const swatch={
 open:['#142544','#cd240b'],staples:['#242426','#cd240b'],singer:['#00ac99','#133c3c'],
 knot:['#17181b','#ed208a'],glue:['#b5ab9e','#cd240b'],otabind:['#e8e2d4','#cd240b'],
 case5:['#174539','#cd240b'],case8:['#e8ad16','#cd240b'],case9:['#b8aa94','#cd240b'],
 flap:['#373839','#cd240b'],swiss:['#2845b5','#eeeeea'],coptic:['#273529','#e1b155'],
 japanese:['#1e2d49','#e5dbb6'],wire:['#3b3d42','#cd240b'],coil:['#e95720','#cd240b'],screws:['#372622','#cd240b']
};
export const families={
 'Брошюры':['staples','singer','knot'],
 'Открытый шов':['open','coptic','japanese'],
 'Мягкая обложка':['glue','otabind','swiss','flap'],
 'Твёрдые крышки':['case5','case8','case9'],
 'Механические':['wire','coil','screws']
};
export const inkStyles={process:'Цвет',white:'Белила',opaque:'Цвет + белила'};
export const defaultMaterials={bindingType:'glue',thread:'#cd240b',vellum:[],translucency:74,vellumInk:'process'};
export function materials(s,pages){
 return {
  bindingType:typeof s.bindingType==='string'&&Object.hasOwn(bindings,s.bindingType)?s.bindingType:defaultMaterials.bindingType,
  thread:typeof s.thread==='string'&&/^#[a-f0-9]{6}$/i.test(s.thread)?s.thread:defaultMaterials.thread,
  vellum:[...new Set((Array.isArray(s.vellum)?s.vellum:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=pages))].sort((a,b)=>a-b),
  vellumInk:typeof s.vellumInk==='string'&&Object.hasOwn(inkStyles,s.vellumInk)?s.vellumInk:'process',
  translucency:Number.isFinite(s.translucency)?Math.round(Math.max(15,Math.min(95,s.translucency))):defaultMaterials.translucency
 };
}
export function pageRange(text,limit){
 const pages=new Set();
 if(!text.trim())return [];
 for(const piece of text.trim().replace(/\s*[-–—]\s*/g,'-').split(/[,;\s]+/)){
  if(!/^\d{1,3}(-\d{1,3})?$/.test(piece))return null;
  const [a,b=a]=piece.split('-').map(Number);
  if(a<1||a>b||b>limit)return null;
  for(let n=a;n<=b;n++)pages.add(n);
 }
 return [...pages].sort((a,b)=>a-b);
}
export function ranges(pages){
 const parts=[];
 for(let i=0;i<pages.length;i++){
  const start=pages[i];
  while(pages[i+1]===pages[i]+1)i++;
  parts.push(start===pages[i]?String(start):start+'–'+pages[i]);
 }
 return parts.join(', ');
}

// Ratios relative to the sewn reference model. These are viewing parameters,
// not a thickness quote for a print run.
export function structure(type,pages){
 const soft=['staples','singer','knot'].includes(type);
 const thick=Math.min(1,Math.max(0,pages/160));
 const flat=['otabind','swiss','coptic','wire','coil'].includes(type);
 const pinned=['japanese','screws'].includes(type);
 const depth=soft?.16+.16*thick:({glue:.45+.4*thick,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08})[type]||1;
 return {depth,pile:soft?.28:flat?.78:type==='glue'?.87:1,
  ridge:flat?.19:soft?.35:pinned?1.67:type==='glue'?1.66:1,
  open:pinned?.31:type==='glue'?.165:flat?0:soft?.08:type==='case5'?.09:.03,
  flexibility:flat?1.07:pinned?.67:soft?1.18:1,soft,pinned,flat}
}
