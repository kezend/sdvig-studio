import {env} from 'cloudflare:workers';
import {createHash} from 'node:crypto';
import {check,str,uuid} from './publications';
import {hour} from './watch';

export function isAdmin(id?:string){
  const allowed=(env as Cloudflare.Env & {STUDIO_ADMIN_ID?:string}).STUDIO_ADMIN_ID;
  return !!id && typeof allowed==='string' && allowed.trim()===id;
}

// Use a fixed set of activity buckets instead of client-provided operation names.
// The same counter is shared by all sessions of a user. IP limits are looser for
// shared networks. No raw network addresses or identities are stored.
const windows={
  begin:[12,15], chunks:[2400,15], art:[90,15], retry:[24,15],
  team:[45,5], publishing:[60,5], unlock:[16,15], event:[1500,5],
  save:[300,5],
} as const;
const activities:Record<string,keyof typeof windows>={
  begin:'begin',file:'chunks',chunk:'chunks',art:'art',retry:'retry',team:'team',
  profile:'publishing',access:'publishing',listing:'publishing',publish:'publishing',
  unlock:'unlock',event:'event',save:'save',
};

export async function guardActivity(db:D1Database,op:string,owner:string|undefined,request:Request){
  if(!Object.hasOwn(activities,op))return;
  const area=activities[op], [limit,minutes]=windows[area];
  const ip=request.headers.get('cf-connecting-ip');
  const actors:Array<[string,number]>=[];
  if(owner)actors.push(['account:'+owner,limit]);
  if(ip)actors.push(['network:'+ip,owner?limit*5:limit]);
  if(!actors.length)return;
  const now=Date.now();
  const results=await db.batch(actors.map(([key])=>db.prepare(`
    INSERT INTO attempts(key,tries,expires) VALUES(?,1,?)
    ON CONFLICT(key) DO UPDATE SET tries=CASE WHEN expires<=? THEN 1 ELSE tries+1 END,
    expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING tries
  `).bind(createHash('sha256').update('activity:'+area+':'+key).digest('hex'),now+minutes*60000,now,now)));
  check(results.every((r,i)=>Number((r.results[0] as {tries:number}|undefined)?.tries)<=actors[i][1]),
    'Слишком много запросов. Повтори попытку через '+minutes+' минут.',429);
}

type Traffic={area:string;status:number;hits:number;elapsed:number;peak:number;slow:number};
type Overview={books:number;published:number;listed:number;held:number;pdfBytes:number;processing:number;failed:number;versions:number};
export type CatalogItem={id:string;title:string;author:string;link:string|null;revision:number;reason:string|null;changed:number};
export type OperationsData={overview:Overview;traffic:Traffic[];catalog:CatalogItem[];more:boolean;updated:number;from:number;page:number};

export async function operationsData(db:D1Database,page:number):Promise<OperationsData>{
  const updated=Date.now(),from=Math.floor(updated/hour)*hour-23*hour;
  const [summary,traffic,catalog]=await db.batch([
    db.prepare(`SELECT count(*) books, count(token) published, coalesce(sum(listed),0) listed,
      (SELECT count(*) FROM catalog_holds) held,
      (SELECT count(*) FROM versions) versions,
      (SELECT coalesce(sum(bytes),0) FROM versions) pdfBytes,
      (SELECT count(*) FROM uploads WHERE stage IN ('processing','queued')) processing,
      (SELECT count(*) FROM uploads WHERE stage='failed') failed FROM books`),
    db.prepare(`SELECT area,status,sum(hits) hits,sum(elapsed) elapsed,
      max(peak) peak,sum(slow) slow FROM api_health WHERE hour>=? GROUP BY area,status`).bind(from),
    db.prepare(`SELECT b.id, coalesce(json_extract(b.snapshot,'$.title'), 'Публикация отозвана') title,
      coalesce(a.name,'Автор') author, CASE WHEN b.listed=1 AND h.book_id IS NULL THEN b.token END link,
      b.updated_at revision,h.reason,coalesce(h.changed_at,b.listed_at) changed
      FROM books b LEFT JOIN catalog_holds h ON b.id=h.book_id LEFT JOIN authors a ON a.owner=b.owner
      WHERE b.listed=1 OR h.book_id IS NOT NULL ORDER BY changed DESC,b.id LIMIT 17 OFFSET ?`).bind(page*16),
  ]);
  return {overview:summary.results[0] as Overview,traffic:traffic.results as Traffic[],updated,from,page,
    catalog:catalog.results.slice(0,16) as CatalogItem[],more:catalog.results.length>16};
}

export async function moderate(db:D1Database,input:Record<string,unknown>){
  const id=uuid(input.id),revision=input.revision;
  check(typeof revision==='number'&&Number.isSafeInteger(revision));
  const now=Math.max(Date.now(),revision+1);
  const conflict='Книга уже изменилась. Обнови список и проверь актуальную версию.';
  if(input.action==='release'){
    check(Number.isSafeInteger(input.changed));
    const result=await db.prepare(`DELETE FROM catalog_holds WHERE book_id=?
      AND changed_at=? AND EXISTS(SELECT 1 FROM books WHERE id=? AND updated_at=?)`)
      .bind(id,input.changed,id,revision).run();
    check(result.meta.changes,conflict,409);
    // Only the author may opt in again, never republish from this endpoint.
    return;
  }
  check(input.action==='hide');
  const reason=str(input.reason,180);
  check(reason.length>=3,'Укажи причину снятия с витрины.');
  const result=await db.batch([
    db.prepare(`INSERT OR IGNORE INTO catalog_holds(book_id,reason,changed_at)
      SELECT id,?,? FROM books WHERE id=? AND listed=1 AND updated_at=?`).bind(reason,now,id,revision),
    db.prepare(`UPDATE books SET listed=0,listed_at=NULL,updated_at=?
      WHERE id=? AND updated_at=? AND listed=1 AND EXISTS(
        SELECT 1 FROM catalog_holds WHERE book_id=books.id AND changed_at=?)`).bind(now,id,revision,now),
  ]);
  check(result[0].meta.changes&&result[1].meta.changes,conflict,409);
}

// Explicit allowlist. Exports are for offline recovery as private drafts in a
// clean database. Access policies, sessions and publication links cannot travel.
const exportTables=[
  ['authors','owner,handle,name,bio,color,0 AS visible',''],
  ['books','id,owner,created_at,updated_at,title,author,settings,version_id',''],
  ['versions','id,book_id,created_at,bytes,pages,split,format,trim',''],
  ['metrics','version_id,page,opens,visits,seconds',''],
  ['catalog_holds','book_id,reason,changed_at',''],
  ['team_comments',"id,book_id,version_id,revision,'archive:' || id AS participant,name,role,page,body,created_at,resolved",''],
  ['team_decisions','book_id,participant,revision,decision,created_at',''],
  ['team_members','id,book_id,name,role,created_at,0 AS expires','AND member IS NOT NULL'],
] as const;
async function revisionStamp(db:D1Database){
  // Detect changes to the draft/version graph across paginated exports.
  // Live metrics and comments are intentionally allowed to continue.
  const row=await db.prepare(`SELECT count(*) n,
    coalesce(sum(CAST(updated_at AS REAL)),0) modified,
    (SELECT count(*) FROM versions) revisions FROM books`).first();
  return createHash('sha256').update(JSON.stringify(row)).digest('hex');
}
export async function backupPage(db:D1Database,table:number,after:number,revision?:string){
  check(Number.isSafeInteger(table)&&table>=0&&table<exportTables.length);
  check(Number.isSafeInteger(after)&&after>=0);
  const first=table===0&&after===0;
  check(first||typeof revision==='string'&&revision.length===64,'Начни экспорт заново.');
  const stamp=first?await revisionStamp(db):revision;
  const [name,columns,where]=exportTables[table];
  const size=name==='books'?12:250;
  const page=await db.prepare(`SELECT rowid AS seq, ${columns} FROM ${name} WHERE rowid>? ${where}
    ORDER BY rowid LIMIT ?`).bind(after,size).all<{seq:number}>();
  const last=page.results.at(-1)?.seq??after;
  const next=page.results.length===size?{table,after:last}:
    table+1<exportTables.length?{table:table+1,after:0}:null;
  // Column names are from the projection above. Hex string literals handle
  // embedded NULs, quotes and line breaks while keeping every row one line.
  const statements=page.results.map(({seq,...row})=>{
    const values=Object.values(row).map(value=>{
      if(value===null)return 'NULL';
      if(typeof value==='number' && Number.isSafeInteger(value))return String(value);
      check(typeof value==='string','Повреждено поле резервной копии.',500);
      return "CAST(X'"+Buffer.from(value,'utf8').toString('hex')+"' AS TEXT)";
    });
    return 'INSERT INTO '+name+' ('+Object.keys(row).join(',')+') VALUES ('+values.join(',')+');\n';
  });
  if(!next)check(stamp===await revisionStamp(db),'Во время экспорта книги изменились. Скачай копию ещё раз.',409);
  return {sql:statements.join(''),rows:statements.length,next:next?{...next,revision:stamp}:null};
}

