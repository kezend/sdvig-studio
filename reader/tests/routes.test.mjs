import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hashFor,parseHash,planRows,spreadAt,chapters} from '../src/routes.mjs';
import {existsSync} from 'node:fs';
test('125 original pages and small images in 63 consecutive layouts',()=>{
 const rows=planRows(125);
 assert.equal(rows.length,63);
 assert.deepEqual(rows[0],[1]);assert.deepEqual(rows[57],[114,115]);
 assert.deepEqual(rows.at(-1),[124,125]);
 assert.deepEqual(rows.flat(),Array.from({length:125},(_,i)=>i+1));
 for(const p of rows.flat()){
  for(const dir of ['pages','small'])assert.ok(existsSync(new URL('../'+dir+'/'+String(p).padStart(3,'0')+'.webp',import.meta.url)));
 }
});
test('every page and every spread is addressable on mobile and desktop',()=>{
 for(const narrow of [true,false])for(let page=1;page<=125;page++){
  const single=parseHash(hashFor({mode:'read',page,one:true}),125,narrow);
  assert.equal(single.page,page);assert.equal(single.one,true);
  const spread=parseHash(hashFor({mode:'read',page,one:false}),125,narrow);
  assert.deepEqual(spreadAt(spread.page,125),spreadAt(page,125));
  if(page>1)assert.equal(spread.one,false);
  assert.equal(parseHash(hashFor({mode:'plan',page})).page,page);
 }
});
test('hash aliases, limits, camera and lighting',()=>{
 for(const h of ['#reading/115','#page/115','#reading/page/115','#reading?page=115'])assert.equal(parseHash(h).page,115);
 assert.equal(parseHash('#reading').page,1);
 assert.equal(parseHash('#reading/114-115').one,false);
 assert.equal(parseHash('#reading/0').page,1);
 assert.equal(parseHash('#reading/126').page,125);
 assert.equal(parseHash('#bad').mode,'studio');
 assert.equal(parseHash('#flatplan').mode,'plan');
 assert.equal(parseHash('#flatplan/55?view=pages').individual,true);
 assert.equal(parseHash('#binding/macro').focus,'macro');
 assert.equal(parseHash('#frames/7').look,6);
 assert.equal(parseHash('#flight/30?light=3').look,2);
});
test('flatplans with a separate title and with PDF spreads',()=>{
 assert.deepEqual(planRows(4,false,'mixed'),[[1],[2,3],[4]]);
 assert.deepEqual(planRows(4,false,true),[[1,2],[3,4]]);
 assert.deepEqual(planRows(4,true,true),[[1],[2],[3],[4]]);
});

test('contents navigation matches the printed book',()=>{
 assert.deepEqual(chapters.slice(2).map(([p])=>p),[3,5,7,9,11,13,21,30,41,49,59,60,61,67,77,89,99,110,111,114,117,121]);
 assert.equal(parseHash('#contents').page,2);
 assert.equal(parseHash('#contents').one,true);
});
