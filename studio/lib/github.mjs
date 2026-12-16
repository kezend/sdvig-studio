// The two origins have different responsibilities. Only the library holds
// sessions, PDF storage and access rules. The Pages site sends a File on
// request, and never receives a credential, book list or private book id.
export const pagesBase='https://kezend.github.io/sdvig-studio/';
export const bookBase='https://kezend.github.io/sdvig-book-3d/';
export const libraryBase='https://sdvig-studio.kezend.chatgpt.site/';
export const githubOrigin=new URL(pagesBase).origin;
export const libraryOrigin=new URL(libraryBase).origin;
export const ticketKey='sdvig:pages:pickup';
export const preferenceKey='sdvig:pages:links';
export const lifetime=20*60*1000;
export const isID=value=>typeof value==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(value);
export function pickup(value,now=Date.now()){
 try{
  const data=JSON.parse(value);
  if(isID(data?.ticket)&&Number.isSafeInteger(data.created)&&
    data.created<=now&&data.created>now-lifetime)return data.ticket
 }catch{}
 return null
}
export function githubLinks(){
 try{return sessionStorage.getItem(preferenceKey)==='1'}catch{return false}
}
// Keep the public access token in the fragment so that requests for
// GitHub's static HTML, images and scripts do not include it.
export function githubLink(id,page=0){
 if(!isID(id))throw new TypeError('Неверная ссылка на книгу.');
 return pagesBase+'read/#'+id+(Number.isInteger(page)&&page>0&&page<=600?'/'+page:'')
}
export function readerTarget(fragment){
 const [id,page,...extra]=fragment.slice(1).split('/');
 if(!fragment.startsWith('#')||extra.length||(!isID(id)&&id!=='sdvig'))return null;
 if(page!==undefined&&(!/^[1-9]\d{0,2}$/.test(page)||Number(page)>600))return null;
 const base=id==='sdvig'?bookBase:libraryBase+'reader/index.html?id='+id;
 return base+(page?'#studio/'+page:'')
}
export function matches(event,source,origin,ticket,type){
 return !!source&&event.source===source&&event.origin===origin&&isID(ticket)&&
   event.data?.ticket===ticket&&event.data.type===type
}
