// The previously published folios are local, public, read-only WebP assets.
// Their thumbnails are packed in 4 × 4 sheets for the flatplan and the field.
export const demoInfo=Object.freeze({version:'fd2fe91',total:125,columns:4,thumb:300,height:424});

function source(){
 const {version,total:count,columns,thumb,height}=demoInfo;
 const slots=columns*columns;
 const thumbnails=new Map();
 function decode(name){
  const image=new Image();
  image.decoding='async';
  image.src='/reader/demo/'+version+'/'+name+'.webp';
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
  async size(ix){valid(ix);return {width:1400,height:1980}},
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
 const {version,total}=demoInfo;
 return {
  preview:false,id:null,contents,demo:'sdvig',versionId:version,
  title:'Генеративный дизайн как проектирование пространства возможностей',author:'',
  settings:leafSettings({view:'orbit',start:98,paper:'silk',bindingType:'open',light:'studio',translucency:15},false,total),
  source:source(),total,split:false,trim:{w:210,h:297},sheets:Array(total).fill(false),estimated:false
 }
}

// Chapter coordinates follow the printed index on page 2 of this edition only.
const chapters=[
 [1,'Титул'],[2,'Содержание'],[3,'Введение'],[5,'Материал, источники и структура'],[7,'Что проектируется при генерации'],[9,'Сравнение изменений формы'],[11,'Генеративный дизайн'],[13,'Композиция по правилам'],
 [21,'Алгоритмическая графика'],[30,'Параметры и процедуры'],[41,'Внешние данные'],[49,'Машинное обучение'],
 [59,'Выводы по второй главе'],[60,'Генеративность в типографике'],[61,'Повторение и случайность'],[67,'Параметры букв'],[77,'Модули и текст'],
 [89,'Участие читателя'],[99,'Нейросети и знаки'],[110,'Выводы по третьей главе'],[111,'Итоговые выводы'],[114,'Визуальный итог'],
 [117,'Текстовые источники'],[121,'Источники изображений']
];
function contents(wrap,visible,one){
 const index=visible.indexOf(2);
 if(index<0)return;
 const list=document.createElement('nav');
 list.className='demo-toc';
 list.setAttribute('aria-label','Содержание книги');
 for(const [i,[page,title]] of chapters.slice(2).entries()){
  const [x,start,offset]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18];
  const y=start+(i-offset)*21.6;
  const a=document.createElement('a');
  a.href=one?'#reading/'+page:'#reading/'+(page-page%2)+'-'+(page-page%2+1);
  a.title=title+' · '+page;
  a.setAttribute('aria-label',a.title);
  a.draggable=false;
  a.style.left=100*(index+x/432)/visible.length+'%';
  a.style.top=100*(10+1960*y/605)/1980+'%';
  a.style.width=100*(408-x)/(432*visible.length)+'%';
  a.style.height=100*21.5*1960/605/1980+'%';
  list.append(a)
 }
 wrap.append(list)
}
