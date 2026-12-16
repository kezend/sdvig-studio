"use client";

import { useRef, useState } from "react";
import { BookOpen, Box, Check, ChevronDown, Link as Chain, Search, X } from "lucide-react";
import type { Author, Edition } from "@/lib/studio";
import Site, { demo, demoInfo, demoSpread, demoTitle, useSiteReady } from "./Site";
import AuthorBanner from "./AuthorBanner";
import s from "./Shelf.module.css";

function AuthorInfo({author}: {author: Author}) {
  const ready = useSiteReady();
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  async function share() {
    const link = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(link);
      setUrl("");
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setUrl(link);
    }
  }
  return <AuthorBanner profile={author}>
    <button type="button" disabled={!ready} onClick={share} aria-live="polite">
      {copied ? <Check size={17}/> : <Chain size={17}/>}
      {copied ? "Ссылка скопирована" : "Поделиться профилем"}
    </button>
    {url && <input readOnly value={url} onFocus={e => e.target.select()} aria-label="Ссылка на профиль"/>}
  </AuthorBanner>;
}

function StudioEdition() {
  return <article className={s.demo}>
    <a className={s.art} href={demoSpread} target="_blank" rel="noopener noreferrer" aria-label={"Открыть в 3D · " + demoTitle}>
      <img src="/demo/volume.webp" srcSet="/demo/volume-960.webp 960w, /demo/volume.webp 1336w" sizes="(max-width: 760px) 75vw, (max-width: 1700px) 38vw, 645px" alt="Обложка исследования о генеративном дизайне" width="1336" height="1336"/>
    </a>
    <div className={s.info}>
      <p className={s.meta}>{demoInfo.author}<span>{demoInfo.total} стр.</span></p>
      <h2>Генеративный дизайн <span>как проектирование пространства возможностей</span></h2>
      <div className={s.buttons}>
        <a href={demoSpread} target="_blank" rel="noopener noreferrer"><Box size={19}/>Листать в 3D</a>
        <a href={demo + "#reading"} target="_blank" rel="noopener noreferrer"><BookOpen size={19}/>Читать</a>
      </div>
    </div>
  </article>;
}

function Book({book, byAuthor}: {book: Edition; byAuthor: boolean}) {
  const [missing, setMissing] = useState(false);
  const {profile, token, front, title, author, pages, versionId} = book;
  const Title = byAuthor ? "h3" : "h2";
  const file = front ? "/api?op=art&id=" + token + "&file=" + front
    : "/api?op=asset&id=" + token + "&versionId=" + versionId + "&index=1&kind=mini";
  return <article className={s.book}>
    <a className={s.open} href={"/reader/index.html?id=" + token}>
      <div className={s.cover} style={{backgroundColor: profile.color + "18"}}>
        {missing
          ? <span className={s.fallback} style={{backgroundColor: profile.color}} aria-hidden><BookOpen size={36}/></span>
          : <img alt="" loading="lazy" src={file} onError={() => setMissing(true)}/>}
      </div>
      <Title>{title}</Title>
    </a>
    <div className={s.details}>
      {!byAuthor && <a className={s.credit} href={"/author/" + profile.handle}>
        <i style={{backgroundColor: profile.color}}/>{profile.name}
      </a>}
      <span>{pages} стр.</span>
    </div>
    {author && author !== profile.name && <p>{author}</p>}
  </article>;
}

const normalize = (value: string) => value.toLowerCase().replaceAll("ё", "е").replace(/[_\s]+/g, " ").trim();

export default function Shelf({books, author, signedIn}: {books: Edition[]; author?: Author; signedIn: boolean}) {
  const ready = useSiteReady();
  const [query, search] = useState("");
  const [order, sort] = useState("date");
  const [limit, more] = useState(24);
  const input = useRef<HTMLInputElement>(null);
  const tokens = normalize(query).split(" ");
  const matches = (text: string) => {
    const source = normalize(text);
    return tokens.every(word => source.includes(word));
  };
  const items = books.filter(b => matches([b.title, b.author, b.profile.name, "@" + b.profile.handle].join(" ")))
    .sort((a, b) => order === "name" ? a.title.localeCompare(b.title, "ru", { numeric: true }) : b.published - a.published);
  const sample = !author && matches(demoTitle + " " + demoInfo.author + " Сдвиг студия пример демо издание книга 3D");
  const count = items.length + Number(sample);
  function reset() {
    search("");
    more(24);
    input.current?.focus();
  }
  return <Site page={author ? "author" : "catalog"} signedIn={signedIn}>
    <main className={s.shelf}>
      {author && <AuthorInfo author={author}/>}
      <div className={s.bar}>
        {author ? <h2>Издания<sup>{count}</sup></h2> : <h1>Каталог<sup>{count}</sup></h1>}
        {!!(books.length || !author) && <div className={s.tools}>
          <div className={s.search}>
            <Search size={19}/>
            <input ref={input} disabled={!ready} aria-label="Поиск по каталогу" type="search" value={query} placeholder={author ? "Найти книгу" : "Книга или автор"}
              onChange={e => {search(e.target.value); more(24);}}/>
            {!!query && <button type="button" aria-label="Очистить поиск" onClick={reset}><X size={18}/></button>}
          </div>
          {books.length > 1 && <div className={s.sort}>
            <select disabled={!ready} aria-label="Сортировка" value={order} onChange={e => {sort(e.target.value); more(24);}}>
              <option value="date">Сначала новые</option><option value="name">По названию</option>
            </select>
            <ChevronDown size={17}/>
          </div>}
        </div>}
      </div>
      <span className={s.results} role="status">{query && "Найдено изданий — " + count}</span>
      {sample && <StudioEdition/>}
      {!!items.length && <div className={s.grid} data-single={items.length === 1}>
        {items.slice(0,limit).map(b => <Book key={b.token} book={b} byAuthor={!!author}/>)}
      </div>}
      {items.length > limit && <button type="button" className={s.more} onClick={() => more(limit+24)}>Показать ещё</button>}
      {!count && <div className={s.empty}>
        {normalize(query)
          ? <><p>Книг по этому запросу нет</p><button type="button" onClick={reset}>Сбросить поиск</button></>
          : <><p>У автора пока нет открытых изданий</p><a href="/catalog">Все книги каталога</a></>}
      </div>}
    </main>
  </Site>;
}
