// Offline operations smoke test. Both databases and the Worker bindings are ephemeral.
import {DatabaseSync} from 'node:sqlite';
import {readdirSync,readFileSync} from 'node:fs';
import {build} from 'esbuild';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';

const bundle=await build({stdin:{contents:`
 export * from './lib/operations.ts';
 export * from './lib/watch.ts';
 export * from './lib/catalog.ts';
 export {initialSettings} from './lib/studio.ts';
 export {env} from 'cloudflare:workers';
 export {POST} from './app/operations/data/route.ts';
`,resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',target:'node22',
 plugins:[{name:'mocks',setup(b){
   b.onResolve({filter:/^(cloudflare:workers|next\/headers|@\/lib\/identity)$/},a=>({path:a.path,namespace:'mock'}));
   b.onLoad({filter:/.*/,namespace:'mock'},a=>({contents:a.path==='cloudflare:workers'?'export const env={};':
    a.path==='next/headers'?'export const cookies=async()=>({get(){}});':"import {env} from 'cloudflare:workers';export const identity=async()=>env.user;"}));
 }}]});
const api=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
function create(){
 const d=new DatabaseSync(':memory:');
 d.exec('PRAGMA foreign_keys=ON');
 for(const path of readdirSync('drizzle').filter(name=>name.endsWith('.sql')).sort())d.exec(readFileSync('drizzle/'+path,'utf8'));
 return d;
}
const sql=create();
const db={
 prepare(q){
   const stmt=sql.prepare(q);let values=[];
   return {bind(...args){values=args;return this},
    first(column){const row=stmt.get(...values);return column?row?.[column]:row},
    all(){return {results:stmt.all(...values)}},
    run(){return {meta:stmt.run(...values)}},
    exec(){const results=stmt.all(...values);return {results,meta:sql.prepare('SELECT changes() changes').get()}},
   }
 },
 batch(statements){
   sql.exec('BEGIN');
   try{const r=statements.map(s=>s.exec());sql.exec('COMMIT');return r}
   catch(e){sql.exec('ROLLBACK');throw e}
 },
};
api.env.DB=db;api.env.BUCKET={};
async function call(action,headers={}){
 const response=await api.POST(new Request('https://studio.test/operations/data',{method:'POST',
  headers:{origin:'https://studio.test','Content-Type':'application/json','X-Studio-Admin':'1',...headers},
  body:JSON.stringify(action)}));
 return [response.status,await response.json()];
}
const op={action:'overview',page:0};
assert.equal((await call(op))[0],401);
api.env.user={userId:'admin'};
assert.equal((await call(op))[0],403);
api.env.STUDIO_ADMIN_ID='second';
assert.equal((await call(op))[0],403);
api.env.STUDIO_ADMIN_ID='admin';
assert.equal((await call(op,{origin:'https://other.invalid'}))[0],403);
assert.equal((await call(op))[0],200);
assert.equal((await call({action:'backup',table:-1,after:0}))[0],400);
console.log('Verified admin identity, origin, deny-by-default and backup bounds');

const id=randomUUID(),version=randomUUID(),token=randomUUID(),title="Издание № 2 · O'Connor",author='writer';
const settings=JSON.stringify(api.initialSettings);
sql.prepare('INSERT INTO books(id,owner,title,author,created_at,updated_at,version_id,live_version_id,token,snapshot,settings) VALUES(?,?,?,?,1,2,?,?,?,?,?)')
 .run(id,author,title,author,version,version,token,JSON.stringify({title,author,settings:api.initialSettings}),settings);
sql.prepare("INSERT INTO versions(id,book_id,bytes,pages,created_at,split) VALUES(?,?,4096,2,2,'[true]')").run(version,id);
sql.prepare("INSERT INTO authors(owner,name,handle,color,bio,visible) VALUES(?,?,?,'#ffffff','',1)").run(author,author,author);
const show=()=>api.listing(author,{listed:true,versionId:version,bookId:id,updatedAt:sql.prepare('SELECT updated_at FROM books').get().updated_at});
await show();assert.equal((await api.catalog()).length,1);
const record=(await api.operationsData(db,0)).catalog[0];
assert.equal(record.link,token);
const hide={...record,action:'hide',reason:'Без обложки'};
assert.equal((await call({...hide,revision:0}))[0],409);
assert.equal((await call(hide))[0],200);
assert.equal((await api.catalog()).length,0);
await assert.rejects(show,{status:403});
assert.equal(sql.prepare('SELECT token FROM books').get().token,token);
const withheld=(await api.operationsData(db,0)).catalog[0];
assert.equal(withheld.link,null);assert.equal(withheld.reason,hide.reason);
assert.equal((await call({...withheld,action:'release'}))[0],200);
assert.equal((await api.catalog()).length,0);
await show();assert.equal((await api.catalog()).length,1);
sql.prepare('INSERT INTO publication_access(book_id,password,revision) VALUES(?,?,1)').run(id,'password-fixture');
assert.equal((await api.catalog()).length,0);
await assert.rejects(show,{status:409});
console.log('Verified listing, stale moderation, hold, release, private link and password policy');

const request=new Request('https://studio.test/api',{headers:{'cf-connecting-ip':'127.0.0.1'}});
for(let i=0;i<12;i++)await api.guardActivity(db,'begin','admin',request);
await assert.rejects(()=>api.guardActivity(db,'begin','admin',request),{status:429});
await api.guardActivity(db,'begin','other',request);
for(let i=0;i<16;i++)await api.guardActivity(db,'unlock',undefined,request);
await assert.rejects(()=>api.guardActivity(db,'unlock',undefined,request),{status:429});
for(const status of [200,200,500])await api.registerRequest(db,new URL('https://studio.test/api?op=save'),status,Date.now()-1050);
const {traffic}=await api.operationsData(db,0);
assert.equal(traffic.find(t=>t.status===200)?.slow,2);
assert.equal(traffic.find(t=>t.status===500)?.hits,1);
console.log('Verified quotas and aggregated error and latency monitor');

sql.prepare("INSERT INTO team_members(id,book_id,member,role,name,created_at,expires) VALUES(?,?,'member-private','reviewer','Test',1,20)").run(randomUUID(),id);
sql.prepare("INSERT INTO team_comments(book_id,version_id,revision,participant,name,role,page,body,created_at) VALUES(?,?,'r','owner','A','owner',1,?,3)").run(id,version,"Перенести ' ↗");
sql.prepare("INSERT INTO accounts(owner,email,password,salt,created_at) VALUES('private','private@example.test','pass','test',2)").run();
let next={table:0,after:0},commands='';
while(next){
 const [status,backup]=await call({action:'backup',...next});
 assert.equal(status,200);commands+=backup.sql;next=backup.next;
}
const firstPage=(await call({action:'backup',table:0,after:0}))[1];
sql.exec('UPDATE books SET updated_at=updated_at+5');
let cursor=firstPage.next,changed=false;
while(cursor){
  const [code,part]=await call({action:'backup',...cursor});
  if(code===409){changed=true;break}
  assert.equal(code,200);cursor=part.next;
}
assert.ok(changed,'a concurrent edit must cancel the partial backup');
const recovered=create();recovered.exec('BEGIN;'+commands+'COMMIT;');
assert.equal(recovered.prepare('SELECT title FROM books').get().title,title);
assert.equal(recovered.prepare('SELECT token FROM books').get().token,null);
assert.equal(recovered.prepare('SELECT listed FROM books').get().listed,0);
assert.equal(recovered.prepare('SELECT visible FROM authors').get().visible,0);
assert.equal(recovered.prepare('SELECT body FROM team_comments').get().body,"Перенести ' ↗");
assert.equal(recovered.prepare('SELECT member FROM team_members').get().member,null);
for(const table of ['publication_access','guest_links','attempts','sessions','accounts'])
 assert.equal(recovered.prepare('SELECT count(*) n FROM '+table).get().n,0);
assert.equal(recovered.prepare('PRAGMA foreign_key_check').all().length,0);
console.log('Restored administrative SQL into empty SQLite. Verified foreign keys and absence of access grants or credentials.');
sql.close();recovered.close();
