"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUp, ChartColumn, ChevronDown, Download, RefreshCw, Upload, X,
} from "lucide-react";
import type { Book, Metric, Version } from "../lib/studio";
import s from "./History.module.css";

type Tab = "stats" | "versions";
type Props = {
  book: Book;
  onChange: (book: Book) => void;
  onReplace: () => void;
  onClose: () => void;
  initialTab?: Tab;
};
type Data = { versions: Version[]; metrics: Metric[] };
type Column = "page" | "visits" | "seconds";

const date = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
});
const number = new Intl.NumberFormat("ru-RU");
const fileSize = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });

function size(bytes: number) {
  return bytes < 1024 ** 2
    ? number.format(Math.ceil(bytes / 1024)) + " КБ"
    : fileSize.format(bytes / 1024 ** 2) + " МБ";
}

function duration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const rest = seconds % 60;
  return [hours && hours + " ч", minutes && minutes + " мин", rest && rest + " с"]
    .filter(Boolean).join(" ") || "0 с";
}

// Match the reader's folios. A file of individual pages starts with a single
// cover. In a file containing spreads, each source sheet gets its own row.
function spreadRows(version: Version, metrics: Metric[]) {
  const values = new Map(metrics.map(row => [row.page, row]));
  const rows: { page: number; end: number; visits: number; seconds: number }[] = [];
  const sheets = version.split.some(Boolean);
  for (let page = 1; page <= version.pages;) {
    const pair = sheets ? version.split[rows.length] : page !== 1;
    const end = pair && page < version.pages ? page + 1 : page;
    const data = values.get(page);
    rows.push({ page, end, visits: data?.visits ?? 0, seconds: data?.seconds ?? 0 });
    page = end + 1;
  }
  return rows;
}

function Statistics({ version, metrics, live }: { version: Version; metrics: Metric[]; live: boolean }) {
  const [sort, setSort] = useState<{ by: Column; asc: boolean }>({ by: "page", asc: true });
  const totals = metrics.reduce((out, row) => ({
    opens: out.opens + row.opens, visits: out.visits + row.visits, seconds: out.seconds + row.seconds,
  }), { opens: 0, visits: 0, seconds: 0 });

  if (!totals.visits && !totals.opens && !totals.seconds) {
    return <div className={s.empty}>
      <ChartColumn aria-hidden size={34} strokeWidth={1.5} />
      <h3>Пока нет просмотров</h3>
      <p>{live
        ? "Здесь появится статистика, когда читатель откроет книгу по ссылке или на сайте."
        : "Опубликуй эту версию, чтобы увидеть статистику чтения по разворотам."}</p>
      <p>Предпросмотр в редакторе не учитывается.</p>
    </div>;
  }

  const rows = spreadRows(version, metrics);
  rows.sort((a, b) => (a[sort.by] - b[sort.by]) * (sort.asc ? 1 : -1));
  const topVisits = Math.max(1, ...rows.map(row => row.visits));
  const topTime = Math.max(1, ...rows.map(row => row.seconds));

  function heading(by: Column, label: string) {
    const active = sort.by === by;
    const Icon = sort.asc ? ArrowUp : ArrowDown;
    return <th scope="col" aria-sort={active ? sort.asc ? "ascending" : "descending" : "none"}>
      <button onClick={() => setSort({ by, asc: active ? !sort.asc : by === "page" })}>
        {label} {active && <Icon aria-hidden size={13} />}
      </button>
    </th>;
  }

  return <>
    <dl className={s.totals}>
      <div><dt>Открытия книги</dt><dd>{number.format(totals.opens)}</dd></div>
      <div><dt>Просмотры разворотов</dt><dd>{number.format(totals.visits)}</dd></div>
      <div><dt>Время чтения</dt><dd>{duration(totals.seconds)}</dd></div>
    </dl>
    <p className={s.note}>Учитываются повторные просмотры. Время суммируется, пока книга открыта в активной вкладке.</p>
    <div className={s.scroll} tabIndex={0} role="region" aria-label="Статистика по разворотам">
      <table className={s.table}>
        <thead><tr>{heading("page", "Страницы")}{heading("visits", "Просмотры")}{heading("seconds", "Время")}</tr></thead>
        <tbody>
          {rows.map(row => <tr key={row.page}>
            <th scope="row">{row.page === row.end ? row.page : row.page + "–" + row.end}</th>
            <td>
              {row.visits > 0 && <span className={s.bar} style={{ width: row.visits / topVisits * 100 + "%" }} />}
              <span>{number.format(row.visits)}</span>
            </td>
            <td>
              {row.seconds > 0 && <span className={s.bar} style={{ width: row.seconds / topTime * 100 + "%" }} />}
              <span>{duration(row.seconds)}</span>
            </td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </>;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { cache: "no-store", ...init });
  const data = await response.json<T & { error?: string }>().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || "Не удалось получить данные. Попробуй ещё раз.");
  return data;
}

export default function History({ book, onChange, onClose, onReplace, initialTab = "stats" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<Tab>(initialTab);
  const [data, setData] = useState<Data | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    request<Data>("/api?op=history&bookId=" + encodeURIComponent(book.id), { signal })
      .then(result => {
        if (!signal.aborted) setData({
          versions: result.versions.slice().sort((a, b) => b.createdAt - a.createdAt),
          metrics: result.metrics,
        });
      })
      .catch(e => { if (!signal.aborted) setError(e.message || "Не удалось загрузить версии."); })
      .finally(() => { if (!signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [book.id, refresh]);

  const versions = data?.versions ?? [];
  const version = versions.find(v => v.id === (selected ?? book.liveVersionId ?? book.versionId)) ?? versions[0];

  function reload() {
    setLoading(true);
    setError("");
    setMessage("");
    setRefresh(n => n + 1);
  }

  async function restore(versionId: string, rank: number) {
    setSaving(true);
    setError("");
    try {
      const result = await request<{ book: Book }>("/api?op=restore", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: book.id, versionId, updatedAt: book.updatedAt }),
      });
      setConfirmId(null);
      setMessage("В редакторе открыта версия " + rank + ".");
      onChange(result.book);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось восстановить версию.");
    } finally {
      setSaving(false);
    }
  }

  function switchTab(next: Tab) {
    setTab(next);
    setMessage("");
    setConfirmId(null);
  }

  return <dialog
    className={s.dialog}
    ref={dialog}
    aria-labelledby="history-title"
    onCancel={e => {
      e.preventDefault();
      if (saving) return;
      if (confirmId) setConfirmId(null);
      else onClose();
    }}
    onClick={e => { if (!saving && e.target === e.currentTarget) onClose(); }}
  >
    <div className={s.panel}>
      <header className={s.header}>
        <h2 id="history-title" title={book.title}>{book.title}</h2>
        <button className={s.icon} aria-label="Закрыть" onClick={onClose} disabled={saving}><X size={21} /></button>
      </header>
      <div className={s.tabs}>
        <button aria-pressed={tab === "stats"} onClick={() => switchTab("stats")} disabled={saving}>Статистика</button>
        <button aria-pressed={tab === "versions"} onClick={() => switchTab("versions")} disabled={saving}>
          Версии <span>{versions.length || book.versionCount}</span>
        </button>
      </div>
      {error && <div className={s.error} role="alert">
        {error} <button onClick={reload} disabled={loading || saving}>Обновить</button>
      </div>}
      {message && <p className={s.message} role="status">{message}</p>}
      {!data && loading && <p className={s.wait} role="status">Загружаем данные…</p>}
      {data && tab === "stats" && version && <>
        <div className={s.toolbar}>
          <div className={s.select}>
            <select aria-label="Версия для статистики" value={version.id} onChange={e => setSelected(e.target.value)}>
              {versions.map((v, i) => <option key={v.id} value={v.id}>
                Версия {versions.length - i} · {date.format(v.createdAt)}
                {v.id === book.liveVersionId ? " · По ссылке" : v.id === book.versionId ? " · В редакторе" : ""}
              </option>)}
            </select>
            <ChevronDown size={16} aria-hidden />
          </div>
          <button className={s.icon} onClick={reload} aria-label="Обновить статистику" title="Обновить" disabled={loading}>
            <RefreshCw size={17} className={loading ? s.spinning : ""} />
          </button>
        </div>
        <Statistics key={version.id} version={version} metrics={data.metrics.filter(m => m.versionId === version.id)}
          live={book.liveVersionId === version.id} />
      </>}
      {data && tab === "stats" && !version && <p className={s.wait}>У книги пока нет версий.</p>}
      {tab === "versions" && <>
        <div className={s.replace}>
          <button className={s.black} onClick={onReplace} disabled={saving}>
            <Upload size={17} aria-hidden /> Загрузить новый PDF
          </button>
          <p>Новый файл откроется в редакторе. Читатели увидят его после публикации.</p>
        </div>
        <ol className={s.scroll} aria-label="Версии PDF">
          {versions.map((v, i) => {
            const rank = versions.length - i;
            const current = book.versionId === v.id;
            const live = book.liveVersionId === v.id;
            return <li className={s.version} key={v.id}>
              <div className={s.description}>
                <h3>Версия {rank}</h3>
                {current && <span className={s.editing}>В редакторе</span>}
                {live && <span className={s.live}>По ссылке</span>}
                <p>{date.format(v.createdAt)} · {v.pages} стр. · {size(v.bytes)}</p>
              </div>
              <div className={s.actions}>
                <button className={s.icon} disabled={saving} title="Статистика" aria-label={"Статистика версии " + rank}
                  onClick={() => { setSelected(v.id); switchTab("stats"); }}><ChartColumn size={17} /></button>
                <a className={s.icon} title="Скачать исходный PDF" aria-label={"Скачать PDF версии " + rank}
                  href={"/api?" + new URLSearchParams({ op: "original", bookId: book.id, versionId: v.id })} download>
                  <Download size={17} />
                </a>
                {!current && confirmId !== v.id && <button className={s.outline} disabled={saving}
                  onClick={() => { setMessage(""); setConfirmId(v.id); }}>Восстановить</button>}
              </div>
              {confirmId === v.id && <div className={s.confirm}>
                <p>Открыть версию {rank} в редакторе? Текущий PDF сохранится в истории.
                  {book.liveVersionId && " Книга по ссылке останется прежней."}</p>
                <div>
                  <button className={s.outline} disabled={saving} onClick={() => setConfirmId(null)}>Отмена</button>
                  <button className={s.black} disabled={saving} onClick={() => restore(v.id, rank)}>
                    {saving ? "Восстанавливаем…" : "Восстановить"}
                  </button>
                </div>
              </div>}
            </li>;
          })}
        </ol>
      </>}
    </div>
  </dialog>;
}
