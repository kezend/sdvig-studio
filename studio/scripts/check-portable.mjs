import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';

const html=readFileSync('../index.html','utf8');
const read=id=>JSON.parse(html.split('id="'+id+'">')[1].split('</script>')[0]);
const player=read('player'),data=read('edition');
const parse=s=>{
 const scripts=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 for(const script of scripts)new Script(script[1]);
 return scripts.length
};
assert.equal(parse(html),2);
assert.equal(parse(player),5);
assert.ok(!player.includes('<script defer src='));
assert.ok(!player.includes('<link rel="stylesheet"'));
assert.ok(player.includes('/*MODEL*/')&&player.includes('window.port')&&player.includes('sdvig-ready'));
assert.ok(player.includes('SdvigCodec')&&player.includes('sdvig-thumbnails'));
assert.ok(!player.includes("fetch(\"viewer/book.bin\")"));
assert.ok(html.includes('Открыть PDF')||html.includes('\\u041E\\u0442\\u043A\\u0440'));
const decode=uri=>Buffer.from(uri.split(',')[1],'base64');
const model=JSON.parse(gunzipSync(decode(data.geometry)));
assert.equal(data.images.length,data.book.pages);
for(const u of data.images)assert.equal(decode(u).toString('ascii',8,12),'WEBP');
for(const u of [...Object.values(model.maps).flat(),...Object.values(model.surface3)])assert.ok(decode(u).length>1024);
// Render the actual editor markup, including both existing and new scenes.
const ui=await build({entryPoints:['components/Editor.tsx'],bundle:true,packages:'external',jsx:'automatic',platform:'node',format:'cjs',write:false,outfile:'work/ssr.js',external:['/reader/*']});
const m={exports:{}};
new Function('module','require',ui.outputFiles.find(f=>f.path.endsWith('.js')).text)(m,createRequire(import.meta.url));
globalThis.window={sdvigOffline:{html:'<main/>'}};
for(const [bindingType,show] of [['open',true],['singer',true],['glue',false],['wire',false]]){
 for(const threadVisible of [true,false]){
  const book=structuredClone(data.book);
  book.settings.bindingType=bindingType;book.settings.design.threadVisible=threadVisible;
  const page=renderToStaticMarkup(createElement(m.exports.default,{book}));
  for(const name of ['Книга','Материалы','Студия','Анимация','Публикация','Скачать HTML','Экспорт видео'])assert.ok(page.includes(name),name);
  assert.equal(page.includes('С нитью'),show);
  assert.equal(page.includes('Без нити'),show);
  assert.equal(page.includes('Цвет нити'),show&&threadVisible)
 }
}
console.log('Portable payload, inline JS, '+data.images.length+' pages, geometry, maps and eight server-rendered editor views verified');
