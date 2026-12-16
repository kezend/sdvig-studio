import {proof} from './vellum.mjs';
import {planRows,hashFor} from './routes.mjs';
const $=id=>document.getElementById(id);
const el=(tag,cls,txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};

// Keep the two halves of a spread adjacent, including the single opening page.
export function flatplan({fit,open,changed,close}){
 const scroll=$('thumbs'),grid=$('gallery'),jump=$('goto');
 let rev=0,observer,model,individual=false,scale=0,current=1,returnFocus;
 const active=()=>!scroll.hidden;
 function link(route,title,cls){
  const a=el('a',cls);
  a.href=hashFor(route,model.total,model.split);
  a.setAttribute('aria-label',title);a.title=title;
  a.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();current=route.page;changed(current,individual);open(route);
  };
  return a;
 }
 function size(){
  const compact=innerWidth<610, width=innerWidth-2*parseFloat(getComputedStyle(scroll).paddingLeft);
  const w=compact?(individual?4:2):Math.max(2,Math.floor((width+14)/(individual?121:195)));
  const limit=Math.max(individual?2:1,Math.min(individual?20:12,Math.floor(width/(individual?72:112))));
  const columns=Math.min(limit,Math.max(individual?2:1,w-scale*(individual?2:1)));
  grid.style.setProperty('--cols',columns);
  $('fpMinus').disabled=scale<=-2||columns>=limit;
  $('fpPlus').disabled=columns<=(individual?2:1);
 }
 function focus(p,center=true){
  current=Math.max(model.firstPage,Math.min(model.total,Math.round(p)||1));
  jump.value=current;
  for(const tile of grid.querySelectorAll('.current'))tile.classList.remove('current');
  const tile=$('leaf-'+current)?.closest('.fp-tile');
  if(tile){
   tile.classList.add('current');
   if(center){
    const t=tile.getBoundingClientRect(), h=$('fpHead').getBoundingClientRect().height;
    scroll.scrollTop+=t.top-(scroll.clientHeight+h-t.height)/2;
   }
  }
 }
 function placeholder(){
  const img=el('img','');img.src='icon.svg';img.alt='';img.loading='lazy';img.decoding='async';
  return img
 }
 function clearCanvases(){
  for(const image of grid.querySelectorAll('canvas'))image.width=image.height=1
 }
 function render(center){
  observer?.disconnect();
  const run=++rev,{total,pdf,split}=model;
  const rows=planRows(total,individual,split).filter(row=>row[0]>=model.firstPage);
  // Observe the persistent leaf wrapper, not the canvas that replaces its
  // placeholder. Scrolling a long book never retains all previously seen pages.
  const queue=new Set(),near=new Set(),pending=new Set(),sheets=new Map();
  const max=innerWidth<=760?2:4;
  const printWidth=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18000000/total)));
  async function draw(){
   while(run===rev&&pending.size<max&&queue.size){
    const leaf=queue.values().next().value;
    queue.delete(leaf);
    if(!leaf.isConnected||!near.has(leaf)||pending.has(leaf))continue;
    const p=Number(leaf.dataset.p),{ix,pair,right}=model.sourceLayer(split,p);
    pending.add(leaf);
    let image;
    try{
     // Reuse a single render for the left and right sides of a spread.
     const sheet=sheets.get(ix)||{users:0,ready:pdf.render(ix,pair?620:440)};
     sheet.users++;sheets.set(ix,sheet);
     let canvas;
     try{
      ({canvas}=await sheet.ready);
      if(run!==rev||!near.has(leaf))continue;
      image=fit(canvas,pair,right,printWidth)
     }finally{
      if(--sheet.users===0){
       sheets.delete(ix);
       if(canvas)canvas.width=canvas.height=1
      }
     }
     const plate=await proof(p,image,{source:pdf,fit,split,total},model.settings);
     if(run===rev&&near.has(leaf))leaf.replaceChildren(plate);
     else plate.width=plate.height=1
    }catch{
     if(image)image.width=image.height=1;
     if(run===rev&&near.has(leaf))leaf.firstElementChild.alt='Страница '+p
    }finally{pending.delete(leaf)}
   }
  }
  observer=new IntersectionObserver(entries=>{
   if(run!==rev)return;
   for(const {target:leaf,isIntersecting} of entries){
    if(isIntersecting){
     near.add(leaf);
     if(!pending.has(leaf)&&!leaf.querySelector('canvas'))queue.add(leaf)
    }else{
     near.delete(leaf);queue.delete(leaf);
     const plate=leaf.querySelector('canvas');
     if(plate){plate.width=plate.height=1;leaf.replaceChildren(placeholder())}
    }
   }
   for(let i=pending.size;i<max&&queue.size;i++)draw()
  },{root:scroll,rootMargin:'240px'});
  clearCanvases();
  grid.replaceChildren();grid.classList.toggle('leaves',individual);
  $('overview').textContent='Флэтплан';
  $('fpCount').textContent=(total-model.firstPage+1)+' стр.';
  for(const b of [$('fpPages'),$('fpPairs')]){
   const yes=individual===(b.id==='fpPages');
   b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes);
  }
  const frag=document.createDocumentFragment();
  for(const row of rows){
   const p=row[0],solo=row.length===1,recto=p===1||!!split?.rows;
   const tile=el('article','fp-tile');
   const main=link({mode:'read',page:p,one:individual},solo?'Читать страницу '+p:'Читать разворот '+row.join('–'),'fp-image');
   const line=el('div','fp-line');
   if(!individual&&solo&&recto)main.append(el('span','fp-empty'));
   for(const n of row){
    const leaf=el('span','fp-leaf');leaf.id='leaf-'+n;
    leaf.dataset.p=n;leaf.append(placeholder());main.append(leaf);observer.observe(leaf);
    const direct=link({mode:'read',page:n,one:true},'Только страница '+n,'fp-page');
    direct.textContent=n;line.append(direct);
   }
   if(!individual&&solo&&!recto)main.append(el('span','fp-empty'));
   const studio=link({mode:'studio',page:p},'Показать в 3D · '+row.join('–'),'fp-3d');
   studio.textContent='3D';line.insertBefore(studio,line.children[1]||null);
   if(solo&&!individual&&recto)line.prepend(studio);
   tile.append(main,line);frag.append(tile);
  }
  grid.append(frag);size();scroll.scrollTop=0;focus(current,center);
 }
 function move(n){focus(n);changed(current,individual)}
 function layout(pages){if(pages===individual)return;individual=pages;scale=0;render(true);changed(current,individual)}
 $('fpPairs').onclick=()=>layout(false);$('fpPages').onclick=()=>layout(true);
 $('fpMinus').onclick=()=>{scale--;size();focus(current)};
 $('fpPlus').onclick=()=>{scale++;size();focus(current)};
 $('jump').onclick=()=>open({mode:'read',page:Math.min(model.total,Math.max(model.firstPage,Math.round(+jump.value)||1)),one:true});
 jump.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('jump').click()}};
 jump.oninput=()=>{if(+jump.value>0&&+jump.value<=model.total){const value=jump.value;move(+value);jump.value=value}};
 $('closethumbs').onclick=close;
 window.addEventListener('resize',()=>{if(active())size()});
 return {
  active,
  show(data,selectNumber=false){
   if(!active())returnFocus=document.activeElement;
   model=data;current=data.page;individual=data.individual;scale=0;
   jump.min=data.firstPage;jump.max=data.total;
   scroll.hidden=false;$('hud').inert=true;$('scene').inert=true;
   render(data.center);if(selectNumber){jump.focus();jump.select()}
   else $('closethumbs').focus({preventScroll:true});
  },
  hide(){
   if(!active())return;
   rev++;observer?.disconnect();observer=null;clearCanvases();scroll.hidden=true;grid.replaceChildren();
   $('hud').inert=false;$('scene').inert=false;
   if(returnFocus?.isConnected)returnFocus.focus?.({preventScroll:true});
  },
  get page(){return current},get individual(){return individual}
 };
}
