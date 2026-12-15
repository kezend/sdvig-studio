import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {planRows} from '../src/routes.mjs';

test('the cover and 62 complete spreads use a single revision at both resolutions',()=>{
 const read=path=>readFileSync(new URL('../'+path,import.meta.url));
 const html=read('index.html').toString();
 const paths=JSON.parse(html.match(/<script id="prints" type="application\/json">(.*?)<\/script>/)[1]);
 const order=planRows(125);
 assert.deepEqual(order[0],[1]);
 assert.deepEqual(order.at(-1),[124,125]);
 const digest=createHash('sha256');
 for(const [folder,w,h] of [['pages',1800,2520],['small',300,420]]){
  for(const n of order.flat()){
   const file=folder+'/'+String(n).padStart(3,'0')+'.webp';
   const bytes=read(file);
   assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ',file);
   assert.equal(bytes.readUInt16LE(26)&0x3fff,w,file);
   assert.equal(bytes.readUInt16LE(28)&0x3fff,h,file);
   digest.update(bytes);
  }
 }
 const tag=digest.digest('hex').slice(0,12);
 assert.deepEqual(paths,order.flat().map(n=>'pages/'+String(n).padStart(3,'0')+'.webp?v='+tag));
});

test('seven studio renders, their previews, sharing image and movie reference one gallery edition',()=>{
 const read=path=>readFileSync(new URL('../'+path.split('?')[0],import.meta.url));
 const html=read('index.html').toString();
 const photos=JSON.parse(html.match(/<script id="photos" type="application\/json">(.*?)<\/script>/)[1]);
 assert.equal(photos.length,7);
 const query=photos[0].slice(photos[0].indexOf('?'));
 assert.match(query,/^\?v=[0-9a-f]{12}$/);
 for(const [i,photo] of photos.entries()){
  assert.equal(photo,'art/still-'+i+'.jpg'+query);
  assert.equal(read(photo).readUInt16BE(0),0xffd8);
  assert.equal(read('art/mini-'+i+'.webp').toString('ascii',8,12),'WEBP');
 }
 assert.ok(html.includes('sdvig-book-3d/'+photos[0]+'"'));
 assert.ok(html.includes('poster="art/opening.webp'+query+'"'));
 assert.ok(html.includes('src="art/sdvig.mp4'+query+'"'));
 assert.equal(read('art/opening.webp').toString('ascii',8,12),'WEBP');
 assert.equal(read('art/sdvig.mp4').toString('ascii',4,8),'ftyp');
});
