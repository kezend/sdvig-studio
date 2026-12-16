// Optional mobile regression check with Playwright and Chrome. No camera,
// downloaded models or network access. Run after npm run build:reader.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'../public/reader');

async function check(browser){
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,
  isMobile:true,permissions:[],reducedMotion:'reduce'});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  const headers={'access-control-allow-origin':'*'};
  if(u.hostname==='cdn.jsdelivr.net')return route.fulfill({headers,contentType:'text/javascript',body:`
   export const FilesetResolver={forVisionTasks:async()=>({wasmBinaryPath:'test'})};
   export const HandLandmarker={createFromOptions:async()=>({detectForVideo:()=>({landmarks:[]}),close(){}})};
  `});
  if(u.hostname==='storage.googleapis.com')return route.fulfill({headers,body:'test'});
  if(u.origin!=='https://reader.test')return route.abort();
  const file=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  return file.startsWith(root+path.sep)?route.fulfill({path:file}):route.abort()
 });
 await page.addInitScript(()=>{
  window.tracks=[];
  navigator.mediaDevices.getUserMedia=async()=>{
   const canvas=document.createElement('canvas');
   canvas.width=480;canvas.height=640;
   const ctx=canvas.getContext('2d'),stream=canvas.captureStream(12);
   window.tracks.push(stream.getVideoTracks()[0]);
   ctx.fillRect(0,0,480,640);
   return stream
  }
 });
 await page.goto('https://reader.test/?demo=sdvig#studio/116');
 await page.locator('#loading').waitFor({state:'hidden'});
 const tap=selector=>page.locator(selector).tap();
 const visible=selector=>page.locator(selector).isVisible();
 await tap('#gesture');
 assert.ok(await visible('#startcam'));
 assert.ok(!await visible('#handGuide'));
 assert.equal(await page.evaluate(()=>tracks.length),0);
 await tap('#startcam');
 await page.locator('#gesture #cam').waitFor();
 for(const [width,height] of [[390,844],[844,390],[568,320],[320,568],[768,1024],[1024,768]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  assert.ok(!await visible('#handpanel'));
  assert.ok(!await visible('#handGuide'));
  const clear=await page.evaluate(()=>{
   const rect=id=>document.getElementById(id).getBoundingClientRect();
   const cam=rect('cam'),brand=rect('brand');
   return cam.width===cam.height&&cam.width>=44&&cam.width<=60&&cam.top>=0&&cam.bottom<80
    &&brand.right<=cam.left&&cam.right<=innerWidth&&getComputedStyle(document.getElementById('cam')).borderRadius==='50%'
    &&['gesture','info','next','prev'].every(id=>{
     const el=document.getElementById(id),box=rect(id);
     return el.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2))
    })
  });
  assert.ok(clear,'Camera or controls obscured at '+width+' × '+height)
 }
 await tap('#info');
 assert.ok(await visible('#handGuide'));
 await tap('#helpBook');
 assert.ok(!await visible('#handGuide'));
 await tap('#help .close');
 assert.deepEqual(await page.evaluate(()=>tracks.map(t=>t.readyState)),['live']);
 await tap('#gesture');
 assert.deepEqual(await page.evaluate(()=>tracks.map(t=>t.readyState)),['ended']);
 assert.ok(!await visible('#cam'));
 assert.deepEqual(errors,[]);
 console.log('Mobile camera, help, rotation and stop passed.')
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{await check(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
