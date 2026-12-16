import {build} from 'esbuild';
import {gzipSync,gunzipSync} from 'node:zlib';
import fs from 'node:fs';
import {initialSettings} from '../lib/studio.ts';
import {shot} from '../lib/design.mjs';
import {demoInfo} from '../lib/main-edition.mjs';
const folder='public/reader/',txt=p=>fs.readFileSync(p,'utf8');
const read=p=>txt(folder+p),uri=(p,mime)=>'data:'+mime+';base64,'+fs.readFileSync(folder+p).toString('base64');
const inline=s=>s.replace(/(?:\/reader\/)?viewer\/Onest-(Medium|Regular).ttf/g,(_,font)=>uri('viewer/Onest-'+font+'.ttf','font/ttf'));
const safe=s=>s.replace(/<\/script/gi,'<\\/script');
const json=s=>JSON.stringify(s).replaceAll('<','\\u003c');
const bundle=async(entry)=>build({entryPoints:[entry],write:false,bundle:true,format:'iife',jsx:'automatic',minify:true,target:'es2020',outfile:'work/index.js',nodePaths:process.env.NODE_PATH?.split(':')??['../reader/node_modules'],define:{'process.env.NODE_ENV':'"production"'},external:['/reader/*'],plugins:[{name:'standalone-file',setup(api){
 api.onLoad({filter:/\.(tsx|jsx|js|mjs)$/},args=>{
  if(args.path.includes('node_modules'))return;
  let s=txt(args.path);
  if(args.path.endsWith('space.js')){
   s="import {demoContents, demoInfo} from './demo.mjs';\n"+s;
   s=s.replace("await injectScript('viewer/zip.js');","if(!window.fflate)await injectScript('viewer/zip.js');").replace("const r=await fetch('viewer/book.bin');","const r=await fetch(window.port.geometry);")
     .replace('edition=await publication(new URLSearchParams(location.search));',`const data=window.port,b=data.book;
      split=compactLayout(b.split);
      edition={...b,contents:b.versionId==='sdvig-demo-'+demoInfo.version?demoContents:undefined,
       preview:window.portEditor===true,id:null,versionId:b.versionId,settings:leafSettings(b.settings,split,b.pages),
       artwork:id=>data.media[id],trim:b.trim,total:b.pages,split,sheets:b.split,source:{
        count:b.split.length,async render(ix,width){
         const im=new Image();im.src=data.images[ix];await im.decode();
         const k=Math.min(1,width/Math.max(im.naturalHeight,im.naturalWidth)),c=document.createElement('canvas');
         c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
         c.getContext('2d').drawImage(im,0,0,c.width,c.height);return {canvas:c}
        }
       }};`)
      .replace('if(hash===location.hash)return;','if(window.portEditor||hash===location.hash)return;')
     .replace('import {sourceLayer,','import {compactLayout,sourceLayer,')
  }
  if(/(Art|Design)\.tsx$/.test(args.path)){
   s=s.replace("const response=await fetch('/api?op=art", "if(book.id==='local-sdvig'){latest.current(await window.sdvigOffline.art(f));return}const response=await fetch('/api?op=art")
    .replace("src={'/api?op=art&preview='+book.id+'&file='+file}","src={window.sdvigOffline.data.media[file]}")
    .replace(/const musicURL=song\?.*?;/,"const musicURL=song?window.sdvigOffline.data.media[song]:'';")
  }
  // A file: URL and its srcdoc can have different location.origin values.
  // Compare the inherited document origin, retaining both window checks.
  s=s.replaceAll('!==location.origin','!==window.origin')
     .replaceAll(',location.origin)',",window.origin==='null'||location.protocol==='file:'?'*':window.origin)");
  return {contents:s,loader:args.path.endsWith('.tsx')?'tsx':args.path.endsWith('.jsx')?'jsx':'js'}
 })
}}]});
const player=await bundle('reader-src/space.js',true);
const ui=await bundle('scripts/portable.jsx');
const embed=s=>'<script>'+safe(s)+'</script>';
const playerHTML=inline(read('index.html').replace(/<script data-public-reader>[\s\S]*?<\/script>/,'').replace(/<link rel="icon".*>/,'').replace(/<link rel="stylesheet".*>/,()=>'<style>'+read('viewer/navigation.css')+' .share,#gesture,#linkHint{display:none!important}</style>').replace(/<script defer src="viewer\/hands.*?\n<script defer src="viewer\/space.*?\n/,()=>embed('/*MODEL*/')+embed(read('viewer/zip.js'))+embed(read('viewer/hands.js'))+embed(read('viewer/encoder.js'))+embed(player.outputFiles[0].text)));
const starter={...initialSettings,bindingType:'open',view:'studio',start:demoInfo.flight,design:{...initialSettings.design,scenes:['cover','open','turn','wave','layers','close'].map((kind,i)=>shot({kind,page:demoInfo.flight+(i>1?2:0),seconds:i===2?3:4,light:i===0?1:5,join:i===2?'glide':'cut',move:i===2?'still':'in'}))}};
const mesh=JSON.parse(gunzipSync(fs.readFileSync(folder+'viewer/book.bin')));
for(const k in mesh.maps)mesh.maps[k]=mesh.maps[k].map(p=>uri(p,'image/webp'));
for(const k in mesh.surface3)mesh.surface3[k]=uri(mesh.surface3[k],'image/jpeg');
const {version,total,title,author,trim}=demoInfo;
const data={
 book:{id:'local-sdvig',versionId:'sdvig-demo-'+version,title,author,pages:total,split:Array(total).fill(false),
  settings:starter,trim,versionCount:1,updatedAt:0},
 images:Array.from({length:total},(_,i)=>uri('demo/'+version+'/'+String(i+1).padStart(3,'0')+'.webp','image/webp')),
 media:{},geometry:'data:application/octet-stream;base64,'+gzipSync(JSON.stringify(mesh)).toString('base64')
};
const css=inline(ui.outputFiles.find(f=>f.path.endsWith('.css')).text);
const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Сдвиг · Студия</title><style>'+css+'.open-pdf,.file-progress button{background:white;border-radius:14px;cursor:pointer;padding:10px 14px;font-size:14px;white-space:nowrap}.file-progress{z-index:20;background:#242423;color:white;position:fixed;left:50%;top:45%;transform:translate(-50%,-50%);padding:24px;border-radius:16px;box-shadow:0 10px 80px #0003}.file-progress button{color:#222;margin:8px}.open-pdf:hover{background:#eee}</style></head><body><main id="root"></main><script type="application/json" id="player">'+json(playerHTML)+'</script><script type="application/json" id="edition">'+json(data)+'</script>'+embed(read('viewer/pdf_engine.js'))+embed(ui.outputFiles.find(f=>f.path.endsWith('.js')).text)+'<script type="application/json" id="credits">'+json(read('licenses.txt')+'\\n'+read('viewer/Mediabunny-LICENSE.txt'))+'</script></body></html>';

const target='../offline.html',pending=target+'.'+process.pid+'.tmp';
try{
 fs.writeFileSync(pending,html);
 fs.renameSync(pending,target)
}finally{fs.rmSync(pending,{force:true})}
console.log('Готово',html.length);
