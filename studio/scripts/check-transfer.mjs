// Run against the local Studio preview only, with the current D1 migrations.
// Two independent local sign-ins simulate choosing the PDF on another device.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {PDFDocument} from 'pdf-lib';
import {MiB,maxPDF,chunkSize,checksum,accountBytes,fingerprints,missingChunks,validHashes} from '../lib/upload-plan.mjs';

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
const stateOf=async(cookie,id)=>(await api(cookie,'jobs')).jobs.find(j=>j.id===id);
let uploadId;
try{
 await request('','storage',undefined,401);
 const limits=await api(first,'storage');
 assert.equal(limits.available,accountBytes);
 assert.equal(limits.maxPDF,400*MiB);
 const cover=Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEAAgA0JaQAA3AA/vuUAAA=','base64');
 const initialPart=new Uint8Array(chunkSize);
 initialPart.set(new TextEncoder().encode('%PDF-1.6'));
 const probe={title:'Проверка границ',count:1,split:[false],bytes:maxPDF,hashes:Array(Math.ceil(maxPDF/chunkSize)).fill('0'.repeat(64)),background:true};
 probe.hashes[0]=await checksum(initialPart);
 await request(first,'begin',{...probe,bytes:maxPDF+1},413);
 await request(first,'begin',{...probe,hashes:undefined},400);
 uploadId=(await api(first,'begin',probe)).uploadId;
 assert.equal((await api(second,'storage')).reserved,maxPDF);
 await request(second,'finish',{uploadId},409);
 for(const kind of ['hd','mini'])await request(first,'file&uploadId='+uploadId+'&kind='+kind+'&index=1',cover,200,'image/webp');
 await request(first,'finish',{uploadId});
 await request(first,'chunk&uploadId='+uploadId+'&index=0',initialPart,200,'application/octet-stream');
 const interim=await stateOf(second,uploadId);
 assert.equal(interim.progress,chunkSize);
 assert.equal(interim.hashes.length,80);
 assert.ok(!('multipart_id' in interim));
 await request(first,'cancel',{uploadId});
 assert.equal(await stateOf(second,uploadId),undefined);
 await request(second,'chunk&uploadId='+uploadId+'&index=1',initialPart,404,'application/octet-stream');
 assert.equal((await api(first,'storage')).reserved,0);
 uploadId=undefined;
 const pdf=await PDFDocument.create();
 pdf.addPage([180,240]);
 // A valid 2-part PDF with an unreferenced stream. No private fixtures.
 pdf.context.register(pdf.context.stream(new Uint8Array(chunkSize+300)));
 let file=new Blob([await pdf.save({useObjectStreams:false})]);
 const large=process.argv.includes('--large');
 if(large){
   // Insert whitespace after the xref (offsets stay valid). The last
   // chunk is exactly one byte and must survive a cross-device resume.
   const tail=await file.slice(-128).text();
   const cut=file.size-128+tail.lastIndexOf('startxref');
   const pad=new Blob([new Uint8Array(chunkSize).fill(32)]);
   const whitespace=new Blob(Array(16).fill(pad)).slice(0,80*MiB+1-file.size);
   file=new Blob([file.slice(0,cut),whitespace,file.slice(cut)]);
   assert.equal(file.size,80*MiB+1);
 }
 const hashes=await fingerprints(file,new AbortController().signal);
 assert.equal(hashes.length,large?17:2);
 assert.ok(validHashes(hashes,file.size));
 const info={title:'Продолжение с другого устройства',count:1,split:[false],bytes:file.size,hashes,background:true};
 await request(first,'begin',{...info,hashes:[hashes[0]]},400);
 uploadId=(await api(first,'begin',info)).uploadId;
 assert.equal((await api(second,'storage')).reserved,file.size);
 const suffix='&uploadId='+uploadId;
 const chunk=(cookie,index,part,status)=>request(cookie,'chunk'+suffix+'&index='+index,part,status,'application/octet-stream');
 await request(first,'file'+suffix+'&kind=mini&index=1',cover,200,'image/webp');
 if(large){
   assert.equal(await stateOf(first,uploadId),undefined);
   await request(first,'finish',{uploadId},409);
   await chunk(first,0,file.slice(0,chunkSize),400);
   await request(first,'file'+suffix+'&kind=hd&index=1',cover,200,'image/webp');
   await request(first,'finish',{uploadId});
   await request(first,'finish',{uploadId});
 }
 await chunk(first,0,file.slice(0,chunkSize));
 await chunk(first,0,file.slice(0,chunkSize));
 const state=()=>stateOf(second,uploadId);
 const remote=await state();
 assert.equal(remote.cover,true);
 assert.deepEqual(remote.hashes,hashes);
 assert.equal(remote.progress,chunkSize);
 const missing=missingChunks(remote.bytes,remote.received);
 assert.equal(missing.length,hashes.length-1);
 const modified=new Blob([file.slice(0,file.size-1),new Uint8Array([33])]);
 await assert.rejects(fingerprints(modified,new AbortController().signal,remote.hashes),/отличается/);
 const last=hashes.length-1;
 await chunk(second,last,modified.slice(last*chunkSize),409);
 assert.deepEqual((await state()).received,[0]);
 for(const i of missing.reverse())await chunk(second,i,file.slice(i*chunkSize,(i+1)*chunkSize));
 for(let n=0;n<120;n++){
   const pending=await state();
   if(!pending)break;
   assert.notEqual(pending.stage,'failed',pending.message);
   await new Promise(resolve=>setTimeout(resolve,300))
 }
 const book=(await api(first,'list')).books.find(b=>b.versionId===uploadId);
 assert.ok(book);
 const manifest=await api(first,'manifest&preview='+book.id);
 assert.equal(manifest.format,large?'image':'sheets');
 const result=await request(second,'original&bookId='+book.id+'&versionId='+book.versionId);
 const restored=await result.blob();
 // The development proxy may stream the response without Content-Length.
 if(result.headers.has('content-length'))assert.equal(Number(result.headers.get('content-length')),file.size);
 assert.equal(restored.size,file.size);
 assert.deepEqual(await fingerprints(restored,new AbortController().signal),hashes);
 const quota=await api(second,'storage');
 assert.equal(quota.reserved,0);assert.equal(quota.used,file.size);
 console.log('Verified two devices, immutable chunk hashes, retry, quota reservation and exact PDF restoration.',file.size,'bytes,',hashes.length,'parts,',manifest.format);
}finally{
 if(uploadId){
   const b=(await api(first,'list')).books.find(b=>b.versionId===uploadId);
   if(b)await request(first,'delete',{bookId:b.id,versionId:b.versionId,updatedAt:b.updatedAt});
   else await request(first,'cancel',{uploadId});
 }
 await request(first,'logout',{});await request(second,'logout',{});
}

