import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
import {demoInfo} from '../lib/main-edition.mjs';

const html=readFileSync('../offline.html','utf8');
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
for(const token of ['SdvigCodec','WebMOutputFormat','Mp4OutputFormat','sdvig-thumbnails','sdvig-analyse','sdvig-analysis','sdvig-adjust','sdvig-guides','sdvig-moment','sdvig-reference','immersive-ar','GIF89a','model/gltf-binary','model/vnd.usdz+zip']){
 assert.ok(player.includes(token),'missing from the offline player: '+token)
}
assert.ok(!player.includes('window.portEditor=true'),'exported players must not run as the editor preview');
assert.ok(html.includes('window.portEditor=true'),'preview initialisation missing');
assert.ok(!player.includes("fetch(\"viewer/book.bin\")"));
assert.ok(html.includes('Открыть PDF')||html.includes('\\u041E\\u0442\\u043A\\u0440'));
const decode=uri=>Buffer.from(uri.split(',')[1],'base64');
const model=JSON.parse(gunzipSync(decode(data.geometry)));
assert.equal(data.book.versionId,'sdvig-demo-'+demoInfo.version);
assert.equal(data.book.pages,demoInfo.total);
assert.equal(data.book.title,demoInfo.title);
assert.equal(data.book.author,demoInfo.author);
assert.deepEqual(data.book.trim,demoInfo.trim);
assert.deepEqual(data.book.split,Array(demoInfo.total).fill(false));
assert.equal(data.images.length,data.book.pages);
for(const [i,u] of data.images.entries()){
 const image=decode(u);
 const file='public/reader/demo/'+demoInfo.version+'/'+String(i+1).padStart(3,'0')+'.webp';
 assert.equal(image.toString('ascii',8,12),'WEBP');
 assert.ok(image.equals(readFileSync(file)),'Different offline page '+(i+1))
}
for(const u of [...Object.values(model.maps).flat(),...Object.values(model.surface3)])assert.ok(decode(u).length>1024);
// Render the actual editor markup, including both existing and new scenes.
const ui=await build({
 stdin:{contents:`export {default} from './components/Editor';
  export {Materials} from './components/Design';
  export {Workshop} from './components/Workshop';`,resolveDir:process.cwd()},bundle:true,packages:'external',jsx:'automatic',platform:'node',format:'cjs',write:false,outfile:'work/ssr.js',external:['/reader/*']});
const m={exports:{}};
new Function('module','require',ui.outputFiles.find(f=>f.path.endsWith('.js')).text)(m,createRequire(import.meta.url));
globalThis.window={sdvigOffline:{html:'<main/>'}};
for(const [bindingType,show] of [['open',true],['singer',true],['glue',false],['wire',false]]){
 for(const threadVisible of [true,false]){
  const book=structuredClone(data.book);
  book.settings.bindingType=bindingType;book.settings.design.threadVisible=threadVisible;
  const props={book,settings:book.settings,visible:[demoInfo.flight,demoInfo.flight+1]};
  const page=[m.exports.default,m.exports.Materials,m.exports.Workshop]
   .map(view=>renderToStaticMarkup(createElement(view,props))).join('');
  assert.ok(page.includes('Режимы разлёта'));
  for(const name of ['Книга','Материалы','Студия','Анимация','Публикация','Скачать HTML','Экспорт видео',
   'Физика разлёта','Окружение','Фон сцены','Траектория','Бесконечная лестница','Лента Мёбиуса','Края и форзацы',
   'Камеры и движение','Оформление в движении','Сохранить момент как сцену','Режим работы','3D и AR','Плеер для сайта','Живая бумага','Автоматический режиссёр','Кадр и проверка','PNG-секвенция'])assert.ok(page.includes(name),name);
  assert.equal(page.includes('С нитью'),show);
  assert.equal(page.includes('Без нити'),show);
  assert.equal(page.includes('Цвет нити'),show&&threadVisible)
 }
}
console.log('Portable payload, inline JS, '+data.images.length+' pages, geometry, maps and eight server-rendered editor views verified');
