import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {build} from 'esbuild';
import {readFileSync,readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {createHash,randomUUID} from 'node:crypto';

// Exercise app queries with the real migration chain and a local D1 adapter.
// No mail is sent and the production database is never opened.
const result=await build({stdin:{contents:`
 export {changeBook,initialSettings} from './lib/publications';
 export {authenticate} from './lib/identity';
 export {env,tasks} from 'cloudflare:workers';`,resolveDir:process.cwd()},
 bundle:true,platform:'node',write:false,format:'cjs',define:{'import.meta.env.DEV':'false'},
 plugins:[{name:'test-bindings',setup(api){
  api.onResolve({filter:/^(cloudflare:workers|next\/headers|@\/app\/chatgpt-auth)$/},a=>({path:a.path,namespace:'unit'}));
  api.onLoad({filter:/.*/,namespace:'unit'},()=>({contents:`
    export const env={BUCKET:{}},tasks=[];
    export function waitUntil(p){tasks.push(p)}
    export const getChatGPTUser=async()=>null,cookies=async()=>({get(){}})
  `}))
 }}]});
const context={exports:{}};
new Function('module','require',result.outputFiles[0].text)(context,createRequire(import.meta.url));
const {env,tasks,changeBook,authenticate,initialSettings}=context.exports;
function setup(t){
 const sql=new DatabaseSync(':memory:');
 t.after(()=>sql.close());
 sql.exec('PRAGMA foreign_keys=ON');
 for(const name of readdirSync('drizzle').filter(n=>n.endsWith('.sql')).sort())sql.exec(readFileSync('drizzle/'+name,'utf8'));
 env.DB={
  prepare(text){
   const q=sql.prepare(text);
   return {bind(...args){return {first(key){const a=q.get(...args);return key?a?.[key]:a},run:()=>({meta:q.run(...args)})}}}
  },
  batch(statements){
   sql.exec('BEGIN');
   try{const rows=statements.map(q=>q.run());sql.exec('COMMIT');return rows}
   catch(e){sql.exec('ROLLBACK');throw e}
  }
 };
 return sql
}
test('Backups preserve the prior binding settings, throttle saves, reject stale writes and retain twelve',async t=>{
 const sql=setup(t),bookId=randomUUID(),versionId=randomUUID();
 const settings={...initialSettings,bindingType:'open',design:{...initialSettings.design,threadVisible:false}};
 sql.prepare("INSERT INTO books(id,owner,title,settings,created_at,updated_at,version_id) VALUES(?, 'owner','A',?,1,1,?)").run(bookId,JSON.stringify(settings),versionId);
 sql.prepare("INSERT INTO versions(id,book_id,created_at,bytes,pages,split) VALUES(?,?,1,1,2,'[false,false]')").run(versionId,bookId);
 const save=updatedAt=>changeBook(env.DB,{},'owner','save',{bookId,versionId,updatedAt,author:'',title:'B',settings:initialSettings});
 const count=()=>sql.prepare('SELECT count(*) n FROM draft_backups').get().n;
 let {book}=await save(1);
 await assert.rejects(save(1),{status:409});
 ({book}=await save(book.updatedAt));
 assert.equal(count(),1);
 assert.equal(JSON.parse(sql.prepare('SELECT data FROM draft_backups').get().data).settings.design.threadVisible,false);
 let now=Date.now();t.mock.method(Date,'now',()=>now);
 for(let i=0;i<14;i++){
   now+=61000;
   ({book}=await save(book.updatedAt))
 }
 assert.equal(count(),12);
 sql.exec('DELETE FROM books');
 assert.equal(count(),0)
});
test('Recovery sends one expiring hash-link, consumes it once and revokes older sessions',async t=>{
 const sql=setup(t),email='visitor@example.invalid';
 Object.assign(env,{RESEND_API_KEY:'unit',STUDIO_MAIL_ORIGIN:'https://studio.example.invalid',STUDIO_MAIL_FROM:'no-reply@example.invalid'});
 sql.prepare("INSERT INTO accounts VALUES('owner',?,'old','salt',1)").run(email);
 sql.exec("INSERT INTO sessions VALUES ('prior','owner',9999999999999)");
 const request=new Request(env.STUDIO_MAIL_ORIGIN+'/api');
 let body;
 t.mock.method(globalThis,'fetch',async(_,opts)=>{body=JSON.parse(opts.body);return new Response('{}')});
 await authenticate(request,'forgot',{email:'absent@example.invalid'});await tasks.pop();
 assert.equal(body,undefined);
 await authenticate(request,'forgot',{email});await tasks.pop();
 const code=body.text.match(/#reset=([a-f0-9]{64})/)[1];
 const row=sql.prepare('SELECT * FROM password_resets').get();
 assert.ok(row.expires>Date.now()&&row.expires<=Date.now()+900000);
 assert.equal(row.digest,createHash('sha256').update(code).digest('hex'));
 const reset=()=>authenticate(request,'resetPassword',{code,password:randomUUID()});
 await reset();
 assert.equal(sql.prepare('SELECT count(*) n FROM sessions').get().n,0);
 assert.equal(sql.prepare('SELECT count(*) n FROM password_resets').get().n,0);
 assert.notEqual(sql.prepare('SELECT password FROM accounts').get().password,'old');
 await assert.rejects(reset(),/недействительна/);
 sql.prepare("INSERT INTO password_resets VALUES(?,'owner',1)").run(row.digest);
 await assert.rejects(reset(),/недействительна/)
});
