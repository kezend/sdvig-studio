"use client"

import { useEffect, useEffectEvent, useRef, useState } from "react"
import { HardDrive, UploadCloud, BookOpen, ChevronDown, ChevronLeft, ChevronRight, File, FileText, X } from "lucide-react"
import {browserSheets,chunkSize,MiB} from '../lib/upload-plan.mjs';
import {trimOf,trimLabel} from '../lib/format.mjs';
import type { Book } from "../lib/studio"
import { prepare, discard, backgroundUpload, inspect, layoutFor, MAX_MB, MAX_SHEETS, upload, type Layout, type Progress, type Source } from "../lib/upload"
import css from "./Upload.module.css"

type Props = { files?:File[]; interrupted?:boolean; book: Book | null; onDone: (book: Book) => void; onQueued:(id:string)=>void; onClose: () => void }

function Sheet({ source, index, pair }: { source: Source; index: number; pair: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    source.pdf.render(index, 850, { signal, previewOnly: true }).then(({ canvas }) => {
      const current = ref.current
      if (current && !signal.aborted) {
        current.width = canvas.width
        current.height = canvas.height
        current.getContext("2d")?.drawImage(canvas, 0, 0)
        setStatus("ready")
      }
      canvas.width = canvas.height = 1
    }).catch(() => {
      if (!signal.aborted) setStatus("error")
    })
    return () => controller.abort()
  }, [source, index])

  return <div className={css.sheet}>
    {status !== "ready" && <span role="status">{status === "loading" ? "Готовим лист…" : "Не удалось показать лист"}</span>}
    <div className={css.print} hidden={status !== "ready"}>
      <canvas ref={ref} aria-label={"Лист PDF " + (index + 1)} />
      {pair && <span className={css.fold} />}
    </div>
  </div>
}

function pages(n: number) {
  if (n % 100 >= 11 && n % 100 <= 14) return n + " страниц"
  return n + (n % 10 === 1 ? " страница" : n % 10 >= 2 && n % 10 <= 4 ? " страницы" : " страниц")
}

function formatSize(bytes: number) {
  if(bytes===1024**3)return "1 ГБ"
  return bytes < 1024 * 1024 ? Math.ceil(bytes / 1024) + " КБ"
    : (bytes / (1024 * 1024)).toLocaleString("ru-RU", { maximumFractionDigits: 1 }) + " МБ"
}

function message(error: unknown) {
  return error instanceof Error && /[А-яЁё]/.test(error.message) ? error.message
    : "Не удалось обработать книгу. Проверь PDF и подключение к интернету."
}

export default function Upload({ files, interrupted, book, onDone, onClose, onQueued }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const job = useRef<AbortController | null>(null)
  const active = useRef<Source | null>(null)
  const [source, setSource] = useState<Source | null>(null)
  const [dragging, setDragging] = useState(false)
  const [reading, setReading] = useState(false)
  const [progress, setProgress] = useState<Progress | null>(null)
  const [error, setError] = useState(interrupted ? "Браузер прервал передачу из другой вкладки. Выберите тот же PDF здесь." : "")
  const [title, setTitle] = useState("")
  const [background,setBackground]=useState(true)
  const [quota,setQuota]=useState<{bytes:number;available:number;reserved:number}|null>(null)
  useEffect(()=>{
    const request=new AbortController()
    async function readQuota(){
      try{
        const res=await fetch('/api?op=storage',{cache:'no-store',signal:request.signal})
        if(res.ok&&!request.signal.aborted)setQuota(await res.json())
      }catch{ /* The backend always enforces the latest reservation. */ }
    }
    void readQuota()
    return ()=>request.abort()
  },[source,error])
  const [layout, setLayout] = useState<Layout>("auto")
  const [split, setSplit] = useState<boolean[]>([])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
      element.close()
      job.current?.abort()
      void discard(active.current)
      void active.current?.pdf.close().catch(() => {})
    }
  }, [])

  const insufficient=!!(quota&&source&&source.file.size>quota.available)
  const free=quota&&<div className={css.storage}>
    <div><HardDrive size={16}/>Свободно {formatSize(quota.available)} из {formatSize(quota.bytes)}
      {quota.reserved>0&&<span>В очереди {formatSize(quota.reserved)}</span>}
    </div>
    <meter min={0} max={quota.bytes} value={quota.bytes-quota.available} aria-label="Занято места для PDF" />
  </div>
  const large = !!source && browserSheets(source.file.size)
  const queued = large || background
  const uploading = Boolean(progress)
  useEffect(() => {
    if (!uploading) return
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [uploading])

  function close() {
    if (progress?.phase === "finish") return
    job.current?.abort()
    onClose()
  }

  async function selectFile(file?: File) {
    if (!file || progress || reading) return
    job.current?.abort()
    const controller = new AbortController()
    job.current = controller
    setReading(true)
    setError("")
    try {
      const next = await inspect(file, controller.signal)
      try { await prepare(next,controller.signal) } catch { setBackground(false) }
      if (controller.signal.aborted) {
        await discard(next)
        await next.pdf.close()
        return
      }
      void discard(active.current)
      void active.current?.pdf.close().catch(() => {})
      active.current = next
      setSource(next)
      setTitle(book?.title ?? (file.name.replace(/\.pdf$/i, "").trim() || "Новая книга").slice(0, 120))
      setLayout("auto")
      setSplit(layoutFor(next.sheets, "auto"))
      setIndex(0)
    } catch (reason) {
      if (!controller.signal.aborted) setError(message(reason))
    } finally {
      if (!controller.signal.aborted) setReading(false)
    }
  }

  const importFiles = useEffectEvent((dropped: File[]) => {
    if(dropped.length>1){ setError("Загружай по одной книге за раз.");return }
    void selectFile(dropped[0])
  })
  useEffect(()=>{
    if(!files?.length)return
    const id=requestAnimationFrame(()=>importFiles(files))
    return ()=>cancelAnimationFrame(id)
  },[files])

  async function submit() {
    if (!source || progress || !title.trim() || insufficient) return
    const controller = new AbortController()
    job.current = controller
    setProgress({ phase: "pdf", percent: 0 })
    setError("")
    try {
      if(queued){
        const id=await backgroundUpload(source,book?.id,title.trim(),split,controller.signal,setProgress)
        onQueued(id)
        return
      }
      const result = await upload(source, book?.id, title.trim(), split, controller.signal, setProgress)
      onDone(result)
    } catch (reason) {
      if (controller.signal.aborted) return
      setError(message(reason))
      setProgress(null)
    }
  }

  function setMode(mode: Layout) {
    setLayout(mode)
    if (source && mode !== "custom") setSplit(layoutFor(source.sheets, mode))
  }

  function mark(pair: boolean) {
    if (pair === split[index]) return
    setLayout("custom")
    setSplit(prev => prev.map((was, i) => i === index ? pair : was))
  }

  const trim=source&&trimOf(source.sheets,split);
  const total = split.length + split.filter(Boolean).length
  const page = 1 + index + split.slice(0, index).filter(Boolean).length
  const printed = split[index] ? "Стр. " + page + "–" + (page + 1) : "Стр. " + page
  const editing = source && !reading && !progress
  const busy = reading || progress
  const heading = book ? "Новая версия" : source && !reading ? "Подготовка книги" : "Загрузить PDF"

  return <dialog
    ref={dialog}
    className={[css.modal, editing && css.wide, dragging && css.dragging].filter(Boolean).join(" ")}
    aria-labelledby="upload-title"
    onCancel={event => { event.preventDefault(); close() }}
    onDragOver={event => { event.preventDefault(); if (!busy) setDragging(true) }}
    onDragLeave={event => {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false)
    }}
    onDrop={event => {
      event.preventDefault()
      setDragging(false)
      if (busy) return
      if (event.dataTransfer.files.length > 1) return setError("Загружай по одной книге за раз.")
      void selectFile(event.dataTransfer.files[0])
    }}
  >
    <header className={css.header}>
      <h2 id="upload-title">{heading}</h2>
      <button type="button" className={css.icon} onClick={close} disabled={progress?.phase === "finish"} aria-label="Закрыть"><X size={21} /></button>
    </header>

    <input hidden ref={fileInput} type="file" accept=".pdf,application/pdf" onChange={event => {
      void selectFile(event.target.files?.[0])
      event.target.value = ""
    }} />

    {busy ? <div className={css.busy}>
      <div className={css.fileName}>{reading ? "Проверяем формат PDF" : source?.file.name}</div>
      {progress && large && <p className={css.hint}>Оставь вкладку открытой до окончания подготовки листов.</p>}
      <div className={css.meter} role="progressbar" aria-label="Загрузка книги" aria-valuenow={progress?.percent}>
        <span className={reading ? css.pulse : undefined} style={{ width: progress ? progress.percent + "%" : "36%" }} />
      </div>
      <div className={css.progress}>
        <span aria-live="polite">{!progress ? "Определяем размеры листов…" :
          progress.phase === "sheets" ? "Готовим лист " + progress.sheet + " из " + split.length :
          progress.phase === "hash" ? "Проверяем части PDF…" :
          progress.phase === "finish" ? (queued ? "Ставим PDF в очередь…" : "Сохраняем книгу") :
          queued ? "Подготавливаем PDF…" : "Загружаем оригинал"}</span>
        {progress && (large || !queued) && <span>{progress.percent}%</span>}
      </div>
      <button className={css.secondary} onClick={close} disabled={progress?.phase === "finish"}>Отменить</button>
    </div> : !source ? <>
      {book && <p className={css.note}>Замени PDF книги «{book.title}». Предыдущая версия останется в истории.</p>}
      <button type="button" className={css.drop} onClick={() => fileInput.current?.click()}>
        <span className={css.pages} aria-hidden="true">
          <span /><span /><span>PDF<svg width="23" height="20" viewBox="0 0 37 32" fill="currentColor"><path d="M12 0H37V6.5H12zM8 8.5H33V15H8zM4 17H29V23.5H4zM0 25.5H25V32H0z"/></svg></span>
        </span>
        <strong>{dragging ? "Отпусти файл" : "Перетащи PDF сюда"}</strong>
        <span className={css.hint}>До {MAX_MB} МБ и {MAX_SHEETS} листов</span>
        <span className={css.choose}><UploadCloud size={19}/>Выбрать файл</span>
      </button>
      <p className={css.note}>Подойдут отдельные страницы и готовые развороты. На следующем шаге можно проверить сгибы.</p>
      {free}
    </> : <form onSubmit={event => { event.preventDefault(); void submit() }}>
      <div className={css.grid}>
        <div className={css.preview}>
          <div className={css.stage}>
            <span className={css.folio}>{printed}</span>
            <Sheet key={index} source={source} index={index} pair={split[index]} />
            <div className={css.controls}>
              <button type="button" className={css.icon} aria-label="Предыдущий лист" disabled={!index} onClick={() => setIndex(index - 1)}><ChevronLeft size={18} /></button>
              <span>Лист {index + 1} из {split.length}</span>
              <button type="button" className={css.icon} aria-label="Следующий лист" disabled={index === split.length - 1} onClick={() => setIndex(index + 1)}><ChevronRight size={18} /></button>
            </div>
            {split.length > 1 && <input className={css.slider} aria-label="Номер листа PDF" type="range" min={1} max={split.length} value={index + 1} onChange={event => setIndex(+event.target.value - 1)} />}
          </div>
          <div className={css.toggle} role="group" aria-label="Разметка выбранного листа">
            <button type="button" aria-pressed={!split[index]} onClick={() => mark(false)}><File size={16} />Страница</button>
            <button type="button" aria-pressed={split[index]} onClick={() => mark(true)}><BookOpen size={17} />Разворот</button>
          </div>
        </div>

        <div className={css.fields}>
          <button type="button" className={css.replace} onClick={() => fileInput.current?.click()}>
            <FileText size={22} strokeWidth={1.6} />
            <span><span className={css.fileName} title={source.file.name}>{source.file.name}</span><small>{formatSize(source.file.size)}</small></span>
            <span>Заменить</span>
          </button>
          <label className={css.label}>Название книги
            <input maxLength={120} readOnly={Boolean(book)} required value={title} onChange={event => setTitle(event.target.value)} />
          </label>
          <label className={css.label}>Разметка PDF
            <span className={css.select}>
              <select value={layout} onChange={event => setMode(event.target.value as Layout)}>
                <option value="auto">Автоматически</option>
                <option value="single">По одной странице</option>
                <option value="spread">Все листы — развороты</option>
                <option value="mixed" disabled={split.length < 2}>Обложка и развороты</option>
                <option value="custom">Вручную по листам</option>
              </select>
              <ChevronDown size={18} />
            </span>
          </label>
          <p className={css.hint}>{trim?.mixed?'В PDF разные размеры. Для книги выбран самый частый формат. Остальные листы впишутся без обрезки.':split[0]&&layout==='auto'?'Если это альбомные страницы, выбери «По одной странице».':'Проверь линию сгиба. Для узких разворотов выбери «Все листы — развороты».'}</p>
          <div className={css.summary} aria-live="polite"><span>{pages(total)}</span> <strong>{trimLabel(trim)}</strong></div>
        </div>
      </div>
      <div className={css.processing}>
      {quota&&insufficient?<p className={css.error} role="alert">Недостаточно места. Доступно {formatSize(quota.available)}. Выбери файл меньшего размера или отмени ненужные загрузки.</p>:free}
      {large ? <p className={css.hint}>Оставь вкладку открытой, пока браузер готовит листы. Затем оригинал загрузится частями по {chunkSize/MiB} МБ. При обрыве связи передачу можно продолжить в течение суток.</p> : <>
        <label className={css.bg}><input type="checkbox" checked={background} onChange={event=>setBackground(event.target.checked)}/>Обработать PDF на сервере</label>
        <p className={css.hint}>{background?'Когда файл передан, вкладку можно закрыть. Если связь прервётся, выбери тот же PDF в течение суток, чтобы продолжить.':'Браузер подготовит изображения всех листов. До 320 МБ на версию. Оставь вкладку открытой до завершения.'}</p>
      </>}
      </div>
      <footer className={css.footer}>
        <p className={css.hint}>{book?.token ? "По ссылке останется прежняя версия до повторной публикации." : "Книга сохранится как черновик."}</p>
        <button type="submit" className={css.primary} disabled={!title.trim()||insufficient}><BookOpen size={18}/>{book ? "Загрузить версию" : "Создать книгу"}</button>
      </footer>
    </form>}
    {error && <p className={css.error} role="alert">{error}</p>}
  </dialog>
}
