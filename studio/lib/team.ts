import {createHash,randomBytes} from 'node:crypto';
import {check,collaboration,snapshot,str,uuid,type Row} from './publications';
import {compactLayout} from '../reader-src/pdf-layout.mjs';
import {planRows} from '../reader-src/routes.mjs';

const hash=(value:string)=>createHash('sha256').update(value).digest('hex');
const revisionOf=(row:Row)=>hash(JSON.stringify([row.version_id,snapshot(row)]));
const limit=30;
const changed='Макет изменился. Обнови книгу перед продолжением.';
const roleOf=(row:Row)=>row.team_role||'owner';
const memberOf=(row:Row)=>row.team_id||'owner';
const nameOf=(row:Row)=>row.team_name||'Владелец';
const sheet=(row:Row,n:number)=>{
  check(Number.isSafeInteger(n)&&n>=1&&n<=row.pages,'Нет такого разворота.');
  const rows=planRows(row.pages,false,compactLayout(JSON.parse(row.split))) as number[][];
  const match=rows.find(p=>p.includes(n));
  check(match,'Нет такого разворота.');
  return match[0];
};

export async function teamRead(db:D1Database,user:string,p:URLSearchParams){
  const row=await collaboration(db,user,p.get('bookId'),'read');
  const revision=revisionOf(row);
  const people=await db.prepare(
    'SELECT id,role,name,member IS NULL AS pending,expires FROM team_members WHERE book_id=? AND (member IS NOT NULL OR (? AND expires>?)) ORDER BY created_at'
  ).bind(row.id,Number(!row.team_id),Date.now()).all<{id:string;name:string;role:string;pending:number;expires:number}>();
  const votes=await db.prepare('SELECT participant,decision,created_at AS voted FROM team_decisions WHERE book_id=? AND revision=?')
    .bind(row.id,revision).all<{participant:string;decision:string;voted:number}>();
  const peopleWithOwner=[{id:'owner',role:'owner',name:'Владелец',pending:0,expires:0},...people.results];
  const members=peopleWithOwner.map(person=>{
    const vote=votes.results.find(v=>v.participant===person.id);
    return {...person,me:memberOf(row)===person.id,decision:vote?.decision||'pending',voted:vote?.voted||0};
  });
  const result={versionId:row.version_id,updatedAt:row.updated_at,revision,members};
  if(p.get('members')==='1')return result;
  const before=Number(p.get('before')||0);
  check(Number.isSafeInteger(before)&&before>=0);
  const page=p.has('page')?sheet(row,Number(p.get('page'))):0;
  const unresolved=p.get('open')==='1';
  const sql='SELECT id,name,role,body,page,created_at AS posted,resolved,participant=? AS mine,revision<>? AS earlier FROM team_comments '+
    'WHERE book_id=? AND version_id=?'+(page?' AND page=?':'')+(unresolved?' AND resolved=0':'')+(before?' AND id<?':'')+
    ' ORDER BY id DESC LIMIT ?';
  const items=await db.prepare(sql)
    .bind(memberOf(row),revision,row.id,row.version_id,...(page?[page]:[]),...(before?[before]:[]),limit+1).all();
  const comments=items.results.slice(0,limit);
  return {...result,comments,next:items.results.length>limit?comments.at(-1)?.id:null};
}

async function claim(db:D1Database,user:string,input:Record<string,unknown>){
  const key=input.key;
  const invalid='Приглашение истекло, отозвано или уже принято.';
  check(typeof key==='string'&&/^[a-f0-9]{64}$/.test(key),invalid,404);
  const digest=hash(key);
  const invite=await db.prepare(
    'SELECT t.id,t.book_id,t.role,b.owner FROM team_members t JOIN books b ON t.book_id=b.id WHERE t.digest=? AND t.member IS NULL AND expires>?'
  ).bind(digest,Date.now()).first<{id:string;book_id:string;role:string;owner:string}>();
  check(invite,invalid,404);
  check(invite.owner!==user,'Это твоя книга. Передай приглашение участнику.',409);
  const prior=await db.prepare('SELECT id FROM team_members WHERE book_id=? AND member=?').bind(invite.book_id,user).first();
  check(!prior,'Ты уже в команде этой книги.',409);
  if(input.action==='peek')return {role:invite.role};
  const name=str(input.name,48).replace(/\s+/gu,' ');
  check(name,'Укажи своё имя для команды.');
  const result=await db.prepare(
    'UPDATE OR IGNORE team_members SET member=?,digest=NULL,name=?,created_at=? WHERE id=? AND digest=? AND member IS NULL AND expires>?'
  ).bind(user,name,Date.now(),invite.id,digest,Date.now()).run();
  check(result.meta.changes,invalid,409);
  return {bookId:invite.book_id};
}

export async function teamWrite(db:D1Database,user:string,input:Record<string,unknown>){
  const action=input.action,now=Date.now();
  if(action==='accept'||action==='peek')return claim(db,user,input);
  const row=await collaboration(db,user,input.bookId,'read');
  const who=memberOf(row);
  if(action==='invite'){
    check(!row.team_id,'Приглашать участников может владелец.',403);
    check(input.role==='reviewer'||input.role==='editor','Выбери роль участника.');
    const key=randomBytes(32).toString('hex'),id=crypto.randomUUID();
    const expires=now+7*86400000;
    const label=str(input.label??'',48)||'Новое приглашение';
    const [,created]=await db.batch([
      db.prepare('DELETE FROM team_members WHERE book_id=? AND member IS NULL AND expires<=?').bind(row.id,now),
      db.prepare('INSERT INTO team_members(id,book_id,digest,name,role,expires,created_at) SELECT ?,?,?,?,?,?,? FROM books b WHERE b.id=? AND b.owner=? AND (SELECT count(*) FROM team_members WHERE book_id=b.id)<32')
        .bind(id,row.id,hash(key),label,input.role,expires,now,row.id,user),
    ]);
    check(created.meta.changes,'Можно добавить до 32 участников и приглашений. Отзови неиспользованные ссылки.',409);
    return {key,id,expires};
  }
  if(action==='revoke'||action==='leave'){
    const id=action==='leave'?row.team_id:uuid(input.id);
    check(id&&(action==='leave'||!row.team_id),'Нет прав на отзыв доступа.',403);
    const [removed]=await db.batch([
      db.prepare('DELETE FROM team_members WHERE book_id=? AND id=? AND (member=? OR EXISTS (SELECT 1 FROM books WHERE id=? AND owner=?))')
        .bind(row.id,id,user,row.id,user),
      db.prepare('DELETE FROM team_decisions WHERE book_id=? AND participant=? AND NOT EXISTS (SELECT 1 FROM team_members WHERE id=?)')
        .bind(row.id,id,id),
    ]);
    check(removed.meta.changes,'Участника уже нет в команде.',404);
    return {ok:true};
  }

  const revision=revisionOf(row);
  check(input.revision===revision&&input.versionId===row.version_id,changed,409);
  // Bind the write to the same draft and membership checked above.
  const gate=' FROM books b WHERE b.id=? AND b.version_id=? AND b.updated_at=? AND '+
    '(b.owner=? OR EXISTS (SELECT 1 FROM team_members tm WHERE tm.id=? AND tm.member=? AND tm.book_id=b.id))';
  const args=[row.id,row.version_id,row.updated_at,user,who,user];
  if(action==='decision'){
    const d=input.decision;
    check(d==='approved'||d==='changes'||d==='pending','Выбери решение.');
    const vote=await db.prepare('INSERT INTO team_decisions(book_id,participant,revision,decision,created_at) SELECT ?,?,?,?,?'+gate+
      ' ON CONFLICT(book_id,participant) DO UPDATE SET revision=excluded.revision,decision=excluded.decision,created_at=excluded.created_at')
      .bind(row.id,who,revision,d,now,...args).run();
    check(vote.meta.changes,changed,409);
    return {ok:true};
  }
  if(action==='comment'){
    const page=sheet(row,Number(input.page)),body=str(input.body,1500);
    check(body,'Напиши комментарий.');
    const result=await db.prepare('INSERT INTO team_comments(book_id,version_id,revision,participant,name,role,page,body,created_at) '+
      'SELECT ?,?,?,?,?,?,?,?,?'+gate+
      ' AND (SELECT count(*) FROM team_comments WHERE book_id=b.id AND version_id=b.version_id AND participant=? AND created_at>=?)<20')
      .bind(row.id,row.version_id,revision,who,nameOf(row),roleOf(row),page,body,now,...args,who,now-60000).run();
    check(result.meta.changes,'Макет изменился или ты отправляешь больше 20 комментариев в минуту. Обнови страницу или попробуй позже.',409);
    return {ok:true};
  }
  check(action==='resolve'||action==='deleteComment','Действие недоступно.');
  const id=Number(input.id);
  check(Number.isSafeInteger(id)&&id>0);
  const where=' WHERE book_id=? AND version_id=? AND id=? AND (participant=? OR ?) AND EXISTS (SELECT 1'+gate+')';
  const allowOther=Number(!row.team_id||action==='resolve'&&row.team_role==='editor');
  check(action==='deleteComment'||typeof input.resolved==='boolean');
  const sql=action==='deleteComment'?'DELETE FROM team_comments':'UPDATE team_comments SET resolved=?';
  const result=await db.prepare(sql+where).bind(...(action==='deleteComment'?[]:[Number(input.resolved)]),
    row.id,row.version_id,id,who,allowOther,...args).run();
  check(result.meta.changes,'Нет доступа к этому комментарию или макет изменился.',409);
  return {ok:true};
}

