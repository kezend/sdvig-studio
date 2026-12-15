export const iso=210/297;
export function validTrim(t){
 return t&&[t.w,t.h].every(v=>Number.isFinite(v)&&v>0&&v<100000)&&t.w/t.h>=.02&&t.w/t.h<=50;
}
// Use an actual sheet, never a width and a height taken from different sheets.
// A folded spread contributes two pages to the most frequent trim.
export function trimOf(sheets,split){
 const classes=new Map();
 sheets.forEach(({width,height},i)=>{
  const w=width*25.4/72/(split[i]?2:1),h=height*25.4/72;
  if(!validTrim({w,h}))return;
  const key=[Math.round(w),Math.round(h)].join(',');
  const c=classes.get(key)||{w:+w.toFixed(3),h:+h.toFixed(3),count:0};
  c.count+=split[i]?2:1;
  classes.set(key,c)
 });
 const [base]=[...classes.values()].sort((a,b)=>b.count-a.count);
 if(!base)return null;
 return {w:base.w,h:base.h,mixed:[...classes.values()].some(t=>Math.abs(t.w-base.w)>.8||Math.abs(t.h-base.h)>.8)};
}
export function trimLabel(t){
 if(!validTrim(t))return 'Формат PDF';
 if(t.estimated)return 'Пропорции '+(t.w/t.h).toFixed(2).replace('.',',')+' × 1';
 const fmt=v=>String(Math.abs(v-Math.round(v))<.14?Math.round(v):Math.round(v*10)/10).replace('.',',');
 const isoName=[[210,297,'А4'],[148,210,'А5'],[297,420,'А3'],[105,148,'А6']].find(([w,h])=>Math.abs(w-Math.min(t.w,t.h))<.45&&Math.abs(h-Math.max(t.w,t.h))<.45);
 return (isoName?isoName[2]+' · ':'')+fmt(t.w)+' × '+fmt(t.h)+' мм';
}
export function autoSplit(sheets){
 const ratio=s=>s.width/s.height;
 // A single cover followed by double-width spreads, even for narrow books.
 const first=ratio(sheets[0]);
 const hasCover=sheets.slice(1).some(s=>Math.abs(ratio(s)/first-2)<.06);
 return sheets.map(s=>hasCover?ratio(s)/first>1.5:ratio(s)>1.13)
}
export function printSize(width,ratio){
 const w=Math.max(1,Math.min(width,Math.floor((width>800?2600:width*2.7)*ratio),Math.round(width*Math.sqrt(ratio/iso))));
 return {w,h:Math.max(1,Math.round(w/ratio))};
}
export function frameScale(ratio){
 const relative=ratio/iso;
 return {x:Math.min(relative,1),y:Math.min(1,1/relative)}
}
