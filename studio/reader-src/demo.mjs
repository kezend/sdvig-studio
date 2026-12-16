import {demoInfo} from '../lib/main-edition.mjs';
export {demoInfo};

// The thumbnails are packed in sheets for the flatplan and flight modes.
function source(){
 const {version,total:count,columns,thumbWidth:thumb,thumbHeight:height}=demoInfo;
 const slots=columns*columns;
 const thumbnails=new Map();
 function decode(name){
  const image=new Image();
  image.decoding='async';
  image.src='demo/'+version+'/'+name+'.webp';
  return image.decode().then(()=>image)
 }
 function atlas(index){
  if(thumbnails.has(index))return thumbnails.get(index);
  const ready=decode('sheet-'+index).catch(error=>{
   if(thumbnails.get(index)===ready)thumbnails.delete(index);
   throw error
  });
  thumbnails.set(index,ready);
  if(thumbnails.size>2)thumbnails.delete(thumbnails.keys().next().value);
  return ready
 }
 function valid(ix){
  if(!Number.isInteger(ix)||ix<0||ix>=count)throw Error('Нет такого листа')
 }
 return {
  count,
  async size(ix){valid(ix);return {width:demoInfo.width,height:demoInfo.height}},
  async render(ix,width){
   valid(ix);
   const mini=width<=640;
   const image=await (mini?atlas(Math.floor(ix/slots)):decode(String(ix+1).padStart(3,'0')));
   const canvas=document.createElement('canvas');
   const w=canvas.width=mini?thumb:image.naturalWidth,h=canvas.height=mini?height:image.naturalHeight;
   const x=mini?ix%columns*w:0,y=mini?Math.floor(ix%slots/columns)*h:0;
   canvas.getContext('2d',{alpha:false}).drawImage(image,x,y,w,h,0,0,w,h);
   return {canvas}
  },
  releaseThumbs(){thumbnails.clear()},
  close(){thumbnails.clear()}
 }
}

export function demoPublication(leafSettings){
 const {version,total,title,author,trim,flight}=demoInfo;
 return {
  preview:false,id:null,contents:demoContents,demo:'sdvig',versionId:version,title,author,
  // Folio 1 is the outside of the front board. Keep the PDF folios so
  // printed references, the table of contents and shared links still match.
  firstPage:2,
  settings:leafSettings({view:'orbit',start:flight,paper:'silk',bindingType:'open',light:'studio',translucency:15},false,total),
  source:source(),total,split:false,trim:{...trim},sheets:Array(total).fill(false),estimated:false
 }
}

// The printed numbers predate the extra title spread. Link to the actual folios.
// Coordinates are in PDF points, measured from the top left of the index page.
// Two rows have their page number wrapped onto the next block.
const chapters=[
 [5,'Введение. Концепция исследования',134,96],
 [7,'Материал, источники и структура',134,136],
 [9,'Что проектируется при генерации',134,176],
 [11,'Как сравнивать изменения формы',134,216],
 [13,'Развитие генеративного дизайна и его визуального языка',254,278],
 [15,'До компьютера. Композиция по правилам',254,318],
 [23,'Алгоритмическая графика',254,358],
 [32,'Параметры и процедуры',254,398],
 [43,'Внешние данные',254,438],
 [51,'Машинное обучение',254,478],
 [61,'Выводы по второй главе',254,518,57],
 [62,'Генеративность в типографике',366,576],
 [63,'Правила, повторение и случайные изменения',366,616],
 [69,'Параметры букв',366,656],
 [79,'Модули и размещение текста',366,696],
 [91,'Внешние данные и участие читателя',366,736],
 [101,'Нейросети и устройство знаков',366,776],
 [112,'Выводы по третьей главе',110,816,72],
 [113,'Итоговые выводы',110,889],
 [116,'Визуальный итог',110,929],
 [119,'Список текстовых источников',110,969],
 [123,'Источники изображений',110,1009]
];
export function demoContents(wrap,visible,one){
 const index=visible.indexOf(demoInfo.contentsPage);
 if(index<0)return;
 const list=document.createElement('nav');
 list.className='demo-toc';
 list.setAttribute('aria-label','Содержание книги');
 for(const [page,title,x,y,h=40] of chapters){
  const a=document.createElement('a');
  const left=page-page%2;
  a.href=one?'#reading/'+page:'#reading/'+left+'-'+(left+1);
  a.title=title+' · '+page;
  a.setAttribute('aria-label',a.title);
  a.draggable=false;
  a.style.left=100*(index+x/800)/visible.length+'%';
  a.style.top=100*y/1120+'%';
  a.style.width=100*(755-x)/(800*visible.length)+'%';
  a.style.height=100*h/1120+'%';
  list.append(a)
 }
 wrap.append(list)
}
