import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {githubLink,githubOrigin,isID,libraryBase,libraryOrigin,lifetime,matches,pagesBase,pickup,readerTarget} from './github.mjs';

test('Pages reader preserves only the publication and an optional first spread',()=>{
 const id=randomUUID();
 for(const n of [0,1,2,115,600]){
  const url=new URL(githubLink(id,n));
  assert.equal(url.origin,githubOrigin);
  assert.equal(url.search,'');
  assert.equal(url.href.split('#')[0],pagesBase+'read/');
  assert.equal(readerTarget(url.hash),libraryBase+'reader/index.html?id='+id+(n?'#studio/'+n:''))
 }
 assert.equal(readerTarget('#sdvig/116'),libraryBase+'reader/index.html?demo=sdvig#studio/116');
 assert.equal(githubLink(id,601),githubLink(id));
 assert.throws(()=>githubLink('unsupported'))
});
test('a fragment cannot select a preview, alternate host, private API, or another parameter',()=>{
 const id=randomUUID();
 for(const hash of ['','#','sdvig','#//evil.example/','#preview='+id,'#'+id+'?preview='+id,'#../api',
  '#'+id+'/1/2','#'+id+'/0','#'+id+'/601','#'+id+'/1%20','#'+id+'/2?x=1','#sdvig/1#foo']){
  assert.equal(readerTarget(hash),null,hash)
 }
});
test('file requests expire, bind to their exact window and origin and never use a wildcard',()=>{
 const ticket=randomUUID(),source={},type='sdvig:ready',created=2000000;
 const text=JSON.stringify({ticket,created});
 assert.equal(pickup(text,created),ticket);
 assert.equal(pickup(text,created+lifetime-1),ticket);
 for(const value of ['','null','undefined','{}','[]','{',null])assert.equal(pickup(value),null);
 for(const time of [created-1,created+lifetime])assert.equal(pickup(text,time),null);
 assert.equal(isID(null),false);
 const good={origin:libraryOrigin,source,data:{ticket,type}};
 for(const event of [{...good,source:{}},{...good,origin:githubOrigin},{...good,origin:libraryOrigin+'.fake.test'},
  {...good,data:{ticket:randomUUID(),type}},{...good,data:null},{...good,data:{type:'sdvig:received',ticket}}]){
  assert.equal(matches(event,source,libraryOrigin,ticket,type),false)
 }
 assert.equal(matches(good,source,libraryOrigin,ticket,type),true)
});
