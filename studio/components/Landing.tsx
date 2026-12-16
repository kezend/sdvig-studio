"use client";

import { useRef, useState } from "react";
import { BookOpen, BookOpenText, Box, CirclePlay, LibraryBig, Orbit, Plus, Upload } from "lucide-react";
import { maxPDF, maxSheets, MiB } from "@/lib/upload-plan.mjs";
import { flights } from "@/lib/embed.mjs";
import Site, { pages, assets, catalog, library, demoInfo, demoBinding, demoFlight, demoReading, demoSpread, useSiteReady } from "./Site";
import s from "./Landing.module.css";

const views = [
  { name: "Книга", image: "open-book", icon: Box, link: demoSpread,
    alt: "Объёмная книга в красном переплёте с приподнятыми страницами" },
  { name: "Разворот", image: "pages", icon: BookOpenText, link: demoReading,
    alt: `Страницы ${demoInfo.spread} и ${demoInfo.spread + 1} исследования о генеративном дизайне` },
  { name: "Разлёт", image: "flight", icon: Orbit, link: demoFlight,
    alt: "Листы той же книги расходятся по кругу" },
];

const features = [
  { name: "Бумага и свет", photo: assets+"/demo/spread.jpg", link: demoSpread,
    alt: "Свет и тени на изгибе полупрозрачного листа",
    text: "Выберите матовую бумагу, сатин или глянец. Измените направление света и посмотрите, как меняются блики на сгибе." },
  { name: "Переплёт", photo: assets+"/demo/binding.jpg", link: demoBinding,
    alt: "Крупный план открытого корешка с красной нитью",
    text: "Сшейте тетради цветной нитью, скрепите страницы скобами или соберите их на пружине. Рассмотрите корешок вблизи." },
  { name: "Разлёты", photo: "", link: demoFlight, alt: "Разные способы разложить книгу в пространстве",
    text: "В студии " + Object.keys(flights).length + " режимов движения страниц. Соберите развороты в сферу, пустите по волне или нарисуйте свою траекторию." },
];

const questions = [
  ["Какой PDF можно загрузить?", <>Подойдёт файл до {maxPDF / MiB} МБ и до {maxSheets} листов без защиты паролем. Можно загрузить отдельные страницы или развороты. Для больших файлов оставьте вкладку открытой до конца подготовки листов.</>],
  ["Кто увидит мою книгу?", <>Сначала книга доступна вам и тем, кого вы пригласите в проект. После публикации можно отправить читателям ссылку и при желании защитить её паролем.</>],
  ["Нужно ли читателям входить в студию?", <>Нет, книга по ссылке откроется прямо в браузере. Для защищённого издания понадобится только пароль, который вы установили.</>],
  ["Можно ли встроить книгу на сайт?", <>Да. После публикации выберите вид плеера, скопируйте код для вставки и добавьте его на страницу своего сайта.</>],
  ["Как попасть в каталог?", <>В «Моих книгах» выберите «Профиль автора» в меню аккаунта и откройте профиль для читателей. Затем опубликуйте книгу без пароля и добавьте её в <a href={catalog}>каталог</a>. Для каждого издания это можно решить отдельно.</>],
];

function Showcase({ready}: {ready: boolean}) {
  const [open, change] = useState<number | null>(0);
  const [view, preview] = useState(0);
  const feature = features[view];
  const panel = useRef<HTMLDivElement>(null);
  function select(i: number) {
    if (open === i) {
      change(null);
      panel.current?.querySelector("video")?.pause();
      return;
    }
    change(i);
    preview(i);
  }
  return <section id="features" aria-labelledby="features-title" className={s.exhibit}>
    <div className={s.showcase}>
      <div className={s.features}>
        <h2 id="features-title">Возможности</h2>
        {features.map(({name, text}, i) => <div key={name} className={s.feature}>
          <h3><button type="button" disabled={!ready} aria-expanded={open === i} aria-controls={"feature-" + i} onClick={() => select(i)}>
            {name}<Plus size={25} strokeWidth={1.65} aria-hidden/>
          </button></h3>
          <div hidden={open !== i} id={"feature-" + i}>
            <p>{text}</p>
            <a href={features[i].link} target="_blank" rel="noopener noreferrer">
              {i === 2 ? <CirclePlay size={19}/> : <Box size={18}/>}
              {["Посмотреть разворот", "Рассмотреть переплёт", "Открыть разлёт в 3D"][i]}
            </a>
          </div>
        </div>)}
      </div>
      <div className={s.visual} ref={panel} data-motion={!feature.photo} aria-live="polite">
        {feature.photo
          ? <a key={feature.photo} href={feature.link} target="_blank" rel="noopener noreferrer" aria-label="Открыть пример в 3D">
              <img src={feature.photo} width="2240" height="1400" loading="lazy" alt={feature.alt}/>
            </a>
          : <video src={assets+"/demo/modes.mp4"} muted playsInline controls aria-label={feature.alt}
              autoPlay={typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches} preload="metadata" />}
      </div>
    </div>
  </section>;
}

export default function Landing({signedIn = false,onUpload}: {signedIn?: boolean;onUpload?:()=>void}) {
  const ready = useSiteReady();
  const [active, set] = useState(0);
  const view = views[active];
  const start = useRef<{x: number; y: number} | null>(null);
  const upload = pages ? library+"?upload=1" : signedIn ? "/?upload=1" : "/login?upload=1";
  return <Site page="about" signedIn={signedIn}>
    <main className={s.landing}>
      <section aria-labelledby="intro-title" className={s.hero}>
        <div className={s.copy}>
          <h1 id="intro-title">Книга<br/>в движении<span>.</span></h1>
          <p>Превратите PDF в&nbsp;интерактивную 3D‑книгу. <span className={s.detail}>Настройте переплёт, свет и&nbsp;движение страниц. </span>Поделитесь книгой по&nbsp;ссылке.</p>
          <div className={s.ctas}>
            <a className={s.primary} href={upload} target="_top" onClick={event=>{if(onUpload&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();onUpload()}}}><Upload size={19}/>Загрузить PDF</a>
            <a className={s.preview} href={view.link} target="_blank" rel="noopener noreferrer"><BookOpen size={20}/>Листать пример</a>
          </div>
          <span className={s.size}>До {maxPDF / MiB} МБ и {maxSheets} листов</span>
          {pages&&<a href="./offline.html" className={s.offline}>Открыть редактор без входа</a>}
        </div>
        <figure className={s.art}>
          <a className={s.object} href={view.link} data-model={view.image} target="_blank" rel="noopener noreferrer"
            aria-label={"Открыть пример в новой вкладке · " + view.name}
            onTouchStart={e => {
              const p = e.touches[0];
              start.current = e.touches.length === 1 ? {x: p.clientX, y: p.clientY} : null;
            }}
            onTouchEnd={e => {
              if (!start.current) return;
              const dx = e.changedTouches[0].clientX - start.current.x;
              const dy = e.changedTouches[0].clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.4)) {
                set((active + (dx < 0 ? 1 : -1) + views.length) % views.length);
              }
            }}>
            {views.map(({image, alt}, i) => <img key={image} src={assets+"/demo/" + image + ".webp"} width="1770" height="1420"
              srcSet={assets+"/demo/" + image + "-960.webp 960w, " + assets + "/demo/" + image + ".webp " + (image === "flight" ? 1593 : 1770) + "w"}
              sizes="(max-width: 540px) 320px, (max-width: 780px) 540px, (max-width: 1700px) 50vw, 880px"
              alt={alt} draggable={false} aria-hidden={active !== i} fetchPriority={i ? "low" : "high"} />)}
          </a>
          <figcaption>
            <div className={s.switcher} role="group" aria-label="Вид книги">
              {views.map(({name, icon: Icon}, i) => <button type="button" key={name} disabled={!ready} aria-pressed={active === i} onClick={() => set(i)}>
                <Icon size={18} strokeWidth={1.8} aria-hidden/>{name}
              </button>)}
            </div>
          </figcaption>
        </figure>
      </section>
      <Showcase ready={ready} />
      <section id="questions" className={s.questions} aria-labelledby="faq-title">
        <div>
          <h2 id="faq-title">Вопросы</h2>
          <a className={s.catalog} href={catalog}><LibraryBig size={19}/>Каталог изданий</a>
        </div>
        <div className={s.answers}>
          {questions.map(([title, answer]) => <details key={String(title)} name="faq">
            <summary>{title}<Plus size={24} strokeWidth={1.6} aria-hidden/></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </section>
    </main>
  </Site>;
}
