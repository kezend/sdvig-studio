import {published,canDownload} from './access';
import {design,papers} from './design.mjs';
import {bindings,materials,inkStyles} from './materials.mjs';
import { env } from 'cloudflare:workers';
import {initialSettings, views, type Book, type Settings} from './studio';

export class StudioError extends Error {
  constructor(msg:string, public status=400) { super(msg) }
}
export function check(value:unknown, message="Проверь данные и попробуй снова.", status=400):asserts value {
  if(!value) throw new StudioError(message,status);
}
export function storage() {
  const {DB,BUCKET}=env;
  check(DB && BUCKET,"Хранилище временно недоступно.",503);
  return {db:DB,bucket:BUCKET};
}
export function str(value:unknown,max=120) {
  check(typeof value==="string" && value.trim().length<=max);
  return value.trim();
}
export function uuid(value:unknown) {
  check(typeof value==="string" && /^[0-9a-f-]{36}$/.test(value),"Книгу не удалось найти.",404);
  return value;
}
export function config(value:unknown,pages:number):Settings {
  const s=value as Settings;
  check(s && typeof s.paper==="string" && Object.hasOwn(papers,s.paper) &&
    ["studio","soft","contrast"].includes(s.light) && typeof s.binding==="string" &&
    /^#[a-fA-F0-9]{6}$/.test(s.binding) && Object.hasOwn(views,s.view) && typeof s.view==="string" &&
    Number.isInteger(s.start),"Проверь параметры оформления.");
  check((s.bindingType===undefined||typeof s.bindingType==='string'&&Object.hasOwn(bindings,s.bindingType))&&
    (s.thread===undefined||typeof s.thread==='string'&&/^#[a-f0-9]{6}$/i.test(s.thread))&&
    (s.vellum===undefined||Array.isArray(s.vellum)&&s.vellum.length<=600&&s.vellum.every(Number.isInteger))&&
    (s.vellumInk===undefined||typeof s.vellumInk==='string'&&Object.hasOwn(inkStyles,s.vellumInk))&&
    (s.translucency===undefined||Number.isFinite(s.translucency)),'Проверь параметры материалов.');
  return {paper:s.paper,design:design(s.design,pages),light:s.light,binding:s.binding,start:Math.min(Math.max(1,s.start),pages),view:s.view,
    ...materials(s,pages) as Pick<Settings,'bindingType'|'thread'|'vellum'|'translucency'|'vellumInk'>};
}
export type Row = {
  team_role?:'editor'|'reviewer'|null; team_id?:string|null; team_name?:string|null;
  id:string; title:string; author:string; created_at:number;updated_at:number;
  version_id:string;live_version_id:string|null;settings:string;token:string|null;snapshot:string|null;
  version_count:number; pages:number; split:string; listed:number; format:string;trim:string|null;
};
const fields='b.*,v.pages,v.split,v.format,v.trim,(SELECT count(*) FROM versions WHERE book_id=b.id) version_count';
const sources=' FROM books b INNER JOIN versions v ON b.version_id=v.id ';
const base='SELECT '+fields+sources;
const teamBase='SELECT '+fields+',tm.role team_role,tm.id team_id,tm.name team_name'+sources+
  'LEFT JOIN team_members tm ON tm.book_id=b.id AND tm.member=? ';
export async function collaboration(db:D1Database,user:string,id:unknown,scope:'read'|'write'){
  const row=await db.prepare(teamBase+'WHERE b.id=? AND (b.owner=? OR tm.id IS NOT NULL)').bind(user,uuid(id),user).first<Row>();
  check(row,'Нет доступа к черновику.',404);
  if(scope==='write')check(!row.team_role||row.team_role==='editor','Рецензент может только обсуждать макет.',403);
  return row;
}
export function snapshot(row:Row) {
  return {title:row.title,author:row.author,settings:config(JSON.parse(row.settings),row.pages)};
}
export function bookData(row:Row):Book {
  const saved=row.snapshot&&JSON.parse(row.snapshot);
  const draft=snapshot(row),front=draft.settings.design.media.front;
  const published=saved&&{title:saved.title,author:saved.author,settings:config(saved.settings,row.pages)};
  return {
    id:row.id,trim:row.trim?JSON.parse(row.trim):null,split:JSON.parse(row.split), ...draft, createdAt:row.created_at, updatedAt:row.updated_at, versionId:row.version_id,
    liveVersionId:row.team_role?null:row.live_version_id,token:row.team_role?null:row.token,versionCount:row.team_role?1:row.version_count,pages:row.pages,
    cover:front?'/api?op=art&preview='+row.id+'&file='+front:'/api?op=asset&preview='+row.id+'&versionId='+row.version_id+'&index=1&kind=mini',
    listed:!row.team_role&&Boolean(row.listed),dirty:!!row.team_role||row.live_version_id!==row.version_id || JSON.stringify(published)!==JSON.stringify(draft),
    ...(row.team_role?{role:row.team_role}:{}),
  };
}
export async function listBooks(owner:string) {
  const {db}=storage();
  const result=await db.prepare(teamBase+
    'WHERE b.id IN (SELECT id FROM books WHERE owner=? UNION ALL SELECT book_id FROM team_members WHERE member=?) ORDER BY b.updated_at DESC')
    .bind(owner,owner,owner).all<Row>();
  return result.results.map(bookData);
}
export async function owned(db:D1Database, owner:string, id:unknown) {
  const row=await db.prepare(base+'WHERE b.id=? AND b.owner=?').bind(uuid(id),owner).first<Row>();
  check(row,"Книгу не удалось найти.",404);
  return row;
}
export async function versionRows(db:D1Database,id:string) {
  const {results}=await db.prepare('SELECT id,created_at AS createdAt,bytes,pages,split FROM versions WHERE book_id=? ORDER BY created_at DESC')
    .bind(id).all<{id:string;createdAt:number;bytes:number;pages:number;split:string}>();
  return results.map(r=>({...r,split:JSON.parse(r.split) as boolean[]}));
}
export async function removeObjects(bucket:R2Bucket,versionId:string) {
  // A version contains at most one PDF and 2 × 300 rendered sheets.
  const list=await bucket.list({prefix:'v/'+versionId+'/',limit:1000});
  if(list.objects.length) await bucket.delete(list.objects.map(x=>x.key));
}
export function fileKey(id:string,kind:string|null,index:string|null,count:number) {
  if(kind==='pdf')return 'v/'+id+'/original.pdf';
  check((kind==='hd'||kind==='mini') && index && /^[1-9]\d{0,2}$/.test(index) && Number(index)<=count);
  return 'v/'+id+'/'+kind+'/'+index;
}
export async function readManifest(db:D1Database, params:URLSearchParams, owner:string|undefined) {
  if(params.has('preview')){
    check(owner,"Войди, чтобы открыть черновик.",401);
    const row=await collaboration(db,owner,params.get('preview'),'read');
    const split=JSON.parse(row.split) as boolean[];
    return {...snapshot(row),trim:row.trim?JSON.parse(row.trim):null,format:row.format,versionId:row.version_id,count:split.length,split};
  }
  const row=await published(db,params);
  const split=JSON.parse(row.split) as boolean[];
  return {...JSON.parse(row.snapshot),trim:row.trim?JSON.parse(row.trim):null,format:row.format,versionId:row.versionId,count:split.length,split,...(canDownload(row)?{download:true}:{})};
}
export async function changeBook(db:D1Database,bucket:R2Bucket,owner:string,op:string,input:Record<string,unknown>) {
  const row=op==='save'?await collaboration(db,owner,input.bookId,'write'):await owned(db,owner,input.bookId);
  const now=Math.max(Date.now(),row.updated_at+1);
  // Recheck the membership as part of the write. A revoked invitation cannot
  // finish a delayed editor save, even if a different invite has been accepted.
  const where=row.team_id?
    " WHERE id=? AND EXISTS (SELECT 1 FROM team_members tm WHERE tm.id=? AND tm.book_id=books.id AND tm.member=? AND tm.role='editor') AND version_id=? AND updated_at=?":
    ' WHERE id=? AND owner=? AND version_id=? AND updated_at=?';
  const match=[row.id,...(row.team_id?[row.team_id]:[]),owner,row.version_id,row.updated_at];
  const changed='Книга уже изменилась. Обнови страницу перед сохранением.';
  if(input.updatedAt!==undefined)check(input.updatedAt===row.updated_at,changed,409);
  if(op!=='restore') check(row.version_id===input.versionId,changed,409);
  let statement:D1PreparedStatement;
  if(op==='save') {
    const title=str(input.title);
    check(title,'Укажи название книги.');
    check(input.updatedAt===row.updated_at,changed,409);
    statement=db.prepare('UPDATE books SET updated_at=?,title=?,author=?,settings=?'+where)
      .bind(now,title,str(input.author),JSON.stringify(config(input.settings,row.pages)),...match);
  } else if(op==='restore') {
    const previous=await db.prepare('SELECT pages FROM versions WHERE book_id=? AND id=?').bind(row.id,uuid(input.versionId)).first<{pages:number}>();
    check(previous,'Версия не найдена.',404);
    statement=db.prepare('UPDATE books SET updated_at=?,version_id=?,settings=?'+where)
      .bind(now,input.versionId,JSON.stringify(config(JSON.parse(row.settings),previous.pages)),...match);
  } else if(op==='publish') {
    statement=db.prepare('UPDATE books SET token=coalesce(token,?),snapshot=?,live_version_id=version_id,updated_at=?'+where)
      .bind(crypto.randomUUID(),JSON.stringify(snapshot(row)),now,...match);
  } else if(op==='unpublish') {
    statement=db.prepare('UPDATE books SET token=NULL,snapshot=NULL,listed=0,listed_at=NULL,live_version_id=NULL,updated_at=?'+where).bind(now,...match);
  } else if(op==='delete') {
    const revisions=await versionRows(db,row.id);
    const deleted=await db.prepare('DELETE FROM books'+where).bind(...match).run();
    check(deleted.meta.changes,changed,409);
    for(const v of revisions)await removeObjects(bucket,v.id);
    for(;;){
      const group=await bucket.list({prefix:'art/'+row.id+'/',limit:500});
      if(!group.objects.length)break;
      await bucket.delete(group.objects.map(o=>o.key));
      if(!group.truncated)break;
    }
    return {deleted:true};
  } else throw new StudioError('Операция недоступна.',404);
  // Back up the matched pre-edit state in the same transaction. The
  // revision and team check apply to both writes, including delayed saves.
  const result=op==='save'?(await db.batch([
    db.prepare('INSERT OR IGNORE INTO draft_backups(book_id,version_id,at,data) SELECT id,version_id,?,? FROM books'+where+
      ' AND NOT EXISTS (SELECT 1 FROM draft_backups WHERE book_id=? AND version_id=? AND at>?)')
      .bind(now,JSON.stringify(snapshot(row)),...match,row.id,row.version_id,now-60000),
    statement,
    db.prepare('DELETE FROM draft_backups WHERE book_id=? AND at NOT IN (SELECT at FROM draft_backups WHERE book_id=? ORDER BY at DESC LIMIT 12)').bind(row.id,row.id)
  ]))[1]:await statement.run();
  check(result.meta.changes,changed,409);
  return {book:bookData(row.team_id?await collaboration(db,owner,row.id,'write'):await owned(db,owner,row.id))};
}
export {initialSettings};
