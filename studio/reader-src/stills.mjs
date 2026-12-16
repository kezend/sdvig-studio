// A contact set is always photographed in the same order. Keep the
// user's spread and its inserts. Only the viewpoint and binding change.
export const photoSizes=['1920x1080','2048x2048','2160x3840','3840x2160','4096x4096'];
export const angles=[
 ['cover',true,0,.01,.98,0,1],
 ['three-quarter',true,-.59,.66,.85],
 ['back',true,Math.PI,Math.PI-.17,.97,0,1],
 ['spine',true,-1.23,1.08,1.06],
 ['edge',true,1.32,1.24,1.03],
 ['binding',true,-1.04,1.26,1.16,1],
 ['head',true,-2.68,1.13,1.55,1,0,1],
 ['spread',false,0,0,1.05],
 ['left',false,-.52,.68,1.01],
 ['right',false,.57,.86,1.01]
];
export const png=canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>{
 if(blob?.size)resolve(blob);else reject(Error('Не удалось записать PNG. Попробуй меньшее разрешение.'))
},'image/png'));
export async function photographs({size,format,alpha},space,open,draw,send,guard,zip){
 if(!photoSizes.includes(size))throw Error('Выбери размер фотографии.');
 const [w,h]=size.split('x').map(Number);
 space.output(w,h,!!alpha);
 if(format==='png'){draw();return png(space.canvas)}
 const files={};
 for(const [i,[name,spine,yaw,tilt,zoom,seam=0,top=0,head=0]] of angles.entries()){
  guard();
  space.render({open,spine,yaw,tilt,zoom,panX:0,panY:0,orbit:false,photo:true,view:{seam,top,head}});
  const file=await png(space.canvas);
  files[String(i+1).padStart(2,'0')+'-'+name+'.png']=new Uint8Array(await file.arrayBuffer());
  send({progress:Math.round((i+1)*99/angles.length)})
 }
 guard();
 return new Blob([zip(files,{level:0})],{type:'application/zip'})
}
