import QRCode from '../vendor/reader-qr.mjs';

import {playerLinks} from './embed.mjs';
export type Player={page?:number;stage?:'studio'|'reading'|'flight'|'show'|'binding';aspect?:'book'|'square'|'wide'|'tall'|'story';hideMenu?:boolean;skin?:string;accent?:string;flight?:string};

// A guest URL uses its own token. Neither the regular publication token nor
// password credentials are needed in the QR, clipboard, or iframe.
export function publicationLinks(origin:string,token:string,player:Player={}) {
  return playerLinks(origin+'/reader/index.html?'+new URLSearchParams({id:token}),player)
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
