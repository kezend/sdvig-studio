import {trimOf,autoSplit} from './format.mjs';
import type { Book } from "./studio"

import {MiB as MB,maxPDF,maxSheets,fingerprints,validHashes} from './upload-plan.mjs'
export const MAX_MB = maxPDF / MB
export const MAX_SHEETS = maxSheets

type SheetSize = { width: number; height: number }
type Pdf = {
  count: number
  size(index: number): Promise<SheetSize>
  render(index: number, longestEdge: number, options: { signal: AbortSignal; previewOnly: true }): Promise<{ canvas: HTMLCanvasElement }>
  close(): Promise<void>
}
type Engine = { open(bytes: Uint8Array): Promise<Pdf> }
export type Source = { hashes?:string[]; cover?:Blob; cacheKey?:string; pdf: Pdf; file: File; sheets: SheetSize[] }
export type Progress = { phase: "pdf" | "sheets" | "finish" | "hash"; percent: number; sheet?: number }

let loading: Promise<Engine> | undefined
function loadEngine(): Promise<Engine> {
  const scope = window as Window & { PDFEngine?: Engine }
  if (scope.PDFEngine) return Promise.resolve(scope.PDFEngine)
  if (loading) return loading
  loading = new Promise<Engine>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "/reader/viewer/pdf_engine.js"
    const fail = () => {
      loading = undefined
      script.remove()
      reject(new Error("Не удалось загрузить обработчик PDF. Проверь соединение и попробуй ещё раз."))
    }
    script.onload = () => scope.PDFEngine ? resolve(scope.PDFEngine) : fail()
    script.onerror = fail
    document.head.appendChild(script)
  })
  return loading
}

export async function inspect(file: File, signal: AbortSignal): Promise<Source> {
  if (!file.size) throw new Error("Файл пуст. Выбери другой PDF.")
  if (file.size > MAX_MB * MB) throw new Error("Размер PDF превышает " + MAX_MB + " МБ. Сожми его и попробуй снова.")
  if (!(await file.slice(0, 1024).text()).includes("%PDF-")) throw new Error("Выбери книгу в формате PDF.")
  const tail=await file.slice(-65536).text()
  if(!tail.includes('%%EOF')||!tail.includes('startxref'))throw new Error('В конце PDF нет таблицы ссылок или метки завершения. Выгрузи книгу заново.')
  const engine = await loadEngine()
  signal.throwIfAborted()
  const bytes = new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  const pdf = await engine.open(bytes).catch(error => {
    if (error?.message?.includes("паролем")) throw new Error("Сохрани копию PDF без пароля и загрузи её.")
    throw new Error("Не удалось прочитать PDF. Открой его на компьютере и проверь, все ли страницы доступны.")
  })
  try {
    signal.throwIfAborted()
    if (!pdf.count || pdf.count > MAX_SHEETS) throw new Error("Поддерживаются PDF от 1 до " + MAX_SHEETS + " листов.")
    const sheets = []
    for (let i = 0; i < pdf.count; i++) {
      const size = await pdf.size(i)
      signal.throwIfAborted()
      if (!(size.width > 0 && size.height > 0 && Number.isFinite(size.width+size.height) && size.width/size.height>=.02 && size.width/size.height<=100)) throw new Error("Проверь размер листа " + (i + 1) + ".")
      sheets.push(size)
    }
    for(const i of new Set([0,Math.floor(pdf.count/2),pdf.count-1])){
      signal.throwIfAborted()
      const {canvas}=await pdf.render(i,180,{signal,previewOnly:true}).catch(()=>{throw new Error('Не удалось отрисовать лист '+(i+1)+'. Проверь экспорт PDF.')})
      canvas.width=canvas.height=1
    }
    return { pdf, file, sheets }
  } catch (error) {
    await pdf.close().catch(() => {})
    throw error
  }
}

export type Layout = "auto" | "single" | "spread" | "mixed" | "custom"

// Use the same threshold as inspectPdf in the 3D reader.
export function layoutFor(sheets: SheetSize[], layout: Exclude<Layout, "custom">) {
  if(layout==='auto')return autoSplit(sheets) as boolean[]
  return sheets.map((_, i) => {
    if (layout === "mixed") return i > 0
    return layout === "spread"
  })
}

function encode(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob?.size ? resolve(blob) : reject(new Error("Не удалось подготовить изображение листа.")), type, quality)
  })
}

async function compress(canvas: HTMLCanvasElement, quality: number) {
  // Safari can return a PNG when encoding WebP is unavailable.
  let image = await encode(canvas, "image/webp", quality).catch(() => null)
  if (image?.type !== "image/webp") image = await encode(canvas, "image/jpeg", quality)
  if (image.size > 10 * MB) image = await encode(canvas, image.type, .8)
  if (image.size > 10 * MB) throw new Error("Изображение слишком большое. Сожми PDF и повтори загрузку.")
  return image
}

async function renderSheet(source: Source, index: number, pair: boolean, signal: AbortSignal) {
  const { width, height } = source.sheets[index]
  // PDFEngine sizes by longest edge. Preserve the sheet as a whole even
  // if the reader will display its two halves as separate folios.
  const scale = Math.max(1, height / width)
  const wide = pair || width / height > 1.13
  const edge = Math.min(3600, Math.round((wide ? 3000 : 1550) * scale))
  const { canvas } = await source.pdf.render(index, edge, { signal, previewOnly: true })
  const thumbnail = document.createElement("canvas")
  try {
    thumbnail.width = Math.max(1, Math.round(canvas.width / 5))
    thumbnail.height = Math.max(1, Math.round(canvas.height / 5))
    const ctx = thumbnail.getContext("2d")
    if (!ctx) throw new Error("Недостаточно памяти для миниатюры.")
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(canvas, 0, 0, thumbnail.width, thumbnail.height)
    signal.throwIfAborted()
    const [hd, mini] = await Promise.all([compress(canvas, .94), compress(thumbnail, .86)])
    return { hd, mini }
  } finally {
    canvas.width = canvas.height = thumbnail.width = thumbnail.height = 1
  }
}

class RetryableError extends Error {}

async function post<T>(op: string, data: object): Promise<T> {
  const response = await fetch("/api?op=" + op, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    keepalive: op === "cancel" || op === "begin",
    signal: AbortSignal.timeout(60000),
  }).catch(() => { throw new RetryableError("Нет ответа от сервера. Проверь подключение к интернету.") })
  const result = await response.json().catch(() => null) as { error?: string } | null
  if (!response.ok || !result) {
    const ErrorType = response.status >= 500 || !result ? RetryableError : Error
    throw new ErrorType(result?.error || "Не удалось сохранить загрузку. Попробуй ещё раз.")
  }
  return result as T
}

async function transfer(query: string, body: Blob, signal: AbortSignal, progress?: (fraction: number) => void) {
  const url = "/api?op=file&" + query
  const message = "Ошибка при передаче файла. Проверь соединение и повтори загрузку."
  for (let attempt = 0; ; attempt++) {
    signal.throwIfAborted()
    try {
      return await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        const abort = () => xhr.abort()
        xhr.open("POST", url)
        xhr.timeout = progress ? 300000 : 60000
        xhr.setRequestHeader("Content-Type", progress ? "application/pdf" : body.type)
        xhr.responseType = "json"
        if (progress) xhr.upload.onprogress = e => {
          if (e.lengthComputable) progress(e.loaded / e.total)
        }
        xhr.onabort = () => reject(signal.reason)
        xhr.onerror = xhr.ontimeout = () => reject(new RetryableError(message))
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) return resolve()
          const ErrorType = xhr.status >= 500 || xhr.status === 408 || xhr.status === 429 ? RetryableError : Error
          reject(new ErrorType(xhr.response?.error || message))
        }
        xhr.onloadend = () => signal.removeEventListener("abort", abort)
        signal.addEventListener("abort", abort, { once: true })
        xhr.send(body)
      })
    } catch (error) {
      if (!(error instanceof RetryableError) || attempt >= 2) throw error
      await new Promise(resolve => setTimeout(resolve, 750 * (attempt + 1)))
    }
  }
}

export async function upload(
  source: Source, bookId: string | undefined, title: string, split: boolean[], signal: AbortSignal,
  onProgress: (progress: Progress) => void,
): Promise<Book> {
  const { file, sheets } = source
  signal.throwIfAborted()
  // Finish begin even after a cancel so its provisional upload can be removed.
  const { uploadId } = await post<{ uploadId: string }>("begin", { bookId, title, count: sheets.length, split, trim:trimOf(sheets,split), bytes: file.size })
  const query = "uploadId=" + encodeURIComponent(uploadId) + "&kind="
  let previous: Promise<PromiseSettledResult<void>[]> | undefined
  const waitForPrevious = async () => {
    if (!previous) return
    for (const result of await previous) {
      if (result.status === "rejected") throw result.reason
    }
  }
  try {
    await transfer(query + "pdf", file, signal, n => onProgress({ phase: "pdf", percent: Math.round(n * 20) }))
    for (let i = 0; i < sheets.length; i++) {
      signal.throwIfAborted()
      const sheet = i + 1
      onProgress({ phase: "sheets", sheet, percent: 20 + Math.floor(78 * i / sheets.length) })
      // Prepare one sheet while the previous pair is in transit. At most
      // one HD canvas and two outgoing requests stay live at a time.
      const { hd, mini } = await renderSheet(source, i, split[i], signal).catch(error => {
        signal.throwIfAborted()
        if (error instanceof Error && /[А-яЁё]/.test(error.message)) throw error
        throw new Error("Не удалось подготовить лист " + sheet + ". Проверь его в PDF и повтори загрузку.")
      })
      await waitForPrevious()
      const suffix = "&index=" + sheet
      previous = Promise.allSettled([
        transfer(query + "hd" + suffix, hd, signal),
        transfer(query + "mini" + suffix, mini, signal),
      ])
    }
    await waitForPrevious()
    signal.throwIfAborted()
    onProgress({ phase: "finish", percent: 99 })
    const finish = () => post<{ book: Book }>("finish", { uploadId })
    // finish is idempotent by upload ID, including a lost success response.
    const { book } = await finish().catch(error => {
      if (!(error instanceof RetryableError)) throw error
      return finish()
    })
    return book
  } catch (error) {
    await previous
    void post("cancel", { uploadId }).catch(() => {})
    throw error
  }
}

async function renderCover(pdf:Pdf,signal:AbortSignal){
  const {canvas}=await pdf.render(0,760,{signal,previewOnly:true});
  try{return await compress(canvas,.9)}
  finally{canvas.width=canvas.height=1}
}
export async function prepare(source:Source,signal:AbortSignal){
  const {stash,warmWorker}=await import('./queue');
  void warmWorker();
  source.cover=await renderCover(source.pdf,signal);
  const id=crypto.randomUUID();
  try{await stash(id,source.file,source.cover);source.cacheKey=id}catch{ /* transfer directly */ }
}
type ResumeSource={id:string;cacheKey:string|null;bytes:number;cover:boolean;hashes:string[]|null};
export async function resumeFrom(job:ResumeSource,file:File,signal:AbortSignal){
  if(!job.hashes||!validHashes(job.hashes,job.bytes))throw Error('Эту загрузку можно продолжить только с исходного устройства.');
  if(file.size!==job.bytes)throw Error('Размер файла отличается. Выбери тот же PDF, с которого началась загрузка.');
  // Check even the bytes that are already on the server before replacing the
  // local copy. Same name, same length or a matching first part is not enough.
  await fingerprints(file,signal,job.hashes);
  let cover:Blob|undefined;
  if(!job.cover){
    const engine=await loadEngine();
    const pdf=await engine.open(new Uint8Array(await file.arrayBuffer()));
    try{cover=await renderCover(pdf,signal)}
    finally{await pdf.close().catch(()=>{})}
  }
  signal.throwIfAborted();
  const {stash,continueUpload}=await import('./queue');
  const key=job.cacheKey||job.id;
  const stored=await stash(key,file,cover).then(()=>true,()=>false);
  if(signal.aborted&&stored)await discard({cacheKey:key});
  signal.throwIfAborted();
  await continueUpload(job.id,stored?undefined:{blob:file,cover});
}
export async function discard(source?:Pick<Source,'cacheKey'>|null){
  if(!source?.cacheKey)return;
  const {forget}=await import('./queue');
  await forget(source.cacheKey);
}
export async function backgroundUpload(
  source:Source,bookId:string|undefined,title:string,split:boolean[],signal:AbortSignal,
  onProgress:(progress:Progress)=>void,
){
  const {file,sheets,cacheKey,cover}=source;
  signal.throwIfAborted();
  if(!cover)throw Error('Не удалось прочитать обложку. Отключи обработку на сервере и попробуй снова.');
  onProgress({phase:"hash",percent:35});
  const {continueUpload}=await import('./queue');
  source.hashes??=await fingerprints(file,signal,null);
  signal.throwIfAborted();
  onProgress({phase:"finish",percent:80});
  const {uploadId}=await post<{uploadId:string}>("begin",{bookId,title,count:sheets.length,split,trim:trimOf(sheets,split),bytes:file.size,background:true,cacheKey,hashes:source.hashes});
  source.cacheKey=undefined; // The queue now owns cleanup.
  // Never cancel a confirmed server session for a transient network error.
  // The job tray permits reattaching the PDF even without local storage.
  void continueUpload(uploadId,cacheKey?undefined:{blob:file,cover}).catch(()=>{
    window.dispatchEvent(new CustomEvent('sdvig-transfer-paused',{detail:uploadId}))
  });
  return uploadId;
}
