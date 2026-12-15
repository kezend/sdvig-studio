import {design} from './design.mjs';
import type {Author,Edition} from './studio';
import {bookData,check,owned,storage,str} from './publications';

type ProfileRow=Omit<Author,'visible'>&{visible:number};
function profile(row:ProfileRow):Author {
  return {name:row.name,handle:row.handle,bio:row.bio,color:row.color,visible:!!row.visible};
}
export async function authorByOwner(owner:string) {
  const row=await storage().db.prepare('SELECT handle,name,bio,color,visible FROM authors WHERE owner=?')
    .bind(owner).first<ProfileRow>();
  return row?profile(row):null;
}
export async function authorByHandle(handle:string) {
  const row=await storage().db.prepare('SELECT handle,name,bio,color,visible FROM authors WHERE handle=? AND visible=1')
    .bind(handle).first<ProfileRow>();
  return row?profile(row):null;
}
export async function saveProfile(owner:string,input:Record<string,unknown>) {
  const {db}=storage();
  const name=str(input.name,60),handle=str(input.handle,32).toLowerCase(),bio=str(input.bio,280),color=str(input.color,7);
  check(name.length>0&& !name.includes('@'),'Укажи имя автора или название студии без адреса почты.');
  check(/^[a-z0-9][a-z0-9_-]{2,31}$/.test(handle),'В адресе нужно от 3 до 32 латинских букв, цифр, дефисов или подчёркиваний.');
  check(/^#[a-fA-F0-9]{6}$/.test(color)&&typeof input.visible==='boolean');
  const existing=await authorByOwner(owner);
  check(!existing||existing.handle===handle,'Адрес профиля уже закреплён за тобой.');
  const result=await db.batch([
    db.prepare('INSERT OR IGNORE INTO authors (owner,handle,name,bio,color,visible) VALUES (?,?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET name=excluded.name,bio=excluded.bio,color=excluded.color,visible=excluded.visible')
      .bind(owner,handle,name,bio,color,Number(input.visible)),
    db.prepare('UPDATE books SET listed=0,listed_at=NULL WHERE owner=? AND ?=0 AND listed=1').bind(owner,Number(input.visible))
  ]);
  check(result[0].meta.changes,'Такой адрес уже занят. Выбери другой.',409);
  return {profile:await authorByOwner(owner)};
}
export async function listing(owner:string,input:Record<string,unknown>){
  const {db}=storage();
  const book=await owned(db,owner,input.bookId);
  check(book.token && book.updated_at===input.updatedAt && book.version_id===input.versionId,'Публикация изменилась. Обнови страницу.',409);
  check(typeof input.listed==='boolean');
  if(input.listed){
    const hold=await db.prepare('SELECT reason FROM catalog_holds WHERE book_id=?').bind(book.id).first<string>('reason');
    check(!hold,'Книга снята с витрины. Причина — '+hold,403);
    const locked=await db.prepare('SELECT 1 FROM publication_access WHERE book_id=? AND password IS NOT NULL').bind(book.id).first();
    check(!locked,'Для каталога сначала отключи пароль.',409);
  }
  const now=Date.now();
  const result=await db.prepare('UPDATE books SET listed=?,listed_at=?,updated_at=? WHERE owner=? AND id=? AND token=? AND updated_at=? AND (?=0 OR (EXISTS (SELECT 1 FROM authors WHERE owner=? AND visible=1) AND NOT EXISTS (SELECT 1 FROM catalog_holds WHERE book_id=books.id) AND NOT EXISTS (SELECT 1 FROM publication_access WHERE book_id=books.id AND password IS NOT NULL)))')
    .bind(Number(input.listed),input.listed?now:null,now,owner,book.id,book.token,book.updated_at,Number(input.listed),owner).run();
  check(result.meta.changes,'Сначала открой профиль автора для читателей.',409);
  return {book:bookData(await owned(db,owner,book.id))};
}
export async function catalog(handle?:string):Promise<Edition[]>{
  const {db}=storage();
  const rows=await db.prepare('SELECT b.token,b.snapshot,b.listed_at,v.id,v.pages,a.handle,a.name,a.bio,a.color,a.visible FROM books b JOIN authors a ON b.owner=a.owner JOIN versions v ON b.live_version_id=v.id AND v.book_id=b.id WHERE a.visible=1 AND b.listed=1 AND NOT EXISTS (SELECT 1 FROM catalog_holds WHERE book_id=b.id) AND NOT EXISTS (SELECT 1 FROM publication_access WHERE book_id=b.id AND password IS NOT NULL) AND b.token IS NOT NULL AND b.snapshot IS NOT NULL AND (? IS NULL OR a.handle=?) ORDER BY b.listed_at DESC')
    .bind(handle??null,handle??null).all<ProfileRow & {token:string;snapshot:string;listed_at:number;id:string;pages:number}>();
  return rows.results.map(row=>{
    const {title,author,settings}=JSON.parse(row.snapshot);
    const front=design(settings?.design,row.pages).media.front;
    return {title,author,front,token:row.token,versionId:row.id,published:row.listed_at,pages:row.pages,profile:profile(row)};
  });
}
