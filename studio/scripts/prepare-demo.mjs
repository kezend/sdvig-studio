// node scripts/prepare-demo.mjs /path/to/source.pdf
// Use Poppler's flattened output to keep embedded type, transparency and vector
// ornaments together. Never package the original or extract just its backgrounds.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {mkdir} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {demoInfo as info} from '../lib/main-edition.mjs';

const execute=promisify(execFile);
assert.ok(process.argv[2],'Expected the main edition PDF');
const pdf=resolve(process.argv[2]);
const hash=createHash('sha256');
for await(const bytes of createReadStream(pdf))hash.update(bytes);
assert.equal(hash.digest('hex').slice(0,info.version.length),info.version,'Unexpected source. Check the edition and page map first.');
const {stdout:details}=await execute('pdfinfo',[pdf],{env:{...process.env,LC_ALL:'C'}});
const sheets=Number(details.match(/^Pages:\s+(\d+)/m)?.[1]);
assert.equal(sheets*2-1,info.total,'Expected one cover followed by spreads');
const dest=join('public','reader','demo',info.version);
await mkdir(dest,{recursive:true});
sharp.cache(false);
sharp.concurrency(1);
const {width,height,columns:cols,thumbWidth:w,thumbHeight:h}=info;
const slots=cols*cols;
let full=0,mini=0,biggest=0;

async function pagePair(sheet){
  // Render a complete spread at double resolution, then cut on its exact seam.
  const sides=sheet===1?1:2;
  const {stdout}=await execute('pdftoppm',['-f',String(sheet),'-l',String(sheet),'-singlefile','-r','144',pdf],
    {encoding:'buffer',maxBuffer:2*width*height*3+1024});
  const head=Buffer.from('P6\n'+width*sides+' '+height+'\n255\n');
  assert.ok(stdout.subarray(0,head.length).equals(head),'Unexpected size for sheet '+sheet);
  const pixels=stdout.subarray(head.length);
  assert.equal(pixels.length,width*height*3*sides);
  for(let side=0;side<sides;side++){
    const folio=sheet===1?1:2*(sheet-1)+side;
    const img=sharp(pixels,{raw:{width:width*sides,height,channels:3}})
      .extract({left:side*width,top:0,width,height});
    const file=String(folio).padStart(3,'0')+'.webp';
    const out=await img.webp({quality:folio<=5||folio>=119||[info.spread,info.spread+1,info.flight,info.flight+1].includes(folio)?86:82,
      effort:4,smartSubsample:true}).toFile(join(dest,file));
    assert.equal(out.width,width);assert.equal(out.height,height);
    full+=out.size;biggest=Math.max(biggest,out.size);
  }
}

for(let sheet=1;sheet<=sheets;sheet+=2){
  await Promise.all([pagePair(sheet),...(sheet<sheets?[pagePair(sheet+1)]:[])]);
  if((sheet+1)%8===0||sheet===sheets)console.log('Rendered sheets',Math.min(sheet+1,sheets),'/',sheets);
}
for(let start=0;start<info.total;start+=slots){
  const items=[];
  const len=Math.min(info.total-start,slots);
  for(let tile=0;tile<len;tile++){
    const file=String(start+tile+1).padStart(3,'0')+'.webp';
    const input=await sharp(join(dest,file)).resize(w,h,{fit:'fill'}).png().toBuffer();
    items.push({input,top:Math.floor(tile/cols)*h,left:tile%cols*w});
  }
  const out=await sharp({create:{width:w*cols,height:h*Math.ceil(len/cols),channels:3,background:'#fff'}})
    .composite(items).webp({quality:72,effort:4}).toFile(join(dest,'sheet-'+Math.floor(start/slots)+'.webp'));
  mini+=out.size;biggest=Math.max(biggest,out.size);
}
console.log({full,mini,biggest});
