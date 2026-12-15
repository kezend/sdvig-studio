// Run against the local Studio preview only, with the current D1 migrations.
// Two independent local sign-ins simulate choosing the PDF on another device.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {PDFDocument} from 'pdf-lib';
import {chunkSize,accountBytes,fingerprints,missingChunks,validHashes} from '../lib/upload-plan.mjs';

const origin='http://127.0.0.1:5187';
const account={email:randomUUID()+'@example.invalid',password:randomUUID()};
async function request(cookie,op,payload,status=200,mime='application/json'){
 const result=await fetch(origin+'/api?op='+op,{
   method:payload?'POST':'GET',headers:{cookie,origin,'content-type':mime},redirect:'error',
   body:payload?mime==='application/json'?JSON.stringify(payload):payload:undefined
 });
 assert.equal(result.status,status,op.split('&')[0]+' '+result.status);
 return result
}
async function auth(op){
 const response=await request('',op,account);
 return response.headers.get('set-cookie').split(';')[0]
}
const first=await auth('register'),second=await auth('login');
const api=async (...args)=>(await request(...args)).json();
let uploadId;
try{
 await request('','storage',undefined,401);
 const limits=await api(first,'storage');
 assert.equal(limits.available,accountBytes);
 const pdf=await PDFDocument.create();
 pdf.addPage([180,240]);
 // A valid 2-part PDF with an unreferenced stream. No private fixtures.
 pdf.context.register(pdf.context.stream(new Uint8Array(chunkSize+300)));
 const file=new Blob([await pdf.save({useObjectStreams:false})]);
 const hashes=await fingerprints(file,new AbortController().signal);
 assert.equal(hashes.length,2);
 assert.ok(validHashes(hashes,file.size));
 const info={title:'Продолжение с другого устройства',count:1,split:[false],bytes:file.size,hashes,background:true};
 await request(first,'begin',{...info,hashes:[hashes[0]]},400);
 uploadId=(await api(first,'begin',info)).uploadId;
 assert.equal((await api(second,'storage')).reserved,file.size);
 const suffix='&uploadId='+uploadId;
 const chunk=(cookie,index,part,status)=>request(cookie,'chunk'+suffix+'&index='+index,part,status,'application/octet-stream');
 const cover=Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEAAgA0JaQAA3AA/vuUAAA=','base64');
 await request(first,'file'+suffix+'&kind=mini&index=1',cover,200,'image/webp');
 await chunk(first,0,file.slice(0,chunkSize));
 await chunk(first,0,file.slice(0,chunkSize));
 const state=async()=> (await api(second,'jobs')).jobs.find(j=>j.id===uploadId);
 const remote=await state();
 assert.equal(remote.cover,true);
 assert.deepEqual(remote.hashes,hashes);
 assert.equal(remote.progress,chunkSize);
 assert.deepEqual(missingChunks(remote.bytes,remote.received),[1]);
 const modified=new Blob([file.slice(0,file.size-1),new Uint8Array([33])]);
 await assert.rejects(fingerprints(modified,new AbortController().signal,remote.hashes),/отличается/);
 await chunk(second,1,modified.slice(chunkSize),409);
 assert.deepEqual((await state()).received,[0]);
 await chunk(second,1,file.slice(chunkSize));
 for(let n=0;n<40;n++){
   const pending=await state();
   if(!pending)break;
   assert.notEqual(pending.stage,'failed',pending.message);
   await new Promise(resolve=>setTimeout(resolve,300))
 }
 const book=(await api(first,'list')).books.find(b=>b.versionId===uploadId);
 assert.ok(book);
 const result=await request(second,'original&bookId='+book.id+'&versionId='+book.versionId);
 assert.deepEqual(Buffer.from(await result.arrayBuffer()),Buffer.from(await file.arrayBuffer()));
 const quota=await api(second,'storage');
 assert.equal(quota.reserved,0);assert.equal(quota.used,file.size);
 console.log('Verified two devices, immutable chunk hashes, retry, quota reservation and exact PDF restoration.');
}finally{
 if(uploadId){
   const b=(await api(first,'list')).books.find(b=>b.versionId===uploadId);
   if(b)await request(first,'delete',{bookId:b.id,versionId:b.versionId,updatedAt:b.updatedAt});
   else await request(first,'cancel',{uploadId});
 }
 await request(first,'logout',{});await request(second,'logout',{});
}

