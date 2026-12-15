import {chapters,planRows,hashFor} from './routes.mjs';
const $=id=>document.getElementById(id);
const el=(tag,cls,txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};

// Keep the two halves of a spread adjacent, including the single opening page.
export function flatplan({pages,fit,open,changed,close}){
 const scroll=$('thumbs'),grid=$('gallery'),jump=$('goto'),chap=$('chapter');
 let rev=0,observer,model,individual=false,scale=0,current=1,returnFocus;
 const active=()=>!scroll.hidden;
 function link(route,title,cls){
  const a=el('a',cls);
  a.href=hashFor(route,model.total,model.split);
  a.setAttribute('aria-label',title);a.title=title;
  if(model.pdf)a.removeAttribute('href'),a.tabIndex=0,a.setAttribute('role','button');
  a.onclick=e=>{
   if(!model.pdf&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
   e.preventDefault();current=route.page;changed(current,individual);open(route);
  };
  if(model.pdf)a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();a.click()}};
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
  current=Math.max(1,Math.min(model.total,Math.round(p)||1));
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
  if(!model.pdf)chap.value=String(chapters.filter(([n])=>n<=current).at(-1)[0]);
 }
 function render(center){
  observer?.disconnect();
  const run=++rev,{total,pdf,split}=model;
  const rows=planRows(total,individual,split);
  const queue=[];let drawing=false;
  async function draw(){
   if(drawing)return;drawing=true;
   while(run===rev&&queue.length){
    const img=queue.shift(),p=Number(img.dataset.p);
    if(!img.isConnected)continue;
    try{
     const {ix,pair,right}=model.sourceLayer(split,p);
     const {canvas}=await pdf.render(ix,pair?620:440,{previewOnly:true});
     if(run===rev)img.replaceWith(fit(canvas,pair,right,304));
     canvas.width=canvas.height=1;
    }catch{img.alt='Страница '+p}
   }
   drawing=false;
  }
  if(pdf)observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);queue.push(entry.target)}
   draw();
  },{root:scroll,rootMargin:'180px'});
  grid.replaceChildren();grid.classList.toggle('leaves',individual);
  $('overview').textContent='Флэтплан';
  $('fpCount').textContent=total+' стр.';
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
    const img=el('img','');img.src=pdf?'icon.svg':pages[n-1].replace('pages/','small/');
    img.alt='';img.dataset.p=n;img.loading='lazy';img.decoding='async';
    leaf.append(img);main.append(leaf);if(pdf)observer.observe(img);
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
 $('jump').onclick=()=>open({mode:'read',page:Math.min(model.total,Math.max(1,Math.round(+jump.value)||1)),one:true});
 jump.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('jump').click()}};
 jump.oninput=()=>{if(+jump.value>0&&+jump.value<=model.total){const value=jump.value;move(+value);jump.value=value}};
 chap.onchange=()=>move(+chap.value);
 $('closethumbs').onclick=close;
 for(const [p,t] of chapters){const o=el('option','',p+'   ·   '+t);o.value=p;chap.append(o)}
 window.addEventListener('resize',()=>{if(active())size()});
 return {
  active,
  show(data,selectNumber=false){
   if(!active())returnFocus=document.activeElement;
   model=data;current=data.page;individual=data.individual;scale=0;
   chap.hidden=!!data.pdf;jump.max=data.total;
   scroll.hidden=false;$('hud').inert=true;$('scene').inert=true;
   render(data.center);if(selectNumber){jump.focus();jump.select()}
   else $('closethumbs').focus({preventScroll:true});
  },
  hide(){
   if(!active())return;
   rev++;observer?.disconnect();scroll.hidden=true;grid.replaceChildren();
   $('hud').inert=false;$('scene').inert=false;
   if(returnFocus?.isConnected)returnFocus.focus?.({preventScroll:true});
  },
  get page(){return current},get individual(){return individual}
 };
}
