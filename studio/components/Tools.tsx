"use client";
import {useEffect,useRef,useState} from 'react';
import {Search,Trash2,X} from 'lucide-react';
import type {Book,Settings} from '@/lib/studio';
import {design} from '@/lib/design.mjs';
import {flights} from '@/lib/embed.mjs';
import {action} from '@/lib/client';
import c from './Editor.module.css';

export const tabs=['Книга','Материалы','Студия','Анимация','Публикация'];
type Draft=Pick<Book,'title'|'settings'|'author'>;
export type Panel='search'|'history'|'presets';
const commands:[number,string,string?][]=[
 [0,'Переплёт и нить','Вид переплёта'],[0,'Формат и первая страница','При открытии'],[0,'Инерция и листание','Инерция'],
 [1,'Плотность и бумага','Бумага блока'],[1,'Обложка и отделка','Обложка и отделка'],[1,'Суперобложка','Обложка и отделка'],
 [1,'Калька и рассеивание','Калька'],[1,'Гармошка, вклейка и конверт','Особые листы'],[1,'Ляссе','Ляссе'],
 [1,'Скругление, обрез и форзацы','Края и форзацы'],[1,'Резинка, скрепка, стикер и футляр','Аксессуары и футляр'],
 [1,'Высечка SVG, постер, фото и карточки','Особые листы'],
 ...Object.values(flights).map((name):[number,string,string]=>[2,'Разлёт · '+(name===flights.custom?'Своя композиция':name),name]),
 [2,'Физика разлёта, ветер и гравитация','Физика разлёта'],[2,'Живая бумага, столкновения, тени и оседание','Физика разлёта'],[2,'Фон, стол и отражение','Окружение'],
 [2,'Экземпляры, стопки и левитация','Подиум и экземпляры'],[2,'Окно и жалюзи','Свет из окна'],
 [2,'Свет и источники','Свет'],[2,'Макро и волокна','Макросъёмка'],
 [3,'Автоматический режиссёр и стили показа','Автоматический режиссёр'],
 [3,'Камера и запись движения','Камера в 3D'],[3,'Монтажный стол и таймлайн','Дорожки сцены'],[3,'Кривая скорости','Кривая скорости'],[3,'Фокус и размытие','Оптика'],[3,'Музыка и звук','Звук'],
 [3,'Объективы, облёт и замедление','Камеры и движение'],[3,'Анимация материалов и фона','Оформление в движении'],
 [4,'Кадр и проверка обрезки и пересечений','Кадр и проверка'],[4,'Очередь рендеров и PNG-секвенция','Видео'],[4,'Анимированная модель GLB','3D и AR'],
 [4,'Видео MP4 · WebM · GIF · 4K','Видео'],[4,'Фото PNG и 10 ракурсов','Фото'],[4,'GLB, USDZ и AR','3D и AR'],[4,'Плеер для сайта','Плеер для сайта'],[4,'Обсуждение и доступ','Обсуждение']
];
type Preset={name:string;settings:Settings};
export function Tools({name,close,navigate,draft,book,restore,past,local}:{name:Panel;close:()=>void;navigate:(k:number,target?:string)=>void;draft:Draft;book:Book;restore:(d:Draft)=>void;past:Draft[];local?:(()=>Promise<{at:number;draft:Draft}[]>)}){
 const ref=useRef<HTMLDialogElement>(null);
 const [q,query]=useState(''),[error,fail]=useState('');
 const key='sdvig:styles:2';
 const [list,set]=useState<Preset[]>(()=>{
  try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}
 }),[copies,fill]=useState<{at:number;draft:Draft}[]>([]);
 useEffect(()=>{
  const el=ref.current!;el.showModal();
  if(name==='history'&&local)local().then(fill).catch(()=>fail('Копии в этом браузере недоступны.'));
  if(name==='history'&&!local&&!book.role)action<{copies:{at:number;draft:Draft}[]}>('backups',{bookId:book.id}).then(a=>fill(a.copies)).catch(e=>fail(e.message));
  return ()=>el.close()
 },[book.id,book.role,name,local]);
 function persist(next:Preset[]){
  try{localStorage.setItem(key,JSON.stringify(next));set(next);query('')}catch{fail('Недостаточно места в браузере.')}
 }
 function apply(s:Settings){
  const {bindingType,binding,thread,paper,light,translucency,vellumInk}=s;
  restore({...draft,settings:{...draft.settings,bindingType,binding,thread,paper,light,translucency,vellumInk,design:{...draft.settings.design,...s.design,
    scenes:draft.settings.design.scenes,placed:draft.settings.design.placed,leaves:draft.settings.design.leaves,media:draft.settings.design.media,ribbon:draft.settings.design.ribbon}}});close()
 }
 const results=commands.filter(([i,title])=>!(local&&title==='Обсуждение и доступ')&&!(!local&&title==='Плеер для сайта')&&(tabs[i]+' '+title).toLowerCase().replaceAll('ё','е').includes(q.trim().toLowerCase().replaceAll('ё','е')));
 function run([i,,target]:typeof commands[number]){close();navigate(i,target)}
 function move(event:React.KeyboardEvent,index:number){
  if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
  event.preventDefault();
  const next=index+(event.key==='ArrowDown'?1:-1);
  const items=ref.current?.querySelectorAll<HTMLButtonElement>('[data-result]');
  if(!items?.length)return;
  if(next===-1||next===items.length)ref.current?.querySelector('input')?.focus();
  else items[next<0?items.length-1:next].focus()
 }
 return <dialog ref={ref} className={c.toolbox} onCancel={close} aria-label="Инструменты" onClick={e=>{if(e.target===ref.current)close()}}>
  <section><div className={c.top}><h2>{{search:'Поиск',presets:'Мои пресеты',history:'История действий'}[name]}</h2><button aria-label="Закрыть" onClick={close}><X size={18}/></button></div>
  {name==='search'&&<>
   <label className={c.searchBar}><Search size={18}/><input autoFocus aria-label="Найти инструмент" placeholder="Найти инструмент" value={q}
    onChange={e=>{query(e.target.value);ref.current?.scrollTo(0,0)}} onKeyDown={e=>{
     if(e.nativeEvent.isComposing)return;
     if(e.key==='Enter'&&results.length)run(results[0]);else move(e,-1)
    }}/><kbd aria-hidden="true">Esc</kbd></label>
   {results.map((r,i)=><button className={c.searchResult} data-result={i} key={r[1]} onKeyDown={e=>move(e,i)} onClick={()=>run(r)}>{r[1]}<small>{tabs[r[0]]}</small></button>)}
   {!results.length&&<p>Ничего не найдено</p>}
  </>}
  {name==='presets'&&<>
   <p>Переплёт, материалы и свет сохраняются в этом браузере. Макеты, особые листы и сцены остаются в книге.</p>
   <form onSubmit={e=>{e.preventDefault();if(!q.trim())return;
    const d=draft.settings.design;
    const settings={...draft.settings,start:1,vellum:[],design:design({...d,media:{},leaves:[],placed:[],scenes:[],ribbon:0})};
    persist([{name:q.trim(),settings},...list.filter(a=>a.name!==q.trim())].slice(0,30))
   }}><input placeholder="Название пресета" autoFocus maxLength={50} required value={q} onChange={e=>query(e.target.value)}/><button>Сохранить</button></form>
   {list.map((p,i)=><div className={c.preset} key={p.name}><button onClick={()=>apply(p.settings)}>{p.name}</button><button aria-label="Удалить пресет" onClick={()=>persist(list.filter((_,k)=>i!==k))}><Trash2 size={16}/></button></div>)}
  </>}
  {name==='history'&&<>
   <p>Выбери состояние, чтобы вернуть его в редактор. Восстановление можно отменить.</p>
   {past.slice().reverse().map((d,i)=><button key={i} onClick={()=>{restore(d);close()}}>{d.title||'Без названия'}<small>{i+1} {['шаг','шага','шагов'][[1,2,3,4].includes((i+1)%10)&&!(i>=10&&i<14)?i%10===0?0:1:2]} назад</small></button>)}
   {copies.length>0&&<h3>Резервные копии</h3>}
   {copies.map(a=><button key={a.at} onClick={()=>{restore(a.draft);close()}}>{a.draft.title}<small>{new Date(a.at).toLocaleString('ru-RU')}</small></button>)}
   {!copies.length&&!past.length&&<p>Сохранённых изменений пока нет.</p>}
  </>}
  {!!error&&<p role="alert">{error}</p>}</section>
 </dialog>
}
