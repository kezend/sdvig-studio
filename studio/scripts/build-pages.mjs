// Build the GitHub Pages front page from the same React components as /about.
// Pre-rendered links work immediately, even on a slow connection or without JS.
import {build,transform} from 'esbuild';
import {mkdirSync,writeFileSync,statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {renderToString} from 'react-dom/server';
import {createElement} from 'react';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';

const options={
  bundle:true,write:false,jsx:'automatic',target:'es2020',external:['/reader/*'],
  define:{'process.env.NODE_ENV':'"production"',__SDVIG_PAGES__:'true'},
  loader:{'.module.css':'local-css'}
};
const ui=await build({...options,entryPoints:['pages-src/client.tsx'],platform:'browser',outfile:'portal.js'});
const server=await build({...options,entryPoints:['pages-src/portal.tsx'],platform:'node',format:'cjs',
  external:[...options.external,'react','react/*','lucide-react'],outfile:'ssr.js'});
const content=(result,suffix)=>result.outputFiles.find(f=>f.path.endsWith(suffix)).text;
assert.equal(content(ui,'.css'),content(server,'.css'),'Browser and prerendered class names must match');
const ssr={exports:{}};
const factory=new Script('(function(require,module,exports){'+content(server,'.js')+'\n})').runInThisContext();
factory(createRequire(import.meta.url),ssr,ssr.exports);
const markup=renderToString(createElement(ssr.exports.default));
assert.match(markup,/github\?upload=1/);
assert.doesNotMatch(markup,/(?:href|src)="\/(?!\/)/,'Broken root link on a subpath');
const css=content(ui,'.css').replaceAll('/reader/viewer/','../studio/public/reader/viewer/');
const files={
 'portal.css':(await transform(css,{loader:'css',minify:true})).code,
 'portal.js':(await transform(content(ui,'.js'),{loader:'js',minify:true,legalComments:'inline'})).code,
 'read.js':(await build({...options,entryPoints:['pages-src/read.js'],minify:true})).outputFiles[0].text
};
mkdirSync('../assets',{recursive:true});
for(const [file,text] of Object.entries(files))writeFileSync('../assets/'+file,text);
const version=file=>createHash('sha256').update(files[file]).digest('hex').slice(0,12);
for(const name of ['offline.html','read/index.html','studio/public/reader/index.html','studio/public/demo/open-book.webp'])
 assert.ok(statSync('../'+name).size>0,name);
writeFileSync('../index.html',`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="referrer" content="no-referrer">
  <meta name="description" content="Загрузите свой PDF, настройте интерактивную 3D-книгу и поделитесь ссылкой на неё.">
  <title>Сдвиг — студия 3D-книг</title>
  <link rel="icon" href="./studio/public/favicon.svg">
  <link rel="stylesheet" href="./assets/portal.css?v=${version('portal.css')}">
  <script defer src="./assets/portal.js?v=${version('portal.js')}"></script>
</head>
<body><div id="root">${markup}</div></body>
</html>
`);
console.log('GitHub Pages · HTML',Buffer.byteLength(markup),'bytes · CSS/JS',Object.values(files).map(s=>Buffer.byteLength(s)));
