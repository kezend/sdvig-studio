import * as T from 'three';
// Reproject visible world points into the previous camera. Reset at cuts,
// reverse scrubs and changes of frame size. Depth comes from the live mesh.
export function lensPass(renderer){
 const screen=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
 let plate,previous=-1,last=-1;
 const u={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},
  nearFar:{value:new T.Vector2()},px:{value:new T.Vector2()},invertPV:{value:new T.Matrix4()},oldPV:{value:new T.Matrix4()}};
 const material=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,
 vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 st;
 uniform sampler2D rgb,zMap;
 uniform float plane,aperture,shutter;
 uniform vec2 nearFar,px;
 uniform mat4 invertPV,oldPV;
 void main(){
  float z=texture2D(zMap,st).x;
  float depth=nearFar.x*nearFar.y/(nearFar.y-z*(nearFar.y-nearFar.x));
  float radius=min(.027,aperture*abs(plane/depth-1.)*.095);
  vec4 past=oldPV*invertPV*vec4(st*2.-1.,z*2.-1.,1.);
  vec2 speed=clamp(.5*(past.xy/max(.0001,past.w)+1.)-st,-.09,.09)*shutter;
  vec3 c=texture2D(rgb,st).rgb;
  float size=length(speed)+radius;
  if(size>0.00015){
   for(int i=1;i<=16;i++){
    float q=float(i)/16.;
    float a=2.399963*float(i);
    vec2 delta=vec2(cos(a),sin(a))*px*sqrt(q)*radius;
    c+=texture2D(rgb,clamp(st+delta+speed*(q-.5),0.,1.)).rgb;
   }
   c/=17.;
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`});
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
 const pv=new T.Matrix4();
 return (scene,camera,point,o)=>{
  const s=o.optics;
  if(!s?.dof&&!s?.blur){
   if(plate){plate.dispose();plate=null;u.rgb.value=u.zMap.value=null}
   previous=-1;renderer.render(scene,camera);return
  }
  const {width:w,height:h}=renderer.domElement;
  if(!plate||plate.width!==w||plate.height!==h){
   plate?.dispose();previous=-1;
   plate=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h)});
   u.rgb.value=plate.texture;u.zMap.value=plate.depthTexture;u.px.value.set(h/w,1);
  }
  renderer.setRenderTarget(plate);
  try{renderer.render(scene,camera)}finally{renderer.setRenderTarget(null)}
  const dt=o.time-last;
  pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  u.invertPV.value.copy(pv).invert();
  u.nearFar.value.set(camera.near,camera.far);
  u.plane.value=Math.max(.01,-point.clone().applyMatrix4(camera.matrixWorldInverse).z);
  u.aperture.value=s.dof/100;
  u.shutter.value=o.index===previous&&dt>0&&dt<.24?s.blur/100*Math.min(2,1/(24*dt)):0;
  renderer.render(screen,eye);
  u.oldPV.value.copy(pv);previous=o.index;last=o.time
 }
}
