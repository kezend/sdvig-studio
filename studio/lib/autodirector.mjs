import {shot} from './design.mjs';
import {needsField} from '../reader-src/movie.mjs';

// The edit is ordinary scene data. Only the editor needs the scoring and
// selection logic. Public readers can replay the saved take without analysing.
export const styles={
 museum:{name:'Музейный',caption:'Мягкий свет, медленный облёт и паузы на деталях переплёта.',pace:5.7,
  open:'cover',close:'close',middle:['open','spread','turn','over','fan','spine','gallery','spread','turn'],
  moves:['still','swing','slide','out'],light:[1,4,1],ground:'#242321',rate:78,weight:[1.2,1.35,1,1.45],score:[.5,.18,.38]},
 type:{name:'Экспериментальная типографика',caption:'Контрастные полосы, короткие склейки и переходы между разлётами.',pace:2.6,
  open:'over',close:'cover',middle:['wave','accordion','over','turn','layers','fabric','spread','cascade','dna'],
  moves:['in','slide','arc','out'],light:[5,6,5],ground:'#141419',rate:126,weight:[1.2,.72,1.15,.84],score:[.7,.3,1.12]},
 architecture:{name:'Архитектурный',caption:'Прямые линии, боковой проезд и перестроение из плоскости в объём.',pace:4.2,
  open:'spine',close:'cover',middle:['over','rooms','stairs','cube','turn','end','gallery','explode','over'],
  moves:['slide','still','arc','swing'],light:[4,6,4],ground:'#dadbd9',rate:95,weight:[.95,1.15,1.35],score:[.8,.1,.76]},
 minimal:{name:'Минимализм',caption:'Один фон, ровный свет и долгие статичные планы с чистыми полями.',pace:6.3,
  open:'cover',close:'back',middle:['open','over','turn','table','over','spread','turn','end','layers'],
  moves:['still','still','out','slide'],light:[4,4,4],ground:'#eeeeeb',rate:70,weight:[1,1.12,1,1.15],score:[.67,-.22,-.28]},
 chaos:{name:'Хаос',caption:'Резкие ускорения, смена направления и разлёты по дуге.',pace:2.1,
  open:'burst',close:'close',middle:['vortex','drain','turn','flock','sphere','over','dna','tunnel','spread'],
  moves:['arc','out','swing','in'],light:[5,2,7],ground:'#100d14',rate:158,weight:[1.6,.68,.85,1.28],score:[.65,1.12,.4]},
 ad:{name:'Издательская реклама',caption:'Обложка, развороты с яркой графикой, эффектный разлёт и финал с книгой.',pace:3.3,
  open:'cover',close:'close',middle:['open','turn','wave','petals','over','spine','fan','ring','spread'],
  moves:['in','slide','swing','out'],light:[4,1,5],ground:'#222221',rate:105,weight:[1.2,.94,1,.75],score:[.86,.97,.45]}
};
const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
const pick=(a,i)=>a[i%a.length];
export function editLength(style,seconds){
 return bound(Math.round(seconds/styles[style].pace),3,32)
}
function splitTime(seconds,weights){
 // Assign a second per shot first. Rounding boundaries (not durations)
 // preserves the exact requested running time at millisecond precision.
 const rest=Math.round(seconds*1000)-1000*weights.length,total=weights.reduce((a,b)=>a+b,0);
 let sum=0,last=0;
 return weights.map(w=>{
  sum+=w;
  const edge=Math.round(rest*sum/total),length=1000+edge-last;
  last=edge;
  return length/1000
 })
}
const hash=(k,seed)=>{let x=Math.imul(k+13,2654435761)^Math.imul(seed+31,2246822507);x=Math.imul(x^x>>>16,2246822507);return ((x^x>>>13)>>>0)/4294967296};
function chooseRows(rows,metrics,style,count,seed,start){
 const seen=new Set(),usable=rows.map((row,i)=>{
  const stat=row.map(p=>metrics?.[p-1]).filter(x=>x);
  const mean=k=>stat.length?stat.reduce((n,r)=>n+(r[k]||0),0)/stat.length:0;
  const [a,b,c]=style.score;
  const interesting=stat.some(x=>x.contrast>.045||x.edges>.025||x.chroma>.16);
  return {i,rank:mean('contrast')*a+mean('chroma')*b+mean('edges')*c,blank:stat.length&&!interesting}
 });
 const inside=usable.filter(x=>rows[x.i].length>1);
 const main=inside.length?inside:usable,ink=main.filter(x=>!x.blank);
 const pool=ink.length?ink:main;
 const out=[];
 for(let n=0;n<count;n++){
  if(seen.size===pool.length)seen.clear();
  const target=(n+.5)/count;
  let best=-Infinity,which=0;
  for(const item of pool){
   const {i,rank}=item;
   if(seen.has(i))continue;
   const distance=Math.abs((i+.5)/rows.length-target);
   const score=rank-distance*1.72+hash(i+n*137,seed)*.27-(out.at(-1)===i?2:0);
   if(score>best){best=score;which=i}
  }
  if(n===0&&start>0){const k=rows.findIndex(r=>r.includes(start));if(k>=0)which=k}
  if(pool.some(x=>x.i===which))seen.add(which);
  out.push(which)
 }
 return out
}
/** @param {{style?:string,seconds?:number,rows:number[][],metrics?:Array<{blank:boolean,contrast:number,chroma:number,edges:number}>,variant?:number,start?:number}} options */
export function autoEdit({style='ad',seconds=20,rows,metrics=[],variant=0,start=0}){
 if(!rows?.length||!rows[0].length)throw Error('Для показа нужна хотя бы одна страница.');
 if(!Object.hasOwn(styles,style)||!Number.isFinite(seconds)||seconds<6||seconds>120)throw Error('Выбери стиль и длительность от 6 до 120 секунд.');
 const p=styles[style],n=editLength(style,seconds),pages=rows.at(-1).at(-1);
 const seed=bound(Math.trunc(variant)||0,0,9999);
 const middle=Array.from({length:n-2},(_,i)=>pick(p.middle,i+seed*3));
 // Even a very short cut should show the contents of the book.
 if(n===3)middle[0]=({architecture:'rooms',type:'wave',chaos:'over',minimal:'over',museum:'open',ad:'turn'})[style];
 if(n===4&&['ad','type','architecture'].includes(style))middle.splice(0,2,'over',p.middle.find(kind=>needsField({kind})));
 const kinds=[p.open,...middle,p.close].map(k=>k==='turn'&&rows.length<2?'spread':k);
 const content=k=>!['cover','spine','back','end','close'].includes(k);
 const indices=chooseRows(rows,metrics,p,kinds.filter(content).length,seed,start);
 const lengths=splitTime(seconds,kinds.map((kind,i)=>pick(p.weight,i+seed)*(kind==='turn'?1.22:1)));
 let pointer=0,row=indices[0]??0;
 return kinds.map((kind,i)=>{
  const prev=kinds[i-1],field=needsField({kind}),first=i===0,last=i===n-1;
  if(content(kind)){
   const chosen=indices[pointer++];
   const dir=chosen<row?-1:1;
   row=kind==='turn'&&['open','over','spread','turn'].includes(prev)&&rows[row+dir]&&!rows[row+dir].every(p=>metrics?.[p-1]?.blank)?row+dir:chosen
  }
  const link=field&&needsField({kind:prev}),gentle=style==='museum'||style==='minimal';
  const move=kind==='turn'?'still':kind==='close'?'out':pick(p.moves,i+seed);
  const join=first?'cut':link?'morph':prev==='open'&&kind==='turn'?'glide':style==='museum'||last&&style==='ad'?'fade':'cut';
  // Mid-turn the upright leaf rises above the spread, especially on wide screens.
  const zoom=kind==='turn'?80:field?(gentle?85:92):move==='in'||move==='out'?87:94;
  const swish=style==='chaos';
  return shot({kind,page:rows[row][0],seconds:lengths[i],move,light:pick(p.light,i+seed),join,background:p.ground,
   zoom,rate:field?p.rate:100,speed:gentle?83:swish?145:108,hand:swish?14:0,reverse:field&&swish&&i%3===2,
   tracks:gentle?{camera:{curve:[.37,.05,.55,1]}}:swish?{camera:{curve:[.64,0,.24,1]}}:undefined},pages)
 })
}
