import {formations} from './performance.mjs';
import {deskViews} from './direction.mjs';
const flightViews=['case','seam','reverse',...deskViews,'show',...formations];
// 300 PDF sheets can become at most 600 folios. The reader always passes
// the current edition's exact count to clamp bookmarks from an older version.
export const slug = {read:'reading',studio:'studio',spine:'binding',orbit:'flight',plan:'flatplan'};
export const names = {read:'Чтение',studio:'Студия',spine:'Переплёт',orbit:'Полёт',plan:'Флэтплан'};
const aliases = {read:'read',page:'read',spread:'read',spine:'spine',orbit:'orbit',gallery:'plan',plan:'plan',
 ...Object.fromEntries(Object.entries(slug).map(([k,v])=>[v,k]))};
export function spreadAt(p,count,split=false){
 if(split?.rows)return split.rows[split.layers[p]?.slot/2]||[];
 const start=split===true?p-((p-1)%2):p-p%2;
 return [start,start+1].filter(n=>n>=1&&n<=count);
}
/** @param {number} count @param {boolean} [individual] @param {any} [split] */
export function planRows(count,individual=false,split=false){
 const rows=[];
 for(let p=1;p<=count;){
  const row=individual?[p]:spreadAt(p,count,split);
  rows.push(row);p=row[row.length-1]+1;
 }
 return rows;
}
export function hashFor({mode,page=1,one=false,look=1,focus='case',individual=false,top=false,angle='spread'},count=600,split=false,defaultLook=1){
 const root='#'+slug[mode];
 if(mode==='plan')return root+(page>1?'/'+page:'')+(individual?'?view=pages':'');
 const light=look>=0&&look<8&&look!==defaultLook?'?light='+(look+1):'';
 if(mode==='spine')return root+'/'+focus+light+(light?'&':'?')+'page='+page;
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
export function parseHash(hash,count=600,narrow=false,defaultLook=1){
 const [path,query='']=hash.replace(/^#\/?/,'').toLowerCase().split('?');
 const [name,segment,tail]=path.split('/');
 const mode=Object.hasOwn(aliases,name)?aliases[name]:'studio';
 const opts=new URLSearchParams(query), value=tail||segment||opts.get('page')||'';
 const bounded=(v,max,defaultValue)=>/^\d+$/.test(v)?Math.min(max,Math.max(1,Number(v))):Math.min(defaultValue,max);
 // The standalone book used seven pre-rendered frames. Resolve legacy
 // bookmarks to live shots of this edition instead of loading those stills.
 if(name==='frames'){
  const index=bounded(segment,7,2)-1;
  const focus=index===4?'seam':'case';
  return {mode:index<4?'studio':index===6?'orbit':'spine',angle:index===6?'reverse':'spread',
   top:false,page:1,one:false,look:index,focus,individual:false}
 }
 const page=bounded(value.split(/[-–]/)[0],count,1);
 const pair=name==='spread'||segment==='spread'||/^[0-9]+[-–][0-9]+$/.test(value)||opts.get('view')==='spread';
 const one=mode==='read'?!pair&&(!!value||name==='page'||narrow):narrow;
 const look=bounded(opts.get('light'),8,defaultLook+1)-1;
 const focus=['case','seam','macro','top','head','back'].includes(segment)?segment:'case';
 const angle=mode==='orbit'&&flightViews.includes(opts.get('view'))?opts.get('view'):'spread';
 return {mode,angle,top:mode==='studio'&&opts.get('view')==='top',page:mode==='spine'?bounded(opts.get('page')||'',count,1):page,one,look,focus,individual:opts.get('view')==='pages'};
}
