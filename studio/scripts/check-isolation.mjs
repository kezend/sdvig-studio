// Run only with the local Sites preview. Uses its dummy user and one generated account.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const origin='http://127.0.0.1:5187';
const owner='__sites_local_auth=1';
let checks=0;
async function api(cookie,op,status=200,body,more={}){
 const response=await fetch(origin+'/api?op='+op,{method:body?'POST':'GET',headers:{
  cookie,origin,'content-type':'application/json',...more
 },body:body?JSON.stringify(body):undefined,redirect:'error'});
 assert.equal(response.status,status,op);
 // Vite may reject cross-origin traffic before the local worker is invoked.
 if(status===403 && response.headers.get('content-type')==='text/plain'){
  assert.equal((await response.text()).trim(),'Forbidden');
  checks++;return response;
 }
 assert.match(response.headers.get('cache-control')||'',/no-store/);
 assert.equal(response.headers.get('x-content-type-options'),'nosniff');
 checks++;
 return response;
}
const books=(await (await api(owner,'list')).json()).books;
const b=books.find(book=>!book.token)||books[0];
assert.ok(b,'Create a local test book first');
const account={email:randomUUID()+'@example.invalid',password:randomUUID()};
const login=await api('','register',200,account);
const cookie=login.headers.get('set-cookie');
assert.match(cookie,/HttpOnly/i);
assert.match(cookie,/SameSite=Lax/i);
const other=cookie.split(';')[0];
assert.equal((await (await api(other,'list')).json()).books.length,0);
const args={bookId:b.id,versionId:b.versionId,updatedAt:b.updatedAt};
const scope='&bookId='+b.id+'&versionId='+b.versionId;
for(const op of ['manifest&preview='+b.id,'asset&preview='+b.id+scope+'&index=1&kind=mini','history'+scope,'original'+scope]){
 await api(owner,op);
 await api('',op,401);
 await api(other,op,404);
}
for(const op of ['list','jobs','profile'])await api('',op,401);
for(const op of ['save','publish','listing','restore','unpublish','delete','begin']){
 const input={...args,title:'isolation test',settings:b.settings,author:'',split:[false],count:1,bytes:1056};
 await api('',op,401,input);
 await api(other,op,404,input);
}
await api(other,'profile',403,{},{'sec-fetch-site':'cross-site',origin:'https://example.invalid'});
await api(other,'profile',413,{field:'x'.repeat(16001)});
await api(other,'logout',200,{});
await api(other,'list',401);
assert.deepEqual((await (await api(owner,'list')).json()).books,books);
console.log('Verified '+checks+' local access, session and header checks');
