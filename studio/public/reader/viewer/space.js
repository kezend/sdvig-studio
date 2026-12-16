"use strict";(()=>{var cw=Object.defineProperty;var lw=(n,e,t)=>e in n?cw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var rx=(n,e,t)=>lw(n,typeof e!="symbol"?e+"":e,t);var Qs={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},uw={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},hw=[0,0,1,1],Qt=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Fp=n=>Qt(n,0,1,0);function da(n={},e=!0){let t=hw.map((s,r)=>Qt(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Fp(s.at);i.set(r,{at:r,v:Qt(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function fw(n){return{camera:da(n?.camera),book:da(n?.book),light:da(n?.light,!1),sound:da(n?.sound,!1),stock:da(n?.stock),binding:da(n?.binding),set:da(n?.set)}}function dw(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function Mr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*dw((e-i.at)/(s.at-i.at),n.curve)}function Fl(n={}){return{x:Qt(n?.x,-8,8,-3),y:Qt(n?.y,-8,8,2),z:Qt(n?.z,.5,8,5),gain:Qt(n?.gain,0,2,1)}}function zp(n={}){return{page:Qt(Math.round(n.page),1,600,1),x:Qt(n.x,-10,10,0),y:Qt(n.y,-7,7,0),z:Qt(n.z,-14,12,0),scale:Qt(n.scale,.15,3,1),angle:Qt(n.angle,-180,180,0),tilt:Qt(n.tilt,-85,85,0)}}function pw(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:Qt(n?.sag,0,100,60),shadows:Qt(n?.shadows,0,100,68),settle:n?.settle===!0,drop:Qt(n?.drop,1,18,4),gravity:Qt(n?.gravity,-100,100,0),wind:Qt(n?.wind,0,100,0),heading:Qt(n?.heading,-180,180,0),noise:Qt(n?.noise,0,100,0),tether:Qt(n?.tether,0,100,0),x:Qt(n?.x,-100,100,0),y:Qt(n?.y,-100,100,0),z:Qt(n?.z,-12,12,0),spring:Qt(n?.spring,0,100,0),lag:Qt(n?.lag,-100,100,0),spin:Qt(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:Qt(n?.depth,0,200,100),manual:n?.manual===!0,progress:Qt(n?.progress,0,100,100)}}function mw(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Fp(t[0]),s=Fp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function ox(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,zp(i));return{forces:pw(n.forces),path:mw(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(uw,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:Fl(n.key),rim:Fl(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:Qt(n.scatter,0,100,50),inertia:Qt(n.inertia,0,100,48),fanCount:Qt(Math.round(n.fanCount),1,4,1),diffusion:Qt(n.diffusion,0,100,45),fiber:Qt(n.fiber,0,100,40)}}function kp(n){return{tracks:fw(n.tracks),dof:Qt(n.dof,0,100,0),blur:Qt(n.blur,0,100,0),lock:n.lock===!0,fx:Qt(n.fx,0,100,50),fy:Qt(n.fy,0,100,50)}}var ER={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...Qs};var gw={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},xw=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",vw=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function ax(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=xw("#"+n.get("accent"));return{skin:vw(gw,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Oh=n=>Math.min(.95,Math.max(.05,n)),Ro=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function cx(n,e,t){let i=Ro("div",{class:"authorGuides"}),s=Ro("div",{class:"guideBar"}),r=Ro("div",{class:"guideBox"}),o=Ro("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),m=S=>(S*100).toFixed(3)+"%",x=(S,A,b)=>{S.style.left=m(A),S.style.top=m(b)};function g(S,A,b,M=!1){let C=Ro("button",{type:"button"},S);b!=null&&C.setAttribute("aria-pressed",String(b)),C.onclick=A,C.disabled=M,s.appendChild(C)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(Ro("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(Ro("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),g("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),g("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),g("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),g("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(A=>!c.has(A.page));t({placed:S}),c.clear(),p()},null,!c.size)),g("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),w(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let A=new Map(e().design.placed.map(b=>[b.page,b]));for(let b of h)if(c.has(b.page)){let M=zp(S(b.p));A.set(M.page,M)}t({placed:[...A.values()].slice(0,300)})}function y(S){let A=h.filter(M=>c.has(M.page));if(!A.length)return;let b=A.reduce((M,C)=>M+C.p[S],0)/A.length;v(M=>({...M,[S]:u?Math.round(b*4)/4:b}))}function w(){if(!a||!n()||l)return;o.replaceChildren();let S=(A,b,M,C,I)=>{let D=Ro("button",{"data-id":C,"aria-pressed":String(I),"aria-label":M},M);x(D,A,b),o.appendChild(D)};if(a==="lights")for(let A of["key","rim"]){let{x:b,y:M}=n().lampPoint(A);S(Oh(b),Oh(M),A==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",A,A==="key")}else{h=n().anchors();for(let A of h)A.x>=0&&A.x<=1&&A.y>=0&&A.y<=1&&S(A.x,A.y,String(A.page),A.page,c.has(A.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,w()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let A=d(S),b=S.target.closest("button"),M=b?.dataset.id;if(!(a==="lights"&&!M))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:M,el:b,pos:A};else if(M){let C=Number(M);S.shiftKey&&c.has(C)?c.delete(C):(!S.shiftKey&&!c.has(C)&&c.clear(),c.add(C)),l={kind:"move",pos:A},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:A,add:new Set(c)},r.hidden=!1,x(r,A.x,A.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:A,pos:b}=l,M=d(S);if(A==="light"){x(l.el,Oh(M.x),Oh(M.y));let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:Fl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0},!0)}else if(A==="move")for(let C of o.children)c.has(+C.dataset.id)&&(C.style.translate=(M.x-b.x)*innerWidth+"px "+(M.y-b.y)*innerHeight+"px");else{let C=Math.min(M.x,b.x),I=Math.min(M.y,b.y),D=Math.abs(M.x-b.x),z=Math.abs(M.y-b.y);x(r,C,I),r.style.width=m(D),r.style.height=m(z),c=new Set(l.add);for(let U of h)U.x>=C&&U.x<=C+D&&U.y>=I&&U.y<=I+z&&c.add(U.page);for(let U of o.children)U.setAttribute("aria-pressed",String(c.has(+U.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:A,pos:b}=l,M=d(S);if(A==="move"&&Math.hypot(b.x-M.x,b.y-M.y)>.002&&v(C=>{let I=n().planePoint(b.x,b.y,C.z,!0),D=n().planePoint(M.x,M.y,C.z,!0);if(!I||!D)return C;let z=U=>{let V=C[U]+D[U]-I[U];return u?Math.round(V*4)/4:V};return{...C,x:z("x"),y:z("y")}}),A==="light"){let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:Fl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function lx(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function pa(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Io(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function wr(n,e){return n?.slots?n.slots[e]||0:e}function Op(n,e,t){let i=Io(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function Bp(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Io(n,e),s=wr(n,i)!==e,r=wr(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function ux(n,e,t){return[...new Set(e.flatMap(i=>Bp(n,i,t)))].sort((i,s)=>i-s)}function yw(n,e,t,i){let s=Io(n,e),r=wr(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=wr(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function zl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function _w(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=pa(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function kl(n,e,t,i,s){let{split:r,total:o}=t,a=yw(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await _w(u,h,t),d=zl(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),m=d.getContext("2d");l==="reverse"&&(m.translate(h,0),m.scale(-1,1)),m.imageSmoothingQuality="high",m.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function Mw(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Vp(n,e){let t=zl(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Mw(s.data,e),i.putImageData(s,0,0),t}function yc(n,e,t,i=zl(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Vp(n,l),e.verso=e.reverse&&Vp(e.reverse,l),e.mode=l);let u=s||zl(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let m=(t.design?.diffusion??45)/100;if(!m)return d;let x=zl(Math.max(32,Math.round(d.width/(1+m**2*11))),Math.max(32,Math.round(d.height/(1+m**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Vp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function hx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await kl(n,e.width,t,i),r=yc(e,s,i);return e.width=e.height=1,r}var zr=.7070707070707071;function Ol(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function fx(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!Ol({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function dx(n){if(!Ol(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Bh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/zr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function px(n){let e=n/zr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var _c=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function ww(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=_c,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:_c.width,height:_c.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),m=document.createElement("canvas"),x=m.width=f?i:d.naturalWidth,g=m.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*g:0;return m.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,g,0,0,x,g),{canvas:m}},releaseThumbs(){o.clear()},close(){o.clear()}}}function mx(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=_c;return{preview:!1,id:null,contents:Sw,demo:"sdvig",versionId:e,title:i,author:s,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:ww(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var bw=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function Sw(n,e,t){let i=e.indexOf(_c.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of bw){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var Gp={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Tw=new Set(["open","singer","knot","flap","japanese","coptic"]),Aw=n=>Tw.has(n),kr=n=>!!n&&Aw(n.bindingType)&&n.design?.threadVisible!==!1;var Ew={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},Hp={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function gx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(Gp,n.bindingType)?n.bindingType:Hp.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:Hp.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Ew,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):Hp.translucency}}function Wp(n,e){let t=["staples","singer","knot"].includes(n),i=Math.min(1,Math.max(0,e/160)),s=["otabind","swiss","coptic","wire","coil"].includes(n),r=["japanese","screws"].includes(n);return{depth:t?.16+.16*i:{glue:.45+.4*i,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,pile:t?.28:s?.78:n==="glue"?.87:1,ridge:s?.19:t?.35:r?1.67:n==="glue"?1.66:1,open:r?.31:n==="glue"?.165:s?0:t?.08:n==="case5"?.09:.03,flexibility:s?1.07:r?.67:t?1.18:1,soft:t,pinned:r,flat:s}}var Cw={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},Rw=20,Bl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,qp=(n,e)=>n.map((t,i)=>t+e[i]),ma=(n,e)=>n.map((t,i)=>t-e[i]),Or=(n,e)=>n.map(t=>t*e),Vl=n=>Or(n,1/(Math.hypot(...n)||1)),Xp=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Iw=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),xx=(n,e)=>e.map((t,i)=>Bl(n?.[i],-68,68,t));function Hl(n={}){let e=xx(n.t,[0,0,0]),t=xx(n.p,[0,0,8]);return Math.hypot(...ma(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Bl(n.at,0,1),p:t,t:e,r:Bl(n.r,-1080,1080),f:Bl(n.f,9,450,45),aspect:Bl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Cw,n.curve)?n.curve:"smooth"}}function yx(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,Rw)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=Hl(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function vx(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Pw(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Vl(n),o=Vl(e),a=Math.min(1,Math.max(-1,Iw(r,o))),c=Math.acos(a),l=ma(o,Or(r,a));return Math.hypot(...l)<1e-7&&(l=Xp(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Or(qp(Or(r,Math.cos(t*c)),Or(Vl(l),Math.sin(t*c))),i+(s-i)*t)}function _x(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,g,p,_)=>{let v=g+(p-g)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?vx(x,g,p,i.at-r.at,a):0,w=s.curve==="smooth"?vx(g,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+w*c*c*(c-1))},f=x=>i[x].map((g,p)=>h(r[x][p],g,s[x][p],o[x][p])),d=f("t"),m=f("p");return(i.curve==="arc"||Math.hypot(...ma(m,d))<.08)&&(m=qp(d,Pw(ma(i.p,i.t),ma(s.p,s.t),u))),{at:e,t:d,p:m,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function Mx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function Yp(n){let e=Vl(ma(n.t,n.p)),t=Vl(Xp(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=Xp(t,e),s=n.r*Math.PI/180;return{direction:e,right:qp(Or(t,Math.cos(s)),Or(i,Math.sin(s))),up:ma(Or(i,Math.cos(s)),Or(t,Math.sin(s)))}}var Mi={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},Vh={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Hh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},Jp={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},Lw={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},Dw={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Uw={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},wx={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...Qs,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},Nw={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},Fw={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var zw=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],_i=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,ln=(n,e,t,i)=>Math.round(_i(n,e,t,i)),Bi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,Zp=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",er=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,$p=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function kw(n={}){return{ground:Bi(Hh,n?.ground,"stock"),sky:Bi(Jp,n?.sky,"stock"),color:er(n?.color,"#f1ede5"),second:er(n?.second,"#837d76"),reflection:ln(n?.reflection,0,100,65),window:Bi({none:1,panes:1,blinds:1},n?.window,"none"),drift:ln(n?.drift,0,100,30),mount:Bi(Lw,n?.mount,"none"),standColor:er(n?.standColor,"#f3efe6"),height:ln(n?.height,5,120,42),copies:ln(n?.copies,1,7,1),stack:ln(n?.stack,1,12,1),float:ln(n?.float,0,100,0)}}function Ow(n={}){return{corner:ln(n?.corner,0,100,0),board:ln(n?.board,0,100,0),edge:Bi(Dw,n?.edge,"paper"),ink:er(n?.ink,"#be482a"),tail:er(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:er(n?.accent,"#dd442c"),boxColor:er(n?.boxColor,"#21334c"),slide:ln(n?.slide,0,100,0)}}var Bw=[24,35,50,85,100];function bx(n={},e=600){let t=n.camera,{tracks:i,...s}=kp(n);return{...s,keys:yx(n.keys),move:Bi(Nw,n.move,"in"),zoom:ln(n.zoom,55,300,100),focal:Bw.includes(n.focal)?n.focal:0,hand:ln(n.hand,0,100,0),follow:n.follow===!0,focusA:ln(n.focusA,0,e,0),focusB:ln(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:_i(t.yaw,-30,30,0),tilt:_i(t.tilt,-7,7,.6),zoom:_i(t.zoom,.4,10,1),x:_i(t.x,-3,3,0),y:_i(t.y,-3,3,0)}:null}}function Vw(n){return n&&typeof n=="object"?{x:_i(n.x,-4,4,0),y:_i(n.y,-4,4,0),yaw:_i(n.yaw,-40,40,0),tilt:_i(n.tilt,-9,9,0),zoom:_i(n.zoom,.1,42,1)}:null}function Hw(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of $p(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...bx(r,e)});return{...bx(n,e),tracks:kp(n).tracks,kind:Bi(wx,n.kind,"spread"),page:ln(n.page,1,e,1),seconds:+_i(n.seconds,1,45,5).toFixed(3),light:ln(n.light,0,7,5),background:er(n.background,"#000000"),join:Bi(Fw,n.join,"fade"),speed:ln(n.speed,40,220,100),slot:ln(n.slot,0,2,0),bank:[...s.values()],rate:ln(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?ln(n.bpm,40,240,120):0,beat:ln(n.beat,0,100,30),still:i&&typeof i=="object"?{at:_i(i.at,0,1,.5),start:_i(i.start,0,1440,0),length:_i(i.length,1,45,5),kind:Bi(wx,i.kind,""),page:ln(i.page,1,e,1),clock:_i(i.clock,0,1620,0),age:_i(i.age,0,45,0),book:_i(i.book,0,1,1),pose:Vw(i.pose)}:null,grade:{paper:Bi(Mi,t.paper,""),finish:Bi(Vh,t.finish,""),binding:er(t.binding,""),type:Bi(Gp,t.type,""),ground:Bi(Hh,t.ground,""),tint:er(t.tint,""),scatter:_i(t.scatter,-1,100,-1)}}}function Gw(n={},e=600){return{fold:Bi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:ln(n.flex,0,100,50),crease:ln(n.crease,0,100,0),page:ln(n.page,1,e,1),shape:Bi(Uw,n.shape,"none"),x:ln(n.x,5,95,58),y:ln(n.y,5,95,48),size:ln(n.size,5,84,38),width:ln(n.width,35,100,100),height:ln(n.height,35,100,100),wing:ln(n.wing,0,95,0),art:Zp(n.art),stencil:Zp(n.stencil),paper:Bi(Mi,n.paper,""),weight:n.weight?ln(n.weight,60,350,140):0}}function Sx(n={},e=600){return n=n||{},{...ox(n,e),stage:kw(n.stage),build:Ow(n.build),weight:ln(n.weight,60,350,140),finish:Bi(Vh,n.finish,"plain"),strength:ln(n.strength,0,100,80),wear:ln(n.wear,0,100,0),ribbon:ln(n.ribbon,0,e,0),ribbonColor:er(n.ribbonColor,"#da3524"),media:Object.fromEntries(zw.map(t=>[t,Zp(n.media?.[t])])),leaves:$p(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>Gw(t,e)),repeat:n.repeat===!0,scenes:$p(n.scenes,32).map(t=>Hw(t,e)),volume:ln(n.volume,0,100,50),fx:n.fx!==!1}}function Tx(n,e=140,t=Mi.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:n.depth*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function Ax(n){return n.reduce((e,t)=>e+t.seconds,0)}function Ex(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Gh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:_i((t-e[i])/n[i].seconds,0,1,0)}}var Gl=class extends Error{constructor(){super(...arguments);rx(this,"name","PublicationError")}};var Cx={studio:1,soft:4,contrast:0},Kp=[...Object.keys(Qs),"show","fan","ring","wave","tunnel","table","archive"],Ww=["case","studio","read","orbit",...Kp];function Xw(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Sx(n.design,e),paper:typeof t=="string"&&Object.hasOwn(Mi,t)?t:"silk",light:Object.hasOwn(Cx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:Ww.includes(o)?o:"case",...gx(n,e)}}function Wl(n,e,t){let i=Xw(n,t);return i.vellum=ux(e,i.vellum,t),i}function Br({view:n,start:e,light:t}){return{mode:n==="case"?"spine":Kp.includes(n)?"orbit":n,page:e,look:Cx[t],one:!1,focus:"case",angle:Kp.includes(n)?n:"spread"}}function qw({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Gl("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=lx(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function Yw(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var Wh;function Zw(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(Wh||(Wh=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{Wh=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),Wh)}function $w(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([Zw(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function Jw(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Rx(n){let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return mx(Wl);if(!e&&!t)throw new Gl("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await Jw(t,s)),!r.ok)throw new Gl(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=qw(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Wl(o.settings,c,a),source:o.format==="sheets"?$w(i,o.versionId,o.count):Yw(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function Ix(n){if(Ol(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=fx(s.map(o=>o||{}),i.map(o=>t[o]));return Ol(r)?{...r,estimated:n.estimated}:{w:zr,h:1,estimated:!0}}function Px({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var ui=["archive","tunnel","wave",...Object.keys(Qs)],Kw=2350,jw=2380,tr=n=>Math.min(1,Math.max(0,n)),Ai=n=>Math.atan2(Math.sin(n),Math.cos(n)),Lx=(n,e)=>Math.max(3.99/e,5.68/n);function Xh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function He(n){let e=tr(n);return e*e*(3-2*e)}function Dx(n,e){let t=1-He(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Ux(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=ui.map(m=>+(m===i)),f=h,d=!1;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(m,x=null){ui.indexOf(m)!==-1&&(d=!1,(m!==i||c!=="out")&&(t=e+t*(1-He(u)),e=0),m!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=m,u===1&&(h=ui.map(p=>+(p===m)))),c!=="out"&&(l=!n),c="out",x&&(s=x.clock,e=x.age??0,t=0,r=m==="tunnel"?x.travel:0,l=x.moving),n&&(o=1,a=0))},seek(m){c!=="out"||o<1||u<1||!Number.isFinite(m)||(i==="wave"&&(s=m),i==="tunnel"&&(r=m))},gather(m=!1){d=!1,c=m?"closed":"book",n&&(o=0,a=m?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=ui.map(m=>+(m===i))},tick(m){if(d&&(m=0),c!=="closed"&&a>0?a=tr(a-m/1380):c!=="out"&&o>0?o=tr(o-m/1760):c==="closed"?a=tr(a+m/jw):c==="out"&&(o=tr(o+m/Kw)),u<1){u=tr(u+m/1450);let x=He(u);h=f.map((g,p)=>g+(+(ui[p]===i)-g)*x)}return l&&o>0&&(s+=m/1e3,e+=m/1e3,r+=m/1e3*He((h[1]-.7)/.3)*He((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=ui.map(x=>+(x===i))),{expanded:o,clock:s,age:e+t*(1-He(u)),travel:r,weights:h,shut:He(a/.52),dark:He((a-.67)/.33)}}}}function Nx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let m=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+m*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var jp=["table","glass","fan","ring"],qh=n=>n==="fan"||n==="ring",Xl=n=>jp.includes(n),Fx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),Qp=(n,e)=>n-e*Math.round(n/e);function Mc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var zx=n=>Xl(n)||n==="show";function kx(n,e,t){let i=tr(t),s=n.seam*.38,r=1-e.seam*.38,o=He((i-s)/(r-s)),a=n.seam>0?1-He(i/Math.max(.001,s)):He((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],m=h==="yaw"||h==="tilt",x=f+(m?Ai(d-f):d-f)*o,g=(n.seam?n:e)[h]-x;u[h]=x+(m?Ai(g):g)*a}return i===0?{...n}:i===1?{...e}:u}function Ox(n,e,t){if(n<1||n>e)return 0;let i=Io(t,n),s=wr(t,wr(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Bx(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&qh(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=qh(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,m,x=1/0)=>{let g=d-h[f];if(g===0)return;let p=n?1:1-Math.exp(-o/m),_=n?g:Math.max(-x,Math.min(x,g*p));h[f]=Math.abs(g)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),m=f?Qp(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?m:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=m,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+m,r.scrubbing?36:122,d*.88):r.ringAt+=m),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,m=u?0:d?r.preview:+(r.close===h);c(f,"focus",m,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var Vx=[0,5,10,15,22,28,34,40];function Hx(n,e,t=null){t&&(e=t.pages[e].first),n=tr(n/40)*40;let i=(l,u)=>He((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function Yh(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var Wx=["case","seam","reverse",...jp,"show",...ui],Xx={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},qx={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Gx={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(Xx).map(([n,e])=>[e,n]))};function Vr(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function nr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Vr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Zh({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+Xx[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&Wx.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let m=Vr(e,c,l);return m.length===1?e===1?h:h+"/spread/"+e:h+"/"+m.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function Yx(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(Gx,o)?Gx[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,w)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(w,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),m=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=l==="read"?!m&&(!!h||o==="page"||t):t,g=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&Wx.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?f(u.get("page")||"",e,1):d,one:x,look:g,focus:p,individual:u.get("view")==="pages"}}function em(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var ql=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function Zx(n,e,t){let{across:i,down:s}=em(e,t,n.axis);return ql(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!ql(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function $x(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Jx(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function Kx(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Kn=n=>document.getElementById(n),ga=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function jx({fit:n,open:e,changed:t,close:i}){let s=Kn("thumbs"),r=Kn("gallery"),o=Kn("goto"),a=0,c,l,u=!1,h=0,f=1,d,m=()=>!s.hidden;function x(S,A,b){let M=ga("a",b);return M.href=Zh(S,l.total,l.split),M.setAttribute("aria-label",A),M.title=A,M.onclick=C=>{C.ctrlKey||C.metaKey||C.shiftKey||C.altKey||(C.preventDefault(),f=S.page,t(f,u),e(S))},M}function g(){let S=innerWidth<610,A=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),b=S?u?4:2:Math.max(2,Math.floor((A+14)/(u?121:195))),M=Math.max(u?2:1,Math.min(u?20:12,Math.floor(A/(u?72:112)))),C=Math.min(M,Math.max(u?2:1,b-h*(u?2:1)));r.style.setProperty("--cols",C),Kn("fpMinus").disabled=h<=-2||C>=M,Kn("fpPlus").disabled=C<=(u?2:1)}function p(S,A=!0){f=Math.max(1,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let M of r.querySelectorAll(".current"))M.classList.remove("current");let b=Kn("leaf-"+f)?.closest(".fp-tile");if(b&&(b.classList.add("current"),A)){let M=b.getBoundingClientRect(),C=Kn("fpHead").getBoundingClientRect().height;s.scrollTop+=M.top-(s.clientHeight+C-M.height)/2}}function _(){let S=ga("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let A=++a,{total:b,pdf:M,split:C}=l,I=nr(b,u,C),D=new Set,z=new Set,U=new Set,V=new Map,te=innerWidth<=760?2:4,G=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/b)));async function de(){for(;A===a&&U.size<te&&D.size;){let se=D.values().next().value;if(D.delete(se),!se.isConnected||!z.has(se)||U.has(se))continue;let ge=Number(se.dataset.p),{ix:ne,pair:he,right:H}=l.sourceLayer(C,ge);U.add(se);let F;try{let k=V.get(ne)||{users:0,ready:M.render(ne,he?620:440)};k.users++,V.set(ne,k);let Z;try{if({canvas:Z}=await k.ready,A!==a||!z.has(se))continue;F=n(Z,he,H,G)}finally{--k.users===0&&(V.delete(ne),Z&&(Z.width=Z.height=1))}let le=await hx(ge,F,{source:M,fit:n,split:C,total:b},l.settings);A===a&&z.has(se)?se.replaceChildren(le):le.width=le.height=1}catch{F&&(F.width=F.height=1),A===a&&z.has(se)&&(se.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+ge)}finally{U.delete(se)}}}c=new IntersectionObserver(se=>{if(A===a){for(let{target:ge,isIntersecting:ne}of se)if(ne)z.add(ge),!U.has(ge)&&!ge.querySelector("canvas")&&D.add(ge);else{z.delete(ge),D.delete(ge);let he=ge.querySelector("canvas");he&&(he.width=he.height=1,ge.replaceChildren(_()))}for(let ge=U.size;ge<te&&D.size;ge++)de()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),Kn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Kn("fpCount").textContent=b+" \u0441\u0442\u0440.";for(let se of[Kn("fpPages"),Kn("fpPairs")]){let ge=u===(se.id==="fpPages");se.classList.toggle("on",ge),se.setAttribute("aria-pressed",ge)}let we=document.createDocumentFragment();for(let se of I){let ge=se[0],ne=se.length===1,he=ge===1||!!C?.rows,H=ga("article","fp-tile"),F=x({mode:"read",page:ge,one:u},ne?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+ge:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+se.join("\u2013"),"fp-image"),k=ga("div","fp-line");!u&&ne&&he&&F.append(ga("span","fp-empty"));for(let le of se){let ve=ga("span","fp-leaf");ve.id="leaf-"+le,ve.dataset.p=le,ve.append(_()),F.append(ve),c.observe(ve);let Re=x({mode:"read",page:le,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+le,"fp-page");Re.textContent=le,k.append(Re)}!u&&ne&&!he&&F.append(ga("span","fp-empty"));let Z=x({mode:"studio",page:ge},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+se.join("\u2013"),"fp-3d");Z.textContent="3D",k.insertBefore(Z,k.children[1]||null),ne&&!u&&he&&k.prepend(Z),H.append(F,k),we.append(H)}r.append(we),g(),s.scrollTop=0,p(f,S)}function w(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return Kn("fpPairs").onclick=()=>T(!1),Kn("fpPages").onclick=()=>T(!0),Kn("fpMinus").onclick=()=>{h--,g(),p(f)},Kn("fpPlus").onclick=()=>{h++,g(),p(f)},Kn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(1,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),Kn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;w(+S),o.value=S}},Kn("closethumbs").onclick=i,window.addEventListener("resize",()=>{m()&&g()}),{active:m,show(S,A=!1){m()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.max=S.total,s.hidden=!1,Kn("hud").inert=!0,Kn("scene").inert=!0,y(S.center),A?(o.focus(),o.select()):Kn("closethumbs").focus({preventScroll:!0})},hide(){m()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),Kn("hud").inert=!1,Kn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Lv=0,Om=1,Dv=2;var Uu=1,Uv=2,Sr=3,vs=0,hi=1,un=2,so=0,ba=1,Bm=2,Vm=3,Hm=4,Nv=5,ko=100,Fv=101,zv=102,kv=103,Ov=104,Bv=200,Vv=201,Hv=202,Gv=203,Mf=204,wf=205,Wv=206,Xv=207,qv=208,Yv=209,Zv=210,$v=211,Jv=212,Kv=213,jv=214,Wf=0,Xf=1,qf=2,Sa=3,Yf=4,Zf=5,$f=6,Jf=7,Gm=0,Qv=1,e1=2,ro=0,t1=1,n1=2,i1=3,s1=4,r1=5,o1=6,a1=7;var Wm=300,Fa=301,za=302,Kf=303,jf=304,Nu=306,ar=1e3,br=1001,Oo=1002,Qi=1003,Qf=1004;var ka=1005;var Vi=1006,$c=1007;var Zs=1008;var lr=1009,Xm=1010,qm=1011,Jc=1012,ed=1013,Go=1014,ur=1015,Wo=1016,td=1017,nd=1018,Kc=1020,Ym=35902,Zm=35899,$m=1021,Jm=1022,ts=1023,zc=1026,jc=1027,id=1028,sd=1029,Km=1030,rd=1031;var od=1033,Fu=33776,zu=33777,ku=33778,Ou=33779,ad=35840,cd=35841,ld=35842,ud=35843,hd=36196,fd=37492,dd=37496,pd=37808,md=37809,gd=37810,xd=37811,vd=37812,yd=37813,_d=37814,Md=37815,wd=37816,bd=37817,Sd=37818,Td=37819,Ad=37820,Ed=37821,Cd=36492,Rd=36494,Id=36495,Pd=36283,Ld=36284,Dd=36285,Ud=36286;var Ta=2300,kc=2301,_f=2302,Em=2400,Cm=2401,Rm=2402,c1=2500;var l1=3200,u1=3201;var jm=0,h1=1,Fs="",In="srgb",Aa="srgb-linear",ru="linear",An="srgb";var Ma=7680;var Im=519,f1=512,d1=513,p1=514,Qm=515,m1=516,g1=517,x1=518,v1=519,Pm=35044,Oa=35048;var eg="300 es",or=2e3,ou=2001;var Zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qx=1234567,tu=Math.PI/180,Oc=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]+"-"+Ji[e&255]+Ji[e>>8&255]+"-"+Ji[e>>16&15|64]+Ji[e>>24&255]+"-"+Ji[t&63|128]+Ji[t>>8&255]+"-"+Ji[t>>16&255]+Ji[t>>24&255]+Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function tg(n,e){return(n%e+e)%e}function Qw(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function eb(n,e,t){return n!==e?(t-n)/(e-n):0}function nu(n,e,t){return(1-t)*n+t*e}function tb(n,e,t,i){return nu(n,e,1-Math.exp(-t*i))}function nb(n,e=1){return e-Math.abs(tg(n,e*2)-e)}function ib(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ob(n,e){return n+Math.random()*(e-n)}function ab(n){return n*(.5-Math.random())}function cb(n){n!==void 0&&(Qx=n);let e=Qx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lb(n){return n*tu}function ub(n){return n*Oc}function hb(n){return(n&n-1)===0&&n!==0}function fb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function db(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pb(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ba={DEG2RAD:tu,RAD2DEG:Oc,generateUUID:Xo,clamp:en,euclideanModulo:tg,mapLinear:Qw,inverseLerp:eb,lerp:nu,damp:tb,pingpong:nb,smoothstep:ib,smootherstep:sb,randInt:rb,randFloat:ob,randFloatSpread:ab,seededRandom:cb,degToRad:lb,radToDeg:ub,isPowerOfTwo:hb,ceilPowerOfTwo:fb,floorPowerOfTwo:db,setQuaternionFromProperEuler:pb,normalize:cs,denormalize:Nc},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,p*_);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ev.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ev.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tm.copy(this).projectOnVector(e),this.sub(tm)}reflect(e){return this.sub(tm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tm=new N,ev=new Nn,Ht=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],w=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*w,r[3]=o*g+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*w,r[4]=l*g+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+m*w,r[5]=f*g+d*v+m*T,r[8]=f*p+d*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nm.makeScale(e,t)),this}rotate(e){return this.premultiply(nm.makeRotation(-e)),this}translate(e,t){return this.premultiply(nm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nm=new Ht;function ng(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function au(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y1(){let n=au("canvas");return n.style.display="block",n}var tv={};function Bc(n){n in tv||(tv[n]=!0,console.warn(n))}function _1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nv=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iv=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mb(){let n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===An&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===An&&(s.r=Fc(s.r),s.g=Fc(s.g),s.b=Fc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?ru:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:ru,toXYZ:nv,fromXYZ:iv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:An,toXYZ:nv,fromXYZ:iv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var dn=mb();function Yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wc,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wc===void 0&&(wc=au("canvas")),wc.width=e.width,wc.height=e.height;let s=wc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=au("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yr(t[i]/255)*255):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gb=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(im(s[o].image)):r.push(im(s[o]))}else r=im(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function im(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xb=0,sm=new N,Fn=class n extends Zr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=br,s=br,r=Vi,o=Zs,a=ts,c=lr,l=n.DEFAULT_ANISOTROPY,u=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Xo(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sm).x}get height(){return this.source.getSize(sm).y}get depth(){return this.source.getSize(sm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Wm;Fn.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,w=(p+1)/2,T=(u+f)/4,S=(h+x)/4,A=(m+g)/4;return v>y&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=S/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bf=class extends Zr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class extends bf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},cu=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sf=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ir):ir.fromBufferAttribute(r,o),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$h.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$h.copy(i.boundingBox)),$h.applyMatrix4(e.matrixWorld),this.union($h)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yl),Jh.subVectors(this.max,Yl),bc.subVectors(e.a,Yl),Sc.subVectors(e.b,Yl),Tc.subVectors(e.c,Yl),Po.subVectors(Sc,bc),Lo.subVectors(Tc,Sc),xa.subVectors(bc,Tc);let t=[0,-Po.z,Po.y,0,-Lo.z,Lo.y,0,-xa.z,xa.y,Po.z,0,-Po.x,Lo.z,0,-Lo.x,xa.z,0,-xa.x,-Po.y,Po.x,0,-Lo.y,Lo.x,0,-xa.y,xa.x,0];return!rm(t,bc,Sc,Tc,Jh)||(t=[1,0,0,0,1,0,0,0,1],!rm(t,bc,Sc,Tc,Jh))?!1:(Kh.crossVectors(Po,Lo),t=[Kh.x,Kh.y,Kh.z],rm(t,bc,Sc,Tc,Jh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hr=[new N,new N,new N,new N,new N,new N,new N,new N],ir=new N,$h=new _s,bc=new N,Sc=new N,Tc=new N,Po=new N,Lo=new N,xa=new N,Yl=new N,Jh=new N,Kh=new N,va=new N;function rm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){va.fromArray(n,r);let a=s.x*Math.abs(va.x)+s.y*Math.abs(va.y)+s.z*Math.abs(va.z),c=e.dot(va),l=t.dot(va),u=i.dot(va);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vb=new _s,Zl=new N,om=new N,cr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zl.subVectors(e,this.center);let t=Zl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(om.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zl.copy(e.center).add(om)),this.expandByPoint(Zl.copy(e.center).sub(om))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gr=new N,am=new N,jh=new N,Do=new N,cm=new N,Qh=new N,lm=new N,Vo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){am.copy(e).add(t).multiplyScalar(.5),jh.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(am);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jh),a=Do.dot(this.direction),c=-Do.dot(jh),l=Do.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(am).addScaledVector(jh,f),d}intersectSphere(e,t){Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),s=Gr.dot(Gr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,s,r){cm.subVectors(t,e),Qh.subVectors(i,e),lm.crossVectors(cm,Qh);let o=this.direction.dot(lm),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Do.subVectors(this.origin,e);let c=a*this.direction.dot(Qh.crossVectors(Do,Qh));if(c<0)return null;let l=a*this.direction.dot(cm.cross(Do));if(l<0||c+l>o)return null;let u=-a*Do.dot(lm);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ac.setFromMatrixColumn(e,0).length(),r=1/Ac.setFromMatrixColumn(e,1).length(),o=1/Ac.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yb,e,_b)}lookAt(e,t,i){let s=this.elements;return Ls.subVectors(e,t),Ls.lengthSq()===0&&(Ls.z=1),Ls.normalize(),Uo.crossVectors(i,Ls),Uo.lengthSq()===0&&(Math.abs(i.z)===1?Ls.x+=1e-4:Ls.z+=1e-4,Ls.normalize(),Uo.crossVectors(i,Ls)),Uo.normalize(),ef.crossVectors(Ls,Uo),s[0]=Uo.x,s[4]=ef.x,s[8]=Ls.x,s[1]=Uo.y,s[5]=ef.y,s[9]=Ls.y,s[2]=Uo.z,s[6]=ef.z,s[10]=Ls.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],w=i[15],T=s[0],S=s[4],A=s[8],b=s[12],M=s[1],C=s[5],I=s[9],D=s[13],z=s[2],U=s[6],V=s[10],te=s[14],G=s[3],de=s[7],we=s[11],se=s[15];return r[0]=o*T+a*M+c*z+l*G,r[4]=o*S+a*C+c*U+l*de,r[8]=o*A+a*I+c*V+l*we,r[12]=o*b+a*D+c*te+l*se,r[1]=u*T+h*M+f*z+d*G,r[5]=u*S+h*C+f*U+d*de,r[9]=u*A+h*I+f*V+d*we,r[13]=u*b+h*D+f*te+d*se,r[2]=m*T+x*M+g*z+p*G,r[6]=m*S+x*C+g*U+p*de,r[10]=m*A+x*I+g*V+p*we,r[14]=m*b+x*D+g*te+p*se,r[3]=_*T+v*M+y*z+w*G,r[7]=_*S+v*C+y*U+w*de,r[11]=_*A+v*I+y*V+w*we,r[15]=_*b+v*D+y*te+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,v=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,y=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,w=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,T=t*_+i*v+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*S,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*S,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=w*S,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*S,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,_=c*l,v=c*u,y=c*h,w=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+y)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+v)*S,s[9]=(g-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ac.set(s[0],s[1],s[2]).length(),o=Ac.set(s[4],s[5],s[6]).length(),a=Ac.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],sr.copy(this);let l=1/r,u=1/o,h=1/a;return sr.elements[0]*=l,sr.elements[1]*=l,sr.elements[2]*=l,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=h,sr.elements[9]*=h,sr.elements[10]*=h,t.setFromRotationMatrix(sr),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=or,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===or)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ou)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=or,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===or)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ou)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ac=new N,sr=new Ct,yb=new N(0,0,0),_b=new N(1,1,1),Uo=new N,ef=new N,Ls=new N,sv=new Ct,rv=new Nn,es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rv.setFromEuler(this),this.setFromQuaternion(rv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Hc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mb=0,ov=new N,Ec=new Nn,Wr=new Ct,tf=new N,$l=new N,wb=new N,bb=new Nn,av=new N(1,0,0),cv=new N(0,1,0),lv=new N(0,0,1),uv={type:"added"},Sb={type:"removed"},Cc={type:"childadded",child:null},um={type:"childremoved",child:null},Ei=class n extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new es,i=new Nn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Ht}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ec.setFromAxisAngle(e,t),this.quaternion.multiply(Ec),this}rotateOnWorldAxis(e,t){return Ec.setFromAxisAngle(e,t),this.quaternion.premultiply(Ec),this}rotateX(e){return this.rotateOnAxis(av,e)}rotateY(e){return this.rotateOnAxis(cv,e)}rotateZ(e){return this.rotateOnAxis(lv,e)}translateOnAxis(e,t){return ov.copy(e).applyQuaternion(this.quaternion),this.position.add(ov.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(av,e)}translateY(e){return this.translateOnAxis(cv,e)}translateZ(e){return this.translateOnAxis(lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tf.copy(e):tf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wr.lookAt($l,tf,this.up):Wr.lookAt(tf,$l,this.up),this.quaternion.setFromRotationMatrix(Wr),s&&(Wr.extractRotation(s.matrixWorld),Ec.setFromRotationMatrix(Wr),this.quaternion.premultiply(Ec.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uv),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sb),um.child=e,this.dispatchEvent(um),um.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uv),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,e,wb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ei.DEFAULT_UP=new N(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rr=new N,Xr=new N,hm=new N,qr=new N,Rc=new N,Ic=new N,hv=new N,fm=new N,dm=new N,pm=new N,mm=new qt,gm=new qt,xm=new qt,zo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),rr.subVectors(e,t),s.cross(rr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){rr.subVectors(s,t),Xr.subVectors(i,t),hm.subVectors(e,t);let o=rr.dot(rr),a=rr.dot(Xr),c=rr.dot(hm),l=Xr.dot(Xr),u=Xr.dot(hm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qr)===null?!1:qr.x>=0&&qr.y>=0&&qr.x+qr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qr.x),c.addScaledVector(o,qr.y),c.addScaledVector(a,qr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return mm.setScalar(0),gm.setScalar(0),xm.setScalar(0),mm.fromBufferAttribute(e,t),gm.fromBufferAttribute(e,i),xm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mm,r.x),o.addScaledVector(gm,r.y),o.addScaledVector(xm,r.z),o}static isFrontFacing(e,t,i,s){return rr.subVectors(i,t),Xr.subVectors(e,t),rr.cross(Xr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rr.subVectors(this.c,this.b),Xr.subVectors(this.a,this.b),rr.cross(Xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Rc.subVectors(s,i),Ic.subVectors(r,i),fm.subVectors(e,i);let c=Rc.dot(fm),l=Ic.dot(fm);if(c<=0&&l<=0)return t.copy(i);dm.subVectors(e,s);let u=Rc.dot(dm),h=Ic.dot(dm);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Rc,o);pm.subVectors(e,r);let d=Rc.dot(pm),m=Ic.dot(pm);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ic,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return hv.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(hv,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Rc,o).addScaledVector(Ic,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},No={h:0,s:0,l:0},nf={h:0,s:0,l:0};function vm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dn.workingColorSpace){return this.r=e,this.g=t,this.b=i,dn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dn.workingColorSpace){if(e=tg(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=vm(o,r,e+1/3),this.g=vm(o,r,e),this.b=vm(o,r,e-1/3)}return dn.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let i=M1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=Fc(e.r),this.g=Fc(e.g),this.b=Fc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return dn.workingToColorSpace(Ki.copy(this),e),Math.round(en(Ki.r*255,0,255))*65536+Math.round(en(Ki.g*255,0,255))*256+Math.round(en(Ki.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(Ki.copy(this),t);let i=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=In){dn.workingToColorSpace(Ki.copy(this),e);let t=Ki.r,i=Ki.g,s=Ki.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(No),this.setHSL(No.h+e,No.s+t,No.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(No),e.getHSL(nf);let i=nu(No.h,nf.h,t),s=nu(No.s,nf.s,t),r=nu(No.l,nf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new rt;rt.NAMES=M1;var Tb=0,$r=class extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=ba,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mf,this.blendDst=wf,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ba&&(i.blending=this.blending),this.side!==vs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mf&&(i.blendSrc=this.blendSrc),this.blendDst!==wf&&(i.blendDst=this.blendDst),this.blendEquation!==ko&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Im&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ma&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ma&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ma&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ea=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Gm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wi=new N,sf=new qe,Ab=0,Xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ab++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pm,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix3(e),this.setXY(t,sf.x,sf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Nc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cs(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nc(t,this.array)),t}setX(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nc(t,this.array)),t}setY(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nc(t,this.array)),t}setW(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array),r=cs(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pm&&(e.usage=this.usage),e}};var lu=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var uu=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Eb=0,Ys=new Ct,ym=new Ei,Pc=new N,Ds=new _s,Jl=new _s,Fi=new N,Sn=class n extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ng(e)?uu:lu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ys.makeRotationFromQuaternion(e),this.applyMatrix4(Ys),this}rotateX(e){return Ys.makeRotationX(e),this.applyMatrix4(Ys),this}rotateY(e){return Ys.makeRotationY(e),this.applyMatrix4(Ys),this}rotateZ(e){return Ys.makeRotationZ(e),this.applyMatrix4(Ys),this}translate(e,t,i){return Ys.makeTranslation(e,t,i),this.applyMatrix4(Ys),this}scale(e,t,i){return Ys.makeScale(e,t,i),this.applyMatrix4(Ys),this}lookAt(e){return ym.lookAt(e),ym.updateMatrix(),this.applyMatrix4(ym.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pc).negate(),this.translate(Pc.x,Pc.y,Pc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,Ds.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,Ds.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(Ds.min),this.boundingBox.expandByPoint(Ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Ds.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jl.setFromBufferAttribute(a),this.morphTargetsRelative?(Fi.addVectors(Ds.min,Jl.min),Ds.expandByPoint(Fi),Fi.addVectors(Ds.max,Jl.max),Ds.expandByPoint(Fi)):(Ds.expandByPoint(Jl.min),Ds.expandByPoint(Jl.max))}Ds.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fi.fromBufferAttribute(a,l),c&&(Pc.fromBufferAttribute(e,l),Fi.add(Pc)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new N,c[A]=new N;let l=new N,u=new N,h=new N,f=new qe,d=new qe,m=new qe,x=new N,g=new N;function p(A,b,M){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[A].add(x),a[b].add(x),a[M].add(x),c[A].add(g),c[b].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){let M=_[A],C=M.start,I=M.count;for(let D=C,z=C+I;D<z;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new N,y=new N,w=new N,T=new N;function S(A){w.fromBufferAttribute(s,A),T.copy(w);let b=a[A];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,b=_.length;A<b;++A){let M=_[A],C=M.start,I=M.count;for(let D=C,z=C+I;D<z;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fv=new Ct,ya=new Vo,rf=new cr,dv=new N,of=new N,af=new N,cf=new N,_m=new N,lf=new N,pv=new N,uf=new N,kt=class extends Ei{constructor(e=new Sn,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(_m.fromBufferAttribute(h,e),o?lf.addScaledVector(_m,u):lf.addScaledVector(_m.sub(t),u))}t.add(lf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rf.copy(i.boundingSphere),rf.applyMatrix4(r),ya.copy(e.ray).recast(e.near),!(rf.containsPoint(ya.origin)===!1&&(ya.intersectSphere(rf,dv)===null||ya.origin.distanceToSquared(dv)>(e.far-e.near)**2))&&(fv.copy(r).invert(),ya.copy(e.ray).applyMatrix4(fv),!(i.boundingBox!==null&&ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ya)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);s=hf(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=hf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let T=y,S=y+1,A=y+2;s=hf(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=hf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cb(n,e,t,i,s,r,o,a){let c;if(e.side===hi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vs,a),c===null)return null;uf.copy(a),uf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(uf);return l<t.near||l>t.far?null:{distance:l,point:uf.clone(),object:n}}function hf(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,of),n.getVertexPosition(c,af),n.getVertexPosition(l,cf);let u=Cb(n,e,t,i,of,af,cf,pv);if(u){let h=new N;zo.getBarycoord(pv,of,af,cf,h),s&&(u.uv=zo.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=zo.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=zo.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};zo.getNormal(of,af,cf,f.normal),u.face=f,u.barycoord=h}return u}var Ci=class n extends Sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(h,2));function m(x,g,p,_,v,y,w,T,S,A,b){let M=y/S,C=w/A,I=y/2,D=w/2,z=T/2,U=S+1,V=A+1,te=0,G=0,de=new N;for(let we=0;we<V;we++){let se=we*C-D;for(let ge=0;ge<U;ge++){let ne=ge*M-I;de[x]=ne*_,de[g]=se*v,de[p]=z,l.push(de.x,de.y,de.z),de[x]=0,de[g]=0,de[p]=T>0?1:-1,u.push(de.x,de.y,de.z),h.push(ge/S),h.push(1-we/A),te+=1}}for(let we=0;we<A;we++)for(let se=0;se<S;se++){let ge=f+se+U*we,ne=f+se+U*(we+1),he=f+(se+1)+U*(we+1),H=f+(se+1)+U*we;c.push(ge,ne,H),c.push(ne,he,H),G+=6}a.addGroup(d,G,b),d+=G,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ns(n){let e={};for(let t=0;t<n.length;t++){let i=Va(n[t]);for(let s in i)e[s]=i[s]}return e}function Rb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ig(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dn.workingColorSpace}var Nd={clone:Va,merge:ns},Ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ib,this.fragmentShader=Pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Va(e.uniforms),this.uniformsGroups=Rb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hu=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fo=new N,mv=new qe,gv=new qe,ni=class extends hu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z),Fo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z)}getViewSize(e,t){return this.getViewBounds(e,mv,gv),t.subVectors(gv,mv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lc=-90,Dc=1,Tf=class extends Ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Lc,Dc,e,t);s.layers=this.layers,this.add(s);let r=new ni(Lc,Dc,e,t);r.layers=this.layers,this.add(r);let o=new ni(Lc,Dc,e,t);o.layers=this.layers,this.add(o);let a=new ni(Lc,Dc,e,t);a.layers=this.layers,this.add(a);let c=new ni(Lc,Dc,e,t);c.layers=this.layers,this.add(c);let l=new ni(Lc,Dc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===or)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ou)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fu=class extends Fn{constructor(e=[],t=Fa,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Af=class extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ci(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:so});r.uniforms.tEquirect.value=t;let o=new kt(s,r),a=t.minFilter;return t.minFilter===Zs&&(t.minFilter=Vi),new Tf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},xn=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lb={type:"move"},Gc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ls=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jr=class extends Fn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Qi,u=Qi,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wc=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uc=new Ct,xv=new Ct,ff=[],vv=new _s,Db=new Ct,Kl=new kt,jl=new cr,du=class extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Db)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uc),vv.copy(e.boundingBox).applyMatrix4(Uc),this.boundingBox.union(vv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uc),jl.copy(e.boundingSphere).applyMatrix4(Uc),this.boundingSphere.union(jl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kl.geometry=this.geometry,Kl.material=this.material,Kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(i),e.ray.intersectsSphere(jl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uc),xv.multiplyMatrices(i,Uc),Kl.matrixWorld=xv,Kl.raycast(e,ff);for(let o=0,a=ff.length;o<a;o++){let c=ff[o];c.instanceId=r,c.object=this,t.push(c)}ff.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,id,ur));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mm=new N,Ub=new N,Nb=new Ht,ji=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mm.subVectors(i,t).cross(Ub.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nb.getNormalMatrix(e),s=this.coplanarPoint(Mm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_a=new cr,Fb=new qe(.5,.5),df=new N,Xc=class{constructor(e=new ji,t=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=or,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,p-m,w-_).normalize(),s[1].setComponents(l+o,d+u,p+m,w+_).normalize(),s[2].setComponents(l+a,d+h,p+x,w+v).normalize(),s[3].setComponents(l-a,d-h,p-x,w-v).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,p-g,w-y).normalize();else if(s[4].setComponents(l-c,d-f,p-g,w-y).normalize(),t===or)s[5].setComponents(l+c,d+f,p+g,w+y).normalize();else if(t===ou)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_a)}intersectsSprite(e){_a.center.set(0,0,0);let t=Fb.distanceTo(e.center);return _a.radius=.7071067811865476+t,_a.applyMatrix4(e.matrixWorld),this.intersectsSphere(_a)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(df.x=s.normal.x>0?e.max.x:e.min.x,df.y=s.normal.y>0?e.max.y:e.min.y,df.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(df)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qc=class extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ef=new N,Cf=new N,yv=new Ct,Ql=new Vo,pf=new cr,wm=new N,_v=new N,Rf=class extends Ei{constructor(e=new Sn,t=new qc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ef.fromBufferAttribute(t,s-1),Cf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ef.distanceTo(Cf);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pf.copy(i.boundingSphere),pf.applyMatrix4(s),pf.radius+=r,e.ray.intersectsSphere(pf)===!1)return;yv.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(yv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=u.getX(x),_=u.getX(x+1),v=mf(this,e,Ql,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=mf(this,e,Ql,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=mf(this,e,Ql,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=mf(this,e,Ql,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ef.fromBufferAttribute(a,s),Cf.fromBufferAttribute(a,r),t.distanceSqToSegment(Ef,Cf,wm,_v)>i)return;wm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wm);if(!(l<e.near||l>e.far))return{distance:l,point:_v.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Mv=new N,wv=new N,pu=class extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Mv.fromBufferAttribute(t,s),wv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Mv.distanceTo(wv);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends Fn{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Us=class extends Fn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ra=class extends Fn{constructor(e,t,i=Go,s,r,o,a=Qi,c=Qi,l,u=zc,h=1){if(u!==zc&&u!==jc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mu=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gu=class n extends Sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new qe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ia=class n extends Sn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function _(){let y=new N,w=new N,T=0,S=(t-e)/i;for(let A=0;A<=r;A++){let b=[],M=A/r,C=M*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,z=D*c+a,U=Math.sin(z),V=Math.cos(z);w.x=C*U,w.y=-M*i+g,w.z=C*V,h.push(w.x,w.y,w.z),y.set(U,S,V).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),b.push(m++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=x[b][A],C=x[b+1][A],I=x[b+1][A+1],D=x[b][A+1];(e>0||b!==0)&&(u.push(M,C,D),T+=3),(t>0||b!==r-1)&&(u.push(C,I,D),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let w=m,T=new qe,S=new N,A=0,b=y===!0?e:t,M=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let I=0;I<=s;I++){let z=I/s*c+a,U=Math.cos(z),V=Math.sin(z);S.x=b*V,S.y=g*M,S.z=b*U,h.push(S.x,S.y,S.z),f.push(0,M,0),T.x=U*.5+.5,T.y=V*.5*M+.5,d.push(T.x,T.y),m++}for(let I=0;I<s;I++){let D=w+I,z=C+I;y===!0?u.push(z,z+1,D):u.push(z+1,z,D),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ns=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new qe:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new Ct;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(en(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yc=class extends Ns{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new qe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},If=class extends Yc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var gf=new N,bm=new sg,Sm=new sg,Tm=new sg,us=class extends Ns{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(gf.subVectors(s[0],s[1]).add(s[0]),l=gf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),bm.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),Sm.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Tm.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(bm.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sm.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tm.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(bm.calc(c),Sm.calc(c),Tm.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bv(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function zb(n,e){let t=1-n;return t*t*e}function kb(n,e){return 2*(1-n)*n*e}function Ob(n,e){return n*n*e}function iu(n,e,t,i){return zb(n,e)+kb(n,t)+Ob(n,i)}function Bb(n,e){let t=1-n;return t*t*t*e}function Vb(n,e){let t=1-n;return 3*t*t*n*e}function Hb(n,e){return 3*(1-n)*n*n*e}function Gb(n,e){return n*n*n*e}function su(n,e,t,i,s){return Bb(n,e)+Vb(n,t)+Hb(n,i)+Gb(n,s)}var xu=class extends Ns{constructor(e=new qe,t=new qe,i=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(su(e,s.x,r.x,o.x,a.x),su(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pf=class extends Ns{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(su(e,s.x,r.x,o.x,a.x),su(e,s.y,r.y,o.y,a.y),su(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends Ns{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lf=class extends Ns{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends Ns{constructor(e=new qe,t=new qe,i=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(iu(e,s.x,r.x,o.x),iu(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends Ns{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(iu(e,s.x,r.x,o.x),iu(e,s.y,r.y,o.y),iu(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends Ns{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(bv(a,c.x,l.x,u.x,h.x),bv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new qe().fromArray(s))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:If,CatmullRomCurve3:us,CubicBezierCurve:xu,CubicBezierCurve3:Pf,EllipseCurve:Yc,LineCurve:vu,LineCurve3:Lf,QuadraticBezierCurve:yu,QuadraticBezierCurve3:_u,SplineCurve:Mu}),Uf=class extends Ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Df[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Df[s.type]().fromJSON(s))}return this}},wu=class extends Uf{constructor(e){super(),this.type="Path",this.currentPoint=new qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vu(this.currentPoint.clone(),new qe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new yu(this.currentPoint.clone(),new qe(e,t),new qe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new xu(this.currentPoint.clone(),new qe(e,t),new qe(i,s),new qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Yc(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class extends wu{constructor(e){super(e),this.uuid=Xo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wu().fromJSON(s))}return this}};function Wb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=w1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=$b(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return bu(r,o,t,a,c,l,0),o}function w1(n,e,t,i,s){let r;if(s===oS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Sv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Sv(o/i|0,n[o],n[o+1],r);return r&&Zc(r,r.next)&&(Tu(r),r=r.next),r}function Pa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zc(t,t.next)||jn(t.prev,t,t.next)===0)){if(Tu(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function bu(n,e,t,i,s,r,o){if(!n)return;!o&&r&&eS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?qb(n,i,s,r):Xb(n)){e.push(c.i,n.i,l.i),Tu(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Yb(Pa(n),e),bu(n,e,t,i,s,r,2)):o===2&&Zb(n,e,t,i,s,r):bu(Pa(n),e,t,i,s,r,1);break}}}function Xb(n){let e=n.prev,t=n,i=n.next;if(jn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&eu(s,a,r,c,o,l,m.x,m.y)&&jn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qb(n,e,t,i){let s=n.prev,r=n,o=n.next;if(jn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=Lm(d,m,e,t,i),_=Lm(x,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eu(a,u,c,h,l,f,v.x,v.y)&&jn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&eu(a,u,c,h,l,f,y.x,y.y)&&jn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eu(a,u,c,h,l,f,v.x,v.y)&&jn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&eu(a,u,c,h,l,f,y.x,y.y)&&jn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Zc(i,s)&&S1(i,t,t.next,s)&&Su(i,s)&&Su(s,i)&&(e.push(i.i,t.i,s.i),Tu(t),Tu(t.next),t=n=s),t=t.next}while(t!==n);return Pa(t)}function Zb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iS(o,a)){let c=T1(o,a);o=Pa(o,o.next),c=Pa(c,c.next),bu(o,e,t,i,s,r,0),bu(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $b(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=w1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(nS(l))}s.sort(Jb);for(let r=0;r<s.length;r++)t=Kb(s[r],t);return t}function Jb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kb(n,e){let t=jb(n,e);if(!t)return e;let i=T1(t,n);return Pa(i,i.next),Pa(t,t.next)}function jb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Zc(n,t))return t;do{if(Zc(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&b1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Su(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Qb(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Qb(n,e){return jn(n.prev,n,e.prev)<0&&jn(e.next,n,n.next)<0}function eS(n,e,t,i){let s=n;do s.z===0&&(s.z=Lm(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tS(s)}function tS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Lm(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function b1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function eu(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&b1(n,e,t,i,s,r,o,a)}function iS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sS(n,e)&&(Su(n,e)&&Su(e,n)&&rS(n,e)&&(jn(n.prev,n,e.prev)||jn(n,e.prev,e))||Zc(n,e)&&jn(n.prev,n,n.next)>0&&jn(e.prev,e,e.next)>0)}function jn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zc(n,e){return n.x===e.x&&n.y===e.y}function S1(n,e,t,i){let s=vf(jn(n,e,t)),r=vf(jn(n,e,i)),o=vf(jn(t,i,n)),a=vf(jn(t,i,e));return!!(s!==r&&o!==a||s===0&&xf(n,t,e)||r===0&&xf(n,i,e)||o===0&&xf(t,n,i)||a===0&&xf(t,e,i))}function xf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vf(n){return n>0?1:n<0?-1:0}function sS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&S1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Su(n,e){return jn(n.prev,n,n.next)<0?jn(n,e,n.next)>=0&&jn(n,n.prev,e)>=0:jn(n,e,n.prev)<0||jn(n,n.next,e)<0}function rS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function T1(n,e){let t=Dm(n.i,n.x,n.y),i=Dm(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Sv(n,e,t,i){let s=Dm(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tu(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Um=class{static triangulate(e,t,i=2){return Wb(e,t,i)}},wa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Tv(e),Av(i,e);let o=e.length;t.forEach(Tv);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Av(i,t[c]);let a=Um.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Av(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var La=class n extends Sn{constructor(e=new Ho([new qe(.5,.5),new qe(-.5,.5),new qe(-.5,-.5),new qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:aS,v,y=!1,w,T,S,A;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,w=p.computeFrenetFrames(u,!1),T=new N,S=new N,A=new N),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(l),M=b.shape,C=b.holes;if(!wa.isClockWise(M)){M=M.reverse();for(let Me=0,be=C.length;Me<be;Me++){let pe=C[Me];wa.isClockWise(pe)&&(C[Me]=pe.reverse())}}function D(Me){let pe=10000000000000001e-36,ue=Me[0];for(let Le=1;Le<=Me.length;Le++){let Ee=Le%Me.length,Oe=Me[Ee],vt=Oe.x-ue.x,pt=Oe.y-ue.y,P=vt*vt+pt*pt,E=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ue.x),Math.abs(ue.y)),Q=pe*E*E;if(P<=Q){Me.splice(Ee,1),Le--;continue}ue=Oe}}D(M),C.forEach(D);let z=C.length,U=M;for(let Me=0;Me<z;Me++){let be=C[Me];M=M.concat(be)}function V(Me,be,pe){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(be,pe)}let te=M.length;function G(Me,be,pe){let ue,Le,Ee,Oe=Me.x-be.x,vt=Me.y-be.y,pt=pe.x-Me.x,P=pe.y-Me.y,E=Oe*Oe+vt*vt,Q=Oe*P-vt*pt;if(Math.abs(Q)>Number.EPSILON){let fe=Math.sqrt(E),Ie=Math.sqrt(pt*pt+P*P),me=be.x-vt/fe,it=be.y+Oe/fe,ze=pe.x-P/Ie,lt=pe.y+pt/Ie,st=((ze-me)*P-(lt-it)*pt)/(Oe*P-vt*pt);ue=me+Oe*st-Me.x,Le=it+vt*st-Me.y;let De=ue*ue+Le*Le;if(De<=2)return new qe(ue,Le);Ee=Math.sqrt(De/2)}else{let fe=!1;Oe>Number.EPSILON?pt>Number.EPSILON&&(fe=!0):Oe<-Number.EPSILON?pt<-Number.EPSILON&&(fe=!0):Math.sign(vt)===Math.sign(P)&&(fe=!0),fe?(ue=-vt,Le=Oe,Ee=Math.sqrt(E)):(ue=Oe,Le=vt,Ee=Math.sqrt(E/2))}return new qe(ue/Ee,Le/Ee)}let de=[];for(let Me=0,be=U.length,pe=be-1,ue=Me+1;Me<be;Me++,pe++,ue++)pe===be&&(pe=0),ue===be&&(ue=0),de[Me]=G(U[Me],U[pe],U[ue]);let we=[],se,ge=de.concat();for(let Me=0,be=z;Me<be;Me++){let pe=C[Me];se=[];for(let ue=0,Le=pe.length,Ee=Le-1,Oe=ue+1;ue<Le;ue++,Ee++,Oe++)Ee===Le&&(Ee=0),Oe===Le&&(Oe=0),se[ue]=G(pe[ue],pe[Ee],pe[Oe]);we.push(se),ge=ge.concat(se)}let ne;if(g===0)ne=wa.triangulateShape(U,C);else{let Me=[],be=[];for(let pe=0;pe<g;pe++){let ue=pe/g,Le=d*Math.cos(ue*Math.PI/2),Ee=m*Math.sin(ue*Math.PI/2)+x;for(let Oe=0,vt=U.length;Oe<vt;Oe++){let pt=V(U[Oe],de[Oe],Ee);le(pt.x,pt.y,-Le),ue===0&&Me.push(pt)}for(let Oe=0,vt=z;Oe<vt;Oe++){let pt=C[Oe];se=we[Oe];let P=[];for(let E=0,Q=pt.length;E<Q;E++){let fe=V(pt[E],se[E],Ee);le(fe.x,fe.y,-Le),ue===0&&P.push(fe)}ue===0&&be.push(P)}}ne=wa.triangulateShape(Me,be)}let he=ne.length,H=m+x;for(let Me=0;Me<te;Me++){let be=f?V(M[Me],ge[Me],H):M[Me];y?(S.copy(w.normals[0]).multiplyScalar(be.x),T.copy(w.binormals[0]).multiplyScalar(be.y),A.copy(v[0]).add(S).add(T),le(A.x,A.y,A.z)):le(be.x,be.y,0)}for(let Me=1;Me<=u;Me++)for(let be=0;be<te;be++){let pe=f?V(M[be],ge[be],H):M[be];y?(S.copy(w.normals[Me]).multiplyScalar(pe.x),T.copy(w.binormals[Me]).multiplyScalar(pe.y),A.copy(v[Me]).add(S).add(T),le(A.x,A.y,A.z)):le(pe.x,pe.y,h/u*Me)}for(let Me=g-1;Me>=0;Me--){let be=Me/g,pe=d*Math.cos(be*Math.PI/2),ue=m*Math.sin(be*Math.PI/2)+x;for(let Le=0,Ee=U.length;Le<Ee;Le++){let Oe=V(U[Le],de[Le],ue);le(Oe.x,Oe.y,h+pe)}for(let Le=0,Ee=C.length;Le<Ee;Le++){let Oe=C[Le];se=we[Le];for(let vt=0,pt=Oe.length;vt<pt;vt++){let P=V(Oe[vt],se[vt],ue);y?le(P.x,P.y+v[u-1].y,v[u-1].x+pe):le(P.x,P.y,h+pe)}}}F(),k();function F(){let Me=s.length/3;if(f){let be=0,pe=te*be;for(let ue=0;ue<he;ue++){let Le=ne[ue];ve(Le[2]+pe,Le[1]+pe,Le[0]+pe)}be=u+g*2,pe=te*be;for(let ue=0;ue<he;ue++){let Le=ne[ue];ve(Le[0]+pe,Le[1]+pe,Le[2]+pe)}}else{for(let be=0;be<he;be++){let pe=ne[be];ve(pe[2],pe[1],pe[0])}for(let be=0;be<he;be++){let pe=ne[be];ve(pe[0]+te*u,pe[1]+te*u,pe[2]+te*u)}}i.addGroup(Me,s.length/3-Me,0)}function k(){let Me=s.length/3,be=0;Z(U,be),be+=U.length;for(let pe=0,ue=C.length;pe<ue;pe++){let Le=C[pe];Z(Le,be),be+=Le.length}i.addGroup(Me,s.length/3-Me,1)}function Z(Me,be){let pe=Me.length;for(;--pe>=0;){let ue=pe,Le=pe-1;Le<0&&(Le=Me.length-1);for(let Ee=0,Oe=u+g*2;Ee<Oe;Ee++){let vt=te*Ee,pt=te*(Ee+1),P=be+ue+vt,E=be+Le+vt,Q=be+Le+pt,fe=be+ue+pt;Re(P,E,Q,fe)}}}function le(Me,be,pe){c.push(Me),c.push(be),c.push(pe)}function ve(Me,be,pe){Qe(Me),Qe(be),Qe(pe);let ue=s.length/3,Le=_.generateTopUV(i,s,ue-3,ue-2,ue-1);L(Le[0]),L(Le[1]),L(Le[2])}function Re(Me,be,pe,ue){Qe(Me),Qe(be),Qe(ue),Qe(be),Qe(pe),Qe(ue);let Le=s.length/3,Ee=_.generateSideWallUV(i,s,Le-6,Le-3,Le-2,Le-1);L(Ee[0]),L(Ee[1]),L(Ee[3]),L(Ee[1]),L(Ee[2]),L(Ee[3])}function Qe(Me){s.push(c[Me*3+0]),s.push(c[Me*3+1]),s.push(c[Me*3+2])}function L(Me){r.push(Me.x),r.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return cS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Df[s.type]().fromJSON(s)),new n(i,e.options)}},aS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new qe(r,o),new qe(a,c),new qe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new qe(o,1-c),new qe(l,1-h),new qe(f,1-m),new qe(x,1-p)]:[new qe(a,1-c),new qe(u,1-h),new qe(d,1-m),new qe(g,1-p)]}};function cS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mn=class n extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),w=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Au=class n extends Sn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new N,m=new qe;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,v=_,y=_+i+1,w=_+i+2,T=_+1;a.push(v,y,T),a.push(y,w,T)}}this.setIndex(a),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Eu=class n extends Sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],w=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cu=class n extends Sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(c,3)),this.setAttribute("uv",new tn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kr=class n extends Sn{constructor(e=new _u(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new qe,u=new N,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),p()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],w=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,A=Math.sin(S),b=-Math.cos(S);c.x=b*y.x+A*w.x,c.y=b*y.y+A*w.y,c.z=b*y.z+A*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let w=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,A=(s+1)*(v-1)+y;m.push(w,T,A),m.push(T,S,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Df[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var fn=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jm,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ru=class extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nf=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ff=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yf(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ev(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function A1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Da=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zf=class extends Da{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Em,endingEnd:Em}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cm:r=e,a=2*t-i;break;case Rm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cm:o=e,c=2*i-t;break;case Rm:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+_*o[l+w]+v*o[c+w]+y*o[h+w];return r}},kf=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Of=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ms=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yf(t,this.TimeBufferType),this.values=yf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yf(e.times,Array),values:yf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case _f:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return _f}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&lS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_f,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ms.prototype.ValueTypeName="";Ms.prototype.TimeBufferType=Float32Array;Ms.prototype.ValueBufferType=Float32Array;Ms.prototype.DefaultInterpolation=kc;var jr=class extends Ms{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ta;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};Iu.prototype.ValueTypeName="color";var Qr=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};Qr.prototype.ValueTypeName="number";var Bf=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Ms{constructor(e,t,i){super(e,t,i)}};to.prototype.ValueTypeName="string";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=Ta;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};no.prototype.ValueTypeName="vector";var Pu=class{constructor(e="",t=-1,i=[],s=c1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Xo(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(fS(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Ms.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=uS(c);c=Ev(c,1,u),l=Ev(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];A1(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Qr(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(no,d+".position",f,"pos",s),i(eo,d+".quaternion",f,"rot",s),i(no,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qr;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return Iu;case"quaternion":return eo;case"bool":case"boolean":return jr;case"string":return to}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function fS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hS(n.type);if(n.times===void 0){let t=[],i=[];A1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Vf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},E1=new Vf,Hf=class{constructor(e){this.manager=e!==void 0?e:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lu=class extends Ei{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends Lu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Am=new Ct,Cv=new N,Rv=new N,Nm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=lr,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xc,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Cv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cv),Rv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rv),t.updateMatrixWorld(),Am.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Am,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Am)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Na=class extends hu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fm=class extends Nm{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Lu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new Fm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gf=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rg="\\[\\]\\.:\\/",dS=new RegExp("["+rg+"]","g"),og="[^"+rg+"]",pS="[^"+rg.replace("\\.","")+"]",mS=/((?:WC+[\/:])*)/.source.replace("WC",og),gS=/(WCOD+)?/.source.replace("WCOD",pS),xS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",og),vS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",og),yS=new RegExp("^"+mS+gS+xS+vS+"$"),_S=["material","materials","bones","map"],zm=class{constructor(e,t,i){let s=i||bn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dS,"")}static parseTrackName(e){let t=yS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_S.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=zm;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uI=new Float32Array(1);var Iv=new Ct,Du=class{constructor(e,t,i=0,s=1/0){this.ray=new Vo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Iv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iv),this}intersectObject(e,t=!0,i=[]){return km(e,this,i,t),i.sort(Pv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)km(e[s],this,i,t);return i.sort(Pv),i}};function Pv(n,e){return n.distance-e.distance}function km(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)km(r[o],e,t,!0)}}function ag(n,e,t,i){let s=MS(i);switch(t){case $m:return n*e;case id:return n*e/s.components*s.byteLength;case sd:return n*e/s.components*s.byteLength;case Km:return n*e*2/s.components*s.byteLength;case rd:return n*e*2/s.components*s.byteLength;case Jm:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case od:return n*e*4/s.components*s.byteLength;case Fu:case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ku:case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:case ud:return Math.max(n,16)*Math.max(e,8)/4;case ad:case ld:return Math.max(n,8)*Math.max(e,8)/2;case hd:case fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ad:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cd:case Rd:case Id:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function MS(n){switch(n){case lr:case Xm:return{byteLength:1,components:1};case Jc:case qm:case Wo:return{byteLength:2,components:1};case td:case nd:return{byteLength:2,components:4};case Go:case ed:case ur:return{byteLength:4,components:1};case Ym:case Zm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function K1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ES(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var CS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,IS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,US=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,NS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,VS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,HS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,WS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$S=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,KS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,QS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,e2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s2="gl_FragColor = linearToOutputTexel( gl_FragColor );",r2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,l2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,h2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,A2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,W2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,uT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_T=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,MT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ST=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,AT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ET=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,UT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,NT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,FT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,BT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,HT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ZT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$T=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:CS,alphahash_pars_fragment:RS,alphamap_fragment:IS,alphamap_pars_fragment:PS,alphatest_fragment:LS,alphatest_pars_fragment:DS,aomap_fragment:US,aomap_pars_fragment:NS,batching_pars_vertex:FS,batching_vertex:zS,begin_vertex:kS,beginnormal_vertex:OS,bsdfs:BS,iridescence_fragment:VS,bumpmap_pars_fragment:HS,clipping_planes_fragment:GS,clipping_planes_pars_fragment:WS,clipping_planes_pars_vertex:XS,clipping_planes_vertex:qS,color_fragment:YS,color_pars_fragment:ZS,color_pars_vertex:$S,color_vertex:JS,common:KS,cube_uv_reflection_fragment:jS,defaultnormal_vertex:QS,displacementmap_pars_vertex:e2,displacementmap_vertex:t2,emissivemap_fragment:n2,emissivemap_pars_fragment:i2,colorspace_fragment:s2,colorspace_pars_fragment:r2,envmap_fragment:o2,envmap_common_pars_fragment:a2,envmap_pars_fragment:c2,envmap_pars_vertex:l2,envmap_physical_pars_fragment:_2,envmap_vertex:u2,fog_vertex:h2,fog_pars_vertex:f2,fog_fragment:d2,fog_pars_fragment:p2,gradientmap_pars_fragment:m2,lightmap_pars_fragment:g2,lights_lambert_fragment:x2,lights_lambert_pars_fragment:v2,lights_pars_begin:y2,lights_toon_fragment:M2,lights_toon_pars_fragment:w2,lights_phong_fragment:b2,lights_phong_pars_fragment:S2,lights_physical_fragment:T2,lights_physical_pars_fragment:A2,lights_fragment_begin:E2,lights_fragment_maps:C2,lights_fragment_end:R2,logdepthbuf_fragment:I2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:L2,logdepthbuf_vertex:D2,map_fragment:U2,map_pars_fragment:N2,map_particle_fragment:F2,map_particle_pars_fragment:z2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:O2,morphinstance_vertex:B2,morphcolor_vertex:V2,morphnormal_vertex:H2,morphtarget_pars_vertex:G2,morphtarget_vertex:W2,normal_fragment_begin:X2,normal_fragment_maps:q2,normal_pars_fragment:Y2,normal_pars_vertex:Z2,normal_vertex:$2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:K2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:Q2,iridescence_pars_fragment:eT,opaque_fragment:tT,packing:nT,premultiplied_alpha_fragment:iT,project_vertex:sT,dithering_fragment:rT,dithering_pars_fragment:oT,roughnessmap_fragment:aT,roughnessmap_pars_fragment:cT,shadowmap_pars_fragment:lT,shadowmap_pars_vertex:uT,shadowmap_vertex:hT,shadowmask_pars_fragment:fT,skinbase_vertex:dT,skinning_pars_vertex:pT,skinning_vertex:mT,skinnormal_vertex:gT,specularmap_fragment:xT,specularmap_pars_fragment:vT,tonemapping_fragment:yT,tonemapping_pars_fragment:_T,transmission_fragment:MT,transmission_pars_fragment:wT,uv_pars_fragment:bT,uv_pars_vertex:ST,uv_vertex:TT,worldpos_vertex:AT,background_vert:ET,background_frag:CT,backgroundCube_vert:RT,backgroundCube_frag:IT,cube_vert:PT,cube_frag:LT,depth_vert:DT,depth_frag:UT,distanceRGBA_vert:NT,distanceRGBA_frag:FT,equirect_vert:zT,equirect_frag:kT,linedashed_vert:OT,linedashed_frag:BT,meshbasic_vert:VT,meshbasic_frag:HT,meshlambert_vert:GT,meshlambert_frag:WT,meshmatcap_vert:XT,meshmatcap_frag:qT,meshnormal_vert:YT,meshnormal_frag:ZT,meshphong_vert:$T,meshphong_frag:JT,meshphysical_vert:KT,meshphysical_frag:jT,meshtoon_vert:QT,meshtoon_frag:eA,points_vert:tA,points_frag:nA,shadow_vert:iA,shadow_frag:sA,sprite_vert:rA,sprite_frag:oA},ct={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Tr={basic:{uniforms:ns([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ns([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new rt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ns([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ns([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ns([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new rt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ns([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ns([ct.points,ct.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ns([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ns([ct.common,ct.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ns([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ns([ct.sprite,ct.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ns([ct.common,ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ns([ct.lights,ct.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Tr.physical={uniforms:ns([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fd={r:0,b:0,g:0},Ha=new es,aA=new Ct;function cA(n,e,t,i,s,r,o){let a=new rt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=m(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===Nu)?(u===void 0&&(u=new kt(new Ci(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Va(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ha.copy(y.backgroundRotation),Ha.x*=-1,Ha.y*=-1,Ha.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ha.y*=-1,Ha.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aA.makeRotationFromEuler(Ha)),u.material.toneMapped=dn.getTransfer(w.colorSpace)!==An,(h!==w||f!==w.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new kt(new Mn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Va(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dn.getTransfer(w.colorSpace)!==An,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Fd,ig(n)),i.buffers.color.setClear(Fd.r,Fd.g,Fd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function lA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,I,D,z){let U=!1,V=h(D,I,C);r!==V&&(r=V,l(r.object)),U=d(M,D,I,z),U&&m(M,D,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(M,C,I,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,C,I){let D=I.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let U=z[C.id];U===void 0&&(U={},z[C.id]=U);let V=U[D];return V===void 0&&(V=f(c()),U[D]=V),V}function f(M){let C=[],I=[],D=[];for(let z=0;z<t;z++)C[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,C,I,D){let z=r.attributes,U=C.attributes,V=0,te=I.getAttributes();for(let G in te)if(te[G].location>=0){let we=z[G],se=U[G];if(se===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),we===void 0||we.attribute!==se||se&&we.data!==se.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(M,C,I,D){let z={},U=C.attributes,V=0,te=I.getAttributes();for(let G in te)if(te[G].location>=0){let we=U[G];we===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(we=M.instanceColor));let se={};se.attribute=we,we&&we.data&&(se.data=we.data),z[G]=se,V++}r.attributes=z,r.attributesNum=V,r.index=D}function x(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),z[M]!==C&&(n.vertexAttribDivisor(M,C),z[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==M[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(M,C,I,D,z,U,V){V===!0?n.vertexAttribIPointer(M,C,I,z,U):n.vertexAttribPointer(M,C,I,D,z,U)}function y(M,C,I,D){x();let z=D.attributes,U=I.getAttributes(),V=C.defaultAttributeValues;for(let te in U){let G=U[te];if(G.location>=0){let de=z[te];if(de===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let we=de.normalized,se=de.itemSize,ge=e.get(de);if(ge===void 0)continue;let ne=ge.buffer,he=ge.type,H=ge.bytesPerElement,F=he===n.INT||he===n.UNSIGNED_INT||de.gpuType===ed;if(de.isInterleavedBufferAttribute){let k=de.data,Z=k.stride,le=de.offset;if(k.isInstancedInterleavedBuffer){for(let ve=0;ve<G.locationSize;ve++)p(G.location+ve,k.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ve=0;ve<G.locationSize;ve++)g(G.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ve=0;ve<G.locationSize;ve++)v(G.location+ve,se/G.locationSize,he,we,Z*H,(le+se/G.locationSize*ve)*H,F)}else{if(de.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)p(G.location+k,de.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let k=0;k<G.locationSize;k++)g(G.location+k);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let k=0;k<G.locationSize;k++)v(G.location+k,se/G.locationSize,he,we,se*H,se/G.locationSize*k*H,F)}}else if(V!==void 0){let we=V[te];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(G.location,we);break;case 3:n.vertexAttrib3fv(G.location,we);break;case 4:n.vertexAttrib4fv(G.location,we);break;default:n.vertexAttrib1fv(G.location,we)}}}}_()}function w(){A();for(let M in i){let C=i[M];for(let I in C){let D=C[I];for(let z in D)u(D[z].object),delete D[z];delete C[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let I in C){let D=C[I];for(let z in D)u(D[z].object),delete D[z];delete C[I]}delete i[M.id]}function S(M){for(let C in i){let I=i[C];if(I[M.id]===void 0)continue;let D=I[M.id];for(let z in D)u(D[z].object),delete D[z];delete I[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function uA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ts&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==lr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ur&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function fA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ji,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(m,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function dA(n){let e=new WeakMap;function t(o,a){return a===Kf?o.mapping=Fa:a===jf&&(o.mapping=za),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kf||a===jf)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Af(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var el=4,C1=[.125,.215,.35,.446,.526,.582],Xa=20,cg=new Na,R1=new rt,lg=null,ug=0,hg=0,fg=!1,Wa=(1+Math.sqrt(5))/2,Qc=1/Wa,I1=[new N(-Wa,Qc,0),new N(Wa,Qc,0),new N(-Qc,0,Wa),new N(Qc,0,Wa),new N(0,Wa,-Qc),new N(0,Wa,Qc),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pA=new N,Od=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pA}=r;lg=this._renderer.getRenderTarget(),ug=this._renderer.getActiveCubeFace(),hg=this._renderer.getActiveMipmapLevel(),fg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lg,ug,hg),this._renderer.xr.enabled=fg,e.scissorTest=!1,zd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fa||e.mapping===za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lg=this._renderer.getRenderTarget(),ug=this._renderer.getActiveCubeFace(),hg=this._renderer.getActiveMipmapLevel(),fg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Wo,format:ts,colorSpace:Aa,depthBuffer:!1},s=P1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mA(r)),this._blurMaterial=gA(r,e,t)}return s}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,cg)}_sceneToCubeUV(e,t,i,s,r){let c=new ni(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(R1),h.toneMapping=ro,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ea({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),g=new kt(new Ci,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(R1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;zd(s,y*w,v>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fa||e.mapping===za;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;zd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,cg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=I1[(s-r-1)%I1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new kt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xa-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Xa;g>Xa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xa}`);let p=[],_=0;for(let S=0;S<Xa;++S){let A=S/x,b=Math.exp(-A*A/2);p.push(b),S===0?_+=b:S<g&&(_+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],w=3*y*(s>v-el?s-v+el:0),T=4*(this._cubeSize-y);zd(t,w,T,3*y,2*y),c.setRenderTarget(t),c.render(h,cg)}};function mA(n){let e=[],t=[],i=[],s=n,r=n-el+1+C1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-el?c=C1[o-n+el-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,b=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(b,x*m*T),v.set(f,g*m*T);let M=[T,T,T,T,T,T];y.set(M,p*m*T)}let w=new Sn;w.setAttribute("position",new Xt(_,x)),w.setAttribute("uv",new Xt(v,g)),w.setAttribute("faceIndex",new Xt(y,p)),e.push(w),s>el&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function P1(n,e,t){let i=new ys(n,e,t);return i.texture.mapping=Nu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gA(n,e,t){let i=new Float32Array(Xa),s=new N(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Xa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:so,depthTest:!1,depthWrite:!1})}function L1(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:so,depthTest:!1,depthWrite:!1})}function D1(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:so,depthTest:!1,depthWrite:!1})}function bg(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Kf||c===jf,u=c===Fa||c===za;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Bc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],T=_[v+1],S=_[v+2];f.push(w,T,T,S,S,w)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,T=v+1,S=v+2;f.push(w,T,T,S,S,w)}}else return;let g=new(ng(f)?uu:lu)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function _A(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function MA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wA(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*h),S=new cu(T,y,w,h);S.type=ur,S.needsUpdate=!0;let A=v*4;for(let M=0;M<h;M++){let C=g[M],I=p[M],D=_[M],z=y*w*4*M;for(let U=0;U<C.count;U++){let V=U*A;d===!0&&(s.fromBufferAttribute(C,U),T[z+V+0]=s.x,T[z+V+1]=s.y,T[z+V+2]=s.z,T[z+V+3]=0),m===!0&&(s.fromBufferAttribute(I,U),T[z+V+4]=s.x,T[z+V+5]=s.y,T[z+V+6]=s.z,T[z+V+7]=0),x===!0&&(s.fromBufferAttribute(D,U),T[z+V+8]=s.x,T[z+V+9]=s.y,T[z+V+10]=s.z,T[z+V+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new qe(y,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function bA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var j1=new Fn,U1=new Ra(1,1),Q1=new cu,ey=new Sf,ty=new fu,N1=[],F1=[],z1=new Float32Array(16),k1=new Float32Array(9),O1=new Float32Array(4);function il(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=N1[s];if(r===void 0&&(r=new Float32Array(s),N1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ri(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ii(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bd(n,e){let t=F1[e];t===void 0&&(t=new Int32Array(e),F1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function TA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2fv(this.addr,e),Ii(t,e)}}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ri(t,e))return;n.uniform3fv(this.addr,e),Ii(t,e)}}function EA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4fv(this.addr,e),Ii(t,e)}}function CA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;O1.set(i),n.uniformMatrix2fv(this.addr,!1,O1),Ii(t,i)}}function RA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;k1.set(i),n.uniformMatrix3fv(this.addr,!1,k1),Ii(t,i)}}function IA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;z1.set(i),n.uniformMatrix4fv(this.addr,!1,z1),Ii(t,i)}}function PA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2iv(this.addr,e),Ii(t,e)}}function DA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3iv(this.addr,e),Ii(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4iv(this.addr,e),Ii(t,e)}}function NA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function FA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2uiv(this.addr,e),Ii(t,e)}}function zA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3uiv(this.addr,e),Ii(t,e)}}function kA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4uiv(this.addr,e),Ii(t,e)}}function OA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(U1.compareFunction=Qm,r=U1):r=j1,t.setTexture2D(e||r,s)}function BA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ey,s)}function VA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ty,s)}function HA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Q1,s)}function GA(n){switch(n){case 5126:return SA;case 35664:return TA;case 35665:return AA;case 35666:return EA;case 35674:return CA;case 35675:return RA;case 35676:return IA;case 5124:case 35670:return PA;case 35667:case 35671:return LA;case 35668:case 35672:return DA;case 35669:case 35673:return UA;case 5125:return NA;case 36294:return FA;case 36295:return zA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return HA}}function WA(n,e){n.uniform1fv(this.addr,e)}function XA(n,e){let t=il(e,this.size,2);n.uniform2fv(this.addr,t)}function qA(n,e){let t=il(e,this.size,3);n.uniform3fv(this.addr,t)}function YA(n,e){let t=il(e,this.size,4);n.uniform4fv(this.addr,t)}function ZA(n,e){let t=il(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $A(n,e){let t=il(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JA(n,e){let t=il(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KA(n,e){n.uniform1iv(this.addr,e)}function jA(n,e){n.uniform2iv(this.addr,e)}function QA(n,e){n.uniform3iv(this.addr,e)}function eE(n,e){n.uniform4iv(this.addr,e)}function tE(n,e){n.uniform1uiv(this.addr,e)}function nE(n,e){n.uniform2uiv(this.addr,e)}function iE(n,e){n.uniform3uiv(this.addr,e)}function sE(n,e){n.uniform4uiv(this.addr,e)}function rE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||j1,r[o])}function oE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ey,r[o])}function aE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ty,r[o])}function cE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Q1,r[o])}function lE(n){switch(n){case 5126:return WA;case 35664:return XA;case 35665:return qA;case 35666:return YA;case 35674:return ZA;case 35675:return $A;case 35676:return JA;case 5124:case 35670:return KA;case 35667:case 35671:return jA;case 35668:case 35672:return QA;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return rE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return cE}}var pg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=GA(t.type)}},mg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lE(t.type)}},gg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},dg=/(\w+)(\])?(\[|\.)?/g;function B1(n,e){n.seq.push(e),n.map[e.id]=e}function uE(n,e,t){let i=n.name,s=i.length;for(dg.lastIndex=0;;){let r=dg.exec(i),o=dg.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){B1(t,l===void 0?new pg(a,n,e):new mg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new gg(a),B1(t,h)),t=h}}}var tl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function V1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hE=37297,fE=0;function dE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var H1=new Ht;function pE(n){dn._getMatrix(H1,dn.workingColorSpace,n);let e=`mat3( ${H1.elements.map(t=>t.toFixed(4))} )`;switch(dn.getTransfer(n)){case ru:return[e,"LinearTransferOETF"];case An:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function G1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dE(n.getShaderSource(e),a)}else return r}function mE(n,e){let t=pE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gE(n,e){let t;switch(e){case t1:t="Linear";break;case n1:t="Reinhard";break;case i1:t="Cineon";break;case s1:t="ACESFilmic";break;case o1:t="AgX";break;case a1:t="Neutral";break;case r1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kd=new N;function xE(){dn.getLuminanceCoefficients(kd);let n=kd.x.toFixed(4),e=kd.y.toFixed(4),t=kd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bu).join(`
`)}function yE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _E(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bu(n){return n!==""}function W1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function X1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ME=/^[ \t]*#include +<([\w\d./]+)>/gm;function xg(n){return n.replace(ME,bE)}var wE=new Map;function bE(n,e){let t=$t[e];if(t===void 0){let i=wE.get(e);if(i!==void 0)t=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xg(t)}var SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q1(n){return n.replace(SE,TE)}function TE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function AE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function EE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fa:case za:e="ENVMAP_TYPE_CUBE";break;case Nu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===za&&(e="ENVMAP_MODE_REFRACTION"),e}function RE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gm:e="ENVMAP_BLENDING_MULTIPLY";break;case Qv:e="ENVMAP_BLENDING_MIX";break;case e1:e="ENVMAP_BLENDING_ADD";break}return e}function IE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function PE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=AE(t),l=EE(t),u=CE(t),h=RE(t),f=IE(t),d=vE(t),m=yE(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bu).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bu).join(`
`),p.length>0&&(p+=`
`)):(g=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bu).join(`
`),p=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ro?"#define TONE_MAPPING":"",t.toneMapping!==ro?$t.tonemapping_pars_fragment:"",t.toneMapping!==ro?gE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,mE("linearToOutputTexel",t.outputColorSpace),xE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bu).join(`
`)),o=xg(o),o=W1(o,t),o=X1(o,t),a=xg(a),a=W1(a,t),a=X1(a,t),o=q1(o),a=q1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,w=V1(s,s.VERTEX_SHADER,v),T=V1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(T)||"",U=I.trim(),V=D.trim(),te=z.trim(),G=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,T);else{let we=G1(s,w,"vertex"),se=G1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+we+`
`+se)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||te==="")&&(de=!1);de&&(C.diagnostics={runnable:G,programLog:U,vertexShader:{log:V,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(w),s.deleteShader(T),A=new tl(s,x),b=_E(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,hE)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var LE=0,vg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yg(e),t.set(e,i)),i}},yg=class{constructor(e){this.id=LE++,this.code=e,this.usedTimes=0}};function DE(n,e,t,i,s,r,o){let a=new Hc,c=new vg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,I,D){let z=I.fog,U=D.geometry,V=b.isMeshStandardMaterial?I.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),G=te&&te.mapping===Nu?te.image.height:null,de=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let we=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=we!==void 0?we.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let ne,he,H,F;if(de){let _t=Tr[de];ne=_t.vertexShader,he=_t.fragmentShader}else ne=b.vertexShader,he=b.fragmentShader,c.update(b),H=c.getVertexShaderID(b),F=c.getFragmentShaderID(b);let k=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),le=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Re=!!b.map,Qe=!!b.matcap,L=!!te,Me=!!b.aoMap,be=!!b.lightMap,pe=!!b.bumpMap,ue=!!b.normalMap,Le=!!b.displacementMap,Ee=!!b.emissiveMap,Oe=!!b.metalnessMap,vt=!!b.roughnessMap,pt=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,Q=b.iridescence>0,fe=b.sheen>0,Ie=b.transmission>0,me=pt&&!!b.anisotropyMap,it=P&&!!b.clearcoatMap,ze=P&&!!b.clearcoatNormalMap,lt=P&&!!b.clearcoatRoughnessMap,st=Q&&!!b.iridescenceMap,De=Q&&!!b.iridescenceThicknessMap,Ge=fe&&!!b.sheenColorMap,$e=fe&&!!b.sheenRoughnessMap,Ke=!!b.specularMap,Ve=!!b.specularColorMap,et=!!b.specularIntensityMap,W=Ie&&!!b.transmissionMap,Te=Ie&&!!b.thicknessMap,Be=!!b.gradientMap,We=!!b.alphaMap,J=b.alphaTest>0,ie=!!b.alphaHash,Ce=!!b.extensions,ut=ro;b.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ut=n.toneMapping);let dt={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:he,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:le,instancingColor:le&&D.instanceColor!==null,instancingMorph:le&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Aa,alphaToCoverage:!!b.alphaToCoverage,map:Re,matcap:Qe,envMap:L,envMapMode:L&&te.mapping,envMapCubeUVHeight:G,aoMap:Me,lightMap:be,bumpMap:pe,normalMap:ue,displacementMap:f&&Le,emissiveMap:Ee,normalMapObjectSpace:ue&&b.normalMapType===h1,normalMapTangentSpace:ue&&b.normalMapType===jm,metalnessMap:Oe,roughnessMap:vt,anisotropy:pt,anisotropyMap:me,clearcoat:P,clearcoatMap:it,clearcoatNormalMap:ze,clearcoatRoughnessMap:lt,dispersion:E,iridescence:Q,iridescenceMap:st,iridescenceThicknessMap:De,sheen:fe,sheenColorMap:Ge,sheenRoughnessMap:$e,specularMap:Ke,specularColorMap:Ve,specularIntensityMap:et,transmission:Ie,transmissionMap:W,thicknessMap:Te,gradientMap:Be,opaque:b.transparent===!1&&b.blending===ba&&b.alphaToCoverage===!1,alphaMap:We,alphaTest:J,alphaHash:ie,combine:b.combine,mapUv:Re&&x(b.map.channel),aoMapUv:Me&&x(b.aoMap.channel),lightMapUv:be&&x(b.lightMap.channel),bumpMapUv:pe&&x(b.bumpMap.channel),normalMapUv:ue&&x(b.normalMap.channel),displacementMapUv:Le&&x(b.displacementMap.channel),emissiveMapUv:Ee&&x(b.emissiveMap.channel),metalnessMapUv:Oe&&x(b.metalnessMap.channel),roughnessMapUv:vt&&x(b.roughnessMap.channel),anisotropyMapUv:me&&x(b.anisotropyMap.channel),clearcoatMapUv:it&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(b.sheenRoughnessMap.channel),specularMapUv:Ke&&x(b.specularMap.channel),specularColorMapUv:Ve&&x(b.specularColorMap.channel),specularIntensityMapUv:et&&x(b.specularIntensityMap.channel),transmissionMapUv:W&&x(b.transmissionMap.channel),thicknessMapUv:Te&&x(b.thicknessMap.channel),alphaMapUv:We&&x(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ue||pt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Re||We),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Re&&b.map.isVideoTexture===!0&&dn.getTransfer(b.map.colorSpace)===An,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&dn.getTransfer(b.emissiveMap.colorSpace)===An,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===hi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ce&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=m[b.type],C;if(M){let I=Tr[M];C=Nd.clone(I.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let I=0,D=u.length;I<D;I++){let z=u[I];if(z.cacheKey===M){C=z,++C.usedTimes;break}}return C===void 0&&(C=new PE(n,M,b,r),u.push(C)),C}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function S(b){c.remove(b)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function UE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Z1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||NE),i.length>1&&i.sort(f||Z1),s.length>1&&s.sort(f||Z1)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function FE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $1,n.set(i,[o])):s>=r.length?(o=new $1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new rt};break;case"SpotLight":t={position:new N,direction:new N,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function kE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var OE=0;function BE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VE(n){let e=new zE,t=kE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new Ct,o=new Ct;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,w=0,T=0,S=0;l.sort(BE);for(let b=0,M=l.length;b<M;b++){let C=l[b],I=C.color,D=C.intensity,z=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*D,h+=I.g*D,f+=I.b*D;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],D);S++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=V,d++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(I).multiplyScalar(D),V.distance=z,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let te=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,te.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=te.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=U,y++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(I).multiplyScalar(D),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let te=C.shadow,G=t.get(C);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(D),V.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=S,i.version=OE++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function J1(n){let e=new VE(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function HE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new J1(n),e.set(s,[a])):r>=o.length?(a=new J1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var GE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function XE(n,e,t){let i=new Xc,s=new qe,r=new qe,o=new qt,a=new Nf({depthPacking:u1}),c=new Ff,l={},u=t.maxTextureSize,h={[vs]:hi,[hi]:vs,[un]:un},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:GE,fragmentShader:WE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Sn;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(T,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(so),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Sr&&this.type===Sr,z=p===Sr&&this.type!==Sr;for(let U=0,V=T.length;U<V;U++){let te=T[U],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let de=G.getFrameExtents();if(s.multiply(de),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,G.mapSize.y=r.y)),G.map===null||D===!0||z===!0){let se=this.type!==Sr?{minFilter:Qi,magFilter:Qi}:{};G.map!==null&&G.map.dispose(),G.map=new ys(s.x,s.y,se),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let we=G.getViewportCount();for(let se=0;se<we;se++){let ge=G.getViewport(se);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),I.viewport(o),G.updateMatrices(te,se),i=G.getFrustum(),y(S,A,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===Sr&&_(G,A),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,C)};function _(T,S){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ys(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,A,d,x,null)}function v(T,S,A,b){let M=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=M.uuid,D=S.uuid,z=l[I];z===void 0&&(z={},l[I]=z);let U=z[D];U===void 0&&(U=M.clone(),z[D]=U,S.addEventListener("dispose",w)),M=U}if(M.visible=S.visible,M.wireframe=S.wireframe,b===Sr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=A}return M}function y(T,S,A,b,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Sr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let D=e.update(T),z=T.material;if(Array.isArray(z)){let U=D.groups;for(let V=0,te=U.length;V<te;V++){let G=U[V],de=z[G.materialIndex];if(de&&de.visible){let we=v(T,de,b,M);T.onBeforeShadow(n,T,S,A,D,we,G),n.renderBufferDirect(A,null,D,we,T,G),T.onAfterShadow(n,T,S,A,D,we,G)}}}else if(z.visible){let U=v(T,z,b,M);T.onBeforeShadow(n,T,S,A,D,U,null),n.renderBufferDirect(A,null,D,U,T,null),T.onAfterShadow(n,T,S,A,D,U,null)}}let I=T.children;for(let D=0,z=I.length;D<z;D++)y(I[D],S,A,b,M)}function w(T){T.target.removeEventListener("dispose",w);for(let A in l){let b=l[A],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var qE={[Wf]:Xf,[qf]:$f,[Yf]:Jf,[Sa]:Zf,[Xf]:Wf,[$f]:qf,[Jf]:Yf,[Zf]:Sa};function YE(n,e){function t(){let W=!1,Te=new qt,Be=null,We=new qt(0,0,0,0);return{setMask:function(J){Be!==J&&!W&&(n.colorMask(J,J,J,J),Be=J)},setLocked:function(J){W=J},setClear:function(J,ie,Ce,ut,dt){dt===!0&&(J*=ut,ie*=ut,Ce*=ut),Te.set(J,ie,Ce,ut),We.equals(Te)===!1&&(n.clearColor(J,ie,Ce,ut),We.copy(Te))},reset:function(){W=!1,Be=null,We.set(-1,0,0,0)}}}function i(){let W=!1,Te=!1,Be=null,We=null,J=null;return{setReversed:function(ie){if(Te!==ie){let Ce=e.get("EXT_clip_control");ie?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Te=ie;let ut=J;J=null,this.setClear(ut)}},getReversed:function(){return Te},setTest:function(ie){ie?k(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(ie){Be!==ie&&!W&&(n.depthMask(ie),Be=ie)},setFunc:function(ie){if(Te&&(ie=qE[ie]),We!==ie){switch(ie){case Wf:n.depthFunc(n.NEVER);break;case Xf:n.depthFunc(n.ALWAYS);break;case qf:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case Yf:n.depthFunc(n.EQUAL);break;case Zf:n.depthFunc(n.GEQUAL);break;case $f:n.depthFunc(n.GREATER);break;case Jf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}We=ie}},setLocked:function(ie){W=ie},setClear:function(ie){J!==ie&&(Te&&(ie=1-ie),n.clearDepth(ie),J=ie)},reset:function(){W=!1,Be=null,We=null,J=null,Te=!1}}}function s(){let W=!1,Te=null,Be=null,We=null,J=null,ie=null,Ce=null,ut=null,dt=null;return{setTest:function(_t){W||(_t?k(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(_t){Te!==_t&&!W&&(n.stencilMask(_t),Te=_t)},setFunc:function(_t,Tt,At){(Be!==_t||We!==Tt||J!==At)&&(n.stencilFunc(_t,Tt,At),Be=_t,We=Tt,J=At)},setOp:function(_t,Tt,At){(ie!==_t||Ce!==Tt||ut!==At)&&(n.stencilOp(_t,Tt,At),ie=_t,Ce=Tt,ut=At)},setLocked:function(_t){W=_t},setClear:function(_t){dt!==_t&&(n.clearStencil(_t),dt=_t)},reset:function(){W=!1,Te=null,Be=null,We=null,J=null,ie=null,Ce=null,ut=null,dt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,w=null,T=null,S=new rt(0,0,0),A=0,b=!1,M=null,C=null,I=null,D=null,z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=te>=2);let de=null,we={},se=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),ne=new qt().fromArray(se),he=new qt().fromArray(ge);function H(W,Te,Be,We){let J=new Uint8Array(4),ie=n.createTexture();n.bindTexture(W,ie),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<Be;Ce++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,We,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(Te+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return ie}let F={};F[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(Sa),pe(!1),ue(Om),k(n.CULL_FACE),Me(so);function k(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function Z(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function le(W,Te){return h[W]!==Te?(n.bindFramebuffer(W,Te),h[W]=Te,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Te),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function ve(W,Te){let Be=d,We=!1;if(W){Be=f.get(Te),Be===void 0&&(Be=[],f.set(Te,Be));let J=W.textures;if(Be.length!==J.length||Be[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Ce=J.length;ie<Ce;ie++)Be[ie]=n.COLOR_ATTACHMENT0+ie;Be.length=J.length,We=!0}}else Be[0]!==n.BACK&&(Be[0]=n.BACK,We=!0);We&&n.drawBuffers(Be)}function Re(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let Qe={[ko]:n.FUNC_ADD,[Fv]:n.FUNC_SUBTRACT,[zv]:n.FUNC_REVERSE_SUBTRACT};Qe[kv]=n.MIN,Qe[Ov]=n.MAX;let L={[Bv]:n.ZERO,[Vv]:n.ONE,[Hv]:n.SRC_COLOR,[Mf]:n.SRC_ALPHA,[Zv]:n.SRC_ALPHA_SATURATE,[qv]:n.DST_COLOR,[Wv]:n.DST_ALPHA,[Gv]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[Yv]:n.ONE_MINUS_DST_COLOR,[Xv]:n.ONE_MINUS_DST_ALPHA,[$v]:n.CONSTANT_COLOR,[Jv]:n.ONE_MINUS_CONSTANT_COLOR,[Kv]:n.CONSTANT_ALPHA,[jv]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(W,Te,Be,We,J,ie,Ce,ut,dt,_t){if(W===so){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(k(n.BLEND),x=!0),W!==Nv){if(W!==g||_t!==b){if((p!==ko||y!==ko)&&(n.blendEquation(n.FUNC_ADD),p=ko,y=ko),_t)switch(W){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bm:n.blendFunc(n.ONE,n.ONE);break;case Vm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,w=null,T=null,S.set(0,0,0),A=0,g=W,b=_t}return}J=J||Te,ie=ie||Be,Ce=Ce||We,(Te!==p||J!==y)&&(n.blendEquationSeparate(Qe[Te],Qe[J]),p=Te,y=J),(Be!==_||We!==v||ie!==w||Ce!==T)&&(n.blendFuncSeparate(L[Be],L[We],L[ie],L[Ce]),_=Be,v=We,w=ie,T=Ce),(ut.equals(S)===!1||dt!==A)&&(n.blendColor(ut.r,ut.g,ut.b,dt),S.copy(ut),A=dt),g=W,b=!1}function be(W,Te){W.side===un?Z(n.CULL_FACE):k(n.CULL_FACE);let Be=W.side===hi;Te&&(Be=!Be),pe(Be),W.blending===ba&&W.transparent===!1?Me(so):Me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let We=W.stencilWrite;a.setTest(We),We&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ee(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function ue(W){W!==Lv?(k(n.CULL_FACE),W!==C&&(W===Om?n.cullFace(n.BACK):W===Dv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),C=W}function Le(W){W!==I&&(V&&n.lineWidth(W),I=W)}function Ee(W,Te,Be){W?(k(n.POLYGON_OFFSET_FILL),(D!==Te||z!==Be)&&(n.polygonOffset(Te,Be),D=Te,z=Be)):Z(n.POLYGON_OFFSET_FILL)}function Oe(W){W?k(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function vt(W){W===void 0&&(W=n.TEXTURE0+U-1),de!==W&&(n.activeTexture(W),de=W)}function pt(W,Te,Be){Be===void 0&&(de===null?Be=n.TEXTURE0+U-1:Be=de);let We=we[Be];We===void 0&&(We={type:void 0,texture:void 0},we[Be]=We),(We.type!==W||We.texture!==Te)&&(de!==Be&&(n.activeTexture(Be),de=Be),n.bindTexture(W,Te||F[W]),We.type=W,We.texture=Te)}function P(){let W=we[de];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(W){ne.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ne.copy(W))}function $e(W){he.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),he.copy(W))}function Ke(W,Te){let Be=l.get(Te);Be===void 0&&(Be=new WeakMap,l.set(Te,Be));let We=Be.get(W);We===void 0&&(We=n.getUniformBlockIndex(Te,W.name),Be.set(W,We))}function Ve(W,Te){let We=l.get(Te).get(W);c.get(Te)!==We&&(n.uniformBlockBinding(Te,We,W.__bindingPointIndex),c.set(Te,We))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,we={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,w=null,T=null,S=new rt(0,0,0),A=0,b=!1,M=null,C=null,I=null,D=null,z=null,ne.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:Z,bindFramebuffer:le,drawBuffers:ve,useProgram:Re,setBlending:Me,setMaterial:be,setFlipSided:pe,setCullFace:ue,setLineWidth:Le,setPolygonOffset:Ee,setScissorTest:Oe,activeTexture:vt,bindTexture:pt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:Q,texImage2D:st,texImage3D:De,updateUBOMapping:Ke,uniformBlockBinding:Ve,texStorage2D:ze,texStorage3D:lt,texSubImage2D:fe,texSubImage3D:Ie,compressedTexSubImage2D:me,compressedTexSubImage3D:it,scissor:Ge,viewport:$e,reset:et}}function ZE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return d?new OffscreenCanvas(P,E):au("canvas")}function x(P,E,Q){let fe=1,Ie=pt(P);if((Ie.width>Q||Ie.height>Q)&&(fe=Q/Math.max(Ie.width,Ie.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(fe*Ie.width),it=Math.floor(fe*Ie.height);h===void 0&&(h=m(me,it));let ze=E?m(me,it):h;return ze.width=me,ze.height=it,ze.getContext("2d").drawImage(P,0,0,me,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ie.width+"x"+Ie.height+") to ("+me+"x"+it+")."),ze}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ie.width+"x"+Ie.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,Q,fe,Ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=E;if(E===n.RED&&(Q===n.FLOAT&&(me=n.R32F),Q===n.HALF_FLOAT&&(me=n.R16F),Q===n.UNSIGNED_BYTE&&(me=n.R8)),E===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.R8UI),Q===n.UNSIGNED_SHORT&&(me=n.R16UI),Q===n.UNSIGNED_INT&&(me=n.R32UI),Q===n.BYTE&&(me=n.R8I),Q===n.SHORT&&(me=n.R16I),Q===n.INT&&(me=n.R32I)),E===n.RG&&(Q===n.FLOAT&&(me=n.RG32F),Q===n.HALF_FLOAT&&(me=n.RG16F),Q===n.UNSIGNED_BYTE&&(me=n.RG8)),E===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RG8UI),Q===n.UNSIGNED_SHORT&&(me=n.RG16UI),Q===n.UNSIGNED_INT&&(me=n.RG32UI),Q===n.BYTE&&(me=n.RG8I),Q===n.SHORT&&(me=n.RG16I),Q===n.INT&&(me=n.RG32I)),E===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(me=n.RGB16UI),Q===n.UNSIGNED_INT&&(me=n.RGB32UI),Q===n.BYTE&&(me=n.RGB8I),Q===n.SHORT&&(me=n.RGB16I),Q===n.INT&&(me=n.RGB32I)),E===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),Q===n.UNSIGNED_INT&&(me=n.RGBA32UI),Q===n.BYTE&&(me=n.RGBA8I),Q===n.SHORT&&(me=n.RGBA16I),Q===n.INT&&(me=n.RGBA32I)),E===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),E===n.RGBA){let it=Ie?ru:dn.getTransfer(fe);Q===n.FLOAT&&(me=n.RGBA32F),Q===n.HALF_FLOAT&&(me=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(me=it===An?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(P,E){let Q;return P?E===null||E===Go||E===Kc?Q=n.DEPTH24_STENCIL8:E===ur?Q=n.DEPTH32F_STENCIL8:E===Jc&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Go||E===Kc?Q=n.DEPTH_COMPONENT24:E===ur?Q=n.DEPTH_COMPONENT32F:E===Jc&&(Q=n.DEPTH_COMPONENT16),Q}function w(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qi&&P.minFilter!==Vi?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){let E=P.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&u.delete(E)}function S(P){let E=P.target;E.removeEventListener("dispose",S),M(E)}function A(P){let E=i.get(P);if(E.__webglInit===void 0)return;let Q=P.source,fe=f.get(Q);if(fe){let Ie=fe[E.__cacheKey];Ie.usedTimes--,Ie.usedTimes===0&&b(P),Object.keys(fe).length===0&&f.delete(Q)}i.remove(P)}function b(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let Q=P.source,fe=f.get(Q);delete fe[E.__cacheKey],o.memory.textures--}function M(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let Ie=0;Ie<E.__webglFramebuffer[fe].length;Ie++)n.deleteFramebuffer(E.__webglFramebuffer[fe][Ie]);else n.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)n.deleteFramebuffer(E.__webglFramebuffer[fe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=P.textures;for(let fe=0,Ie=Q.length;fe<Ie;fe++){let me=i.get(Q[fe]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(Q[fe])}i.remove(P)}let C=0;function I(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function U(P,E){let Q=i.get(P);if(P.isVideoTexture&&Oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let fe=P.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(Q,P,E);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+E)}function V(P,E){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){F(Q,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+E)}function te(P,E){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){F(Q,P,E);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+E)}function G(P,E){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){k(Q,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+E)}let de={[ar]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},we={[Qi]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[$c]:n.LINEAR_MIPMAP_NEAREST,[Zs]:n.LINEAR_MIPMAP_LINEAR},se={[f1]:n.NEVER,[v1]:n.ALWAYS,[d1]:n.LESS,[Qm]:n.LEQUAL,[p1]:n.EQUAL,[x1]:n.GEQUAL,[m1]:n.GREATER,[g1]:n.NOTEQUAL};function ge(P,E){if(E.type===ur&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Vi||E.magFilter===$c||E.magFilter===ka||E.magFilter===Zs||E.minFilter===Vi||E.minFilter===$c||E.minFilter===ka||E.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,de[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,de[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,de[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,we[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,we[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Qi||E.minFilter!==ka&&E.minFilter!==Zs||E.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ne(P,E){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));let fe=E.source,Ie=f.get(fe);Ie===void 0&&(Ie={},f.set(fe,Ie));let me=z(E);if(me!==P.__cacheKey){Ie[me]===void 0&&(Ie[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),Ie[me].usedTimes++;let it=Ie[P.__cacheKey];it!==void 0&&(Ie[P.__cacheKey].usedTimes--,it.usedTimes===0&&b(E)),P.__cacheKey=me,P.__webglTexture=Ie[me].texture}return Q}function he(P,E,Q){return Math.floor(Math.floor(P/Q)/E)}function H(P,E,Q,fe){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Q,fe,E.data);else{me.sort((De,Ge)=>De.start-Ge.start);let it=0;for(let De=1;De<me.length;De++){let Ge=me[it],$e=me[De],Ke=Ge.start+Ge.count,Ve=he($e.start,E.width,4),et=he(Ge.start,E.width,4);$e.start<=Ke+1&&Ve===et&&he($e.start+$e.count-1,E.width,4)===Ve?Ge.count=Math.max(Ge.count,$e.start+$e.count-Ge.start):(++it,me[it]=$e)}me.length=it+1;let ze=n.getParameter(n.UNPACK_ROW_LENGTH),lt=n.getParameter(n.UNPACK_SKIP_PIXELS),st=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let De=0,Ge=me.length;De<Ge;De++){let $e=me[De],Ke=Math.floor($e.start/4),Ve=Math.ceil($e.count/4),et=Ke%E.width,W=Math.floor(Ke/E.width),Te=Ve,Be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,et,W,Te,Be,Q,fe,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ze),n.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function F(P,E,Q){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);let Ie=ne(P,E),me=E.source;t.bindTexture(fe,P.__webglTexture,n.TEXTURE0+Q);let it=i.get(me);if(me.version!==it.__version||Ie===!0){t.activeTexture(n.TEXTURE0+Q);let ze=dn.getPrimaries(dn.workingColorSpace),lt=E.colorSpace===Fs?null:dn.getPrimaries(E.colorSpace),st=E.colorSpace===Fs||ze===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let De=x(E.image,!1,s.maxTextureSize);De=vt(E,De);let Ge=r.convert(E.format,E.colorSpace),$e=r.convert(E.type),Ke=v(E.internalFormat,Ge,$e,E.colorSpace,E.isVideoTexture);ge(fe,E);let Ve,et=E.mipmaps,W=E.isVideoTexture!==!0,Te=it.__version===void 0||Ie===!0,Be=me.dataReady,We=w(E,De);if(E.isDepthTexture)Ke=y(E.format===jc,E.type),Te&&(W?t.texStorage2D(n.TEXTURE_2D,1,Ke,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,Ke,De.width,De.height,0,Ge,$e,null));else if(E.isDataTexture)if(et.length>0){W&&Te&&t.texStorage2D(n.TEXTURE_2D,We,Ke,et[0].width,et[0].height);for(let J=0,ie=et.length;J<ie;J++)Ve=et[J],W?Be&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ve.width,Ve.height,Ge,$e,Ve.data):t.texImage2D(n.TEXTURE_2D,J,Ke,Ve.width,Ve.height,0,Ge,$e,Ve.data);E.generateMipmaps=!1}else W?(Te&&t.texStorage2D(n.TEXTURE_2D,We,Ke,De.width,De.height),Be&&H(E,De,Ge,$e)):t.texImage2D(n.TEXTURE_2D,0,Ke,De.width,De.height,0,Ge,$e,De.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Ke,et[0].width,et[0].height,De.depth);for(let J=0,ie=et.length;J<ie;J++)if(Ve=et[J],E.format!==ts)if(Ge!==null)if(W){if(Be)if(E.layerUpdates.size>0){let Ce=ag(Ve.width,Ve.height,E.format,E.type);for(let ut of E.layerUpdates){let dt=Ve.data.subarray(ut*Ce/Ve.data.BYTES_PER_ELEMENT,(ut+1)*Ce/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ut,Ve.width,Ve.height,1,Ge,dt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ve.width,Ve.height,De.depth,Ge,Ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ke,Ve.width,Ve.height,De.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ve.width,Ve.height,De.depth,Ge,$e,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Ke,Ve.width,Ve.height,De.depth,0,Ge,$e,Ve.data)}else{W&&Te&&t.texStorage2D(n.TEXTURE_2D,We,Ke,et[0].width,et[0].height);for(let J=0,ie=et.length;J<ie;J++)Ve=et[J],E.format!==ts?Ge!==null?W?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ve.width,Ve.height,Ge,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Ke,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Be&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ve.width,Ve.height,Ge,$e,Ve.data):t.texImage2D(n.TEXTURE_2D,J,Ke,Ve.width,Ve.height,0,Ge,$e,Ve.data)}else if(E.isDataArrayTexture)if(W){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Ke,De.width,De.height,De.depth),Be)if(E.layerUpdates.size>0){let J=ag(De.width,De.height,E.format,E.type);for(let ie of E.layerUpdates){let Ce=De.data.subarray(ie*J/De.data.BYTES_PER_ELEMENT,(ie+1)*J/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,De.width,De.height,1,Ge,$e,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Ge,$e,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,De.width,De.height,De.depth,0,Ge,$e,De.data);else if(E.isData3DTexture)W?(Te&&t.texStorage3D(n.TEXTURE_3D,We,Ke,De.width,De.height,De.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Ge,$e,De.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,De.width,De.height,De.depth,0,Ge,$e,De.data);else if(E.isFramebufferTexture){if(Te)if(W)t.texStorage2D(n.TEXTURE_2D,We,Ke,De.width,De.height);else{let J=De.width,ie=De.height;for(let Ce=0;Ce<We;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ke,J,ie,0,Ge,$e,null),J>>=1,ie>>=1}}else if(et.length>0){if(W&&Te){let J=pt(et[0]);t.texStorage2D(n.TEXTURE_2D,We,Ke,J.width,J.height)}for(let J=0,ie=et.length;J<ie;J++)Ve=et[J],W?Be&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ge,$e,Ve):t.texImage2D(n.TEXTURE_2D,J,Ke,Ge,$e,Ve);E.generateMipmaps=!1}else if(W){if(Te){let J=pt(De);t.texStorage2D(n.TEXTURE_2D,We,Ke,J.width,J.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,$e,De)}else t.texImage2D(n.TEXTURE_2D,0,Ke,Ge,$e,De);g(E)&&p(fe),it.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function k(P,E,Q){if(E.image.length!==6)return;let fe=ne(P,E),Ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);let me=i.get(Ie);if(Ie.version!==me.__version||fe===!0){t.activeTexture(n.TEXTURE0+Q);let it=dn.getPrimaries(dn.workingColorSpace),ze=E.colorSpace===Fs?null:dn.getPrimaries(E.colorSpace),lt=E.colorSpace===Fs||it===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,De=E.image[0]&&E.image[0].isDataTexture,Ge=[];for(let ie=0;ie<6;ie++)!st&&!De?Ge[ie]=x(E.image[ie],!0,s.maxCubemapSize):Ge[ie]=De?E.image[ie].image:E.image[ie],Ge[ie]=vt(E,Ge[ie]);let $e=Ge[0],Ke=r.convert(E.format,E.colorSpace),Ve=r.convert(E.type),et=v(E.internalFormat,Ke,Ve,E.colorSpace),W=E.isVideoTexture!==!0,Te=me.__version===void 0||fe===!0,Be=Ie.dataReady,We=w(E,$e);ge(n.TEXTURE_CUBE_MAP,E);let J;if(st){W&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,et,$e.width,$e.height);for(let ie=0;ie<6;ie++){J=Ge[ie].mipmaps;for(let Ce=0;Ce<J.length;Ce++){let ut=J[Ce];E.format!==ts?Ke!==null?W?Be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ut.width,ut.height,Ke,ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ut.width,ut.height,Ke,Ve,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,et,ut.width,ut.height,0,Ke,Ve,ut.data)}}}else{if(J=E.mipmaps,W&&Te){J.length>0&&We++;let ie=pt(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,et,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(De){W?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ge[ie].width,Ge[ie].height,Ke,Ve,Ge[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,Ge[ie].width,Ge[ie].height,0,Ke,Ve,Ge[ie].data);for(let Ce=0;Ce<J.length;Ce++){let dt=J[Ce].image[ie].image;W?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,dt.width,dt.height,Ke,Ve,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,et,dt.width,dt.height,0,Ke,Ve,dt.data)}}else{W?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ke,Ve,Ge[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,Ke,Ve,Ge[ie]);for(let Ce=0;Ce<J.length;Ce++){let ut=J[Ce];W?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Ke,Ve,ut.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,et,Ke,Ve,ut.image[ie])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),me.__version=Ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Z(P,E,Q,fe,Ie,me){let it=r.convert(Q.format,Q.colorSpace),ze=r.convert(Q.type),lt=v(Q.internalFormat,it,ze,Q.colorSpace),st=i.get(E),De=i.get(Q);if(De.__renderTarget=E,!st.__hasExternalTextures){let Ge=Math.max(1,E.width>>me),$e=Math.max(1,E.height>>me);Ie===n.TEXTURE_3D||Ie===n.TEXTURE_2D_ARRAY?t.texImage3D(Ie,me,lt,Ge,$e,E.depth,0,it,ze,null):t.texImage2D(Ie,me,lt,Ge,$e,0,it,ze,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Ie,De.__webglTexture,0,Le(E)):(Ie===n.TEXTURE_2D||Ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,Ie,De.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(P,E,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let fe=E.depthTexture,Ie=fe&&fe.isDepthTexture?fe.type:null,me=y(E.stencilBuffer,Ie),it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=Le(E);Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,me,E.width,E.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,P)}else{let fe=E.textures;for(let Ie=0;Ie<fe.length;Ie++){let me=fe[Ie],it=r.convert(me.format,me.colorSpace),ze=r.convert(me.type),lt=v(me.internalFormat,it,ze,me.colorSpace),st=Le(E);Q&&Ee(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,lt,E.width,E.height):Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=i.get(E.depthTexture);fe.__renderTarget=E,(!fe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let Ie=fe.__webglTexture,me=Le(E);if(E.depthTexture.format===zc)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ie,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ie,0);else if(E.depthTexture.format===jc)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ie,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ie,0);else throw new Error("Unknown depthTexture format")}function Re(P){let E=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let fe=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){let Ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",Ie)};fe.addEventListener("dispose",Ie),E.__depthDisposeCallback=Ie}E.__boundDepthTexture=fe}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let fe=P.texture.mipmaps;fe&&fe.length>0?ve(E.__webglFramebuffer[0],P):ve(E.__webglFramebuffer,P)}else if(Q){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),le(E.__webglDepthbuffer[fe],P,!1);else{let Ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,me)}}else{let fe=P.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),le(E.__webglDepthbuffer,P,!1);else{let Ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(P,E,Q){let fe=i.get(P);E!==void 0&&Z(fe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Re(P)}function L(P){let E=P.texture,Q=i.get(P),fe=i.get(E);P.addEventListener("dispose",S);let Ie=P.textures,me=P.isWebGLCubeRenderTarget===!0,it=Ie.length>1;if(it||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,o.memory.textures++),me){Q.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer[ze]=[];for(let lt=0;lt<E.mipmaps.length;lt++)Q.__webglFramebuffer[ze][lt]=n.createFramebuffer()}else Q.__webglFramebuffer[ze]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ze=0;ze<E.mipmaps.length;ze++)Q.__webglFramebuffer[ze]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(it)for(let ze=0,lt=Ie.length;ze<lt;ze++){let st=i.get(Ie[ze]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ze=0;ze<Ie.length;ze++){let lt=Ie[ze];Q.__webglColorRenderbuffer[ze]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ze]);let st=r.convert(lt.format,lt.colorSpace),De=r.convert(lt.type),Ge=v(lt.internalFormat,st,De,lt.colorSpace,P.isXRRenderTarget===!0),$e=Le(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Ge,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ze])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),le(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ge(n.TEXTURE_CUBE_MAP,E);for(let ze=0;ze<6;ze++)if(E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)Z(Q.__webglFramebuffer[ze][lt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,lt);else Z(Q.__webglFramebuffer[ze],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(it){for(let ze=0,lt=Ie.length;ze<lt;ze++){let st=Ie[ze],De=i.get(st),Ge=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ge=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ge,De.__webglTexture),ge(Ge,st),Z(Q.__webglFramebuffer,P,st,n.COLOR_ATTACHMENT0+ze,Ge,0),g(st)&&p(Ge)}t.unbindTexture()}else{let ze=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ze=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ze,fe.__webglTexture),ge(ze,E),E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)Z(Q.__webglFramebuffer[lt],P,E,n.COLOR_ATTACHMENT0,ze,lt);else Z(Q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ze,0);g(E)&&p(ze),t.unbindTexture()}P.depthBuffer&&Re(P)}function Me(P){let E=P.textures;for(let Q=0,fe=E.length;Q<fe;Q++){let Ie=E[Q];if(g(Ie)){let me=_(P),it=i.get(Ie).__webglTexture;t.bindTexture(me,it),p(me),t.unbindTexture()}}}let be=[],pe=[];function ue(P){if(P.samples>0){if(Ee(P)===!1){let E=P.textures,Q=P.width,fe=P.height,Ie=n.COLOR_BUFFER_BIT,me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(P),ze=E.length>1;if(ze)for(let st=0;st<E.length;st++)t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer);let lt=P.texture.mipmaps;lt&&lt.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let st=0;st<E.length;st++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Ie|=n.STENCIL_BUFFER_BIT)),ze){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let De=i.get(E[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,Q,fe,0,0,Q,fe,Ie,n.NEAREST),c===!0&&(be.length=0,pe.length=0,be.push(n.COLOR_ATTACHMENT0+st),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(me),pe.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ze)for(let st=0;st<E.length;st++){t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let De=i.get(E[st]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Le(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function vt(P,E){let Q=P.colorSpace,fe=P.format,Ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Aa&&Q!==Fs&&(dn.getTransfer(Q)===An?(fe!==ts||Ie!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),E}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ee}function $E(n,e){function t(i,s=Fs){let r,o=dn.getTransfer(s);if(i===lr)return n.UNSIGNED_BYTE;if(i===td)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ym)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xm)return n.BYTE;if(i===qm)return n.SHORT;if(i===Jc)return n.UNSIGNED_SHORT;if(i===ed)return n.INT;if(i===Go)return n.UNSIGNED_INT;if(i===ur)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===$m)return n.ALPHA;if(i===Jm)return n.RGB;if(i===ts)return n.RGBA;if(i===zc)return n.DEPTH_COMPONENT;if(i===jc)return n.DEPTH_STENCIL;if(i===id)return n.RED;if(i===sd)return n.RED_INTEGER;if(i===Km)return n.RG;if(i===rd)return n.RG_INTEGER;if(i===od)return n.RGBA_INTEGER;if(i===Fu||i===zu||i===ku||i===Ou)if(o===An)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ou)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ou)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ad||i===cd||i===ld||i===ud)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ad)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ld)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hd||i===fd||i===dd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hd||i===fd)return o===An?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pd||i===md||i===gd||i===xd||i===vd||i===yd||i===_d||i===Md||i===wd||i===bd||i===Sd||i===Td||i===Ad||i===Ed)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===md)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Md)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sd)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Td)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ad)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ed)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cd||i===Rd||i===Id)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cd)return o===An?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pd||i===Ld||i===Dd||i===Ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var JE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_g=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:JE,fragmentShader:KE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mg=class extends Zr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new _g,p={},_=t.getContextAttributes(),v=null,y=null,w=[],T=[],S=new qe,A=null,b=new ni;b.viewport=new qt;let M=new ni;M.viewport=new qt;let C=[b,M],I=new Gf,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let k=w[F];return k===void 0&&(k=new Gc,w[F]=k),k.getTargetRaySpace()},this.getControllerGrip=function(F){let k=w[F];return k===void 0&&(k=new Gc,w[F]=k),k.getGripSpace()},this.getHand=function(F){let k=w[F];return k===void 0&&(k=new Gc,w[F]=k),k.getHandSpace()};function U(F){let k=T.indexOf(F.inputSource);if(k===-1)return;let Z=w[k];Z!==void 0&&(Z.update(F.inputSource,F.frame,l||o),Z.dispatchEvent({type:F.type,data:F.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let F=0;F<w.length;F++){let k=T[F];k!==null&&(T[F]=null,w[F].disconnect(k))}D=null,z=null,g.reset();for(let F in p)delete p[F];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,le=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?jc:zc,le=_.stencil?Kc:Go);let Re={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ys(f.textureWidth,f.textureHeight,{format:ts,type:lr,depthTexture:new Ra(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ys(d.framebufferWidth,d.framebufferHeight,{format:ts,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(F){for(let k=0;k<F.removed.length;k++){let Z=F.removed[k],le=T.indexOf(Z);le>=0&&(T[le]=null,w[le].disconnect(Z))}for(let k=0;k<F.added.length;k++){let Z=F.added[k],le=T.indexOf(Z);if(le===-1){for(let Re=0;Re<w.length;Re++)if(Re>=T.length){T.push(Z),le=Re;break}else if(T[Re]===null){T[Re]=Z,le=Re;break}if(le===-1)break}let ve=w[le];ve&&ve.connect(Z)}}let G=new N,de=new N;function we(F,k,Z){G.setFromMatrixPosition(k.matrixWorld),de.setFromMatrixPosition(Z.matrixWorld);let le=G.distanceTo(de),ve=k.projectionMatrix.elements,Re=Z.projectionMatrix.elements,Qe=ve[14]/(ve[10]-1),L=ve[14]/(ve[10]+1),Me=(ve[9]+1)/ve[5],be=(ve[9]-1)/ve[5],pe=(ve[8]-1)/ve[0],ue=(Re[8]+1)/Re[0],Le=Qe*pe,Ee=Qe*ue,Oe=le/(-pe+ue),vt=Oe*-pe;if(k.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(vt),F.translateZ(Oe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ve[10]===-1)F.projectionMatrix.copy(k.projectionMatrix),F.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let pt=Qe+Oe,P=L+Oe,E=Le-vt,Q=Ee+(le-vt),fe=Me*L/P*pt,Ie=be*L/P*pt;F.projectionMatrix.makePerspective(E,Q,fe,Ie,pt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function se(F,k){k===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(k.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let k=F.near,Z=F.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),I.near=M.near=b.near=k,I.far=M.far=b.far=Z,(D!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,z=I.far),I.layers.mask=F.layers.mask|6,b.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let le=F.parent,ve=I.cameras;se(I,le);for(let Re=0;Re<ve.length;Re++)se(ve[Re],le);ve.length===2?we(I,b,M):I.projectionMatrix.copy(b.projectionMatrix),ge(F,I,le)};function ge(F,k,Z){Z===null?F.matrix.copy(k.matrixWorld):(F.matrix.copy(Z.matrixWorld),F.matrix.invert(),F.matrix.multiply(k.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(k.projectionMatrix),F.projectionMatrixInverse.copy(k.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Oc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(F){return p[F]};let ne=null;function he(F,k){if(u=k.getViewerPose(l||o),m=k,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let le=!1;Z.length!==I.cameras.length&&(I.cameras.length=0,le=!0);for(let L=0;L<Z.length;L++){let Me=Z[L],be=null;if(d!==null)be=d.getViewport(Me);else{let ue=h.getViewSubImage(f,Me);be=ue.viewport,L===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let pe=C[L];pe===void 0&&(pe=new ni,pe.layers.enable(L),pe.viewport=new qt,C[L]=pe),pe.matrix.fromArray(Me.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Me.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(be.x,be.y,be.width,be.height),L===0&&(I.matrix.copy(pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),le===!0&&I.cameras.push(pe)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<Z.length;L++){let Me=Z[L].camera;if(Me){let be=p[Me];be||(be=new mu,p[Me]=be);let pe=h.getCameraImage(Me);be.sourceTexture=pe}}}}for(let Z=0;Z<w.length;Z++){let le=T[Z],ve=w[Z];le!==null&&ve!==void 0&&ve.update(le,k,l||o)}ne&&ne(F,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),m=null}let H=new K1;H.setAnimationLoop(he),this.setAnimationLoop=function(F){ne=F},this.dispose=function(){}}},Ga=new es,jE=new Ct;function QE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ig(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Ga.copy(y),Ga.x*=-1,Ga.y*=-1,Ga.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ga.y*=-1,Ga.z*=-1),g.envMapRotation.value.setFromMatrix4(jE.makeRotationFromEuler(Ga)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let w=v.program;i.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),w=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,M=A.length;b<M;b++){let C=A[b];if(d(C,T,b,w)===!0){let I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],z=0;for(let U=0;U<D.length;U++){let V=D[U],te=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,I+z,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,z),z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,w){let T=_.value,S=v+"_"+y;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let A=w[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(_){let v=_.uniforms,y=0,w=16;for(let S=0,A=v.length;S<A;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,C=b.length;M<C;M++){let I=b[M],D=Array.isArray(I.value)?I.value:[I.value];for(let z=0,U=D.length;z<U;z++){let V=D[z],te=x(V),G=y%w,de=G%te.boundary,we=G+de;y+=de,we!==0&&w-we<te.storage&&(y+=w-we),I.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=te.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var nl=class{constructor(e={}){let{canvas:t=y1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ro,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=In;let T=0,S=0,A=null,b=-1,M=null,C=new qt,I=new qt,D=null,z=new rt(0),U=0,V=t.width,te=t.height,G=1,de=null,we=null,se=new qt(0,0,V,te),ge=new qt(0,0,V,te),ne=!1,he=new Xc,H=!1,F=!1,k=new Ct,Z=new N,le=new qt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Qe(){return A===null?G:1}let L=i;function Me(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",J,!1),L===null){let B="webgl2";if(L=Me(B,R),L===null)throw Me(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let be,pe,ue,Le,Ee,Oe,vt,pt,P,E,Q,fe,Ie,me,it,ze,lt,st,De,Ge,$e,Ke,Ve,et;function W(){be=new vA(L),be.init(),Ke=new $E(L,be),pe=new hA(L,be,e,Ke),ue=new YE(L,be),pe.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),Le=new MA(L),Ee=new UE,Oe=new ZE(L,be,ue,Ee,pe,Ke,Le),vt=new dA(y),pt=new xA(y),P=new ES(L),Ve=new lA(L,P),E=new yA(L,P,Le,Ve),Q=new bA(L,E,P,Le),De=new wA(L,pe,Oe),ze=new fA(Ee),fe=new DE(y,vt,pt,be,pe,Ve,ze),Ie=new QE(y,Ee),me=new FE,it=new HE(be),st=new cA(y,vt,pt,ue,Q,d,c),lt=new XE(y,Q,pe),et=new e3(L,Le,pe,ue),Ge=new uA(L,be,Le),$e=new _A(L,be,Le),Le.programs=fe.programs,y.capabilities=pe,y.extensions=be,y.properties=Ee,y.renderLists=me,y.shadowMap=lt,y.state=ue,y.info=Le}W();let Te=new Mg(y,L);this.xr=Te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(V,te,!1))},this.getSize=function(R){return R.set(V,te)},this.setSize=function(R,B,j=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,te=B,t.width=Math.floor(R*G),t.height=Math.floor(B*G),j===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(V*G,te*G).floor()},this.setDrawingBufferSize=function(R,B,j){V=R,te=B,G=j,t.width=Math.floor(R*j),t.height=Math.floor(B*j),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,B,j,$){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,B,j,$),ue.viewport(C.copy(se).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,B,j,$){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,B,j,$),ue.scissor(I.copy(ge).multiplyScalar(G).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(R){ue.setScissorTest(ne=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){we=R},this.getClearColor=function(R){return R.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,j=!0){let $=0;if(R){let X=!1;if(A!==null){let oe=A.texture.format;X=oe===od||oe===rd||oe===sd}if(X){let oe=A.texture.type,_e=oe===lr||oe===Go||oe===Jc||oe===Kc||oe===td||oe===nd,xe=st.getClearColor(),Ne=st.getClearAlpha(),tt=xe.r,je=xe.g,nt=xe.b;_e?(m[0]=tt,m[1]=je,m[2]=nt,m[3]=Ne,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=tt,x[1]=je,x[2]=nt,x[3]=Ne,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}B&&($|=L.DEPTH_BUFFER_BIT),j&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",J,!1),st.dispose(),me.dispose(),it.dispose(),Ee.dispose(),vt.dispose(),pt.dispose(),Q.dispose(),Ve.dispose(),et.dispose(),fe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",At),Te.removeEventListener("sessionend",q),ce.stop()};function Be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Le.autoReset,B=lt.enabled,j=lt.autoUpdate,$=lt.needsUpdate,X=lt.type;W(),Le.autoReset=R,lt.enabled=B,lt.autoUpdate=j,lt.needsUpdate=$,lt.type=X}function J(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let B=R.target;B.removeEventListener("dispose",ie),Ce(B)}function Ce(R){ut(R),Ee.remove(R)}function ut(R){let B=Ee.get(R).programs;B!==void 0&&(B.forEach(function(j){fe.releaseProgram(j)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,j,$,X,oe){B===null&&(B=ve);let _e=X.isMesh&&X.matrixWorld.determinant()<0,xe=ae(R,B,j,$,X);ue.setMaterial($,_e);let Ne=j.index,tt=1;if($.wireframe===!0){if(Ne=E.getWireframeAttribute(j),Ne===void 0)return;tt=2}let je=j.drawRange,nt=j.attributes.position,wt=je.start*tt,Ft=(je.start+je.count)*tt;oe!==null&&(wt=Math.max(wt,oe.start*tt),Ft=Math.min(Ft,(oe.start+oe.count)*tt)),Ne!==null?(wt=Math.max(wt,0),Ft=Math.min(Ft,Ne.count)):nt!=null&&(wt=Math.max(wt,0),Ft=Math.min(Ft,nt.count));let zt=Ft-wt;if(zt<0||zt===1/0)return;Ve.setup(X,$,xe,j,Ne);let Ot,Dt=Ge;if(Ne!==null&&(Ot=P.get(Ne),Dt=$e,Dt.setIndex(Ot)),X.isMesh)$.wireframe===!0?(ue.setLineWidth($.wireframeLinewidth*Qe()),Dt.setMode(L.LINES)):Dt.setMode(L.TRIANGLES);else if(X.isLine){let mt=$.linewidth;mt===void 0&&(mt=1),ue.setLineWidth(mt*Qe()),X.isLineSegments?Dt.setMode(L.LINES):X.isLineLoop?Dt.setMode(L.LINE_LOOP):Dt.setMode(L.LINE_STRIP)}else X.isPoints?Dt.setMode(L.POINTS):X.isSprite&&Dt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Bc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mt=X._multiDrawStarts,It=X._multiDrawCounts,Kt=X._multiDrawCount,pi=Ne?P.get(Ne).bytesPerElement:1,Rn=Ee.get($).currentProgram.getUniforms();for(let On=0;On<Kt;On++)Rn.setValue(L,"_gl_DrawID",On),Dt.render(mt[On]/pi,It[On])}else if(X.isInstancedMesh)Dt.renderInstances(wt,zt,X.count);else if(j.isInstancedBufferGeometry){let mt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,mt);Dt.renderInstances(wt,zt,It)}else Dt.render(wt,zt)};function dt(R,B,j){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=hi,R.needsUpdate=!0,Xe(R,B,j),R.side=vs,R.needsUpdate=!0,Xe(R,B,j),R.side=un):Xe(R,B,j)}this.compile=function(R,B,j=null){j===null&&(j=R),p=it.get(j),p.init(B),v.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==j&&R.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let $=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let oe=X.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let xe=oe[_e];dt(xe,j,X),$.add(xe)}else dt(oe,j,X),$.add(oe)}),p=v.pop(),$},this.compileAsync=function(R,B,j=null){let $=this.compile(R,B,j);return new Promise(X=>{function oe(){if($.forEach(function(_e){Ee.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size===0){X(R);return}setTimeout(oe,10)}be.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let _t=null;function Tt(R){_t&&_t(R)}function At(){ce.stop()}function q(){ce.start()}let ce=new K1;ce.setAnimationLoop(Tt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(R){_t=R,Te.setAnimationLoop(R),R===null?ce.stop():ce.start()},Te.addEventListener("sessionstart",At),Te.addEventListener("sessionend",q),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(B),B=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,B,A),p=it.get(R,v.length),p.init(B),v.push(p),k.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),he.setFromProjectionMatrix(k,or,B.reversedDepth),F=this.localClippingEnabled,H=ze.init(this.clippingPlanes,F),g=me.get(R,_.length),g.init(),_.push(g),Te.enabled===!0&&Te.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&Se(oe,B,-1/0,y.sortObjects)}Se(R,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,we),Re=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Re&&st.addToRenderList(g,R),this.info.render.frame++,H===!0&&ze.beginShadows();let j=p.state.shadowsArray;lt.render(j,R,B),H===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,X=g.transmissive;if(p.setupLights(),B.isArrayCamera){let oe=B.cameras;if(X.length>0)for(let _e=0,xe=oe.length;_e<xe;_e++){let Ne=oe[_e];Fe($,X,R,Ne)}Re&&st.render(R);for(let _e=0,xe=oe.length;_e<xe;_e++){let Ne=oe[_e];Ae(g,R,Ne,Ne.viewport)}}else X.length>0&&Fe($,X,R,B),Re&&st.render(R),Ae(g,R,B);A!==null&&S===0&&(Oe.updateMultisampleRenderTarget(A),Oe.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,B),Ve.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],H===!0&&ze.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Se(R,B,j,$){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){$&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let _e=Q.update(R),xe=R.material;xe.visible&&g.push(R,_e,xe,j,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||he.intersectsObject(R))){let _e=Q.update(R),xe=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),le.copy(_e.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(xe)){let Ne=_e.groups;for(let tt=0,je=Ne.length;tt<je;tt++){let nt=Ne[tt],wt=xe[nt.materialIndex];wt&&wt.visible&&g.push(R,_e,wt,j,le.z,nt)}}else xe.visible&&g.push(R,_e,xe,j,le.z,null)}}let oe=R.children;for(let _e=0,xe=oe.length;_e<xe;_e++)Se(oe[_e],B,j,$)}function Ae(R,B,j,$){let X=R.opaque,oe=R.transmissive,_e=R.transparent;p.setupLightsView(j),H===!0&&ze.setGlobalState(y.clippingPlanes,j),$&&ue.viewport(C.copy($)),X.length>0&&at(X,B,j),oe.length>0&&at(oe,B,j),_e.length>0&&at(_e,B,j),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Fe(R,B,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ys(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Wo:lr,minFilter:Zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dn.workingColorSpace}));let oe=p.state.transmissionRenderTarget[$.id],_e=$.viewport||C;oe.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);let xe=y.getRenderTarget(),Ne=y.getActiveCubeFace(),tt=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(z),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Re&&st.render(j);let je=y.toneMapping;y.toneMapping=ro;let nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),H===!0&&ze.setGlobalState(y.clippingPlanes,$),at(R,j,$),Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe),be.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ft=0,zt=B.length;Ft<zt;Ft++){let Ot=B[Ft],Dt=Ot.object,mt=Ot.geometry,It=Ot.material,Kt=Ot.group;if(It.side===un&&Dt.layers.test($.layers)){let pi=It.side;It.side=hi,It.needsUpdate=!0,ht(Dt,j,$,mt,It,Kt),It.side=pi,It.needsUpdate=!0,wt=!0}}wt===!0&&(Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe))}y.setRenderTarget(xe,Ne,tt),y.setClearColor(z,U),nt!==void 0&&($.viewport=nt),y.toneMapping=je}function at(R,B,j){let $=B.isScene===!0?B.overrideMaterial:null;for(let X=0,oe=R.length;X<oe;X++){let _e=R[X],xe=_e.object,Ne=_e.geometry,tt=_e.group,je=_e.material;je.allowOverride===!0&&$!==null&&(je=$),xe.layers.test(j.layers)&&ht(xe,B,j,Ne,je,tt)}}function ht(R,B,j,$,X,oe){R.onBeforeRender(y,B,j,$,X,oe),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(y,B,j,$,R,oe),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=hi,X.needsUpdate=!0,y.renderBufferDirect(j,B,$,X,R,oe),X.side=vs,X.needsUpdate=!0,y.renderBufferDirect(j,B,$,X,R,oe),X.side=un):y.renderBufferDirect(j,B,$,X,R,oe),R.onAfterRender(y,B,j,$,X,oe)}function Xe(R,B,j){B.isScene!==!0&&(B=ve);let $=Ee.get(R),X=p.state.lights,oe=p.state.shadowsArray,_e=X.state.version,xe=fe.getParameters(R,X.state,oe,B,j),Ne=fe.getProgramCacheKey(xe),tt=$.programs;$.environment=R.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(R.isMeshStandardMaterial?pt:vt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",ie),tt=new Map,$.programs=tt);let je=tt.get(Ne);if(je!==void 0){if($.currentProgram===je&&$.lightsStateVersion===_e)return O(R,xe),je}else xe.uniforms=fe.getUniforms(R),R.onBeforeCompile(xe,y),je=fe.acquireProgram(xe,Ne),tt.set(Ne,je),$.uniforms=xe.uniforms;let nt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=ze.uniform),O(R,xe),$.needsLights=ye(R),$.lightsStateVersion=_e,$.needsLights&&(nt.ambientLightColor.value=X.state.ambient,nt.lightProbe.value=X.state.probe,nt.directionalLights.value=X.state.directional,nt.directionalLightShadows.value=X.state.directionalShadow,nt.spotLights.value=X.state.spot,nt.spotLightShadows.value=X.state.spotShadow,nt.rectAreaLights.value=X.state.rectArea,nt.ltc_1.value=X.state.rectAreaLTC1,nt.ltc_2.value=X.state.rectAreaLTC2,nt.pointLights.value=X.state.point,nt.pointLightShadows.value=X.state.pointShadow,nt.hemisphereLights.value=X.state.hemi,nt.directionalShadowMap.value=X.state.directionalShadowMap,nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,nt.spotShadowMap.value=X.state.spotShadowMap,nt.spotLightMatrix.value=X.state.spotLightMatrix,nt.spotLightMap.value=X.state.spotLightMap,nt.pointShadowMap.value=X.state.pointShadowMap,nt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=je,$.uniformsList=null,je}function ke(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=tl.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function O(R,B){let j=Ee.get(R);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ae(R,B,j,$,X){B.isScene!==!0&&(B=ve),Oe.resetTextureUnits();let oe=B.fog,_e=$.isMeshStandardMaterial?B.environment:null,xe=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Aa,Ne=($.isMeshStandardMaterial?pt:vt).get($.envMap||_e),tt=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,je=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),nt=!!j.morphAttributes.position,wt=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color,zt=ro;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(zt=y.toneMapping);let Ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Dt=Ot!==void 0?Ot.length:0,mt=Ee.get($),It=p.state.lights;if(H===!0&&(F===!0||R!==M)){let Bn=R===M&&$.id===b;ze.setState($,R,Bn)}let Kt=!1;$.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==It.state.version||mt.outputColorSpace!==xe||X.isBatchedMesh&&mt.batching===!1||!X.isBatchedMesh&&mt.batching===!0||X.isBatchedMesh&&mt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&mt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&mt.instancing===!1||!X.isInstancedMesh&&mt.instancing===!0||X.isSkinnedMesh&&mt.skinning===!1||!X.isSkinnedMesh&&mt.skinning===!0||X.isInstancedMesh&&mt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&mt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&mt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&mt.instancingMorph===!1&&X.morphTexture!==null||mt.envMap!==Ne||$.fog===!0&&mt.fog!==oe||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==ze.numPlanes||mt.numIntersection!==ze.numIntersection)||mt.vertexAlphas!==tt||mt.vertexTangents!==je||mt.morphTargets!==nt||mt.morphNormals!==wt||mt.morphColors!==Ft||mt.toneMapping!==zt||mt.morphTargetsCount!==Dt)&&(Kt=!0):(Kt=!0,mt.__version=$.version);let pi=mt.currentProgram;Kt===!0&&(pi=Xe($,B,X));let Rn=!1,On=!1,xs=!1,sn=pi.getUniforms(),Xn=mt.uniforms;if(ue.useProgram(pi.program)&&(Rn=!0,On=!0,xs=!0),$.id!==b&&(b=$.id,On=!0),Rn||M!==R){ue.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),sn.setValue(L,"projectionMatrix",R.projectionMatrix),sn.setValue(L,"viewMatrix",R.matrixWorldInverse);let Pn=sn.map.cameraPosition;Pn!==void 0&&Pn.setValue(L,Z.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&sn.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,On=!0,xs=!0)}if(X.isSkinnedMesh){sn.setOptional(L,X,"bindMatrix"),sn.setOptional(L,X,"bindMatrixInverse");let Bn=X.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),sn.setValue(L,"boneTexture",Bn.boneTexture,Oe))}X.isBatchedMesh&&(sn.setOptional(L,X,"batchingTexture"),sn.setValue(L,"batchingTexture",X._matricesTexture,Oe),sn.setOptional(L,X,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",X._indirectTexture,Oe),sn.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",X._colorsTexture,Oe));let qn=j.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&De.update(X,j,pi),(On||mt.receiveShadow!==X.receiveShadow)&&(mt.receiveShadow=X.receiveShadow,sn.setValue(L,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Xn.envMap.value=Ne,Xn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(Xn.envMapIntensity.value=B.environmentIntensity),On&&(sn.setValue(L,"toneMappingExposure",y.toneMappingExposure),mt.needsLights&&Y(Xn,xs),oe&&$.fog===!0&&Ie.refreshFogUniforms(Xn,oe),Ie.refreshMaterialUniforms(Xn,$,G,te,p.state.transmissionRenderTarget[R.id]),tl.upload(L,ke(mt),Xn,Oe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(tl.upload(L,ke(mt),Xn,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&sn.setValue(L,"center",X.center),sn.setValue(L,"modelViewMatrix",X.modelViewMatrix),sn.setValue(L,"normalMatrix",X.normalMatrix),sn.setValue(L,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Bn=$.uniformsGroups;for(let Pn=0,rs=Bn.length;Pn<rs;Pn++){let Vn=Bn[Pn];et.update(Vn,pi),et.bind(Vn,pi)}}return pi}function Y(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ye(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,j){let $=Ee.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ee.get(R.texture).__webglTexture=B,Ee.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let j=Ee.get(R);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};let Pe=L.createFramebuffer();this.setRenderTarget=function(R,B=0,j=0){A=R,T=B,S=j;let $=!0,X=null,oe=!1,_e=!1;if(R){let Ne=Ee.get(R);if(Ne.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Ne.__webglFramebuffer===void 0)Oe.setupRenderTarget(R);else if(Ne.__hasExternalTextures)Oe.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(Ne.__boundDepthTexture!==nt){if(nt!==null&&Ee.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(R)}}let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(_e=!0);let je=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[B])?X=je[B][j]:X=je[B],oe=!0):R.samples>0&&Oe.useMultisampledRTT(R)===!1?X=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[j]:X=je,C.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else C.copy(se).multiplyScalar(G).floor(),I.copy(ge).multiplyScalar(G).floor(),D=ne;if(j!==0&&(X=Pe),ue.bindFramebuffer(L.FRAMEBUFFER,X)&&$&&ue.drawBuffers(R,X),ue.viewport(C),ue.scissor(I),ue.setScissorTest(D),oe){let Ne=Ee.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,j)}else if(_e){let Ne=B;for(let tt=0;tt<R.textures.length;tt++){let je=Ee.get(R.textures[tt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+tt,je.__webglTexture,j,Ne)}}else if(R!==null&&j!==0){let Ne=Ee.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(R,B,j,$,X,oe,_e,xe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ne=Ne[_e]),Ne){ue.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let tt=R.textures[xe],je=tt.format,nt=tt.type;if(!pe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-$&&j>=0&&j<=R.height-X&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe),L.readPixels(B,j,$,X,Ke.convert(je),Ke.convert(nt),oe))}finally{let tt=A!==null?Ee.get(A).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,B,j,$,X,oe,_e,xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ne=Ne[_e]),Ne)if(B>=0&&B<=R.width-$&&j>=0&&j<=R.height-X){ue.bindFramebuffer(L.FRAMEBUFFER,Ne);let tt=R.textures[xe],je=tt.format,nt=tt.type;if(!pe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe),L.readPixels(B,j,$,X,Ke.convert(je),Ke.convert(nt),0);let Ft=A!==null?Ee.get(A).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,Ft);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _1(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(wt),L.deleteSync(zt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,j=0){let $=Math.pow(2,-j),X=Math.floor(R.image.width*$),oe=Math.floor(R.image.height*$),_e=B!==null?B.x:0,xe=B!==null?B.y:0;Oe.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,_e,xe,X,oe),ue.unbindTexture()};let Je=L.createFramebuffer(),Yt=L.createFramebuffer();this.copyTextureToTexture=function(R,B,j=null,$=null,X=0,oe=null){oe===null&&(X!==0?(Bc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=X,X=0):oe=0);let _e,xe,Ne,tt,je,nt,wt,Ft,zt,Ot=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(j!==null)_e=j.max.x-j.min.x,xe=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,tt=j.min.x,je=j.min.y,nt=j.isBox3?j.min.z:0;else{let qn=Math.pow(2,-X);_e=Math.floor(Ot.width*qn),xe=Math.floor(Ot.height*qn),R.isDataArrayTexture?Ne=Ot.depth:R.isData3DTexture?Ne=Math.floor(Ot.depth*qn):Ne=1,tt=0,je=0,nt=0}$!==null?(wt=$.x,Ft=$.y,zt=$.z):(wt=0,Ft=0,zt=0);let Dt=Ke.convert(B.format),mt=Ke.convert(B.type),It;B.isData3DTexture?(Oe.setTexture3D(B,0),It=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Oe.setTexture2DArray(B,0),It=L.TEXTURE_2D_ARRAY):(Oe.setTexture2D(B,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Kt=L.getParameter(L.UNPACK_ROW_LENGTH),pi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),On=L.getParameter(L.UNPACK_SKIP_ROWS),xs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,nt);let sn=R.isDataArrayTexture||R.isData3DTexture,Xn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let qn=Ee.get(R),Bn=Ee.get(B),Pn=Ee.get(qn.__renderTarget),rs=Ee.get(Bn.__renderTarget);ue.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let Vn=0;Vn<Ne;Vn++)sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,X,nt+Vn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,oe,zt+Vn)),L.blitFramebuffer(tt,je,_e,xe,wt,Ft,_e,xe,L.DEPTH_BUFFER_BIT,L.NEAREST);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ee.has(R)){let qn=Ee.get(R),Bn=Ee.get(B);ue.bindFramebuffer(L.READ_FRAMEBUFFER,Je),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yt);for(let Pn=0;Pn<Ne;Pn++)sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qn.__webglTexture,X,nt+Pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qn.__webglTexture,X),Xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,oe,zt+Pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,oe),X!==0?L.blitFramebuffer(tt,je,_e,xe,wt,Ft,_e,xe,L.COLOR_BUFFER_BIT,L.NEAREST):Xn?L.copyTexSubImage3D(It,oe,wt,Ft,zt+Pn,tt,je,_e,xe):L.copyTexSubImage2D(It,oe,wt,Ft,tt,je,_e,xe);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(It,oe,wt,Ft,zt,_e,xe,Ne,Dt,mt,Ot.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(It,oe,wt,Ft,zt,_e,xe,Ne,Dt,Ot.data):L.texSubImage3D(It,oe,wt,Ft,zt,_e,xe,Ne,Dt,mt,Ot):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,wt,Ft,_e,xe,Dt,mt,Ot.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,wt,Ft,Ot.width,Ot.height,Dt,Ot.data):L.texSubImage2D(L.TEXTURE_2D,oe,wt,Ft,_e,xe,Dt,mt,Ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,On),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xs),oe===0&&B.generateMipmaps&&L.generateMipmap(It),ue.unbindTexture()},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&Oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Oe.setTextureCube(R,0):R.isData3DTexture?Oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Oe.setTexture2DArray(R,0):Oe.setTexture2D(R,0),ue.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,ue.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}};var ny={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},oo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Eg(e)}),this.register(function(e){return new Cg(e)}),this.register(function(e){return new Lg(e)}),this.register(function(e){return new Dg(e)}),this.register(function(e){return new Ug(e)}),this.register(function(e){return new Ng(e)}),this.register(function(e){return new Rg(e)}),this.register(function(e){return new Ig(e)}),this.register(function(e){return new Pg(e)}),this.register(function(e){return new Fg(e)}),this.register(function(e){return new zg(e)}),this.register(function(e){return new kg(e)}),this.register(function(e){return new Og(e)}),this.register(function(e){return new Bg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Ag,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Sg="KHR_mesh_quantization",zs={};zs[Qi]=rn.NEAREST;zs[Qf]=rn.NEAREST_MIPMAP_NEAREST;zs[ka]=rn.NEAREST_MIPMAP_LINEAR;zs[Vi]=rn.LINEAR;zs[$c]=rn.LINEAR_MIPMAP_NEAREST;zs[Zs]=rn.LINEAR_MIPMAP_LINEAR;zs[br]=rn.CLAMP_TO_EDGE;zs[ar]=rn.REPEAT;zs[Oo]=rn.MIRRORED_REPEAT;var iy={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},t3=new rt,sy=12,n3=1179937895,i3=2,ry=8,s3=1313821514,r3=5130562;function Vu(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function o3(n){return new TextEncoder().encode(n).buffer}function a3(n){return Vu(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function c3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Ba.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function ay(n){return Math.ceil(n/4)*4}function Tg(n,e=0){let t=ay(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function oy(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function l3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Ag=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Tg(f.result),m=new DataView(new ArrayBuffer(ry));m.setUint32(0,d.byteLength,!0),m.setUint32(4,r3,!0);let x=Tg(o3(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(ry));g.setUint32(0,x.byteLength,!0),g.setUint32(4,s3,!0);let p=new ArrayBuffer(sy),_=new DataView(p);_.setUint32(0,n3,!0),_.setUint32(4,i3,!0);let v=sy+g.byteLength+x.byteLength+m.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,g,x,m,d],{type:"application/octet-stream"}),w=new FileReader;w.readAsArrayBuffer(y),w.onloadend=function(){t(w.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===In?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ca&&(e=await this.decompressTextureAsync(e)),t instanceof Ca&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=oy();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),m=l.getImageData(0,0,o,a).data;for(let x=2;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),m=l.getImageData(0,0,o,a).data;for(let x=1;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Bo(c),f.colorSpace=Fs,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case rn.BYTE:case rn.UNSIGNED_BYTE:a=1;break;case rn.SHORT:case rn.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===rn.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=ay(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let m=i;m<i+s;m++){for(let x=0;x<e.itemSize;x++){let g;e.itemSize>4?g=e.array[m*e.itemSize+x]:(x===0?g=e.getX(m):x===1?g=e.getY(m):x===2?g=e.getZ(m):x===3&&(g=e.getW(m)),e.normalized===!0&&(g=Ba.normalize(g,e.array))),t===rn.FLOAT?u.setFloat32(h,g,!0):t===rn.INT?u.setInt32(h,g,!0):t===rn.UNSIGNED_INT?u.setUint32(h,g,!0):t===rn.SHORT?u.setInt16(h,g,!0):t===rn.UNSIGNED_SHORT?u.setUint16(h,g,!0):t===rn.BYTE?u.setInt8(h,g):t===rn.UNSIGNED_BYTE&&u.setUint8(h,g),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===rn.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Tg(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=rn.FLOAT;else if(e.array.constructor===Int32Array)a=rn.INT;else if(e.array.constructor===Uint32Array)a=rn.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=rn.SHORT;else if(e.array.constructor===Uint16Array)a=rn.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=rn.BYTE;else if(e.array.constructor===Uint8Array)a=rn.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=c3(e,i,s),l;t!==void 0&&(l=e===t.index?rn.ELEMENT_ARRAY_BUFFER:rn.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=oy();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==ts&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<g.length;p+=4)g[p+0]=e.data[p+0],g[p+1]=e.data[p+1],g[p+2]=e.data[p+2],g[p+3]=e.data[p+3];m.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(l3(d,s).then(g=>r.processBufferViewImage(g)).then(g=>{f.bufferView=g})):f.uri=Vc.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:zs[e.magFilter],minFilter:zs[e.minFilter],wrapS:zs[e.wrapS],wrapT:zs[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ca&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Vu(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===un&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,w=e.material.length;y<w;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=rn.LINES:e.isLineLoop?a=rn.LINE_LOOP:e.isLine?a=rn.LINE_STRIP:e.isPoints?a=rn.POINTS:a=e.material.wireframe?rn.LINES:rn.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let w=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(w))){l[y]=t.attributes.get(this.getUID(w));continue}m=null;let S=w.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=new Xt(new Uint16Array(S),w.itemSize,w.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),m=oo.Utils.toFloat32BufferAttribute(w));let A=this.processAccessor(m||w,o);A!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,w),l[y]=A,t.attributes.set(this.getUID(w),A))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],w=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let A={},b=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){b||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),b=!0);continue}let C=o.morphAttributes[M][S],I=M.toUpperCase(),D=o.attributes[M];if(t.attributes.has(this.getUID(C,!0))){A[I]=t.attributes.get(this.getUID(C,!0));continue}let z=C.clone();if(!o.morphTargetsRelative)for(let U=0,V=C.count;U<V;U++)for(let te=0;te<C.itemSize;te++)te===0&&z.setX(U,C.getX(U)-D.getX(U)),te===1&&z.setY(U,C.getY(U)-D.getY(U)),te===2&&z.setZ(U,C.getZ(U)-D.getZ(U)),te===3&&z.setW(U,C.getW(U)-D.getW(U));A[I]=this.processAccessor(z,o),t.attributes.set(this.getUID(D,!0),A[I])}h.push(A),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&w.push(T[S])}c.weights=y,w.length>0&&(c.extras={},c.extras.targetNames=w)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let g=!1;if(x&&o.index===null){let y=[];for(let w=0,T=o.attributes.position.count;w<T;w++)y[w]=w;o.setIndex(y),g=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,w=_.length;y<w;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let A=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(A+=":"+_[y].start+":"+_[y].count),t.attributes.has(A)?T.indices=t.attributes.get(A):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(A,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}g===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Sg])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];ny[s]&&ny[s].includes(i)&&(this.extensionsUsed[Sg]=!0,this.extensionsRequired[Sg]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Ba.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=oo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=bn.parseTrackName(u.name),f=bn.findNode(t,h.nodeName),d=iy[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;d===iy.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let g;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",x/=3):u.getInterpolation()===Ta?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new Xt(u.times,m)),output:this.processAccessor(new Xt(u.values,x)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Ct;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Xt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Vu(a,[0,0,0,1])||(r.rotation=a),Vu(c,[0,0,0])||(r.translation=c),Vu(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),a3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ls;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof ls?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Eg=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Cg=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Rg=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ig=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Pg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Lg=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Dg=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ug=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ng=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(t3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Fg=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},zg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},kg=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Og=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new Ct,l=new N,u=new Nn,h=new N;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new Xt(r,3)),ROTATION:i.processAccessor(new Xt(o,4)),SCALE:i.processAccessor(new Xt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};oo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=bn.parseTrackName(o.name),c=bn.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(kc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let m=0;m<h.times.length;m++)d[m*l+u]=h.values[m];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let m=this.insertKeyframe(h,o.times[d]);h.values[m*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new Xt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var Gi=Uint8Array,ks=Uint16Array,qg=Int32Array,Yg=new Gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zg=new Gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cy=new Gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),py=function(n,e){for(var t=new ks(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new qg(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},my=py(Yg,2),u3=my.b,Hg=my.r;u3[28]=258,Hg[258]=28;var gy=py(Zg,0),iL=gy.b,ly=gy.r,Gg=new ks(32768);for(wn=0;wn<32768;++wn)ao=(wn&43690)>>1|(wn&21845)<<1,ao=(ao&52428)>>2|(ao&13107)<<2,ao=(ao&61680)>>4|(ao&3855)<<4,Gg[wn]=((ao&65280)>>8|(ao&255)<<8)>>1;var ao,wn,Wu=(function(n,e,t){for(var i=n.length,s=0,r=new ks(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new ks(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new ks(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Gg[h]>>c]=l}else for(a=new ks(i),s=0;s<i;++s)n[s]&&(a[s]=Gg[o[n[s]-1]++]>>15-n[s]);return a}),qa=new Gi(288);for(wn=0;wn<144;++wn)qa[wn]=8;var wn;for(wn=144;wn<256;++wn)qa[wn]=9;var wn;for(wn=256;wn<280;++wn)qa[wn]=7;var wn;for(wn=280;wn<288;++wn)qa[wn]=8;var wn,Vd=new Gi(32);for(wn=0;wn<32;++wn)Vd[wn]=5;var wn,h3=Wu(qa,9,0);var f3=Wu(Vd,5,0);var xy=function(n){return(n+7)/8|0},vy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Gi(n.subarray(e,t))};var d3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hd=function(n,e,t){var i=new Error(e||d3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Hd),!t)throw i;return i};var co=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Hu=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Vg=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:_y,l:0};if(s==1){var o=new Gi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(w,T){return w.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new ks(f+1),m=Wg(t[u-1],d,0);if(m>e){var i=0,x=0,g=m-e,p=1<<g;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<m-d[_]),d[_]=e;else break}for(x>>=g;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}m=e}return{t:new Gi(d),l:m}},Wg=function(n,e,t){return n.s==-1?Math.max(Wg(n.l,e,t+1),Wg(n.r,e,t+1)):e[n.s]=t},uy=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new ks(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Gu=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},yy=function(n,e,t){var i=t.length,s=xy(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},hy=function(n,e,t,i,s,r,o,a,c,l,u){co(e,u++,t),++s[256];for(var h=Vg(s,15),f=h.t,d=h.l,m=Vg(r,15),x=m.t,g=m.l,p=uy(f),_=p.c,v=p.n,y=uy(x),w=y.c,T=y.n,S=new ks(19),A=0;A<_.length;++A)++S[_[A]&31];for(var A=0;A<w.length;++A)++S[w[A]&31];for(var b=Vg(S,7),M=b.t,C=b.l,I=19;I>4&&!M[cy[I-1]];--I);var D=l+5<<3,z=Gu(s,qa)+Gu(r,Vd)+o,U=Gu(s,f)+Gu(r,x)+o+14+3*I+Gu(S,M)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&D<=z&&D<=U)return yy(e,u,n.subarray(c,c+l));var V,te,G,de;if(co(e,u,1+(U<z)),u+=2,U<z){V=Wu(f,d,0),te=f,G=Wu(x,g,0),de=x;var we=Wu(M,C,0);co(e,u,v-257),co(e,u+5,T-1),co(e,u+10,I-4),u+=14;for(var A=0;A<I;++A)co(e,u+3*A,M[cy[A]]);u+=3*I;for(var se=[_,w],ge=0;ge<2;++ge)for(var ne=se[ge],A=0;A<ne.length;++A){var he=ne[A]&31;co(e,u,we[he]),u+=M[he],he>15&&(co(e,u,ne[A]>>5&127),u+=ne[A]>>12)}}else V=h3,te=qa,G=f3,de=Vd;for(var A=0;A<a;++A){var H=i[A];if(H>255){var he=H>>18&31;Hu(e,u,V[he+257]),u+=te[he+257],he>7&&(co(e,u,H>>23&31),u+=Yg[he]);var F=H&31;Hu(e,u,G[F]),u+=de[F],F>3&&(Hu(e,u,H>>5&8191),u+=Zg[F])}else Hu(e,u,V[H]),u+=te[H]}return Hu(e,u,V[256]),u+te[256]},p3=new qg([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_y=new Gi(0),m3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new Gi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=p3[e-1],f=h>>13,d=h&8191,m=(1<<t)-1,x=r.p||new ks(32768),g=r.h||new ks(m+1),p=Math.ceil(t/3),_=2*p,v=function(Me){return(n[Me]^n[Me+1]<<p^n[Me+2]<<_)&m},y=new qg(25e3),w=new ks(288),T=new ks(32),S=0,A=0,b=r.i||0,M=0,C=r.w||0,I=0;b+2<o;++b){var D=v(b),z=b&32767,U=g[D];if(x[z]=U,g[D]=z,C<=b){var V=o-b;if((S>7e3||M>24576)&&(V>423||!l)){u=hy(n,c,0,y,w,T,A,M,I,b-I,u),M=S=A=0,I=b;for(var te=0;te<286;++te)w[te]=0;for(var te=0;te<30;++te)T[te]=0}var G=2,de=0,we=d,se=z-U&32767;if(V>2&&D==v(b-se))for(var ge=Math.min(f,V)-1,ne=Math.min(32767,b),he=Math.min(258,V);se<=ne&&--we&&z!=U;){if(n[b+G]==n[b+G-se]){for(var H=0;H<he&&n[b+H]==n[b+H-se];++H);if(H>G){if(G=H,de=se,H>ge)break;for(var F=Math.min(se,H-2),k=0,te=0;te<F;++te){var Z=b-se+te&32767,le=x[Z],ve=Z-le&32767;ve>k&&(k=ve,U=Z)}}}z=U,U=x[z],se+=z-U&32767}if(de){y[M++]=268435456|Hg[G]<<18|ly[de];var Re=Hg[G]&31,Qe=ly[de]&31;A+=Yg[Re]+Zg[Qe],++w[257+Re],++T[Qe],C=b+G,++S}else y[M++]=n[b],++w[n[b]]}}for(b=Math.max(b,C);b<o;++b)y[M++]=n[b],++w[n[b]];u=hy(n,c,l,y,w,T,A,M,I,b-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=g,r.p=x,r.i=b,r.w=C)}else{for(var b=r.w||0;b<o+l;b+=65535){var L=b+65535;L>=o&&(c[u/8|0]=l,L=o),u=yy(c,u+1,n.subarray(b,L))}r.i=o}return vy(a,0,i+xy(u)+s)},g3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),x3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=g3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var v3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new Gi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return m3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},My=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Hi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function y3(n,e){return v3(n,e||{},0,0)}var wy=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=My(i,r[1]),r=r[0]),r instanceof Gi?t[o]=[r,a]:(t[o+="/"]=[new Gi(0),a],wy(r,o,t,i))}},fy=typeof TextEncoder<"u"&&new TextEncoder,_3=typeof TextDecoder<"u"&&new TextDecoder,M3=0;try{_3.decode(_y,{stream:!0}),M3=1}catch{}function Xu(n,e){if(e){for(var t=new Gi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(fy)return fy.encode(n);for(var s=n.length,r=new Gi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new Gi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return vy(r,0,o)}var Xg=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Hd(9),e+=i+4}return e},dy=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=Xg(l);Hi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Hd(10),Hi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Hi(n,e,t.crc),Hi(n,e+4,r<0?-r-2:r),Hi(n,e+8,t.size)),Hi(n,e+12,c),Hi(n,e+14,h),e+=16,o!=null&&(Hi(n,e,u),Hi(n,e+6,t.attrs),Hi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var m in l){var x=l[m],g=x.length;Hi(n,e,+m),Hi(n,e+2,g),n.set(x,e+4),e+=4+g}return u&&(n.set(a,e),e+=u),e},w3=function(n,e,t,i,s){Hi(n,e,101010256),Hi(n,e+8,t),Hi(n,e+10,t),Hi(n,e+12,i),Hi(n,e+16,s)};function by(n,e){e||(e={});var t={},i=[];wy(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=Xu(o),f=h.length,d=l.comment,m=d&&Xu(d),x=m&&m.length,g=Xg(l.extra);f>65535&&Hd(11);var p=u?y3(c,l):c,_=p.length,v=x3();v.p(c),i.push(My(l,{size:c.length,crc:v.d(),c:p,f:h,m,u:f!=o.length||m&&d.length!=x,o:s,compression:u})),s+=30+f+g+_,r+=76+2*(f+g)+(x||0)+_}for(var y=new Gi(r+22),w=s,T=r-s,S=0;S<i.length;++S){var h=i[S];dy(y,h.o,h,h.f,h.u,h.c.length);var A=30+h.f.length+Xg(h.extra);y.set(h.c,h.o+A),dy(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+A+(h.m?h.m.length:0)}return w3(y,s,i.length,T,w),y}var hs=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(m=>{d.push(`${t}		${m}`)}),d.push(`${t}	}`),d.join(`
`)}else return`${h} = ${f}`}),s=i.length?` (
${i.map(u=>`${t}	${u}`).join(`
`)}
${t})`:"",r=this.properties.map(u=>{let h=u.property,f=u.metadata.length?` (
${u.metadata.map(d=>`${t}		${d}`).join(`
`)}
${t}	)`:"";return`${t}	${h}${f}`}),o=this.children.map(u=>u.toString(e+1)),a=[];if(r.length>0&&a.push(...r),o.length>0){r.length>0&&a.push("");for(let u=0;u<o.length;u++)a.push(o[u]),u<o.length-1&&a.push("")}let c=a.join(`
`),l=this.type?this.type+" ":"";return`${t}def ${l}"${this.name}"${s}
${t}{
${c}
${t}}`}},Wd=class{constructor(){this.textureUtils=null}setTextureUtils(e){this.textureUtils=e}parse(e,t,i,s){this.parseAsync(e,s).then(t).catch(i)}async parseAsync(e,t={}){t=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},t);let i=new Set,s={},r="model.usda";s[r]=null;let o=new hs("Root","Xform"),a=new hs("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let c="Scene",l=new hs(c,"Xform");l.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${c}"`]),l.addMetadata("sceneName",`"${c}"`),t.includeAnchoringProperties&&(l.addProperty(`token preliminary:anchoring:type = "${t.ar.anchoring.type}"`),l.addProperty(`token preliminary:planeAnchoring:alignment = "${t.ar.planeAnchoring.alignment}"`)),a.addChild(l);let u,h={},f={};Cy(e,l,h,i,s,t);let d=I3(h,f,t.quickLookCompatible);u=Ey()+`
`+o.toString()+`

`+d.toString(),s[r]=Xu(u),u=null;for(let x in f){let g=f[x];if(g.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");g=await this.textureUtils.decompress(g)}let p=b3(g.image,g.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let m=0;for(let x in s){let g=s[x],p=34+x.length;m+=p;let _=m&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[g,{extra:{12345:y}}]}m=g.length}return by(s,{level:0})}};function Ay(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function b3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var ws=7;function Ey(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Cy(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=T3(u);s[f]=Xu(Ey()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=S3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=D3(c,i):l=Ry(c,i);l&&(e.addChild(l),Cy(c,l,t,i,s,r))}}function Ry(n,e){let t=Ay(n,e),i=Iy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function S3(n,e,t,i){let s=Ry(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function Iy(n){let e=n.elements;return`( ${Gd(e,0)}, ${Gd(e,4)}, ${Gd(e,8)}, ${Gd(e,12)} )`}function Gd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function T3(n){let e=new hs("Geometry"),t=A3(n);return e.addChild(t),e}function A3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new hs(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${E3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${C3(n)}]`),s.addProperty(`normal3f[] normals = [${$g(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${$g(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${R3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${$g(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function E3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function C3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function $g(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(ws)}, ${r.toPrecision(ws)}, ${o.toPrecision(ws)})`)}return t.join(", ")}function R3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(ws)}, ${1-s.toPrecision(ws)})`)}return e.join(", ")}function I3(n,e,t=!1){let i=new hs("Materials");for(let s in n){let r=n[s];i.addChild(P3(r,e,t))}return i}function P3(n,e,t=!1){let i=new hs(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),m=o.rotation,x=Math.sin(m),g=Math.cos(m);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=g-1):(d.x+=x*f.x,d.y+=(1-g)*f.y);let p=new hs(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new hs(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(m*(180/Math.PI)).toFixed(ws)}`),_.addProperty(`float2 inputs:scale = ${Ty(f)}`),_.addProperty(`float2 inputs:translation = ${Ty(d)}`),_.addProperty("float2 outputs:result");let v=new hs(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${L3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===Fs?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===un&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new hs("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${Sy(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new rt(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${Sy(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new rt(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new rt(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new rt(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new rt(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new rt(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function Sy(n){return`(${n.r}, ${n.g}, ${n.b})`}function L3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Ty(n){return`(${n.x}, ${n.y})`}function D3(n,e){let t=Ay(n,e),i=Iy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(ws)}, ${n.far.toPrecision(ws)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(ws):a=n.getFilmWidth().toPrecision(ws),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(ws):c=n.getFilmHeight().toPrecision(ws),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(ws);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(ws);s.addProperty(`float focusDistance = ${u}`)}return s}function qu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Sn,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Py(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=Py(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Py(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Xt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var lo=Object.freeze({width:210,height:297,caliper:.175}),Ly=lo.width/lo.height,Dy=2.8,sl=Dy*Ly,pn=2/Ly,Uy=lo.caliper*Dy/lo.height,qo=lo.caliper*2/lo.width,Ar=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function Ny(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let g=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+g*l;i[x]=i[x-1]+Math.sqrt(g*g*c*c+p*p)}let m=sl/i[n];o[h]=f;for(let x=1,g=1;x<=n;x++){let p=x*i[n]/n;for(;g<n&&i[g]<p;)g++;let _=(p-i[g-1])/(i[g]-i[g-1]);o[h+x]=f+m*(r(h+g-1)*(1-_)+r(h+g)*_-f),a[h+x]=d+m*(s[g-1]*(1-_)+s[g]*_-d)}}}}function U3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(pn*.5))**4}function Ya(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+U3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/pn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function Za(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var Fy=new WeakMap;function N3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=Fy.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];Fy.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function zy(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new kt(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new cr,c=[],l=pn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let m=e[d];if(!m.visible)continue;let{matrixWorld:x,scale:g,material:p}=m,_=p.uniforms,v=_.cloth.value,y=p.transparent?m.renderOrder:0;if(f&&y<f.order)continue;let w=_.flexure?.value,T=(w?Math.abs(w.x)+Math.max(Math.abs(w.y),Math.abs(w.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(g.x,l*g.y,(T+.002)*g.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){Ya(m.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),Za(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||N3(t[d],S.uv)&&(f={object:m,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function F3(n){let e=n.map(({pts:i,r:s})=>{let r=new us(i.map(o=>new N(...o)),!1,"catmullrom",.5);return new Kr(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=qu(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function z3(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new Sn;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new Xt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,w)=>v.copyAt(w,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,m]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(m[1]-f[1])<(d[1]-f[1])*(m[0]-f[0]),g=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?g.push(v,y,v+1,y,y+1,v+1):g.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(g),l}function ky(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function k3(n){let e=n.attributes.normal,t=new N;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function O3(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Us(t);return r.colorSpace=In,r.userData.poseOnly=!0,r}function Xd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?F3(l):c?z3(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let w=u.index.array;u.setIndex(Array.from(t?w.slice(y.start,y.start+y.count):w.slice(0,y.start)))}Ya(h,h,f,v,t),u.computeVertexNormals()}r.side===hi&&ky(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,m=t?O3(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new rt(a?e.thread:16777215),g=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);g&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new fn({color:x,side:r.side===un&&!l?un:vs,roughness:r.roughness??.79,metalness:g&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&m?.image&&!m.isDataTexture&&m.image.width>1&&m.image.height>1&&(p.map=m);let _=new kt(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&Za(h,d.cloth?.value)&&u.computeVertexNormals(),k3(u),_}function Oy(n,e,t){let i=new xn;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=Xd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(Xd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new _s().setFromObject(i,!0),o=r.getCenter(new N);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function By(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function Vy(n,e){let t=new ls;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==un)continue;let a=o.geometry,c=ky(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=qu([a,c]),o.material.side=vs,a.dispose(),c.dispose()}let r=await new Wd().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new oo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{By(n)}}var Yu;function Jg(){Yu?.()}function Hy(n,e){Jg();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,Yu===o&&(Yu=null),window.removeEventListener("pagehide",o),s.remove(),By(n))};Yu=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(Yu=null,s.remove(),c=new nl({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let m=new ls,x=new ni(60,1,.01,25),g=new xn;g.add(n),g.visible=!1,g.matrixAutoUpdate=!1,u=new kt(new Au(.055,.067,46).rotateX(-Math.PI/2),new Ea({color:16733490,side:un})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new io(16776180,2.1);p.position.set(1,2,-1),m.add(g,u,p,new Ua(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(g.matrix.copy(u.matrix),g.matrixWorldNeedsUpdate=!0,g.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(m,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var Wy=(n,e,t)=>n+(e-n)*t,Gy=(n,e,t)=>"#"+new rt(n).lerp(new rt(e),t).getHexString();function Xy(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?Gy(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?Gy(c,e.tint,e.environment):s.color},u=e.scatter>=0?Wy(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function qy(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=Mi[n.paper],h=Mi[e?.paper]||u,f=e?.material||0,d=(g,p)=>Wy(g,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new rt(h.color),f);for(let g of o)g.map?.userData.leaf?.paper||(g.color.copy(s.value),g.userData.sheetStock.value.copy(r.value),g.bumpScale=16e-5*r.value.z);for(let g of a)g.color.copy(s.value).multiplyScalar(.978);for(let g of c)g.color.set(n.binding);let m=e?.finish&&e.finish!==l.finish,x=m&&f>=.5?e.finish:l.finish;i.value.x=Object.keys(Vh).indexOf(x),i.value.y=l.strength/100*(m?Math.abs(1-2*f):1)}function Yy(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,He((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new N(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new N(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function B3(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((g,[,p])=>g+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(g,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(g=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,w=Math.sin(v)*g,T=e*(o-t)+y*t,S=g*(a-t)+w*t;return{x:T,y:S,nx:y,ny:w,d:y*T+w*S}})),f=n.index?.array||u.map((g,p)=>p),d=[];for(let g=0;g<f.length;g+=3){let p=[u[f[g]],u[f[g+1]],u[f[g+2]]];for(let _ of h)for(let{nx:v,ny:y,d:w}of _){if(!p.length)break;let T=A=>v*A[0]+y*A[1]-w;if(p.every(A=>T(A)<1e-7))continue;let S=[];for(let A=0;A<p.length;A++){let b=p[A],M=p[(A+1)%p.length],C=T(b),I=T(M);C<=0&&S.push(b),C>0!=I>0&&S.push(b.map((D,z)=>D+(M[z]-D)*C/(C-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let g=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(g(v,s.z),g(y,s.z),g(v,r.z),g(v,r.z),g(y,s.z),g(y,r.z))}}if(!d.length||d[0].length!==l)return n;let m=new Sn,x=0;for(let[g,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];m.setAttribute(g,new Xt(_,p.itemSize)),x+=p.itemSize}return m.normalizeNormals(),m}function Zy(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?B3(o,r.userData.board||1,c,a):o,s.r=c)}}}function qd(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function Yd(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=qd(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var Zu=class n extends kt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ni;let i=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ji,h=new N,f=new N,d=new N,m=new Ct,x=new N(0,0,-1),g=new qt,p=new N,_=new N,v=new qt,y=new Ct,w=this.camera,T=new ys(r,o,{samples:l,type:Wo}),S=new Qn({name:c.name!==void 0?c.name:"unspecified",uniforms:Nd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(A,b,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),m.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(h),w.lookAt(_),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(w.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=w.projectionMatrix;v.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(v)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-a,I.elements[14]=g.w,i.visible=!1;let D=A.getRenderTarget(),z=A.xr.enabled,U=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(b,w),A.xr.enabled=z,A.shadowMap.autoUpdate=U,A.setRenderTarget(D);let V=M.viewport;V!==void 0&&A.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};Zu.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var $u=new N;function $s(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;$u.copy(e),$u[i]=0,$u.normalize();let l=.5*o/(o+a),u=1-$u.angleTo(n)/c;return Math.sign($u[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Er=class n extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new N,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=$s(x,l,"z","y",r,i),d[_+1]=1-$s(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-$s(x,l,"z","y",r,i),d[_+1]=1-$s(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-$s(x,l,"x","z",r,e),d[_+1]=$s(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-$s(x,l,"x","z",r,e),d[_+1]=1-$s(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-$s(x,l,"x","y",r,e),d[_+1]=1-$s(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=$s(x,l,"x","y",r,e),d[_+1]=1-$s(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var $y=`
 uniform vec3 skyTop,skyFoot;
 uniform sampler2D skyPhoto;
 uniform vec4 skyInfo;
 vec3 skyAt(vec2 uv){
  if(skyInfo.x>2.5){
   vec2 st=(uv-.5)*vec2(min(1.,skyInfo.y),min(1.,1./skyInfo.y))+.5;
   return texture2D(skyPhoto,st).rgb;
  }
  if(skyInfo.x>1.5)return mix(skyFoot,skyTop,smoothstep(-.1,1.08,uv.y*.88+uv.x*.12));
  return skyTop;
 }
`,Jy=$y+`
 uniform vec4 roomLight;
 uniform vec3 edgeA,edgeB;
 uniform sampler2D edgeArt;
 uniform float edgeStyle;
 float gobo(vec3 p){
  if(roomLight.x<.5)return 1.;
  vec2 hit=p.xy-p.z*vec2(-.76,.46);
  vec2 q=mat2(.93,.367,-.367,.93)*hit+vec2(.38,.6)+vec2(.74,.52)*sin(roomLight.y);
  float softness=.035+.018*abs(p.z);
  if(roomLight.x>1.5){
   float band=abs(fract(q.y*1.83)-.5);
   return .55+.57*smoothstep(.15-softness,.15+softness,band);
  }
  vec2 muntin=smoothstep(vec2(.037-softness),vec2(.037+softness),abs(q));
  float reach=1.-smoothstep(2.2,2.95,max(abs(q.x),abs(q.y)));
  return .58+.64*muntin.x*muntin.y*reach;
 }
`,Ky=`
 // Neutral seamless sweep or a continuous photo backing with real contact shadows.
 float finishId=roomLight.z;
 if(finishId>.5||skyInfo.x>.5){
   vec2 screen=gl_FragCoord.xy/skyInfo.zw;
   vec3 tint=skyAt(screen);
   vec3 base=skyInfo.x>.5?tint:vec3(1.);
   vec2 uv=coord;
   float fleck=texture2D(surfaceTex,uv*.74).g-.51;
   if(finishId>1.5&&finishId<2.5){
    base*=vec3(.69,.82,.83)*(.9+.12*abs(sin(uv.x*.43-uv.y*.24)));
   }else if(finishId>2.5&&finishId<3.5){
    float brush=texture2D(surfaceTex,uv*vec2(.04,4.)).g-.54;
    float line=.5+.5*cos(.88*uv.x+.39*uv.y);
    base*=vec3(.62,.67,.72)*(.4+.56*line+.12*brush+.048*tooth);
   }else if(finishId>3.5&&finishId<4.5){
    base*=vec3(.66,.56,.47)*(.76+.87*fleck+.075*tooth);
   }else if(finishId>4.5&&finishId<5.5){
    float haze=texture2D(surfaceTex,uv*.037).g;
    float grit=texture2D(surfaceTex,uv*.32).r;
    base*=vec3(.55,.53,.49)*(.42+.23*grit+.29*haze+.115*tooth);
   }else if(finishId>5.5&&finishId<6.5){
    float wave=sin(uv.y*3.1+sin(uv.x*1.4))+sin(uv.y*1.3+uv.x*.63);
    float ring=sin(uv.y*51.+wave*3.9+1.5*sin(uv.y*9.));
    float seam=1.-smoothstep(.0,.012,abs(fract(uv.y*1.63)-.5));
    float grain=texture2D(surfaceTex,vec2(uv.x*.19,uv.y*2.7)).g-.49;
    base*=vec3(.51,.249,.102)*(.84+.084*ring+.088*wave+.23*grain+.07*tooth-.34*seam);
   }else if(finishId>6.5)base*=vec3(.19,.21,.23);
   vec3 shade=clamp(regular*1.17,vec3(.27),vec3(1.));
   vec3 contact=mix(ao,vec3(1.),roomLight.w);
   outgoingLight=base*shade*contact*brightness;
   if(finishId>1.5)outgoingLight*=1.09-.12*smoothstep(.45,5.1,length(uv));
 }
`,jy=`
 if(edgeStyle>.5){
   float vertical=clamp(worldSheet.y/2.82+.5,0.,1.);
   float across=clamp(worldSheet.z/.18,0.,1.);
   vec3 shade=edgeA;
   if(edgeStyle>3.5)shade=texture2D(edgeArt,vec2(across,vertical)).rgb;
   else if(edgeStyle>2.5)shade=mix(edgeB,edgeA,vertical);
   float lum=dot(outgoingLight,vec3(.27,.57,.16));
   if(edgeStyle>1.5&&edgeStyle<2.5){
    vec3 shine=reflect(-normalize(vViewPosition),normalize(normal));
    float streak=pow(.5+.5*sin(shine.x*9.+shine.z*6.),6.);
    outgoingLight=shade*(.31+lum*1.19+streak*.67)+vec3(.96,.91,.8)*streak*.36;
   }else outgoingLight=shade*(.19+lum*1.05);
 }
`;function Qy(){return{skyInfo:{value:new qt(0,1,1,1)},skyTop:{value:new rt},skyFoot:{value:new rt},skyPhoto:{value:null},roomLight:{value:new qt},edgeA:{value:new rt},edgeB:{value:new rt},edgeArt:{value:null},edgeStyle:{value:0}}}function V3(n){let e=new Zu(new Mn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function H3(n){let e=new fn({roughness:.65}),t=new fn({roughness:.8}),i=new fn({roughness:.63}),s=new fn({roughness:.79}),r=[[new Er(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Er(1.991,2.81,.131,2,.009),t,.043,0,.09],[new Mn(2.026,2.853),i,.008,0,.1805],[new Mn(.171,2.827),s,-1.035,0,.0895]],o=new Ei,a=r.map(([c,l,u,h,f],d)=>{let m=new du(c,l,84);m.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],m.frustumCulled=!1,m.castShadow=d===0,m.receiveShadow=!0,n.add(m);let x=new Ct().compose(new N(u,h,f),new Nn().setFromEuler(new es(0,d===3?-Math.PI/2:0,0)),new N(1,1,1));return{mesh:m,local:x}});return(c,l,u,h,f,d,m,x)=>{let g=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let w=0;w<y;w++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,m+d*w),o.rotation.set(0,0,.046*Math.sin(w*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:A,local:b}of a)A.setMatrixAt(g,new Ct().multiplyMatrices(o.matrix,b));g++}}for(let{mesh:p}of a)p.visible=!!g,p.count=g,p.instanceMatrix.needsUpdate=!0}}function e_(n,e,t,i,s){let r=new kt(new Mn(2,2),new Qn({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:$y+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new xn;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new xn;o.add(a);let c=H3(a),l=new fn({roughness:.64}),u=new kt(new Ia(1,1,1,96),l),h=new kt(new Er(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let g of[u,h])g.castShadow=!0,g.receiveShadow=!0,o.add(g);let f,d=0,m="",x;return{step(g,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,g)*.001,!0)},prepare(g,p,_,v,y,w,T,S,A){let b=g.design,M=b.stage,C=b.build,I=p("backdrop"),D=I?.image,z=A??d,{width:U,height:V}=s.domElement,te=M.sky==="photo"&&!I?"color":M.sky,G=Object.keys(Hh).indexOf(M.ground),de=te!=="stock"||G>0||M.mount!=="none"||M.copies>1||M.stack>1||!!M.float||M.window!=="none";r.visible=!S&&(te!=="stock"||M.ground==="white"),i.skyTop.value.set(te==="stock"?"#ffffff":M.color),i.skyFoot.value.set(M.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(Jp).indexOf(te),D?U*D.height/V/D.width:1,U,V);let we=M.float*.011,se=v*(M.stack-1),ge=M.mount==="none"?0:M.height*.01,ne=we*(1+.166*Math.sin(z*1.41)),he=se+ge;i.roomLight.value.set(["none","panes","blinds"].indexOf(M.window),z*M.drift*.013,G,Math.min(1,he*4+ne*3)),i.edgeA.value.set(C.ink),i.edgeB.value.set(C.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=C.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(C.edge);let H=y?1.06:2.08,F=(H+Math.ceil((M.copies-1)/2)*2.35)*t.x,k=[y,M.copies,M.stack,v,g.binding,C.ink,C.edge,b.media.spine,!!p("spine")].join("|");(m!==k||_!==x)&&(c(g,b,t,_,p,v,-se,H),m=k,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-he,o.visible=!w,h.visible=M.mount==="block"||M.mount==="plate",u.visible=M.mount==="disc",h.scale.set(F+.49,t.y*1.88,ge);let Z=Math.hypot(F,t.y*1.62)+.27;u.scale.set(Z,ge,Z),h.position.z=u.position.z=-se-ge*.5-.003,l.color.set(M.standColor),l.transparent!==(M.mount==="plate")&&(l.transparent=M.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let le=!S&&!w&&M.ground!=="none"&&(!T||de),ve=le&&["glass","steel","mirror"].includes(M.ground)&&M.reflection>0;return ve&&!f&&(f=V3(n)),f&&(f.visible=ve,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=M.reflection*.01*(M.ground==="mirror"?1:M.ground==="glass"?.52:.29)),{visible:le,custom:de,lifted:ne,shift:he,at:z,pitch:we*.073*Math.cos(z*1.23),yaw:we*.08*Math.sin(z*.92),scale:M.copies>1?Math.max(1,F/H*.92):1+Math.min(.6,(he+we)*.215)}},orient(g){f&&(f.visible=f.visible&&g)}}}function t_(n){let e=new ls,t=new Na(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new qe},px:{value:new qe},invertPV:{value:new Ct},oldPV:{value:new Ct}},a=new Qn({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;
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
  vec4 c=texture2D(rgb,st);
  float size=length(speed)+radius;
  if(size>0.00015){
   for(int i=1;i<=16;i++){
    float q=float(i)/16.;
    float a=2.399963*float(i);
    vec2 delta=vec2(cos(a),sin(a))*px*sqrt(q)*radius;
    c+=texture2D(rgb,clamp(st+delta+speed*(q-.5),0.,1.));
   }
   c/=17.;
  }
  gl_FragColor=c;
  #include <colorspace_fragment>
 }`});e.add(new kt(new Mn(2,2),a));let c=new Ct;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:m,height:x}=n.domElement;(!i||i.width!==m||i.height!==x)&&(i?.dispose(),s=-1,i=new ys(m,x,{depthTexture:new Ra(m,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/m,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let g=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&g>0&&g<.24?d.blur/100*Math.min(2,1/(24*g)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:Ja,max:uo,sin:bs,cos:Zd,exp:Kg,abs:n_,sqrt:rl,PI:$a}=Math;function G3(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=rl(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function i_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=n_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function s_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*$a/180,a=Zd(o)*n.wind/100,c=bs(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*$a/180,f=n.depth/100,d=s*n.x/100,m=r*n.y/100,x=n.tether/100,g=n_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,w,T,S=1)=>{let A=1/rl(S),b=uo(0,i-.18*(S-1)*(1-Kg(-i*2))),M=y*2.39996,C=b*1.63+M,I=A*(.68+.21*bs(C)+.09*bs(C*2.27))*(1-Kg(-2*T)),D=l*Kg(-2.41*T)*bs(T*$a*3.6)*bs(T*$a),z=v.x*(1+D)+a*s*.61*I+u*s*.12*(bs(b*1.56+M)+.36*Zd(b*3.35+y)),U=v.y*(1+D)+c*r*.68*I+u*r*.16*(Zd(b*1.79+M)+.31*bs(b*4.12-y)),V=v.z*f+u*2*bs(b*2.1+y*1.1)+(f-1)*3.2*bs(M),te=U-p*G3(uo(0,r*.84+p*U),g*rl(S),.08+.78*l,uo(0,b-w*.45)),G=x*(1+.08*l*bs(3*b+M))*(.91+.09*T),de=n.paper&&n.collisions?uo(0,G-.48):0,we=1-G+de*de/(de+.25);return _.dx=T*(z*we+d*G-v.x),_.dy=T*(te*we+m*G-v.y),_.dz=T*(Ja(30,V*we+n.z*G+.008*w*x)-v.z),_.angle=T*h*b,_.curl=T*((.16*u+.001*n.wind)*Zd(3.41*b+M)+l*.14*bs(C))*Ja(1.2,.72+.63*l),_}}function r_(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=Ja(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?uo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function o_(n,e=1){let t=Ja(2.5,uo(.42,n/140));return{mass:t,flex:Ja(1.95,uo(.22,(t*e)**-1.42))}}function a_(n,e,t,i){let s=.23+.17*i+.08/rl(t),r=Ja(1,.79+.09*i+.076/rl(t)),o=Ja(1,uo(0,(n/e-s)/(r-s))),a=He(o/.8),c=uo(0,(o-.73)/.27),l=.125*bs(c*$a)*(1-c)/rl(t);return{slide:a,hop:l,rest:He(o),impact:bs(o*$a)*bs(o*$a)}}var ol=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;function c_(n){let e=ol.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=ol.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return ol;let i=n?10:14,s=n?16:28;return ol.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 uv=shadowCoord.xy,texel=1./shadowMapSize;
  float z=shadowCoord.z;
  mat2 spin=mat2(-.73736888,.67549029,-.67549029,-.73736888);
  // Project each offset back to the local receiver plane. Without this
  // correction a large light makes a grazing sheet shadow itself.
  vec3 dx=dFdx(shadowCoord.xyz),dy=dFdy(shadowCoord.xyz);
  float det=dx.x*dy.y-dx.y*dy.x;
  vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dy.z*dx.x-dx.z*dy.x);
  slope=clamp(slope*sign(det)/max(abs(det),1.e-14),vec2(-1.25),vec2(1.25));
  float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.0058388))));
  vec2 seed=vec2(cos(angle),sin(angle)),disk=seed;
  // Search across the entire projected light, including its lit side. A
  // quadratic spiral keeps the close contacts between pages well sampled.
  float cone=.161*shadowRadius;
  float limit=.014*shadowRadius;
  float gapSum=0.,weightSum=0.;
  for(int i=0;i<${i};i++){
    float t=(float(i)+.45)/${i}.;
    float reach=.66*texel.x+limit*t*t;
    vec2 delta=disk*reach;
    float dz=z+dot(slope,delta)-unpackRGBAToDepth(texture2D(shadowMap,uv+delta));
    float weight=smoothstep(.50,1.15,cone*dz/reach)*step(.00018,dz);
    gapSum+=weight*dz;weightSum+=weight;
    disk=spin*disk;
  }
  float separation=gapSum/max(.0001,weightSum);
  float radius=min(limit,.93*texel.x+cone*separation);
  disk=vec2(-seed.y,seed.x);
  shadow=0.;
  for(int i=0;i<${s};i++){
    float t=(float(i)+.5)/${s}.;
    vec2 delta=disk*radius*sqrt(t);
    float depth=z+dot(slope,delta)-.038*length(delta);
    shadow+=(1.5-t)*texture2DCompare(shadowMap,uv+delta,depth);
    disk=spin*disk;
  }
  shadow/=${s}.;
 `+ol.slice(t)}var l_=`
 uniform vec2 paperTrace[21];
 vec2 tracePoint(int i, float y){
   vec2 b=paperTrace[i+7];
   return mix(b,y<0.?paperTrace[i]:paperTrace[i+14],min(abs(y)/1.4,1.));
 }
 // Integrate the changing solid angle of each strip as seen by a point
 // on the resting sheet. A distant leaf casts a softer, cooler shadow.
 vec2 sheetOcclusion(vec3 p){
   vec2 from=tracePoint(0,p.y);
   float minD=10.,horizon=0.;
   float lip=1.-smoothstep(1.22,1.63,abs(p.y));
   for(int i=1;i<7;i++){
     vec2 to=tracePoint(i,p.y);
     vec2 v=to-from,q=p.xz-from;
     vec2 nearPt=from+v*clamp(dot(q,v)/max(dot(v,v),.000001),0.,1.);
     vec2 sep=p.xz-nearPt;
     minD=min(minD,dot(sep,sep));
     vec2 a=from-p.xz,b=to-p.xz;
     float av=a.x*inversesqrt(.00001+dot(a,a)),bv=b.x*inversesqrt(.00001+dot(b,b));
     horizon+=abs(av-bv)*.5*smoothstep(.0,.06,max(a.y,b.y))/(1.+.65*abs(a.y+b.y));
     from=to;
   }
   return vec2(exp(-6.3*sqrt(minD)),min(horizon,1.)*lip);
 }
`;function u_(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Us(e);return i.anisotropy=4,i}var h_=`
 uniform vec2 pileHeight;
 uniform float flax,layerRise,caseMode,brightness,turnLight;
 uniform vec3 flatRef,outerColor;
 uniform sampler2D floorTex,lightTex,surfaceTex,stitchMap;
 uniform float opacityPaper,turnPhase;
 uniform vec2 raySlope;
 varying vec3 worldSheet;
 varying float paperSpan;
 uniform float closingAngle;
 float fineFibre(vec2 uv){
   vec3 h=fract(uv.xyx*vec3(.1031,.1030,.0973));
   h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
 }
 vec3 daylight(vec2 xy){
   float edge=dot(xy,vec2(.802,-.597));
   float sky=smoothstep(.55,3.18,edge);
   float reveal=smoothstep(-3.68,-1.15,edge);
   float sun=1.-smoothstep(.34,1.91,abs(xy.y+.25*xy.x-.18));
   vec3 gain=mix(vec3(.66,.70,.78),vec3(1.12,1.106,1.08),reveal);
   gain*=mix(vec3(1.),vec3(.68,.705,.76),sky);
   return mix(vec3(1.),gain*(.98+.055*sun),flax);
 }
 // Compress just the bright shoulder, preserving ink and mid-tone contrast.
 vec3 shoulder(vec3 c){
   vec3 excess=max(vec3(0.),c-.76);
   return min(vec3(.76),c)+.24*excess/(excess+.24);
 }
`,f_=`
 vec2 bounds=mix(vec2(2.09*cos(.47*layerRise),1.43),vec2(.99,1.423),caseMode);
 vec2 at=coord-vec2(.03*caseMode,0.);
 vec2 b=abs(at)-bounds;
 float gap=length(max(b,vec2(0.)));
 float liftAtPoint=layerRise*smoothstep(.02,1.92,abs(coord.x))*(1.-caseMode);
 float pile=mix(mix(pileHeight.x,pileHeight.y,smoothstep(-.16,.16,coord.x)),.168,caseMode);
 float height=pile+liftAtPoint*.78;
 float contact=.49*exp(-gap*83.-liftAtPoint*11.)+.245*exp(-gap*16.-liftAtPoint*3.);
 float broad=.175*exp(-gap*3.55-liftAtPoint*1.6);
 vec2 projectedEdge=abs(at+raySlope*(.84*height))-(bounds-vec2(.039,.025));
 float penumbra=.038+height*.46;
 float shade=1.-smoothstep(-penumbra*.5,penumbra,max(projectedEdge.x,projectedEdge.y));
 vec3 ao=vec3(1.)-vec3(1.,.965,.905)*(contact+broad);
 ao*=1.-.36*shade*exp(-liftAtPoint*1.4);
 vec2 uvSet=coord/10.6+.5;
 vec3 stone=texture2D(floorTex,clamp(uvSet,.001,.999)).rgb;
 float border=smoothstep(.31,.52,max(abs(uvSet.x-.5),abs(uvSet.y-.5)));
 stone=mix(stone,outerColor,border);
 float linen=texture2D(surfaceTex,coord*1.13).r-.53;
 vec3 table=regular*stone*ao*daylight(coord);
 float falloff=1.-.17*flax*smoothstep(1.3,4.45,length(at*vec2(.84,1.)));
 outgoingLight=table*(1.055+tooth*.038)*brightness*(1.+flax*.69*linen)*falloff;
`,d_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,p_=`
 vec3 nWorld=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 vWorld=normalize(cameraPosition-worldSheet);
 vec3 lamp=normalize(vec3(raySlope,1.));
 float fibreSheen=pow(1.-clamp(dot(nWorld,vWorld),0.,1.),4.);
 vec3 reflected=reflect(-vWorld,nWorld);
 float facing=max(0.,dot(reflected,lamp));
 float grazing=pow(facing,13.+inkDepth*14.);
 // Broad rectangular highlight from the softbox, stretched along the fold.
 vec3 mirror=reflected-normalize(vec3(-.58,.55,1.));
 float windowLight=exp(-dot(mirror*mirror,vec3(4.1,2.15,3.55)));
 float keyLevel=smoothstep(.035,.69,dot(regular,vec3(.23,.65,.12))+.20*inkDepth);
 vec3 gleam=incoming*brightness*(.014+.028*inkDepth)*grazing*keyLevel;
 gleam+=brightness*(.025+flax*.018)*windowLight*vec3(1.,.966,.88)*(1.-.68*inkDepth);
 outgoingLight+=gleam+incoming*.03*fibreSheen*(1.-.72*inkDepth);
 float hinge=mix(abs(worldSheet.x),paperSpan,smoothstep(0.,.19,closingAngle));
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z));
 float gutter=exp(-hinge*10.4)*inSpine;
 float ridge=exp(-pow(abs(hinge-.155)*7.5,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.238,.286,.326);
 outgoingLight+=incoming*diffuseColor.rgb*brightness*(vec3(.036,.021,.012)*gutter+.061*ridge*keyLevel);
 // Registration is in the sheet's UV frame, even when it twists in the air.
 float speck=fineFibre(floor(vBumpMapUv*vec2(1240.,1420.)))-.5;
 float detail=1.-smoothstep(.002,.01,fwidth(vBumpMapUv.x));
 // Multiple scales of pulp locked to UVs. Filter fibres smaller than
 // a pixel to keep quiet shadows when the book turns.
 vec2 uvF=vBumpMapUv;
 float coarse=texture2D(surfaceTex,uvF*.293).g-.5;
 float fibre=texture2D(surfaceTex,vec2(uvF.x*1.94+uvF.y*.42,uvF.y*.49)).r-.5;
 float grainMix=grain*.47+fibre*.19*detail+coarse*.135;
 outgoingLight*=1.+grainMix*(1.-.36*inkDepth)+speck*(.009+.025*detail);
 outgoingLight+=vec3(.006,.004,.002)*fibreSheen*detail;
`,m_=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function g_(n,e,t){let i=new xn;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new xn,r=new xn;i.add(s,r);let o=new fn({roughness:.82}),a=new fn({color:14276817,metalness:.38,roughness:.23}),c=new fn({roughness:.73,side:un});function l(I,D,z,U,V,te,G){let de=new kt(z,U);return de.name=D,de.castShadow=de.receiveShadow=!0,de.position.set(V,te,G),I.add(de),de}function u(I,D,z,U,V,te,G,de,we){return l(I,D,new Er(z,U,V,2,Math.min(.01,V*.41,z*.41,U*.41)),te,G,de,we)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new us([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new N(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new Kr(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new fn({roughness:.43,alphaTest:.32}),m=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new gu(.253,72),d,-.514,-.86,.203);m.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new Mn(.58,.58),new fn({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let g=new Ru({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:un});g.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,g,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new Ho;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new La(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let w=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,D,z)=>{I.material.color.set(D?16777215:z),I.material.map!==D&&(I.material.map=D||null,I.material.needsUpdate=!0)},A=0,b=0,M;function C(){r.position.set(-2.44*A,.14*A,.115*Math.sin(Math.PI*A)),r.rotation.z=.052*A}return{assign(I){let D=I.build;s.visible=D.elastic,o.color.set(D.accent),f.visible=T.visible=D.clip,p.visible=D.plastic;let z=t(I.media.sticker);if(m.visible=D.seal&&!z,x.visible=D.seal&&!!z,d.color.set(D.accent),S(x,z,D.accent),z){let V=z.image.width/z.image.height;x.scale.set(Math.min(1,V),Math.min(1,1/V),1)}let U=I.media.jacket?.203:.18;m.position.z=x.position.z=U+.003,f.position.z=U,r.visible=D.box,c.color.set(D.boxColor),S(w,t(I.media.caseArt),D.boxColor),M!==D.slide&&(M=D.slide,b=A=M/100),C()},update(I){if(!T.visible)return;let D=I.geometry.attributes.position,z=D.count-1;T.position.set(D.getX(z)-.31,D.getY(z)+.012,D.getZ(z)+.006)},get open(){return b>.5},get extension(){return r.visible?A:0},toggle(){return b=b>.5?0:1,b},step(I){return A===b?!1:(A=Math.abs(A-b)<.002?b:b+(A-b)*Math.exp(-I*.006),C(),!0)}}}function jg(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of Bp(e,s.page,t))i.set(r,s);return i}function $d(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,m=r*e.height/100,x=Math.max(1,Math.min(d,m)*e.size/200),g=x*s/d,p=x*r/m;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=g*2*i.width/v,w=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-w/2,y,w),a.restore()}return o}let _=(v,y)=>{a.beginPath();let w=g+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,w,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-w,f-S,w*2,S*2,Math.min(S,w*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function x_(n,e,t,i,s){let r=new xn;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new Jr(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function m(H,F,k){let Z=new kt(F,new fn({roughness:.72,side:un,...k}));return Z.castShadow=Z.receiveShadow=!0,Z.visible=!1,H.add(Z),Z}function x(H,F,k,Z,le,ve,Re=0){let Qe=m(H,new Mn(F,k),{});return Qe.position.set(Z,le,ve),Qe.rotation.y=Re,Qe}let g=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(H=>H.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&H.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new xn;r.add(y);let w=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=m(y,new Ci(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let A=m(y,new Ci(.26,2.878,.005),{color:16051938});A.position.set(.916,0,.182);let b=m(y,new Ci(.012,2.882,.021),{color:16051938});b.position.set(1.043,0,.187);let M=m(n,new Mn(1,1,6,80),{roughness:.41}),C=m(r,new Mn(1,1,6,28),{roughness:.41}),I=[-1,1].map(H=>({side:H,sheet:n.children.find(F=>F.name===(H<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:m(n,new Mn(1,1,40,36),{}),amount:0,goal:0}));function D(H,F){H.visible=!!F,H.material.map!==F&&(H.material.map=F||null,H.material.needsUpdate=!0)}let z={side:1,sheet:n.children.find(H=>H.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:m(n,new Mn(1,1,40,36),{}),amount:0,goal:0};for(let H of I)H.obj.userData.board=H.side;let U=H=>o.get(H)?.texture,V=g_(r,n,U);function te(){V.assign(c.design);let H=c.design.media;D(g,U(H.back)),D(_,U(H.back)),D(v,U(H.spine));let F=!!U(H.jacket);D(w,U(H.jacket)),D(T,U(H.back)||U(H.jacket)),y.visible=F&&h<.997,S.visible=A.visible=b.visible=F,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function G(H){if(o.has(H))return o.get(H).promise;let F={};o.set(H,F);let k=new Image;return k.src=i(H),F.promise=k.decode().then(()=>{if(o.get(H)!==F)return;let Z=Math.min(1,2304/Math.max(k.naturalWidth,k.naturalHeight)),le=document.createElement("canvas");le.width=Math.max(1,Math.round(k.naturalWidth*Z)),le.height=Math.max(1,Math.round(k.naturalHeight*Z));let ve=le.getContext("2d");H!==c.design.media.sticker&&!c.design.leaves.some(Qe=>Qe.stencil===H)&&(ve.fillStyle="#fff",ve.fillRect(0,0,le.width,le.height)),ve.drawImage(k,0,0,le.width,le.height);let Re=F.texture=new Us(le);Re.colorSpace=In,Re.anisotropy=4,te()}).catch(()=>{o.get(H)===F&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),F.promise}function de(H){let F=H.design;c?.design.media.jacket!==F.media.jacket&&(f=h=0),c=H;let k=new Set(Object.keys(F.media).filter(Z=>Z!=="music").map(Z=>F.media[Z]).filter(Boolean));for(let Z of F.leaves)Z.wing&&Z.art&&k.add(Z.art),Z.stencil&&k.add(Z.stencil);for(let[Z,le]of o)k.has(Z)||(le.texture?.dispose(),o.delete(Z));u=Promise.all([...k].map(G)),M.material.color.set(F.ribbonColor),C.material.color.copy(M.material.color),te()}function we(H){let F=H.sheet.geometry.attributes,k=1;for(;k<F.uv.count&&F.uv.getY(k)===F.uv.getY(0);)k++;return{pos:F.position,w:k,h:F.uv.count/k-1}}function se(H,F){let{side:k,obj:Z}=H,le=H.leaf,ve=H===z;if(Z.visible=!!le?.wing&&(!ve||F.turning),!Z.visible)return;D(Z,U(le.art)||d),Z.material.color.set(le.art?16777215:16118505);let Re=Z.geometry.attributes.position,Qe=Z.geometry.attributes.uv,{pos:L,w:Me,h:be}=we(H),pe=(1-H.amount)*Math.PI,ue=le.wing*.0196*le.width/100;for(let Le=0;Le<Re.count;Le++){let Ee=Qe.getY(Le)*be,Oe=Math.floor(Ee),vt=Ee-Oe,pt=(Oe+1)*Me-1,P=Math.min(L.count-1,pt+Me),E=k===1?Qe.getX(Le):1-Qe.getX(Le),Q=L.getX(pt)*(1-vt)+L.getX(P)*vt,fe=L.getZ(pt)*(1-vt)+L.getZ(P)*vt,Ie=L.getY(pt)*(1-vt)+L.getY(P)*vt,me=Math.atan2(L.getZ(pt)-L.getZ(pt-1),k*(L.getX(pt)-L.getX(pt-1))),it=pe+me,ze=.006+.017*Math.sin(E*Math.PI)*Math.sin(pe),lt=ue*E,st=Q+k*(lt*Math.cos(it)-ze*Math.sin(me)),De=fe+lt*Math.sin(it)+ze*Math.cos(me);if(le.fold==="poster"){let Ge=ue*.72;st=Q,De=fe+.011;for(let $e=0;$e<4;$e++){let Ke=Math.min(1,Math.max(0,4*E-$e))*Ge,Ve=Math.max(0,Math.min(1,H.amount*1.48-.16*$e)),et=me+($e%2===0?Math.PI-.016:.014)*(1-Ve);st+=k*Ke*Math.cos(et),De+=Ke*Math.sin(et)}}else if(le.fold==="photo"||le.fold==="card"){let Ge=H.amount,$e=Math.sin(Math.PI*Ge),Ke=ue*(le.fold==="photo"?.8:.91),Ve=Ke*(le.fold==="photo"?1.14:.614),et=k*(.14+.52*Ge+.24*$e),W=(Qe.getX(Le)-.5)*Ke,Te=(Qe.getY(Le)-.5)*Ve;st=k*(.84+Ge*1.57)+W*Math.cos(et)-Te*Math.sin(et),Ie=.33-1.64*Ge+W*Math.sin(et)+Te*Math.cos(et),De=(.046+Math.max(.16,fe))*(1-Ge)+.021+$e*(.49+W*.17+Te*.21)}else if(le.fold==="concertina"){let Ge=ue/1.6,$e=(1-H.amount)*Math.PI*.975+.025;st=Q,De=fe+.007;for(let Ke=0;Ke<3;Ke++){let Ve=Math.min(1,Math.max(0,3*E-Ke))*Ge,et=me+(Ke%2===0?$e:.015);st+=k*Ve*Math.cos(et),De+=Ve*Math.sin(et)}}else if(le.fold==="pocket"){let Ge=Math.abs(E-.5)*2,$e=Math.max(0,(Ee/be-.58)/.42),Ke=(.58+.29*Ge)*Math.min(1,Ee/be/.58),Ve=$e*(.36-.29*Ge);Ie=L.getY(0)+(L.getY(be*Me)-L.getY(0))*(Ke+Ve*(1-2*H.amount)),st=Q-k*lt*Math.cos(me),De=fe-k*(Q-st)*Math.sin(me)+.035+.05*Math.sin(E*Math.PI)+Ve*.9*Math.sin(H.amount*Math.PI)+.02*$e}else if(H.amount<.5){let Ge=(Me-1)*E*le.wing/100,$e=pt-Math.floor(Ge),Ke=Ge%1,Ve=Math.min(L.count-1,$e+Me),et=Be=>(Be($e)*(1-Ke)+Be($e-1)*Ke)*(1-vt)+(Be(Ve)*(1-Ke)+Be(Ve-1)*Ke)*vt,W=(1-2*H.amount)**3,Te=Math.atan2(L.getZ($e)-L.getZ($e-1),k*(L.getX($e)-L.getX($e-1)));st+=(et(Be=>L.getX(Be))-k*ze*Math.sin(Te)-st)*W,De+=(et(Be=>L.getZ(Be))+ze*Math.cos(Te)-De)*W}Re.setXYZ(Le,st,Ie,De)}Re.needsUpdate=!0,Z.geometry.computeVertexNormals(),Z.geometry.boundingSphere=null}function ge(H,F,k){let Z=H.geometry.attributes.position,le=H.geometry.attributes.uv,ve=c.design.ribbon,Re=k.ribbonHere;if(H.visible=!!ve,!H.visible)return;let Qe=k.ribbonSide??(ve<k.page?-1:1);H.userData.board=Qe;let{pos:L,w:Me,h:be}=we(I[Qe===1?1:0]);for(let pe=0;pe<Z.count;pe++){let ue=le.getX(pe)-.5,Le=1-le.getY(pe),Oe=1-(.11+.89*(F?0:k.ribbonExposure??(Re?1:0)))*(1-Le),vt=1.392-Oe*3.1+(Le>.98?ue*.04:0),pt=.145+.326*Oe+.066*Math.sin(5.1*Oe),P=Math.round(Math.max(0,Math.min(1,.5+vt/2.8))*be)*Me+Math.round(pt/1.98*(Me-1)),E=vt<-1.4?Math.max(.007,.04-(Math.abs(vt)-1.4)*.13):Re||k.ribbonExposure>0?L.getZ(P)+.011:.041;Z.setXYZ(pe,(F?-.956+pt:Qe*pt)+ue*.063,vt,(F?.105:E)+.002*Math.cos(ue*6)+.012*Math.sin(21*Oe)*Math.max(0,Oe-.9)*4)}Z.needsUpdate=!0,H.geometry.computeVertexNormals(),H.geometry.boundingSphere=null}function ne(H){l=H,V.update(I[1].sheet);for(let F of I){let k=F.side<0?H.leftLeaf:H.rightLeaf,Z=k?.page;F.leaf?.page!==Z&&(F.amount=a.get(Z)??0),F.leaf=k,F.goal=a.get(Z)??0,se(F,H)}z.leaf=H.turnLeaf,z.amount=a.get(z.leaf?.page)??0,se(z,H),ge(M,!1,H),ge(C,!0,H)}function he(H){let F=V.step(H),k=(Z,le)=>Z===le||(F=!0,Math.abs(Z-le)<.002)?le:Z+(le-Z)*(1-Math.exp(-H*.007));if(h=k(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!w.material.map&&h<.997,l)for(let Z of I)Z.amount!==Z.goal&&(Z.amount=k(Z.amount,Z.goal),se(Z,l));return F}return{finish:de,update:ne,step:he,get ready(){return u},file:U,art:H=>U(c?.design.media[H]),get front(){return U(c.design.media.front)},get mask(){return U(c.design.media.mask)},get caseOpen(){return V.open},get caseExtension(){return V.extension},toggleCase(){let H=V.toggle();return t(),H},get center(){return I.reduce((H,F)=>H+F.side*F.amount*(F.leaf?.wing||0)*.0098*(F.leaf?.fold==="poster"?2.88:F.leaf?.fold==="concertina"?1.87:["card","photo"].includes(F.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,z].map(H=>H.amount*(H.leaf?.wing||0)/100*(H.leaf?.fold==="poster"?3.26:H.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(H){let F=I.find(k=>k.leaf?.page===H);F&&(F.goal=1-F.goal,a.set(H,F.goal),t())}}}var{PI:Ju,cos:W3,sin:X3}=Math;function v_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new Ia(h,h,f,32);d.rotateX(Ju/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,m=u?.119:.139,x=u?.132:.119,g=(_,v)=>[f+m*W3(_),v,d+x*X3(_)],p=(_,v,y,w=0,T=34)=>Array.from({length:T+1},(S,A)=>g(_+(v-_)*A/T,y+w*A/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,A=u?.73:.19,b=o?p(A-Ju,A+Ju,S-c/2,c):p(A,A+Ju*1.89,S);if(i(h,l,b,o?.0095:.0068,44),!o&&T<0){let M=A+Ju*1.89;i(h,l,[g(M,S),g(M+.06,S+.012),g(M+.06,S+.03),g(M,S+.042)],.0068,12)}}let w=u?[-.903]:[-.134,.134];for(let T of w){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ci(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new N((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function y_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",m=["case5","case9","case8"].includes(f);for(let ne of a)l.includes(ne.name)&&(ne.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(ne.name)&&o.push([ne.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ne.name)&&ne.parent===e&&(ne.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ne.name)&&ne.parent===n&&(ne.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,g=d?0:(x+.001)/1.979;for(let[ne,he]of c){for(let H=0;H<ne.count;H++)ne.setXY(H,(he[2*H]-g)/(1-g),.5+(he[2*H+1]-.5)/(1-g));ne.needsUpdate=!0}if(d)return;let p=new Map;function _(ne,he,H){if(H.index){let k=H.toNonIndexed();H.dispose(),H=k}let F=ne+"/"+he;p.has(F)||p.set(F,{where:ne,kind:he,list:[]}),p.get(F).list.push(H)}function v(ne,he,H,F,k,Z,le,ve,Re=.0018){let Qe=new Er(Z,le,ve,3,Math.min(Z/2,le/2,ve/2,Re));Qe.translate(H,F,k),_(ne,he,Qe)}function y(ne,he,H,F,k,Z,le,ve,Re){v("shut",he,H,F,k,Z,le,ve,Re),v(ne?"front":"back",he,(ne?-1:1)*(H+1.0695),F,ne?.1746-k:k,Z,le,ve,Re)}function w(ne,he,H,F,k=28){let Z=new us(H.map(([le,ve,Re])=>new N(le,ve,Re)));_(ne,he,new Kr(Z,k,F,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",A=f==="flap",b=f==="wire",M=f==="coil",C=b||M,I=f==="screws",D=f==="japanese",z=f==="coptic",U=f==="swiss",V=m&&f!=="case8"||U?"linen":"paper",te=m?2.858:2.847,G=S?-1.078:U?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,de=f==="case8"?.039:m?.018:.009,we=f==="case9"?"ivory":V;function se(ne,he,H){let F=new Ho(ne.map(([Z,le])=>new qe(Z,le))),k=new La(F,{steps:1,depth:H,bevelEnabled:!1});k.rotateX(Math.PI/2),k.translate(0,H/2,0),_("shut",he,k)}if(T||S||f==="case5"||U){let he=[],H=T?.037:U?.005:S?.045:.032,F=T?.087:S?.084:.086;for(let Z=0;Z<=36;Z++){let le=Z/36*Math.PI;he.push([G-de*.5+H*(1-Math.sin(le)),.0875-F*Math.cos(le)])}let k=he.map(([Z,le])=>[Z+de*.73,.0875+(le-.0875)*(1-de*4)]);se([[-.941,.0875-F],...he,[-.941,.0875+F],[-.941,k.at(-1)[1]],...k.reverse(),[-.941,k.at(-1)[1]]],V,te)}else!C&&!I&&!z&&!D&&v("shut",V,G,0,.0875,de,f==="case9"?2.805:te,f==="case9"?.126:.171,.008);!C&&!I&&!z&&!D&&v("open",V,U?.04:0,0,.008,S?.36:U?.39:.24,te,.013,.005);for(let ne of[!0,!1]){let he=ne?.164:.011,H=f==="case8"?-.959:-.948;!T&&!S&&!U&&!C&&!I&&!z&&!D&&f!=="case5"&&v("shut",V,(G+H)/2,0,f==="case9"?ne?.147:.028:he,H-G+.008,te,f==="case9"?.006:.019,.005);let F=ne?.1757:4e-4;if(x>.001&&(y(ne,we,-.962+x/2,0,F,x,te,.0036,.0014),!T&&!C&&y(ne,"score",-.963+x,0,F,.0036,te-.004,.0039,.0015)),f==="glue"||S){let k=S?[-.917,-.879]:[-.9];for(let Z of k)y(ne,"score",Z,0,F,.0036,te-.004,.0028,.001),y(ne,"ivory",Z+.0029,0,F,.0013,te-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let k=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let Z of[-1,1])y(ne,k,.031,Z*1.426,he,1.987,.009,.023,.003),f==="case8"&&y(ne,"paper",.031,Z*1.43,F,1.99,.016,.009,.003);y(ne,k,1.021,0,he,.009,2.851,.023,.003),f==="case8"&&(y(ne,"paper",-.951,0,he,.02,2.861,.033,.005),v("shut","score",-.978,0,he,.011,2.845,.023,.004)),f==="case9"&&y(ne,"ivory",-.964,0,he,.017,2.855,.029,.003)}}if(U&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(C||I||D||z)&&v_(f,{add:_,box:v,tube:w,trim:i}),S){for(let ne=0;ne<8;ne++){let he=.038+ne*.01435;w("shut","ivory",[[-.986,-1.401,he-.006],[-.999,-1.401,he],[-.986,-1.401,he+.006]],.00145,12),w("shut","ivory",[[-.986,1.401,he-.006],[-.999,1.401,he],[-.986,1.401,he+.006]],.00145,12)}for(let ne of[-1,1])v("open","ivory",ne*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let ne of[-1,1]){v("shut","ivory",-.991,ne*1.405,.088,.018,.012,.114);for(let he=0;he<16;he++){let H=.034+he*.0071;w("shut",he%2?"gold":"linen",[[-.99,ne*1.397,H],[-.997,ne*1.413,H+.002],[-.984,ne*1.407,H+.003]],.0033,10)}}for(let ne=0;ne<3;ne++){let he=["ruby","gold","blue"][ne],H=.055+ne*.032,F=(k,Z,le,ve)=>{let Re=new Mn(.056,.22,6,24),Qe=Re.attributes.position;for(let L=0;L<Qe.count;L++){let Me=Qe.getX(L),be=Qe.getY(L)/.22+.5;Qe.setXYZ(L,Z+Me+(.018+ne*.059)*be*be,le+(.222+ne*.033)*be+Me*.36*be,ve+.021*Math.sin(be*5+ne*.6)+.002*Math.cos(Me*115))}Re.computeVertexNormals(),_(k,he,Re)};F("shut",-.915,1.377,H),F("open",.118+ne*.039,1.373,.047+ne*.008)}}if(A){for(let ne of[-1,1])w("shut","ivory",[[.275,ne*1.424,.033],[.91,ne*1.424,.033],[1.028,ne*1.424,.029],[1.026,ne*1.424,.009],[.956,ne*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let ne of[-1,1])y(!1,"ivory",.65,ne*1.421,.026,.732,.004,.004);for(let ne=0;ne<8;ne++)v("shut","thread",-.985,1.401,.037+ne*.01435,.019,.004,.003)}if(T){let ne=f==="staples",he=f==="knot",H=ne?"wire":"thread";for(let F of[!0,!1]){let k=F?"shut":"open",Z=(ve,Re=0,Qe=0)=>F?[G-de/2-Re,ve,.088+Qe]:[Qe,ve,.057+Re],le=ve=>{let Re=new Eu(he?.013:.0062,12,8);Re.scale(...F?[.34,1,1]:[1,1,.34]),Re.translate(...Z(ve,8e-4)),_(k,"hole",Re)};if(ne)for(let ve of[-.68,.68]){let Re=ve-.077,Qe=ve+.077;if(le(Re),le(Qe),F)w(k,H,[Z(Re,-.01),Z(Re,.003),Z(Re+.009,.005),Z(Qe-.009,.005),Z(Qe,.003),Z(Qe,-.01)],.0037,36);else for(let L of[-1,1])w(k,H,[Z(ve+L*.077,-.009),Z(ve+L*.077,.004),Z(ve+L*.064,.006),Z(ve+L*.022,.003)],.0034,18)}else if(he){let ve=(Re,Qe)=>{let L=new us(Re.map(pe=>new N(...Z(...pe)))),Me=Math.max(24,Math.ceil(L.getLength()*222)),be=L.computeFrenetFrames(Me,!1);for(let pe=0;pe<3;pe++){let ue=[];for(let Le=0;Le<=Me;Le++){let Ee=Le*.89+pe*2*Math.PI/3;ue.push(L.getPointAt(Le/Me).addScaledVector(be.normals[Le],Qe*.49*Math.cos(Ee)).addScaledVector(be.binormals[Le],Qe*.49*Math.sin(Ee)).toArray())}w(k,pe===1?"ply":"thread",ue,Qe*.59,Me)}};for(let Re of[-1.12,0,1.12])le(Re);for(let Re of[-1,1])ve([[0,-.004],[Re*.022,.01],[Re*.53,.009],[Re*1.102,.009],[Re*1.12,-.004]],.0083),F&&(ve([[Re*.005,.008],[Re*.019,.021,.009],[Re*.013,.043,.013],[-Re*.013,.041,.002],[-Re*.017,.026,-.003],[0,.018,.011]],.009),Re<0?ve([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):ve([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let ve=0;ve<43;ve++){let Re=-1.333+ve*.062,Qe=8e-4*Math.sin(ve*12.23);le(Re),w(k,H,[Z(Re,-.003,Qe),Z(Re+.006,.003,Qe),Z(Re+.031,.004,Qe),Z(Re+.056,.003,Qe),Z(Re+.062,-.003,Qe)],.003,16)}le(1.333),F&&w(k,H,[Z(1.333),Z(1.384,.008),Z(1.421,.012,.008),Z(1.457,.028,.018)],.0024)}}}let ge={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:ne,kind:he,list:H}of p.values()){let F=qu(H);H.forEach(Qe=>Qe.dispose());let k=he==="wire"||he==="brass",Z=he==="linen",le=new fn({color:ge[he]??16777215,side:un,roughness:k?.23:Z?.86:["ruby","blue","gold"].includes(he)?.34:.66,metalness:k?.57:0});Object.hasOwn(ge,he)||o.push([le,["thread","ply"].includes(he)?"thread":"binding",he==="score"?.39:he==="ply"?.7:1]);let ve=new kt(F,le);ne==="shut"&&T&&["thread","ply","wire","hole"].includes(he)&&(ve.userData.atFold=!0),ve.name=Z?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+he,he==="enamel"&&(le.roughness=.24,le.metalness=.14),(he==="thread"||he==="ply"||he==="wire")&&(le.roughness=k?.18:.82),ve.castShadow=!0,ve.receiveShadow=!0,(ne==="shut"?e:ne==="open"?n:n.children.find(Qe=>Qe.userData.board===(ne==="front"?-1:1)&&Qe.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(ve),r.push(ve),t(ve)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let m=kr(f);for(let x of a)l.includes(x.name)&&(x.visible=m&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=m);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,g,p]of o)x.color.set(f[g]).multiplyScalar(p)}}function __(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function M_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,m,x,g,p,_){let v=d[m],y=d[m+x],w=g===0?2*v-y:d[m-x],T=g+2>p?2*y-v:d[m+x*2];return v+.5*_*(y-w+_*(2*w-5*v+4*y-T+_*(3*(v-y)+T-w)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,m]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let g=0;g<=o;g++){let p=Math.min(s-1,Math.floor(g/2));for(let _=0;_<3;_++)l[(x*(o+1)+g)*3+_]=u(m,(x*(s+1)+p)*3+_,3,p,s,g/2-p)}for(let x=0;x<=a;x++){let g=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(g*(o+1)+p)*3+v,(o+1)*3,g,r,x/i-g);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:fi,sin:nn,cos:Pi,exp:hr,max:ja,min:ho,sqrt:w_}=Math,Js=n=>ja(0,ho(1,+n||0)),Jd=16776956;function q3(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=ho(255,ja(0,u)),i[l+3]=255}let o=new Jr(i,n,e,ts);return o.wrapS=o.wrapT=ar,o.generateMipmaps=!0,o.magFilter=Vi,o.minFilter=Zs,o.anisotropy=4,o.needsUpdate=!0,o}function Yo(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function Ku(n,e){let t=new Sn;return t.setAttribute("position",new tn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function al(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],m=s[u+1]-s[l+1],x=s[u+2]-s[l+2],g=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=m*_-x*p,y=x*g-d*_,w=d*p-m*g,T=i/w_(ja(1e-22,v*v+y*y+w*w));r[c]=v*T,r[c+1]=y*T,r[c+2]=w*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function Ka(n,e,t,i,s=!0){let r=new kt(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Y3={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function b_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?__(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let m of u.p)f.p.push(m);for(let m of u.i)f.i.push(m+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new us(u.pts.map(_=>new N(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,m=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(m,!1),g=h.getSpacedPoints(m),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(g[0],g[m]);for(let _=2;_<m-1;_+=5){let v=g[_],y=nn(v.y*1317+v.z*728)*fi,w=x.normals[_],T=x.binormals[_],S=x.tangents[_],A=w.clone().multiplyScalar(Pi(y)).addScaledVector(T,nn(y)),b=v.clone().addScaledVector(A,u.r*.88),M=b.clone().addScaledVector(A,u.r*(.64+.31*nn(v.y*2574))),C=M.clone().lerp(b,.34).addScaledVector(S,.0013);M.addScaledVector(S,.0031+.0017*Pi(y)),a.push(...b.toArray(),...C.toArray(),...C.toArray(),...M.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=m;y++){let w=y*f/m,T=w*fi*2/.0164+2*fi*_/d+.082*nn(w*136),S=u.r*(1+.036*nn(w*184)+.017*nn(w*563)),A=.962+.045*Pi(4.1*_+.7)+.026*nn(w*97+_),b=.47*S,M=.58*S,C=g[y],I=x.normals[y],D=x.binormals[y];for(let z=0;z<p;z++){let U=z*2*fi/p+T,V=b*Pi(T)+M*Pi(U),te=b*nn(T)+M*nn(U);o.p.push(C.x+V*I.x+te*D.x,C.y+V*I.y+te*D.y,C.z+V*I.z+te*D.z);let de=(.76+.24*Pi(U-T))*A;if(o.shading.push(de,de*(1+.07*nn(_*2)),de),y){let we=v+y*p+z,se=v+y*p+(z+1)%p;o.i.push(we-p,se-p,we,se-p,se,we)}}}}}if(a.length){let u=new Sn;u.setAttribute("position",new tn(a,3));let h=new pu(u,new qc({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:m,print:x}of i.values()){let g=new fn({color:Y3[h]||Jd,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:un});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let w of c){let T=(f[v+1]-w.y)*102,S=(f[v+2]-w.z)*131;y=ho(y,T*T+S*S)}f[v]+=.00106*hr(-y)*ho(1,(-.99-f[v])*170)}let p=Ku(f,d);if(m&&(p.setAttribute("color",new tn(m,3)),g.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let w=0;w<y.length;w+=3)v.push((y[w]-.031)/1.979+.5,y[w+1]/2.846+.5);p.setAttribute("uv",new tn(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new tn(v,2))}let _=Ka(t,h,p,g,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function S_(n){let e=new xn;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=b_(n,"closed",e);return{group:e,cover:i=>i&&Yo(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function T_(n,e=!1){let t=new xn;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:c,ry:l}=M_(n,e),u=(s+1)*(i+1),{boards:h,title:f}=b_(n,"bindings",t),d=[-1,1].map(q=>{let Se=new Mn(1,1,12,1),Ae=Ka(t,"\u0428\u0430\u0440\u043D\u0438\u0440",Se,new fn({color:13220516,side:un,roughness:.9}));return Ae.userData.board=q,()=>{let Fe=Se.attributes.position;for(let at=0;at<=12;at++){let ht=at/12,Xe=.084*(1-ht)+(.119*ne+.004*he)*ht,ke=.046*(1-ht)+(m+.119*he-.004*ne)*ht+.003*nn(ht*fi);Fe.setXYZ(at,q*Xe,1.398,ke),Fe.setXYZ(at+12+1,q*Xe,-1.398,ke)}Fe.needsUpdate=!0,Se.computeVertexNormals(),Se.boundingSphere=null}}),m=n.base,x=n.pulp;function g(q){return new fn({color:Jd,roughness:.84,side:q,shadowSide:un,vertexColors:!0})}function p(q,ce,Se){let Ae=q<0?r:o,Fe=Ku(Ae.p,Ae.i);Fe.attributes.position.setUsage(Oa);let at=new Float32Array(2*u),ht=new Float32Array(2*u),Xe=new Float32Array(3*u);for(let ae=0;ae<u;ae++){let Y=ae%(i+1)/i,ye=Math.floor(ae/(i+1))/s;at[2*ae]=q<0?1-Y:Y,ht[2*ae]=1-at[2*ae],at[2*ae+1]=ht[2*ae+1]=ye;let Pe=1-.32*hr(-60*Y)-.045*hr(-15*Y)-.018*Math.pow(Y,15);Xe[3*ae]=Xe[3*ae+1]=Xe[3*ae+2]=Pe}Fe.setAttribute("color",new Xt(Xe,3)),Fe.setAttribute("uv",new Xt(at,2));let ke=Ka(t,ce,Fe,g(vs));ke.userData.grid=[i,s];let O={s:q,geo:Fe,face:ke};if(ke.material.userData.paper=!0,ke.userData.board=q,Se){let ae=new Sn;ae.setIndex(Fe.getIndex());for(let Y of["position","normal","color"])ae.setAttribute(Y,Fe.attributes[Y]);ae.setAttribute("uv",new Xt(ht,2)),O.verso=Ka(t,ce+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",ae,g(hi),!1),O.verso.userData.board=q,O.verso.userData.grid=[i,s],ke.material.userData.back={value:null},O.verso.material.userData.back={value:null},O.verso.material.userData.paper=!0}return O}let _=p(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),v=p(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=p(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),w=p(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),S=Array.from({length:3},(q,ce)=>p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(ce+2),!0));function A(q,ce,Se){Yo(q.face,ce),Yo(q.verso,Se),q.face.material.userData.back.value=Se||null,q.verso.material.userData.back.value=ce||null}let b;function M(q){b||(b=new Jr(new Uint8Array([249,250,247,90]),1,1),b.colorSpace=In);let ce=q.userData.transmission;return b.userData.transmission!==ce&&(b.userData.transmission=ce,b.image.data[3]=Math.round(255*(1-ce)),b.needsUpdate=!0),b}let C=[_.face,v.face,_.verso,v.verso],I=[];for(let q=0;q<i;q++)I.push(q);for(let q=0;q<s;q++)I.push(q*(i+1)+i);for(let q=i;q>=0;q--)I.push(s*(i+1)+q);let D=I.length,z=I.filter(q=>q%(i+1)%c===0&&Math.floor(q/(i+1))%l===0),U=z.length,V=189,te=q3(256,512,(q,ce,Se)=>{let Ae=ce>>3;return[187,215,237,245,249,241,231,199][ce%8]+8*(Se()-.5)+5*nn(Ae*2.455)+2*Pi(.5*q+Ae)});function G(q){let ce=new Float32Array(3*U*(V+1)),Se=new Float32Array(2*U*(V+1)),Ae=[],Fe=new Float32Array(ce.length);for(let Xe=0;Xe<=V;Xe++)for(let ke=0;ke<U;ke++){let O=Xe*U+ke;Se[2*O]=ke/(U-1)*7,Se[2*O+1]=Xe/192;let ae=Math.floor(Xe/3),Y=[.64,1,.94][Xe%3]*(.977+.023*Pi(1.32*ae))*(ae%8===0&&Xe%3===0?.81:1);Fe[3*O]=Y,Fe[3*O+1]=Y*.996,Fe[3*O+2]=Y*.984,Xe<V&&ke<U-1&&(q>0?Ae.push(O,O+1,O+1+U,O,O+1+U,O+U):Ae.push(O,O+1+U,O+1,O,O+U,O+1+U))}let at=Ku(ce,Ae);at.setAttribute("uv",new Xt(Se,2)),at.setAttribute("color",new Xt(Fe,3));let ht=new fn({map:te,color:16776696,roughness:.8,vertexColors:!0,side:un});return Ka(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",at,ht).userData.board=q,{g:at,s:q}}let de=[G(-1),G(1)];function we(q){let ce=[],Se=new Float32Array(D*6);for(let Xe=1;Xe<D;Xe++){let ke=Xe*2;ce.push(ke-2,ke-1,ke,ke,ke-1,ke+1)}let Ae=Ku(Se,ce),Fe=new fn({color:Jd,roughness:.78,side:un}),at=Ka(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",Ae,Fe,!1);at.userData.board=q.s,at.userData.moving=q===T||S.includes(q);let ht=q.verso.geometry;ht.setAttribute("position",q.geo.attributes.position.clone().setUsage(Oa)),q.rim=at,q.thicken=()=>{let Xe=q.geo.attributes.position.array,ke=q.geo.attributes.normal.array,O=ht.attributes.position.array,ae=Ae.attributes.position.array;for(let Y=0;Y<Xe.length;Y++)O[Y]=Xe[Y]-Uy*(q.gauge||ue.caliper||1)*ke[Y];for(let Y=0;Y<D;Y++){let ye=3*I[Y];for(let Pe=0;Pe<3;Pe++)ae[Y*6+Pe]=Xe[ye+Pe],ae[Y*6+3+Pe]=O[ye+Pe]}Ae.attributes.position.needsUpdate=ht.attributes.position.needsUpdate=!0,Ae.computeVertexNormals(),Ae.boundingSphere=ht.boundingSphere=null}}[_,v,T,...S].forEach(we);let se,ge,ne,he,H,F=new Float32Array(u),k=new Float32Array(u),Z=new Float32Array(u),le=new Float32Array(u),ve=Ny(i,s,o.p),Re=new Float32Array(u),Qe=new Float32Array(u),L=de.flatMap(({s:q})=>[0,.47].map(ce=>{let Se=q<0?r:o,Ae=Ku(Se.p,Se.i),Fe=new fn({color:ce?Jd:16382196,roughness:.82,side:un}),at=Ka(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Ae,Fe);return at.userData.grid=[i,s],at.userData.board=q,at.userData.wind=ce?.69:.36,{g:Ae,s:q,lift:ce,slip:at}}));function Me(q,ce){if(!ue.corner)return;let Se=sl*(ce?.width||100)/100,Ae=2.8*(ce?.height||100)/100,Fe=ue.corner*.0032,at=Math.max(0,Math.floor(i*(1-Fe/Se)));for(let ht=0;ht<=s;ht++){let Xe=Math.min(ht,s-ht)*Ae/s;if(!(Xe>=Fe))for(let ke=i;ke>=at;ke--){let O=(i-ke)*Se/i,ae=qd(O,Xe,Fe);if(!ae)continue;let Y=(ht*(i+1)+ke)*3,ye=ke-(Fe-O)*ae*i/Se,Pe=Math.floor(ye),Je=ye-Pe,Yt=(ht*(i+1)+Pe)*3;for(let R=0;R<3;R++)q[Y+R]=q[Yt+R]*(1-Je)+q[Yt+R+3]*Je;q[Y+1]+=(ht<s*.5?1:-1)*(Fe-Xe)*ae}}}function be({g:q,s:ce,lift:Se,slip:Ae}){let Fe=ce>0?F:k,at=ce>0?Re:Qe,ht=ce<0?se:1-se;if(Ae.visible=ht>.024&&H>0,!Ae.visible)return;let Xe=q.attributes.position.array;for(let ke=0;ke<u;ke++){let O=ke%(i+1)/i,ae=(ce>0?Z:le)[ke],Y=o.p[ke*3+1],ye=at[ke],Pe=ye*(Se?.11:.23),Je=Pe*O;Xe[ke*3]=ce*(ae+Je)*ne,Xe[ke*3+1]=Y*(1+Pe*.33),Xe[ke*3+2]=Fe[ke]+he*(ae+Je)-.0036-(1-Se)*ye}Me(Xe),al(q,i+1,s+1,ce)}function pe(q,ce,Se){let Ae=ce/1.4,Fe=(1-Se*Ae)*.5,at=2.3*Se+se*7,ht=.014*q**4*(.81+.19*nn(3*ce+at))+(.031*Fe**5+.017*(1-Fe)**6)*q**3+.006*Ae**8*(1-hr(-4*q)),Xe=ho(1,(Se>0?1-se:se)*18)*ho(1,H*3.9)*(1+.34*H);return ht*Xe}let ue={pile:1,ridge:1,flexibility:1,open:0},Le=!1;function Ee(q){ue=q,Le=!0}function Oe(){let q=i+1;for(let ce=0;ce<=i;ce++){let Se=ce/i,Ae=(se-a)*x*(1-hr(-10*Se))*ue.pile,Fe=H*.115*nn(fi*Se)*(1.25-.65*Se),at=ne+(1-ne)*hr(-12*Se);for(let ht=ce;ht<u;ht+=q){let Xe=o.p[ht*3+1],ke=fi*se*10,ae=(.65*H+.23*Math.abs(se-a))*Se*Se*(.012*nn(3.2*Xe+2*Se+ke)+.003*Pi(6*Xe-Se*3));Re[ht]=pe(Se,Xe,1),Qe[ht]=pe(Se,Xe,-1);let Y=o.p[ht*3+2]-m,ye=(Y-x*(1-a))*(ue.ridge-1)*(1-hr(-30*Se))*hr(-6*Se),Pe=(Y+ye)*ue.pile;F[ht]=m+ja(.003,(Pe-Ae+Fe+ae+Re[ht])*at),k[ht]=m+ja(.003,(Pe+Ae+Fe-.86*ae+Qe[ht])*at)}}ve(Z,F,ne,he),ve(le,k,ne,he)}function vt({g:q,s:ce}){let Se=q.attributes.position.array,Ae=ce<0?k:F,Fe=ce<0?Qe:Re,at=ce<0?se:1-se,ht=3*ja(1,Math.round(at*63));q.setDrawRange(0,6*(U-1)*ht);for(let Xe=0;Xe<=ht;Xe++){let ke=Math.floor(Xe/3),O=Xe%3,ae=(ke+[0,.19,.82][O])/(ht/3),Y=ae+.0017*nn(ke*.785398)*nn(ae*fi),ye=(1-Y)*(.004+.008*at),Pe=.0015*nn(ke*.77)+64e-5*Pi(ke*2.71)+.00125*nn(Y*11)+29e-5*(ke%8-3.5),Je=Xe===ht?0:O===0?-49e-5:24e-5,Yt=.116*(1-Y),R=Pe*(1-Y*Y*Y*Y);for(let B=0;B<U;B++){let j=z[B],$=3*(Xe*U+B),X=(ce>0?Z:le)[j],oe=o.p[j*3+1],_e=j%(i+1)/i,xe=Y*Fe[j]*.23,Ne=Yt*hr(-8*_e)+_e*(ye+R+Je+xe);Se[$]=ce*(X+Ne)*ne,Se[$+1]=oe*(1+xe*.33+.58*Je+5e-4*(1-Y)+.53*R+46e-5*nn(ke*1.2+3*X)*(1-Y));let tt=ho(.55*(Ae[j]-m),.004*(1-hr(-4*X))+.014*_e**4);if(Se[$+2]=m+he*(X+Ne)+Y*(Ae[j]-m-Fe[j]-.0036*ho(1,Fe[j]*1e3))+(Y**5-Y)*tt,ue.corner){let je=ue.corner*.0032,nt=sl*(1-_e),wt=1.4-Math.abs(oe),Ft=qd(nt,wt,je);Se[$]-=ce*ne*(je-nt)*Ft,Se[$+1]-=Math.sign(oe)*(je-wt)*Ft,Se[$+2]-=he*(je-nt)*Ft}}}al(q,U,ht+1,ce)}let pt=new Float32Array(153),P=!1,E=0,Q=1,fe=.18;function Ie(q){if(!n.elastic)return;let ce=Math.acos(1-2*(P?1-q:q))*48/fi,Se=Math.min(47,Math.floor(ce)),Ae=ce-Se,Fe=n.elastic[Se],at=n.elastic[Se+1],ht=P?-1:1;for(let Xe=0;Xe<153;Xe++)pt[Xe]=ht*(Fe[Xe]+Ae*(at[Xe]-Fe[Xe]))}function me(q,ce){let Se=q*16,Ae=ce*8,Fe=Math.min(15,Se|0),at=Math.min(7,Ae|0),ht=Se-Fe,Xe=Ae-at,ke=at*17+Fe,O=pt;return(O[ke]*(1-ht)+O[ke+1]*ht)*(1-Xe)+(O[ke+17]*(1-ht)+O[ke+18]*ht)*Xe}function it({s:q,geo:ce,verso:Se,thicken:Ae},Fe,at,ht,Xe,ke){let O=ce.attributes.position.array,ae=nn(fi*Fe),Y=fi*Fe,ye=ht?1:-1;Xe&&(at*=Math.abs(Pi(Y)),Ie(Fe));let Pe=.66*w_(at),Je=.052,Yt=fi*.952*Math.pow(at,.53);for(let B=0;B<=s;B++){let j=B/s,$=0,X=0,oe=0,_e=(Xe?Fe>.5:q<0)?le:Z,xe=_e[B*(i+1)+i]+1.4;for(let Ne=0;Ne<=i;Ne++){let tt=Ne+B*(i+1),je=tt*3,nt=Ne/i,wt=_e[tt],Ft=o.p[je+1],zt=0,Ot=(wt+ye*Ft-xe+Pe)*Math.SQRT1_2;if(at>0&&Ot>0){let Dt=ho(Yt,Ot/Je),mt=ja(0,Ot-Je*Dt),It=(Je*nn(Dt)+mt*Pi(Dt)-Ot)*Math.SQRT1_2;wt+=It,Ft+=ye*It,zt=Je*(1-Pi(Dt))+mt*nn(Dt)}if(Xe){if(!Ne)$=wt*ne*(1-2*Fe),X=F[tt]*(1-Fe)+k[tt]*Fe+wt*he,oe=ge;else{let It=nt-.5/i,Kt=(F[tt]-F[tt-1])/(Z[tt]-Z[tt-1])+he,pi=(k[tt]-k[tt-1])/(le[tt]-le[tt-1])+he,Rn=Math.atan2(Kt,ne),On=fi-Math.atan2(pi,ne),xs=ae*((1.67*Pi(Y)+.94)*(It-.44)+.37*nn(fi*(1.45*It-.48*Fe))-.17),sn=(fe-.5)*2*(j-.5),Xn=P?1-Fe:Fe,qn=ae*((.24+.49*It)*sn+.086*nn(3*Y+1.4*It)),Bn=.088*ae*It**2*nn(12*Xn-3.5*It-2*sn)*Math.exp(-3.2*(Xn-.73)**2),Pn=.027*ae*It**3*nn(4*Y+3*j+2*It);oe=Rn*(1-Fe)+On*Fe+Q*(.87*xs+(P?-1:1)*(.87*qn+Bn)+Pn+me(It,j)*(.24+.76*It))*(1-hr(-8*It))*(1-.48*ge),oe=Math.max(Rn,Math.min(On,oe));let rs=sl/i;$+=rs*Pi(oe),X+=rs*nn(oe)}let Dt=ge+(fi-2*ge)*Fe,mt=wt-_e[tt];Fe>.5&&(zt=-zt),O[je]=$+mt*Pi(Dt)-zt*nn(Dt),O[je+1]=Ft+Q*((.5-fe)*.082*ae*nt**1.65*(.68+.18*Pi(fi*j))+.008*nn(2*Y)*nt*nt),O[je+2]=X+mt*nn(Dt)+zt*Pi(Dt)+ke}else{if(!ke&&q===(P?-1:1)&&E){let Dt=1-Math.abs(j-fe);zt+=E*(.078*nt**4*Dt**3+.015*nt**3*Dt),wt-=E*.0031*nt**4*Dt**4}O[je]=q*(wt*ne-zt*he),O[je+1]=Ft,O[je+2]=(q<0?k[tt]:F[tt])+wt*he+zt*ne+ke}}}let R=ce.userData.leaf;if(R&&(R.width!==100||R.height!==100)){let B=ce.userData.copy||(ce.userData.copy=new Float32Array(O.length));B.set(O);for(let j=0;j<=s;j++)for(let $=0;$<=i;$++){let X=$*R.width/100,oe=Math.max(0,Math.min(s,s/2+(j-s/2)*R.height/100)),_e=Math.floor(X),xe=Math.floor(oe),Ne=X-_e,tt=oe-xe,je=(j*(i+1)+$)*3,nt=(xe*(i+1)+_e)*3,wt=_e<i?nt+3:nt,Ft=xe<s?nt+(i+1)*3:nt,zt=Ft+wt-nt;for(let Ot=0;Ot<3;Ot++)O[je+Ot]=((1-Ne)*B[nt+Ot]+Ne*B[wt+Ot])*(1-tt)+((1-Ne)*B[Ft+Ot]+Ne*B[zt+Ot])*tt;O[je+2]+=.002}}Me(O,R),al(ce,i+1,s+1,q),Se&&Ae()}let ze={};function lt(q){W(),We&&Ce(0),q.cover&&Yo(f,q.cover);let ce=Js(q.fraction),Se=Js(q.open),Ae=Js(q.curve),Fe=_.geo.userData.leaf!==q.leftLeaf||v.geo.userData.leaf!==q.rightLeaf;for(let[Y,ye]of[[_,q.leftLeaf],[v,q.rightLeaf],[T,q.turnLeaf]])Y.geo.userData.leaf=ye,Y.gauge=ye?.weight?ye.weight/140:ue.caliper;let at=Fe||Le||se!==ce||ze.open!==Se||H!==Ae,ht=Js(Math.max(q.foldL,(q.leftLeaf?.crease||0)/100)),Xe=Js(Math.max(q.foldR,(q.rightLeaf?.crease||0)/100)),ke=q.turn!=null;Le=!1,se=ce,H=Ae,ge=ue.open+(.47-ue.open)*Se,ne=Pi(ge),he=nn(ge),fe=Js(q.grip??.18),P=q.direction===-1,Q=(.36+Js(q.flexLeaf??Ar.flexLeaf/100))*ue.flexibility*(q.turnLeaf?.weight?Math.pow((ue.weight||140)/q.turnLeaf.weight,.65):1),Q*=1.6-.012*(q.turnLeaf?.flex??50);let O=ke?P?1-q.turn:q.turn:0,ae=E;if(E=ke?Q*(Math.min(1,O*17)*Math.exp(-((O-.105)**2)/.0067)+.15*Math.exp(-((O-.29)**2)/.0012)):0,at){for(let{obj:Y,side:ye}of h)Y.rotation.y=-ye*ge,Y.position.set(ye*m*he,0,m*(1-ne));d.forEach(Y=>Y()),Oe(),de.forEach(vt),L.forEach(be)}for(let[Y,ye,Pe,Je,Yt,R,B,j,$,X]of[[_,y,ht,!!q.upperL,ze.l,ze.ul,q.left,q.leftBack,q.leftUnder,1],[v,w,Xe,!!q.upperR,ze.r,ze.ur,q.right,q.rightBack,q.rightUnder,0]]){if(Pe>0&&B?.userData.raw&&$){let xe=B.userData.raw;A(Y,xe,j?.userData.raw||M(xe))}else A(Y,B,j);(at||ae!==E||Pe!==Yt||Je!==R)&&it(Y,X,Pe,Je,!1,0);let oe=Y.geo.userData.leaf,_e=!!(oe&&(oe.shape!=="none"||oe.width<100||oe.height<100))||Pe>0||!!(E&&Y.s===(P?-1:1));ye.source=$,ye.face.visible=_e,_e&&(Yo(ye.face,$),(at||!Yt||ae!==E)&&it(ye,X,0,!1,!1,-.00315))}if(T.rim.visible=T.face.visible=T.verso.visible=ke,ke){let Y=q.front?.userData.raw||q.front,ye=q.back?.userData.raw||q.back;A(T,Y,ye),!ye&&Y?.userData.transmission&&Yo(T.verso,M(Y)),!Y&&ye?.userData.transmission&&Yo(T.face,M(ye)),it(T,Js(q.turn+(q.batch?.length||0)*.042*nn(fi*q.turn)),Js(q.turnFold),!!q.turnUpper,!0,.00195)}for(let Y=0;Y<S.length;Y++){let ye=S[Y],Pe=q.batch?.[Y];if(ye.rim.visible=ye.face.visible=ye.verso.visible=!!Pe,!Pe)continue;ye.geo.userData.leaf=Pe.spec,ye.gauge=Pe.spec?.weight?Pe.spec.weight/140:ue.caliper,A(ye,Pe.front,Pe.back);let Je=q.turn+(q.batch.length-2*(Y+1))*.042*nn(fi*q.turn);Q=(.36+Js(q.flexLeaf??.6))*ue.flexibility*(1.6-.012*(Pe.spec?.flex??50))*Math.pow((ue.weight||140)/(Pe.spec?.weight||ue.weight||140),.65),it(ye,Js(Je),(Pe.spec?.crease||0)/100,!1,!0,.00195+(2*q.turn-1)*.0019*(Y+1))}ze={open:Se,l:ht,r:Xe,ul:!!q.upperL,ur:!!q.upperR}}function st(q){t.updateWorldMatrix(!0,!0);let ce=q.intersectObjects(C,!1)[0];if(!ce)return null;if(q.ray.direction.z>0){let Fe=q.intersectObjects(h.map(at=>at.obj),!1)[0];if(Fe&&Fe.distance<ce.distance)return null}let Se=ce.object===_.face||ce.object===_.verso?-1:1,Ae=Se<0?1-ce.uv.x:ce.uv.x;return(ce.object===_.verso||ce.object===v.verso)&&(Ae=1-Ae),{side:Se,u:Ae,v:ce.uv.y,point:ce.point}}function De(q){let ce=T.geo.attributes.position.array;for(let Se=0;Se<3;Se++)for(let Ae=0;Ae<7;Ae++){let Fe=3*(Math.round(Se*s/2)*(i+1)+Math.round(Ae*i/6));q[7*Se+Ae].set(ce[Fe],ce[Fe+2])}}function Ge(q){let ce=Math.round(s/2)*(i+1)+i;q.set(k[ce]-Qe[ce],F[ce]-Re[ce])}let $e=new Map,Ke=[new Float32Array(3*u),new Float32Array(3*u)],Ve=new N,et=new Ct;function W(q){for(let[ce,{page:Se,under:Ae,visible:Fe,saved:at}]of $e)q&&q!==ce||(Se.geo.attributes.position.array.set(at),al(Se.geo,i+1,s+1,Se.s),Se.thicken(),Ae.face.visible=Fe,$e.delete(ce))}function Te(q){if(!q){W();return}let ce=Array.isArray(q)?q:[q];for(let Se of $e.keys())ce.some(Ae=>Ae.side===Se)||W(Se);for(let Se of ce)Be(Se)}function Be(q){if(q.progress<=.078||q.progress>=.53){W(q.side);return}let{side:ce,reversed:Se,matrix:Ae,twist:Fe,curl:at,progress:ht}=q,Xe=ce<0?_:v,ke=ce<0?y:w,O=Xe.geo.attributes.position.array,ae=Xe.geo.attributes.uv.array,Y=Ke[ce<0?0:1];$e.has(ce)||(Y.set(O),$e.set(ce,{page:Xe,under:ke,visible:ke.face.visible,saved:Y}),ke.face.visible||(Yo(ke.face,ke.source),it(ke,0,0,!1,!1,-.0035)),ke.face.visible=!0),t.updateWorldMatrix(!0,!1),et.copy(t.matrixWorld).invert().multiply(Ae);let ye=Se?-1:1;for(let Pe=0;Pe<u;Pe++){let Je=ye*(2*ae[Pe*2]-1),Yt=pn*(ae[Pe*2+1]-.5),R=at+Fe*Yt,B=Je*R,j=Math.abs(R)<1e-4?Je:nn(B)/R,$=Math.abs(R)<1e-4?0:2*nn(B*.5)**2/R;Ve.set(j,Yt,$+ye*qo/2).applyMatrix4(et);let X=Pe%(i+1)/i,oe=.078+.055*(1-X),_e=He((ht-oe)/(.35-oe)),xe=3*Pe;O[xe]=Y[xe]+(Ve.x-Y[xe])*_e,O[xe+1]=Y[xe+1]+(Ve.y-Y[xe+1])*_e,O[xe+2]=Y[xe+2]+(Ve.z-Y[xe+2])*_e+.075*X*X*nn(fi*_e)}al(Xe.geo,i+1,s+1,ce),Xe.thicken()}let We=0,J=[];function ie(){let q=(ce,Se,Ae=0,Fe=!1,at=null)=>{let ht=ce.attributes.position.array,Xe=Fe?ce.drawRange.count/(6*(U-1))+1:s+1,ke=Fe?U:i+1,O=ht.slice(0,Xe*ke*3),ae=new Float32Array(O.length),Y=.005+.095*(Se<0?se:1-se);for(let ye=0;ye<Xe*ke;ye++){let Pe=ye*3,Je=Fe?z[ye%U]*3:Pe,Yt=Fe?Math.floor(ye/ke)/(Xe-1):1,R=(Y-Ae)*Yt,B=sl*(Je/3%(i+1))/i+.082+(Fe?.0015*nn(5.2*Yt*Xe)*(1-Yt):0);ae[Pe]=Se*(B*ne-R*he),ae[Pe+1]=o.p[Je+1],ae[Pe+2]=m+B*he+R*ne}J.push({g:ce,s:Se,original:O,target:ae,width:ke,rows:Xe,page:at})};for(let{g:ce,s:Se}of de)q(ce,Se,0,!0);for(let{g:ce,s:Se,slip:Ae,lift:Fe}of L)Ae.visible&&q(ce,Se,.0027-.001*Fe);for(let ce of[_,v,y,w])ce.face.visible&&q(ce.geo,ce.s,ce.verso?0:.0035,!1,ce)}function Ce(q){if(We!==q){We||ie(),We=q;for(let{g:ce,s:Se,original:Ae,target:Fe,width:at,rows:ht,page:Xe}of J){let ke=ce.attributes.position.array;if(!q)ke.set(Ae);else for(let O=0;O<Ae.length;O++)ke[O]=Ae[O]+(Fe[O]-Ae[O])*q;al(ce,at,ht,Se),Xe?.verso&&Xe.thicken()}q||(J.length=0)}}let ut=[new Ct,new Ct],dt=new Ct,_t=new Ct,Tt=!1;function At(q){if(q&&W(),!q&&!Tt)return;Tt=q>0;let ce=.0873,Se=Js((q-.05)/.78);Ce(Se*Se*(3-2*Se)),_t.makeTranslation(-.987*q,0,.068+.0204*q),_t.multiply(dt.makeRotationY(fi*q*.5)),_t.multiply(dt.makeScale(1-(1-.01435/.027)*We,1,1-.42*We)),_t.multiply(dt.makeTranslation(0,0,-.068));for(let Ae=0;Ae<2;Ae++){let Fe=ut[Ae].makeTranslation(-1.0695*q,0,ce);Fe.multiply(dt.makeRotationY(Ae?0:fi*q)),Fe.multiply(dt.makeTranslation(0,0,m-ce)),Fe.multiply(dt.makeRotationY((Ae?1:-1)*ge*q)),Fe.multiply(dt.makeTranslation(0,0,-m))}for(let Ae of t.children)if(Ae.updateMatrix(),Ae.matrixAutoUpdate=!Tt,Tt){let Fe=Ae.userData.board;Fe?Ae.matrix.premultiply(ut[Fe>0?1:0]):Ae.matrix.premultiply(_t)}}return{group:t,update:lt,hit:st,sampleLeaf:De,sampleBlock:Ge,shut:At,land:Te,setProfile:Ee}}var Kd=[lo.width/32,lo.height/32],jd=`
 uniform vec3 stock;
 float silkTooth(sampler2D source,vec2 uv,float fibre){
   vec2 along=vec2(uv.x*1.73+.37*uv.y,uv.y*.64);
   float finish=texture2D(source,along).r-.549;
   float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
   float detail=1.-smoothstep(.004,.035,footprint);
   return clamp(.54*fibre+.46*finish,-.15,.15)*(.23+.77*detail)*stock.z;
 }
 // Two broad softboxes. The calendered surface diffuses the key while
 // the ink picks up a narrower reflection at a raking angle.
 float silkLight(vec3 n,vec3 eye,vec3 lamp,float ink,float tooth){
   vec3 r=reflect(-eye,n);
   vec3 delta=r-normalize(lamp+vec3(.09,.04,.68));
   vec3 strip=r-normalize(vec3(.74,.37,.57));
   float side=exp(-dot(strip*strip,vec3(11.,2.8,8.)));
   float box=exp(-dot(delta*delta,vec3(5.,2.,4.))*(1.+ink*1.32));
   float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
   float response=.042-.021*ink+fresnel*(.052+.11*ink);
   return stock.x*((.94*box+.57*side)*response*(1.+tooth*.73)+.038*fresnel);
 }
`,A_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24+stock.y,.48,.97);
`,E_=`
 vec3 nWorld=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 vWorld=normalize(cameraPosition-worldSheet);
 vec3 lamp=normalize(vec3(raySlope,1.));
 vec3 reflected=reflect(-vWorld,nWorld);
 float whiteField=1.-smoothstep(.015,.75,inkDepth);
 // Let the linen bounce warm the fold without tinting the whites brown.
 float level=dot(incoming,vec3(.2126,.7152,.0722));
 vec3 key=mix(incoming,vec3(level),flax*(.32+.41*whiteField));
 vec3 gloss=vec3(silkLight(nWorld,vWorld,lamp,inkDepth,toothUV));
 vec3 pigment=regular*(1.+toothUV*(.132-.061*inkDepth));
 pigment*=1.+.096*whiteField-.046*inkDepth;
 outgoingLight=(pigment+gloss)*key*brightness;
 float hinge=mix(abs(worldSheet.x),paperSpan,smoothstep(0.,.19,closingAngle));
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z));
 float gutter=exp(-hinge*13.8)*inSpine;
 float ridge=exp(-pow(abs(hinge-.145)*6.8,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.222,.247,.272);
 outgoingLight+=key*diffuseColor.rgb*brightness*(vec3(.03,.022,.017)*gutter+.049*ridge);
`;var{abs:is,min:C_,max:cl,sin:R_,cos:I_,sqrt:Z3}=Math,Ss=N,P_=pn*.5,Qg=new Ss,ju=new Ss,e0=new Ss,Qd=new Ss,$3=new Ss(1,0,0),L_=new Ss(0,1,0),J3=new Ss(0,0,1);function K3(n,e){return{sheet:n,index:e,center:new Ss,axes:[new Ss,new Ss,new Ss],r:[0,0,0],extent:new Ss,body:null}}function Qa(n,e){let{r:t,axes:i}=n;return t[0]*is(i[0].dot(e))+t[1]*is(i[1].dot(e))+t[2]*is(i[2].dot(e))}function j3(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=is(l.twist.value)*P_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(I_(d),0,R_(d)).applyQuaternion(c),i[1].copy(L_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let m=qo*.55+.002+.27*is(h)+.51*f+cl(is(u.y),is(u.z));r[0]=a.x*I_(d)+a.z*is(R_(d))*(m+.635*is(u.x)),r[1]=P_*a.y,r[2]=a.z*(m+.135*is(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(Qa(n,$3),Qa(n,L_),Qa(n,J3)),n.body=e}function Q3(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let m=d.center.dot(t)-u,x=Qa(d,t);o=C_(o,m-x),a=cl(a,m+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let m=d.center.dot(t)-u,x=Qa(d,t);c=C_(c,m-x),l=cl(l,m+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function eC(n,e,t){if(ju.subVectors(e.center,n.center),is(ju.x)>=n.extent.x+e.extent.x||is(ju.y)>=n.extent.y+e.extent.y||is(ju.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{e0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=e0.lengthSq();if(h<1e-10)continue;r=e0.multiplyScalar(1/Z3(h))}let o=ju.dot(r),a=Qa(n,r),c=Qa(e,r),l=a+c-is(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?Q3(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;is(u)<i&&(i=is(u),Qd.copy(r).multiplyScalar(Math.sign(u)))}return Qd.multiplyScalar(i+2e-5),!0}function D_(n,e){n.offset.addScaledVector(Qd,e);for(let t of n.slabs)t.center.addScaledVector(Qd,e)}function t0(n){return n.center.x-n.extent.x}function tC(n,e){return t0(n)-t0(e)||n.index-e.index}function U_(n,e){let t=n.map(K3),i=m=>m.map((x,g)=>({slabs:x.map(p=>t[p-1]),index:g,offset:new Ss,mass:1})),s=i(e),r=i(n.map((m,x)=>[x+1])),o=[];function a(m,x,g){let p=m?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(j3(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(tC);let v=!1;for(let y=0;y<o.length;y++){let w=o[y],T=w.body,S=w.center.x+w.extent.x;for(let A=y+1;A<o.length;A++){let b=o[A],M=b.body;if(t0(b)>S)break;if(T===M||!eC(w,b,_>=3))continue;v=!0;let C=T.mass/(T.mass+M.mass);D_(T,C-1),D_(M,C)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,g);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new Ss;function d(m,x,g){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(g);let p=m?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,w){w>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=w,c[v]=y):w>h[v]&&(h[v]=w,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let w=v+1;w<n.length;w++){let T=n[w];if(!T.visible||t[v].body===t[w].body)continue;let S=cl(y.scale.x,y.scale.y)+cl(T.scale.x,T.scale.y);Qg.subVectors(T.position,y.position);let A=Qg.lengthSq()/(S*S);if(A>10)continue;let b=Qg.dot(f)/S,M=cl(0,A-.78*b*b),C=(1-A*.1)/(1+M);_(v,w,C*(b>0?1:.48)),_(w,v,C*(b<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:gt,cos:Rt,PI:Li,max:Dn,min:Lt,sqrt:Di,ceil:Ts,round:Wi,exp:nC,abs:n0,hypot:ep}=Math,fs=2*Li,Qu=n=>n-Math.floor(n),Cr=(n,e=0)=>Qu(gt(63.164*n+71.19*e+1.539)*43758.5453),eh=(n,e)=>e<2?.5:n/(e-1),tp=(n,e,t)=>n+fs*(Wi((e-n)/fs)-Wi(t/fs)),i0=(n,e,t)=>e>=1?n:n*He(t/(1-e));function iC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ts(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*Lt(1,.72+n*.08),u=Lt(3.75,Dn(.44,o/12)),h=Lt(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Li*u*f/(o-1),m=2*l*Lt(n0(gt(d)),n0(Rt(d)));h=Lt(h,ep(c*f/(o-1),m)/4.94)}return(f,d)=>{let m=eh(f>>1,o),x=m*fs*u+Li*(f%2)+i*.75,g=l*gt(x),p=l*Rt(x),_=(m-.5)*c;d(r,a?_:p,a?-p:_,g,h,-.22,.7*Rt(x),a?-.36:1.16,.11)}}function sC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Lt(Dn(e,t)*.338,Lt(e,t)*.44)*(.76+.26*r),l=Dn(1,Wi(Di(n/8))),u=Ts(n/l),h=Lt(1.25,2*c*gt(Li/Dn(3,u))*.236/o.x,c*.84/(pn*l*o.y)),f=e<t,d=-.88+.12*gt(i*.4);return(m,x)=>{let g=fs*Math.floor(m/l)/u,p=g+i*.21,_=(m%l-(l-1)*.5)*h*2.83*o.y,v=.5*(g+.48*i)+.26-fs*Wi((.5*(g+.48*s)+.26)/fs),y=Rt(p),w=gt(p),T=Rt(d),S=gt(d),A=(c-_*Rt(v))*y,b=(c-_*Rt(v))*w,M=_*gt(v),C=Math.atan2(-S*w,T)+v,I=Math.asin(-S*y),D=tp(Math.atan2(T*y,-w),p+Li/2,g+s*.21+Li/2),z=b*T-M*S;x(a,f?-z:A,f?A:z,b*S+M*T,h,C,I,D+(f?Li/2:0),0)}}function N_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=Wi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function rC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Dn(1,Wi(Di(n/4.5))),c=Lt(e,t)*(.4+.092*s),l=N_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:m}=l(u),x=(d+1)/a,g=Ai(fs*(u-f)/m+d*2.39996)+.25*gt(i*.4+.54*x),p=.5+.5*Rt(i*1.03+x*1.35),_=Rt(7*g+.23*i),v=.085+.69*p+.18*(1-x),y=c*Lt(.68,(.25+.19*x)*1.75*(.93+.07*_)/Di(a)),w=n===1?0:c*(.2/a+.55*d/Dn(1,a-1)+.1),T=Lt(1.47,y/(4*Dn(r.x,.91*r.y)),c*(.12+x)*2.46/Dn(4,m)/r.y),S=n===1?0:w+2*T*r.x*Rt(v),A=c*.67*(1-x)+2*T*r.x*gt(v);h(o,S*Rt(g),S*gt(g),A,T,.4+.16*p,-v,g,0)}}function oC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=Lt(7,Dn(1,Wi(Di((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=Lt(e*.46,t*.76)*u,d=Lt(t*.46,e*.76)*u,m=Lt(f,d),x=N_(n-1,l,.5),g=ep(a*o.x,pn*.5*o.y),p=Lt(Lt(m*.225,1.22)/Dn(o.x,o.y*.84),m*(.21+.42/l)/g);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*gt(i*.58),-.13,.1);return}let{first:y,index:w,count:T}=x(_-1),S=(w+1)/l,A=.21+.77*(1-S),b=fs*(_-1-y)/T+w*2.17,M=b+i*A,C=.23+.77*S,I=C*f*Rt(M),D=C*d*gt(M),z=m*C*.68*(h?gt(M):Rt(M)),U=1-z/36,V=.1*gt(.12*i+w*.87),te=m*.77/l,G=2*m*C*gt(Li/Dn(3,T)),de=Lt(1.06,te*.31/o.y,G/(4.56*o.x)),we=tp(Math.atan2(d*Rt(M),-f*gt(M)),M+Li/2,b+Li/2+s*A);v(c,U*(I*Rt(V)-D*gt(V)),U*(I*gt(V)+D*Rt(V)),z,de*(.84+.16*S)*(.9+.15*Rt(2*M+w)),-.27+.26*gt(M),.27*Rt(M),we+V,.048)}}function aC({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=Lt(n,Dn(1,Wi(Di(n*e/(t*2.15))))),c=Ts(n/a),l=e*(.59+.24*s)/a,u=Lt(e*.134,t*.156,Di(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),m=h%a-(Lt(a,n-d*a)-1)*.5,x=n===1?.5+.33*gt(i*.63):Qu(Cr(h)+i*(.058+.062*Cr(h,1))),g=Lt(x,1-x)/.09,p=He(g),_=i*(1.15+Cr(h,4))+h,v=(m+(Cr(d,2)-.5)*.81)*l+gt(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*Rt(_))*u;f(i0(o,r,g),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*gt(_*.86),.64*Rt(_),.28*gt(_*.53),.08*gt(_*1.3))}}function cC({count:n,w:e,h:t,t:i,gap:s},r){let o=Lt(e,t)*(.12+.14*s),a=Dn(1,Wi(Di(n*.84))),c=Ts(n/a),l=Lt(o*(n===1?.72:.36),Di(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*gt(h*.84)+o*.5*Rt(f*7+h),.22*t*gt(h*1.3+.32)+.04*t*Rt(h*3)];return(h,f)=>{let d=Math.floor(h/a),m=Lt(a,n-d*a),x=eh(d,c),g=.79*i-2.85*x,p=d*2.4+g+fs*(h%a)/m,[_,v]=u(g,x),y=u(g+.02,x),w=gt(4.2*i+x*9+Cr(h)*.6),T=m<2?0:o*(.53+.53*x)*(.93+.14*Cr(h,1)),S=m<2?l:Lt(l,o*(.53+.53*x)*.368*gt(Li/m)),A=(d-(c-1)*.5)*5.5*l+1.6*Rt(.72*i);f(r,_+T*Rt(p),v+T*gt(p),A,S*(.73+.33*Cr(h,3)),-.48+.19*w,.26*Rt(p),Math.atan2(y[1]-v,n0(y[0]-_)+.015)*.6,.48*w)}}function lC({count:n,w:e,h:t,t:i,gap:s},r){let o=Lt(n,Dn(2,Wi(Di(n*e/t*2.35)))),a=Ts(n/o),c=Lt(e*.72/o,t*.45/a)*(.69+.31*s),l=Lt(c*.57,t*.134),u=(.5-.5*Rt(i*.74))*(n+3)-1,h=-.32,f=.46,d=gt(h),m=Rt(h),x=gt(f),g=Rt(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,w=v%2?-1:1,T=He((u-p)/2.75)*1.17,S=(y-(Lt(o,n-v*o)-1)*.5)*c*w+w*1.414*l*gt(T),A=1.414*l*(Rt(T)-.43),b=(v-(a-1)*.5)*l*4.38,M=S*m+b*d,C=b*m-S*d,I=d*w*gt(T);_(r,M,A*g-C*x,A*x+C*g,l,Math.atan2(x*Rt(T)-g*I,-x*w*gt(T)-g*d*Rt(T)),Math.asin(m*g),Math.atan2(m*x,-d),.01)}}function uC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ts(Di(n*.36)),a=Ts(n/(o*o)),c=Lt(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*gt(i*.42);return(h,f)=>{let d=h%o,m=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),g=(m+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(m-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*gt(u)+_*Rt(u),w=u+(g?Li/2:0),T=.51;f(r,p*Rt(u)-_*gt(u),v*Rt(T)+y*gt(T),y*Rt(T)-v*gt(T),c,Math.atan2(-Rt(T)*Rt(w),gt(T)),Math.asin(-Rt(T)*gt(w)),Math.atan2(gt(T)*gt(w),Rt(w)),0)}}function hC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=Lt(6,Dn(.66,n/17)),u=Lt(e*.339,t*.375)*(.73+.28*r),h=Lt(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=gt(f),m=Rt(f);return(x,g)=>{let p=D=>n<5?eh(x,n):(x+.5-D*Lt(3,n*.085))/n,_=D=>{let z=p(D);return(z*l+(n<5?0:Math.floor(z)*(Wi(l)-l)))*fs+D*.49},v=n<5?p(i):Qu(p(i)),y=_(i),w=_(s)+Li/2,T=y+Li/2,S=gt(T),A=Rt(T),b=u*Rt(y),M=(v-.5)*t*(.53+.09*r),C=n<5?1:Lt(v,1-v)*Lt(n,24),I=.01+.99*He(C);g(i0(c,a,C),u*gt(y),M*m-b*d,M*d+b*m,h*I,Math.atan2(d,m*A)-Li/2,Math.asin(m*S),tp(Math.atan2(d*S,A),T,w),.008)}}function fC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Lt(e,t)*(.41+.16*r),l=Dn(1,Wi(Di(Ts(n/6)*.71))),u=Ts(Ts(n/6)/l),h=Lt(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*gt(i*.5);return(m,x)=>{let g=m%6,p=Math.floor(m/6),_=g>=4,v=g===4?1:-1,y=_?0:Ai(g*Li/2),w=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,A=_?v*c*.5:S,b=_?-v*S:c*.5,M=T*Rt(w)+b*gt(w),C=-T*gt(w)+b*Rt(w),I=gt(d),D=Rt(d);x(a,M,A*D-C*I,A*I+C*D,h,Math.atan2(I,D*Rt(w))-(_?v*Li/2:0),Math.asin(D*gt(w)),tp(Math.atan2(I*gt(w),Rt(w)),-w,-(.67+.36*s+y)),0)}}function dC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=Lt(e,t)*(.275+.15*r),l=Lt(c*.31,c*.91/Di(n));return(u,h)=>{let f=v=>n===1?.58+.31*Rt(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*fs+v*.58,m=Qu(f(i)),x=d(i),g=.054+.946*Di(m),p=Lt(m,1-m)*15,_=d(s)+1.24;h(i0(a,o,p),c*g*Rt(x),c*g*gt(x),-9*(1-m)**2+1.3*m,l*(.012+g*He(p)),-.19+.75*(1-m),.09+.52*(1-m),x+1.24-fs*Wi(_/fs),.15*(1-He((n-100)/120)))}}function pC({count:n,w:e,h:t,t:i,gap:s},r){let o=Dn(1,Wi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=Lt(n,Dn(1,Wi(Di(n*e/(o*t))))),l=Ts(n/(o*c)),u=Ts(n/(c*l)),h=e*a/c,f=t*a/l,d=Lt(e*.145,t*.18,.24*Di(e*t/n),h/6.92,f/6.92,3.5/u),m=.24*gt(i*.4),x=Rt(m),g=gt(m);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,w=i*(.22+.24*Cr(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*gt(i*.72+v*2.4))+.54*d*Rt(w),S=f*(y-(l-1)*.5+.37*Rt(i*.62+v*1.75))+.54*d*gt(w*1.1),A=d*(6.85*(v-(u-1)*.5)+.46*gt(w*.74));_(r,T*x+A*g,S,A*x-T*g+1.5*gt(i*.33),d*(.76+.41*Cr(p)),gt(w*.5)*.8,Rt(w*.77)*.95,(Cr(p,1)-.5)*1.16+.63*gt(w*.4),.09*gt(w))}}function mC({count:n,w:e,h:t,t:i,gap:s},r){let o=Dn(1,Wi(Di(n*1.2))),a=Ts(n/o),c=.64+.35*s,l=Lt(e,t)*.4*c,u=Lt(e*.14,t*.157,Di(e*t/n)*.19,3.65/a,l*.358*gt(Li/Dn(o,2))),h=Qu((i+1.6)/7.6),f=(1-nC(-h*6.4))*(1-He((h-.775)/.225)),d=He((f-.48)/.42);return(m,x)=>{let g=Math.floor(m/o),p=Lt(o,n-g*o),_=eh(g,a),v=Ai(g*2.39996+.5+fs*(m%o)/p),y=.49+.47*Di(_),w=f*c*y,T=Lt(u,l*y*.39*gt(Li/Dn(p,2))),S=u*((g-(a-1)*.5)*5.1*f+.024*(m-(n-1)*.5));x(r,e*.4*w*Rt(v),t*(.41*w*gt(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*Rt(m)*1.34,d*gt(m*.71)*1.01,f*v,.16*d*(1-f))}}function gC({count:n,w:e,h:t,gap:i,trim:s},r){let o=Lt(n,Dn(1,Wi(Di(n*e/t*.71*s.y/s.x)))),a=Ts(n/o),c=Lt(e/(o*4*s.x),t/(a*pn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),pn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var xC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function vC(n,e,t){let s=(n?.length>1?n:xC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+ep(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Dn(0,Lt(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Dn(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function yC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=vC(r,e*c,t*c),h=Dn(1,n-1),f=Lt(.065,.75/h),d=Dn(.7,o.x,o.y*.82),m=Lt(1.34,e*.14,t*.16,Dn(.048,u*(.59-.23*s)/(h*d))),x=Lt(.85*m,9/h),g=x/(.85*m);return(p,_)=>{let v=eh(p,n),[y,w]=l(v),T=l(v-f),S=l(v+f),A=S[0]-T[0],b=S[1]-T[1];ep(A,b)<1e-5&&(A=y-T[0],b=w-T[1]);let M=Math.atan2(b,A),C=x*h*(v-.5+.017*gt(i*.94+v*8))+.3*gt(i*.71),I=1-C/36;_(a,y*I,w*I,C,m*I,.069*g*gt(i+v*9),.076*g,M,.018*g)}}var F_={dna:iC,mobius:sC,petals:rC,solar:oC,rain:aC,flock:cC,domino:lC,rooms:uC,stairs:hC,cube:fC,drain:dC,float:pC,burst:mC,fabric:gC,path:yC};var{sin:As,cos:fo,PI:r0,min:bi,max:ll,sqrt:ec}=Math,s0=2*r0,z_=Object.fromEntries(ui.map((n,e)=>[n,e]));function _C({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*As(i*.71),f=bi(l*.198,c*.32),d=4*f*r.x,m=bi(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*As(i*.4)),g=ll(1.25,m/d*.38),p=T=>Math.tanh((T-x)/g),_=p(0),v=1/(p(n)-_),y=bi(.43,(.994*d/m-1/n)/ll(1e-5,v/g-1/n)),w=T=>m*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let A=w(T),b=w(T+1),M=Math.acos(bi(.996,(b-A)/d)),C=(A+b)*.5,I=d*(.23-.5*As(M)),D=-I*As(h);S(o,C*fo(u)-D*As(u),C*As(u)+D*fo(u),I*fo(h),f,h,0,u,M)}}function MC({count:n,w:e,h:t,spin:i,gap:s},r){let o=bi(e,t)*(.31+.145*s)*bi(1,ec(n/7)),a=bi(bi(e,t)*bi(.159,.321/ec(n))*(1.09-.18*s),o*.814/ec(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=Ai(h*ec(r0*1.41*n))+i,d=o*fo(h)*As(f),m=o*As(h);u(r,d*fo(c)-m*As(c),d*As(c)+m*fo(c),o*fo(h)*fo(f),a,-h,f,c,-.09)}}function wC({count:n,w:e,h:t,t:i,gap:s},r){let o=bi(n,ll(1,Math.round(ec(n*e/t*.37)))),a=Math.ceil(n/o),c=bi(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*bi(1,(a-1)*.52,.72+a*.04),u=bi(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),m=bi(o,n-d*o),x=a===1?0:d/(a-1)-.5,g=(h%o-(m-1)*.5)*(d%2?-1:1),p=As(i*1.17-x*6.4-g*.51),_=x*13+.46*p,v=1-_/36,y=g*c/o+x*e*.25,w=-x*l+u*(.5*p-.2*g);f(r,y*v,w*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function bC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=bi(5,ll(1,ec(n)*.36)),c=bi(e*bi(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=bi(1.34,t/a*.19,e*.15,c*.65/ec(n));return(h,f)=>{let d=n===1?.5:h/(n-1),m=Ai(s0*a*d)+i,x=c*(.175+.825*d),g=x*fo(m),p=x*As(m)+c*.12*As(d*5+i),_=(d-.55)*l-g*.225,v=x*As(r0*bi(.5,a/ll(1,n-1)))*.444/r.x;f(o,p,_,g,bi(u*(.28+.72*d),v),-.34,m,.26,.1)}}var k_={accordion:_C,sphere:MC,cascade:wC,vortex:bC,...F_},SC=Object.keys(k_);function O_(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of SC){let g=e.weights[z_[x]]||0;if(!g){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||g===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/s0)*s0,w=g*e.expanded;a.push(k_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:w,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},g)),l+=g,u=ll(u,g)}let h=x=>e.weights[z_[x]]||0,f=h("fabric"),d=h("accordion"),m=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:m,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var th=`
 uniform sampler2D palmMask;
 uniform vec2 bufferSize;
 uniform float handAmount;
 uniform vec4 rig;
 uniform float beam;
 uniform vec2 seamLight;
 float handShade(float height){
  if(handAmount<.001)return 1.;
  vec2 st=gl_FragCoord.xy/bufferSize;
  st+=vec2(.024,-.017)*height;
  return 1.-.69*handAmount*texture2D(palmMask,st).r;
 }
`,B_=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,V_=`
 vec3 rimNormal=normalize(inverseTransformDirection(normal,viewMatrix));
 float grazingEdge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.1);
 float lip=smoothstep(.04,1.,dot(rimNormal,normalize(vec3(.84,.72,.24))));
 vec3 cleanLight=regular*brightness;
 vec3 studioBase=mix(outgoingLight,cleanLight,.16);
 vec3 gallery=mix(outgoingLight,cleanLight,.43)*vec3(1.,1.014,1.027);
 float grazingRim=grazingEdge*grazingEdge;
 vec3 blackRoom=studioBase*(.83+.58*lip)+vec3(.08,.095,.11)*(grazingRim+.033*lip);
 vec3 scan=studioBase*(.115+.42*spill+1.38*slit)+vec3(.14,.16,.18)*slit*(.14+grazingRim);
 vec3 redRoom=studioBase*vec3(1.19,.084,.063)+vec3(.18,.005,.002)*(.65*lip+grazingRim);
 outgoingLight=outgoingLight*(1.-lightSum)+gallery*rig.x+blackRoom*rig.y+scan*rig.z+redRoom*rig.w;
 // A soft strip travels along the sewn edge, picking up each stitch in
 // sequence. Its footprint follows the binding, not the camera viewport.
 float raking=worldSheet.y-seamLight.y+.26*(worldSheet.x+.99);
 float strip=exp(-raking*raking*10.4);
 float pool=exp(-raking*raking*1.72);
 float reach=exp(-max(0.,worldSheet.x+.98)*1.13);
 outgoingLight*=mix(vec3(1.),vec3(.28,.306,.34)+reach*vec3(1.,.959,.913)*(.71*pool+.42*strip),seamLight.x);
`,H_=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function TC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function G_(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Us(n);s.generateMipmaps=!1,s.minFilter=Vi;let r={value:new qt(0,0,0,0)},o={value:0},a={value:new qe},c={value:s},l={value:0},u=new qt(0,0,0,0),h={value:new qe},f=0,d=[],m=!1,x=!1;function g(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let w of _){if(w?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,Yh(w,v/y).size*4.8)),S=M=>(1-w[M].x)*v,A=M=>w[M].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let b=(M,C,I=!1)=>{i.lineWidth=C*T,i.beginPath();for(let D of M)i.lineTo(S(D),A(D));I&&(i.closePath(),i.fill()),i.stroke()};b([0,1,2,5,9,13,17],21,!0);for(let M of[1,5,9,13,17])b([M,M+1,M+2],M===1?15:12),b([M+2,M+3],M===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),A(0)),i.lineTo(S(0)+(S(0)-S(9))*4,A(0)+(A(0)-A(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:g,hands(_){d=_,p(_),l.value=_.length?1:0},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([TC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,m=!0):m&&(m=!1,p(d),l.value=d.length?1:0)}}}var np=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/pn,n*(s?.88:.84)/(t?4:2));function W_(n,e,t,i,s,r,o){let a=t*np(e/t,o?.96:Xh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*pn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function X_(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),o0(u,s,l+1,r,o,a,c),h&&f.scale){let d=He(h.phase);for(let m in u)u[m]=f[m]+(u[m]-f[m])*d}return u}}function o0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=He(u/(l+u||1)),f=e.spread,d=e.pitch,m=t-e.fanAt,x=Math.abs(m),g=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(m)*(.74*g+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,w=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*g-.075*x+.018*Math.tanh(m*3),S=1-He(x),A=_*(1-.32*Math.abs(p)),b=i/2,M=Qp(t-e.ringAt,i),I=1.48*(Math.tanh(.276*M)/Math.tanh(.276*b))+(Math.PI-1.48)*M/b,D=Math.sin(I),z=Math.cos(I),U=(1-z)/2,V=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(M)*.19)),te=D*a*(.37+.03*d),G=c*(-.14+U*(.26+.26*d)),de=6.4-U*21-(o?3.5*Math.tanh(Math.abs(M)*.55):0)+D*(1-U)**3,we=1-He((Math.abs(M)-.2)/2.8),se=(F,k)=>F+(k-F)*h,ge=se(Math.exp(-x*1.1),we),ne=e.marks.get(o?.first||t)?.lift||0,he=Math.max(0,ne-.19);n.z=se(T,de)+he*1.45;let H=1-n.z/36;return n.x=se(y,te)*H,n.y=(se(w,G)+he*c*.073)*H,n.scale=se(A,V)/pn*H,n.fold=se(S,1-He(Math.abs(M))),n.paper=se(S,1-U),n.rx=se(.055*S,(.04+U*(.09+.38*d))*(1-U)),n.ry=se(-p*(.65+.37*f)*S,.5*I-.77*D),n.rz=se(-p*(.49+.54*f),-.14*D),n.curl=.047+.124*(1-ge),n.focus=ge,n.shade=se(.51+.49*Math.exp(-x*.34),.39+.34*(1-U)+.27*we)+he*.27,n}var{sin:on,cos:ki,PI:Gn,max:ds,min:ii,abs:Zo}=Math,Jt=(n,e,t)=>n+(e-n)*t,Xi=N,AC=`
 uniform float curl, twist;
 uniform vec4 flexure,neighbourA,neighbourB;
 uniform vec2 cloth;
 uniform vec3 lightDir;
 uniform float browseLight;
 uniform mat4 beforeLeaf,afterLeaf;
 uniform vec4 bendPair;
 uniform vec2 proximity;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 // Project into the neighbour's sheet coordinates. Only the side of
 // this leaf facing that neighbour receives the soft contact shadow.
 vec3 droop(vec2 at, vec4 f){
   float edge=.5+.5*at.x*f.w;
   float t=at.y/${pn/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/pn}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${pn/2});
   vec2 xy=clamp(q.xy,-bounds,bounds);
   float k=bend.x+bend.y*xy.y;
   vec3 delta=vec3(xy,.5*k*xy.x*xy.x+droop(xy,sheetFlex).x)-q;
   float rr=dot(delta,delta);
   float facing=dot(mat3(other)*axis,delta)*inversesqrt(.001+rr);
   float wrap=.24+.76*smoothstep(-.19,.7,facing);
   float ambient=wrap/(1.+8.5*rr);
   if(browseLight<.001)return ambient;
   // Project the softbox onto the adjacent sheet. The caster must be in
   // front of this receiver. Widen the penumbra with their separation.
   vec3 dir=normalize(mat3(other)*ray);
   float gap=delta.z*sign(dir.z);
   float distanceToLight=gap/max(.14,abs(dir.z));
   vec2 outside=abs(q.xy+dir.xy*distanceToLight)-bounds;
   float edge=length(max(outside,0.))+min(0.,max(outside.x,outside.y));
   float width=.115+.255*clamp(distanceToLight,0.,2.);
   float veil=(1.-smoothstep(-.48*width,width,edge))*smoothstep(.0,.13,gap);
   veil*=smoothstep(.1,.45,abs(dir.z))/(1.+.21*gap*gap);
   return mix(ambient,max(.39*ambient,veil),browseLight);
 }
 void main(){
   paperUV=position.xy/vec2(2.,${pn})+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float halfSin=sin(a*.5);
   float dz=abs(k)<.0001?0.:2.*halfSin*halfSin/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   vec3 sag=droop(position.xy,flexure);
   dz+=sag.x;tangent.z+=sag.y;crossGrain.z+=sag.z;
   vec3 axis=cross(tangent,crossGrain);
   paperNormal=normalMatrix*axis;
   vec3 local=vec3(dx,y,dz+position.z);
   vec4 p=modelViewMatrix*vec4(local,1.);
   if(cloth.x>.001){
    vec3 world=(modelMatrix*vec4(local,1.)).xyz;
    float a=world.x*.68+world.y*.28-cloth.y*1.27;
    float b=world.y*.94-world.x*.16+cloth.y*.8;
    float z=cloth.x*(.72*sin(a)+.32*sin(b));
    vec2 g=cloth.x*vec2(.4896*cos(a)-.0512*cos(b),.2016*cos(a)+.3008*cos(b));
    p+=viewMatrix*vec4(0.,0.,z,0.);
    paperNormal-=mat3(viewMatrix)*vec3(g,0.)*length(paperNormal);
   }
   vec3 ray=vec3(0.,0.,1.);
   if(browseLight>.001)ray=(normalize(-p.xyz)+.14*lightDir)*normalMatrix;
   contactShade=1.;
   if(proximity.x>0.)contactShade-=proximity.x*shelter(local,axis*face,beforeLeaf,bendPair.xy,neighbourA,ray);
   if(proximity.y>0.)contactShade-=proximity.y*shelter(local,axis*face,afterLeaf,bendPair.zw,neighbourB,ray);
   contactShade=max(.34,contactShade);
   eyeRay=-p.xyz;
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`,EC=`
 ${th}
 ${jd}
 uniform sampler2D ink,verso,fibres,otherHalf;
 uniform float onTable,glass,hasBack,picked,focal,defocus,printScale;
 uniform vec3 lightDir, tint, paperTint;
 uniform float gain, shade, mist, opacity, joinSide, transmission;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 void main(){
   vec2 st=paperUV;
   vec3 n=normalize(paperNormal);
   bool back=face<-.5;
   if(back){st.x=1.-st.x;n=-n;}
   vec2 uv=vec2(st.x,(st.y-.5)*printScale+.5);
   vec2 rev=vec2(1.-uv.x,uv.y);
   // A through cut belongs to this physical sheet. Even when the
   // reverse shows the other half of a spread the hole stays in place.
   vec4 recto=texture2D(ink,back?rev:uv,1.55*defocus);
   if(recto.a<.46)discard;
   vec3 front=recto.rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?uv:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,uv,1.55*defocus).rgb;
   vec3 transmitted=back?front:behind;
   vec2 surface=paperUV*vec2(${Kd.join(",")});
   float pulp=silkTooth(fibres,surface,texture2D(fibres,surface).r-.549);
   float inkLevel=1.-dot(printRGB,vec3(.21,.72,.07));
   printRGB*=paperTint*(1.+pulp*(.132-.061*inkLevel)-.046*inkLevel);
   printRGB*=mix(vec3(1.),transmitted,(transmission*.06+.31*glass*(1.-.67*focal))*(1.-.55*pulp));
   float key=max(dot(n,lightDir),0.);
   float rim=pow(max(0.,1.-abs(n.z)),3.);
   float falloff=1.-mist*smoothstep(23.,108.,depth);
   float glint=silkLight(n,normalize(eyeRay),lightDir,inkLevel,pulp);
   vec3 softbox=mix(tint,vec3(1.),.78-.24*inkLevel);
   vec3 diffuse=printRGB*(vec3(.352,.351,.348)+softbox*.91*key);
   vec2 edge=min(st,1.-st)/max(fwidth(st),vec2(.0001));
   if(joinSide*(paperUV.x-.5)<0.)edge.x=10000.;
   float cut=1.-smoothstep(.0,.72,min(edge.x,edge.y));
   vec3 colour=((diffuse+glint*softbox)*contactShade+cut*.075)*shade;
   float body=.715+.35*abs(dot(n,lightDir));
   colour=mix(colour,printRGB*(body+.145*glass)+glint*(1.-.6*glass),onTable);
   float gutter=joinSide<0.?1.-paperUV.x:paperUV.x;
   float fold=abs(joinSide)*(1.-.5*glass);
   colour*=1.-fold*(.31*exp(-gutter*93.)+.099*exp(-gutter*23.));
   colour+=printRGB*fold*.025*shade*exp(-pow(abs(gutter-.074)*16.,2.));
   float line=1.-smoothstep(.75,1.8,min(edge.x,edge.y));
   colour=mix(colour,vec3(.96,.034,.012),line*picked);
   colour*=mix(1.,.092+.18*glass,defocus);
   if(abs(face)<.5)colour=vec3(.83,.824,.81)*shade*contactShade*(.54+.46*key);
   float sweep=exp(-pow(abs((gl_FragCoord.x/bufferSize.x-.5)*5.-beam),2.)*5.);
   colour*=mix(vec3(1.),vec3(1.13,.14,.12),rig.w*(1.-onTable));
   colour*=1.+rig.z*(1.-onTable)*(sweep*1.1-.64)+rig.y*(rim*.6-.13)*(1.-onTable);
   colour*=handShade((36.-depth)*.18);
   gl_FragColor=vec4(colour*gain*falloff*falloff,opacity*(1.-glass*.29*(1.-.94*focal)));
   #include <colorspace_fragment>
 }`;function CC(n,e,t){let s=ds(24,n*6),r=Array.from({length:ds(2,n)},()=>new Xi),o=new us(r,!1,"catmullrom",.42),a=new Sn,c=[],l=new Xt(new Float32Array((s+1)*9*3),3).setUsage(Oa),u=new Xt(new Float32Array(l.array.length),3).setUsage(Oa),h=new Xt(new Float32Array(l.array.length),3),f=[],d=[];for(let w=0;w<9;w++)f.push(ki(2*Gn*w/9)),d.push(on(2*Gn*w/9));for(let w=0;w<=s;w++)for(let T=0;T<9;T++){let S=w*9+T,A=w*9+(T+1)%9,b=.9+.1*ki(T*6*Gn/9+w*.89);h.setXYZ(S,b,b,b),w&&c.push(S-9,A-9,S,A-9,A,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let m=new kt(a,new Qn({side:un,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new rt}},vertexShader:`varying vec3 yarn,axis; varying float depth;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    depth=-p.z;yarn=color;axis=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 yarn,axis; varying float depth;
   uniform vec3 lightDir,dye;uniform float mist;
   void main(){
    vec3 n=normalize(axis);
    float diffuse=max(0.,dot(n,lightDir));
    float sheen=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),12.);
    vec3 colour=yarn*dye*(.52+.92*diffuse)+vec3(.065)*sheen;
    float fade=1.-mist*smoothstep(23.,108.,depth);
    gl_FragColor=vec4(colour*fade*fade,1.);
    #include <colorspace_fragment>
   }`}));m.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",m.frustumCulled=!1;let x=new Xi,g=new Xi,p=new Xi,_=new Xi,v=new Xi;function y(w,T=n){if(m.visible=w>1e-4&&T>1,!!m.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(ii(1,(S+1)/s),g),S<s&&p.subVectors(g,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let A=0;A<9;A++){let b=f[A],M=d[A],C=b*_.x+M*v.x,I=b*_.y+M*v.y,D=b*_.z+M*v.z;u.setXYZ(S*9+A,C,I,D),l.setXYZ(S*9+A,x.x+w*C,x.y+w*I,x.z+w*D)}x.copy(g)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:m,points:r,update:y}}function q_(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Ar.translucency/100}}={}){let c=new xn;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ci(2,pn,qo,32,16,1),u=new Mn(4,4.8);function h(){return new Qn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${pn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new qe},d={value:0},m={value:0},x={value:0},g={value:new Xi},p={value:new rt},_={value:1},v={value:0},y=e.map(J=>{let ie=new Fn(J);return ie.colorSpace=In,ie.anisotropy=4,ie.needsUpdate=!0,ie}),w=n.flat().map(J=>{let ie=y[J-1],Ce=y[r[J]-1],ut=new Qn({vertexShader:AC,fragmentShader:EC,uniforms:{flexure:{value:new qt(0,0,0,0)},neighbourA:{value:new qt(0,0,0,0)},neighbourB:{value:new qt(0,0,0,0)},beforeLeaf:{value:new Ct},afterLeaf:{value:new Ct},bendPair:{value:new qt},proximity:{value:new qe},...i,cloth:f,onTable:d,glass:m,transmission:a,browseLight:x,printScale:{value:ie.repeat.y},verso:{value:Ce||ie},otherHalf:{value:ie},hasBack:{value:+!!Ce},fibres:{value:s},picked:{value:0},ink:{value:ie},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:g,tint:p,gain:_,mist:v}}),dt=new kt(l,ut);return dt.name="\u041B\u0438\u0441\u0442 "+J,dt.userData.page=J,c.add(dt),dt}),T=new Set(n.filter(J=>J.length>1).map(J=>J[0])),S=0,A=[];function b(J,ie){if(S!==J){for(let Ce of A)Ce.dispose();S=J,A=S?[-1,1].map(Ce=>Yd(l,Ce,S*.0032,pn)):[]}for(let Ce of w){let ut=Ce.userData.page,dt=y[ut-1],_t=T.has(ut),Tt=o(ut);Ce.geometry=S?A[_t?0:1]:l;let At=Tt?.shape==="svg"&&Tt.stencil?ie(Tt.stencil)?.image:null,q=dt.userData;if(!Tt&&!q.leaf||q.leaf===Tt&&q.stencil===At)continue;let ce=e[ut-1];dt.image!==ce&&(dt.image.width=dt.image.height=1),dt.image=$d(ce,Tt,_t,At),dt.needsUpdate=!0,q.leaf=Tt,q.stencil=At,q.cut=!!Tt&&Tt.shape!=="none";let Se=Ce.material.uniforms;i.paperTint&&(Se.paperTint=Tt?.paper?{value:new rt(Mi[Tt.paper].color)}:i.paperTint),Ce.material.uniformsNeedUpdate=!0}}let M=w.map(()=>{let J=new kt(u,h());return J.visible=!1,c.add(J),J}),C=w.length,I=CC(C,g,v);c.add(I.mesh);let D=U_(w,n),z=new Float32Array(C),U=new Float32Array(C),V=new Nn,te=new Nn,G=new Xi,de=new Xi,we=new Nn,se=new es(0,0,0,"ZYX"),ge=new es(0,0,0,"YXZ"),ne=new Nn,he=new Nn,H=new Xi(0,0,1),F=w.map(()=>new Ct),k=new rt,Z={},le=new Nn,ve=new Xi,Re=new Nn,Qe=new Nn,L=X_(n.length),Me=new Xi,be=new Xi(1,0,0),pe=new Xi(0,1,0),ue=new Nn;function Le(J,ie,Ce,ut,dt,_t,Tt){ie.multiply(ue.setFromAxisAngle(pe,-Ce*ut));let At=Zo(_t)<1e-4?1:on(_t)/_t,q=Zo(_t)<1e-4?0:(1-ki(_t))/_t;J.add(Me.set(Ce*(At+Tt),0,-q).applyQuaternion(ie).multiplyScalar(dt))}let Ee,Oe,vt,pt,P,E=new Float32Array(C).fill(NaN),Q=new Float32Array(C),fe=Array.from({length:C},(J,ie)=>ie),Ie=n.map(J=>J[0]-1);function me(J){let ie=J.marks,Ce=P?Ie:fe,ut=P?Oe:Ee;Ce.sort((dt,_t)=>(ie.get(dt+1)?.order||0)-(ie.get(_t+1)?.order||0)||dt-_t);for(let dt=0;dt<Ce.length;dt++){let _t=Ce[dt],Tt=ut[_t],At=ie.get(_t+1),q=0;if(At?.order)for(let ce=0;ce<dt;ce++){let Se=Ce[ce],Ae=ie.get(Se+1),Fe=P?Tt.span+ut[Se].span+.02:2.02,at=Zo((Tt.x-ut[Se].x)/Tt.scale+At.x-(Ae?.x||0));if(at>=Fe)continue;let ht=Zo((Tt.y-ut[Se].y)/Tt.scale+At.y-(Ae?.y||0));if(ht>=pn+.02)continue;let Xe=He(ii(Fe-at,pn+.02-ht)/.08);q=ds(q,Xe*(Q[Se]+.035+.19*(Ae?.lift||0)))}Q[_t]=q+.56*(At?.lift||0)+1.2*on(Gn*He(At?.turn||0))}}let it=new xn;c.add(it);let ze=new Ci(2.07*t.x,2.93*t.y,.084),lt=new fn({roughness:.65}),st=new fn({roughness:.86}),De=new Cu(.24,.016,8,56);for(let J of[-1,1]){let ie=new kt(ze,lt);ie.position.set(J*3.42,J*3.75,J*2.7),ie.rotation.set(-.88,-.14,-.24),ie.scale.setScalar(1.46),it.add(ie)}let Ge=Array.from({length:Math.ceil(n.length/5)},()=>{let J=new kt(De,st);return J.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",J.visible=!1,c.add(J),J}),$e=new Map,Ke=O_();function Ve(J,ie,Ce,ut,dt){let _t=null,{expanded:Tt,clock:At,travel:q=0,weights:[ce,Se,Ae],page:Fe,rx:at,ry:ht,flex:Xe=Ar.flexLeaf/100}=J,ke=He(Tt),[O=0,ae=0,Y=0,ye=0,Pe=0]=J.weights.slice(3),Je=J.options,Yt=Je?.design,R=kr(Je);R&&I.mesh.material.uniforms.dye.value.set(Je.thread);let B=.45+.011*(Yt?.scatter??50),j=ii(1,ie*1.22,Ce*1.38);it.visible=ae*ke>.001,it.visible&&(lt.color.set(Je?.binding||"#142544"),R&&st.color.set(Je.thread),it.scale.setScalar(ae*ke*j*B));let $=J.desk,X=($?.level||0)*ce;P=$?.sequence;let oe=P?n.length:C,_e=Ke(J,oe,ie,Ce,t,(Yt?.scatter??50)/100);f.value.set(_e.cloth*ke,At);let xe=Yt?.forces,Ne=s_(xe,ie,Ce,At),je=!!xe?.paper&&!J.anchor&&X<.999?He((Tt-.22)/.68)*(1-X):0;if(je)for(let Pt=0;Pt<C;Pt++){let Ue=y[Pt].userData.leaf,yn=o_(Ue?.weight||Yt.weight||140,Mi[Ue?.paper||Je.paper]?.bulk);if(U[Pt]=yn.flex,P){let ft=P.pages[Pt+1],Hn=ft.number-1;ft.side<=0?z[Hn]=yn.mass:z[Hn]=(z[Hn]+yn.mass)*.5}else z[Pt]=yn.mass}let nt=J.age??ds(0,At-(J.branchTime||0)),wt=_e.pleat+_e.cloth+_e.band,Ft=_e.rigid+ye+ae+Ae+_e.steps,zt=1-wt-(_e.rigid-wt)*.975-.9*_e.steps-.55*_e.cascade-ye*(1-ii(1,1.02*B/oe))-ae*(1-ii(1,1.12*B/oe))-Ae*(1-ii(1,3.2/oe)),Ot=Ft>.99999&&ds(_e.strongest,Ae,ye,ae)>.99999&&Tt===1,Dt=je&&xe.settle?nt/xe.drop:0,mt=He((Dt-.4)/.6)*je,It=je&&xe.collisions?He((Dt-.1)/.215)*je:0,Kt=He((oe-30)/135);It&&_e.cloth&&(f.value.x*=1-It),mt&&(it.scale.multiplyScalar(1-mt),it.visible=it.visible&&mt<.999,f.value.x*=1-mt);let pi=O+ae+Y+ye+Pe+_e.total,Rn=!!P;for(let Pt of Ge)Pt.visible=!1;let On=He(($?.fan||0)+($?.ring||0));x.value=On*X*ke,je&&(x.value=ds(x.value,je)),d.value=X*ke*(1-On),m.value=($?.glass||0)*d.value,(ie!==vt||Ce!==pt)&&(vt=ie,pt=Ce,Ee=Nx(n,ie,Ce),Oe=n.flatMap(Pt=>{let Ue=Ee[Pt[0]-1],yn=Ee[Pt.at(-1)-1],ft={...Ue,x:(Ue.x+yn.x)*.5,span:Pt.length};return Pt.map(()=>ft)})),g.value.fromArray(ut.loc).normalize(),p.value.set(ut.key).lerp(k.set(ut.edge),.11),_.value=dt,v.value=.91*Se,c.rotation.set(at*ke,ht*ke,0,"YXZ");let xs=je&&xe.collisions?Ft*je:0;if(c.position.set(0,0,0),Ne&&xs>0){let Pt=Ne(c.position,0,.5,xs*(1-mt),Yt.weight/140);c.position.set(Pt.dx,Pt.dy,Pt.dz),Pt.angle&&c.rotateOnAxis(xe.axis==="z"?H:xe.axis==="y"?pe:be,Pt.angle)}let sn=ie<.88,Xn=sn?ii(Ce*.695,ie*.88):ii(1.28,Ce*1.32,ie*.536),qn=He((oe-32)/100),Bn=(P?1.02:1.27)*(1-qn*(sn?.18:.07)),Pn=ii(1,ie/.95),rs=He((ii(Se,Tt)-.45)/.55),Vn=He((oe-1)/14),ra=ds(0,oe-(P?16:28))*.5*(1-ki(q*.236))*rs,Dh=1-(1-Se)**2,Lp=4*Se*(1-Se),oa=1-.19*on(Gn*Tt)**2,mc=$?.held||$?.hover,To=(P?Oe:Ee)[mc-1],gc=$?.marks.get(mc),aa=0;if(X>0){me($);for(let Pt of $.marks.values())aa=ds(aa,He(Pt.focus))}for(let Pt=0;Pt<C;Pt++){let Ue=w[Pt],yn=Pt+1,ft=Ue.material.uniforms,Hn=P?.pages[yn],Et=Hn?Oe[Pt]:Ee[Pt],gi=Hn?.first||yn,Ln=Hn?.side||0,Bt=(Hn?.number||yn)-1,os=Bt/ds(1,oe-1),Ao=$?.marks.get(gi),Il=$?.selected===gi,_n=He(Ao?.focus||0),Dp=Ao?.lift||0,Up=Ln&&Il&&$.crease||0;ft.joinSide.value=Ln;let O0=Et.x+(Ao?.x||0)*Et.scale,B0=Et.y+(Ao?.y||0)*Et.scale,Pl=To&&!$.close?Math.exp(-((To.x+(gc?.x||0)*Et.scale-O0)**2+(To.y+(gc?.y||0)*Et.scale-B0)**2)/(Et.scale**2*9)):0,Eo=r[yn],xi=M[Pt];ft.ink.value=(Il||_n)&&J.hd?.(yn)||y[Pt],ft.otherHalf.value=(Il||_n)&&Ln&&J.hd?.(yn-Ln)||y[Pt-Ln],ft.verso.value=(Il||_n)&&Eo&&J.hd?.(Eo)||y[Eo-1]||y[Pt],ft.focal.value=d.value*_n,ft.defocus.value=X*ke*aa*(1-_n)*He((Tt-.58)/.42),ft.picked.value=J.pointed===gi?1:Il&&J.t==null?d.value*(1-_n)*He((Tt-.7)/.3):0,ft.opacity.value=1,Ue.material.polygonOffset=!1,ft.proximity.value.set(0,0),ft.flexure.value.set(0,0,0,0),Ue.material.transparent=m.value>.001,Ue.material.depthWrite=!Ue.material.transparent;let xc=J.anchor===gi,ca=Zo(gi-Fe)/C,Uh=J.anchor&&!xc,[V0,H0]=Uh?[.32+.27*ca,.635-.25*ca]:i_(xe?.lag||0,os,ca,_e.vortex),Ll=je?z[Bt]:1,tw=je*(Math.sqrt(Ll)-1)*.52,Zt=He((Tt-V0)/H0-tw*on(Gn*He((Tt-V0)/H0))*.32);Ue.visible=Zt>2e-4;let Nh=!!(!Hn&&Ao?.back&&Eo),Dl=xc?Ln||((Nh?Eo:yn)===Fe?-1:1):gi<=Fe?-1:1,la=Ln?gi<Fe?-1:1:Dl,Fh=Ln?0:Dl,Nr=on(Gn*Zt),ua=os*Gn*2.35-At*.66-.91,Ul=ki(ua),G0=.35*on(At*.71+Et.x*.22+Et.row*.63),Np=Bt*.604+q*.19,W0=(1-rs)*(1-He((Bt-ra)/18)),X0=Jt(ii(3,oe*.48),4.72,Vn)+.38*on(Bt*.158+At*.55)+W0*3.1,nw=Jt(13-Bt*2,36-(12.4+(Bt-ra)*(P?1.19:.765))*Pn,Vn),q0=Np-Gn/2;if(J.t!=null){let yt=J.branchTime!=null||J.t<26.9?0:7.643999999999999;E[Pt]=Math.round((Bt*.604+yt*.19-Gn/2)/(2*Gn))}else(Se===0||Se===1&&Zt===1||Number.isNaN(E[Pt]))&&(E[Pt]=Math.round(q0/(2*Gn)));let Y0=sn?17.1:20.1,Z0=(os-.5)*Y0+.55*on(ua),$0=3.1*on(ua)+.41*on(2*ua+.34),iw=4.05*Ul*Xn*oa,sw=(sn?-$0:Z0)*Xn*oa,rw=(sn?Z0:$0)*Xn*oa,ow=Et.x,aw=Et.y+G0*.21;G.set((ow*ce+sw*Ae)*(1-Se)+X0*ki(Np)*Pn*Dh,(aw*ce+rw*Ae)*(1-Se)+X0*on(Np)*Pn*Dh,(G0-Et.x**2*.008)*ce+(nw-16*W0)*Se+iw*Ae);let J0=(ce*Et.scale+Se*Pn*(P?1.035:1.29)+Ae*Xn*oa*Bn)*(1-.44*Lp),K0=.07*on(At+Et.row)*ce-.46*Se,j0=-Et.x*.015*ce+.2*Se,Q0=.012*on(At+Et.x*.21)*ce,ex=0;if(pi){let yt=(Mt,Yn,vi,li,Jn,_r=0,Un=0,yi=0,Fr=0)=>{G.x+=Mt*Yn,G.y+=Mt*vi,G.z+=Mt*li,J0+=Mt*Jn,K0+=_r*Mt,j0+=Un*Mt,Q0+=yi*Mt,ex+=Mt*Fr};for(let Mt of _e.active)Mt(Bt,yt);if(O){let Mt=Et.scale,Yn=ii(B,1.74*Mt),vi=Et.x*1.03+on(At*.72+Bt*3.8)*.72*Yn,li=Et.y+ki(At*.81+Bt*1.19)*.64*Yn,Jn=(Math.round(2*Et.x/(4.58*Mt))&2)+(Et.row&1),_r=oe<3?1.6*on(Bt*.45+At*.46):Mt*((Jn-1.5)*2.8+.32*on(Bt*.45+At*.46)),Un=$e.get(gi);if(J.t!=null?Un=null:!Un&&J.cursor&&(Un={x:0,y:0,dx:0,dy:0,t:At},$e.set(gi,Un)),Un){let yi=ii(.05,ds(0,At-Un.t));Un.t=At;let Fr=vi-(J.cursor?.x??0)*ie,Co=li-(J.cursor?.y??0),fa=J.cursor?B*65/(1+Fr*Fr+Co*Co)**1.62:0;for(let as of["x","y"])Un["d"+as]=(Un["d"+as]+yi*(fa*(as==="x"?Fr:Co)-Un[as]*14))*Math.exp(-yi*3.8),Un[as]+=Un["d"+as]*yi}yt(O,vi+(Un?.x||0),li+(Un?.y||0),_r,Mt*.87,.3*ki(Bt+At),.29*on(At+Bt*.86),.14*ki(At*.62+Bt)+(Un?.x||0)*.13)}let jt=j*B;if(ae){let Mt=Math.floor(Bt/5),Yn=(Mt*1.3+Bt*.27)/ds(1,Math.floor((oe-1)/5)*1.3+(oe-1)*.27)-.5;yt(ae,Yn*4.85*jt,Yn*7.5*jt,Yn*5.7*jt,j*1.42,-.92,.1,-.28)}if(ye){let Mt=os-.5;yt(ye,Mt*9*jt,Mt*5*jt,Mt*14*jt,1.72*j,-.42,-.65,.08)}if(Y){let Mt=ie<Ce*1.14,Yn=Math.floor(Bt/3),vi=Math.ceil(oe/3),li=ii(3,oe-Yn*3),Jn=Bt%3-(li-1)/2,Un=18+((vi-1)*(.5-.5*ki(At*ii(.18,5/ds(1,vi-1))))-Yn)*7.9,yi=(Mt?3.2:4.48)*(.91+.21*B),Fr=7.98*(Mt?Ce:ie),Co=7.98*(Mt?ie:Ce),fa=ii(1.14,Co/(Mt?4.6:3.26),Fr/((li-1)*yi+(Mt?3.08:4.24))),as=Jn*yi*fa,Nl=He((Un-18)/13)*(Co*.64+fa*2.7)*(Yn%2?-1:1);yt(Y,Mt?Nl:as,Mt?as:Nl,Un,fa,Mt?.32*Jn:0,Mt?0:-.42*Jn)}if(Pe){let Mt=J.placements?.get(gi);Mt?yt(Pe,Mt.x*ii(1,ie),Mt.y,Mt.z,Mt.scale,0,Mt.tilt*Gn/180,Mt.angle*Gn/180):yt(Pe,Et.x,Et.y,-.35+on(Bt*.47)*.3,Et.scale*.94)}}if(we.setFromEuler(se.set(K0*Zt,j0*Zt,(Q0+(q0-2*Gn*E[Pt])*Se)*Zt)),Ae){let yt=Y0/(2.35*Gn)+.55*Ul,jt=3.1*Ul+.82*ki(2*ua+.34),Mt=-4.05*on(ua);ne.setFromEuler(ge.set(Math.atan2(jt,Math.hypot(yt,Mt))*Ae*Zt,Math.atan2(-yt,-Mt)*Ae*Zt,(.54*Ul+.19*on(ua+.73))*Ae*Zt)),sn&&ne.premultiply(he.setFromAxisAngle(H,Gn/2*Ae*Zt)),we.premultiply(ne)}let zh=on(Bt*.145+4.4*Zt);Ue.position.set(Jt(Fh,G.x,Zt)+Nr*(la*(sn?.31:.92)+.24*zh),G.y*Zt+Nr*.69*on(Bt*.112+Zt*2),Jt(.084+.025*(1-ca),G.z,Zt)+Nr*(.93+.49*zh)),Ue.scale.setScalar(Jt(.984,J0,Zt)*(1-(sn?.21:.07)*Nr)),Ue.quaternion.setFromEuler(se.set(0,-Fh*(J.hinge||0)*(1-Zt),0)).multiply(we),Nr&&Ue.rotateY(Nr*(-la*.62+.17*zh));let qs=Jt(J.hinge||0,.04*ce+.11*Se+.07*Ae*(1-qn)+ex,Zt)+Nr*.15*Xe;ft.curl.value=(.13*ce+.33*Se+.21*Ae+.082*on(Bt*.17+1.45*At))*Zt+Nr*la*.56*Xe,Ln&&(ft.curl.value*=.45),ft.curl.value*=1-.88*pi,ft.twist.value=0,ft.twist.value=(.057+.035*Ae)*on(At*1.18+Bt*.122)*Zt+Nr*.13*zh*Xe,Ae&&P&&!Ln&&(ft.curl.value*=1-.55*Ae,ft.twist.value*=1-Ae),ft.shade.value=Jt(.59,1,Zt)*(.97-.21*Ae*(1-Ul)-.035*ki(Bt*.84)),J.pointed===gi&&(ft.shade.value+=.22);let Ps=X*Zt,ha=0,tx=(J.anchor?He((Tt-.94)/.06):He((Ps-.84)/.16))*(1-On);if(xi.visible=tx>.001&&_n<.56,Ue.renderOrder=Ps>.8?2+(Ao?.order||0)+(_n>.05?1e6:0):0,Ps>0){let yt=Dp*.56+Pl*.047,jt=He(Ao?.turn||0),Mt=on(jt*Gn),Yn=.012+Et.scale*(Q[gi-1]+.047*Pl),vi=11.4*_n;G.set(Jt(O0,0,_n),Jt(B0,0,_n),Yn+vi),Ue.position.lerp(G,Ps);let li=Jt(Et.scale,15.96*np(ie,Ce,Ln,Up,!1)*(1-vi/36),_n);if(qs=Jt(qs,.018+.04*_n+.48*Up,Ps),Ue.scale.setScalar(Jt(Ue.scale.x,li,Ps)),ha=Gn*jt*He(Ps),we.setFromEuler(se.set((-.12*yt-.023*Pl)*(1-_n),.08*Dp*(1-_n),.016*on(Bt*3.1)*(Dp+Pl)*(1-_n))),Ue.quaternion.slerp(we,Ps),ft.curl.value=Jt(ft.curl.value,(.013+.006*ki(Bt*7)+yt*.24+Mt*.34)*(1-.68*_n),Ps),ft.twist.value=Jt(ft.twist.value,(.009+.028*Pl)*on(Pt*.28)*(1-_n),Ps),xi.visible){let Jn=ii(1,Yn/Et.scale+_n*4),_r=xi.material.uniforms;_r.width.value=ds(.07,Zo(ki(Gn*jt))),_r.penumbra.value=.067+.54*Jn,_r.opacity.value=(.39-.23*Jn)*tx*(1-He(_n/.56))*(1-.65*Mt),xi.scale.set(Et.scale,Et.scale,1),xi.position.set(Ue.position.x+Et.scale*(.029+.22*Jn),Ue.position.y-Et.scale*(.041+.31*Jn),-.04),xi.renderOrder=1}if(Uh){let Jn=on(Gn*Zt);Ue.position.set(Jt(Fh,G.x,Zt)+la*Jn*((Ln?2.1:1.17)+.46*ca),G.y*Zt+Jn*(.28*on(Et.row*1.17)+.29*la),Jt(.078+.042*(1-ca),ii(G.z,1.65),Zt)+Jn*(.55+.48*ca)),Ue.scale.setScalar(Jt(.984,Et.scale,Zt)),Ue.quaternion.setFromEuler(se.set(0,-Fh*(J.hinge||0),0)).slerp(we,Zt),ha=Gn*jt*Zt,Ue.rotateY(-la*Jn*.62),xi.visible&&(xi.position.x=Ue.position.x+Et.scale*.03,xi.position.y=Ue.position.y-Et.scale*.04),ft.curl.value=Jt(.04,ft.curl.value,Zt)+Jn*.28*la*Xe,ft.twist.value*=Zt}}if(On>0&&Ps>0){let yt=Hn?L($,oe,ie,Ce,Hn):o0(Z,$,Bt+1,oe,ie,Ce),jt=On*(Uh?He((Zt-.33)/.67):Ps),Mt=Hn?0:Math.sin(He(Ao?.turn||0)*Gn);Hn&&(ha*=1-jt),ve.set(yt.x*(1-_n),yt.y*(1-_n),Jt(yt.z+Mt*3.25,11.4,_n));let Yn=15.96*np(ie,Ce,Ln,Up,!0)*(1-11.4/36),vi=Jt(yt.scale,Yn,_n),li=Jt((Ln?.048:yt.curl)*yt.paper+.16*Mt,.011,_n);le.setFromEuler(se.set(yt.rx*(1-_n),yt.ry*(1-_n),yt.rz*(1-_n))),qs=Jt(qs,.06*yt.paper+.48*$.crease*yt.fold,jt),Ue.position.lerp(ve,jt),Ue.scale.setScalar(Jt(Ue.scale.x,vi,jt)),jt===1?Ue.quaternion.copy(le):(Re.copy(we).invert().multiply(le),Ue.quaternion.multiply(Qe.identity().slerp(Re,jt))),On>.5&&(Ue.renderOrder=_n>.05?1e6:2),ft.curl.value=Jt(ft.curl.value,li,jt),ft.twist.value=Jt(ft.twist.value,.03*on(yn*.48)*(1-_n)*yt.paper,jt),ft.shade.value=Jt(ft.shade.value,Jt(yt.shade,1,_n),jt)}let nx=_e.rigid+ye+ae+Ae*qn*.88;if(nx){let yt=1-nx*Zt;ft.twist.value*=yt,ft.curl.value*=yt}if(_e.cloth){let yt=_e.cloth*Zt;!Ln&&oe>1&&Ue.translateX((Bt===0?1:-1)*Ue.scale.x*t.x*yt)}if(Ne&&!xc&&!Uh&&Zt>0&&xs<1){let yt=Ne(Ue.position,Bt,os,Zt*(1-Ps*.96)*(1-xs),Ll);Ue.position.x+=yt.dx,Ue.position.y+=yt.dy,Ue.position.z+=yt.dz,yt.angle&&(xe.axis==="x"?Ue.rotateX(yt.angle):xe.axis==="z"?Ue.rotateZ(yt.angle):Ue.rotateY(yt.angle)),ft.curl.value+=yt.curl,qs+=yt.curl*.45}let vc=0;if(je&&Zt>0){let yt=je*Zt,jt=xe.collisions?ds(0,zt):1,Mt=At*2.35+Bt*2.39996-.29*Ll,Yn=jt*(.026+xe.wind*76e-5+xe.noise*55e-5)*yt/Math.sqrt(Ll);if(Ue.rotateX(Yn*on(Mt)),Ue.rotateZ(.43*Yn*ki(Mt*.83)),xe.settle){let Un=a_(nt,xe.drop,Ll,os),yi=yt*Un.slide;vc=yt*Un.rest;let Fr=Et.scale*(.022+Un.hop+1.25*Un.impact);if(Ue.position.lerp(G.set(Et.x,Et.y,Fr),yi),_e.pleat&&It){let as=It*(1-yi)*_e.pleat*Et.scale,Nl=oe>110?10:oe>40?7:4;Ue.position.z+=as*(Bt*3%Nl-(Nl-1)*.5)*2.32}let Co=Jt(Ue.scale.x,ii(Ue.scale.x,Et.scale*(.73-.17*Kt-.15*_e.pleat)),It),fa=Jt(yi,He((yi-.78)/.22),It);if(Ue.scale.setScalar(Jt(Co,Et.scale,fa)),Ue.quaternion.slerp(te,yi),qs=Jt(qs,.004,yi),ft.curl.value=Jt(ft.curl.value,.008+Un.hop*.24,yi),ft.twist.value*=1-yi,ft.shade.value=Jt(ft.shade.value,1,yi),yi>.6){let as=xi.material.uniforms;xi.visible=!0,as.width.value=1,as.opacity.value=He((yi-.6)/.4)*(.16+.22*vc),as.penumbra.value=.07+.53*(1-vc),xi.position.set(Ue.position.x+.028*Et.scale,Ue.position.y-.035*Et.scale,-.04),xi.scale.set(Et.scale,Et.scale,1)}}let vi=Ln||(Bt===0?1:-1),li=jt*U[Pt]*yt*(1-vc)*xe.sag*.01,_r=-.174*(1-2*(Ue.quaternion.x**2+Ue.quaternion.y**2))+.048*on(Mt)+(.04+xe.wind*.0013)*on(Mt*1.6);ft.flexure.value.set(li*_r,li*(.092+.101*ki(Mt+vi)),li*(.063-.124*on(Mt*.81-vi)),vi)}if(xc){let yt=He((1-Tt)/.29),jt=He((Tt-.145)/.47),Mt=J.hinge||0,Yn=Nh?Gn:0,vi=Jt(.984,Ln?ii(1.38,ie*2.15):ii(1.86,ie*3.1),jt);G.set(0,0,.14+Mt+4.9*jt),Ln?(we.setFromEuler(se.set(-.12*jt,0,0)),qs=Jt(qs,Mt+.13*jt,yt)):(G.x=Dl*(1-.59*jt),we.setFromEuler(se.set(-.12*jt,-Dl*(Mt+.13*jt),0))),Ue.position.lerp(G,yt),Ue.scale.setScalar(Jt(Ue.scale.x,vi,yt)),Ue.quaternion.slerp(we,yt),ha=Jt(ha,Yn,yt),Ue.renderOrder=1000001,ft.curl.value=Jt(ft.curl.value,.086*jt,yt),ft.twist.value*=1-yt,ft.shade.value=Jt(ft.shade.value,1,yt),Ue.visible=Tt>.136,Nh&&Eo!==yn&&(ft.verso.value=J.hd?.(Eo)||y[Eo-1])}ha&&Ue.rotateY(ha);let kh=y[Pt].userData.leaf,ix=t.x*(kh?kh.width*.01:1),sx=t.y*(kh?kh.height*.01:1);if(Ue.scale.x*=ix,Ue.scale.y*=sx,Ue.scale.z*=t.x,_e.pleat&&!Ln&&oe>1&&!xc){let yt=Bt===0?1:-1;Ue.rotateY(-yt*qs*_e.pleat*(1-vc)),Ue.translateX(yt*Ue.scale.x*_e.pleat*Zt*(1-vc))}if(xi.visible&&(xi.scale.x*=ix,xi.scale.y*=sx),R&&Rn&&Ln<=0){let yt=-pn/2+.009,jt=Ln?0:Bt===0?-1:1,Mt=ft.curl.value+ft.twist.value*yt,Yn=Zo(Mt)<1e-4?jt:on(Mt*jt)/Mt,vi=Zo(Mt)<1e-4?0:(1-ki(Mt*jt))/Mt;if(de.set(Yn,yt,vi).multiply(Ue.scale).applyQuaternion(Ue.quaternion).add(Ue.position),ae*ke>.001&&Bt%5===0){let li=Ge[Bt/5],Jn=Ue.scale.y*ae*ke;li.visible=!0,li.quaternion.copy(Ue.quaternion),li.rotateX(Gn/2),li.scale.set(Jn*.64,Jn*.33,Jn),li.position.set(0,.24*Ue.scale.y,0).applyQuaternion(Ue.quaternion).add(de)}I.points[Bt].set(0,-.55+1.1*os,.108).lerp(de,ke)}if(Ln&&(ft.twist.value=0,Le(Ue.position,Ue.quaternion,Ln,qs,Ue.scale.x,ft.curl.value,6e-4*(1-_e.rigid*Zt)),xi.visible&&(xi.position.x+=Me.x,xi.position.y+=Me.y,xi.material.uniforms.width.value=ki(qs))),xc&&Tt<.53&&Tt>.078){Ue.updateWorldMatrix(!0,!1);let yt={sheet:Ue,side:Dl,reversed:Nh,progress:Tt,matrix:Ue.matrixWorld,curl:ft.curl.value,twist:ft.twist.value};_t=_t?[_t,yt]:yt}}let vr=xe?.settle&&nt>xe.drop*.26;if(je&&xe.collisions&&mt<.999&&(!Ot||vr)){let Pt=D.resolve(P,z,je);if(R&&Rn)for(let{index:Ue,offset:yn}of Pt)I.points[Ue].addScaledVector(yn,je*ke),Ue%5===0&&Ge[Ue/5]?.visible&&Ge[Ue/5].position.addScaledVector(yn,je)}let hn=(.36*Ae+.44*Se+.57*x.value+.46*_e.total)*He((Tt-.44)/.43),ti=je?Jt(hn,xe.shadows*.0061,je):hn;if(ti>.001){let Pt=je?D.neighbours(P,g.value,V.copy(c.quaternion).invert()):null;for(let Ue=0;Ue<C;Ue++)w[Ue].updateMatrix(),F[Ue].copy(w[Ue].matrix).invert();for(let Ue=0;Ue<C;Ue++){let yn=w[Ue],ft=yn.material.uniforms;if(!yn.visible)continue;let Hn=P?.pages[Ue+1],Et=Hn?.side>0?-1:0,gi=oe>2?He($?.ring||0)*x.value:0,Ln=Pt?Pt.first[Ue]:Hn?(n[Hn.number-2]||(gi?n.at(-1):null))?.at(Et)-1:Ue-1,Bt=Pt?Pt.second[Ue]:Hn?(n[Hn.number]||(gi?n[0]:null))?.at(Et)-1:Ue+1;if(w[Ln]?.visible){let os=w[Ln].material.uniforms;ft.beforeLeaf.value.multiplyMatrices(F[Ln],yn.matrix),ft.bendPair.value.x=os.curl.value,ft.bendPair.value.y=os.twist.value,ft.neighbourA.value.copy(os.flexure.value),ft.proximity.value.x=ti*(!Pt&&Hn?.number===1?gi:1)}if(w[Bt]?.visible){let os=w[Bt].material.uniforms;ft.afterLeaf.value.multiplyMatrices(F[Bt],yn.matrix),ft.bendPair.value.z=os.curl.value,ft.bendPair.value.w=os.twist.value,ft.neighbourB.value.copy(os.flexure.value),ft.proximity.value.y=ti*(!Pt&&Hn?.number===oe?gi:1)}}}let mi=He((ds(ce,Se,Ae,ae,ye,_e.strongest)-.81)/.19),yr=.019*Ae+.015*Se+.017*ce+.023*ae+.014*ye+.016*_e.total*j;return I.update(+R*yr*(1-mt)*He((Tt-.8)/.18)*(1-X)*mi,Rn?oe:0),_t}let et=zy(l,w,y);function W(J){if(!Ee)return null;let ie=et.pick(J);if(!ie)return null;let Ce=ie.object.userData.page,ut=P?Ce-P.pages[Ce].side:r[Ce]||Ce,dt=ie.back?ut:Ce;return{page:Ce,facing:dt,scale:Ee[0].scale,center:ie.object.getWorldPosition(new Xi)}}function Te(){for(let J of y)J.dispose(),J.image?.tagName==="CANVAS"&&(J.image.width=J.image.height=1);for(let J of e)J?.tagName==="CANVAS"&&(J.width=J.height=1);for(let J of A)J.dispose();for(let J of w)J.material.dispose();et.dispose(),u.dispose();for(let J of M)J.material.dispose();ze.dispose(),lt.dispose(),st.dispose(),De.dispose(),$e.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function Be(J){let ie=w[J-1];if(!ie?.visible)return null;let Ce=ie.getWorldPosition(new Xi),ut=P?.pages[J];if(ut?.side){let dt=w[J-ut.side-1];dt?.visible&&Ce.lerp(dt.getWorldPosition(new Xi),.5)}return Ce}function We(J,ie){if(!P||!Oe)return[];let Ce=Math.min(1,J.aspect);return n.map(ut=>{let dt=ut[0],_t=Oe[dt-1],Tt=ie.get(dt)||{page:dt,x:_t.x/Ce,y:_t.y,z:-.35+on((P.pages[dt].number-1)*.47)*.3,angle:0,tilt:0,scale:_t.scale*.94},At=Be(dt);if(!At)return null;let q=At.project(J);return{page:dt,x:(q.x+1)*.5,y:(1-q.y)*.5,p:Tt}}).filter(Boolean)}return{group:c,update:Ve,pick:W,locate:Be,anchors:We,finish:b,dispose:Te,prints:n.map(J=>J.map(ie=>w[ie-1]))}}var Y_=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],ul=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Z_(n,e,t=()=>{},i={x:1,y:1},s=125,r,o){let a=new nl({antialias:!0,powerPreference:"high-performance",alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=Uu,a.outputColorSpace=In;let c=t_(a),l=new ls,u=new ni(25,1,.24,120),h=G_(),f={value:new N},d=new kt(new Mn(460,460),new Qn({depthWrite:!1,uniforms:{...h.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${th}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));d.position.z=-.42,d.visible=!1,d.renderOrder=-2,l.add(d);let m=T_(e,innerWidth<700),x=new xn,g=new xn;x.scale.set(i.x,i.y,i.x),g.scale.copy(x.scale),x.add(m.group),l.add(x,g);let p=new Ua(16777215,11575956,1);p.position.set(0,0,10);let _=new io,v=new io;_.castShadow=!0,_.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(_.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-43e-6,_.shadow.normalBias=.00175;let y=c_(innerWidth<760),w={value:0},T={value:u_(e)},S={value:Array.from({length:21},()=>new qe)},A={value:new qe(.14,.14)},b={value:0},M={value:Ar.translucency/100},C={value:0};a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,v.position.set(1.3,3.9,1.58);let I=new io(16774889,0);I.position.set(-1.8,1.1,-3.8),l.add(p,_,v,I);let D=document.createElement("canvas");D.width=D.height=512;let z=D.getContext("2d");z.fillStyle="#eee",z.fillRect(0,0,512,512);let U=445,V=()=>(U=Math.imul(U,1664525)+1013904223>>>0)/4294967296;for(let O of[8,28,100,512]){let ae=document.createElement("canvas");ae.width=ae.height=O;let Y=ae.getContext("2d"),ye=Y.createImageData(O,O);for(let Pe=0;Pe<O*O;Pe++){let Je=255*V();ye.data.set([Je,Je,Je,255],4*Pe)}Y.putImageData(ye,0,0),z.globalAlpha=O===512?.145:.058,z.drawImage(ae,0,0,512,512)}let te=new Us(D);te.wrapS=te.wrapT=Oo,te.repeat.set(54,54),te.anisotropy=4;let G=new kt(new Mn(110,110),new fn({roughness:.92,map:te,bumpMap:te,bumpScale:.0035}));G.position.z=-.003,G.receiveShadow=!0,l.add(G);let de=Qy(),we=e_(l,G,i,de,a),se=new rt,ge=S_(e),ne=Zy(m.group,ge.group),he=ge.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");ge.group.visible=!1,g.add(ge.group);let H=[],F={value:new N(1,1,1)},k={value:0},Z={value:0},le={value:new qe},ve={value:1},Re={value:null},Qe={value:null},L={value:new rt},Me={value:0},be=Array.from({length:4},()=>[]);for(let O of["surface","flux"])for(let ae=0;ae<4;ae++){let Y=new Image,ye=new Fn(Y);Y.src=e.maps[O][ae],ye.colorSpace=In,ye.anisotropy=4,be[ae].push(Y.decode().then(()=>{ye.needsUpdate=!0,t()}).catch(()=>{})),H[ae]||(H[ae]={}),H[ae][O]=ye}let pe={},ue={value:0},Le=[];for(let O of["linen","pulp"]){let ae=new Image,Y=new Fn(ae);Y.wrapS=Y.wrapT=ar,Y.anisotropy=6,ae.src=e.surface3[O],Le.push(ae.decode().then(()=>{Y.needsUpdate=!0,t()}).catch(()=>{})),pe[O]=Y}let Ee=new Fn(pe.pulp.image),Oe=new Fn(pe.linen.image),vt=new Fn(pe.pulp.image);for(let O of[Ee,vt,Oe])O.wrapS=O.wrapT=ar,O.anisotropy=6,Le.push(O.image.decode().then(()=>{O.needsUpdate=!0,t()}).catch(()=>{}));vt.repeat.set(4.18,5.852),Ee.repeat.set(...Kd);let pt={value:new N(1,0,1)},P={value:new rt(16776956)},E={value:new qt},Q={value:null},fe={value:new N(i.x,i.y,i.x)},Ie={value:new N(.4,.45,0)},me=[],it=[],ze=[],lt=[],st=(O,ae=!1)=>{let Y=O.material,ye=!!Y.userData.paper,Pe=!!Y.userData.back,Je=O.name==="\u041D\u0438\u0442\u044C",Yt=O.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||O.name==="\u0422\u043A\u0430\u043D\u044C",R=O.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||O.name==="\u041F\u0435\u0447\u0430\u0442\u044C",B=O.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||O.userData.moving===!0,j=O.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",$=O.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",X=O.name==="\u0421\u0433\u0438\u0431\u044B"||O.name==="\u041A\u0440\u0430\u0439",oe=ye&&!B;Je&&(Y.roughness=.89),ye&&(Y.userData.sheetStock={value:pt.value.clone()},ze.push(Y),Y.roughness=.685,Y.bumpMap=Ee,Y.bumpScale=16e-5),(j||$||O.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&lt.push(Y),R&&(me.push(Y),Y.bumpMap=vt,Y.bumpScale=.032),Yt&&(O.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&it.push(Y),Y.bumpMap=Oe,Y.bumpScale=.024,Y.roughness=.81);let _e=ae?"ground":Je?"cotton":Yt?"case":ye?Pe?B?"turn":"leaf":"under":R?"cover":X?"fold":j?"edges":$?"slip":"board";Y.customProgramCacheKey=()=>O.name==="\u0421\u0440\u0435\u0437"?"book-trim":O.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?B?"turnEdge":"pageEdge":_e,Pe&&(Y.userData.show={value:0},Y.userData.vellum={value:0}),Y.onBeforeCompile=xe=>{Object.assign(xe.uniforms,de,h.uniforms,{stock:Y.userData.sheetStock||pt,foil:E,plateMap:Q,air:f,objectScale:fe,closingAngle:b,windWeight:{value:$?O.userData.wind:1}}),(ae||oe)&&(xe.fragmentShader=xe.fragmentShader.replace("#include <shadowmap_pars_fragment>",y)),Object.assign(xe.uniforms,{pileHeight:A,textureControls:Ie,stitches:w,stitchMap:T,paperTrace:S,opacityPaper:M,turnPhase:C,floorTex:Re,lightTex:Qe,surfaceTex:{value:ae||Yt?pe.linen:pe.pulp},flax:ue,flatRef:F,layerRise:k,caseMode:Z,raySlope:le,brightness:ve,outerColor:L,turnLight:Me}),Pe&&(xe.uniforms.veil=Y.userData.vellum,xe.uniforms.reversePrint=Y.userData.back,xe.uniforms.reverseAmount=Y.userData.show),xe.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying float paperSpan;
`+xe.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;paperSpan=abs(position.x);`),!B&&(ye||$||O.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(xe.vertexShader=`uniform vec3 air;uniform float windWeight;
`+xe.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),xe.fragmentShader=["uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",h_,th,Jy,ye?jd:"",oe?l_:"",Pe?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+xe.fragmentShader,(ye||R)&&(xe.fragmentShader=xe.fragmentShader.replace("#include <roughnessmap_fragment>",ye?A_:d_)),Pe&&(xe.fragmentShader=xe.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),xe.fragmentShader=xe.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...ae?[f_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...ye||R?[ye?E_:p_,B?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",oe?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!Yt&&!Je&&!ye&&!R?[m_]:[],...j?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...$?["outgoingLight*=vec3(.83,.82,.8);"]:[],...X?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...Je?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...Yt?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],B_,ae?H_:V_,...oe||$?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...Je?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...ye||R?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...ye?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...R?[`
      float skin=textureControls.z;
      float reflection=pow(max(0.,dot(reflected,normalize(vec3(.12,.21,.97)))),17.);
      if(skin==1.)outgoingLight*=.95+.12*sin(vBumpMapUv.y*420.)*sin(vBumpMapUv.x*420.);
      if(skin==2.)outgoingLight+=vec3(.16,.18,.21)*reflection+.025*fibreSheen;
      if(skin==3.){
       float brush=texture2D(surfaceTex,vBumpMapUv*vec2(.21,8.)).r;
       outgoingLight=outgoingLight*(.72+.54*brush)+vec3(.24,.27,.3)*(.26+.85*abs(sin(reflected.y*8.)))*(.32+brush);
      }
      if(skin==4.)outgoingLight+=vec3(.24)*pow(reflection,4.)+fibreSheen*.06;
      if(skin==5.)outgoingLight*=vec3(1.,.945,.84)*(.75+.5*texture2D(surfaceTex,vBumpMapUv).r);
    `]:[],...ye||R?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...R?[`#ifdef USE_MAP
if(foil.x>.5){
 float stampMask=foil.w>.5?1.-texture2D(plateMap,vMapUv).g:inkDepth;
 float coverage=smoothstep(.22,.88,stampMask)*foil.y;
 vec2 reliefSlope=vec2(dFdx(stampMask),dFdy(stampMask));
 float bevel=clamp(dot(reliefSlope,vec2(-1.6,2.1)),-.8,.8)*foil.y;
 vec3 gloss=reflect(-vWorld,normalize(nWorld+vec3(reliefSlope*.5,0.)));
 float glint=pow(.5+.5*cos(gloss.x*7.+gloss.y*4.+.34*coord.y),9.);
 float flash=pow(.5+.5*cos(gloss.y*12.-gloss.x*8.),16.);
 if(foil.x<3.5){
  vec3 metal=foil.x<1.5?vec3(1.,.592,.129):foil.x<2.5?vec3(.92,.958,1.):vec3(.96,.35,.174);
  vec3 shine=metal*(.33+.21*gloss.z+.28*windowLight+.86*glint+.13*tooth)+vec3(flash*.52);
  outgoingLight=mix(outgoingLight,shine*brightness,coverage)+metal*bevel*.18;
 }else if(foil.x<5.5){
  float edge=foil.x<4.5?bevel:-bevel;
  outgoingLight=outgoingLight*(1.+edge*.87)+max(edge,0.)*.47+coverage*.038*glint;
 }else outgoingLight+=coverage*(.44*glint+.14*flash+.045*windowLight);
}
#endif

      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[],...j||$||O.name==="\u0421\u0440\u0435\u0437"||O.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[jy]:[],"outgoingLight*=gobo(worldSheet);",ae?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+Ky+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":ye?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};st(G,!0);for(let O of[m.group,ge.group])O.traverse(ae=>{ae.isMesh&&st(ae)});let De=y_(m.group,ge.group,st,i),Ge=!0,$e="open",Ke=Wp("open",s),Ve=null,et=null,W=new Map,Te=x_(m.group,ge.group,()=>{We?.finish(et.design.build.corner,Te.file),Q.value=Te.mask||null,E.value.w=Te.mask?1:0,Ve&&ke.update(Ve),a.shadowMap.needsUpdate=!0,t()},r,o),Be=new Du,We=null,J=ul[1],ie=0,Ce=!1;n.appendChild(a.domElement);let ut=new N,dt=!1,_t,Tt=1,At=!1,q=0,ce=!1,Ae=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4?.75:1,Fe=0,at=0,ht=0;function Xe(O=1){let ae=et?.design,Y=J,{x:ye,y:Pe,z:Je}=ae?.lamps?ae.key:{x:Y.loc[0],y:Y.loc[1],z:Y.loc[2]};_.position.set(ye,Pe,Je),ae?.lamps?v.position.set(ae.rim.x,ae.rim.y,ae.rim.z):v.position.set(1.3,3.9,1.58),_.intensity=Y.power*(ae?.lamps?ae.key.gain:1),v.intensity=Y.rim*(ae?.lamps?ae.rim.gain:1),le.value.set(ye/Je,Pe/Je),ve.value=Tt*O}let ke={eye(){return _t},lamps(O){et={...et,design:{...et.design,...O}},Xe(),a.shadowMap.needsUpdate=!0},anchors(){return We?.group.visible?We.anchors(u,W):[]},lampPoint(O){let ae=et.design[O],Y=new N(ae.x*.24,ae.y*.24,.16).project(u);return{x:(1+Y.x)*.5,y:(1-Y.y)*.5}},planePoint(O,ae,Y,ye=!1){Be.setFromCamera(new qe(O*2-1,1-ae*2),u);let Pe=new ji(new N(0,0,1),-Y);ye&&We&&Pe.applyMatrix4(We.group.matrixWorld);let Je=Be.ray.intersectPlane(Pe,new N);return Je?(ye&&We?(We.group.worldToLocal(Je),Je.x/=Math.min(1,u.aspect)):(Je.x/=.24,Je.y/=.24),Je):null},canvas:a.domElement,capture(O=297){let ae=[x,g,We?.group].filter(Y=>Y?.visible);for(let Y of ae)Y.updateWorldMatrix(!0,!0);return u.updateMatrixWorld(!0),{roots:ae,camera:u,focusPoint:ut,cover:ge.group.visible||ie>.5,settings:et,mmPerUnit:O/(2.8*i.y),prints:We?.group.visible?We.prints:null}},model(O=297){return Oy([x,g,We?.group],et,O/(2.8*i.y))},adapt(O,ae){if(At||O<=0||O>200||ae-ht<1200||(Fe+=O,at++,at<36))return;let Y=Fe/at,ye=Y>34?Math.max(.5,Ae-.125):Y<19?Math.min(1,Ae+.125):Ae;ye!==Ae&&(Ae=ye,ht=ae,ke.resize(),t()),at=Fe=0},output(O,ae,Y=!1){if(ce=!!O&&Y,At=!!O,!O){ke.resize();return}a.setPixelRatio(1),a.setSize(O,ae,!1),h.resize(a),u.aspect=O/ae,u.updateProjectionMatrix()},finish(O,ae){let Y=ae.binding;$e=ae.bindingType,Ge=$e==="open"&&kr(ae),w.value=+Ge,et=ae;let ye=ae.design;W=new Map(ye.placed.map(Je=>[Je.page,Je]));let Pe=["paper","cloth","vinyl","metal","plastic","board"].indexOf(ye.skin);Ie.value.set(ye.fiber/100,ye.diffusion/100,Pe);for(let Je of me)Je.bumpMap=Pe===1?Oe:vt,Je.bumpScale=[.032,.04,.004,.006,.003,.075][Pe],Je.metalness=Pe===3?.34:0;Xe(),Ke=Tx(Wp($e,s),ye.weight,O),Ke.weight=ye.weight,Ke.corner=ye.build.corner,ne(ye.build),E.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(ye.finish),ye.strength/100,ye.wear/100,0),g.scale.z=i.x*Ke.depth,g.position.z=q=i.x*($e==="wire"||$e==="coil"?.046:$e==="japanese"?.012:0),m.setProfile(Ke),De(ae,Ke.depth),a.shadowMap.needsUpdate=!0,pt.value.set(O.shimmer,O.roughness,O.tooth),P.value.setHex(O.color);for(let Je of it)Je.color.set(Y);for(let Je of ze)Je.color.copy(P.value),Je.bumpScale=16e-5*O.tooth;for(let Je of lt)Je.color.copy(P.value).multiplyScalar(.978);Te.finish(ae),t()},extras:Te,ready:O=>Promise.all([Te.ready,...Le,...be[O]||be[1]]),mount(O,ae,Y,ye){We?.dispose(),We=q_(O,ae,{trim:i,reverse:Y,leafAt:ye,uniforms:{...h.uniforms,stock:pt,paperTint:P},fibres:pe.pulp,transmission:M}),We.finish(et.design.build.corner,Te.file),We.group.visible=!1,l.add(We.group)},hands:h.hands,step:O=>{let ae=Te.step(O),Y=we.step(O,et?.design.stage);return(ae||Y&&et?.design.stage.float)&&(a.shadowMap.needsUpdate=!0),h.step(O)||ae||Y},leafAt(O,ae){Be.setFromCamera(new qe(2*O/innerWidth-1,1-2*ae/innerHeight),u);let Y=We?.pick(Be);if(!Y)return null;let ye=Y.center.project(u);return{page:Y.page,facing:Y.facing,scale:Y.scale,x:(1+ye.x)*innerWidth/2,y:(1-ye.y)*innerHeight/2}},unmount(){We?.dispose(),We=null},maxAnisotropy:a.capabilities.getMaxAnisotropy(),resize(){At||(a.setPixelRatio(Ae*Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),a.setSize(innerWidth,innerHeight,!1),h.resize(a),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix())},update(O){Ve=O,Te.front&&(O={...O,cover:Te.front}),(Te.art("frontEnd")||Te.art("rearEnd"))&&(O={...O},O.firstSpread&&Te.art("frontEnd")&&(O.left=Te.art("frontEnd")),O.lastSpread&&Te.art("rearEnd")&&(O.right=Te.art("rearEnd"))),m.update(O),Te.update(O),m.sampleBlock(A.value),ge.cover(O.cover),k.value=O.binding?0:O.open,a.shadowMap.needsUpdate=!0,M.value=O.translucency??Ar.translucency/100,C.value=O.turn==null?0:1,C.value&&m.sampleLeaf(S.value),Me.value=O.turn==null?0:Math.sin(Math.PI*O.turn);for(let Y of m.group.children){let ye=Y.material?.userData;if(ye?.sheetStock){let Pe=Y.material.map?.userData.leaf,Je=Mi[Pe?.paper]||Mi[et.paper];ye.sheetStock.value.set(Je.shimmer,Je.roughness,Je.tooth),Y.material.color.setHex(Je.color),Y.material.bumpScale=16e-5*Je.tooth}ye?.show&&(ye.show.value=ye.back.value&&!ye.vellum.value&&!Y.material.map?.userData.raw?M.value*(Y.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.062+.245*Me.value:.06):0)}},light(O,ae){h.light(O),O>=4&&(O=1);let Y=ul[O];J=Y,Tt=ae,ve.value=ae,ue.value=O===1?1:0;let ye=G.material;ye.bumpMap=O===1?pe.linen:te,O===1&&ye.bumpMap.repeat.set(124.3,124.3),ye.bumpScale=O===1?.09:.047,ye.needsUpdate=!0,Re.value=H[O].surface,Qe.value=H[O].flux,le.value.set(Y.loc[0]/Y.loc[2],Y.loc[1]/Y.loc[2]),L.value.set(Y.bg),_.shadow.radius=[1.42,3.55,2.65,2.94][O],a.shadowMap.needsUpdate=!0,p.color.set(Y.sky),p.groundColor.set(Y.base).lerp(new rt(14931660),.45),p.intensity=Y.fill,_.color.set(Y.key),_.position.set(...Y.loc),_.intensity=Y.power,v.color.set(Y.edge),v.intensity=Y.rim;let Pe=new rt(Y.key).multiplyScalar(Y.power*_.position.z/_.position.length());Pe.add(new rt(Y.sky).multiplyScalar(Y.fill)),Pe.add(new rt(Y.edge).multiplyScalar(Y.rim*v.position.z/v.position.length())),F.value.set(Pe.r/Math.PI,Pe.g/Math.PI,Pe.b/Math.PI),G.material.color.set(16777215),l.background=new rt(Y.bg),Xe()},hit(O,ae,Y=!1,ye=0){let Pe=(X,oe)=>(Be.setFromCamera(new qe(2*X/innerWidth-1,1-2*oe/innerHeight),u),Y?ge.hit(Be):m.hit(Be)),Je=Pe(O,ae);if(!Je&&ye&&(Je=Pe(O+ye,ae)||Pe(O-ye,ae)||Pe(O,ae+ye)||Pe(O,ae-ye)),!Je)return null;let Yt=new N(-1.97*i.x,Je.point.y,Je.point.z).project(u),R=new N(1.97*i.x,Je.point.y,Je.point.z).project(u),B=(R.x-Yt.x)*innerWidth*.5,j=(Yt.y-R.y)*innerHeight*.5,$=Math.hypot(B,j);return{...Je,axis:$>1?{x:B/$,y:j/$,span:$}:{x:1,y:0,span:innerWidth}}},render(O){let{orbit:ae,open:Y,view:ye}=O,Pe=r_(O.show,et?.design.forces),Je=Xy(et,O.grade,O.background);if($e!==Je.bindingType){let hn=et;ke.finish(Mi[hn.paper],Je),et=hn,Ve&&ke.update(Ve)}(O.grade||dt)&&(qy(Je,O.grade,{foil:E,paperTint:P,stock:pt,paperMaterials:ze,trimMaterials:lt,clothMaterials:it}),De(Je,Ke.depth),dt=!!O.grade),h.demo(Pe,O.sceneTime),Xe(O.lightGain??1),f.value.set(...O.wind||[0,0,0]);let Yt=Pe?.macro||0,{yaw:R,tilt:B,zoom:j,panX:$,panY:X}=O,oe=Pe?.expanded||0,_e=He(oe),xe=O.bindingTravel,Ne=xe?.shut??Pe?.shut??0;b.value=Ne,Ne>0&&f.value.multiplyScalar(1-He(Ne*3));let tt=!xe&&O.spine||Ne>=.999,je=1-He((oe-.115)/.45),nt=!tt&&je>.044;(m.group.visible!==nt||ie!==Ne||je!==m.group.scale.x)&&(a.shadowMap.needsUpdate=!0),m.shut(Ne),ie=Ne,x.scale.z=i.x*(1+(Ke.depth-1)*He((Ne-.67)/.33)),m.group.scale.setScalar(je),m.group.position.z=-5*(1-je),I.intensity=ae?2.38:0,l.background=ce?null:se.set(O.background??(ae?0:L.value));let wt=we.prepare(Je,Te.art,Te.front||Ve?.cover,i.x*Ke.depth*.184,tt,oe>.08,ae,ce,O.sceneTime??O.time);x.position.z=wt.lifted,g.position.z=q+wt.lifted,x.rotation.set(wt.pitch,wt.yaw,0),g.rotation.copy(x.rotation),ce&&a.setClearColor(0,0),m.group.visible=nt,ge.group.visible=!!tt,Z.value=tt?1:0;let Ft=O.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||Pe?.t!=null||!!O.background,zt=Ft?.93:Xh(innerWidth,innerHeight,ae),Ot=(Pe?.desk?.level||0)*He(oe)*Pe?.weights[0]*(1-He((Pe?.desk?.fan||0)+(Pe?.desk?.ring||0)))||0;d.visible=!ce&&Ot>.005,d.material.uniforms.lit.value=Pe?.desk?.glass||0,d.material.uniforms.visibleGlass.value=Ot;let Dt=null;if(We&&(We.group.visible=oe>0,oe&&(Dt=We.update({...Pe,options:Je,placements:W},u.aspect,Ft?.96:zt,et?.design.lamps?{...J,loc:_.position.toArray()}:J,ve.value*(et?.design.lamps?.35+.5*et.design.key.gain+.15*et.design.rim.gain:1)))),m.land(nt?Dt:null),Ce&&(a.shadowMap.needsUpdate=!0),Ce=!!Dt&&nt,Dt&&nt)for(let hn of Array.isArray(Dt)?Dt:[Dt]){let ti=hn.sheet,mi=ti.material;mi.uniforms.opacity.value=He((oe-.35)/.09),oe<.44&&(ti.visible=oe>.35,mi.transparent=!0,mi.depthWrite=!1,mi.polygonOffset=!0,mi.polygonOffsetFactor=-2,mi.polygonOffsetUnits=-4),a.shadowMap.needsUpdate=!0}let mt=xe?Ne:+!!O.spine,It=xe?.seam??(O.spine?ye.seam:0),Kt=xe?0:O.spine?ye.top:0,pi=Math.max((2.29+.76*Kt)/zt,(3.98-1.62*Kt)/u.aspect),Rn=Ba.lerp,On=Rn(ae?Math.max(3.52/zt,3.93/u.aspect):pi,Math.max(.76/zt,1.34/u.aspect),It),xs=ae?Lx(u.aspect,zt):Math.max(3.71/zt,(u.aspect<1?5.22:4.69)/u.aspect),sn=Rn(xs,On,mt),Xn=Rn(sn,Math.max(3.56/zt,3.93/u.aspect),xe?0:Ne)/(2*Math.tan(u.fov*Math.PI/360));if(!xe&&(_e||Ne)){if(oe>0){let ti=Dx(j,oe);j=ti.zoom,$*=ti.pan,X*=ti.pan}let hn=(ti,mi)=>ti+Ai(mi-ti)*(_e||Ne);R=hn(R,Ne?-.61:0),B=hn(B,Ne?.67:0),j=Rn(j,Ne?1.05:Pe.zoom,_e||Ne),$=Rn($,Ne?0:Pe.panX,_e||Ne),X=Rn(X,Ne?0:Pe.panY,_e||Ne)}if(Yt>0){let hn=He(Pe.t/7);R=Rn(R,-1.29+.29*hn,Yt),B=Rn(B,1.351-.125*hn,Yt)}if(Ne>0){let hn=Math.sin(Math.PI*Ne);j*=1-.23*hn,X+=innerHeight*.085*hn*Math.min(1,u.aspect)}Pe?.anchor&&(B=Ai(B)*(1-He((oe-.065)/.31)),R=Ai(R)*(1-He((oe-.08)/.41)));let qn=Math.sin(R),Bn=Math.cos(R),Pn=Math.cos(B),rs=Math.sin(B),Vn=new N(0,-.061,.12+.47*Y),ra=ye.head||0,Dh=$e==="knot"||$e==="screws"?0:$e==="staples"?-.68:$e==="japanese"?-.428:-.535;Vn.lerp(new N(-.039-.923*It+.158*ra,-.048*(1-It)+Dh*(It-ra)+1.342*ra,.087),mt),xe||Vn.lerp(new N(-.061,-.048,.087),Ne).multiplyScalar(1-_e),Yt>0&&Vn.lerp(new N(-.992,-.82+1.09*He(Pe.t/7.9),.087),Yt);let Lp=.81+.18*He((Pe?.t||0)/7.9),oa=tt?g.scale:x.scale;fe.value.copy(oa),Vn.multiply(oa),tt&&(Vn.z+=q,Vn.x-=Te.caseExtension*1.15*i.x,$e==="knot"&&(Vn.z+=.041*i.x*(It-ra)));let mc=Xn;if(Math.min(i.x,i.y)<.99){let hn=Rn(2.12,1.08,mt)*i.x,ti=1.46*i.y,mi=0;for(let Ue of[-hn,hn])for(let yn of[-ti,ti])for(let ft of[-.11*i.x,.12*i.x]){let Hn=Math.abs(Ue*Bn+yn*qn),Et=Math.abs((-Ue*qn+yn*Bn)*Pn+rs*ft);mi=Math.max(mi,(qn*Ue-Bn*yn)*rs+Pn*ft+Math.max(Hn/(u.aspect*.89),Et/Math.min(.86,zt))/Math.tan(u.fov*Math.PI/360))}let yr=Math.max(2.55,mi),Pt=He((1-Math.min(i.x,i.y))/.38);mc=Rn(Xn,Rn(yr,Xn*Math.max(.47,i.x),It),Pt)}tt||(Vn.x+=Te.center*i.x*(1-_e)),Vn.z+=(wt.lifted*.72-wt.shift*.39)*(1-_e)*(1-It),mc*=Rn(wt.scale*(tt?1+.7*Te.caseExtension:1),1,It);let To=Rn(Rn(mc,36,_e),Math.max(Lp,.49/u.aspect)*Math.max(.47,i.x),Yt);he&&(he.visible=Ge&&To/j<2.8),u.up.set(-qn*Pn,Bn*Pn,rs),u.position.set(qn*rs*To,-Bn*rs*To,Pn*To).add(Vn),u.lookAt(Vn),u.zoom=j/(1+Te.extension*.52*(1-mt)*(1-_e));let gc=At?a.domElement.width:innerWidth,aa=At?a.domElement.height:innerHeight;if(u.setViewOffset(gc,aa,-$*gc/innerWidth,-X*aa/innerHeight-(ae&&!Ft?18:0),gc,aa),O.rig){let hn=O.rig;u.clearViewOffset(),u.position.fromArray(hn.p),u.up.fromArray(Yp(hn).up),u.lookAt(...hn.t),u.near=.035,u.zoom=Mx(hn,u.fov,u.aspect),_t=hn}else if(u.near=.24,O.measure){let hn=u.position.toArray(),ti=Vn.toArray(),mi=new N(1,0,0).applyQuaternion(u.quaternion),yr=Yp({p:hn,t:ti,r:0}),Pt=Math.atan2(mi.dot(new N(...yr.up)),mi.dot(new N(...yr.right)))*180/Math.PI;_t=Hl({p:hn,t:ti,r:Pt,aspect:u.aspect,f:12*u.zoom/Math.tan(u.fov*Math.PI/360)})}let vr=O.rig?new N(...O.rig.t):Vn;if(O.optics?.lock){let{fx:hn,fy:ti}=O.optics;if(vr=new N((hn/100-.5)*(tt?2:4)*i.x,(.5-ti/100)*2.8*i.y,(tt?.18:.12)*i.x),!tt&&!oe){let mi=m.group.getObjectByName(hn<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:yr,position:Pt}=mi.geometry.attributes,Ue=1/0,yn=0,ft=hn<50?hn/50:hn/50-1,Hn=1-ti/100;for(let Et=0;Et<yr.count;Et++){let gi=(yr.getX(Et)-ft)**2+(yr.getY(Et)-Hn)**2;gi<Ue&&(Ue=gi,yn=Et)}vr.fromBufferAttribute(Pt,yn),mi.localToWorld(vr)}u.clearViewOffset(),u.lookAt(vr)}vr=Yy(u,vr,We,{...O,target:Vn}),ut.copy(vr),u.updateProjectionMatrix(),G.visible=wt.visible&&u.position.z>G.position.z,we.orient(G.visible),O.sampleOnly||c(l,u,vr,O)}};return ke.resize(),ke}function $_(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,m=n.createGain(),x=n.createStereoPanner(),g=n.createBiquadFilter(),p=n.createBufferSource();g.type="bandpass",g.Q.value=o==="seam"?2.9:.82,g.frequency.setValueAtTime(u,d),g.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(f*c,d+_),m.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(g).connect(m).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function RC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,m=n[4*h+2]/255,x=n[4*h+3]/255,g=1-x+x*(.2126*f+.7152*d+.0722*m);t+=g,i+=g*g,s+=x*(Math.max(f,d,m)-Math.min(f,d,m));let p=h%e;p&&Math.abs(g-o[p-1])>.13&&r++,h>=e&&Math.abs(g-o[p])>.13&&r++,o[p]=g}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function J_(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(RC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function IC(n,e=zr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Bh(o,e);a*c>i?r=o-1:s=o}return s}function ip(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var PC=()=>new Promise(n=>setTimeout(n,0));async function K_({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=zr}){let c=nr(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=IC(n,a,u),f=0,d=0,m=performance.now(),x,g=()=>!x&&r();async function p(){performance.now()-m>20&&(m=performance.now(),await PC())}async function _(){for(;g()&&d<c.length;){let y=c[d++],w=new Map;for(let T of y){let S=pa(t,T);w.has(S.ix)||w.set(S.ix,[]),w.get(S.ix).push({...S,p:T})}await Promise.all([...w].map(async([T,S])=>{let A;try{if({canvas:A}=await e.render(T,S[0].pair?h*2:h),!g())return;for(let{p:b,pair:M,right:C}of S)l[b-1]=i(A,M,C,h)}catch(b){x=b}finally{ip(A)}})),g()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!g())return;if(s?.vellum?.length){let y=l.slice();try{for(let w of s.vellum){if(!g())return;let T=await kl(w,h,{split:t,total:n},s,y);try{l[w-1]=yc(y[w-1],T,s)}finally{Object.values(T).forEach(ip)}await p()}}finally{for(let w of s.vellum)l[w-1]!==y[w-1]&&ip(y[w-1])}}return g()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(ip)}}function j_(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var sp=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var Q_=[12,24,25,30,60],a0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function eM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function rp(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function tM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function c0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var nh=n=>["fan","ring","table","archive"].includes(n),fr=n=>!!n&&(nh(n.kind)||ui.includes(n.kind)),LC=n=>["cover","spine","end","back"].includes(n),DC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},$o=(n,e,t)=>n+(e-n)*t;function nM(n,e){let[t,i,s]=DC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=He(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function iM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=tr(n.reverse?1-o:o),c=Mr(n.tracks?.book,a),l=Mr(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,m=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:m,age:a*u}}function UC(n,e,t,i){let{index:s,scene:r,progress:o}=Gh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=iM(r,t[s],o),m=Mr(r.tracks?.light,a,!1)*(1+f*.19),x=Mr(r.tracks?.sound,o,!1),g=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:g,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),w=nM(r,u),T=r.join==="morph"&&fr(p)&&fr(r),S=T?He(c/.67):He(c*d/Math.min(d*.42,1.45)),A=r.still||(g&&(T||r.join==="glide")?iM(g,t[s-1],1):null),b=r.still?r.still.pose:A?nM(g,A.camera):null;if((r.join==="glide"||T)&&b){let se=b;for(let ge of Object.keys(w)){let ne=w[ge]-se[ge];w[ge]=se[ge]+(ge==="yaw"||ge==="tilt"?Ai(ne):ne)*S}}w.zoom*=1+f*.036;let M=r.join==="fade"&&!r.loop&&!r.still?He(o*r.seconds/y):1,C=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?He((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},D=v==="open"?1-He((l-.11)/.78):v==="close"?He((l-.11)/.78):0,z=null,U=n.pages[r.page],V=U.first,te=V,G=null;if(v==="turn"&&n.rows.length>1){let se=p?n.pages[p.page].number>U.number:!1,ge=U.number===1?-1:U.number===n.rows.length?1:se?-1:1;te=n.rows[U.number-1-ge][0];let ne=Math.min(.97,2.4/(r.speed/100)/d);G=He((l-.5)/ne+.5)}if(fr(r)){let se=T?p.kind:v,ge=k=>$o(+(se===k),+(v===k),S),ne=n.pages[T?p.page:r.page].number,he={sequence:n,paired:!0,level:$o(+nh(se),+nh(v),S),glass:0,fan:ge("fan"),ring:ge("ring"),spread:.59,crease:.08,pitch:.23,fanAt:$o(ne,U.number,S),ringAt:$o(ne,U.number,S),marks:new Map,hover:0,selected:V},H=ui.map(k=>$o(+(k===(nh(se)?"archive":se)),+(k===(nh(v)?"archive":v)),S)),F=T?$o(A?.age??0,a*d,He(c/.4)):a*d;z={t:h,age:F,branchTime:r.still?.start??t[s],clock:T?$o(A?.clock??h,h,S):h,expanded:1,weights:H,travel:(T?$o(A?.book??l,l,S):l)*7.8,zoom:w.zoom,panX:0,panY:0,rx:w.tilt,ry:w.yaw,desk:he,pointed:0,page:V,anchor:0}}let de=_x(r.keys,u),we={...r.grade,material:Mr(r.tracks?.stock,a),cover:Mr(r.tracks?.binding,a),environment:Mr(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:m,volume:x,rig:de,pose:w,view:I,phase:a,lensTime:u,clock:h,grade:we,closed:LC(v),binding:v==="open"||v==="close"?{shut:D,seam:0}:null,frame:z,opacity:Math.min(M,C),target:V,source:te,turn:G}}function ih(n,e){let t=Ex(n);return{times:t,duration:t.at(-1),evaluate:i=>UC(e,n,t,i)}}var sh=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function NC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=sh(t+f/48e3,n.duration,s),{scene:m,index:x,progress:g}=Gh(e.scenes,n.times,d),p=Mr(m.tracks.sound,g,!1),_=m.kind==="turn",v=fr(m);for(let y=f;y<Math.min(o,f+240);y++){let w=sh(t+y/48e3,n.duration,s),T=w-n.times[x]-(_?.5*m.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let A=u/2147483648-1;h+=.44*(A-h);let b=S*((A-h)*(_?.16:.07)+(m.kind==="close"?.12*Math.sin(T*410):0)),M=c?Math.floor(w*i.sampleRate)%i.length:0;for(let C=0;C<2;C++)l[C][y]=Math.min(1,Math.max(-1,p*(b+(c?c[C][M]*e.volume/100:0))))}}return a}async function sM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:m,BufferTarget:x,CanvasSource:g,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!sp.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,w]=e.split("x").map(Number),T=24,S=y*w>3e6?3e7:85e5,A=i==="webm",b=o.duration*(s?2:1),M=A?"vp9":"avc",C=A?"opus":"aac";if(!window.VideoEncoder||!await _(M,{width:y,height:w,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(A?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*b*(A?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(C,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+C.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let D;if(I&&a.media.music){let de=await fetch(c(a.media.music));if(!de.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");D=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await de.arrayBuffer())}h();let z=document.createElement("canvas");z.width=y,z.height=w;let U=z.getContext("2d",{alpha:A}),V=new f({format:A?new m:new d,target:new x}),te=new g(z,{codec:M,bitrate:S,alpha:A?"keep":"discard",keyFrameInterval:2}),G=I?new p({codec:C,bitrate:128e3}):null;V.addVideoTrack(te,{frameRate:T}),G&&V.addAudioTrack(G),await V.start();try{let de=rp(b,T);for(let we=0;we<de;we++)h(),G&&we%T===0&&await G.add(NC(o,a,we/T,D,s)),await l(sh(we/T,o.duration,s),y,w,se=>{U.globalAlpha=1,A?U.clearRect(0,0,y,w):(U.fillStyle="#000",U.fillRect(0,0,y,w)),U.globalAlpha=se,U.drawImage(r,0,0,y,w)}),await te.add(we/T,1/T),we%4===0&&(u({progress:Math.floor(we*100/de)}),await new Promise(se=>setTimeout(se,0)));return h(),await V.finalize(),new Blob([V.target.buffer],{type:A?"video/webm":"video/mp4"})}catch(de){try{await V.cancel()}catch{}throw de}finally{z.width=z.height=1}}var FC=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],rM=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],op=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function oM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!FC.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),op(i.canvas);let h={};for(let[f,[d,m,x,g,p,_=0,v=0,y=0]]of rM.entries()){a(),i.render({open:s,spine:m,yaw:x,tilt:g,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let w=await op(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await w.arrayBuffer()),o({progress:Math.round((f+1)*99/rM.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function zC(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((m,x)=>{if(m){o=m;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(tM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function aM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!Q_.includes(a)||!sp.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),m=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-m,g=rp(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=zC(o);try{for(let y=0;y<g;y++){r();let w=Math.min(x-1e-6,sh(y/a,x,l));await i(m+w,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await op(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/g),step:"PNG \xB7 "+(y+1)+" / "+g})}return r(),v.finish()}finally{p.width=p.height=1}}var cp=5,d0=2,ap=cp+1,f0=new Mn(2,pn,cp,d0),hM=f0.attributes.position,rh=new Xt(new Float64Array(hM.array.length),3),fM=[],p0=[];for(let n=0;n<f0.index.count;n+=3)fM.push(Array.from(f0.index.array.subarray(n,n+3)));for(let n=0;n<cp;n++)for(let e of[0,d0*ap])p0.push([e+n,e+n+1]);for(let n=0;n<d0*ap;n+=ap)for(let e of[0,cp])p0.push([e+n,e+n+ap]);function kC(n,e){let t=n.material.uniforms;Ya(hM,rh,null,t),rh.applyMatrix4(n.matrixWorld),Za(rh,t.cloth.value);let i=Array.from({length:rh.count},(u,h)=>new N().fromBufferAttribute(rh,h)),s=new _s().setFromPoints(i),r=new N(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var l0=new Vo,OC=new N,u0=new ji;function cM(n,e){for(let[t,i]of p0){let s=n.points[t],r=n.points[i];l0.origin.copy(s),l0.direction.subVectors(r,s).normalize();for(let[o,a,c]of fM){let l=e.points[o],u=e.points[a],h=e.points[c];u0.setFromCoplanarPoints(l,u,h);let f=u0.distanceToPoint(s),d=u0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&l0.intersectTriangle(l,u,h,!1,OC))return!0}}return!1}function BC(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>kC(i,t)))}function VC(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(cM(s,o)||cM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function lM(n,e){let t=63,i=0;for(let s of n){let r=HC.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var HC=new qt,oh=new N,h0=new Ct,uM=new Ct;function*GC(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield oh.fromBufferAttribute(e,s),yield oh.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield oh.fromBufferAttribute(e,s*(t+1)),yield oh.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield oh.fromBufferAttribute(e,i)}}function dM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),h0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=BC(e);for(let l of c)o(lM(l.points,h0),l.page);a=VC(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===hi||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(uM.multiplyMatrices(h0,l.matrixWorld),o(lM(GC(l),uM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function WC(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function m0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,m=f?a0:a0.filter(T=>T.ratio===eM(l));if(!m.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,g=h<0?0:h,p=t?c0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=g;T<(h<0?d:h+1);T++)for(let S of c0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],w=0;for(let{index:T,t:S,preview:A}of _){r();for(let{ratio:b,width:M,height:C}of m){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:b};await i(S,M,C,D=>{A&&y.push({...I,url:WC(e.canvas,D)});let z=dM(e.capture());(z.crop.length||z.out.length||z.collisions.length)&&v.push({...I,...z})},!A)}w++,s({progress:Math.floor(w*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+w+" / "+_.length}),w%2===0&&await new Promise(b=>setTimeout(b,0))}return{frames:y,issues:v,samples:w*m.length}}var tc=new N,po=new Nn,g0=new N,XC=new Ct,pM=()=>new Promise(n=>setTimeout(n,0)),qC=new N(1,1,1);function mM(n){let e=[],t=[],i=[],s=[],r=new Nn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,g)=>Math.abs(x-h[g%f])>1e-6)&&!(l&&u==="position"))continue;let m=f===4?eo:no;c.push(new m(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function YC(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(m){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let g=s.clone();if(l){let v=e.material.uniforms;Ya(t.attributes.position,g,null,v),v.cloth.value.x>.001&&(g.applyMatrix4(e.matrixWorld),Za(g,v.cloth.value),g.applyMatrix4(XC.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>g.copyAt(y,x,v));else if(x.count===g.count)g.copyArray(x.array);else return;let p=(v,y)=>v.array.some((w,T)=>Math.abs(w-y.array[T])>1e-5);if(r.push(m),!p(g,s)){o.push(-1);return}if(c.length&&!p(g,c.at(-1))){o.push(c.length-1);return}let _=new Sn;_.setIndex(i.index),_.setAttribute("position",g),_.computeVertexNormals(),o.push(c.length),c.push(g),a.push(_.attributes.normal),_.dispose()}function d(m){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(g=>c.map((p,_)=>+(_===g)));m.push(new Qr(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function ZC(n,e,t){let i=n.material.uniforms?.ink,s=new xn;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=mM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=Xd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(YC(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function $C(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(tc,po,g0),po.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,tc,po,x0),o.sample(c,tc,po,x0)),o.sample(e,tc,po,g0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,tc,po,g0),o.sample(e,tc,po,x0));n.active=t}var x0=new N;function JC(n,e,t,i,s,r){let o=tc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new N(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),po.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,po,qC)}async function gM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new ls,m=new xn,x=new ni(25,c/l,.001,100);m.name=f,m.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(m,x);let g=mM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ci(2,pn,qo,12,8,1),w=new Map,T=1536;try{for(let b=0;b<=v;b++){o();let M=h*b/v;await s(u+Math.min(M,h-1e-5),c,l,()=>{let{roots:C,mmPerUnit:I,camera:D,focusPoint:z,settings:U,prints:V}=t.capture(a);V&&(T=768);let te=I*.001;m.scale.setScalar(te),JC(g,D,z,te,m.quaternion,M);let G=new Set,de=V?8:16,we=b===0||Math.floor(b*de/v)!==Math.floor((b-1)*de/v);for(let se of C)se.traverseVisible(ge=>{if(!ge.isMesh||ge.isInstancedMesh||!ge.geometry||!ge.material.visible||ge.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let ne=ge.material.uniforms?.ink;if(ge.material.isShaderMaterial&&!ne&&ge.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let he=ge.uuid+"-"+(ge.material.map?.uuid||""),H=_.get(he);if(!H){let F;if(ne){let k=ge.material.uniforms.joinSide.value||1,Z=U.design.build.corner*.0032;w.has(k)||w.set(k,Z?Yd(y,k,Z,pn):y),F=w.get(k)}if(H=ZC(ge,U,F),!H)return;_.set(he,H),m.add(H.node)}G.add(H)});for(let se of _.values())$C(se,M,G.has(se),we,h/v)},!0),b%3===0&&(r({progress:Math.floor(78*b/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(b+1)+" / "+(v+1)}),await pM())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");g.addTracks(p,!0);for(let{keys:b,bends:M}of _.values()){b.addTracks(p);for(let C of M)C.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await pM(),o();let S=new Pu(f,h,p),A=await new oo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!A.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([A],{type:"model/gltf-binary"})}finally{m.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...w.values()]))S.dispose();d.clear()}}var ah=(...n)=>Uint8Array.of(...n),v0=n=>[n&255,n>>>8&255],xM=n=>new TextEncoder().encode(n);function KC(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let m=0;m<3;m++)s[m][d]+=n[f+m];r[h]=d}let a=h=>{let f=0,d=[31,31,31],m=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>m[_]&&(m[_]=v)}}let x=m.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),g=Math.max(...x);return{values:h,count:f,shift:x.indexOf(g)*5,score:g*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:m,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>m&31)-(v>>m&31));let g=0,p=0;for(;p<f.length-1&&g<d*.5;)g+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let m of f)i[m]=h;for(let m=0;m<3;m++)l[h*3+m]=Math.round(f.reduce((x,g)=>x+s[m][g],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function jC(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,m=a.get(d);if(m!==void 0){c=m;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function QC(n,e){let t=[...v0(n),...v0(e)],i=[xM("GIF89a"),ah(...t,112,0,0,33,255,11),xM("NETSCAPE2.0"),ah(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=KC(r),l=jC(c);if(i.push(ah(33,249,4,4,...v0(o),0,0,44,0,0,0,0,...t,135),a,ah(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,ah(59)],{type:"image/gif"})}}}async function vM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let m=QC(a,c);try{for(let x=0;x<d;x++){o();let g=x/l;await s(g>i.duration?f-g:g,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),m.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),m.finish()}finally{u.width=u.height=1}}var yl=zr,Ui=new Map,Vs=0,ee=n=>document.getElementById(n),Ti=n=>Array.from(document.querySelectorAll(n)),Ut=(n,e)=>ee(n).onclick=e,eR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Sh(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+eR[n]+'"/></svg>'}Ti("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Sh(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var up=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function tR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await up("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var Ze,_p=()=>{},ri=(n,e,t)=>Math.min(t,Math.max(e,n)),ph=(n,e,t)=>n+(e-n)*t,nR=()=>innerWidth<680&&innerHeight>innerWidth,Ye=null,bt="studio",Gt=1,gh=null,Tn=!1,Wt=1,ot=1,_o=nR(),Vt=1,oi=0,ai=0,si=.31,ci=.54,St=!0,ms=!1,xh=!1,hp=0,Nt=null,ea="RB",go=!0,Hs=0,cn=!1,yM,_M,vh=new Map,zn=new Map,ml=n=>vh.get(n)||{amount:0,upper:!1},vn=()=>bt==="studio"||bt==="orbit"||bt==="spine",fp=()=>bt==="read"&&_o,an=n=>Io(Tn,n),mn=n=>wr(Tn,n),Wn=n=>n>=1&&n<=Wt,Cs=n=>Wn(n)?fp()?[n]:[mn(an(n)),mn(an(n)+1)]:[],b0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},Ks=!1,Gs=!1,ta="spread",hh=null,Yi=()=>bt==="orbit"&&(ta==="case"||ta==="seam");function lc(n){go=!!n,hh=n?{yaw:si,tilt:ci,ms:0}:null,ee("circle").classList.toggle("on",go),ee("circle").setAttribute("aria-pressed",String(go)),ee("circle").title=go?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function sa(n,e=!1){let t=Yi(),i=Zn?.binding||{shut:+t,seam:t?pr.seam:0,panX:oi,panY:ai,yaw:si,tilt:ci,zoom:Vt};ta=n,lc(!1),Zn=null,Gs=!1,Rl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...b0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(pc("[data-flight]","flight",n),e&&!mr&&i.shut!==+Yi()){let o={...r,shut:+Yi(),seam:s.seam||0};Zn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!mr?Zn={ms:0,duration:660,from:{...pr,panX:oi,panY:ai,yaw:r.yaw-Ai(r.yaw-si),tilt:r.tilt-Ai(r.tilt-ci),zoom:Vt},to:r}:(Yi()&&(pr={...s}),{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Vt}=r,ee("zoom").textContent=Math.round(100*Vt)+"%");St=!0}var mr=matchMedia("(prefers-reduced-motion: reduce)").matches,xt=Ux(mr),K=Bx(mr),$n=$_(),re=null,Os=null,Jo=null,fl=0,na=null,Es=[0,0,0],uc={rx:0,ry:0,panX:0,panY:0,zoom:1},gn={...uc},Ko=null,Ws=null,nc=0;function Th(n){Ws={from:{...gn},to:n,ms:0},EM(mr?380:0)}function EM(n){if(!Ws)return;let{from:e,to:t}=Ws,i=He((Ws.ms+=n)/380);for(let s in gn)gn[s]=ph(e[s],t[s],i);i===1&&(Ws=null),ee("zoom").textContent=Math.round(100*gn.zoom)+"%",St=!0}var En=xt.tick(0),ss=null,Zi=null,_l=null,yh=0,mo=null;function Sl(){yh&&(St=!0),mo=null,yh=0}var Rs=()=>!!Zi||xt.active,Dr=()=>Rs()||xt.finale;function Mp(){Ws=null,Object.assign(gn,uc),ee("zoom").textContent="100%",St=!0}function iR(){if(!K.active||!K.close||Ws)return;let n=K.sequence.pages[K.close].side;W_(gn,innerWidth,innerHeight,n,n?K.crease:0,K.browsing,document.body.classList.contains("clean"))}function CM(n,e=innerWidth/2,t=innerHeight/2){Ws=null;let i=ri(n,.42,7),s=i/gn.zoom;gn.panX=gn.panX*s+(e-innerWidth/2)*(1-s),gn.panY=gn.panY*s+(t-innerHeight/2)*(1-s),gn.zoom=i,ee("zoom").textContent=Math.round(100*i)+"%",St=!0}function Ir(){let n=Rs(),e=xt.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),ee("formations").hidden=!n,ee("showplay").hidden=!n||K.active||!!na,Tl(),ee("motion").disabled=!!Zi||xt.goal!=="out",Zi?ee("motion").textContent=(ss?.count||0)+" / "+(ss?.length||nr(Wt,!1,Tn).length):ee("motion").innerHTML=Sh(xt.moving?"pause":"play")+(xt.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Zi||(K.active?K.layout:xt.target),i=t==="glass"?"table":t;ee("spatial").value=dp.matches||Object.hasOwn(Qs,i)?i:"",pc("[data-form]","form",i),n||(ee("zoom").textContent=Math.round(100*Vt)+"%"),ee("stage").style.opacity=En.dark?String(1-En.dark):"",St=!0}function S0(n=!1){_l=null,Sl(),re&&fc(),Ko=Ws=null,hc(),K.reset(),Os=null,fl=0,Jo=null,na=null,El(!1),Zi=null,xt.reset(),En=xt.tick(0),n&&(ss=null,Ye?.unmount()),Ir()}function Ah(){if(ss)return ss.ready;let n=ss={count:0,length:nr(Wt,!1,Tn).length};return n.ready=K_({total:Wt,source:gh,split:Tn,fit:mp,ratio:yl,settings:Ze.settings,current:()=>ss===n,progress:(e,t)=>{n.count=e,Zi&&(ee("motion").textContent=e+" / "+t),re?.loading&&(ee("time40").textContent=e+" / "+t)}}).then(e=>!e||ss!==n?!1:(n.sequence=Mc(e.rows),Ze.preview&&(n.proofs=e.images),Ye.mount(e.rows,e.images,Array.from({length:Wt+1},(t,i)=>Ox(i,Wt,Tn)),t=>Ui.get(t)),!0)).catch(e=>(ss===n&&(ss=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function T0(n=!1){return!Ye||!vn()||cn||Nt||Ni.active()?!1:(ms&&yo.resume(),gr(!1),k0(),xr("tweak"),xr("help"),bt!=="orbit"&&Ph("orbit"),Rp(),lc(!1),Yi()&&sa("spread",n),xo(""),Gs=!1,Rl(),!0)}async function Ur(n=xt.target,e=null){if(re||K.active&&n===K.layout||!K.active&&!Zi&&xt.goal==="out"&&n===xt.target||(hc(),!T0(!0)))return;_l=null,Sl();let t=rc();K.leave(),Os=null,na=Ko=null,Zi=n,xt.active?Th(e?.view||uc):Mp(),Ir();let i=await Ah();Zi!==n||bt!=="orbit"||(Zi=null,i?(K.sequence=ss.sequence,Xl(n)?(K.enter(n,t,Wt),Al(K.selected),xo(qh(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),xt.show("archive")):(xt.show(n,e),xo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Zn?.binding?Zn.release=!0:$n.play("sweep",-.18)):$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),En=xt.tick(0),Ir(),kn(!0))}function Mo(n=!1){re||!Dr()&&!n||(hc(),T0()&&(Sl(),_l=null,K.active&&(K.selected===So(ot)&&(na={...K,marks:new Map([...K.marks].map(([e,t])=>[e,{...t}]))}),K.leave(),Os=null,Ko=null),(gn.zoom!==1||gn.panX||gn.panY||Ws)&&Th({...uc,rx:gn.rx,ry:gn.ry}),Zi=null,xt.gather(n),xt.active||(na=null,K.reset()),$n.play(xt.active?"sweep":"seam",.24),En=xt.tick(0),Ir(),kn(!0)))}function wp(n=!1){K.active||K.selected&&xt.goal==="out"&&!Zi?Sp(n):Mo(n)}function A0(){wp(xt.goal!=="closed")}function sR(){Zi||xt.goal==="out"?wp():Ur()}function E0(n){let e=ui.indexOf(Zi||xt.target);Ur(ui[(e+n+ui.length)%ui.length])}function rR(n){if(EM(n),iR(),Zn?.binding)return;if(mo&&xt.goal==="out"&&!K.active&&!qi&&En.expanded===1&&(mo.ms+=n,mo.ms>=42)){mo.ms=0;let s=So(Ye.leafAt(mo.x,mo.y)?.page||0);yh!==s&&(yh=s,St=!0),Si.style.cursor=s?"pointer":"grab"}if(K.step(n)&&(St=!0),qi?.seeking||K.active&&En.expanded===1&&En.weights[0]===1||!xt.running)return;let e=xt.active,t=xt.finale,i=En.shut;En=xt.tick(n),!xt.active&&e&&(na=null,K.reset()),i<.96&&En.shut>=.96&&$n.play("shut"),ee("stage").style.opacity=En.dark?String(1-En.dark):"",(e!==xt.active||t!==xt.finale)&&Ir(),St=!0}function MM(n){if(fh()){if(xt.goal==="closed"){Mo();return}dr(n)}}function fh(){return!re&&!Oi&&ee("thumbs").hidden&&!ee("linkSheet").open&&!document.hidden}Ut("scatter",()=>Ur());Ut("gather",()=>wp());Ut("backForm",()=>E0(-1));Ut("nextForm",()=>E0(1));Ut("curtain",A0);Ut("motion",()=>{ms&&yo.resume(),xt.pause(),Ir()});var C0;addEventListener("pointermove",n=>{C0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>C0=null);var dp=matchMedia("(max-width: 620px)");function RM(){let n=ee("spatial");if(n.length=1,ee("formations").classList.toggle("compact",dp.matches),dp.matches)for(let e of Ti("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(Qs))n.add(new Option(t,e))}RM();dp.addEventListener("change",()=>{RM(),Ir()});ee("spatial").onchange=n=>Ur(n.target.value);Ti("[data-form]").forEach(n=>n.onclick=()=>Ur(n.dataset.form));var So=n=>K.sequence?.pages[n]?.first??n,rc=()=>K.selected&&(K.active||xt.goal==="out"&&!re)?K.selected:ot,bp=()=>K.active&&En.expanded===1&&En.weights[0]===1&&K.level>.96;function hc(){nc&&nc===Hs&&(Hs++,cn=!1),nc=0}function Tl(){let n=K.active,e=K.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",K.browsing),document.body.classList.toggle("glassDesk",n&&K.lit),ee("shapeTune").hidden=ee("browseScrub").hidden=!K.browsing,ee("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=K.sequence.pages[e];if(K.browsing){let a=K.layout==="ring";ee("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",js("shapeAmount",Math.round((a?K.incline:K.aperture)*100)),ee("browseScrub").max=K.count,js("browseScrub",t),ee("browseScrub").disabled=K.count===1,ee("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+K.count)}ee("tidy").title=K.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",ee("lightBox").classList.toggle("on",K.lit),ee("lightBox").setAttribute("aria-pressed",String(K.lit)),ee("examine").textContent=(K.close?"\u2212 ":"+ ")+i,ee("examine").title=(K.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,ee("leafPrev").disabled=K.count<2||t<=1&&K.layout!=="ring",ee("leafNext").disabled=K.count<2||t>=K.count&&K.layout!=="ring";let r=ee("turnLeaf"),o=!!s&&K.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),ee("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])ee(a).setAttribute("aria-label",ee(a).title);St=!0}var wM;function Al(n){!Wn(n)||!K.active||(n=So(n),n!==K.selected&&hc(),K.select(n),Tl(),kn(!0),clearTimeout(wM),K.browsing?wM=setTimeout(()=>{K.active&&K.selected===n&&!cn&&bM(n)},85):bM(n))}function bM(n){let e=i=>K.sequence.rows[K.sequence.pages[i].number-1],t=new Set([1,...e(n),...Cs(ot),...Cs(Lr(1)),...Cs(Lr(-1))]);for(let[i,s]of K.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of zn.keys())t.has(i)||cc(i);Promise.all(e(n).map(i=>Is(i))).then(()=>{St=!0}).catch(()=>{K.active&&K.selected===n&&$i("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Rr(n=K.selected){if(!K.active)return;xo(""),n=So(n),hc();let e=K.close===n;if(e&&_l){let t=_l;Ur(t.key,t);return}!e&&n!==K.selected&&Al(n),K.close||(Ko={...gn}),K.close=e?0:n,K.held=K.hover=0,Th(e&&Ko?Ko:uc),e&&(Ko=null),Tl(),$n.play(e?"land":"lift")}function IM(){!K.active||!K.sequence.pages[K.selected].side||(hc(),K.flip(),Tl(),kn(!0),$n.play("fold",.22))}async function Sp(n=!1){if(!K.selected||cn||xt.goal!=="out")return;let e=rc(),t=nc=++Hs;cn=!0,Qo++;try{let i=new Set(Cs(e).filter(Wn)),s=an(e);for(let r of[s,s+1])if(ml(mn(r)).amount)for(let o of[1,2])i.add(mn(r+(r===s?-o:o)));if(await Promise.all([...i].map(Is)),t!==Hs||rc()!==e||xt.goal!=="out")return;(e!==ot||Math.cos(ci)<0)&&sa("spread"),ot=e,nc=0,cn=!1,Rh(),Mo(n)}catch{t===Hs&&$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{nc===t&&(nc=0),t===Hs&&(cn=!1)}}function PM(n,e){if(!bp()||K.close||cn||Ws)return null;let t=Ye.leafAt(n,e);if(!t)return null;if(K.browsing)return DM(n,e,t.page);Al(t.page);let i=So(t.page),s=K.leaf(i);return K.held=i,$n.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*gn.zoom/15.96,cx:t.x,cy:t.y}}function LM(n,e,t){if(n.browse){oR(n,e,t);return}let i=K.leaf(n.p),s=ri(e-n.x,12-n.cx,innerWidth-12-n.cx),r=ri(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,St=!0}function _h(){K.held&&$n.play("land",0,.52),Os=null,K.preview=null,K.held=K.scrubbing=0,St=!0}function DM(n,e,t=0){return K.hover=0,t=So(t),{browse:!0,x:n,y:e,p:t||K.selected,hit:t,origin:K.index,pitch:ri(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function oR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=K.count;K.scrubbing=K.layout==="ring"?((r-1)%o+o)%o+1:ri(r,1,o),Pr(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,Si.style.cursor="grabbing",St=!0}else if(n.axis==="y"){!K.close&&n.hit&&K.selected!==n.hit&&Al(n.hit);let r=ri(innerHeight*.155,72,148);K.preview=ri((K.close?1:0)-s/r,0,1),K.held=s<-8&&!K.close?K.selected:0,St=!0}}function aR(n,e,t){let i=n.leaf;if(K.preview=null,K.scrubbing=K.hover=K.held=0,t){Pr(i.origin);return}if(!n.moved)K.close||i.hit===K.selected?Rr():i.hit&&Al(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?ri(s*76/i.pitch,-3,3):0;Pr(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(K.close?s>32:s<-32)&&Rr()}St=!0}async function cR(n){if(!Wn(n)||K.active||xt.goal!=="out"||re)return;let e={key:xt.target,clock:En.clock,age:En.age,travel:En.travel,moving:xt.moving,view:{...gn}};K.select(n),await Ur("fan"),K.active&&K.layout==="fan"&&K.selected===So(n)&&!K.close&&(_l=e,Rr(n))}function Pr(n){if(!K.active)return;let e=Fx(n,K.count,K.layout==="ring");e!==K.index&&Al(K.sequence.rows[e-1][0])}Ut("leafNext",()=>Pr(K.index+1));Ut("leafPrev",()=>Pr(K.index-1));ee("browseScrub").oninput=()=>Pr(dc("browseScrub"));ee("shapeAmount").oninput=()=>{let n=di("shapeAmount");K.layout==="ring"?K.incline=n:K.aperture=n,js("shapeAmount"),St=!0};Ut("lightBox",()=>{K.lit=!K.lit,Tl(),kn(!0)});Ut("examine",()=>Rr());Ut("turnLeaf",IM);Ut("toSpread",()=>Sp());Ut("tidy",()=>{hc(),Ko=null,Th(uc),K.browsing?(K.close=K.hover=K.held=0,K.folded=!1,K.layout==="ring"?K.incline=.6:K.aperture=.68):K.clear(),Tl(),kn(!0)});Ut("fpTable",()=>ei({mode:"orbit",page:Ni.page,angle:"table",look:Gt}));function El(n){ee("lightMenu").hidden=!n,ee("rigs").setAttribute("aria-expanded",String(n))}Ut("rigs",()=>El(ee("lightMenu").hidden));Ti("[data-set]").forEach(n=>n.onclick=()=>{ia(+n.dataset.set,!1),El(!1),kn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||El(!1)});function UM(){for(let n of Ti(".sound"))n.innerHTML=Sh($n.active?"sound":"mute"),n.setAttribute("aria-pressed",String($n.active)),n.title=($n.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await $n.toggle(),UM(),oc(!0)}catch{$i("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}UM();var ps;async function lR(n={}){if(!Ze.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ps){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}Jg();let t=ps={cancel:!1},i=Ze.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Vs,d=ot,m=new Set(zn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function g(){if(t.cancel||c&&re!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!Ye)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;Oi||cn||c?.loading||Zi;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!vn()||!Ye||Ni.active()||Nt)&&await ei({mode:"studio",page:ot,look:Gt},!0),await Pp(),g(),c=re,c&&(h=!c.paused,c.paused=!0,oc(!1)),await p(),g(),d=ot,f=Vs,!a){if(await Ye.ready(c?.shot?.s.light??Gt),g(),["glb","usdz","ar"].includes(s)){ic();let I=Ye.model(Ze.trim?.h||297);if(s==="ar"){Hy(I,$i),e({done:!0});return}let D=await Vy(I,s);g(),e({blob:D,format:s});return}if(r){let D=await m0(n,Ye,null,async(z,U,V,te)=>{g(),l=!0,Ye.output(U,V),ic(),te(c?.shot?.opacity??1)},e,g);g(),e({report:D,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await up("viewer/zip.js");let I=ot===1&&Wt>1?2:ot;await Promise.all(jo({source:I,target:I}).map(Is)),g(),u=ot,ot=I,Cn(null)}l=!0;let C=await oM(n,Ye,di("open"),ic,e,g,window.fflate?.zipSync);g(),e({blob:C,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await up("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await up("viewer/zip.js"),i.scenes.some(fr)&&!await Ah())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");g(),++Qo;let _=ih(i.scenes,Mc(nr(Wt,!1,Tn))),v=-1,y=0,w=0,T=0,S=C=>e({...C,progress:T+Math.floor(C.progress*(100-T)/100)}),A=s==="webm"||s==="sequence"&&n.alpha;async function b(C,I,D,z,U=!1){g();let V=_.evaluate(C);if(v!==V.index){let te=jo(V);for(let G of zn.keys())!m.has(G)&&!te.includes(G)&&cc(G);Ye.light(V.s.light,1.05),await Promise.all([Ye.ready(V.s.light),...te.map(Is)]),g(),v=V.index}(y!==I||w!==D)&&(Ye.output(I,D,A),l=!0,y=I,w=D);try{U||Ye.step(1e3/(s==="gif"?12:n.fps||24)),Mh(V),R0(V,C,null,U),z(V.opacity,V)}finally{ot=d,Vs=f}}if(r||o&&n.check){let C=await m0(n,Ye,_,b,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),g);if(g(),r){e({report:C,done:!0});return}T=10,e({report:C,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let C=await aM(n,Ye.canvas,_,b,S,g,window.fflate);g(),e({parts:C,format:s});return}let M=s==="animated"?await gM(n,Ye,_,b,S,g,Ze.trim?.h||297):s==="gif"?await vM(n,Ye.canvas,_,b,S,g):await sM(window.SdvigCodec,n,Ye.canvas,_,i,Ze.artwork,b,S,g);g(),e({blob:M,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&Ye?.output(),ps=null,Ye){if((u||a)&&(!t.cancel||t.userCancel)){ot=u||d,Vs=f,Ye.light(re?.shot?.s.light??Gt,re?.shot?1.05:di("exposure")),re?.shot?Mh(re.shot):Cn();for(let _ of zn.keys())!m.has(_)&&!Cs(ot).includes(_)&&_!==1&&cc(_)}h&&re===c&&(c.paused=!1,oc(!0))}St=!0}}function NM(){if(ps||!Ze?.preview)return;let n=re?.shot?.index||0,e=re?.shot&&re.paused&&!re.loading&&!re.editing?ri((re.t-re.custom.times[n])/re.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!re,paused:!!re?.paused,ended:!!re&&re.t>=re.duration,index:n,at:e}},location.origin)}function oc(n=!1){let e=re;if(!e?.custom)return;let t=Ze.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!$n.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{re===e&&$n.active&&!e.paused&&$i("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>oc(!0));async function SM(n,e=0){if(n==="stop"){re&&Ml();return}if(n==="pause"){re&&ee("pause40").click();return}re&&fc(),(bt!=="orbit"||!Ye||Ni.active())&&await ei({mode:"orbit",page:ot,look:Gt,angle:"spread"},!0),Ye&&await Tp(e,n==="cue")}function jo(n){let e=new Set([1,...Vr(n.source,Wt,Tn),...Vr(n.target,Wt,Tn)]);for(let t of[...e]){if(!Ui.get(t))continue;let s=an(t),r=mn(s)===t,o=mn(s+(r?-2:3));Wn(o)&&e.add(o)}return[...e]}function Mh({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(an(n),an(e)),s=Math.max(an(n),an(e)),r=e>n?1:-1;t<=0?(ot=n,Cn()):t>=1?(ot=e,Cn()):(ot=n,Cn({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else ot=e,Cn(null)}function wh(n,e=!1){let t=re;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?jo(i):[];if(s&&o.some(u=>!zn.get(u)?.map)){let u=++t.request;t.loading=!0,vo(),Promise.all(o.map(Is)).then(()=>{re!==t||u!==t.request||(t.loading=!1,wh(n,!1),vo())}).catch(()=>{re===t&&(Ml(),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*Ze.settings.design.volume/100)),s){Ye.light(a.light,1.05),ot=c;let u=t.custom.times[i.index+1],h=new Set([...o,...jo({source:t.before.page,target:t.before.page})]),f=u<t.duration?jo(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of zn.keys())h.has(d)||cc(d);for(let d of f)Is(d).catch(()=>{});e&&Ze.settings.design.fx&&$n.play(fr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),Cn(),_p(c)}l!=null&&(Mh(i),e&&Ze.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&$n.play("lift",Math.sign(c-i.source)*.48,i.volume)),ee("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?vo():js("clock40",n),(!e||s)&&oc(!0),t.music&&Ze.preview&&!ps&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),St=!0}function R0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;Ye.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:di("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:xl,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:di("flexLeaf")}:null})}function FM(){let n=re.editing,{index:e,s:t}=re.shot;if(R0(re.shot,re.t,n),n&&(!n.reply||!re.paused||n.report)){let i=(re.t-re.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:Ye.eye(),paused:re.paused},location.origin),n.reply=!0,n.report=!1}}async function zM(n){if(!Ze.preview||!Number.isInteger(n?.index)||!Ze.settings.design.scenes[n.index])return;if(n.action==="start"){re&&fc(),(bt!=="orbit"||!Ye||Ni.active())&&await ei({mode:"orbit",page:ot,look:Gt,angle:"spread"},!0),Ye&&await Tp(n.index,!0,{index:n.index,at:n.at||0});return}let e=re?.editing;if(!e||e.index!==n.index||re.loading)return;if(n.action==="hand"){re.paused||(re.paused=!0,vo()),e.manual=Hl(n.pose),St=!0;return}e.manual=null,e.report=!0;let{times:t}=re.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(re.t>=s-1e-4&&wh(i),re.paused=!re.paused,vo(),St=!0):(re.paused=!0,wh(i+ri(n.at,0,1)*(s-i)))}function vo(){ee("clock40").max=re.duration,re.editing&&(re.editing.report=!0,ee("direct").hidden=!0),NM(),oc(),ee("pause40").innerHTML=Sh(re.paused?"play":"pause"),ee("pause40").title=re.t===re.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":re.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",ee("pause40").setAttribute("aria-label",ee("pause40").title),ee("direct").classList.toggle("retain",re.paused||re.loading);let n=e=>re.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");ee("time40").textContent=(re.loading?"\u2026":n(re.t))+" / "+n(re.duration),js("clock40",re.t)}var M0;function kM(){re&&(ee("direct").classList.add("awake"),clearTimeout(M0),M0=setTimeout(()=>ee("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",kM);window.addEventListener("pointerdown",kM);function fc(){clearTimeout(M0),ee("direct").classList.remove("awake");let n=re.before;re.music&&(re.music.pause(),re.music.removeAttribute("src"),re.music.load()),re.custom&&(ot=n.page,Cn(),Ap()),re=null,Ep(),NM(),ee("direct").hidden=!0,document.body.classList.remove("screening"),n&&bt==="orbit"&&(sa(n.angleKey),{yaw:si,tilt:ci,zoom:Vt,panX:oi,panY:ai,view:pr,rotateMode:Gs}=n,lc(n.flight),Rl(),ee("zoom").textContent=Math.round(100*Vt)+"%"),ee("stage").style.opacity="",Ye?.light(Gt,di("exposure")),St=!0}async function Tp(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:ot,angleKey:ta,yaw:si,tilt:ci,zoom:Vt,panX:oi,panY:ai,view:{...pr},flight:go,rotateMode:Gs};if(re||!T0())return;document.body.classList.contains("clean")&&bo(),S0(),sa("spread"),Mp();let s=Ze.settings.design,r=s.scenes.length?ih(s.scenes,Mc(nr(Wt,!1,Tn))):null;++Qo;let o=re={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(Ze.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{re===o&&oc(!0)}}document.body.classList.add("screening"),ee("direct").hidden=!1,vo(),ee("stage").style.opacity="0",kn(!0);let a=r&&!(t?fr(s.scenes[n]):s.scenes.some(fr))||await Ah();if(re===o){if(!a){fc(),kn(!0),$i("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;ac(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}Ye.light(5,1.08),ac(0),$n.play("seam",-.5)}}function ac(n,e=!1){if(!re)return;if(re.custom)return wh(ri(n,0,re.duration),e);let t=re.t,i=re.t=ri(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&$n.play(r,o);re.frame=Hx(i,ot,ss.sequence),ee("stage").style.opacity=String(1-re.frame.dark),i===40&&(re.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?vo():js("clock40",i),St=!0}function pp(n){if(!re||re.loading)return;let e=re.custom?.times||Vx;ac(n<0?e.filter(t=>t<re.t-.2).at(-1)||0:e.find(t=>t>re.t+.01)??re.duration)}function Ml(){re&&(fc(),Ir(),kn(!0),ee("play40").focus())}Ut("play40",Tp);Ut("exit40",Ml);Ut("pause40",()=>{!re||re.loading||(re.t>=re.duration&&ac(0),re.paused=!re.paused,vo())});Ut("prevCue",()=>pp(-1));Ut("nextCue",()=>pp(1));ee("clock40").oninput=()=>{re&&!re.loading&&ac(dc("clock40"))};var pr={...b0.case},gs="case",Zn=null;function I0(n,e=!0){gs=n,Ch();let t={head:0,...b0[n]};if(n==="seam"&&["knot","singer","staples"].includes(Ze.settings.bindingType)&&(t.zoom=Ze.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),pc("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-si),Math.cos(t.yaw-si));Zn={ms:0,from:{head:0,...pr,yaw:t.yaw-i,tilt:ci,panX:oi,panY:ai,zoom:Vt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Zn=null,pr={...t},si=t.yaw,ci=t.tilt,Vt=t.zoom||1,oi=ai=0,ee("zoom").textContent=Math.round(Vt*100)+"%";St=!0}var Lr=n=>fp()?ot+n:Op(Tn,ot,n),dc=n=>Number(ee(n).value),di=n=>dc(n)/100;function $i(n,e=3100){clearTimeout(yM),ee("notice").textContent=n,ee("notice").hidden=!1,yM=setTimeout(()=>ee("notice").hidden=!0,e)}function xo(n){clearTimeout(_M),ee("caption").textContent=n,_M=setTimeout(()=>ee("caption").textContent="",6200)}function js(n,e){let t=ee(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function pc(n,e,t){Ti(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function OM(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function mp(n,e,t,i=1400){let{w:s,h:r}=Bh(i,yl),o=OM(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function gp(n,e){let t=Ui.get(e),i=an(e),s=mn(i)===e,r=t?.shape==="svg"&&t.stencil?Ye?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>Ye?.extras.ready).then(()=>{zn.get(e)===n&&Ui.get(e)?.stencil===t.stencil&&Ye?.extras.file(t.stencil)&&(gp(n,e),vn()&&Cn(),St=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=$d(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function BM(n,e){let t=s=>{let r=new Fn(s);return r.userData.page=e,r.colorSpace=In,r.anisotropy=Math.min(8,Ye.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=Ze.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),gp(n,e)}function Is(n){if(!Wn(n))return Promise.resolve();if(zn.has(n))return zn.get(n).load;let e={};return zn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=pa(Tn,n),r=navigator.deviceMemory<=4||innerWidth<=760&&Wt>50,{canvas:o}=await gh.render(t,r?i?2048:1440:i?3024:2048);try{if(zn.get(n)!==e)return;e.image=mp(o,i,s,r?960:1400)}finally{o.width=o.height=1}let a=Ze.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await kl(n,e.print.width,{source:gh,fit:mp,total:Wt,split:Tn},a),zn.get(n)!==e)return;e.film=OM(e.print.width,e.print.height),e.image=yc(e.print,e.proofs,Ze.settings,void 0,e.film)}return Ye&&!e.map&&BM(e,n),e})().catch(t=>{throw zn.get(n)===e&&zn.delete(n),t}),e.load}function cc(n){let e=zn.get(n);zn.delete(n),e&&P0(e)}function P0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function uR(){L0();let n=Tn?.rows?ot:an(ot);for(let e of zn.keys())e!==1&&(e<n-3||e>n+4)&&cc(e)}var Qo=0;async function Ap(){let n=an(ot),e=++Qo;for(let t of[n+2,n+3,n-1,n-2].map(mn)){if(e!==Qo||cn||Nt)return;try{await Is(t),e===Qo&&!Nt&&vn()&&Cn()}catch{}}}var gl=new Map;function hR(n){let e=zn.get(n);zn.delete(n),e?.map&&(gl.has(n)&&P0(gl.get(n)),gl.set(n,e))}function L0(){for(let n of gl.values())P0(n);gl.clear()}function xl(n){return zn.get(n)?.map||gl.get(n)?.map||null}function Cn(n=Nt){if(!Ye)return;(n||re||Vs&&an(ot)!==an(Vs))&&(Vs=0);let e=an(ot),t=n?n.left:e,i=n?n.right:e+1,s=y=>xl(mn(y)),r=ml(mn(t)),o=ml(mn(i)),a=ml(mn(n&&(n.pos<.5?n.front:n.back))),c=n?He((1-n.pos)/.28):1,l=n?He(n.pos/.28):1,u=y=>ri((an(y)-(Tn===!0?1:0))/(Tn?.slots?.length||2*Math.ceil(Wt/2)),0,1),h=Ze.settings.design,f=Ui.get(mn(t)),d=Ui.get(mn(i)),m=n&&(Ui.get(mn(n.front))||Ui.get(mn(n.back))),x=h.ribbon?an(h.ribbon):-10,g=x===e,p=n&&x===an(n.target),_=n?g?1-He(n.progress/.5):p?He((n.progress-.5)/.5):0:+g,v=[];if(n&&n.back-n.front>1)for(let y=n.front+2;y<n.back&&v.length<3;y+=2)v.push({front:s(y),back:s(y+1),spec:Ui.get(mn(y))||Ui.get(mn(y+1))});Ye.update({batch:v,leftLeaf:f,rightLeaf:d,turnLeaf:m,turning:!!n,page:ot,firstSpread:!n&&an(ot)===an(1)&&(!mn(t)||Vs===1),lastSpread:!n&&an(ot)===an(Wt)&&(!mn(i)||Vs===Wt),ribbonHere:g,ribbonExposure:_,ribbonSide:g||p?mn(x)===h.ribbon?-1:1:x<e?-1:1,cover:xl(1)?.userData.cover||xl(1),binding:bt==="spine"||Yi(),left:s(t),right:s(i),front:s(n?.front),back:s(v.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*c,foldR:o.amount*l,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:di("translucency"),open:di("open"),curve:di("curve"),flexLeaf:di("flexLeaf"),fraction:n?ph(u(ot),u(n.target),n.progress):u(ot)}),St=!0}function VM(){let n=ee("flat").firstElementChild;n.replaceChildren();let e=Cs(ot).filter(Wn),t=e.length===1;ee("flat").classList.toggle("one",t);for(let i of e){let s=zn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}Ze.contents?.(n,e,_o),St=!0}function ic(){if(vn()&&re?.shot)return FM();if(vn()){let n=bt==="orbit"&&(re||Dr())?{...En,...gn,cursor:C0,desk:na||K,anchor:na?.selected,hd:xl,...re?.frame,pointed:re?0:yh,page:mn(an(ot))||ot-1,flex:di("flexLeaf"),hinge:.47*di("open")}:null;Ye.render({yaw:si,tilt:ci,zoom:Vt,panX:oi,panY:ai,wind:Es,open:di("open"),orbit:bt==="orbit",spine:bt==="spine"||Yi(),bindingTravel:bt==="orbit"&&!re?Zn?.binding:null,view:pr,show:n}),bl?.update();return}if(bt==="read"){let n=ee("flat").firstElementChild,e=yl*(Cs(ot).filter(Wn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+oi+"px,"+ai+"px) scale("+Vt+")"}}function Eh(){return mn(an(ot)+(ea[0]==="R"?1:0))}function Cl(){let n=Eh(),e=ml(n);js("fold",e.upper===(ea[1]==="T")?Math.round(e.amount*100):0),ee("fold").disabled=!Wn(n),pc("[data-corner]","corner",ea)}function Ch(){if(!Ze)return;let n=Ze.settings.design,e=bt==="spine"||Yi();ee("rear").hidden=bt!=="spine"||!n.media.back,ee("rear").textContent=gs==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",ee("inside").hidden=e||!vn()||!(n.media.frontEnd&&an(ot)===an(1)||n.media.rearEnd&&an(ot)===an(Wt)),ee("inside").textContent=Vs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",ee("sleeve").hidden=!e||!n.build.box,ee("sleeve").textContent=Ye?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",ee("unwrap").hidden=!e||!n.media.jacket,ee("unwrap").textContent=Ye?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",ee("bookmark").hidden=!n.ribbon||!vn();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=mn(an(ot)+t),r=Ui.get(s),o=ee(i);o.hidden=e||!vn()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}ee("bookDetails").hidden=Dr()||re||![...ee("bookDetails").children].some(t=>!t.hidden)}Ut("rear",()=>{I0(gs==="back"?"case":"back"),kn()});Ut("inside",()=>{Vs=Vs?0:an(ot)===an(1)&&Ze.settings.design.media.frontEnd?1:Wt,Cn(),Ch()});Ut("sleeve",()=>{ee("sleeve").textContent=Ye.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Ut("unwrap",()=>{ee("unwrap").textContent=Ye.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Ut("bookmark",()=>ei({mode:"studio",page:Ze.settings.design.ribbon,one:!1,look:Gt},!0));for(let n of["panelLeft","panelRight"])Ut(n,()=>Ye.extras.wing(Ui.get(+ee(n).dataset.page)?.page));function Ep(){Ch();let n=Cs(ot).filter(Wn);ee("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Wt+"</small>",ee("prev").disabled=!Wn(Lr(-1)),ee("next").disabled=!Wn(Lr(1)),ee("play").disabled=ee("prev").disabled&&ee("next").disabled,ee("scrub").max=Wt,ee("goto").max=Wt,js("scrub",ot),ee("layout").hidden=bt!=="read",ee("physical").hidden=!vn(),ee("zoom").textContent=Math.round(100*Vt)+"%",pc("[data-view]","view",_o?"one":"pair"),Wn(Eh())||(ea=Wn(mn(an(ot)))?"LB":"RB"),Cl()}function Rh(){Nt=null,hp=0,uR(),Ep(),bt==="read"?VM():vn()&&(Cn(),xl(1)||Is(1).then(()=>Cn()).catch(()=>$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),St=!0,Ap(),kn(xh)}function gr(n){xh=n,hp=0,ee("play").innerHTML=Sh(n?"pause":"play"),ee("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",ee("play").setAttribute("aria-label",ee("play").title)}function Rl(){for(let[n,e]of[["topView",Ks],["rotateView",Gs]])ee(n).classList.toggle("on",e),ee(n).setAttribute("aria-pressed",e)}function Ih(){if(Rs()){Mp();return}if(Zn=null,Gs=!1,Rl(),bt==="spine"){I0(gs,!1);return}if(bt==="orbit"){sa(ta);return}oi=ai=0,Vt=1;let n=ul[Gt]||ul[1];ci=Ks?0:n.tilt,si=Ks?0:n.yaw,ee("zoom").textContent="100%",go=!0,St=!0}function HM(){if(bt!=="studio"||cn||Nt)return;let n={yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Vt};if(Ks=!Ks,Ih(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=si-n.yaw;n.yaw=si-Math.atan2(Math.sin(e),Math.cos(e)),Zn={ms:0,duration:460,from:n,to:{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Vt}}}kn()}function Cp(){Ph("studio",!1,gs==="top")}function Rp(){Zn&&((bt==="studio"||bt==="orbit"||bt==="spine"&&gs==="top")&&((bt==="spine"||Yi())&&(pr={...Zn.to}),{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Vt}=Zn.to,ee("zoom").textContent=Math.round(Vt*100)+"%",Zn=null,ic()),Zn=null)}function wo(n,e=innerWidth/2,t=innerHeight/2){if(Rs()){CM(gn.zoom*n/Vt,e,t);return}if(Zn){let r=n/Vt;Rp(),n=Vt*r}bt==="orbit"&&lc(!1);let i=ri(n,.55,bt==="orbit"||bt==="spine"?12:6),s=i/Vt;oi=oi*s+(e-innerWidth/2)*(1-s),ai=ai*s+(t-innerHeight/2)*(1-s),i<=1&&(oi=0,ai=0),Vt=i,ee("zoom").textContent=Math.round(100*Vt)+"%",St=!0}function ia(n,e=!0){Gt=(n+8)%8;let i=ul[Gt]||{name:Y_[Gt-4]};ee("lit").textContent=i.name,pc("[data-set]","set",Gt),ee("rigs").classList.toggle("on",Gt>=4),document.body.classList.toggle("galleryLight",Gt===4),Ti("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Gt),s.setAttribute("aria-pressed",+s.dataset.light===Gt),s.setAttribute("aria-label",s.title)}),Ye?.light(Gt,di("exposure")),e&&Ih(),St=!0}function GM(n,e=!1){let t=an(ot),i=an(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return $n.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+Ze.settings.design.inertia*6,grip:.18,held:e}}function WM(n,e){n.progress<.43&&e>=.43&&$n.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,Cn()}var XM=n=>Cs(n).every(e=>!Wn(e)||!!zn.get(e)?.map);function D0(n){n.pending=!1,!(cn||!Wn(n.target)||!XM(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Nt||(Nt=GM(n.target,!0),Nt.grip=n.hit.v),Nt.held&&WM(Nt,$x(n.distance,n.span)))}async function wl(n,e=!0,t=!1){if(!Wn(n)||Nt||cn||Dr())return;Yi()&&sa("spread");let i=an(ot),s=an(n),r=++Hs;cn=!0,Qo++;try{let o=new Set([mn(s),mn(s+1),...Cs(ot)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add(mn(a));for(let a of[s,s+1])if(ml(mn(a)).amount||Ui.has(mn(a)))for(let c of[1,2])o.add(mn(a+(a===s?-c:c)));for(let a of o)if(await Is(a),r!==Hs)return;e&&vn()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Nt=GM(n),t&&(Nt.duration=168),Cn()):(ot=n,Rh())}catch(o){r===Hs&&(console.error(o),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),gr(!1),Ep())}finally{r===Hs&&(cn=!1,Nt||Ap())}}function dr(n,e=!0){if(!ms){if(K.active){Pr(K.index+n);return}if(xt.goal==="closed"){Mo();return}if(Rs()){E0(n);return}if(!xt.finale){if(bt==="spine"){Cp();return}if(Yi()){sa("spread",!0),kn();return}if(e&&gr(!1),Wn(Lr(n))){let t=Lr(n);if(vn())for(let i=1;i<Ze.settings.design.fanCount;i++){let s=Op(Tn,t,n);if(!Wn(s)||s===t)break;t=s}wl(t)}else e||gr(!1)}}}function Ph(n,e=!1,t=!1){S0(),n==="orbit"&&!e&&(ta="spread"),qi=null,Xs.clear(),Bs=null,Zn=null,!Ye&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Nt&&(!Nt.held&&Nt.finish!==0&&(ot=Nt.target),Nt=null),cn&&(Hs++,cn=!1),bt=n,Ks=n==="studio"&&t,Gs=!1,Si.style.cursor="",document.body.dataset.mode=n,Ti("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),ee("stage").hidden=!vn(),ee("flat").hidden=n!=="read",n==="spine"?(gr(!1),xr("tweak"),xo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):xo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),ia(Gt),Rh()}function bh(n){Jo=null;let e=Eh();Wn(e)&&(n>0?vh.set(e,{amount:ri(n,0,1),upper:ea[1]==="T"}):vh.delete(e),Cl(),Cn())}function xp(n){ms=n,ee("freeze").hidden=!n}var y0=0;function w0(n){if(ps){y0=n,requestAnimationFrame(w0);return}let e=n-y0,t=Math.min(66,e);if(y0=n,!Oi&&!ms&&ee("thumbs").hidden&&!document.hidden){if(vn()&&!re?.paused&&Ye?.step(t)&&(St=!0),re){if(!re.loading&&!re.paused){let i=re.t+Math.min(500,e)/1e3;i>=re.duration&&!re.editing&&re.custom&&Ze.settings.design.repeat?ac(i%re.duration,!1):ac(i,!0)}}else bt==="orbit"&&rR(t);if(vn()&&!re){if(fl&&!Nt&&!cn&&!Dr()){let i=Math.sign(fl);Wn(Lr(i))?(fl-=i,wl(Lr(i),!0,!0)):fl=0}if(Jo){let i=Jo;if(i.p!==Eh()||Nt)Jo=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);bh(ph(i.from,i.to,1-(1-s)**3)),s<1&&(Jo=i)}}if(Es[0]+Es[1]>1e-4){Es[2]+=t*.011;for(let i=0;i<2;i++)Es[i]*=Math.exp(-t/141);Es[0]+Es[1]<=1e-4&&Es.fill(0),St=!0}if(Nt&&!mr){let i=Nt.dir>0?1:0;Es[i]=Math.max(Es[i],(.018+.042*di("flexLeaf"))*Math.sin(Math.PI*Nt.progress)**2)}}if(qi?.pending&&D0(qi),Zn){let i=Zn;i.ms+=t;let s=ri(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?kx(i.from,i.to,s):bt==="spine"||Yi()?pr:{};if(i.binding)i.binding=o,pr={...o,top:0};else for(let a of Object.keys(i.to))o[a]=ph(i.from[a],i.to[a],r);({yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Vt}=o),ee("zoom").textContent=Math.round(100*Vt)+"%",St=!0,s===1&&(i.release&&$n.play("sweep",-.18),Zn=null)}if(Nt){let i=Nt;if(!i.held){i.ms+=t;let s=ri(i.ms/i.duration,0,1);if(s>=1){i.finish&&(ot=i.target);let r=i.dir*(i.finish?-1:1);mr||(Es[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*di("flexLeaf"))),$n.play("land",r*.51,i.duration<200?.7:1),Rh()}else WM(i,ph(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else xh&&!cn&&(hp+=t)>=dc("interval")*1e3&&(hp=0,dr(1,!1));if(bt==="orbit"&&go&&hh&&!Nt?.held){let i=(hh.ms+=t)*22e-5;si=hh.yaw+.37*Math.sin(i)+.5*i,ci=hh.tilt+i,St=!0}}if(St&&!Oi&&ee("thumbs").hidden){St=!1;try{Ye?.adapt(e,n),ic()}catch(i){console.error(i),vn()&&U0()}}requestAnimationFrame(w0)}function U0(){Ye=null,mh=!0,Ti("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Ph("read"),$i("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var sc={tweak:"gear",handpanel:"gesture",help:"info"};function xr(n){let e=ee(n);e.hidden||(e.hidden=!0,sc[n]&&ee(sc[n]).classList.remove("on"),n==="handpanel"&&(dh=!1,yo.stop(),xp(!1),vl(!1)))}function N0(n,e=ee(n).hidden){if(Object.keys(sc).forEach(t=>{t!==n&&t!=="handpanel"&&xr(t)}),!e){xr(n);return}ee(n).hidden=!1,sc[n]&&ee(sc[n]).classList.add("on"),ee("panels").scrollTop=n==="handpanel"?ee("panels").scrollHeight:0}Ti(".close").forEach(n=>n.onclick=()=>xr(n.closest("section").id));Ut("gesture",()=>N0("handpanel"));Ut("gear",()=>N0("tweak"));Ut("info",()=>N0("help"));Ti("[data-closeup]").forEach(n=>n.onclick=()=>{I0(n.dataset.closeup),kn()});Ut("openbook",Cp);Ti("[data-flight]").forEach(n=>n.onclick=()=>{cn||Nt||(gr(!1),sa(n.dataset.flight,!0),kn())});Ut("circle",()=>{Rp(),lc(!go)});Ut("topView",HM);Ut("rotateView",()=>{bt==="orbit"&&lc(!1),Gs=!Gs,Rl(),Si.style.cursor=Gs?"grab":"",xo(Gs?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Ti("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Lh();return}if(t===bt&&!Oi){K.active?Sp():Dr()&&Mo();return}if(K.active){ei({mode:t,page:rc(),one:_o,look:Gt,focus:gs});return}!Ye&&["studio","orbit","spine"].includes(t)||cn||Oi?ei({mode:t,page:ot,one:_o,look:Gt,focus:gs}):Ph(t,!1,bt==="spine"&&gs==="top")});Ti("[data-light]").forEach(n=>n.onclick=()=>{El(!1),ia(+n.dataset.light,bt!=="spine"&&bt!=="orbit"),kn()});Ti("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{ea=n.dataset.corner,Cl()}});Ti("[data-view]").forEach(n=>n.onclick=()=>{_o=n.dataset.view==="one",Ih(),Rh()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])js(n),ee(n).oninput=()=>{js(n),n==="fold"?bh(di(n)):n==="exposure"?ia(Gt,!1):n==="interval"?ee("seconds").textContent=dc(n)+" \u0441":Cn()};Ut("unfold",()=>{Jo=null,vh.delete(mn(an(ot))),vh.delete(mn(an(ot)+1)),Cl(),Cn()});Ut("reset",()=>{for(let[n,e]of Object.entries(Ar))js(n,e);ia(Br(Ze.settings).look),Cn()});Ut("zoom",()=>{Ih()});Ut("plus",()=>wo(Vt*1.24));Ut("minus",()=>wo(Vt/1.24));Ut("prev",()=>dr(-1));Ut("next",()=>dr(1));Ut("play",()=>{ms&&yo.resume(),gr(!xh),xh&&!Wn(Lr(1))&&wl(1,!1)});function bo(){document.body.classList.toggle("clean"),St=!0}Ut("hide",bo);Ut("restore",bo);Ut("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():bo()}catch{bo()}});ee("scrub").oninput=()=>{js("scrub"),ee("number").textContent=dc("scrub")+" / "+Wt};ee("scrub").onchange=()=>{if(gr(!1),Nt||cn){Ep();return}wl(dc("scrub"),!1)};var Oi=!1,lp=0,dl=!1,vp=null,F0=!1;function Ip(){return Ni.active()?{mode:"plan",page:Ni.page,individual:Ni.individual}:{mode:bt,page:rc(),look:Gt,one:_o,angle:re?"show":Zi||(K.active?K.lit?"glass":K.layout:xt.goal==="out"?xt.target:ta),focus:gs,top:Ks}}function z0(n){return Zh(n,Wt,Tn,Br(Ze.settings).look)}function fR(){let n=rc();for(let e of Ti("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:Ks||bt==="spine"&&gs==="top",look:Gt,one:_o,focus:gs};e.href=z0(i),bt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Ti(".share"))e.hidden=Ze.preview}function yp(){let n=Ip(),e=Vr(n.page,Wt,Tn),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(fp()?n.page:e.join("\u2013"));if(document.title=Ze.title+" \xB7 "+qx[n.mode]+t,Ze.preview&&window.parent!==window){let i=n.mode==="spine"||Yi()?[1]:fp()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return _p(n.mode==="plan"?0:e[0]),fR(),z0(n)}function kn(n=!1){if(!dl||Oi)return;let e=yp();e!==location.hash&&(n||Ze.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function qM(){Ni.hide(),F0=!1}function YM(){if(Ni.active()){if(F0){history.back();return}qM(),vp?(vp=null,kn(!0)):ei({mode:"read",page:Ni.page,one:!1,look:Br(Ze.settings).look},!0)}}function Lh(n=!1,e=!1,t=rc(),i=!1,s=!0){Ni.active()||(vp=e?null:Ip()),k0(),Nt&&(Nt=null,Cn()),gr(!1),cn&&(Hs++,cn=!1),Object.keys(sc).forEach(xr),document.body.classList.contains("clean")&&bo(),Ni.show({sourceLayer:pa,total:Wt,pdf:gh,settings:Ze.settings,split:Tn,page:t,individual:i,center:s},n),e||(F0=!Ze.preview&&window.parent===window,kn())}var Ni=jx({fit:mp,close:YM,changed:()=>kn(!0),open:n=>ei(n)});Ut("gallerybtn",()=>Lh());Ut("number",()=>Lh(!0));async function dR(){if(Ze.preview)return;let n=new URL(location.href);n.search="",Ze.demo?n.searchParams.set("demo",Ze.demo):n.searchParams.set("id",Ze.id),kr(Ze.settings)||n.searchParams.set("thread","0"),n.hash=z0(Ip());try{await navigator.clipboard.writeText(n.href),$i("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{ee("address").value=n.href,ee("linkSheet").showModal(),ee("address").select()}}Ti(".share").forEach(n=>n.onclick=dR);Ut("closeLink",()=>ee("linkSheet").close());var _0,mh=!1;async function Pp(){Ye||mh||(_0||(_0=(async()=>{try{Ye=Z_(ee("stage"),await tR(),()=>{St=!0},px(yl),Wt,Ze.artwork,$i),Ye.finish(Mi[Ze.settings.paper],Ze.settings);for(let[n,e]of zn)e.image&&!e.map&&(!e.print||e.proofs)&&BM(e,n);ee("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),mh=!0,U0()})}catch(n){console.warn(n),Ye=null,mh=!0}})()),await _0)}async function ei(n,e=!1,t=!1){S0();let i=++lp,s=n.mode==="plan"?0:n.page||1;if(Oi=!0,gr(!1),Hs++,Qo++,cn=!1,Nt=null,Zn=null,qi=null,Xs.clear(),Bs=null,ee("linkSheet").open&&ee("linkSheet").close(),xr("tweak"),xr("help"),n.mode==="plan"){dl||(Gt=Br(Ze.settings).look),Lh(!1,t,n.page,n.individual,n.page>1),dl=!0,Oi=!1,ee("loading").hidden=!0,t?yp():kn(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!Ye&&!mh&&!Ni.active()&&(ee("loading").hidden=!1),cn=!0;try{let o=[];r&&o.push(Pp().then(()=>Ye?.ready(n.look??Gt)));let a=Vr(s,Wt,Tn),c=r&&a.some(l=>Ui.has(l))?jo({source:s,target:s}):a;for(let l of c)o.push(Is(l));if(r&&o.push(Is(1)),await Promise.all(o),i!==lp)return;qM(),vp=null,ot=s,n.one!==void 0&&(_o=n.one),n.focus&&(gs=n.focus),n.mode==="orbit"&&(ta=ui.includes(n.angle)||zx(n.angle)?"spread":n.angle||"spread"),Gt=n.look??Gt,cn=!1,r&&!Ye?U0():(Ph(n.mode,!0,n.top),L0(),n.mode==="orbit"&&(ui.includes(n.angle)||Xl(n.angle))&&Ur(n.angle),n.mode==="orbit"&&n.angle==="show"&&Tp())}catch(o){if(i!==lp)return;if(cn=!1,console.error(o),!dl||!Ye&&vn()&&!Ni.active()){jM("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===lp&&(dl=!0,Oi=!1,cn=!1,ee("loading").hidden=!0,ee("error").hidden&&(t?yp():kn(e)))}}function ZM(){if(!Ze)return;let n=Br(Ze.settings);return ei(location.hash?Yx(location.hash,Wt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",ZM);function vl(n){ee("cam").hidden=!n,ee("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var yo=window.SdvigHands.create({video:ee("video"),canvas:ee("pose"),landmarks(n,e,t){if(Ye?.hands(n),St=!0,n.length!==1||re||!fh()||!vn()||ms)return Os&&_h(),K.active&&(K.hover=0),!!re;let i=n[0],s=Yh(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(K.active){if(Os)return s.pinch>.57?(Os.closed&&Rr(),_h(),!0):(!K.close&&s.size>Os.size*1.36&&Rr(Os.p),K.close||LM(Os,r,o),!0);if(K.hover=bp()&&!K.close?So(Ye.leafAt(r,o)?.page||0):0,s.pinch<.3){if(K.close)return Os={p:K.close,size:s.size,closed:!0},!0;let a=PM(r,o);return a&&(Os={...a,size:s.size}),!0}return!1}if(!Dr()&&!Yi()&&bt!=="spine"&&!mr){let a=Ye.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Es[a.side>0?1:0]=.085*a.u)}return!1},next:()=>MM(1),prev:()=>MM(-1),spread:n=>{fh()&&(n?Ur():wp())},finish:()=>{fh()&&xt.goal!=="closed"&&A0()},zoom:n=>{fh()&&!ms&&!xt.finale&&wo(Vt*n)},paused:xp,status:(n,e)=>{ee("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(vl(!1),xp(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(vl(!0),yo.active&&document.body.classList.add("camera-live"))}}),dh=!1;Ut("startcam",async()=>{if(dh||yo.active){yo.stop(),dh=!1,vl(!1),xp(!1);return}dh=!0,ee("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await yo.start();vl(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),vl(!1),ee("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{dh=!1}});Ut("freeze",()=>yo.resume());Ut("stopmini",()=>xr("handpanel"));Ut("rehearse",async()=>{bt!=="orbit"&&await ei({mode:"orbit",page:ot,look:Gt}),bt==="orbit"&&!document.body.classList.contains("clean")&&bo()});var Si=ee("touch"),Xs=new Map,pR=Kx(),qi=null,Bs=null,pl=0;function $M(){let[n,e]=Array.from(Xs.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function k0(){Sl(),(K.held||K.scrubbing||K.preview!=null)&&_h(),Nt?.held&&(Nt=null,Cn()),qi=null,Bs=null,Xs.clear(),Si.style.cursor=""}function mR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?em(i,s,n.hit.axis):{across:i,down:s}}Si.oncontextmenu=n=>n.preventDefault();Si.onpointerdown=n=>{if(re)return;if(xt.finale){xt.goal==="closed"&&Mo();return}if(ms||cn||Oi||Nt&&!Nt.held)return;let e=n.clientX,t=n.clientY;if(Rp(),Si.setPointerCapture(n.pointerId),Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2){(K.held||K.scrubbing||K.preview!=null)&&_h(),Nt?.held&&(Nt=null,Cn()),Bs=$M(),qi=null,pl=0;return}if(Xs.size!==1)return;let i=bt==="spine"&&gs==="top"||Yi(),s=vn()&&!Rs()&&(bt!=="spine"||i)?Ye.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=K.active&&!!K.close&&gn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=vn()&&(n.altKey||Gs),c="orbit";o||!vn()?c="pan":!a&&s?c=i?Yi()?"orbit":"cover":"paper":!a&&Vt>=1.55&&bt!=="orbit"&&(c="pan"),bt==="orbit"&&lc(!1);let l=performance.now();qi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},K.browsing&&!o&&bp()?qi.leaf=DM(e,t,K.close||Ye.leafAt(e,t)?.page):K.active&&!o?qi.leaf=PM(e,t):Rs()&&!o&&En.expanded===1&&xt.goal==="out"&&(qi.print=Ye.leafAt(e,t)?.facing,Sl()),(c==="paper"||c==="cover")&&gr(!1)};function JM(n){if(ms||re)return;let e=n.clientX,t=n.clientY;if(!Xs.has(n.pointerId)){if(bp()&&!K.close&&!Os){K.hover=So(Ye.leafAt(e,t)?.page||0),Si.style.cursor=K.hover?"pointer":"grab",St=!0;return}if(!K.active&&Rs()&&En.expanded===1&&xt.goal==="out"&&n.pointerType!=="touch"){mo={x:e,y:t,ms:mo?.ms??42};return}if(vn()&&!Nt&&n.pointerType==="mouse"){let c=bt==="spine"&&gs==="top"||Yi(),l=!Dr()&&!Gs&&!n.altKey&&(bt!=="spine"||c)?Ye.hit(e,t,c):null;Si.style.cursor=n.shiftKey?"move":l?!c&&ql(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2&&Bs){let c=$M();wo(Vt*c.d/Math.max(1,Bs.d),c.x,c.y),Rs()?(gn.panX+=c.x-Bs.x,gn.panY+=c.y-Bs.y):(oi+=c.x-Bs.x,ai+=c.y-Bs.y),Bs=c,St=!0;return}let i=qi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=mR(i,e,t);if(!i.moved){if(pl=0,i.print&&xt.goal==="out"&&!K.active&&!n.altKey){let c=xt.target==="wave"&&En.weights[2]===1,l=xt.target==="tunnel"&&En.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?En.clock:En.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=Zx(i.hit,s,r),i.type==="fold"?($n.play("fold",i.hit.side*.7),ea=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Cl(),i.start=di("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Lr(i.dir),Wn(i.target)&&!XM(i.target)&&Promise.all(Cs(i.target).filter(Wn).map(Is)).then(()=>{qi===i&&!cn&&D0(i)}).catch(()=>{}))):i.type==="orbit"&&Ks&&(Ks=!1,Rl(),kn(!0))}if(i.moved=!0,Rs()){if(i.seeking){let c=i.seeking;xt.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),En=xt.tick(0),Si.style.cursor="grabbing"}else i.leaf?LM(i.leaf,e,t):i.pan||K.active?(Ws=null,gn.panX+=e-i.lastX,gn.panY+=t-i.lastY):(gn.ry+=(e-i.lastX)*.004,gn.rx+=(t-i.lastY)*.004);St=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),mr||(Es[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;bh(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,Si.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Vt>1.01)&&(oi+=e-i.lastX,ai+=t-i.lastY,St=!0);else if(i.type==="orbit"){if(!mr){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Es[e>i.lastX?0:1]=c}go=!1,si-=(e-i.lastX)*.007,ci=bt==="orbit"?ci+(t-i.lastY)*.006:ri(ci+(t-i.lastY)*.006,0,1.374),St=!0}i.lastX=e,i.lastY=t}Si.onpointermove=JM;Si.onpointerleave=()=>{Sl(),!K.held&&K.hover&&(K.hover=0,Si.style.cursor="",St=!0)};function KM(n,e=!1){if(!Xs.has(n.pointerId))return;let t=qi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&JM(n),Xs.delete(n.pointerId),Xs.size<2&&(Bs=null),!t||n.pointerId!==t.id)return;if(qi=null,Si.style.cursor="",t.seeking){e&&(xt.seek(t.seeking.start),En=xt.tick(0),St=!0);return}if(K.active){if(t.detail&&!t.moved&&!e){Th(uc);return}if(t.leaf?.browse){aR(t,n,e);return}if(e&&t.leaf){let a=K.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&_h(),!t.moved&&!e&&!t.pan&&(K.close||t.leaf)&&Rr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&Rs()){cR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(fl=t.steps*t.hit.side,$n.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=di("fold"),c=e?t.start:a<.34?0:a*.82;mr?bh(c):Jo={p:Eh(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ms&&Wn(t.target)&&Jx(t.distance,t.span,a);if(!e&&t.pending&&!ms&&D0(t),Nt?.held){let l=Nt;if(e||ms){Nt=null,Cn();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&dr(t.dir);return}if(e||ms)return;if(t.type==="cover"&&(!t.moved||r)){Cp();return}if(t.type==="paper"){if(ql(t.hit)){$n.play("fold",t.hit.side*.65),ea=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Cl(),bh(di("fold")>.4?0:.77);return}if(t.hit.u>.75){dr(t.hit.side);return}}if(!vn()&&Vt<=1&&r){oi=ai=0,St=!0,dr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(pl&&o-pl<340){pl=0,Rs()?gn.zoom>1.01?Mp():CM(2.1,n.clientX,n.clientY):Vt>1.01?wo(1):wo(2.05,n.clientX,n.clientY);return}pl=o,!vn()&&Vt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&dr(t.x<innerWidth/2?-1:1)}Si.onpointerup=n=>KM(n);Si.onpointercancel=Si.onlostpointercapture=n=>KM(n,!0);window.addEventListener("blur",k0);var ch=0,TM=0;Si.addEventListener("wheel",n=>{if(n.preventDefault(),re||ms||qi||Bs||Oi||xt.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(K.active&&K.close&&gn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){Ws=null,gn.panX-=n.deltaX*e,gn.panY-=n.deltaY*e,St=!0;return}if(K.browsing&&!K.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-TM>180||i*ch<0)&&(ch=0),TM=t,ch+=ri(i,-104,104);let s=Math.trunc(ch/64);s&&(ch-=64*s,Pr(K.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=pR(n.deltaX*e,performance.now());t&&dr(t);return}Nt||wo(Vt*Math.exp(ri(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{Ye?.resize(),St=!0});window.addEventListener("keydown",n=>{if(ee("linkSheet").open||Oi||!dl)return;if(re){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Ml():n.key===" "?ee("pause40").click():n.key==="ArrowRight"?pp(1):n.key==="ArrowLeft"&&pp(-1);return}if(n.key==="Escape"){ee("thumbs").hidden?ee("lightMenu").hidden?K.close?Rr():xt.goal==="closed"||Rs()?Mo():document.body.classList.contains("clean")?bo():Object.keys(sc).forEach(xr):El(!1):YM();return}let e=n.key.toLowerCase(),t=K.active&&["f","\u0430","enter"," "].includes(e),i=K.browsing&&(n.target===ee("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===ee("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!Dr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!ee("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Sp():e===" "?Rr():IM();return}if(vn()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?A0():sR());return}if(xt.finale){xt.goal==="closed"&&!n.repeat&&Mo();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),bt==="spine"&&(e===" "||e==="enter")){Cp();return}e==="arrowright"||e==="pagedown"?dr(1):e==="arrowleft"||e==="pageup"?dr(-1):e==="home"?K.active?Pr(1):wl(1,!1):e==="end"?K.active?Pr(K.count):wl(Wt,!1):e===" "?ee(Rs()?"motion":"play").click():e==="0"?(Ks=!1,Ih(),bt==="studio"&&kn(!0)):e==="t"||e==="\u0435"?HM():e==="="||e==="+"?wo(Vt*1.23):e==="-"?wo(Vt/1.23):e==="h"||e==="\u0440"?bo():e==="g"||e==="\u043F"?Lh():/^[1-8]$/.test(e)&&vn()&&(ia(+e-1,!1),kn())}});function jM(n){_p(0),ee("loading").hidden=!0,ee("error").querySelector("p").textContent=n,ee("error").hidden=!1,ee("retry").onclick=()=>location.reload()}function QM(){let{title:n,author:e,settings:t}=Ze;ee("bookTitle").textContent=ee("edition").textContent=n,ee("brand").title=[n,e].filter(Boolean).join(" \xB7 "),ee("byline").textContent=e,ee("byline").hidden=!e,ee("stockName").textContent=Mi[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=Ax(t.design.scenes)||40,s=j_(i,!0),r=ee("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),ee("linkHint").hidden=Ze.preview,ee("loading").firstElementChild.textContent=n}var AM=0,hl=new Map;async function gR(n){let e=++AM;if(!n?.token||ps||!Ze?.preview)return;let t=()=>e!==AM||ps||re&&!re.paused||!!re?.editing,i=Ze.settings.design;if(!i.scenes.length||(await Pp(),!Ye||t()))return;let s=ih(i.scenes,Mc(nr(Wt,!1,Tn))),r=JSON.stringify({...Ze.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!hl.has(c)){if(fr(a.s)&&!await Ah())continue;let l=jo(a),u=l.filter(f=>!zn.has(f));if(await Promise.all([Ye.ready(a.s.light),...l.map(Is)]),t()||!Ye)return;let h=ot;try{Ye.light(a.s.light,1.05),Ye.output(352,198),Mh(a),R0(a,s.times[o]+a.s.seconds*.5,null),hl.set(c,Ye.canvas.toDataURL("image/webp",.84)),hl.size>64&&hl.delete(hl.keys().next().value)}finally{ot=h,Ye.output(),re?.shot?(Ye.light(re.shot.s.light,1.05),Mh(re.shot),FM()):(Ye.light(Gt,di("exposure")),Cn(),vn()&&ic());let f=new Set([1,...Vr(ot,Wt,Tn),...re?.shot?jo(re.shot):[]]);if(!cn&&!Nt)for(let d of u)!f.has(d)&&Math.abs(d-ot)>4&&cc(d);St=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:hl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var lh=0,bl,uh;function ew(n){if(!(!Ze.preview||!Ye)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{Ye.output(Math.round(e*i),Math.round(t*i)),ic(),parent.postMessage({type:"sdvig-reference",url:Ye.canvas.toDataURL("image/webp",.94)},location.origin)}finally{Ye.output(),document.body.classList.remove("studio-clean"),St=!0}return}["lights","select",""].includes(n)&&(bl??(bl=cx(()=>Ye,()=>Ze.settings,(e,t)=>{t?(Ye.lamps(e),St=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),bl.show(n))}}async function xR(n){let e=performance.now();try{for(;Oi||cn||Zi||re?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!vn()||!Ye)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ps)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await Ye.ready(re?.shot?.s.light??Gt),ew(n)}catch(t){$i(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function vR(n){let e=[];try{if(await Pp(),Ye&&await Ah()){let t=ss;t?.proofs&&(t.analysis??(t.analysis=J_(t.proofs,()=>t===ss)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function yR(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(uh&&n.data?.cmd!=="cancel-export"&&await uh,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&Ze?.preview)return uh=xR(n.data.data).finally(()=>{uh=null}),uh;if(n.data?.type==="sdvig-guides"&&Ze?.preview)return ew(n.data.data);if(n.data?.type==="sdvig-analyse"&&Ze?.preview)return vR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&Ze?.preview)return gR(n.data.data);if(n.data?.type==="sdvig-clean"&&Ze?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),St=!0;return}if(n.data?.type==="sdvig-move"&&Ze?.preview)return zM(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ps&&n.data.cmd==="cancel-export"){ps.userCancel=!0,ps.cancel=!0;return}if(ps&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let m=Wl({...Ze.settings,...n.data.settings},Tn,Wt);if(JSON.stringify(m)===JSON.stringify(Ze.settings))return}ps.cancel=!0,ps.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;bl?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&bl.show("");let r=Ze.settings;typeof e=="string"&&(Ze.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(Ze.author=t.trim());let o=Ze.settings=Wl({...r,...i},Tn,Wt);QM();let a=o.design;re&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(re.editing&&a.scenes[re.editing.index]?(re.custom=ih(a.scenes,Mc(nr(Wt,!1,Tn))),re.duration=re.custom.duration,!re.loading&&re.shot&&(re.shot=re.custom.evaluate(re.t))):fc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let m=Ui;Ui=jg(a,Tn,Wt);for(let[x,g]of zn)g.map&&(m.has(x)||Ui.has(x))&&gp(g,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&xt.active&&!K.active&&!re&&(xt.relaunch(),En=xt.tick(0),Ir());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(m=>JSON.stringify(a[m])!==JSON.stringify(r.design[m]));(c||l||["paper","binding","bindingType","thread"].some(m=>o[m]!==r[m]))&&(Ye?.finish(Mi[o.paper],o),vn()&&Ye&&Cn()),Ch(),o.light!==r.light&&ia(Br(o).look,!1);let h=s===-3?!["studio","spine"].includes(bt)||Ni.active()||cn||Nt:Number.isInteger(s)&&s>=-2&&s<=Wt&&(s<=0||!["studio","read"].includes(bt)||Oi||Ni.active()||cn||Nt||!Cs(ot).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){ss&&(ss=null,Ye?.unmount());for(let[m,x]of zn)f&&(o.vellum.includes(m)||r.vellum.includes(m))?m===1||Cs(ot).includes(m)?hR(m):cc(m):d&&x.film&&x.proofs&&(yc(x.print,x.proofs,o,x.image,x.film),x.map&&(gp(x,m),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return lh++,ei(s===-2?{mode:"studio",page:ot===1&&Wt>1?2:ot,one:!1,look:Gt}:s>0?{mode:bt==="read"?"read":"studio",page:s,one:!1,look:Gt}:{mode:"spine",page:ot,look:Gt,focus:s===-1?"head":"seam"},!0);if(f||d){if(Ni.active()||Dr()||Oi||cn||Nt){if(o.view===r.view&&o.start===r.start)return ei(Ip(),!0)}else if(f){let m=++lh,x=[...new Set([...Vr(ot,Wt,Tn),1])];try{await Promise.all(x.map(Is))}catch{$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(m!==lh)return;bt==="read"?VM():Cn(),L0(),Ap()}else vn()&&Cn();St=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let m=++lh;if(await ei(Br(o),!0),m!==lh)return;o.light!==Ze.settings.light&&ia(Br(Ze.settings).look,!1)}if(n.data.cmd){await _R(n.data.cmd,n.data.data);return}Oi||yp()}async function _R(n,e){if(n==="export")return lR(e);if(n==="grab"){if(!re?.custom||!re.shot||re.loading||!Ze.preview)return;re.paused=!0,vo();let{s:i,index:s}=re.shot,r=ri((re.t-re.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!Ze.settings.design.scenes[e.index])return;(!re?.custom||re.editing||re.shot?.index!==e.index)&&await SM("cue",e.index),re?.custom&&(re.paused=!0,wh(re.custom.times[e.index]+ri(e.at,0,.999999)*Ze.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!xt.active||re||K.active)&&await ei({mode:"orbit",page:ot,look:Gt,angle:"wave"},!0),xt.relaunch(),En=xt.tick(0),Ir(),St=!0;return}if(n==="layout"){if(e!=="book"&&!ui.includes(e)&&!Xl(e))return;if(bl?.show(""),re&&fc(),bt!=="orbit"||Ni.active()||cn||Oi||Nt)return ei({mode:"orbit",page:ot,look:Gt,angle:e==="book"?"spread":e},!0);if(e==="book"){Mo(),kn(!0);return}return Ur(e)}if(n==="macro"){if(re&&Ml(),e==="thread")return ei({mode:"spine",page:ot,look:Gt,focus:"macro"},!0);await ei({mode:"studio",page:ot===1&&Wt>1?2:ot,look:Gt,one:!1},!0),Ye&&(Ks=!0,ci=.25,si=0,Vt=8,oi=-1.05*innerHeight*Vt/5.4,ai=0,St=!0,ee("zoom").textContent="800%");return}if(n==="rig")return zM(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return SM(n,e);if(re&&Ml(),n==="capture"){if(bt!=="studio"){$i("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:si,tilt:ci,zoom:Vt,x:oi/innerWidth,y:ai/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(bt!=="studio"||!Cs(ot).includes(e)||n==="frame")&&await ei({mode:"studio",page:e,one:!1,look:Gt},!0),n==="wing"&&Ye?.extras.wing(Ui.get(e)?.page);return}if(n==="edge"){await ei({mode:"spine",page:ot,look:Gt,focus:"case"},!0),Zn=null,si=1.28,ci=1.22,Vt=1.13,St=!0;return}if(n==="endpaper"){await ei({mode:"studio",page:e,one:!1,look:Gt},!0),Vs=e,Cn(),Ch();return}if(n==="jacket"&&bt==="spine"){ee("unwrap").click();return}await ei({mode:"spine",page:ot,look:Gt,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&ee("unwrap").click()}function MR(){if(Ze.preview||!kr(Ze.settings))return;ee("stitchChoice").hidden=!1;function n(e){Ze.settings.design.threadVisible=e,pc("[data-sewing]","sewing",+e),Ye&&(Ye.finish(Mi[Ze.settings.paper],Ze.settings),vn()&&Cn()),St=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Ti("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function wR(){try{Ze=await Rx(new URLSearchParams(location.search)),{total:Wt,source:gh,split:Tn}=Ze,MR(),document.body.classList.toggle("editing",!!Ze.preview);let n=!Ze.preview&&ax(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new N(...new rt(n.accent).toArray()).dot(new N(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Ui=jg(Ze.settings.design,Tn,Wt),Ze.trim=await Ix(Ze),yl=Ze.trim.w/Ze.trim.h,document.documentElement.style.setProperty("--trim",String(yl)),ee("pageSize").textContent=dx(Ze.trim),_p=Px(Ze),QM(),await ZM(),(Ze.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!ee("error").hidden)return;requestAnimationFrame(w0),Ze.preview&&window.parent!==window&&(window.addEventListener("message",yR),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:Ze.trim},location.origin))}catch(n){console.warn(n),jM(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}wR();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
