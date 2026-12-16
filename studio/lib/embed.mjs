import {layouts} from './motion.mjs';
export const flights={wave:'Волна',archive:'Архив',tunnel:'Тоннель',fan:'Веер',ring:'Орбита',table:'3D-стол',...layouts};
export const ratios={book:'420/297',square:'1/1',wide:'16/9',tall:'3/4',story:'9/16'};
export const aspectNames={book:'Разворот А4',wide:'Широкий · 16∶9',square:'Квадрат · 1∶1',tall:'Портрет · 3∶4',story:'Вертикальный · 9∶16'};
export const skins={glass:'Стекло',ink:'Графит',light:'Светлая'};
const color=v=>typeof v==='string'&&/^#[a-f\d]{6}$/i.test(v)?v.slice(1):'';
const valid=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
export function playerOptions(params){
 if(params.get('embed')!=='1')return null;
 const skin=params.get('skin'),accent=color('#'+params.get('accent'));
 return {skin:valid(skins,skin)?skin:'glass',hideMenu:params.get('menu')==='0',accent:accent?'#'+accent:''}
}
export function localFile(title){
 // Use the very same suggested filename in the download and in the iframe.
 return ((title||'').trim().replace(/[\x00-\x1f<>:"/\\|?*]/g,'_')||'Сдвиг')+'.html'
}
export function playerRoute(p){
 const page=Number.isInteger(p.page)&&p.page>0?Math.min(600,p.page):0;
 const n=page||1;
 if(p.stage==='show')return '#flight/'+n+'?view=show';
 if(p.stage==='reading')return '#reading/spread/'+n;
 if(p.stage==='flight')return '#flight/'+n+(valid(flights,p.flight)?'?view='+p.flight:'');
 if(p.stage==='binding')return '#binding/case?page='+n;
 return p.stage==='studio'||page?'#studio/'+n:''
}
// base comes from either the publication service or the downloaded HTML
// filename. Keep the public link independent of the embedded chrome.
export function playerLinks(base,p){
 const route=playerRoute(p),params=new URLSearchParams({embed:'1'});
 if(p.hideMenu)params.set('menu','0');
 if(valid(skins,p.skin)&&p.skin!=='glass')params.set('skin',p.skin);
 if(color(p.accent))params.set('accent',color(p.accent));
 const src=base+(base.includes('?')?'&':'?')+params+route;
 const escaped=src.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const ratio=valid(ratios,p.aspect)?ratios[p.aspect]:ratios.book;
 const embed=[
  '<iframe',
  '  src="'+escaped+'"',
  '  title="Книга в «Сдвиге»"',
  '  style="display:block;width:100%;height:auto;aspect-ratio:'+ratio+';border:0"',
  '  loading="lazy" referrerpolicy="no-referrer" allowfullscreen>',
  '</iframe>',
 ].join('\n');
 return {url:base+route,embed}
}
export function localLinks(title,p){
 return playerLinks('./'+encodeURIComponent(localFile(title)),p)
}
