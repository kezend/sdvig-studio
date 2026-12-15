import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,statSync} from 'node:fs';
import {iso,printSize,trimLabel} from '../lib/format.mjs';
import {demoInfo} from './demo.mjs';
import {publication,opening} from './publication.mjs';
import {parseHash,planRows} from './routes.mjs';
import {proofSet,proofWidth} from './proofs.js';

// These WebPs are lossy VP8 streams without a metadata or alpha chunk.
function size(src){
 const path=new URL('../public'+src,import.meta.url);
 const data=readFileSync(path);
 assert.equal(data.toString('ascii',8,16),'WEBPVP8 ');
 return {width:data.readUInt16LE(26)&16383,height:data.readUInt16LE(28)&16383,bytes:statSync(path).size}
}
function browser(t){
 const loads=[],draws=[],before={Image:globalThis.Image,document:globalThis.document};
 globalThis.Image=class{
  async decode(){
   const {width,height}=size(this.src);
   this.naturalWidth=width;this.naturalHeight=height;
   loads.push(this.src)
  }
 };
 globalThis.document={createElement:tag=>({
  tag,children:[],style:{},setAttribute(){},append(a){this.children.push(a)},
  getContext:()=>({drawImage(image,x,y,w,h){
   assert.ok(x>=0&&y>=0&&x+w<=image.naturalWidth&&y+h<=image.naturalHeight);
   draws.push({x,y,w,h})
  }})
 })};
 t.after(()=>Object.assign(globalThis,before));
 return {loads,draws}
}
test('public demo is static, parameter-scoped and preserves the 63 spreads and A4 trim',async t=>{
 const {loads,draws}=browser(t);
 t.mock.method(globalThis,'fetch',async()=>{throw Error('not a static URL')});
 const demo=await publication(new URLSearchParams('demo=sdvig'));
 assert.equal(demo.id,null);assert.equal(demo.preview,false);
 assert.equal(demo.total,125);assert.equal(demo.source.count,125);
 assert.equal(trimLabel(demo.trim),'А4 · 210 × 297 мм');
 assert.equal(opening(demo.settings).page,98);
 assert.deepEqual(loads,[]);
 assert.equal(demo.settings.bindingType,'open');
 assert.equal(demo.settings.paper,'silk');
 const rows=planRows(demo.total,false,demo.split);
 assert.equal(rows.length,63);
 assert.deepEqual(rows[0],[1]);
 assert.deepEqual(rows.at(-1),[124,125]);
 for(let i=0;i<demo.total;i++){
  const {canvas}=await demo.source.render(i,2800);
  assert.equal(canvas.width,1400);assert.equal(canvas.height,1980)
 }
 await assert.rejects(demo.source.render(125,300),/Нет такого/);
 await assert.rejects(publication(new URLSearchParams('demo=sdvig&preview=draft')),/not a static/);
 await assert.rejects(publication(new URLSearchParams('demo=sdvig&id=public')),/not a static/);
 await assert.rejects(publication(new URLSearchParams('demo=unknown')),/неполная/);
 draws.length=loads.length=0;
 const set=await proofSet({total:125,source:demo.source,split:false,settings:demo.settings,
  fit:(c,pair,right,width)=>{assert.equal(pair,false);return printSize(width,iso)},
  current:()=>true,progress(){}});
 assert.deepEqual(set.rows,rows);
 assert.equal(set.images.length,125);
 assert.equal(draws.length,125);
 assert.equal(loads.length,8);
 assert.equal(new Set(loads).size,8);
 assert.equal(loads.every(u=>u.startsWith('/reader/demo/'+demoInfo.version+'/sheet-')),true);
 assert.equal(loads.reduce((n,src)=>n+size(src).bytes,0)<2500000,true);
 const wrap=document.createElement('div');
 demo.contents(wrap,[2,3],false);
 const links=wrap.children[0].children;
 assert.equal(links.length,22);
 assert.equal(links.every(link=>parseHash(link.href,125).mode==='read'),true);
 assert.ok(links.some(link=>link.href==='#reading/98-99'))
});
test('field textures respect a pixel budget for 1 to 600 pages including narrow editions',()=>{
 for(const [compact,pixels] of [[false,11600000],[true,4200000]]){
  for(const n of [1,8,66,125,450,600])for(const ratio of [.05,.31,.4,iso,1,1.8,3,50]){
   const width=proofWidth(n,ratio,compact),{w,h}=printSize(width,ratio);
   assert.ok(w*h*n<=pixels && w>0 && h>0)
  }
 }
});
test('a failed or cancelled proof set releases all decoded pages',async()=>{
 for(const error of [false,true]){
  const canvases=[];
  let active=true;
  const make=()=>{const c={width:300,height:424};canvases.push(c);return c};
  const task=proofSet({
   total:36,split:false,settings:{vellum:[]},current:()=>active,progress:n=>{if(n===4&&!error)active=false},
   source:{async render(ix){if(error&&ix===10)throw Error('failed');return {canvas:make()}}},
   fit:make
  });
  if(error)await assert.rejects(task,/failed/);
  else assert.equal(await task,undefined);
  assert.ok(canvases.length>0&&canvases.every(c=>c.width===1&&c.height===1));
 }
});
