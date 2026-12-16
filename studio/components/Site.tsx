"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { BookOpen, LibraryBig, Menu, X } from "lucide-react";
import { demoInfo } from "@/lib/main-edition.mjs";
import s from "./Site.module.css";

import { bookBase, libraryBase } from "@/lib/github.mjs";

// Only the static Pages bundle sets this flag. The standard app uses root paths.
declare const __SDVIG_PAGES__: boolean;
export const pages = typeof __SDVIG_PAGES__ !== "undefined" && __SDVIG_PAGES__;
export const catalog = pages ? libraryBase+"catalog" : "/catalog";
export const library = pages ? libraryBase+"github" : "/";
export const assets = pages ? "./studio/public" : "";
export const demo = pages ? bookBase : "/reader/index.html?demo=sdvig";
export { demoInfo };
export const demoTitle = demoInfo.title;
export const demoSpread = demo + "#studio/" + demoInfo.spread;
export const demoReading = demo + "#reading/" + demoInfo.spread + "-" + (demoInfo.spread + 1);
export const demoBinding = demo + "#binding/seam?page=" + demoInfo.spread;
export const demoFlight = demo + "#flight/" + demoInfo.flight + "?view=petals";

// Native links work as soon as HTML arrives. Only enable actions that need
// React after the browser has connected their event handlers.
const subscribe = () => () => {};
export function useSiteReady() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

type Page = "about" | "catalog" | "author" | "library" | "login" | "account" | "missing";

function Brand() {
  return <a className={s.brand} href={pages?"./":"/about"} aria-label="Сдвиг — о студии">
    <svg width="37" height="32" viewBox="0 0 37 32" fill="currentColor" aria-hidden>
      <path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/>
    </svg>Сдвиг
  </a>;
}

function Navigation({page, close}: {page: Page; close?: () => void}) {
  const about = page === "about" ? "" : "/about";
  return <nav aria-label="Разделы сайта" className={s.links} onClick={close}>
    <a aria-current={page === "about" ? "page" : undefined} href={about || "#top"}>О студии</a>
    <a href={about + "#features"}>Возможности</a>
    <a aria-current={page === "catalog" ? "page" : undefined} href={catalog}>Каталог</a>
    <a href={about + "#questions"}>Вопросы</a>
  </nav>;
}

function MobileMenu({page}: {page: Page}) {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = details.current!;
    function outside(e: Event) {
      if (el.open && e.target instanceof Node && !el.contains(e.target)) el.open = false;
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape" || !el.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return <details ref={details} className={s.menu}>
    <summary aria-label="Меню"><Menu size={23}/><X size={23}/></summary>
    <Navigation page={page} close={() => { details.current!.open = false; }} />
  </details>;
}

export default function Site({ page, signedIn = false, account, children }: {
  page: Page;
  signedIn?: boolean;
  account?: ReactNode;
  children: ReactNode;
}) {
  const about = page === "about" ? "" : "/about";
  return <div className={s.site} id="top">
    <a className={s.skip} href="#content">Перейти к содержанию</a>
    <header className={s.head}>
      <Brand />
      <Navigation page={page} />
      <div className={s.actions}>
        {account || (signedIn
          ? <a className={s.entry} href={library}><LibraryBig size={18}/>Мои книги</a>
          : page === "login"
            ? <a className={s.entry} href={demoSpread} target="_blank" rel="noopener noreferrer"><BookOpen size={18}/>Пример</a>
            : <a className={s.entry} href="/login" target="_top">Войти</a>)}
        <MobileMenu page={page} />
      </div>
    </header>
    <div id="content" tabIndex={-1} className={s.content}>{children}</div>
    <footer className={s.footer}>
      <div className={s.signature}><Brand/><span>Издательская студия</span></div>
      <nav aria-label="Ссылки внизу страницы">
        <a href={about + "#features"}>Возможности</a>
        <a href={catalog}>Каталог</a>
        <a href={about + "#questions"}>Вопросы</a>
        <a href={signedIn ? library : "/login"} target="_top">{signedIn ? "Мои книги" : "Войти"}</a>
      </nav>
    </footer>
  </div>;
}
