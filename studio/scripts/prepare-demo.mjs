// Run manually against the public sdvig-book-3d checkout. The exported
// WebP sheets are static assets, independent of author storage and sessions.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import sharp from 'sharp';
import {demoInfo as info} from '../reader-src/demo.mjs';

const dir=process.argv[2];
assert.ok(dir,'Expected the path to the standalone demo checkout');
const dest=join('public','reader','demo',info.version);
await mkdir(dest,{recursive:true});
sharp.cache(false);
sharp.concurrency(1);
let full=0,mini=0,biggest=0;
const cols=info.columns,tiles=cols*cols;
const {thumb:w,height:h}=info;
const outputs=[];
const nPages=info.total;
for(let page=0;page<nPages;page+=tiles){
 const items=[];
 const len=Math.min(nPages-page,tiles);
 // Work on at most four full-size originals at a time.
 for(let start=0;start<len;start+=4){
  await Promise.all(Array.from({length:Math.min(4,len-start)},async(_,k)=>{
   const tile=start+k,folio=page+tile+1,file=String(folio).padStart(3,'0')+'.webp';
   const image=sharp(join(dir,'pages',file));
   const {width,height}=await image.metadata();
   assert.equal(width,1800);assert.equal(height,2520);
   // Preserve the standalone version's 5:7 page art without stretching.
   // Extend the top and bottom edge to match the A4 trim in the viewer.
   const raster=await image.clone().resize(1400).extend({top:10,bottom:10,left:0,right:0,extendWith:'copy'})
     .webp({quality:[1,98,99,122,123].includes(folio)?85:80,effort:4,smartSubsample:true}).toFile(join(dest,file));
   full+=raster.size;biggest=Math.max(biggest,raster.size);
   const input=await image.clone().resize(w).extend({top:2,bottom:2,left:0,right:0,extendWith:'copy'}).png().toBuffer();
   items.push({input,top:Math.floor(tile/cols)*h,left:tile%cols*w})
  }));
 }
 // A four-by-four sheet covers the next eight spreads in a single request.
 const out=await sharp({create:{width:w*cols,height:h*Math.ceil(len/cols),channels:3,background:'#fff'}})
    .composite(items).webp({quality:72,effort:4}).toFile(join(dest,'sheet-'+Math.floor(page/tiles)+'.webp'));
 mini+=out.size;biggest=Math.max(biggest,out.size);outputs.push(out.size);
 console.log('Prepared',page+len,'/',nPages);
}
console.log({full,mini,biggest,outputs});
