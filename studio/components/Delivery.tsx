"use client";
import {useRef,useState} from 'react';
import {Box,Camera,Film,Images,Scan,ScanLine,Layers,Boxes} from 'lucide-react';
import {photoSizes} from '@/reader-src/stills.mjs';
import {shots,duration} from '@/lib/design.mjs';
import {videoSizes,gifSizes,pngRates,batchSizes,frameCount,ratioOf} from '@/lib/render-plan.mjs';
import {Select} from './Workshop';
import {FrameCheck} from './FrameCheck';
import {useRenderQueue,RenderQueue,names,type Channel,type Report,type Mark,type Spec} from './RenderQueue';
import c from './Editor.module.css';
import w from './Workshop.module.css';
import r from './Render.module.css';

const formats={mp4:'MP4 · 24 кадра/с',webm:'WebM · прозрачный фон',gif:'GIF · 12 кадров/с',sequence:'PNG-секвенция · ZIP'};
function sizes(items:string[]){
 return Object.fromEntries(items.map(n=>{
  const [x,y]=n.split('x').map(Number);
  return [n,x+' × '+y+' · '+ratioOf(n)+(Math.max(x,y)>=3840?' · 4K':'')]
 }))
}
type Props=Channel&{current:number;jump:(m:Mark)=>void};
export function Delivery(props:Props){
 const {ready,settings,current,jump}=props;
 const {scenes}=settings.design,active=!!scenes.length;
 const [tab,display]=useState('video'),[format,choose]=useState('mp4');
 const [size,resize]=useState('1920x1080'),[gif,gifSize]=useState('640x360'),[still,frame]=useState('3840x2160');
 const [sound,audio]=useState(true),[alpha,transparent]=useState(true),[loop,bounce]=useState(false);
 const [fps,rate]=useState(24),[scene,part]=useState(-1),[motion,clip]=useState<number|null>(null);
 const [ratio,aspect]=useState('16:9'),[check,safety]=useState(true);
 const [detail,showDetail]=useState<{version:string;report:Report}|null>(null);
 const section=useRef<HTMLDetailsElement>(null);
 const queue=useRenderQueue(props);
 const {enqueue,busy,version,inspection}=queue;
 const {current:running}=queue;
 const sequence=format==='sequence';
 const filename=names[format],resolution=format==='gif'?gif:size;
 const chosen=scenes[scene]?scene:-1,animated=scenes[motion??current]?(motion??current):0;
 const length=chosen===-1?duration(scenes):scenes[chosen].seconds;
 const choices=Object.fromEntries(scenes.map((s,i)=>[i,(i+1)+' · '+shots[s.kind as keyof typeof shots]+' · '+s.seconds+' с']));
 const add=(spec:Spec)=>enqueue(spec);
 function start(batch=false){
  const list=batch?batchSizes(resolution,format==='gif'):[resolution];
  enqueue(...list.map(size=>({format,size,sound,alpha,loop,check,...(sequence?{fps,scene:chosen}:{})})))
 }
 const report=detail?.version===version?detail.report:inspection;
 function openReport(report:Report){
  showDetail({version,report});
  if(section.current){section.current.open=true;section.current.scrollIntoView({block:'start',behavior:'smooth'})}
 }
 return <section className={c.settings} aria-label="Экспорт">
  <details ref={section} className={w.fold}>
   <summary><span className={w.iconTitle}><ScanLine size={17}/>Кадр и проверка</span></summary>
   <FrameCheck choices={choices} report={report} current={current} ready={ready} processing={busy} jump={jump} launch={(index,at,samples)=>{
    showDetail(null);add({format:'inspect',index,at,samples})
   }}/>
  </details>
  {running?.spec.format==='inspect'&&<div className={r.status} role="status"><small>{running.step}</small><button onClick={queue.cancel}>Остановить проверку</button></div>}
  <div className={w.heading}>{tab==='video'?<><Film size={17}/>Экспорт видео</>:tab==='photo'?<><Camera size={17}/>Фотосъёмка</>:<><Box size={17}/>Модель и AR</>}</div>
  <div className={w.tabs} role="group" aria-label="Тип экспорта">
   {Object.entries({video:'Видео',photo:'Фото',model:'3D и AR'}).map(([v,n])=><button key={v} aria-pressed={tab===v} onClick={()=>display(v)}>{n}</button>)}
  </div>
  <fieldset className={w.options}>
  {tab==='video'&&<>
   <Select name="Формат видео" value={format} choices={formats} change={choose}/>
   <Select name="Разрешение видео" value={resolution} choices={sizes(format==='gif'?gifSizes:videoSizes)} change={format==='gif'?gifSize:resize}/>
   {sequence&&<>
    <Select name="Диапазон PNG" value={String(chosen)} choices={{'-1':'Весь показ',...choices}} change={v=>part(+v)}/>
    <Select name="Частота PNG" value={String(fps)} choices={Object.fromEntries(pngRates.map(n=>[n,n+' к/с']))} change={v=>rate(+v)}/>
    <label className={c.check}><input type="checkbox" checked={alpha} onChange={e=>transparent(e.target.checked)}/>Прозрачный фон</label>
    {active&&<p className={c.note}>Кадров в серии · {frameCount(length,fps,loop)}. Распакуй все части ZIP в одну папку и выбери первый PNG как последовательность в After Effects.</p>}
   </>}
   {!sequence&&format!=='gif'&&<label className={c.check}><input type="checkbox" checked={sound} onChange={e=>audio(e.target.checked)}/>Со звуком</label>}
   <label className={c.check}><input type="checkbox" checked={loop} onChange={e=>bounce(e.target.checked)}/>Петля вперёд и назад</label>
   {loop&&<p className={c.note}>Длительность удвоится. Обратная часть вернёт показ к началу.</p>}
   {format==='webm'&&<p className={c.note}>Прозрачный WebM с VP9. Некоторые плееры показывают фон чёрным.</p>}
   <label className={c.check}><input type="checkbox" checked={check} onChange={e=>safety(e.target.checked)}/>Проверить перед рендером</label>
   {check&&<p className={c.note}>По три кадра на сцену. Замечания появятся в очереди и не прервут сборку.</p>}
   <button className={w.action} disabled={!ready||!active} onClick={()=>start()}>{busy?'В очередь · '+filename:sequence?'Собрать PNG-секвенцию':'Собрать '+filename}</button>
   <button className={c.try} disabled={!ready||!active} onClick={()=>start(true)}><Layers size={15}/>В очередь · 16:9, 9:16 и 1:1</button>
   {!active&&<p className={c.note}>Добавь сцены в разделе «Анимация» или воспользуйся автоматическим режиссёром.</p>}
  </>}
  {tab==='photo'&&<>
   <Select name="Разрешение фото" value={still} choices={sizes(photoSizes)} change={frame}/>
   <label className={c.check}><input type="checkbox" checked={alpha} onChange={e=>transparent(e.target.checked)}/>Прозрачный фон</label>
   <button className={w.action} disabled={!ready} onClick={()=>add({format:'png',size:still,alpha})}><Camera size={16}/>Снять PNG</button>
   <button className={c.try} disabled={!ready} onClick={()=>add({format:'zip',size:still,alpha})}><Images size={16}/>10 ракурсов · ZIP</button>
   <p className={c.note}>PNG сохранит текущий 3D-вид. В архив войдут обе стороны обложки, корешок, обрез, детали и открытый разворот.</p>
  </>}
  {tab==='model'&&<>
   <div className={w.heading}><Boxes size={17}/>Анимированная модель</div>
   {active?<><Select name="Сцена для GLB" value={String(animated)} choices={choices} change={i=>clip(+i)}/>
    <Select name="Кадр камеры GLB" value={ratio} choices={{'16:9':'16:9','9:16':'9:16','1:1':'1:1'}} change={aspect}/>
    <button className={w.action} disabled={!ready} onClick={()=>add({format:'animated',scene:animated,ratio})}>Собрать GLB с анимацией</button>
    <p className={c.note}>Одна сцена в файле. Переносятся движение листов и камеры, изгибы и печать. Свет, фон и звук остаются в Студии. Можно поставить в очередь несколько сцен.</p>
   </>:<p className={c.note}>Для анимированного GLB собери показ в «Анимации».</p>}
   <div className={w.heading}><Box size={17}/>Статичная модель</div>
   <p className={c.note}>Книга или разлёт в текущей позе. Размер берётся из PDF.</p>
   <button className={c.try} disabled={!ready} onClick={()=>add({format:'glb'})}><Box size={16}/>Собрать GLB</button>
   <button className={c.try} disabled={!ready} onClick={()=>add({format:'usdz'})}><Box size={16}/>Собрать USDZ</button>
   <button className={c.try} disabled={!ready||busy} onClick={()=>add({format:'ar'})}><Scan size={16}/>Поставить на стол в AR</button>
   <p className={c.note}>В браузере с WebXR нажми «Найти стол в AR» в окне книги и коснись найденной поверхности. На iPhone и iPad используй USDZ.</p>
  </>}
  </fieldset>
  <RenderQueue queue={queue} openReport={openReport}/>
 </section>
}
