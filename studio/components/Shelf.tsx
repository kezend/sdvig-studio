"use client";
import {useState} from 'react';
import {Search, ChevronLeft,Check,Link as Chain,BookOpen} from 'lucide-react';
import type {Author,Edition} from '@/lib/studio';
import s from './Shelf.module.css';

const demo='/reader/index.html?demo=sdvig#flight/98';
export default function Shelf({books,author}:{books:Edition[];author?:Author}){
 const [query,search]=useState('');
 const [order,sort]=useState('date');
 const [copied,copy]=useState(false);
 const [url,setUrl]=useState('');
 const [limit,more]=useState(24);
 const phrase=query.toLowerCase().trim();
 const items=books.filter(b=>[b.title,b.author,b.profile.name,'@'+b.profile.handle].join(' ').toLowerCase().includes(phrase))
  .sort((a,b)=>order==='name'?a.title.localeCompare(b.title,'ru'):b.published-a.published);
 const sample=!author&&'генеративный дизайн как проектирование пространства возможностей сдвиг'.includes(phrase);
 async function share(){
   try{await navigator.clipboard.writeText(location.href);copy(true);setTimeout(()=>copy(false),2400)}
   catch{setUrl(location.href)}
 }
 return <div className={s.wrap}>
  <header className={s.nav}>
    <a href="/" className={s.logo}><svg width="31" viewBox="0 0 37 32" fill="currentColor" aria-hidden><path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/></svg>Сдвиг</a>
    {author&&<a href="/catalog"><ChevronLeft size={16}/>Каталог</a>}
    <a href="/" className={s.studio}>В студию</a>
  </header>
  <main>
   {author?<section className={s.profile} style={{background:author.color}}>
    <div><h1>{author.name}</h1><p>@{author.handle}</p></div>
    <div><p>{author.bio}</p>
      <button onClick={share}>{copied?<Check size={16}/>:<Chain size={16}/>}{copied?'Ссылка скопирована':'Поделиться профилем'}</button>
      {url&&<input readOnly value={url} onFocus={e=>e.target.select()} aria-label="Ссылка на профиль"/>}
    </div>
   </section>:null}
   <section className={s.bar}>
    {author?<h2>Издания</h2>:<h1>Каталог</h1>}
    <label><Search size={18}/><input aria-label="Поиск по каталогу" type="search" value={query} placeholder={author?"Найти книгу":"Книга или автор"} onChange={e=>{search(e.target.value);more(24)}}/></label>
    {!!books.length&&<select aria-label="Сортировка" value={order} onChange={e=>sort(e.target.value)}><option value="date">Сначала новые</option><option value="name">По названию</option></select>}
   </section>
   {!!items.length&&<div className={s.grid}>{items.slice(0,limit).map(b=>
    <article key={b.token}>
      <a href={'/reader/index.html?id='+b.token}>
        <div className={s.cover} style={{backgroundColor:b.profile.color+'18'}}>
          <img alt="" loading="lazy" src={b.front?'/api?op=art&id='+b.token+'&file='+b.front:'/api?op=asset&id='+b.token+'&versionId='+b.versionId+'&index=1&kind=mini'}/>
          <span>{b.pages} стр.</span>
        </div>
        <h3>{b.title}</h3>
      </a>
      <a className={s.credit} href={'/author/'+b.profile.handle}><i style={{background:b.profile.color}}/>{b.profile.name}</a>
      {b.author&&b.author!==b.profile.name&&<p>{b.author}</p>}
    </article>
    )}</div>}
   {items.length>limit&&<button className={s.more} onClick={()=>more(limit+24)}>Показать ещё</button>}
   {sample&&<a className={s.demo} href={demo} target="_blank" rel="noopener noreferrer">
     <img src="/demo/spread.jpg" alt="Разворот книги о генеративном дизайне"/>
     <div><p>Книга студии</p><h2>Генеративный дизайн как проектирование пространства возможностей</h2><span><BookOpen size={19}/>Листать в 3D</span></div>
   </a>}
   {!items.length&&!sample&&<div className={s.empty}>{phrase?'По этому запросу книг не нашлось.':'Здесь пока нет открытых изданий.'}{phrase&&<button onClick={()=>search('')}>Очистить поиск</button>}</div>}
  </main>
 </div>
}
