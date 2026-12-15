import QRCode from '../vendor/reader-qr.mjs';

export type Player={page?:number;stage?:'studio'|'reading'|'flight'|'show';aspect?:'book'|'square'|'wide'|'tall';hideMenu?:boolean};
const formats={book:'420/297',square:'1/1',wide:'16/9',tall:'3/4'};

// A guest URL uses its own token. Neither the regular publication token nor
// password credentials are needed in the QR, clipboard, or iframe.
export function publicationLinks(origin:string,token:string,player:Player={}) {
  const page=player.page||1;
  const route=player.stage==='show'?'#flight/'+page+'?view=show':
    player.stage==='reading'?'#reading/spread/'+page:
    player.stage?'#'+player.stage+'/'+page:player.page?'#studio/'+page:'';
  const base=origin+'/reader/index.html?'+new URLSearchParams({id:token});
  const url=base+route;
  const src=base+'&amp;embed=1'+(player.hideMenu?'&amp;menu=0':'')+route;
  const ratio=formats[player.aspect||'book'];
  const embed=[
    '<iframe',
    '  src="'+src+'"',
    '  title="Книга в «Сдвиге»"',
    '  style="display:block;width:100%;height:auto;aspect-ratio:'+ratio+';border:0"',
    '  loading="lazy" referrerpolicy="no-referrer" allowfullscreen>',
    '</iframe>',
  ].join('\n');
  return {url,embed};
}

// Encode the URL locally. The quiet zone survives copying to a print layout.
export function qrImage(url:string){
 const qr=new QRCode(-1,0); // auto size, medium error correction
 qr.addData(url);qr.make();
 const count=qr.getModuleCount(),extent=count+8;
 let path='';
 for(let y=0;y<count;y++)for(let x=0;x<count;x++){
  if(qr.isDark(y,x))path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'
 }
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+(extent*16)+'" height="'+(extent*16)+'" viewBox="0 0 '+extent+' '+extent+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>');
}
