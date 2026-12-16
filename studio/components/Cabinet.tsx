"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  BookOpen, LayoutGrid, ArrowDownWideNarrow, List, ChartColumn, Gauge, Check, ChevronDown, Ellipsis, LogOut, Globe2, FilePenLine, Users, X,
  Pencil, Search, Share2, Trash2, Upload,
} from "lucide-react";
import { DropdownMenu as Menu } from "radix-ui";
import type { Book } from "../lib/studio";
import Site, { demoSpread } from "./Site";
import { maxPDF, maxSheets, MiB } from "@/lib/upload-plan.mjs";
import s from "./Cabinet.module.css";

type Session = {
  user: { name: string; admin?: boolean };
  signOutUrl?: string;
};

type Actions = {
  onOpen: (book: Book) => void;
  onShare: (book: Book) => void;
  onStats: (book: Book) => void;
  onDelete?: (book: Book) => void;
};

export type LibraryOptions = { query: string; filter: string; sort: Sort };
type Props = Session & Actions & {
  books: Book[];
  onUpload: (files?: File[]) => void;
  options: LibraryOptions;
  setOptions: (next: LibraryOptions) => void;
};
const updatedDate = new Intl.DateTimeFormat("ru-RU", {day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
const sortLabels = { recent: "По изменению", newest: "По дате создания", title: "По названию" };
type Sort = keyof typeof sortLabels;

function Account({ user, signOutUrl }: Session) {
  const name = user.name.trim() || "Автор";
  const initials = name.split("@")[0].split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  const identity = <>
    <span className={s.avatar} aria-hidden>{initials}</span>
    <span className={s.displayName}>{name}</span>
  </>;
  if (!signOutUrl) return <div className={s.identity} title={name}>{identity}</div>;
  return <Menu.Root modal={false}>
    <Menu.Trigger className={s.identity} aria-label={"Аккаунт · " + name}>
      {identity}<ChevronDown size={16} />
    </Menu.Trigger>
    <Menu.Portal>
      <Menu.Content className={s.popup} align="end" sideOffset={10} collisionPadding={14}>
        <Menu.Label className={s.accountName}>{name}</Menu.Label>
        <Menu.Item className={s.item} asChild>
          <a href="/profile"><Pencil size={17}/>Профиль автора</a>
        </Menu.Item>
        {user.admin && <Menu.Item className={s.item} asChild>
          <a href="/operations"><Gauge size={17}/>Управление</a>
        </Menu.Item>}
        <Menu.Item className={s.item} asChild>
          <a href={signOutUrl} target="_top"><LogOut size={17} />Выйти</a>
        </Menu.Item>
      </Menu.Content>
    </Menu.Portal>
  </Menu.Root>;
}

function UploadButton({onUpload,size}: Pick<Props, "onUpload"> & {size:number}) {
  return <button className={s.primary} type="submit" form="studio-entry" name="upload" value="1"
    onClick={event => {event.preventDefault();onUpload();}}>
    <Upload size={size} />Загрузить PDF
  </button>;
}

function EmptyLibrary({onUpload}: Pick<Props, "onUpload">) {
  return <main className={s.empty}>
    <div>
      <h1>Мои книги</h1>
      <p>Перетащите сюда свой первый PDF или выберите файл на устройстве. Книга сохранится в черновиках.</p>
      <UploadButton onUpload={onUpload} size={19} />
      <span>До {maxPDF / MiB} МБ и {maxSheets} листов</span>
    </div>
    <a href={demoSpread} target="_blank" rel="noopener noreferrer">
      <img src="/demo/open-book.webp" srcSet="/demo/open-book-960.webp 960w, /demo/open-book.webp 1770w"
        sizes="(max-width: 700px) 90vw, (max-width: 1400px) 45vw, 640px" width="1770" height="1420" alt="Книга о генеративном дизайне"/>
      <span><BookOpen size={18}/>Листать пример</span>
    </a>
  </main>;
}

function BookCover({ book }: { book: Book }) {
  const [unavailable, setUnavailable] = useState(false);
  return !book.cover || unavailable
    ? <span className={s.fallback} aria-hidden>{book.title}</span>
    // The cover requires the owner's session cookie, so the browser requests it directly.
    // eslint-disable-next-line @next/next/no-img-element
    : <img alt="" src={book.cover} loading="lazy" decoding="async" onError={() => setUnavailable(true)} />;
}

function Edition({ book, onOpen, onShare, onStats, onDelete }: Actions & { book: Book }) {
  const published = Boolean(book.token);
  const label = book.role ? book.role==='editor'?'Вы редактор':'Вы рецензент' : published ? (book.dirty ? "Есть правки" : "Опубликована") : "Черновик";
  const StateIcon = book.role ? Users : published && !book.dirty ? Globe2 : FilePenLine;
  const updated = updatedDate.format(book.updatedAt);
  return <article className={s.edition} style={{'--binding':book.settings.binding} as CSSProperties}>
    <button className={s.open} type="submit" form="studio-entry" name="edit" value={book.id}
      onClick={event => {event.preventDefault();onOpen(book);}} aria-label={"Открыть · " + book.title}>
      <span className={s.shelf}>
        <BookCover key={book.cover} book={book} />
      </span>
      <span className={s.info}>
        <span className={s.state} data-live={published&&!book.role} data-dirty={book.dirty}>
          <StateIcon size={15}/>{label}
        </span>
        <span className={s.title} title={book.title}>
          {book.title.split('_').map((part,i)=><span key={i}>{i>0&&<>_<wbr/></>}{part}</span>)}
        </span>
        {book.author && <span className={s.author}>{book.author}</span>}
        <span className={s.facts}><span><BookOpen size={15}/>{book.pages} стр.</span>
          <time dateTime={new Date(book.updatedAt).toISOString()} title="Последнее изменение">{updated}</time>
        </span>
      </span>
    </button>
    <div className={s.bookTools}>
      <button type="button" className={s.edit} onClick={()=>onOpen(book)}>
        {book.role==='reviewer'?<Users size={16}/>:<Pencil size={16}/>}{book.role==='reviewer'?'Обсудить':'Редактировать'}
      </button>
      {!book.role&&<>
      <button className={s.share} type="button" aria-label={published?"Поделиться":"Опубликовать"} title={published?"Поделиться":"Опубликовать"} onClick={() => onShare(book)}>
        <Share2 size={16} /><span>{published ? "Поделиться" : "Опубликовать"}</span>
      </button>
      <Menu.Root modal={false}>
        <Menu.Trigger aria-label={"Действия · " + book.title}><Ellipsis size={21} /></Menu.Trigger>
        <Menu.Portal>
          <Menu.Content className={s.popup} align="end" sideOffset={5} collisionPadding={14}>
            <Menu.Item className={s.item} onSelect={() => onOpen(book)}><Pencil size={17} />Редактировать</Menu.Item>
            <Menu.Item className={s.item} onSelect={() => onStats(book)}><ChartColumn size={17} />Статистика</Menu.Item>
            {onDelete && <Menu.Item className={s.item + " " + s.danger} onSelect={() => onDelete(book)}>
              <Trash2 size={17} />Удалить книгу
            </Menu.Item>}
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root></>}
    </div>
  </article>;
}

function Library({ books, onUpload, options, setOptions, ...actions }: Omit<Props, keyof Session>) {
  const {query,filter,sort}=options;
  const [list,layout]=useState(false);
  const search=useRef<HTMLInputElement>(null);
  const shared=books.some(b=>b.role);
  const selected=!shared&&filter==="Со мной"?"Все":filter;
  const normalized = (value:string)=>value.toLowerCase().replaceAll('_',' ').replaceAll('ё','е').replace(/\s+/g,' ').trim();
  useEffect(()=>{
    try { layout(localStorage.getItem("sdvig-ui-library")==="list") } catch {}
    const focusSearch=(e:KeyboardEvent)=>{
      if(e.key!=='/'||e.altKey||e.metaKey||e.ctrlKey||document.querySelector('dialog[open]')||
        (e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable]')))return;
      e.preventDefault();search.current?.focus()
    };
    document.addEventListener('keydown',focusSearch);
    return ()=>document.removeEventListener('keydown',focusSearch)
  },[]);
  function setView(useList:boolean){
    layout(useList);
    try{localStorage.setItem("sdvig-ui-library",useList?"list":"grid")}catch{}
  }
  const belongs=(book:Book,category:string)=>category==="Все"||(category==="Со мной"?!!book.role:!book.role&&(category==="Опубликованы")===Boolean(book.token));
  const key=normalized(query);
  const visible = books.filter(book =>
    belongs(book,selected) && normalized(book.title+" "+book.author).includes(key)
  ).sort((a, b) => sort === "title" ? a.title.localeCompare(b.title, "ru", { numeric: true })
    : sort === "newest" ? b.createdAt - a.createdAt : b.updatedAt - a.updatedAt);
  return <main className={s.library}>
    <div className={s.heading}>
      <h1>Мои книги<sup>{books.length}</sup></h1>
      <UploadButton onUpload={onUpload} size={18} />
    </div>
    <div className={s.controls}>
      <div className={s.filters} role="group" aria-label="Статус книги">
        {["Все", "Опубликованы", "Черновики", ...(shared?["Со мной"]:[])].map(item => (
          <button key={item} type="button" aria-pressed={selected === item} onClick={() => setOptions({...options,filter:item})}>
            {item}<span aria-hidden>{books.filter(book=>belongs(book,item)).length}</span>
          </button>
        ))}
      </div>
      <div className={s.search}>
        <Search size={17} />
        <input ref={search} type="search" value={query} onChange={event => setOptions({...options,query:event.target.value})}
               placeholder="Книга или автор" aria-keyshortcuts="/" aria-label="Поиск по названию или автору" />
        {query?<button aria-label="Очистить поиск" onClick={()=>{setOptions({...options,query:""});search.current?.focus()}}><X size={16}/></button>:<kbd aria-hidden>/</kbd>}
      </div>
      <Menu.Root modal={false}>
        <Menu.Trigger className={s.sort} aria-label={"Сортировка · " + sortLabels[sort]}>
          <span>{sortLabels[sort]}</span><ArrowDownWideNarrow size={18} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content className={s.popup} align="end" sideOffset={8} collisionPadding={14}>
            <Menu.RadioGroup value={sort} onValueChange={value => setOptions({...options,sort:value as Sort})}>
              {Object.entries(sortLabels).map(([id, label]) => (
                <Menu.RadioItem key={id} value={id} className={s.item}>
                  {label}<Menu.ItemIndicator><Check size={16} /></Menu.ItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root>
      <div className={s.view} role="group" aria-label="Вид библиотеки">
        <button type="button" title="Обложки" aria-label="Обложки" aria-pressed={!list} onClick={()=>setView(false)}><LayoutGrid size={18}/></button>
        <button type="button" title="Список" aria-label="Список" aria-pressed={list} onClick={()=>setView(true)}><List size={20}/></button>
      </div>
    </div>
    {visible.length
      ? <div className={s.grid} data-view={list?'list':books.length===1?'single':'grid'}>{visible.map(book => <Edition key={book.id} book={book} {...actions} />)}</div>
      : <div className={s.noResults} role="status">
          <p>{query.trim()?"Книг не найдено":selected==="Черновики"?"Пока нет черновиков":"В этом разделе пока нет книг"}</p>
          <button type="button" onClick={() => {setOptions({...options,query:"",filter:"Все"});}}>Сбросить фильтры</button>
        </div>}
  </main>;
}

export default function Cabinet({ books, user, signOutUrl, onUpload, ...actions }: Props) {
  const [dragging,drag]=useState(false);
  return <Site page="library" signedIn account={<Account user={user} signOutUrl={signOutUrl}/>}>
   <div className={s.cabinet}
    onDragOver={event=>{
      if(!event.dataTransfer.types.includes('Files'))return;
      event.preventDefault();event.dataTransfer.dropEffect='copy';drag(true);
    }}
    onDragLeave={event=>{
      if(!(event.relatedTarget instanceof Node)||!event.currentTarget.contains(event.relatedTarget))drag(false)
    }}
    onDrop={event=>{
      if(!event.dataTransfer.types.includes('Files'))return;
      event.preventDefault();drag(false);
      const files=Array.from(event.dataTransfer.files);
      if(files.length)onUpload(files)
    }}>
    {dragging&&<div className={s.drag} role="status"><Upload size={38}/>Отпустите PDF для проверки</div>}
    {/* Native GET preserves a click before React is ready. Studio resumes the requested action from the URL. */}
    <form id="studio-entry" action="/" method="get" hidden />
    <div className={s.page}>
      {books.length
        ? <Library books={books} onUpload={onUpload} {...actions} />
        : <EmptyLibrary onUpload={onUpload}/>}
    </div>
   </div>
  </Site>;
}
