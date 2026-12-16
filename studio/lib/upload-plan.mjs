// Keep the plan and the wire format identical on the page, in the service
// worker and at the Worker endpoint. Only one 5 MiB buffer is hashed at once.
export const MiB=1024**2;
export const chunkSize=5*MiB;
export const maxPDF=400*MiB;
export const pdfSizeError='Размер PDF должен быть до '+maxPDF/MiB+' МБ.';
// pdf-lib needs the whole source in memory on the Worker. Larger books
// use browser-rendered sheets and the same resumable 5 MiB original.
export const browserSheets=bytes=>bytes>80*MiB;
export const maxSheets=300;
export const accountBytes=1024*MiB;
export const versionAssets=320*MiB;
export const retention=24*60*60*1000;

export async function checksum(buffer){
 const digest=await crypto.subtle.digest('SHA-256',buffer);
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
}
export function validHashes(hashes,bytes){
 return Array.isArray(hashes)&&hashes.length===Math.ceil(bytes/chunkSize)&&
   hashes.every(x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x))
}
export async function fingerprints(file,signal,expected){
 if(!file.size||file.size>maxPDF)throw Error(pdfSizeError);
 const hashes=[];
 for(let offset=0;offset<file.size;offset+=chunkSize){
   signal.throwIfAborted();
   const bytes=await file.slice(offset,offset+chunkSize).arrayBuffer();
   const hash=await checksum(bytes);
   signal.throwIfAborted();
   if(expected&&expected[hashes.length]!==hash)throw Error('Содержимое PDF отличается. Выбери исходный файл, с которого началась загрузка.');
   hashes.push(hash)
 }
 return hashes
}
export function missingChunks(bytes,received){
 const have=new Set(received);
 return Array.from({length:Math.ceil(bytes/chunkSize)},(_,i)=>i).filter(i=>!have.has(i))
}
export function quotaAvailable(total,used,reserved){
 return Math.max(0,total-used-reserved)
}

