import {placement,lamp} from '../lib/motion.mjs';
const clamp=v=>Math.min(.95,Math.max(.05,v));
const element=(name,attr={},text='')=>{
 const el=document.createElement(name);
 for(const [k,v] of Object.entries(attr))el.setAttribute(k,v);
 el.textContent=text;return el
};
export function guides(space,settings,send){
 const layer=element('div',{class:'authorGuides'}),bar=element('div',{class:'guideBar'});
 const box=element('div',{class:'guideBox'}),marks=element('div',{class:'guideMarks'});
 let active='',selected=new Set(),drag=null,snap=true,anchors=[],frame=0;
 layer.append(marks,box,bar);box.hidden=true;layer.hidden=true;document.body.appendChild(layer);
 const at=e=>({x:e.clientX/innerWidth,y:e.clientY/innerHeight});
 const fraction=x=>(x*100).toFixed(3)+'%';
 const position=(el,x,y)=>{el.style.left=fraction(x);el.style.top=fraction(y)};
 function action(name,fn,pressed,disabled=false){
  const button=element('button',{type:'button'},name);
  if(pressed!=null)button.setAttribute('aria-pressed',String(pressed));
  button.onclick=fn;button.disabled=disabled;bar.appendChild(button)
 }
 function toolbar(){
  bar.replaceChildren();
  if(active==='lights')bar.appendChild(element('span',{},'Перетащи источник света'));
  if(active==='select'){
   bar.appendChild(element('span',{},selected.size?'Выбрано · '+selected.size:'Обведи развороты'));
   action('По горизонтали',()=>align('y'),null,selected.size<2);
   action('По вертикали',()=>align('x'),null,selected.size<2);
   action('Сетка',()=>{snap=!snap;toolbar()},snap);
   action('Сбросить',()=>{const placed=settings().design.placed.filter(p=>!selected.has(p.page));send({placed});selected.clear();toolbar()},null,!selected.size)
  }
  action('Готово',()=>show(''))
 }
 function show(mode){
  active=mode;selected.clear();drag=null;
  layer.hidden=!active;box.hidden=true;toolbar();paint();
  document.body.classList.toggle('editing-guides',!!mode)
 }
 function change(update){
  const placed=new Map(settings().design.placed.map(v=>[v.page,v]));
  for(const a of anchors)if(selected.has(a.page)){
   const v=placement(update(a.p));placed.set(v.page,v)
  }
  send({placed:[...placed.values()].slice(0,300)})
 }
 function align(axis){
  const chosen=anchors.filter(a=>selected.has(a.page));if(!chosen.length)return;
  const mid=chosen.reduce((n,a)=>n+a.p[axis],0)/chosen.length;
  change(p=>({...p,[axis]:snap?Math.round(mid*4)/4:mid}))
 }
 function paint(){
  if(!active||!space()||drag)return;
  marks.replaceChildren();
  const marker=(x,y,name,id,on)=>{
   const m=element('button',{'data-id':id,'aria-pressed':String(on),'aria-label':name},name);
   position(m,x,y);marks.appendChild(m)
  };
  if(active==='lights'){
   for(const k of ['key','rim']){
    const {x,y}=space().lampPoint(k);
    marker(clamp(x),clamp(y),k==='key'?'Рисующий':'Контровой',k,k==='key')
   }
  }else{
   anchors=space().anchors();
   for(const a of anchors)if(a.x>=0&&a.x<=1&&a.y>=0&&a.y<=1)marker(a.x,a.y,String(a.page),a.page,selected.has(a.page))
  }
 }
 function update(){
  if(!active||frame)return;
  frame=requestAnimationFrame(()=>{frame=0;paint()})
 }
 layer.onpointerdown=e=>{
  if(bar.contains(e.target))return;
  const pos=at(e),el=e.target.closest('button'),id=el?.dataset.id;
  if(active==='lights'&&!id)return;
  e.preventDefault();layer.setPointerCapture(e.pointerId);
  if(active==='lights')drag={kind:'light',id,el,pos};
  else if(id){
   const p=Number(id);
   if(e.shiftKey&&selected.has(p))selected.delete(p);
   else{if(!e.shiftKey&&!selected.has(p))selected.clear();selected.add(p)}
   drag={kind:'move',pos};toolbar()
  }else{
   if(!e.shiftKey)selected.clear();
   drag={kind:'rect',pos,add:new Set(selected)};box.hidden=false;
   position(box,pos.x,pos.y);box.style.width=box.style.height='0'
  }
 };
 layer.onpointermove=e=>{
  if(!drag||!layer.hasPointerCapture(e.pointerId))return;
  const {kind,pos}=drag,p=at(e);
  if(kind==='light'){
   position(drag.el,clamp(p.x),clamp(p.y));
   const point=space().planePoint(p.x,p.y,.16);
   if(point)send({[drag.id]:lamp({...settings().design[drag.id],x:point.x,y:point.y}),lamps:true},true)
  }else if(kind==='move'){
   for(const m of marks.children)if(selected.has(+m.dataset.id))m.style.translate=(p.x-pos.x)*innerWidth+'px '+(p.y-pos.y)*innerHeight+'px'
  }else{
   const x=Math.min(p.x,pos.x),y=Math.min(p.y,pos.y),w=Math.abs(p.x-pos.x),h=Math.abs(p.y-pos.y);
   position(box,x,y);box.style.width=fraction(w);box.style.height=fraction(h);
   selected=new Set(drag.add);
   for(const a of anchors)if(a.x>=x&&a.x<=x+w&&a.y>=y&&a.y<=y+h)selected.add(a.page);
   for(const m of marks.children)m.setAttribute('aria-pressed',String(selected.has(+m.dataset.id)));
   toolbar()
  }
 };
 layer.onpointerup=e=>{
  if(!drag)return;
  const {kind,pos}=drag,p=at(e);
  if(kind==='move'&&Math.hypot(pos.x-p.x,pos.y-p.y)>.002){
   change(a=>{
    const from=space().planePoint(pos.x,pos.y,a.z,true),to=space().planePoint(p.x,p.y,a.z,true);
    if(!from||!to)return a;
    const move=axis=>{const x=a[axis]+to[axis]-from[axis];return snap?Math.round(x*4)/4:x};
    return {...a,x:move('x'),y:move('y')}
   })
  }
  if(kind==='light'){
   const v=space().planePoint(p.x,p.y,.16);
   if(v)send({[drag.id]:lamp({...settings().design[drag.id],x:v.x,y:v.y}),lamps:true})
  }
  drag=null;box.hidden=true;toolbar();update()
 };
 layer.onpointercancel=()=>{drag=null;box.hidden=true;update()};
 return {show,update,get active(){return active}}
}
