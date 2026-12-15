import {design} from '../lib/design.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLayout,preferences,opening,publication,readingTime} from './publication.mjs';
import {hashFor,parseHash,planRows,spreadAt} from './routes.mjs';
import {sourceLayer,adjacent} from './pdf-layout.mjs';

test('single leaves, cover + pairs, one landscape page and irregular layouts stay intact',()=>{
 for(const [wide,rows] of [
  [[false],[[1]]],
  [[true],[[1,2]]],
  [[false,false,false,false],[[1],[2,3],[4]]],
  [[true,true,true],[[1,2],[3,4],[5,6]]],
  [[false,true,true],[[1],[2,3],[4,5]]],
  [[true,false,true,false],[[1,2],[3],[4,5],[6]]],
  [[false,false,true,true,false],[[1],[2],[3,4],[5,6],[7]]]
 ]){
  const {split,total}=parseLayout({count:wide.length,split:wide});
  assert.deepEqual(planRows(total,false,split),rows);
  for(const [i,row] of rows.entries()){
   for(const p of row){
    const sheet=sourceLayer(split,p);
    assert.deepEqual(spreadAt(p,total,split),row);
    assert.equal(sheet.ix,wide.includes(true)?i:p-1);
    assert.equal(sheet.pair,wide[sheet.ix]);
    if(i>0)assert.equal(adjacent(split,p,-1),rows[i-1][0]);
    if(i<rows.length-1)assert.equal(adjacent(split,p,1),rows[i+1][0])
   }
  }
 }
 assert.throws(()=>parseLayout({count:2,split:[true]}));
 assert.throws(()=>parseLayout({count:1,split:['false']}));
 assert.throws(()=>parseLayout({count:0,split:[]}))
});

test('all launch views and lights survive public deep links after an update',()=>{
 for(const view of ['case','studio','read','orbit','fan','ring','wave','table','archive','tunnel','show']){
  for(const light of ['soft','studio','contrast']){
   const state=opening(preferences({light,view,start:599},600));
   const url=hashFor(state,600,true);
   const from=parseHash(url,600,false,state.look);
   assert.equal(from.mode,state.mode);
   assert.equal(from.page,state.page);
   assert.equal(from.look,state.look);
   assert.equal(from.angle,state.angle);
   assert.equal(parseHash(url,4).page,4)
  }
 }
 const opts=preferences({binding:'blue',light:'blue',paper:'odd',view:'odd',start:100},9);
 assert.deepEqual(opts,{design:design(),binding:'#142544',light:'studio',paper:'silk',start:9,view:'case',bindingType:'glue',thread:'#cd240b',vellum:[],translucency:74,vellumInk:'process'})
});

test('author and reader use separate manifests and request each facing sheet once at each resolution',async t=>{
 const urls=[];
 const data={title:'Книга',author:'Автор',versionId:'v2',count:3,split:[false,true,true]};
 t.mock.method(globalThis,'fetch',async url=>{
  urls.push(url);
  return Response.json(data)
 });
 const prevImage=globalThis.Image,prevDoc=globalThis.document;
 globalThis.Image=class{
  naturalWidth=1000;naturalHeight=700;
  decode(){urls.push(this.src);return Promise.resolve()}
 };
 globalThis.document={createElement:()=>({getContext:()=>({drawImage(){}})})};
 t.after(()=>{globalThis.Image=prevImage;globalThis.document=prevDoc});
 for(const key of ['preview','id']){
  urls.length=0;
  const book=await publication(new URLSearchParams({[key]:'abc'}));
  assert.equal(book.total,5);
  assert.equal(book.id,key==='preview'?null:'abc');
  const pages=await Promise.all([600,600,3024,3024].map(width=>book.source.render(1,width)));
  assert.notEqual(pages[0].canvas,pages[1].canvas);
  assert.deepEqual(urls,[
   '/api?op=manifest&'+key+'=abc',
   '/api?op=asset&'+key+'=abc&versionId=v2&index=2&kind=mini',
   '/api?op=asset&'+key+'=abc&versionId=v2&index=2&kind=hd'
  ]);
  await assert.rejects(book.source.render(3,3024))
 }
});

test('only visible public reading counts, one open, no duplicate visits, no time on the flatplan',t=>{
 const oldDoc=globalThis.document,oldWindow=globalThis.window;
 const events=[],hooks={};let now=0;
 globalThis.document=globalThis.window={addEventListener:(name,fn)=>{hooks[name]=fn},hidden:false};
 window.parent=window;
 t.after(()=>{globalThis.document=oldDoc;globalThis.window=oldWindow});
 t.mock.method(globalThis,'fetch',async (url,req)=>events.push(JSON.parse(req.body)));
 t.mock.method(globalThis,'setInterval',fn=>{hooks.timer=fn});
 t.mock.method(performance,'now',()=>now);
 const draft=readingTime({id:null,versionId:'v3'});
 draft(1);
 assert.equal(events.length,0);
 const move=readingTime({id:'token',versionId:'v2'});
 move(2);now=2000;move(2);
 now=5000;document.hidden=true;hooks.visibilitychange();
 now=90000;hooks.timer();
 document.hidden=false;hooks.visibilitychange();
 now+=3000;move(0);
 now+=11000;move(4);
 now+=92000;hooks.pagehide();
 assert.deepEqual(events.map(x=>[x.kind,x.page,x.seconds]),[
  ['open',2,undefined],['visit',2,undefined],['time',2,5],['time',2,3],
  ['visit',4,undefined],['time',4,60]
 ]);
 assert(events.every(x=>x.versionId==='v2'&&x.id==='token'))
})
