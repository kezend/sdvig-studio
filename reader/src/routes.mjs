import {formations} from './performance.mjs';
import {deskViews} from './direction.mjs';
const flightViews=['case','seam','reverse',...deskViews,'show',...formations];
// Public URLs are relative to the document, including under a Pages project path.
export const slug = {read:'reading',studio:'studio',spine:'binding',orbit:'flight',shot:'frames',plan:'flatplan'};
export const names = {read:'Чтение',studio:'Студия',spine:'Переплёт',orbit:'Полёт',shot:'Кадры',plan:'Флэтплан'};
const aliases = {read:'read',page:'read',spread:'read',spine:'spine',orbit:'orbit',shot:'shot',gallery:'plan',plan:'plan',contents:'read',toc:'read',
 ...Object.fromEntries(Object.entries(slug).map(([k,v])=>[v,k]))};
export const chapters = [
 [1,'Титул'],[2,'Содержание'],[3,'Введение'],[5,'Материал, источники и структура'],[7,'Что проектируется при генерации'],[9,'Сравнение изменений формы'],[11,'Генеративный дизайн'],[13,'Композиция по правилам'],
 [21,'Алгоритмическая графика'],[30,'Параметры и процедуры'],[41,'Внешние данные'],[49,'Машинное обучение'],
 [59,'Выводы по второй главе'],[60,'Генеративность в типографике'],[61,'Повторение и случайность'],[67,'Параметры букв'],[77,'Модули и текст'],
 [89,'Участие читателя'],[99,'Нейросети и знаки'],[110,'Выводы по третьей главе'],[111,'Итоговые выводы'],[114,'Визуальный итог'],
 [117,'Текстовые источники'],[121,'Источники изображений']
];
export function spreadAt(p,count,split=false){
 if(split?.rows)return split.rows[split.layers[p]?.slot/2]||[];
 const start=split===true?p-((p-1)%2):p-p%2;
 return [start,start+1].filter(n=>n>=1&&n<=count);
}
export function planRows(count,individual=false,split=false){
 const rows=[];
 for(let p=1;p<=count;){
  const row=individual?[p]:spreadAt(p,count,split);
  rows.push(row);p=row[row.length-1]+1;
 }
 return rows;
}
export function hashFor({mode,page=1,one=false,look=1,focus='case',individual=false,top=false,angle='spread'},count=125,split=false){
 const root='#'+slug[mode];
 if(mode==='plan')return root+(page>1?'/'+page:'')+(individual?'?view=pages':'');
 if(mode==='shot')return root+'/'+(look+1);
 const light=look>=0&&look<8&&look!==1?'?light='+(look+1):'';
 if(mode==='spine')return root+'/'+focus+light+(page===114?'':(light?'&':'?')+'page='+page);
 if(mode==='orbit'&&flightViews.includes(angle))return root+'/'+page+light+(light?'&':'?')+'view='+angle;
 if(mode==='read'){
  if(one)return root+'/'+page;
  const pair=spreadAt(page,count,split);
  if(pair.length===1)return page===1?root:root+'/spread/'+page;
  return root+'/'+pair.join('-');
 }
 const overhead=mode==='studio'&&top?(light?'&':'?')+'view=top':'';
 return root+'/'+page+light+overhead;
}
export function parseHash(hash,count=125,narrow=false){
 const [path,query='']=hash.replace(/^#\/?/,'').toLowerCase().split('?');
 const [name,segment,tail]=path.split('/');
 const mode=Object.hasOwn(aliases,name)?aliases[name]:'studio';
 const opts=new URLSearchParams(query), value=tail||segment||opts.get('page')||'';
 const bounded=(v,max,defaultValue)=>/^\d+$/.test(v)?Math.min(max,Math.max(1,Number(v))):Math.min(defaultValue,max);
 const page=name==='contents'||name==='toc'?Math.min(count,2):bounded(value.split(/[-–]/)[0],count,['plan','read'].includes(mode)?1:114);
 const pair=name==='spread'||segment==='spread'||/^[0-9]+[-–][0-9]+$/.test(value)||opts.get('view')==='spread';
 const one=mode==='read'?!pair&&(!!value||name==='page'||name==='toc'||name==='contents'||narrow):narrow;
 const look=mode==='shot'?bounded(segment,7,2)-1:bounded(opts.get('light'),8,2)-1;
 const focus=['case','seam','macro','top'].includes(segment)?segment:'case';
 const angle=mode==='orbit'&&flightViews.includes(opts.get('view'))?opts.get('view'):'spread';
 return {mode,angle,top:mode==='studio'&&opts.get('view')==='top',page:mode==='spine'?bounded(opts.get('page')||'',count,114):mode==='shot'?Math.min(count,114):page,one,look,focus,individual:opts.get('view')==='pages'};
}
