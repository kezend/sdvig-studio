"use client";

import { useState } from "react";
import {
  ArrowUpRight, ChartColumn, Gauge, Check, ChevronDown, Ellipsis, LogOut,
  Pencil, Search, Share2, Trash2, Upload,
} from "lucide-react";
import { DropdownMenu as Menu } from "radix-ui";
import type { Book } from "../lib/studio";
import s from "./Cabinet.module.css";

type Session = {
  user: { name: string; admin?: boolean } | null;
  signInUrl: string;
  signOutUrl?: string;
};

type Actions = {
  onOpen: (book: Book) => void;
  onShare: (book: Book) => void;
  onStats: (book: Book) => void;
  onDelete?: (book: Book) => void;
};

type Props = Session & Actions & { books: Book[]; onUpload: () => void };
const example = "/reader/index.html?demo=sdvig#flight/98";
const photos = [
  { src: "/demo/spread.jpg", label: "Разворот", alt: "Разворот исследования о генеративном дизайне с приподнятой страницей" },
  { src: "/demo/binding.jpg", label: "Переплёт", alt: "Открытый переплёт книги с красной нитью" },
];
const sortLabels = { recent: "По изменению", newest: "По дате создания", title: "По названию" };
type Sort = keyof typeof sortLabels;

function Account({ user, signInUrl, signOutUrl }: Session) {
  if (!user) return <a className={s.signIn} href="/login" target="_top">Войти</a>;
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

function Example() {
  const [active, setActive] = useState(0);
  const target=active===1?'/reader/index.html?demo=sdvig#binding/seam?page=98':example;
  return <figure className={s.example}>
    <a className={s.photo} href={target} target="_blank" rel="noopener noreferrer"
       aria-label="Листать книгу о генеративном дизайне в 3D, откроется новая вкладка">
      {photos.map(({ src, alt }, i) => (
        // Both views are also shown as thumbnails. Keep a single static URL per photo.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={alt} width={2240} height={1400}
             fetchPriority={i === 0 ? "high" : "low"} aria-hidden={active !== i} />
      ))}
      <span className={s.read}>Листать в 3D <ArrowUpRight size={18} /></span>
    </a>
    <figcaption className={s.caption}>
      <a href={target} target="_blank" rel="noopener noreferrer">
        Генеративный дизайн как&nbsp;проектирование пространства возможностей
      </a>
      <div role="group" aria-label="Фотографии книги" className={s.thumbs}>
        {photos.map(({ src, label }, i) => (
          <button key={src} type="button" aria-label={label} title={label}
                  aria-pressed={i === active} onClick={() => setActive(i)}>
            <span style={{ backgroundImage: "url(" + src + ")" }} />
          </button>
        ))}
      </div>
    </figcaption>
  </figure>;
}

function Introduction({ user, signInUrl, onUpload }: Pick<Props, "user" | "signInUrl" | "onUpload">) {
  return <div className={s.intro}>
    <div className={s.copy}>
      <h1>Из PDF<br />в <span>3D</span>-книгу</h1>
      <p>Выберите бумагу, настройте свет и&nbsp;переплёт. Поделитесь ссылкой или&nbsp;встройте книгу на&nbsp;сайт.</p>
      {user
        ? <button className={s.primary} type="button" onClick={onUpload}><Upload size={20} />Загрузить PDF</button>
        : <a className={s.primary} href={signInUrl} target="_top"><Upload size={20} />Войти и загрузить PDF</a>}
      <small>{user ? "Доступ к черновику выдаёте вы" : "По почте или через ChatGPT"}</small>
    </div>
    <Example />
  </div>;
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
  return <article className={s.edition}>
    <button className={s.open} type="button" onClick={() => onOpen(book)} aria-label={"Открыть · " + book.title}>
      <span className={s.shelf}>
        <BookCover key={book.cover} book={book} />
        <span className={s.state} data-live={published} data-dirty={book.dirty}>{label}</span>
      </span>
      <span className={s.title} title={book.title}>{book.title}</span>
      {book.author && <span className={s.author}>{book.author}</span>}
    </button>
    <div className={s.bookTools}>
      <span>{book.pages} стр.</span>
      {book.role?<button type="button" onClick={()=>onOpen(book)}>{book.role==='editor'?'Редактировать':'Обсудить'}</button>:<>
      <button type="button" onClick={() => onShare(book)}>
        <Share2 size={16} />{published ? "Поделиться" : "Опубликовать"}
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

function Library({ books, onUpload, ...actions }: Actions & Pick<Props, "books" | "onUpload">) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Все");
  const [sort, setSort] = useState<Sort>("recent");
  const normalized = query.trim().toLowerCase();
  const visible = books.filter(book =>
    (filter === "Все" || (filter === "Со мной" ? !!book.role : !book.role&&(filter === "Опубликованы") === Boolean(book.token)))
    && (book.title + " " + book.author).toLowerCase().includes(normalized)
  ).sort((a, b) => sort === "title" ? a.title.localeCompare(b.title, "ru", { numeric: true })
    : sort === "newest" ? b.createdAt - a.createdAt : b.updatedAt - a.updatedAt);
  return <section className={s.library}>
    <div className={s.heading}>
      <h1>Мои книги<sup>{books.length}</sup></h1>
      <button className={s.primary} type="button" onClick={onUpload}><Upload size={18} />Загрузить PDF</button>
    </div>
    <div className={s.controls}>
      <div className={s.filters} role="group" aria-label="Статус книги">
        {["Все", "Опубликованы", "Черновики", ...(books.some(b=>b.role)?["Со мной"]:[])].map(item => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </div>
      <label className={s.search}>
        <Search size={17} />
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
               placeholder="Найти книгу" aria-label="Поиск по названию или автору" />
      </label>
      <Menu.Root modal={false}>
        <Menu.Trigger className={s.sort} aria-label={"Сортировка · " + sortLabels[sort]}>
          {sortLabels[sort]} <ChevronDown size={16} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content className={s.popup} align="end" sideOffset={8} collisionPadding={14}>
            <Menu.RadioGroup value={sort} onValueChange={value => setSort(value as Sort)}>
              {Object.entries(sortLabels).map(([id, label]) => (
                <Menu.RadioItem key={id} value={id} className={s.item}>
                  {label}<Menu.ItemIndicator><Check size={16} /></Menu.ItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root>
    </div>
    {visible.length
      ? <div className={s.grid}>{visible.map(book => <Edition key={book.id} book={book} {...actions} />)}</div>
      : <div className={s.noResults} role="status">
          <p>Книг не найдено</p>
          <button type="button" onClick={() => {setQuery(""); setFilter("Все");}}>Сбросить фильтры</button>
        </div>}
  </section>;
}

export default function Cabinet({ books, user, signInUrl, signOutUrl, onUpload, ...actions }: Props) {
  const hasBooks = Boolean(user && books.length);
  return <div className={s.cabinet}>
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.brand}>
          <svg width="37" height="32" viewBox="0 0 37 32" fill="currentColor" aria-hidden>
            <path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/>
          </svg>
          Сдвиг
        </div>
        <span className={s.descriptor}>Издательская студия</span>
        <a className={s.catalog} href="/catalog">Каталог</a>
        <Account user={user} signInUrl={signInUrl} signOutUrl={signOutUrl} />
      </header>
      {hasBooks
        ? <Library books={books} onUpload={onUpload} {...actions} />
        : <Introduction user={user} signInUrl={signInUrl} onUpload={onUpload} />}
    </div>
  </div>;
}
