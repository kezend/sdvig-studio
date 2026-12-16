import {bookBase,readerTarget,libraryOrigin} from '../lib/github.mjs';

// Only public editions are supported here. Preview and private library links
// cannot be forwarded. Never accept an arbitrary destination from the fragment.
const frame=document.querySelector('iframe'), notice=document.querySelector('main');
const title=document.querySelector('h1'), direct=document.querySelector('#direct');
let timer;
window.addEventListener('message',event=>{
 if(event.source!==frame.contentWindow||event.origin!==libraryOrigin||event.data!=='sdvig:reader-open')return;
 if(!readerTarget(location.hash))return;
 clearTimeout(timer);
 notice.hidden=true;frame.hidden=false;frame.focus()
});
function open(){
 clearTimeout(timer);
 const url=readerTarget(location.hash);
 frame.hidden=true;notice.hidden=false;
 if(!url){
  frame.removeAttribute('src');
  title.textContent='Ссылка на книгу неполная';
  direct.hidden=true;
  return
 }
 // Older links to the main edition now stay on GitHub, including the spread.
 if(url.startsWith(bookBase)){location.replace(url);return}
 title.textContent='Открываем книгу…';
 direct.href=url;direct.hidden=false;
 frame.onload=()=>{
  if(frame.getAttribute('src')!==url)return;
  // Even a blocked frame dispatches load. Keep a direct link available
  // until the real reader has responded, instead of showing an empty frame.
  frame.contentWindow.postMessage('sdvig:check-reader',libraryOrigin)
 };
 frame.src=url;
 timer=setTimeout(()=>{title.textContent='Книга загружается дольше обычного'},12000)
}
window.addEventListener('hashchange',open);
open();
