// Optional WebGL regression check. Run with Playwright and Chrome installed:
//   npm run build:reader && node scripts/check-turn-shadow.cjs
// All requests are fulfilled locally. Plain paper isolates light from print.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'../public/reader');
const white='<svg xmlns="http://www.w3.org/2000/svg" width="500" height="700"><rect width="100%" height="100%" fill="#eee"/></svg>';

async function check(browser){
 const page=await browser.newPage({viewport:{width:960,height:630},reducedMotion:'no-preference'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,240))});
 await page.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!=='https://reader.test')return route.abort();
  if(u.pathname.startsWith('/demo/'))return route.fulfill({contentType:'image/svg+xml',body:white});
  const file=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  return file.startsWith(root+path.sep)?route.fulfill({path:file}):route.abort()
 });
 await page.goto('https://reader.test/?demo=sdvig#studio/116');
 await page.locator('#loading').waitFor({state:'hidden'});
 await page.waitForFunction(()=>document.title.includes('116')&&document.querySelector('#stage canvas')?.width);
 await page.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>e.name.endsWith('/119.webp')));
 // Sample a narrow strip on the receiving page, following the slope of
 // the sewing in the default linen view. Average over the paper grain.
 async function sample(){
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const png=await page.screenshot({clip:{x:460,y:288,width:48,height:40}});
  return page.evaluate(async src=>{
   const img=new Image();img.src=src;await img.decode();
   const ctx=document.createElement('canvas').getContext('2d');
   ctx.drawImage(img,0,0);
   const data=ctx.getImageData(0,0,48,40).data;
   let light=0;
   for(let y=0;y<40;y++)for(let x=3;x<8;x++){
    const seam=Math.round(18+.36*(y-20));
    light+=data[4*(48*y+seam+x)+1]
   }
   return light/200
  },'data:image/png;base64,'+png.toString('base64'))
 }
 const rest=await sample(),levels=[];
 await page.mouse.move(704,315);await page.mouse.down();
 const pull=async d=>{
  await page.mouse.move(704-d,315+.17*d);
  return sample()
 };
 await pull(120);
 for(let i=410;i<=502;i+=4)levels.push(await pull(i));
 console.log('Light at the fold',levels.map(Math.round).join(' '));
 assert.deepEqual(errors,[]);
 assert.ok(rest-levels[0]>35,'The lifted page must cast a shadow');
 for(let i=1;i<levels.length;i++)assert.ok(levels[i]>=levels[i-1]-3,'Shadow reappeared near the sewing at '+(410+i*4));
 assert.ok(Math.abs(levels.at(-1)-rest)<6,'The shadow must recede as the page lands');
 for(let i=levels.length-2;i>=0;i-=3)assert.ok(Math.abs(await pull(410+i*4)-levels[i])<3,'Direction-dependent shadow');
 assert.ok(Math.abs(await pull(0)-rest)<2,'Returning a held page should restore the print');
 await page.mouse.up();
 assert.deepEqual(errors,[]);
 console.log('Passed lift, grazing light, reversed drag and return to rest.')
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{await check(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
