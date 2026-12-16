// Reconstruct only geometry in a detached XML document. No original markup,
// CSS, script, network references or foreign content enter the active DOM.
export async function svgStencil(file:File){
 if(file.size>2*1024*1024)throw Error('Для высечки нужен SVG до 2 МБ.');
 const xml=await file.text();
 if(/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error('Сохрани контур SVG без DTD.');
 const doc=new DOMParser().parseFromString(xml,'image/svg+xml'),root=doc.documentElement;
 const error='Нужен SVG с замкнутым контуром и заданным размером.';
 if(root.localName!=='svg'||doc.querySelector('parsererror')||root.querySelectorAll('*').length>3000)throw Error(error);
 const view=root.getAttribute('viewBox')?.trim().split(/[ ,\s]+/).map(Number)??[0,0,parseFloat(root.getAttribute('width')||''),parseFloat(root.getAttribute('height')||'')];
 const [, ,width,height]=view;
 if(view.length!==4||!view.every(Number.isFinite)||!(width>0&&height>0))throw Error(error);
 const safe=document.implementation.createDocument('http://www.w3.org/2000/svg','svg');
 const out=safe.documentElement;
 out.setAttribute('viewBox',view.join(' '));
 const size=1400/Math.max(width,height),w=Math.max(1,Math.round(width*size)),h=Math.max(1,Math.round(height*size));
 out.setAttribute('width',String(w));out.setAttribute('height',String(h));
 const attrs=['d','transform','x','y','width','height','r','rx','ry','cx','cy','points','fill-rule'];
 let paths=0;
 function copy(from:Element,to:Element,level:number){
  if(level>48)throw Error(error);
  for(const a of from.children){
   if(!['g','path','circle','ellipse','rect','polygon','polyline'].includes(a.localName))continue;
   const target=safe.createElementNS(out.namespaceURI,a.localName);
   for(const name of attrs){
    const value=a.getAttribute(name);
    if(value&&!/url|javascript|[<>#;]/i.test(value))target.setAttribute(name,value)
   }
   if(a.localName==='g')copy(a,target,level+1);
   else paths++;
   to.appendChild(target)
  }
 }
 copy(root,out,0);
 if(!paths)throw Error(error);
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(safe)],{type:'image/svg+xml'}));
 try{
  const image=new Image();image.src=url;await image.decode();
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d')!;ctx.drawImage(image,0,0);
  const alpha=ctx.getImageData(0,0,w,h).data;
  if(!alpha.some((v,i)=>i%4===3&&v>0))throw Error(error);
  const blob=await new Promise<Blob>((resolve,reject)=>c.toBlob(f=>f?resolve(f):reject(Error(error)),'image/png'));
  return new File([blob],'contour.png',{type:'image/png'})
 }finally{URL.revokeObjectURL(url)}
}
