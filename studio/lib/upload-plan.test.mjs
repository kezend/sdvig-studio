import assert from 'node:assert/strict';
import test from 'node:test';
import {checksum,fingerprints,missingChunks,quotaAvailable,validHashes,chunkSize,maxPDF,MiB,browserSheets,maxSheets} from './upload-plan.mjs';

test('hash plan includes each full chunk and the short final part',async()=>{
 const signal=new AbortController().signal;
 const bytes=new Uint8Array(chunkSize);
 const short=new Uint8Array([12,210,61,23,1]);
 const file=new Blob([bytes,short]);
 const plan=await fingerprints(file,signal);
 assert.deepEqual(plan,[await checksum(bytes),await checksum(short)]);
 assert.ok(validHashes(plan,file.size));
 assert.equal(validHashes(plan,bytes.length),false);
 assert.equal(validHashes([plan[0].slice(0,63)],bytes.length),false);
 assert.deepEqual(await fingerprints(file,signal,plan),plan);
 for(const offset of [0,chunkSize-1,chunkSize,file.size-1]){
   const changed=new Blob([file.slice(0,offset),new Uint8Array([33]),file.slice(offset+1)]);
   await assert.rejects(fingerprints(changed,signal,plan),/отличается/)
 }
});
test('chunk plan tolerates retries and out-of-order delivery',()=>{
 assert.deepEqual(missingChunks(chunkSize*4,[2,0,0]),[1,3]);
 assert.deepEqual(missingChunks(chunkSize*3,[2,0,1]),[]);
 assert.deepEqual(missingChunks(chunkSize*3+1,[1,0,2]),[3]);
 assert.deepEqual(missingChunks(12,[]),[0])
});
test('abort before hashing and reject empty files',async()=>{
 await assert.rejects(fingerprints(new Blob(['%PDF-']),AbortSignal.abort()),{name:'AbortError'});
 await assert.rejects(fingerprints(new Blob(),new AbortController().signal),/Размер/)
});
test('pending uploads reserve quota and overage never returns negative free space',()=>{
 assert.equal(quotaAvailable(100,33,12),55);
 assert.equal(quotaAvailable(100,60,55),0)
});


test('400 MiB inclusive, 80 parts, browser sheets above the old server threshold',async()=>{
 assert.equal(maxPDF,400*1024*1024);
 assert.equal(maxSheets,300);
 assert.equal(browserSheets(80*MiB),false);
 assert.equal(browserSheets(80*MiB+1),true);
 assert.equal(browserSheets(maxPDF),true);
 const chunk=new Blob([new Uint8Array(chunkSize)]);
 const file=new Blob(Array(80).fill(chunk));
 assert.equal(file.size,maxPDF);
 const plan=await fingerprints(file,new AbortController().signal);
 assert.equal(plan.length,80);
 assert.ok(validHashes(plan,maxPDF));
 assert.deepEqual(missingChunks(maxPDF,plan.map((_,i)=>i).slice(0,79)),[79]);
 await assert.rejects(fingerprints(new Blob([file,'x']),new AbortController().signal),/400 МБ/);
});
