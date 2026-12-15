// The editor can export a single page between two intact spreads. A solo
// page has an unprinted facing side in 3D, never an extra number in the book.
// Slots are the left and right meshes. Folios are sequential and one-based.
export function pdfLayout(wide) {
 if(!wide.length)throw Error('Пустой PDF');
 if(wide.every(v=>!v))return {format:'single',total:wide.length};
 if(wide.every(Boolean))return {format:'spread',total:wide.length*2};
 if(!wide[0]&&wide.slice(1).every(Boolean))return {format:'mixed',total:wide.length*2-1};
 const slots=[],layers=[null],rows=[];
 for(const [ix,pair] of wide.entries()){
  const n=layers.length;
  const row=pair?[n,n+1]:[n];
  const slot=slots.length;
  slots.push(pair?n:0,row.at(-1));
  rows.push(row);
  for(const p of row)layers.push({ix,pair,right:p!==n,slot});
 }
 return {format:'rows',rows,layers,slots,total:layers.length-1};
}
export async function inspectPdf(doc,active=()=>true){
 const wide=[];
 for(let i=0;i<doc.count;i++){
  if(!active())return null;
  const {width,height}=await doc.size(i);
  wide.push(width/height>1.13);
 }
 return pdfLayout(wide)
}
export function sourceLayer(split,p){
 if(split?.layers)return split.layers[p];
 if(split==='mixed')return {ix:Math.floor(p/2),pair:p>1,right:p%2===1&&p>1};
 return {ix:split?Math.floor((p-1)/2):p-1,pair:!!split,right:!!split&&p%2===0};
}
export function leftSlot(split,p){
 return split?.layers?split.layers[p].slot:split===true?p-(p-1)%2:p-p%2
}
export function folioAt(split,slot){
 return split?.slots?split.slots[slot]||0:slot
}
export function adjacent(split,p,dir){
 const a=leftSlot(split,p);
 if(split?.rows)return split.rows[a/2+dir]?.[0]||0;
 return dir>0?a+2:a<=1?0:Math.max(1,a-2)
}

// A reader-facing right page and the next left are two faces of one
// physical leaf. A blank side is a slot but does not have a printed number.
export function physicalLeaf(split,p,total){
 if(!Number.isInteger(p)||p<1||p>total)return [];
 const left=leftSlot(split,p),recto=folioAt(split,left)!==p;
 const back=folioAt(split,left+(recto?2:-1));
 return (recto?[p,back]:[back,p]).filter(n=>n>0&&n<=total);
}
export function selectedLeaves(split,pages,total){
 return [...new Set(pages.flatMap(p=>physicalLeaf(split,p,total)))].sort((a,b)=>a-b)
}
export function compactLayout(wide){
 const layout=pdfLayout(wide);
 return layout.format==='rows'?layout:layout.format==='mixed'?'mixed':layout.format==='spread';
}
