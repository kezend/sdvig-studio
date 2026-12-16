"use strict";(()=>{var cb=Object.defineProperty;var lb=(n,e,t)=>e in n?cb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ax=(n,e,t)=>lb(n,typeof e!="symbol"?e+"":e,t);var er={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},ub={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},hb=[0,0,1,1],jt=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Fp=n=>jt(n,0,1,0);function da(n={},e=!0){let t=hb.map((s,r)=>jt(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Fp(s.at);i.set(r,{at:r,v:jt(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function fb(n){return{camera:da(n?.camera),book:da(n?.book),light:da(n?.light,!1),sound:da(n?.sound,!1),stock:da(n?.stock),binding:da(n?.binding),set:da(n?.set)}}function db(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function _r(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*db((e-i.at)/(s.at-i.at),n.curve)}function kl(n={}){return{x:jt(n?.x,-8,8,-3),y:jt(n?.y,-8,8,2),z:jt(n?.z,.5,8,5),gain:jt(n?.gain,0,2,1)}}function zp(n={}){return{page:jt(Math.round(n.page),1,600,1),x:jt(n.x,-10,10,0),y:jt(n.y,-7,7,0),z:jt(n.z,-14,12,0),scale:jt(n.scale,.15,3,1),angle:jt(n.angle,-180,180,0),tilt:jt(n.tilt,-85,85,0)}}function pb(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:jt(n?.sag,0,100,60),shadows:jt(n?.shadows,0,100,68),settle:n?.settle===!0,drop:jt(n?.drop,1,18,4),gravity:jt(n?.gravity,-100,100,0),wind:jt(n?.wind,0,100,0),heading:jt(n?.heading,-180,180,0),noise:jt(n?.noise,0,100,0),tether:jt(n?.tether,0,100,0),x:jt(n?.x,-100,100,0),y:jt(n?.y,-100,100,0),z:jt(n?.z,-12,12,0),spring:jt(n?.spring,0,100,0),lag:jt(n?.lag,-100,100,0),spin:jt(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:jt(n?.depth,0,200,100),manual:n?.manual===!0,progress:jt(n?.progress,0,100,100)}}function mb(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Fp(t[0]),s=Fp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function cx(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,zp(i));return{forces:pb(n.forces),path:mb(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(ub,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:kl(n.key),rim:kl(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:jt(n.scatter,0,100,50),inertia:jt(n.inertia,0,100,48),fanCount:jt(Math.round(n.fanCount),1,4,1),diffusion:jt(n.diffusion,0,100,45),fiber:jt(n.fiber,0,100,40)}}function kp(n){return{tracks:fb(n.tracks),dof:jt(n.dof,0,100,0),blur:jt(n.blur,0,100,0),lock:n.lock===!0,fx:jt(n.fx,0,100,50),fy:jt(n.fy,0,100,50)}}var ER={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...er};var gb={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},xb=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",vb=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function lx(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=xb("#"+n.get("accent"));return{skin:vb(gb,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Bh=n=>Math.min(.95,Math.max(.05,n)),Ro=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function ux(n,e,t){let i=Ro("div",{class:"authorGuides"}),s=Ro("div",{class:"guideBar"}),r=Ro("div",{class:"guideBox"}),o=Ro("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),m=S=>(S*100).toFixed(3)+"%",x=(S,A,w)=>{S.style.left=m(A),S.style.top=m(w)};function g(S,A,w,M=!1){let C=Ro("button",{type:"button"},S);w!=null&&C.setAttribute("aria-pressed",String(w)),C.onclick=A,C.disabled=M,s.appendChild(C)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(Ro("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(Ro("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),g("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),g("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),g("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),g("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(A=>!c.has(A.page));t({placed:S}),c.clear(),p()},null,!c.size)),g("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),b(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let A=new Map(e().design.placed.map(w=>[w.page,w]));for(let w of h)if(c.has(w.page)){let M=zp(S(w.p));A.set(M.page,M)}t({placed:[...A.values()].slice(0,300)})}function y(S){let A=h.filter(M=>c.has(M.page));if(!A.length)return;let w=A.reduce((M,C)=>M+C.p[S],0)/A.length;v(M=>({...M,[S]:u?Math.round(w*4)/4:w}))}function b(){if(!a||!n()||l)return;o.replaceChildren();let S=(A,w,M,C,I)=>{let D=Ro("button",{"data-id":C,"aria-pressed":String(I),"aria-label":M},M);x(D,A,w),o.appendChild(D)};if(a==="lights")for(let A of["key","rim"]){let{x:w,y:M}=n().lampPoint(A);S(Bh(w),Bh(M),A==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",A,A==="key")}else{h=n().anchors();for(let A of h)A.x>=0&&A.x<=1&&A.y>=0&&A.y<=1&&S(A.x,A.y,String(A.page),A.page,c.has(A.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,b()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let A=d(S),w=S.target.closest("button"),M=w?.dataset.id;if(!(a==="lights"&&!M))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:M,el:w,pos:A};else if(M){let C=Number(M);S.shiftKey&&c.has(C)?c.delete(C):(!S.shiftKey&&!c.has(C)&&c.clear(),c.add(C)),l={kind:"move",pos:A},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:A,add:new Set(c)},r.hidden=!1,x(r,A.x,A.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:A,pos:w}=l,M=d(S);if(A==="light"){x(l.el,Bh(M.x),Bh(M.y));let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:kl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0},!0)}else if(A==="move")for(let C of o.children)c.has(+C.dataset.id)&&(C.style.translate=(M.x-w.x)*innerWidth+"px "+(M.y-w.y)*innerHeight+"px");else{let C=Math.min(M.x,w.x),I=Math.min(M.y,w.y),D=Math.abs(M.x-w.x),k=Math.abs(M.y-w.y);x(r,C,I),r.style.width=m(D),r.style.height=m(k),c=new Set(l.add);for(let U of h)U.x>=C&&U.x<=C+D&&U.y>=I&&U.y<=I+k&&c.add(U.page);for(let U of o.children)U.setAttribute("aria-pressed",String(c.has(+U.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:A,pos:w}=l,M=d(S);if(A==="move"&&Math.hypot(w.x-M.x,w.y-M.y)>.002&&v(C=>{let I=n().planePoint(w.x,w.y,C.z,!0),D=n().planePoint(M.x,M.y,C.z,!0);if(!I||!D)return C;let k=U=>{let V=C[U]+D[U]-I[U];return u?Math.round(V*4)/4:V};return{...C,x:k("x"),y:k("y")}}),A==="light"){let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:kl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function hx(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function pa(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Io(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Mr(n,e){return n?.slots?n.slots[e]||0:e}function Op(n,e,t){let i=Io(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function Bp(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Io(n,e),s=Mr(n,i)!==e,r=Mr(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function fx(n,e,t){return[...new Set(e.flatMap(i=>Bp(n,i,t)))].sort((i,s)=>i-s)}function yb(n,e,t,i){let s=Io(n,e),r=Mr(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=Mr(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function Ol(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function _b(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=pa(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function Bl(n,e,t,i,s){let{split:r,total:o}=t,a=yb(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await _b(u,h,t),d=Ol(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),m=d.getContext("2d");l==="reverse"&&(m.translate(h,0),m.scale(-1,1)),m.imageSmoothingQuality="high",m.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function Mb(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Vp(n,e){let t=Ol(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Mb(s.data,e),i.putImageData(s,0,0),t}function yc(n,e,t,i=Ol(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Vp(n,l),e.verso=e.reverse&&Vp(e.reverse,l),e.mode=l);let u=s||Ol(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let m=(t.design?.diffusion??45)/100;if(!m)return d;let x=Ol(Math.max(32,Math.round(d.width/(1+m**2*11))),Math.max(32,Math.round(d.height/(1+m**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Vp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function dx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await Bl(n,e.width,t,i),r=yc(e,s,i);return e.width=e.height=1,r}var zr=.7070707070707071;function Vl(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function px(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!Vl({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function mx(n){if(!Vl(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Vh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/zr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function gx(n){let e=n/zr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var _c=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function bb(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=_c,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:_c.width,height:_c.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),m=document.createElement("canvas"),x=m.width=f?i:d.naturalWidth,g=m.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*g:0;return m.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,g,0,0,x,g),{canvas:m}},releaseThumbs(){o.clear()},close(){o.clear()}}}function Hp(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=_c;return{preview:!1,id:null,contents:Sb,demo:"sdvig",versionId:e,title:i,author:s,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:bb(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var wb=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function Sb(n,e,t){let i=e.indexOf(_c.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of wb){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var Wp={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Tb=new Set(["open","singer","knot","flap","japanese","coptic"]),Ab=n=>Tb.has(n),kr=n=>!!n&&Ab(n.bindingType)&&n.design?.threadVisible!==!1;var Eb={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},Gp={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function xx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(Wp,n.bindingType)?n.bindingType:Gp.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:Gp.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Eb,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):Gp.translucency}}function Xp(n,e){let t=["staples","singer","knot"].includes(n),i=Math.min(1,Math.max(0,e/160)),s=["otabind","swiss","coptic","wire","coil"].includes(n),r=["japanese","screws"].includes(n);return{depth:t?.16+.16*i:{glue:.45+.4*i,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,pile:t?.28:s?.78:n==="glue"?.87:1,ridge:s?.19:t?.35:r?1.67:n==="glue"?1.66:1,open:r?.31:n==="glue"?.165:s?0:t?.08:n==="case5"?.09:.03,flexibility:s?1.07:r?.67:t?1.18:1,soft:t,pinned:r,flat:s}}var Cb={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},Rb=20,Hl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,Yp=(n,e)=>n.map((t,i)=>t+e[i]),ma=(n,e)=>n.map((t,i)=>t-e[i]),Or=(n,e)=>n.map(t=>t*e),Gl=n=>Or(n,1/(Math.hypot(...n)||1)),qp=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Ib=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),vx=(n,e)=>e.map((t,i)=>Hl(n?.[i],-68,68,t));function Wl(n={}){let e=vx(n.t,[0,0,0]),t=vx(n.p,[0,0,8]);return Math.hypot(...ma(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Hl(n.at,0,1),p:t,t:e,r:Hl(n.r,-1080,1080),f:Hl(n.f,9,450,45),aspect:Hl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Cb,n.curve)?n.curve:"smooth"}}function _x(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,Rb)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=Wl(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function yx(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Pb(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Gl(n),o=Gl(e),a=Math.min(1,Math.max(-1,Ib(r,o))),c=Math.acos(a),l=ma(o,Or(r,a));return Math.hypot(...l)<1e-7&&(l=qp(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Or(Yp(Or(r,Math.cos(t*c)),Or(Gl(l),Math.sin(t*c))),i+(s-i)*t)}function Mx(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,g,p,_)=>{let v=g+(p-g)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?yx(x,g,p,i.at-r.at,a):0,b=s.curve==="smooth"?yx(g,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+b*c*c*(c-1))},f=x=>i[x].map((g,p)=>h(r[x][p],g,s[x][p],o[x][p])),d=f("t"),m=f("p");return(i.curve==="arc"||Math.hypot(...ma(m,d))<.08)&&(m=Yp(d,Pb(ma(i.p,i.t),ma(s.p,s.t),u))),{at:e,t:d,p:m,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function bx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function Zp(n){let e=Gl(ma(n.t,n.p)),t=Gl(qp(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=qp(t,e),s=n.r*Math.PI/180;return{direction:e,right:Yp(Or(t,Math.cos(s)),Or(i,Math.sin(s))),up:ma(Or(i,Math.cos(s)),Or(t,Math.sin(s)))}}var vi={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},Hh={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Gh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},Kp={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},Lb={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},Db={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Ub={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},wx={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...er,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},Nb={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},Fb={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var zb=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],xi=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,cn=(n,e,t,i)=>Math.round(xi(n,e,t,i)),Oi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,$p=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",tr=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,Jp=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function kb(n={}){return{ground:Oi(Gh,n?.ground,"stock"),sky:Oi(Kp,n?.sky,"stock"),color:tr(n?.color,"#f1ede5"),second:tr(n?.second,"#837d76"),reflection:cn(n?.reflection,0,100,65),window:Oi({none:1,panes:1,blinds:1},n?.window,"none"),drift:cn(n?.drift,0,100,30),mount:Oi(Lb,n?.mount,"none"),standColor:tr(n?.standColor,"#f3efe6"),height:cn(n?.height,5,120,42),copies:cn(n?.copies,1,7,1),stack:cn(n?.stack,1,12,1),float:cn(n?.float,0,100,0)}}function Ob(n={}){return{corner:cn(n?.corner,0,100,0),board:cn(n?.board,0,100,0),edge:Oi(Db,n?.edge,"paper"),ink:tr(n?.ink,"#be482a"),tail:tr(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:tr(n?.accent,"#dd442c"),boxColor:tr(n?.boxColor,"#21334c"),slide:cn(n?.slide,0,100,0)}}var Bb=[24,35,50,85,100];function Sx(n={},e=600){let t=n.camera,{tracks:i,...s}=kp(n);return{...s,keys:_x(n.keys),move:Oi(Nb,n.move,"in"),zoom:cn(n.zoom,55,300,100),focal:Bb.includes(n.focal)?n.focal:0,hand:cn(n.hand,0,100,0),follow:n.follow===!0,focusA:cn(n.focusA,0,e,0),focusB:cn(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:xi(t.yaw,-30,30,0),tilt:xi(t.tilt,-7,7,.6),zoom:xi(t.zoom,.4,10,1),x:xi(t.x,-3,3,0),y:xi(t.y,-3,3,0)}:null}}function Vb(n){return n&&typeof n=="object"?{x:xi(n.x,-4,4,0),y:xi(n.y,-4,4,0),yaw:xi(n.yaw,-40,40,0),tilt:xi(n.tilt,-9,9,0),zoom:xi(n.zoom,.1,42,1)}:null}function Hb(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of Jp(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...Sx(r,e)});return{...Sx(n,e),tracks:kp(n).tracks,kind:Oi(wx,n.kind,"spread"),page:cn(n.page,1,e,1),seconds:+xi(n.seconds,1,45,5).toFixed(3),light:cn(n.light,0,7,5),background:tr(n.background,"#000000"),join:Oi(Fb,n.join,"fade"),speed:cn(n.speed,40,220,100),slot:cn(n.slot,0,2,0),bank:[...s.values()],rate:cn(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?cn(n.bpm,40,240,120):0,beat:cn(n.beat,0,100,30),still:i&&typeof i=="object"?{at:xi(i.at,0,1,.5),start:xi(i.start,0,1440,0),length:xi(i.length,1,45,5),kind:Oi(wx,i.kind,""),page:cn(i.page,1,e,1),clock:xi(i.clock,0,1620,0),age:xi(i.age,0,45,0),book:xi(i.book,0,1,1),pose:Vb(i.pose)}:null,grade:{paper:Oi(vi,t.paper,""),finish:Oi(Hh,t.finish,""),binding:tr(t.binding,""),type:Oi(Wp,t.type,""),ground:Oi(Gh,t.ground,""),tint:tr(t.tint,""),scatter:xi(t.scatter,-1,100,-1)}}}function Gb(n={},e=600){return{fold:Oi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:cn(n.flex,0,100,50),crease:cn(n.crease,0,100,0),page:cn(n.page,1,e,1),shape:Oi(Ub,n.shape,"none"),x:cn(n.x,5,95,58),y:cn(n.y,5,95,48),size:cn(n.size,5,84,38),width:cn(n.width,35,100,100),height:cn(n.height,35,100,100),wing:cn(n.wing,0,95,0),art:$p(n.art),stencil:$p(n.stencil),paper:Oi(vi,n.paper,""),weight:n.weight?cn(n.weight,60,350,140):0}}function Tx(n={},e=600){return n=n||{},{...cx(n,e),stage:kb(n.stage),build:Ob(n.build),weight:cn(n.weight,60,350,140),finish:Oi(Hh,n.finish,"plain"),strength:cn(n.strength,0,100,80),wear:cn(n.wear,0,100,0),ribbon:cn(n.ribbon,0,e,0),ribbonColor:tr(n.ribbonColor,"#da3524"),media:Object.fromEntries(zb.map(t=>[t,$p(n.media?.[t])])),leaves:Jp(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>Gb(t,e)),repeat:n.repeat===!0,scenes:Jp(n.scenes,32).map(t=>Hb(t,e)),volume:cn(n.volume,0,100,50),fx:n.fx!==!1}}function Ax(n,e=140,t=vi.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:n.depth*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function Ex(n){return n.reduce((e,t)=>e+t.seconds,0)}function Cx(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Wh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:xi((t-e[i])/n[i].seconds,0,1,0)}}var Xl=class extends Error{constructor(){super(...arguments);ax(this,"name","PublicationError")}};var Rx={studio:1,soft:4,contrast:0},jp=[...Object.keys(er),"show","fan","ring","wave","tunnel","table","archive"],Wb=["case","studio","read","orbit",...jp];function Xb(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Tx(n.design,e),paper:typeof t=="string"&&Object.hasOwn(vi,t)?t:"silk",light:Object.hasOwn(Rx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:Wb.includes(o)?o:"case",...xx(n,e)}}function Mc(n,e,t){let i=Xb(n,t);return i.vellum=fx(e,i.vellum,t),i}function Br({view:n,start:e,light:t}){return{mode:n==="case"?"spine":jp.includes(n)?"orbit":n,page:e,look:Rx[t],one:!1,focus:"case",angle:jp.includes(n)?n:"spread"}}function qb({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Xl("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=hx(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function Yb(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var Xh;function Zb(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(Xh||(Xh=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{Xh=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),Xh)}function $b(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([Zb(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function Jb(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Ix(n){if(typeof document<"u"&&document.documentElement?.dataset?.edition==="sdvig"){let l=Hp(Mc);return l.standalone=!0,l.settings.view="case",l.settings.start=1,l}let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return Hp(Mc);if(!e&&!t)throw new Xl("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await Jb(t,s)),!r.ok)throw new Xl(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=qb(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Mc(o.settings,c,a),source:o.format==="sheets"?$b(i,o.versionId,o.count):Yb(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function Px(n){if(Vl(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=px(s.map(o=>o||{}),i.map(o=>t[o]));return Vl(r)?{...r,estimated:n.estimated}:{w:zr,h:1,estimated:!0}}function Lx({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var hi=["archive","tunnel","wave",...Object.keys(er)],Kb=2350,jb=2380,nr=n=>Math.min(1,Math.max(0,n)),wi=n=>Math.atan2(Math.sin(n),Math.cos(n)),Dx=(n,e)=>Math.max(3.99/e,5.68/n);function qh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function Be(n){let e=nr(n);return e*e*(3-2*e)}function Ux(n,e){let t=1-Be(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Nx(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=hi.map(m=>+(m===i)),f=h,d=!1;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(m,x=null){hi.indexOf(m)!==-1&&(d=!1,(m!==i||c!=="out")&&(t=e+t*(1-Be(u)),e=0),m!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=m,u===1&&(h=hi.map(p=>+(p===m)))),c!=="out"&&(l=!n),c="out",x&&(s=x.clock,e=x.age??0,t=0,r=m==="tunnel"?x.travel:0,l=x.moving),n&&(o=1,a=0))},seek(m){c!=="out"||o<1||u<1||!Number.isFinite(m)||(i==="wave"&&(s=m),i==="tunnel"&&(r=m))},gather(m=!1){d=!1,c=m?"closed":"book",n&&(o=0,a=m?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=hi.map(m=>+(m===i))},tick(m){if(d&&(m=0),c!=="closed"&&a>0?a=nr(a-m/1380):c!=="out"&&o>0?o=nr(o-m/1760):c==="closed"?a=nr(a+m/jb):c==="out"&&(o=nr(o+m/Kb)),u<1){u=nr(u+m/1450);let x=Be(u);h=f.map((g,p)=>g+(+(hi[p]===i)-g)*x)}return l&&o>0&&(s+=m/1e3,e+=m/1e3,r+=m/1e3*Be((h[1]-.7)/.3)*Be((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=hi.map(x=>+(x===i))),{expanded:o,clock:s,age:e+t*(1-Be(u)),travel:r,weights:h,shut:Be(a/.52),dark:Be((a-.67)/.33)}}}}function Fx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let m=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+m*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var Qp=["table","glass","fan","ring"],Yh=n=>n==="fan"||n==="ring",ql=n=>Qp.includes(n),zx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),em=(n,e)=>n-e*Math.round(n/e);function bc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var kx=n=>ql(n)||n==="show";function Ox(n,e,t){let i=nr(t),s=n.seam*.38,r=1-e.seam*.38,o=Be((i-s)/(r-s)),a=n.seam>0?1-Be(i/Math.max(.001,s)):Be((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],m=h==="yaw"||h==="tilt",x=f+(m?wi(d-f):d-f)*o,g=(n.seam?n:e)[h]-x;u[h]=x+(m?wi(g):g)*a}return i===0?{...n}:i===1?{...e}:u}function Bx(n,e,t){if(n<1||n>e)return 0;let i=Io(t,n),s=Mr(t,Mr(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Vx(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&Yh(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=Yh(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,m,x=1/0)=>{let g=d-h[f];if(g===0)return;let p=n?1:1-Math.exp(-o/m),_=n?g:Math.max(-x,Math.min(x,g*p));h[f]=Math.abs(g)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),m=f?em(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?m:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=m,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+m,r.scrubbing?36:122,d*.88):r.ringAt+=m),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,m=u?0:d?r.preview:+(r.close===h);c(f,"focus",m,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var Hx=[0,5,10,15,22,28,34,40];function Gx(n,e,t=null){t&&(e=t.pages[e].first),n=nr(n/40)*40;let i=(l,u)=>Be((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function Zh(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var Xx=["case","seam","reverse",...Qp,"show",...hi],qx={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},Yx={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Wx={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(qx).map(([n,e])=>[e,n]))};function Vr(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function ir(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Vr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function $h({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+qx[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&Xx.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let m=Vr(e,c,l);return m.length===1?e===1?h:h+"/spread/"+e:h+"/"+m.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function Zx(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(Wx,o)?Wx[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,b)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(b,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),m=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=l==="read"?!m&&(!!h||o==="page"||t):t,g=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&Xx.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?f(u.get("page")||"",e,1):d,one:x,look:g,focus:p,individual:u.get("view")==="pages"}}function tm(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var Yl=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function $x(n,e,t){let{across:i,down:s}=tm(e,t,n.axis);return Yl(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!Yl(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function Jx(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Kx(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function jx(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Yn=n=>document.getElementById(n),ga=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function Qx({fit:n,open:e,changed:t,close:i}){let s=Yn("thumbs"),r=Yn("gallery"),o=Yn("goto"),a=0,c,l,u=!1,h=0,f=1,d,m=()=>!s.hidden;function x(S,A,w){let M=ga("a",w);return M.href=$h(S,l.total,l.split),M.setAttribute("aria-label",A),M.title=A,M.onclick=C=>{C.ctrlKey||C.metaKey||C.shiftKey||C.altKey||(C.preventDefault(),f=S.page,t(f,u),e(S))},M}function g(){let S=innerWidth<610,A=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),w=S?u?4:2:Math.max(2,Math.floor((A+14)/(u?121:195))),M=Math.max(u?2:1,Math.min(u?20:12,Math.floor(A/(u?72:112)))),C=Math.min(M,Math.max(u?2:1,w-h*(u?2:1)));r.style.setProperty("--cols",C),Yn("fpMinus").disabled=h<=-2||C>=M,Yn("fpPlus").disabled=C<=(u?2:1)}function p(S,A=!0){f=Math.max(1,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let M of r.querySelectorAll(".current"))M.classList.remove("current");let w=Yn("leaf-"+f)?.closest(".fp-tile");if(w&&(w.classList.add("current"),A)){let M=w.getBoundingClientRect(),C=Yn("fpHead").getBoundingClientRect().height;s.scrollTop+=M.top-(s.clientHeight+C-M.height)/2}}function _(){let S=ga("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let A=++a,{total:w,pdf:M,split:C}=l,I=ir(w,u,C),D=new Set,k=new Set,U=new Set,V=new Map,se=innerWidth<=760?2:4,Y=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/w)));async function de(){for(;A===a&&U.size<se&&D.size;){let ne=D.values().next().value;if(D.delete(ne),!ne.isConnected||!k.has(ne)||U.has(ne))continue;let we=Number(ne.dataset.p),{ix:ee,pair:fe,right:B}=l.sourceLayer(C,we);U.add(ne);let z;try{let O=V.get(ee)||{users:0,ready:M.render(ee,fe?620:440)};O.users++,V.set(ee,O);let $;try{if({canvas:$}=await O.ready,A!==a||!k.has(ne))continue;z=n($,fe,B,Y)}finally{--O.users===0&&(V.delete(ee),$&&($.width=$.height=1))}let he=await dx(we,z,{source:M,fit:n,split:C,total:w},l.settings);A===a&&k.has(ne)?ne.replaceChildren(he):he.width=he.height=1}catch{z&&(z.width=z.height=1),A===a&&k.has(ne)&&(ne.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+we)}finally{U.delete(ne)}}}c=new IntersectionObserver(ne=>{if(A===a){for(let{target:we,isIntersecting:ee}of ne)if(ee)k.add(we),!U.has(we)&&!we.querySelector("canvas")&&D.add(we);else{k.delete(we),D.delete(we);let fe=we.querySelector("canvas");fe&&(fe.width=fe.height=1,we.replaceChildren(_()))}for(let we=U.size;we<se&&D.size;we++)de()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),Yn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Yn("fpCount").textContent=w+" \u0441\u0442\u0440.";for(let ne of[Yn("fpPages"),Yn("fpPairs")]){let we=u===(ne.id==="fpPages");ne.classList.toggle("on",we),ne.setAttribute("aria-pressed",we)}let xe=document.createDocumentFragment();for(let ne of I){let we=ne[0],ee=ne.length===1,fe=we===1||!!C?.rows,B=ga("article","fp-tile"),z=x({mode:"read",page:we,one:u},ee?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+we:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ne.join("\u2013"),"fp-image"),O=ga("div","fp-line");!u&&ee&&fe&&z.append(ga("span","fp-empty"));for(let he of ne){let _e=ga("span","fp-leaf");_e.id="leaf-"+he,_e.dataset.p=he,_e.append(_()),z.append(_e),c.observe(_e);let Ie=x({mode:"read",page:he,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+he,"fp-page");Ie.textContent=he,O.append(Ie)}!u&&ee&&!fe&&z.append(ga("span","fp-empty"));let $=x({mode:"studio",page:we},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ne.join("\u2013"),"fp-3d");$.textContent="3D",O.insertBefore($,O.children[1]||null),ee&&!u&&fe&&O.prepend($),B.append(z,O),xe.append(B)}r.append(xe),g(),s.scrollTop=0,p(f,S)}function b(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return Yn("fpPairs").onclick=()=>T(!1),Yn("fpPages").onclick=()=>T(!0),Yn("fpMinus").onclick=()=>{h--,g(),p(f)},Yn("fpPlus").onclick=()=>{h++,g(),p(f)},Yn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(1,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),Yn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;b(+S),o.value=S}},Yn("closethumbs").onclick=i,window.addEventListener("resize",()=>{m()&&g()}),{active:m,show(S,A=!1){m()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.max=S.total,s.hidden=!1,Yn("hud").inert=!0,Yn("scene").inert=!0,y(S.center),A?(o.focus(),o.select()):Yn("closethumbs").focus({preventScroll:!0})},hide(){m()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),Yn("hud").inert=!1,Yn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Dv=0,Bm=1,Uv=2;var Nu=1,Nv=2,wr=3,xs=0,fi=1,ln=2,so=0,wa=1,Vm=2,Hm=3,Gm=4,Fv=5,ko=100,zv=101,kv=102,Ov=103,Bv=104,Vv=200,Hv=201,Gv=202,Wv=203,bf=204,wf=205,Xv=206,qv=207,Yv=208,Zv=209,$v=210,Jv=211,Kv=212,jv=213,Qv=214,Xf=0,qf=1,Yf=2,Sa=3,Zf=4,$f=5,Jf=6,Kf=7,Wm=0,e1=1,t1=2,ro=0,n1=1,i1=2,s1=3,r1=4,o1=5,a1=6,c1=7;var Xm=300,Fa=301,za=302,jf=303,Qf=304,Fu=306,cr=1e3,br=1001,Oo=1002,Qi=1003,ed=1004;var ka=1005;var Bi=1006,Jc=1007;var $s=1008;var ur=1009,qm=1010,Ym=1011,Kc=1012,td=1013,Go=1014,hr=1015,Wo=1016,nd=1017,id=1018,jc=1020,Zm=35902,$m=35899,Jm=1021,Km=1022,ts=1023,kc=1026,Qc=1027,sd=1028,rd=1029,jm=1030,od=1031;var ad=1033,zu=33776,ku=33777,Ou=33778,Bu=33779,cd=35840,ld=35841,ud=35842,hd=35843,fd=36196,dd=37492,pd=37496,md=37808,gd=37809,xd=37810,vd=37811,yd=37812,_d=37813,Md=37814,bd=37815,wd=37816,Sd=37817,Td=37818,Ad=37819,Ed=37820,Cd=37821,Rd=36492,Id=36494,Pd=36495,Ld=36283,Dd=36284,Ud=36285,Nd=36286;var Ta=2300,Oc=2301,Mf=2302,Cm=2400,Rm=2401,Im=2402,l1=2500;var u1=3200,h1=3201;var Qm=0,f1=1,Ns="",Ln="srgb",Aa="srgb-linear",ou="linear",Cn="srgb";var Ma=7680;var Pm=519,d1=512,p1=513,m1=514,eg=515,g1=516,x1=517,v1=518,y1=519,Lm=35044,Oa=35048;var tg="300 es",ar=2e3,au=2001;var Zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ev=1234567,nu=Math.PI/180,Bc=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]+"-"+Ji[e&255]+Ji[e>>8&255]+"-"+Ji[e>>16&15|64]+Ji[e>>24&255]+"-"+Ji[t&63|128]+Ji[t>>8&255]+"-"+Ji[t>>16&255]+Ji[t>>24&255]+Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function ng(n,e){return(n%e+e)%e}function Qb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ew(n,e,t){return n!==e?(t-n)/(e-n):0}function iu(n,e,t){return(1-t)*n+t*e}function tw(n,e,t,i){return iu(n,e,1-Math.exp(-t*i))}function nw(n,e=1){return e-Math.abs(ng(n,e*2)-e)}function iw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ow(n,e){return n+Math.random()*(e-n)}function aw(n){return n*(.5-Math.random())}function cw(n){n!==void 0&&(ev=n);let e=ev+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lw(n){return n*nu}function uw(n){return n*Bc}function hw(n){return(n&n-1)===0&&n!==0}function fw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pw(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function as(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ba={DEG2RAD:nu,RAD2DEG:Bc,generateUUID:Xo,clamp:Qt,euclideanModulo:ng,mapLinear:Qb,inverseLerp:ew,lerp:iu,damp:tw,pingpong:nw,smoothstep:iw,smootherstep:sw,randInt:rw,randFloat:ow,randFloatSpread:aw,seededRandom:cw,degToRad:lw,radToDeg:uw,isPowerOfTwo:hw,ceilPowerOfTwo:fw,floorPowerOfTwo:dw,setQuaternionFromProperEuler:pw,normalize:as,denormalize:Fc},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,p*_);g=Math.sin(g*T)/b,a=Math.sin(a*T)/b}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nm.copy(this).projectOnVector(e),this.sub(nm)}reflect(e){return this.sub(nm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nm=new N,tv=new Nn,Gt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*b,r[3]=o*g+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*b,r[4]=l*g+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+m*b,r[5]=f*g+d*v+m*T,r[8]=f*p+d*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(im.makeScale(e,t)),this}rotate(e){return this.premultiply(im.makeRotation(-e)),this}translate(e,t){return this.premultiply(im.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},im=new Gt;function ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _1(){let n=cu("canvas");return n.style.display="block",n}var nv={};function Vc(n){n in nv||(nv[n]=!0,console.warn(n))}function M1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var iv=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sv=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mw(){let n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=zc(s.r),s.g=zc(s.g),s.b=zc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?ou:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:ou,toXYZ:iv,fromXYZ:sv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:Cn,toXYZ:iv,fromXYZ:sv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var dn=mw();function Yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wc,Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wc===void 0&&(wc=cu("canvas")),wc.width=e.width,wc.height=e.height;let s=wc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yr(t[i]/255)*255):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gw=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gw++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sm(s[o].image)):r.push(sm(s[o]))}else r=sm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xw=0,rm=new N,Fn=class n extends Zr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=br,s=br,r=Bi,o=$s,a=ts,c=ur,l=n.DEFAULT_ANISOTROPY,u=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=Xo(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rm).x}get height(){return this.source.getSize(rm).y}get depth(){return this.source.getSize(rm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Xm;Fn.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,b=(p+1)/2,T=(u+f)/4,S=(h+x)/4,A=(m+g)/4;return v>y&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this.w=Qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this.w=Qt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sf=class extends Zr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vs=class extends Sf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},lu=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tf=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,sr):sr.fromBufferAttribute(r,o),sr.applyMatrix4(e.matrixWorld),this.expandByPoint(sr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jh.copy(i.boundingBox)),Jh.applyMatrix4(e.matrixWorld),this.union(Jh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sr),sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zl),Kh.subVectors(this.max,Zl),Sc.subVectors(e.a,Zl),Tc.subVectors(e.b,Zl),Ac.subVectors(e.c,Zl),Po.subVectors(Tc,Sc),Lo.subVectors(Ac,Tc),xa.subVectors(Sc,Ac);let t=[0,-Po.z,Po.y,0,-Lo.z,Lo.y,0,-xa.z,xa.y,Po.z,0,-Po.x,Lo.z,0,-Lo.x,xa.z,0,-xa.x,-Po.y,Po.x,0,-Lo.y,Lo.x,0,-xa.y,xa.x,0];return!om(t,Sc,Tc,Ac,Kh)||(t=[1,0,0,0,1,0,0,0,1],!om(t,Sc,Tc,Ac,Kh))?!1:(jh.crossVectors(Po,Lo),t=[jh.x,jh.y,jh.z],om(t,Sc,Tc,Ac,Kh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hr=[new N,new N,new N,new N,new N,new N,new N,new N],sr=new N,Jh=new ys,Sc=new N,Tc=new N,Ac=new N,Po=new N,Lo=new N,xa=new N,Zl=new N,Kh=new N,jh=new N,va=new N;function om(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){va.fromArray(n,r);let a=s.x*Math.abs(va.x)+s.y*Math.abs(va.y)+s.z*Math.abs(va.z),c=e.dot(va),l=t.dot(va),u=i.dot(va);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vw=new ys,$l=new N,am=new N,lr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vw.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$l.subVectors(e,this.center);let t=$l.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($l,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(am.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($l.copy(e.center).add(am)),this.expandByPoint($l.copy(e.center).sub(am))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gr=new N,cm=new N,Qh=new N,Do=new N,lm=new N,ef=new N,um=new N,Vo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cm.copy(e).add(t).multiplyScalar(.5),Qh.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(cm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qh),a=Do.dot(this.direction),c=-Do.dot(Qh),l=Do.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cm).addScaledVector(Qh,f),d}intersectSphere(e,t){Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),s=Gr.dot(Gr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,s,r){lm.subVectors(t,e),ef.subVectors(i,e),um.crossVectors(lm,ef);let o=this.direction.dot(um),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Do.subVectors(this.origin,e);let c=a*this.direction.dot(ef.crossVectors(Do,ef));if(c<0)return null;let l=a*this.direction.dot(lm.cross(Do));if(l<0||c+l>o)return null;let u=-a*Do.dot(um);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ec.setFromMatrixColumn(e,0).length(),r=1/Ec.setFromMatrixColumn(e,1).length(),o=1/Ec.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yw,e,_w)}lookAt(e,t,i){let s=this.elements;return Ps.subVectors(e,t),Ps.lengthSq()===0&&(Ps.z=1),Ps.normalize(),Uo.crossVectors(i,Ps),Uo.lengthSq()===0&&(Math.abs(i.z)===1?Ps.x+=1e-4:Ps.z+=1e-4,Ps.normalize(),Uo.crossVectors(i,Ps)),Uo.normalize(),tf.crossVectors(Ps,Uo),s[0]=Uo.x,s[4]=tf.x,s[8]=Ps.x,s[1]=Uo.y,s[5]=tf.y,s[9]=Ps.y,s[2]=Uo.z,s[6]=tf.z,s[10]=Ps.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],b=i[15],T=s[0],S=s[4],A=s[8],w=s[12],M=s[1],C=s[5],I=s[9],D=s[13],k=s[2],U=s[6],V=s[10],se=s[14],Y=s[3],de=s[7],xe=s[11],ne=s[15];return r[0]=o*T+a*M+c*k+l*Y,r[4]=o*S+a*C+c*U+l*de,r[8]=o*A+a*I+c*V+l*xe,r[12]=o*w+a*D+c*se+l*ne,r[1]=u*T+h*M+f*k+d*Y,r[5]=u*S+h*C+f*U+d*de,r[9]=u*A+h*I+f*V+d*xe,r[13]=u*w+h*D+f*se+d*ne,r[2]=m*T+x*M+g*k+p*Y,r[6]=m*S+x*C+g*U+p*de,r[10]=m*A+x*I+g*V+p*xe,r[14]=m*w+x*D+g*se+p*ne,r[3]=_*T+v*M+y*k+b*Y,r[7]=_*S+v*C+y*U+b*de,r[11]=_*A+v*I+y*V+b*xe,r[15]=_*w+v*D+y*se+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,v=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,y=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,b=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,T=t*_+i*v+s*y+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*S,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*S,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=b*S,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*S,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,_=c*l,v=c*u,y=c*h,b=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+v)*S,s[9]=(g-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ec.set(s[0],s[1],s[2]).length(),o=Ec.set(s[4],s[5],s[6]).length(),a=Ec.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rr.copy(this);let l=1/r,u=1/o,h=1/a;return rr.elements[0]*=l,rr.elements[1]*=l,rr.elements[2]*=l,rr.elements[4]*=u,rr.elements[5]*=u,rr.elements[6]*=u,rr.elements[8]*=h,rr.elements[9]*=h,rr.elements[10]*=h,t.setFromRotationMatrix(rr),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ar,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===ar)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===au)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ar,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===ar)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===au)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ec=new N,rr=new Rt,yw=new N(0,0,0),_w=new N(1,1,1),Uo=new N,tf=new N,Ps=new N,rv=new Rt,ov=new Nn,es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ov.setFromEuler(this),this.setFromQuaternion(ov,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mw=0,av=new N,Cc=new Nn,Wr=new Rt,nf=new N,Jl=new N,bw=new N,ww=new Nn,cv=new N(1,0,0),lv=new N(0,1,0),uv=new N(0,0,1),hv={type:"added"},Sw={type:"removed"},Rc={type:"childadded",child:null},hm={type:"childremoved",child:null},Si=class n extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mw++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new es,i=new Nn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Gt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cc.setFromAxisAngle(e,t),this.quaternion.multiply(Cc),this}rotateOnWorldAxis(e,t){return Cc.setFromAxisAngle(e,t),this.quaternion.premultiply(Cc),this}rotateX(e){return this.rotateOnAxis(cv,e)}rotateY(e){return this.rotateOnAxis(lv,e)}rotateZ(e){return this.rotateOnAxis(uv,e)}translateOnAxis(e,t){return av.copy(e).applyQuaternion(this.quaternion),this.position.add(av.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cv,e)}translateY(e){return this.translateOnAxis(lv,e)}translateZ(e){return this.translateOnAxis(uv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nf.copy(e):nf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wr.lookAt(Jl,nf,this.up):Wr.lookAt(nf,Jl,this.up),this.quaternion.setFromRotationMatrix(Wr),s&&(Wr.extractRotation(s.matrixWorld),Cc.setFromRotationMatrix(Wr),this.quaternion.premultiply(Cc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hv),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sw),hm.child=e,this.dispatchEvent(hm),hm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hv),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,e,bw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,ww,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Si.DEFAULT_UP=new N(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var or=new N,Xr=new N,fm=new N,qr=new N,Ic=new N,Pc=new N,fv=new N,dm=new N,pm=new N,mm=new N,gm=new Yt,xm=new Yt,vm=new Yt,zo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),or.subVectors(e,t),s.cross(or);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){or.subVectors(s,t),Xr.subVectors(i,t),fm.subVectors(e,t);let o=or.dot(or),a=or.dot(Xr),c=or.dot(fm),l=Xr.dot(Xr),u=Xr.dot(fm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qr)===null?!1:qr.x>=0&&qr.y>=0&&qr.x+qr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qr.x),c.addScaledVector(o,qr.y),c.addScaledVector(a,qr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return gm.setScalar(0),xm.setScalar(0),vm.setScalar(0),gm.fromBufferAttribute(e,t),xm.fromBufferAttribute(e,i),vm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gm,r.x),o.addScaledVector(xm,r.y),o.addScaledVector(vm,r.z),o}static isFrontFacing(e,t,i,s){return or.subVectors(i,t),Xr.subVectors(e,t),or.cross(Xr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),Xr.subVectors(this.a,this.b),or.cross(Xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ic.subVectors(s,i),Pc.subVectors(r,i),dm.subVectors(e,i);let c=Ic.dot(dm),l=Pc.dot(dm);if(c<=0&&l<=0)return t.copy(i);pm.subVectors(e,s);let u=Ic.dot(pm),h=Pc.dot(pm);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ic,o);mm.subVectors(e,r);let d=Ic.dot(mm),m=Pc.dot(mm);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Pc,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return fv.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(fv,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ic,o).addScaledVector(Pc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},No={h:0,s:0,l:0},sf={h:0,s:0,l:0};function ym(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dn.workingColorSpace){return this.r=e,this.g=t,this.b=i,dn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dn.workingColorSpace){if(e=ng(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ym(o,r,e+1/3),this.g=ym(o,r,e),this.b=ym(o,r,e-1/3)}return dn.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=b1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=zc(e.r),this.g=zc(e.g),this.b=zc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return dn.workingToColorSpace(Ki.copy(this),e),Math.round(Qt(Ki.r*255,0,255))*65536+Math.round(Qt(Ki.g*255,0,255))*256+Math.round(Qt(Ki.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(Ki.copy(this),t);let i=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=Ln){dn.workingToColorSpace(Ki.copy(this),e);let t=Ki.r,i=Ki.g,s=Ki.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(No),this.setHSL(No.h+e,No.s+t,No.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(No),e.getHSL(sf);let i=iu(No.h,sf.h,t),s=iu(No.s,sf.s,t),r=iu(No.l,sf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new st;st.NAMES=b1;var Tw=0,$r=class extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=wa,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=wf,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wa&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bf&&(i.blendSrc=this.blendSrc),this.blendDst!==wf&&(i.blendDst=this.blendDst),this.blendEquation!==ko&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ma&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ma&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ma&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ea=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yi=new N,rf=new Ye,Aw=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Aw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lm,this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rf.fromBufferAttribute(this,t),rf.applyMatrix3(e),this.setXY(t,rf.x,rf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=as(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fc(t,this.array)),t}setX(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fc(t,this.array)),t}setY(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fc(t,this.array)),t}setW(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array),s=as(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array),s=as(s,this.array),r=as(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lm&&(e.usage=this.usage),e}};var uu=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hu=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ew=0,Zs=new Rt,_m=new Si,Lc=new N,Ls=new ys,Kl=new ys,Ni=new N,An=class n extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ew++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?hu:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zs.makeRotationFromQuaternion(e),this.applyMatrix4(Zs),this}rotateX(e){return Zs.makeRotationX(e),this.applyMatrix4(Zs),this}rotateY(e){return Zs.makeRotationY(e),this.applyMatrix4(Zs),this}rotateZ(e){return Zs.makeRotationZ(e),this.applyMatrix4(Zs),this}translate(e,t,i){return Zs.makeTranslation(e,t,i),this.applyMatrix4(Zs),this}scale(e,t,i){return Zs.makeScale(e,t,i),this.applyMatrix4(Zs),this}lookAt(e){return _m.lookAt(e),_m.updateMatrix(),this.applyMatrix4(_m.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lc).negate(),this.translate(Lc.x,Lc.y,Lc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ls.setFromBufferAttribute(r),this.morphTargetsRelative?(Ni.addVectors(this.boundingBox.min,Ls.min),this.boundingBox.expandByPoint(Ni),Ni.addVectors(this.boundingBox.max,Ls.max),this.boundingBox.expandByPoint(Ni)):(this.boundingBox.expandByPoint(Ls.min),this.boundingBox.expandByPoint(Ls.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Ls.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kl.setFromBufferAttribute(a),this.morphTargetsRelative?(Ni.addVectors(Ls.min,Kl.min),Ls.expandByPoint(Ni),Ni.addVectors(Ls.max,Kl.max),Ls.expandByPoint(Ni)):(Ls.expandByPoint(Kl.min),Ls.expandByPoint(Kl.max))}Ls.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ni));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ni.fromBufferAttribute(a,l),c&&(Lc.fromBufferAttribute(e,l),Ni.add(Lc)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new N,c[A]=new N;let l=new N,u=new N,h=new N,f=new Ye,d=new Ye,m=new Ye,x=new N,g=new N;function p(A,w,M){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[A].add(x),a[w].add(x),a[M].add(x),c[A].add(g),c[w].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,w=_.length;A<w;++A){let M=_[A],C=M.start,I=M.count;for(let D=C,k=C+I;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new N,y=new N,b=new N,T=new N;function S(A){b.fromBufferAttribute(s,A),T.copy(b);let w=a[A];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(T,w);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,w=_.length;A<w;++A){let M=_[A],C=M.start,I=M.count;for(let D=C,k=C+I;D<k;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dv=new Rt,ya=new Vo,of=new lr,pv=new N,af=new N,cf=new N,lf=new N,Mm=new N,uf=new N,mv=new N,hf=new N,Vt=class extends Si{constructor(e=new An,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Mm.fromBufferAttribute(h,e),o?uf.addScaledVector(Mm,u):uf.addScaledVector(Mm.sub(t),u))}t.add(uf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),of.copy(i.boundingSphere),of.applyMatrix4(r),ya.copy(e.ray).recast(e.near),!(of.containsPoint(ya.origin)===!1&&(ya.intersectSphere(of,pv)===null||ya.origin.distanceToSquared(pv)>(e.far-e.near)**2))&&(dv.copy(r).invert(),ya.copy(e.ray).applyMatrix4(dv),!(i.boundingBox!==null&&ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ya)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);s=ff(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=ff(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=y,S=y+1,A=y+2;s=ff(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=ff(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cw(n,e,t,i,s,r,o,a){let c;if(e.side===fi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===xs,a),c===null)return null;hf.copy(a),hf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(hf);return l<t.near||l>t.far?null:{distance:l,point:hf.clone(),object:n}}function ff(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,af),n.getVertexPosition(c,cf),n.getVertexPosition(l,lf);let u=Cw(n,e,t,i,af,cf,lf,mv);if(u){let h=new N;zo.getBarycoord(mv,af,cf,lf,h),s&&(u.uv=zo.getInterpolatedAttribute(s,a,c,l,h,new Ye)),r&&(u.uv1=zo.getInterpolatedAttribute(r,a,c,l,h,new Ye)),o&&(u.normal=zo.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};zo.getNormal(af,cf,lf,f.normal),u.face=f,u.barycoord=h}return u}var Ti=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function m(x,g,p,_,v,y,b,T,S,A,w){let M=y/S,C=b/A,I=y/2,D=b/2,k=T/2,U=S+1,V=A+1,se=0,Y=0,de=new N;for(let xe=0;xe<V;xe++){let ne=xe*C-D;for(let we=0;we<U;we++){let ee=we*M-I;de[x]=ee*_,de[g]=ne*v,de[p]=k,l.push(de.x,de.y,de.z),de[x]=0,de[g]=0,de[p]=T>0?1:-1,u.push(de.x,de.y,de.z),h.push(we/S),h.push(1-xe/A),se+=1}}for(let xe=0;xe<A;xe++)for(let ne=0;ne<S;ne++){let we=f+ne+U*xe,ee=f+ne+U*(xe+1),fe=f+(ne+1)+U*(xe+1),B=f+(ne+1)+U*xe;c.push(we,ee,B),c.push(ee,fe,B),Y+=6}a.addGroup(d,Y,w),d+=Y,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ns(n){let e={};for(let t=0;t<n.length;t++){let i=Va(n[t]);for(let s in i)e[s]=i[s]}return e}function Rw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dn.workingColorSpace}var Fd={clone:Va,merge:ns},Iw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iw,this.fragmentShader=Pw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Va(e.uniforms),this.uniformsGroups=Rw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fu=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fo=new N,gv=new Ye,xv=new Ye,Qn=class extends fu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z),Fo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z)}getViewSize(e,t){return this.getViewBounds(e,gv,xv),t.subVectors(xv,gv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dc=-90,Uc=1,Af=class extends Si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Dc,Uc,e,t);s.layers=this.layers,this.add(s);let r=new Qn(Dc,Uc,e,t);r.layers=this.layers,this.add(r);let o=new Qn(Dc,Uc,e,t);o.layers=this.layers,this.add(o);let a=new Qn(Dc,Uc,e,t);a.layers=this.layers,this.add(a);let c=new Qn(Dc,Uc,e,t);c.layers=this.layers,this.add(c);let l=new Qn(Dc,Uc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ar)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===au)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},du=class extends Fn{constructor(e=[],t=Fa,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ef=class extends vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new du(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:so});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===$s&&(t.minFilter=Bi),new Af(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vn=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lw={type:"move"},Wc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lw)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var cs=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jr=class extends Fn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Qi,u=Qi,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xc=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nc=new Rt,vv=new Rt,df=[],yv=new ys,Dw=new Rt,jl=new Vt,Ql=new lr,pu=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nc),yv.copy(e.boundingBox).applyMatrix4(Nc),this.boundingBox.union(yv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nc),Ql.copy(e.boundingSphere).applyMatrix4(Nc),this.boundingSphere.union(Ql)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jl.geometry=this.geometry,jl.material=this.material,jl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(i),e.ray.intersectsSphere(Ql)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nc),vv.multiplyMatrices(i,Nc),jl.matrixWorld=vv,jl.raycast(e,df);for(let o=0,a=df.length;o<a;o++){let c=df[o];c.instanceId=r,c.object=this,t.push(c)}df.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,sd,hr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bm=new N,Uw=new N,Nw=new Gt,ji=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=bm.subVectors(i,t).cross(Uw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(bm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nw.getNormalMatrix(e),s=this.coplanarPoint(bm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_a=new lr,Fw=new Ye(.5,.5),pf=new N,qc=class{constructor(e=new ji,t=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ar,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-m,b-_).normalize(),s[1].setComponents(l+o,d+u,p+m,b+_).normalize(),s[2].setComponents(l+a,d+h,p+x,b+v).normalize(),s[3].setComponents(l-a,d-h,p-x,b-v).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,p-g,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-g,b-y).normalize(),t===ar)s[5].setComponents(l+c,d+f,p+g,b+y).normalize();else if(t===au)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_a)}intersectsSprite(e){_a.center.set(0,0,0);let t=Fw.distanceTo(e.center);return _a.radius=.7071067811865476+t,_a.applyMatrix4(e.matrixWorld),this.intersectsSphere(_a)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pf.x=s.normal.x>0?e.max.x:e.min.x,pf.y=s.normal.y>0?e.max.y:e.min.y,pf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yc=class extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cf=new N,Rf=new N,_v=new Rt,eu=new Vo,mf=new lr,wm=new N,Mv=new N,If=class extends Si{constructor(e=new An,t=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cf.fromBufferAttribute(t,s-1),Rf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cf.distanceTo(Rf);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mf.copy(i.boundingSphere),mf.applyMatrix4(s),mf.radius+=r,e.ray.intersectsSphere(mf)===!1)return;_v.copy(s).invert(),eu.copy(e.ray).applyMatrix4(_v);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=u.getX(x),_=u.getX(x+1),v=gf(this,e,eu,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=gf(this,e,eu,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=gf(this,e,eu,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=gf(this,e,eu,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gf(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Cf.fromBufferAttribute(a,s),Rf.fromBufferAttribute(a,r),t.distanceSqToSegment(Cf,Rf,wm,Mv)>i)return;wm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wm);if(!(l<e.near||l>e.far))return{distance:l,point:Mv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var bv=new N,wv=new N,mu=class extends If{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bv.fromBufferAttribute(t,s),wv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bv.distanceTo(wv);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends Fn{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ds=class extends Fn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ra=class extends Fn{constructor(e,t,i=Go,s,r,o,a=Qi,c=Qi,l,u=kc,h=1){if(u!==kc&&u!==Qc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gu=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xu=class n extends An{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new en(o,3)),this.setAttribute("normal",new en(a,3)),this.setAttribute("uv",new en(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ia=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(d,2));function _(){let y=new N,b=new N,T=0,S=(t-e)/i;for(let A=0;A<=r;A++){let w=[],M=A/r,C=M*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,k=D*c+a,U=Math.sin(k),V=Math.cos(k);b.x=C*U,b.y=-M*i+g,b.z=C*V,h.push(b.x,b.y,b.z),y.set(U,S,V).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),w.push(m++)}x.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let M=x[w][A],C=x[w+1][A],I=x[w+1][A+1],D=x[w][A+1];(e>0||w!==0)&&(u.push(M,C,D),T+=3),(t>0||w!==r-1)&&(u.push(C,I,D),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let b=m,T=new Ye,S=new N,A=0,w=y===!0?e:t,M=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let I=0;I<=s;I++){let k=I/s*c+a,U=Math.cos(k),V=Math.sin(k);S.x=w*V,S.y=g*M,S.z=w*U,h.push(S.x,S.y,S.z),f.push(0,M,0),T.x=U*.5+.5,T.y=V*.5*M+.5,d.push(T.x,T.y),m++}for(let I=0;I<s;I++){let D=b+I,k=C+I;y===!0?u.push(k,k+1,D):u.push(k+1,k,D),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Us=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ye:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new Rt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zc=class extends Us{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pf=class extends Zc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var xf=new N,Sm=new rg,Tm=new rg,Am=new rg,ls=class extends Us{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(xf.subVectors(s[0],s[1]).add(s[0]),l=xf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Sm.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),Tm.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Am.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Sm.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Tm.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Am.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Sm.calc(c),Tm.calc(c),Am.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sv(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function zw(n,e){let t=1-n;return t*t*e}function kw(n,e){return 2*(1-n)*n*e}function Ow(n,e){return n*n*e}function su(n,e,t,i){return zw(n,e)+kw(n,t)+Ow(n,i)}function Bw(n,e){let t=1-n;return t*t*t*e}function Vw(n,e){let t=1-n;return 3*t*t*n*e}function Hw(n,e){return 3*(1-n)*n*n*e}function Gw(n,e){return n*n*n*e}function ru(n,e,t,i,s){return Bw(n,e)+Vw(n,t)+Hw(n,i)+Gw(n,s)}var vu=class extends Us{constructor(e=new Ye,t=new Ye,i=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ru(e,s.x,r.x,o.x,a.x),ru(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lf=class extends Us{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ru(e,s.x,r.x,o.x,a.x),ru(e,s.y,r.y,o.y,a.y),ru(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends Us{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Df=class extends Us{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends Us{constructor(e=new Ye,t=new Ye,i=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(su(e,s.x,r.x,o.x),su(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends Us{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(su(e,s.x,r.x,o.x),su(e,s.y,r.y,o.y),su(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends Us{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Sv(a,c.x,l.x,u.x,h.x),Sv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},Uf=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:ls,CubicBezierCurve:vu,CubicBezierCurve3:Lf,EllipseCurve:Zc,LineCurve:yu,LineCurve3:Df,QuadraticBezierCurve:_u,QuadraticBezierCurve3:Mu,SplineCurve:bu}),Nf=class extends Us{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Uf[s.type]().fromJSON(s))}return this}},wu=class extends Nf{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yu(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _u(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new vu(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Zc(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class extends wu{constructor(e){super(e),this.uuid=Xo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wu().fromJSON(s))}return this}};function Ww(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=w1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=$w(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Su(r,o,t,a,c,l,0),o}function w1(n,e,t,i,s){let r;if(s===oS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Tv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Tv(o/i|0,n[o],n[o+1],r);return r&&$c(r,r.next)&&(Au(r),r=r.next),r}function Pa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($c(t,t.next)||Zn(t.prev,t,t.next)===0)){if(Au(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Su(n,e,t,i,s,r,o){if(!n)return;!o&&r&&eS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?qw(n,i,s,r):Xw(n)){e.push(c.i,n.i,l.i),Au(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Yw(Pa(n),e),Su(n,e,t,i,s,r,2)):o===2&&Zw(n,e,t,i,s,r):Su(Pa(n),e,t,i,s,r,1);break}}}function Xw(n){let e=n.prev,t=n,i=n.next;if(Zn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&tu(s,a,r,c,o,l,m.x,m.y)&&Zn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qw(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Zn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=Dm(d,m,e,t,i),_=Dm(x,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&tu(a,u,c,h,l,f,v.x,v.y)&&Zn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&tu(a,u,c,h,l,f,y.x,y.y)&&Zn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&tu(a,u,c,h,l,f,v.x,v.y)&&Zn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&tu(a,u,c,h,l,f,y.x,y.y)&&Zn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yw(n,e){let t=n;do{let i=t.prev,s=t.next.next;!$c(i,s)&&T1(i,t,t.next,s)&&Tu(i,s)&&Tu(s,i)&&(e.push(i.i,t.i,s.i),Au(t),Au(t.next),t=n=s),t=t.next}while(t!==n);return Pa(t)}function Zw(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iS(o,a)){let c=A1(o,a);o=Pa(o,o.next),c=Pa(c,c.next),Su(o,e,t,i,s,r,0),Su(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $w(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=w1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(nS(l))}s.sort(Jw);for(let r=0;r<s.length;r++)t=Kw(s[r],t);return t}function Jw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kw(n,e){let t=jw(n,e);if(!t)return e;let i=A1(t,n);return Pa(i,i.next),Pa(t,t.next)}function jw(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if($c(n,t))return t;do{if($c(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&S1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Tu(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Qw(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Qw(n,e){return Zn(n.prev,n,e.prev)<0&&Zn(e.next,n,n.next)<0}function eS(n,e,t,i){let s=n;do s.z===0&&(s.z=Dm(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tS(s)}function tS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Dm(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function S1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function tu(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&S1(n,e,t,i,s,r,o,a)}function iS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sS(n,e)&&(Tu(n,e)&&Tu(e,n)&&rS(n,e)&&(Zn(n.prev,n,e.prev)||Zn(n,e.prev,e))||$c(n,e)&&Zn(n.prev,n,n.next)>0&&Zn(e.prev,e,e.next)>0)}function Zn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $c(n,e){return n.x===e.x&&n.y===e.y}function T1(n,e,t,i){let s=yf(Zn(n,e,t)),r=yf(Zn(n,e,i)),o=yf(Zn(t,i,n)),a=yf(Zn(t,i,e));return!!(s!==r&&o!==a||s===0&&vf(n,t,e)||r===0&&vf(n,i,e)||o===0&&vf(t,n,i)||a===0&&vf(t,e,i))}function vf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yf(n){return n>0?1:n<0?-1:0}function sS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&T1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Tu(n,e){return Zn(n.prev,n,n.next)<0?Zn(n,e,n.next)>=0&&Zn(n,n.prev,e)>=0:Zn(n,e,n.prev)<0||Zn(n,n.next,e)<0}function rS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A1(n,e){let t=Um(n.i,n.x,n.y),i=Um(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tv(n,e,t,i){let s=Um(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Au(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Um(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nm=class{static triangulate(e,t,i=2){return Ww(e,t,i)}},ba=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Av(e),Ev(i,e);let o=e.length;t.forEach(Av);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ev(i,t[c]);let a=Nm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Av(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ev(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var La=class n extends An{constructor(e=new Ho([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new en(s,3)),this.setAttribute("uv",new en(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:aS,v,y=!1,b,T,S,A;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,b=p.computeFrenetFrames(u,!1),T=new N,S=new N,A=new N),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(l),M=w.shape,C=w.holes;if(!ba.isClockWise(M)){M=M.reverse();for(let Me=0,be=C.length;Me<be;Me++){let ge=C[Me];ba.isClockWise(ge)&&(C[Me]=ge.reverse())}}function D(Me){let ge=10000000000000001e-36,ae=Me[0];for(let Ne=1;Ne<=Me.length;Ne++){let Te=Ne%Me.length,ze=Me[Te],yt=ze.x-ae.x,mt=ze.y-ae.y,P=yt*yt+mt*mt,R=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ae.x),Math.abs(ae.y)),K=ge*R*R;if(P<=K){Me.splice(Te,1),Ne--;continue}ae=ze}}D(M),C.forEach(D);let k=C.length,U=M;for(let Me=0;Me<k;Me++){let be=C[Me];M=M.concat(be)}function V(Me,be,ge){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(be,ge)}let se=M.length;function Y(Me,be,ge){let ae,Ne,Te,ze=Me.x-be.x,yt=Me.y-be.y,mt=ge.x-Me.x,P=ge.y-Me.y,R=ze*ze+yt*yt,K=ze*P-yt*mt;if(Math.abs(K)>Number.EPSILON){let le=Math.sqrt(R),Ce=Math.sqrt(mt*mt+P*P),pe=be.x-yt/le,at=be.y+ze/le,Xe=ge.x-P/Ce,ot=ge.y+mt/Ce,je=((Xe-pe)*P-(ot-at)*mt)/(ze*P-yt*mt);ae=pe+ze*je-Me.x,Ne=at+yt*je-Me.y;let De=ae*ae+Ne*Ne;if(De<=2)return new Ye(ae,Ne);Te=Math.sqrt(De/2)}else{let le=!1;ze>Number.EPSILON?mt>Number.EPSILON&&(le=!0):ze<-Number.EPSILON?mt<-Number.EPSILON&&(le=!0):Math.sign(yt)===Math.sign(P)&&(le=!0),le?(ae=-yt,Ne=ze,Te=Math.sqrt(R)):(ae=ze,Ne=yt,Te=Math.sqrt(R/2))}return new Ye(ae/Te,Ne/Te)}let de=[];for(let Me=0,be=U.length,ge=be-1,ae=Me+1;Me<be;Me++,ge++,ae++)ge===be&&(ge=0),ae===be&&(ae=0),de[Me]=Y(U[Me],U[ge],U[ae]);let xe=[],ne,we=de.concat();for(let Me=0,be=k;Me<be;Me++){let ge=C[Me];ne=[];for(let ae=0,Ne=ge.length,Te=Ne-1,ze=ae+1;ae<Ne;ae++,Te++,ze++)Te===Ne&&(Te=0),ze===Ne&&(ze=0),ne[ae]=Y(ge[ae],ge[Te],ge[ze]);xe.push(ne),we=we.concat(ne)}let ee;if(g===0)ee=ba.triangulateShape(U,C);else{let Me=[],be=[];for(let ge=0;ge<g;ge++){let ae=ge/g,Ne=d*Math.cos(ae*Math.PI/2),Te=m*Math.sin(ae*Math.PI/2)+x;for(let ze=0,yt=U.length;ze<yt;ze++){let mt=V(U[ze],de[ze],Te);he(mt.x,mt.y,-Ne),ae===0&&Me.push(mt)}for(let ze=0,yt=k;ze<yt;ze++){let mt=C[ze];ne=xe[ze];let P=[];for(let R=0,K=mt.length;R<K;R++){let le=V(mt[R],ne[R],Te);he(le.x,le.y,-Ne),ae===0&&P.push(le)}ae===0&&be.push(P)}}ee=ba.triangulateShape(Me,be)}let fe=ee.length,B=m+x;for(let Me=0;Me<se;Me++){let be=f?V(M[Me],we[Me],B):M[Me];y?(S.copy(b.normals[0]).multiplyScalar(be.x),T.copy(b.binormals[0]).multiplyScalar(be.y),A.copy(v[0]).add(S).add(T),he(A.x,A.y,A.z)):he(be.x,be.y,0)}for(let Me=1;Me<=u;Me++)for(let be=0;be<se;be++){let ge=f?V(M[be],we[be],B):M[be];y?(S.copy(b.normals[Me]).multiplyScalar(ge.x),T.copy(b.binormals[Me]).multiplyScalar(ge.y),A.copy(v[Me]).add(S).add(T),he(A.x,A.y,A.z)):he(ge.x,ge.y,h/u*Me)}for(let Me=g-1;Me>=0;Me--){let be=Me/g,ge=d*Math.cos(be*Math.PI/2),ae=m*Math.sin(be*Math.PI/2)+x;for(let Ne=0,Te=U.length;Ne<Te;Ne++){let ze=V(U[Ne],de[Ne],ae);he(ze.x,ze.y,h+ge)}for(let Ne=0,Te=C.length;Ne<Te;Ne++){let ze=C[Ne];ne=xe[Ne];for(let yt=0,mt=ze.length;yt<mt;yt++){let P=V(ze[yt],ne[yt],ae);y?he(P.x,P.y+v[u-1].y,v[u-1].x+ge):he(P.x,P.y,h+ge)}}}z(),O();function z(){let Me=s.length/3;if(f){let be=0,ge=se*be;for(let ae=0;ae<fe;ae++){let Ne=ee[ae];_e(Ne[2]+ge,Ne[1]+ge,Ne[0]+ge)}be=u+g*2,ge=se*be;for(let ae=0;ae<fe;ae++){let Ne=ee[ae];_e(Ne[0]+ge,Ne[1]+ge,Ne[2]+ge)}}else{for(let be=0;be<fe;be++){let ge=ee[be];_e(ge[2],ge[1],ge[0])}for(let be=0;be<fe;be++){let ge=ee[be];_e(ge[0]+se*u,ge[1]+se*u,ge[2]+se*u)}}i.addGroup(Me,s.length/3-Me,0)}function O(){let Me=s.length/3,be=0;$(U,be),be+=U.length;for(let ge=0,ae=C.length;ge<ae;ge++){let Ne=C[ge];$(Ne,be),be+=Ne.length}i.addGroup(Me,s.length/3-Me,1)}function $(Me,be){let ge=Me.length;for(;--ge>=0;){let ae=ge,Ne=ge-1;Ne<0&&(Ne=Me.length-1);for(let Te=0,ze=u+g*2;Te<ze;Te++){let yt=se*Te,mt=se*(Te+1),P=be+ae+yt,R=be+Ne+yt,K=be+Ne+mt,le=be+ae+mt;Ie(P,R,K,le)}}}function he(Me,be,ge){c.push(Me),c.push(be),c.push(ge)}function _e(Me,be,ge){Je(Me),Je(be),Je(ge);let ae=s.length/3,Ne=_.generateTopUV(i,s,ae-3,ae-2,ae-1);L(Ne[0]),L(Ne[1]),L(Ne[2])}function Ie(Me,be,ge,ae){Je(Me),Je(be),Je(ae),Je(be),Je(ge),Je(ae);let Ne=s.length/3,Te=_.generateSideWallUV(i,s,Ne-6,Ne-3,Ne-2,Ne-1);L(Te[0]),L(Te[1]),L(Te[3]),L(Te[1]),L(Te[2]),L(Te[3])}function Je(Me){s.push(c[Me*3+0]),s.push(c[Me*3+1]),s.push(c[Me*3+2])}function L(Me){r.push(Me.x),r.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return cS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uf[s.type]().fromJSON(s)),new n(i,e.options)}},aS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Ye(r,o),new Ye(a,c),new Ye(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ye(o,1-c),new Ye(l,1-h),new Ye(f,1-m),new Ye(x,1-p)]:[new Ye(a,1-c),new Ye(u,1-h),new Ye(d,1-m),new Ye(g,1-p)]}};function cS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Eu=class n extends An{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new N,m=new Ye;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,v=_,y=_+i+1,b=_+i+2,T=_+1;a.push(v,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(l,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cu=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let T=b/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],b=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ru=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kr=class n extends An{constructor(e=new Mu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Ye,u=new N,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),p()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,A=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+A*b.x,c.y=w*y.y+A*b.y,c.z=w*y.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,A=(s+1)*(v-1)+y;m.push(b,T,A),m.push(T,S,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Uf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var un=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qm,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Iu=class extends un{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ff=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zf=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _f(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Cv(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function E1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Da=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kf=class extends Da{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cm,endingEnd:Cm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rm:r=e,a=2*t-i;break;case Im:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rm:o=e,c=2*i-t;break;case Im:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+_*o[l+b]+v*o[c+b]+y*o[h+b];return r}},Of=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Bf=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_f(t,this.TimeBufferType),this.values=_f(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_f(e.times,Array),values:_f(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case Oc:t=this.InterpolantFactoryMethodLinear;break;case Mf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&lS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_s.prototype.ValueTypeName="";_s.prototype.TimeBufferType=Float32Array;_s.prototype.ValueBufferType=Float32Array;_s.prototype.DefaultInterpolation=Oc;var jr=class extends _s{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ta;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pu=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}};Pu.prototype.ValueTypeName="color";var Qr=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}};Qr.prototype.ValueTypeName="number";var Vf=class extends Da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vf(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends _s{constructor(e,t,i){super(e,t,i)}};to.prototype.ValueTypeName="string";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=Ta;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}};no.prototype.ValueTypeName="vector";var Lu=class{constructor(e="",t=-1,i=[],s=l1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Xo(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(fS(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(_s.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=uS(c);c=Cv(c,1,u),l=Cv(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];E1(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Qr(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(no,d+".position",f,"pos",s),i(eo,d+".quaternion",f,"rot",s),i(no,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qr;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return Pu;case"quaternion":return eo;case"bool":case"boolean":return jr;case"string":return to}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function fS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hS(n.type);if(n.times===void 0){let t=[],i=[];E1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Hf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},C1=new Hf,Gf=class{constructor(e){this.manager=e!==void 0?e:C1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Du=class extends Si{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends Du{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Em=new Rt,Rv=new N,Iv=new N,Fm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ur,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rv),Iv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iv),t.updateMatrixWorld(),Em.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Em,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Na=class extends fu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zm=class extends Fm{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new zm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wf=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var og="\\[\\]\\.:\\/",dS=new RegExp("["+og+"]","g"),ag="[^"+og+"]",pS="[^"+og.replace("\\.","")+"]",mS=/((?:WC+[\/:])*)/.source.replace("WC",ag),gS=/(WCOD+)?/.source.replace("WCOD",pS),xS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ag),vS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ag),yS=new RegExp("^"+mS+gS+xS+vS+"$"),_S=["material","materials","bones","map"],km=class{constructor(e,t,i){let s=i||Tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dS,"")}static parseTrackName(e){let t=yS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_S.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=km;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uI=new Float32Array(1);var Pv=new Rt,Uu=class{constructor(e,t,i=0,s=1/0){this.ray=new Vo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pv),this}intersectObject(e,t=!0,i=[]){return Om(e,this,i,t),i.sort(Lv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Om(e[s],this,i,t);return i.sort(Lv),i}};function Lv(n,e){return n.distance-e.distance}function Om(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Om(r[o],e,t,!0)}}function cg(n,e,t,i){let s=MS(i);switch(t){case Jm:return n*e;case sd:return n*e/s.components*s.byteLength;case rd:return n*e/s.components*s.byteLength;case jm:return n*e*2/s.components*s.byteLength;case od:return n*e*2/s.components*s.byteLength;case Km:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case ad:return n*e*4/s.components*s.byteLength;case zu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ld:case hd:return Math.max(n,16)*Math.max(e,8)/4;case cd:case ud:return Math.max(n,8)*Math.max(e,8)/2;case fd:case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rd:case Id:case Pd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ld:case Dd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ud:case Nd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function MS(n){switch(n){case ur:case qm:return{byteLength:1,components:1};case Kc:case Ym:case Wo:return{byteLength:2,components:1};case nd:case id:return{byteLength:2,components:4};case Go:case td:case hr:return{byteLength:4,components:1};case Zm:case $m:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function j1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ES(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var CS=`#ifdef USE_ALPHAHASH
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
material.diffuseColor = diffuseColor.rgb;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w2=`BlinnPhongMaterial material;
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
#endif`,bT=`#ifdef USE_TRANSMISSION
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
#endif`,wT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,$t={alphahash_fragment:CS,alphahash_pars_fragment:RS,alphamap_fragment:IS,alphamap_pars_fragment:PS,alphatest_fragment:LS,alphatest_pars_fragment:DS,aomap_fragment:US,aomap_pars_fragment:NS,batching_pars_vertex:FS,batching_vertex:zS,begin_vertex:kS,beginnormal_vertex:OS,bsdfs:BS,iridescence_fragment:VS,bumpmap_pars_fragment:HS,clipping_planes_fragment:GS,clipping_planes_pars_fragment:WS,clipping_planes_pars_vertex:XS,clipping_planes_vertex:qS,color_fragment:YS,color_pars_fragment:ZS,color_pars_vertex:$S,color_vertex:JS,common:KS,cube_uv_reflection_fragment:jS,defaultnormal_vertex:QS,displacementmap_pars_vertex:e2,displacementmap_vertex:t2,emissivemap_fragment:n2,emissivemap_pars_fragment:i2,colorspace_fragment:s2,colorspace_pars_fragment:r2,envmap_fragment:o2,envmap_common_pars_fragment:a2,envmap_pars_fragment:c2,envmap_pars_vertex:l2,envmap_physical_pars_fragment:_2,envmap_vertex:u2,fog_vertex:h2,fog_pars_vertex:f2,fog_fragment:d2,fog_pars_fragment:p2,gradientmap_pars_fragment:m2,lightmap_pars_fragment:g2,lights_lambert_fragment:x2,lights_lambert_pars_fragment:v2,lights_pars_begin:y2,lights_toon_fragment:M2,lights_toon_pars_fragment:b2,lights_phong_fragment:w2,lights_phong_pars_fragment:S2,lights_physical_fragment:T2,lights_physical_pars_fragment:A2,lights_fragment_begin:E2,lights_fragment_maps:C2,lights_fragment_end:R2,logdepthbuf_fragment:I2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:L2,logdepthbuf_vertex:D2,map_fragment:U2,map_pars_fragment:N2,map_particle_fragment:F2,map_particle_pars_fragment:z2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:O2,morphinstance_vertex:B2,morphcolor_vertex:V2,morphnormal_vertex:H2,morphtarget_pars_vertex:G2,morphtarget_vertex:W2,normal_fragment_begin:X2,normal_fragment_maps:q2,normal_pars_fragment:Y2,normal_pars_vertex:Z2,normal_vertex:$2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:K2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:Q2,iridescence_pars_fragment:eT,opaque_fragment:tT,packing:nT,premultiplied_alpha_fragment:iT,project_vertex:sT,dithering_fragment:rT,dithering_pars_fragment:oT,roughnessmap_fragment:aT,roughnessmap_pars_fragment:cT,shadowmap_pars_fragment:lT,shadowmap_pars_vertex:uT,shadowmap_vertex:hT,shadowmask_pars_fragment:fT,skinbase_vertex:dT,skinning_pars_vertex:pT,skinning_vertex:mT,skinnormal_vertex:gT,specularmap_fragment:xT,specularmap_pars_fragment:vT,tonemapping_fragment:yT,tonemapping_pars_fragment:_T,transmission_fragment:MT,transmission_pars_fragment:bT,uv_pars_fragment:wT,uv_pars_vertex:ST,uv_vertex:TT,worldpos_vertex:AT,background_vert:ET,background_frag:CT,backgroundCube_vert:RT,backgroundCube_frag:IT,cube_vert:PT,cube_frag:LT,depth_vert:DT,depth_frag:UT,distanceRGBA_vert:NT,distanceRGBA_frag:FT,equirect_vert:zT,equirect_frag:kT,linedashed_vert:OT,linedashed_frag:BT,meshbasic_vert:VT,meshbasic_frag:HT,meshlambert_vert:GT,meshlambert_frag:WT,meshmatcap_vert:XT,meshmatcap_frag:qT,meshnormal_vert:YT,meshnormal_frag:ZT,meshphong_vert:$T,meshphong_frag:JT,meshphysical_vert:KT,meshphysical_frag:jT,meshtoon_vert:QT,meshtoon_frag:eA,points_vert:tA,points_frag:nA,shadow_vert:iA,shadow_frag:sA,sprite_vert:rA,sprite_frag:oA},ut={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Sr={basic:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ns([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ns([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ns([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ns([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ns([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ns([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ns([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ns([ut.lights,ut.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Sr.physical={uniforms:ns([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var zd={r:0,b:0,g:0},Ha=new es,aA=new Rt;function cA(n,e,t,i,s,r,o){let a=new st(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,b=m(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===Fu)?(u===void 0&&(u=new Vt(new Ti(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Va(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ha.copy(y.backgroundRotation),Ha.x*=-1,Ha.y*=-1,Ha.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ha.y*=-1,Ha.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aA.makeRotationFromEuler(Ha)),u.material.toneMapped=dn.getTransfer(b.colorSpace)!==Cn,(h!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Vt(new bn(2,2),new $n({name:"BackgroundMaterial",uniforms:Va(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dn.getTransfer(b.colorSpace)!==Cn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(zd,sg(n)),i.buffers.color.setClear(zd.r,zd.g,zd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function lA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,I,D,k){let U=!1,V=h(D,I,C);r!==V&&(r=V,l(r.object)),U=d(M,D,I,k),U&&m(M,D,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(M,C,I,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,C,I){let D=I.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let V=U[D];return V===void 0&&(V=f(c()),U[D]=V),V}function f(M){let C=[],I=[],D=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,C,I,D){let k=r.attributes,U=C.attributes,V=0,se=I.getAttributes();for(let Y in se)if(se[Y].location>=0){let xe=k[Y],ne=U[Y];if(ne===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),xe===void 0||xe.attribute!==ne||ne&&xe.data!==ne.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(M,C,I,D){let k={},U=C.attributes,V=0,se=I.getAttributes();for(let Y in se)if(se[Y].location>=0){let xe=U[Y];xe===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));let ne={};ne.attribute=xe,xe&&xe.data&&(ne.data=xe.data),k[Y]=ne,V++}r.attributes=k,r.attributesNum=V,r.index=D}function x(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let I=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;I[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),k[M]!==C&&(n.vertexAttribDivisor(M,C),k[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==M[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(M,C,I,D,k,U,V){V===!0?n.vertexAttribIPointer(M,C,I,k,U):n.vertexAttribPointer(M,C,I,D,k,U)}function y(M,C,I,D){x();let k=D.attributes,U=I.getAttributes(),V=C.defaultAttributeValues;for(let se in U){let Y=U[se];if(Y.location>=0){let de=k[se];if(de===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let xe=de.normalized,ne=de.itemSize,we=e.get(de);if(we===void 0)continue;let ee=we.buffer,fe=we.type,B=we.bytesPerElement,z=fe===n.INT||fe===n.UNSIGNED_INT||de.gpuType===td;if(de.isInterleavedBufferAttribute){let O=de.data,$=O.stride,he=de.offset;if(O.isInstancedInterleavedBuffer){for(let _e=0;_e<Y.locationSize;_e++)p(Y.location+_e,O.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let _e=0;_e<Y.locationSize;_e++)v(Y.location+_e,ne/Y.locationSize,fe,xe,$*B,(he+ne/Y.locationSize*_e)*B,z)}else{if(de.isInstancedBufferAttribute){for(let O=0;O<Y.locationSize;O++)p(Y.location+O,de.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let O=0;O<Y.locationSize;O++)g(Y.location+O);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let O=0;O<Y.locationSize;O++)v(Y.location+O,ne/Y.locationSize,fe,xe,ne*B,ne/Y.locationSize*O*B,z)}}else if(V!==void 0){let xe=V[se];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Y.location,xe);break;case 3:n.vertexAttrib3fv(Y.location,xe);break;case 4:n.vertexAttrib4fv(Y.location,xe);break;default:n.vertexAttrib1fv(Y.location,xe)}}}}_()}function b(){A();for(let M in i){let C=i[M];for(let I in C){let D=C[I];for(let k in D)u(D[k].object),delete D[k];delete C[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let I in C){let D=C[I];for(let k in D)u(D[k].object),delete D[k];delete C[I]}delete i[M.id]}function S(M){for(let C in i){let I=i[C];if(I[M.id]===void 0)continue;let D=I[M.id];for(let k in D)u(D[k].object),delete D[k];delete I[M.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function uA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ts&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ur&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hr&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function fA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ji,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(m,f,v,d);for(let b=0;b!==v;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function dA(n){let e=new WeakMap;function t(o,a){return a===jf?o.mapping=Fa:a===Qf&&(o.mapping=za),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jf||a===Qf)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ef(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var tl=4,R1=[.125,.215,.35,.446,.526,.582],Xa=20,lg=new Na,I1=new st,ug=null,hg=0,fg=0,dg=!1,Wa=(1+Math.sqrt(5))/2,el=1/Wa,P1=[new N(-Wa,el,0),new N(Wa,el,0),new N(-el,0,Wa),new N(el,0,Wa),new N(0,Wa,-el),new N(0,Wa,el),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pA=new N,Bd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pA}=r;ug=this._renderer.getRenderTarget(),hg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),dg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=U1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ug,hg,fg),this._renderer.xr.enabled=dg,e.scissorTest=!1,kd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fa||e.mapping===za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ug=this._renderer.getRenderTarget(),hg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),dg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Wo,format:ts,colorSpace:Aa,depthBuffer:!1},s=L1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mA(r)),this._blurMaterial=gA(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,lg)}_sceneToCubeUV(e,t,i,s,r){let c=new Qn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(I1),h.toneMapping=ro,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ea({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),g=new Vt(new Ti,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(I1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let b=this._cubeSize;kd(s,y*b,v>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fa||e.mapping===za;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=U1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;kd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,lg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=P1[(s-r-1)%P1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Vt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xa-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Xa;g>Xa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xa}`);let p=[],_=0;for(let S=0;S<Xa;++S){let A=S/x,w=Math.exp(-A*A/2);p.push(w),S===0?_+=w:S<g&&(_+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],b=3*y*(s>v-tl?s-v+tl:0),T=4*(this._cubeSize-y);kd(t,b,T,3*y,2*y),c.setRenderTarget(t),c.render(h,lg)}};function mA(n){let e=[],t=[],i=[],s=n,r=n-tl+1+R1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-tl?c=R1[o-n+tl-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,w=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(w,x*m*T),v.set(f,g*m*T);let M=[T,T,T,T,T,T];y.set(M,p*m*T)}let b=new An;b.setAttribute("position",new qt(_,x)),b.setAttribute("uv",new qt(v,g)),b.setAttribute("faceIndex",new qt(y,p)),e.push(b),s>tl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function L1(n,e,t){let i=new vs(n,e,t);return i.texture.mapping=Fu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gA(n,e,t){let i=new Float32Array(Xa),s=new N(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Xa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sg(),fragmentShader:`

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
		`,blending:so,depthTest:!1,depthWrite:!1})}function D1(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sg(),fragmentShader:`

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
		`,blending:so,depthTest:!1,depthWrite:!1})}function U1(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:so,depthTest:!1,depthWrite:!1})}function Sg(){return`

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
	`}function xA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===jf||c===Qf,u=c===Fa||c===za;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Bd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Bd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],T=_[v+1],S=_[v+2];f.push(b,T,T,S,S,b)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,T=v+1,S=v+2;f.push(b,T,T,S,S,b)}}else return;let g=new(ig(f)?hu:uu)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function _A(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function MA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function bA(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*h),S=new lu(T,y,b,h);S.type=hr,S.needsUpdate=!0;let A=v*4;for(let M=0;M<h;M++){let C=g[M],I=p[M],D=_[M],k=y*b*4*M;for(let U=0;U<C.count;U++){let V=U*A;d===!0&&(s.fromBufferAttribute(C,U),T[k+V+0]=s.x,T[k+V+1]=s.y,T[k+V+2]=s.z,T[k+V+3]=0),m===!0&&(s.fromBufferAttribute(I,U),T[k+V+4]=s.x,T[k+V+5]=s.y,T[k+V+6]=s.z,T[k+V+7]=0),x===!0&&(s.fromBufferAttribute(D,U),T[k+V+8]=s.x,T[k+V+9]=s.y,T[k+V+10]=s.z,T[k+V+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new Ye(y,b)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Q1=new Fn,N1=new Ra(1,1),ey=new lu,ty=new Tf,ny=new du,F1=[],z1=[],k1=new Float32Array(16),O1=new Float32Array(9),B1=new Float32Array(4);function sl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=F1[s];if(r===void 0&&(r=new Float32Array(s),F1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ai(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ei(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vd(n,e){let t=z1[e];t===void 0&&(t=new Int32Array(e),z1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function TA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;n.uniform2fv(this.addr,e),Ei(t,e)}}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ai(t,e))return;n.uniform3fv(this.addr,e),Ei(t,e)}}function EA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;n.uniform4fv(this.addr,e),Ei(t,e)}}function CA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ai(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ei(t,e)}else{if(Ai(t,i))return;B1.set(i),n.uniformMatrix2fv(this.addr,!1,B1),Ei(t,i)}}function RA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ai(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ei(t,e)}else{if(Ai(t,i))return;O1.set(i),n.uniformMatrix3fv(this.addr,!1,O1),Ei(t,i)}}function IA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ai(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ei(t,e)}else{if(Ai(t,i))return;k1.set(i),n.uniformMatrix4fv(this.addr,!1,k1),Ei(t,i)}}function PA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;n.uniform2iv(this.addr,e),Ei(t,e)}}function DA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;n.uniform3iv(this.addr,e),Ei(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;n.uniform4iv(this.addr,e),Ei(t,e)}}function NA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function FA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;n.uniform2uiv(this.addr,e),Ei(t,e)}}function zA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;n.uniform3uiv(this.addr,e),Ei(t,e)}}function kA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;n.uniform4uiv(this.addr,e),Ei(t,e)}}function OA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(N1.compareFunction=eg,r=N1):r=Q1,t.setTexture2D(e||r,s)}function BA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ty,s)}function VA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ny,s)}function HA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ey,s)}function GA(n){switch(n){case 5126:return SA;case 35664:return TA;case 35665:return AA;case 35666:return EA;case 35674:return CA;case 35675:return RA;case 35676:return IA;case 5124:case 35670:return PA;case 35667:case 35671:return LA;case 35668:case 35672:return DA;case 35669:case 35673:return UA;case 5125:return NA;case 36294:return FA;case 36295:return zA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return HA}}function WA(n,e){n.uniform1fv(this.addr,e)}function XA(n,e){let t=sl(e,this.size,2);n.uniform2fv(this.addr,t)}function qA(n,e){let t=sl(e,this.size,3);n.uniform3fv(this.addr,t)}function YA(n,e){let t=sl(e,this.size,4);n.uniform4fv(this.addr,t)}function ZA(n,e){let t=sl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $A(n,e){let t=sl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JA(n,e){let t=sl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KA(n,e){n.uniform1iv(this.addr,e)}function jA(n,e){n.uniform2iv(this.addr,e)}function QA(n,e){n.uniform3iv(this.addr,e)}function eE(n,e){n.uniform4iv(this.addr,e)}function tE(n,e){n.uniform1uiv(this.addr,e)}function nE(n,e){n.uniform2uiv(this.addr,e)}function iE(n,e){n.uniform3uiv(this.addr,e)}function sE(n,e){n.uniform4uiv(this.addr,e)}function rE(n,e,t){let i=this.cache,s=e.length,r=Vd(t,s);Ai(i,r)||(n.uniform1iv(this.addr,r),Ei(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Q1,r[o])}function oE(n,e,t){let i=this.cache,s=e.length,r=Vd(t,s);Ai(i,r)||(n.uniform1iv(this.addr,r),Ei(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ty,r[o])}function aE(n,e,t){let i=this.cache,s=e.length,r=Vd(t,s);Ai(i,r)||(n.uniform1iv(this.addr,r),Ei(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ny,r[o])}function cE(n,e,t){let i=this.cache,s=e.length,r=Vd(t,s);Ai(i,r)||(n.uniform1iv(this.addr,r),Ei(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ey,r[o])}function lE(n){switch(n){case 5126:return WA;case 35664:return XA;case 35665:return qA;case 35666:return YA;case 35674:return ZA;case 35675:return $A;case 35676:return JA;case 5124:case 35670:return KA;case 35667:case 35671:return jA;case 35668:case 35672:return QA;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return rE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return cE}}var mg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=GA(t.type)}},gg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lE(t.type)}},xg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},pg=/(\w+)(\])?(\[|\.)?/g;function V1(n,e){n.seq.push(e),n.map[e.id]=e}function uE(n,e,t){let i=n.name,s=i.length;for(pg.lastIndex=0;;){let r=pg.exec(i),o=pg.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){V1(t,l===void 0?new mg(a,n,e):new gg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xg(a),V1(t,h)),t=h}}}var nl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function H1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hE=37297,fE=0;function dE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var G1=new Gt;function pE(n){dn._getMatrix(G1,dn.workingColorSpace,n);let e=`mat3( ${G1.elements.map(t=>t.toFixed(4))} )`;switch(dn.getTransfer(n)){case ou:return[e,"LinearTransferOETF"];case Cn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function W1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dE(n.getShaderSource(e),a)}else return r}function mE(n,e){let t=pE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gE(n,e){let t;switch(e){case n1:t="Linear";break;case i1:t="Reinhard";break;case s1:t="Cineon";break;case r1:t="ACESFilmic";break;case a1:t="AgX";break;case c1:t="Neutral";break;case o1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Od=new N;function xE(){dn.getLuminanceCoefficients(Od);let n=Od.x.toFixed(4),e=Od.y.toFixed(4),t=Od.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vu).join(`
`)}function yE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _E(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vu(n){return n!==""}function X1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ME=/^[ \t]*#include +<([\w\d./]+)>/gm;function vg(n){return n.replace(ME,wE)}var bE=new Map;function wE(n,e){let t=$t[e];if(t===void 0){let i=bE.get(e);if(i!==void 0)t=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vg(t)}var SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y1(n){return n.replace(SE,TE)}function TE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function AE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wr&&(e="SHADOWMAP_TYPE_VSM"),e}function EE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fa:case za:e="ENVMAP_TYPE_CUBE";break;case Fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===za&&(e="ENVMAP_MODE_REFRACTION"),e}function RE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case e1:e="ENVMAP_BLENDING_MIX";break;case t1:e="ENVMAP_BLENDING_ADD";break}return e}function IE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function PE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=AE(t),l=EE(t),u=CE(t),h=RE(t),f=IE(t),d=vE(t),m=yE(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vu).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vu).join(`
`),p.length>0&&(p+=`
`)):(g=[Z1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vu).join(`
`),p=[Z1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ro?"#define TONE_MAPPING":"",t.toneMapping!==ro?$t.tonemapping_pars_fragment:"",t.toneMapping!==ro?gE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,mE("linearToOutputTexel",t.outputColorSpace),xE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vu).join(`
`)),o=vg(o),o=X1(o,t),o=q1(o,t),a=vg(a),a=X1(a,t),a=q1(a,t),o=Y1(o),a=Y1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,b=H1(s,s.VERTEX_SHADER,v),T=H1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",U=I.trim(),V=D.trim(),se=k.trim(),Y=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,T);else{let xe=W1(s,b,"vertex"),ne=W1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+xe+`
`+ne)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||se==="")&&(de=!1);de&&(C.diagnostics={runnable:Y,programLog:U,vertexShader:{log:V,prefix:g},fragmentShader:{log:se,prefix:p}})}s.deleteShader(b),s.deleteShader(T),A=new nl(s,x),w=_E(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,hE)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var LE=0,yg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _g(e),t.set(e,i)),i}},_g=class{constructor(e){this.id=LE++,this.code=e,this.usedTimes=0}};function DE(n,e,t,i,s,r,o){let a=new Gc,c=new yg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,M,C,I,D){let k=I.fog,U=D.geometry,V=w.isMeshStandardMaterial?I.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||V),Y=se&&se.mapping===Fu?se.image.height:null,de=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let xe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ne=xe!==void 0?xe.length:0,we=0;U.morphAttributes.position!==void 0&&(we=1),U.morphAttributes.normal!==void 0&&(we=2),U.morphAttributes.color!==void 0&&(we=3);let ee,fe,B,z;if(de){let wt=Sr[de];ee=wt.vertexShader,fe=wt.fragmentShader}else ee=w.vertexShader,fe=w.fragmentShader,c.update(w),B=c.getVertexShaderID(w),z=c.getFragmentShaderID(w);let O=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),he=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,Ie=!!w.map,Je=!!w.matcap,L=!!se,Me=!!w.aoMap,be=!!w.lightMap,ge=!!w.bumpMap,ae=!!w.normalMap,Ne=!!w.displacementMap,Te=!!w.emissiveMap,ze=!!w.metalnessMap,yt=!!w.roughnessMap,mt=w.anisotropy>0,P=w.clearcoat>0,R=w.dispersion>0,K=w.iridescence>0,le=w.sheen>0,Ce=w.transmission>0,pe=mt&&!!w.anisotropyMap,at=P&&!!w.clearcoatMap,Xe=P&&!!w.clearcoatNormalMap,ot=P&&!!w.clearcoatRoughnessMap,je=K&&!!w.iridescenceMap,De=K&&!!w.iridescenceThicknessMap,Ge=le&&!!w.sheenColorMap,it=le&&!!w.sheenRoughnessMap,et=!!w.specularMap,We=!!w.specularColorMap,ht=!!w.specularIntensityMap,W=Ce&&!!w.transmissionMap,Fe=Ce&&!!w.thicknessMap,Ae=!!w.gradientMap,ft=!!w.alphaMap,q=w.alphaTest>0,Q=!!w.alphaHash,ve=!!w.extensions,ct=ro;w.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ct=n.toneMapping);let pt={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:fe,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:he,instancingColor:he&&D.instanceColor!==null,instancingMorph:he&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Aa,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:Je,envMap:L,envMapMode:L&&se.mapping,envMapCubeUVHeight:Y,aoMap:Me,lightMap:be,bumpMap:ge,normalMap:ae,displacementMap:f&&Ne,emissiveMap:Te,normalMapObjectSpace:ae&&w.normalMapType===f1,normalMapTangentSpace:ae&&w.normalMapType===Qm,metalnessMap:ze,roughnessMap:yt,anisotropy:mt,anisotropyMap:pe,clearcoat:P,clearcoatMap:at,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ot,dispersion:R,iridescence:K,iridescenceMap:je,iridescenceThicknessMap:De,sheen:le,sheenColorMap:Ge,sheenRoughnessMap:it,specularMap:et,specularColorMap:We,specularIntensityMap:ht,transmission:Ce,transmissionMap:W,thicknessMap:Fe,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===wa&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:q,alphaHash:Q,combine:w.combine,mapUv:Ie&&x(w.map.channel),aoMapUv:Me&&x(w.aoMap.channel),lightMapUv:be&&x(w.lightMap.channel),bumpMapUv:ge&&x(w.bumpMap.channel),normalMapUv:ae&&x(w.normalMap.channel),displacementMapUv:Ne&&x(w.displacementMap.channel),emissiveMapUv:Te&&x(w.emissiveMap.channel),metalnessMapUv:ze&&x(w.metalnessMap.channel),roughnessMapUv:yt&&x(w.roughnessMap.channel),anisotropyMapUv:pe&&x(w.anisotropyMap.channel),clearcoatMapUv:at&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:it&&x(w.sheenRoughnessMap.channel),specularMapUv:et&&x(w.specularMap.channel),specularColorMapUv:We&&x(w.specularColorMap.channel),specularIntensityMapUv:ht&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:Fe&&x(w.thicknessMap.channel),alphaMapUv:ft&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ae||mt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ie||ft),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:we,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&dn.getTransfer(w.map.colorSpace)===Cn,decodeVideoTextureEmissive:Te&&w.emissiveMap.isVideoTexture===!0&&dn.getTransfer(w.emissiveMap.colorSpace)===Cn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ln,flipSided:w.side===fi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ve&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&w.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=m[w.type],C;if(M){let I=Sr[M];C=Fd.clone(I.uniforms)}else C=w.uniforms;return C}function b(w,M){let C;for(let I=0,D=u.length;I<D;I++){let k=u[I];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new PE(n,M,w,r),u.push(C)),C}function T(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function UE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function J1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||NE),i.length>1&&i.sort(f||$1),s.length>1&&s.sort(f||$1)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function FE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new J1,n.set(i,[o])):s>=r.length?(o=new J1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new st};break;case"SpotLight":t={position:new N,direction:new N,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function kE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var OE=0;function BE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VE(n){let e=new zE,t=kE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new Rt,o=new Rt;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,b=0,T=0,S=0;l.sort(BE);for(let w=0,M=l.length;w<M;w++){let C=l[w],I=C.color,D=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*D,h+=I.g*D,f+=I.b*D;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],D);S++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,Y=t.get(C);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=V,d++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(I).multiplyScalar(D),V.distance=k,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let se=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,se.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=se.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=U,y++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(I).multiplyScalar(D),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let se=C.shadow,Y=t.get(C);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,Y.shadowCameraNear=se.camera.near,Y.shadowCameraFar=se.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(D),V.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=S,i.version=OE++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function K1(n){let e=new VE(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function HE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new K1(n),e.set(s,[a])):r>=o.length?(a=new K1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var GE=`void main() {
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
}`;function XE(n,e,t){let i=new qc,s=new Ye,r=new Ye,o=new Yt,a=new Ff({depthPacking:h1}),c=new zf,l={},u=t.maxTextureSize,h={[xs]:fi,[fi]:xs,[ln]:ln},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:GE,fragmentShader:WE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new An;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(T,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(so),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==wr&&this.type===wr,k=p===wr&&this.type!==wr;for(let U=0,V=T.length;U<V;U++){let se=T[U],Y=se.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let de=Y.getFrameExtents();if(s.multiply(de),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,Y.mapSize.y=r.y)),Y.map===null||D===!0||k===!0){let ne=this.type!==wr?{minFilter:Qi,magFilter:Qi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new vs(s.x,s.y,ne),Y.map.texture.name=se.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let xe=Y.getViewportCount();for(let ne=0;ne<xe;ne++){let we=Y.getViewport(ne);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),I.viewport(o),Y.updateMatrices(se,ne),i=Y.getFrustum(),y(S,A,Y.camera,se,this.type)}Y.isPointLightShadow!==!0&&this.type===wr&&_(Y,A),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,C)};function _(T,S){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vs(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,A,d,x,null)}function v(T,S,A,w){let M=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=M.uuid,D=S.uuid,k=l[I];k===void 0&&(k={},l[I]=k);let U=k[D];U===void 0&&(U=M.clone(),k[D]=U,S.addEventListener("dispose",b)),M=U}if(M.visible=S.visible,M.wireframe=S.wireframe,w===wr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=A}return M}function y(T,S,A,w,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===wr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let D=e.update(T),k=T.material;if(Array.isArray(k)){let U=D.groups;for(let V=0,se=U.length;V<se;V++){let Y=U[V],de=k[Y.materialIndex];if(de&&de.visible){let xe=v(T,de,w,M);T.onBeforeShadow(n,T,S,A,D,xe,Y),n.renderBufferDirect(A,null,D,xe,T,Y),T.onAfterShadow(n,T,S,A,D,xe,Y)}}}else if(k.visible){let U=v(T,k,w,M);T.onBeforeShadow(n,T,S,A,D,U,null),n.renderBufferDirect(A,null,D,U,T,null),T.onAfterShadow(n,T,S,A,D,U,null)}}let I=T.children;for(let D=0,k=I.length;D<k;D++)y(I[D],S,A,w,M)}function b(T){T.target.removeEventListener("dispose",b);for(let A in l){let w=l[A],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var qE={[Xf]:qf,[Yf]:Jf,[Zf]:Kf,[Sa]:$f,[qf]:Xf,[Jf]:Yf,[Kf]:Zf,[$f]:Sa};function YE(n,e){function t(){let W=!1,Fe=new Yt,Ae=null,ft=new Yt(0,0,0,0);return{setMask:function(q){Ae!==q&&!W&&(n.colorMask(q,q,q,q),Ae=q)},setLocked:function(q){W=q},setClear:function(q,Q,ve,ct,pt){pt===!0&&(q*=ct,Q*=ct,ve*=ct),Fe.set(q,Q,ve,ct),ft.equals(Fe)===!1&&(n.clearColor(q,Q,ve,ct),ft.copy(Fe))},reset:function(){W=!1,Ae=null,ft.set(-1,0,0,0)}}}function i(){let W=!1,Fe=!1,Ae=null,ft=null,q=null;return{setReversed:function(Q){if(Fe!==Q){let ve=e.get("EXT_clip_control");Q?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Fe=Q;let ct=q;q=null,this.setClear(ct)}},getReversed:function(){return Fe},setTest:function(Q){Q?O(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Q){Ae!==Q&&!W&&(n.depthMask(Q),Ae=Q)},setFunc:function(Q){if(Fe&&(Q=qE[Q]),ft!==Q){switch(Q){case Xf:n.depthFunc(n.NEVER);break;case qf:n.depthFunc(n.ALWAYS);break;case Yf:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case Zf:n.depthFunc(n.EQUAL);break;case $f:n.depthFunc(n.GEQUAL);break;case Jf:n.depthFunc(n.GREATER);break;case Kf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Q}},setLocked:function(Q){W=Q},setClear:function(Q){q!==Q&&(Fe&&(Q=1-Q),n.clearDepth(Q),q=Q)},reset:function(){W=!1,Ae=null,ft=null,q=null,Fe=!1}}}function s(){let W=!1,Fe=null,Ae=null,ft=null,q=null,Q=null,ve=null,ct=null,pt=null;return{setTest:function(wt){W||(wt?O(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(wt){Fe!==wt&&!W&&(n.stencilMask(wt),Fe=wt)},setFunc:function(wt,St,At){(Ae!==wt||ft!==St||q!==At)&&(n.stencilFunc(wt,St,At),Ae=wt,ft=St,q=At)},setOp:function(wt,St,At){(Q!==wt||ve!==St||ct!==At)&&(n.stencilOp(wt,St,At),Q=wt,ve=St,ct=At)},setLocked:function(wt){W=wt},setClear:function(wt){pt!==wt&&(n.clearStencil(wt),pt=wt)},reset:function(){W=!1,Fe=null,Ae=null,ft=null,q=null,Q=null,ve=null,ct=null,pt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,b=null,T=null,S=new st(0,0,0),A=0,w=!1,M=null,C=null,I=null,D=null,k=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=se>=1):Y.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=se>=2);let de=null,xe={},ne=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),ee=new Yt().fromArray(ne),fe=new Yt().fromArray(we);function B(W,Fe,Ae,ft){let q=new Uint8Array(4),Q=n.createTexture();n.bindTexture(W,Q),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<Ae;ve++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Fe,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(Fe+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return Q}let z={};z[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(Sa),ge(!1),ae(Bm),O(n.CULL_FACE),Me(so);function O(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function $(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function he(W,Fe){return h[W]!==Fe?(n.bindFramebuffer(W,Fe),h[W]=Fe,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Fe),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Fe),!0):!1}function _e(W,Fe){let Ae=d,ft=!1;if(W){Ae=f.get(Fe),Ae===void 0&&(Ae=[],f.set(Fe,Ae));let q=W.textures;if(Ae.length!==q.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,ve=q.length;Q<ve;Q++)Ae[Q]=n.COLOR_ATTACHMENT0+Q;Ae.length=q.length,ft=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,ft=!0);ft&&n.drawBuffers(Ae)}function Ie(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let Je={[ko]:n.FUNC_ADD,[zv]:n.FUNC_SUBTRACT,[kv]:n.FUNC_REVERSE_SUBTRACT};Je[Ov]=n.MIN,Je[Bv]=n.MAX;let L={[Vv]:n.ZERO,[Hv]:n.ONE,[Gv]:n.SRC_COLOR,[bf]:n.SRC_ALPHA,[$v]:n.SRC_ALPHA_SATURATE,[Yv]:n.DST_COLOR,[Xv]:n.DST_ALPHA,[Wv]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[Zv]:n.ONE_MINUS_DST_COLOR,[qv]:n.ONE_MINUS_DST_ALPHA,[Jv]:n.CONSTANT_COLOR,[Kv]:n.ONE_MINUS_CONSTANT_COLOR,[jv]:n.CONSTANT_ALPHA,[Qv]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(W,Fe,Ae,ft,q,Q,ve,ct,pt,wt){if(W===so){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),W!==Fv){if(W!==g||wt!==w){if((p!==ko||y!==ko)&&(n.blendEquation(n.FUNC_ADD),p=ko,y=ko),wt)switch(W){case wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vm:n.blendFunc(n.ONE,n.ONE);break;case Hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,b=null,T=null,S.set(0,0,0),A=0,g=W,w=wt}return}q=q||Fe,Q=Q||Ae,ve=ve||ft,(Fe!==p||q!==y)&&(n.blendEquationSeparate(Je[Fe],Je[q]),p=Fe,y=q),(Ae!==_||ft!==v||Q!==b||ve!==T)&&(n.blendFuncSeparate(L[Ae],L[ft],L[Q],L[ve]),_=Ae,v=ft,b=Q,T=ve),(ct.equals(S)===!1||pt!==A)&&(n.blendColor(ct.r,ct.g,ct.b,pt),S.copy(ct),A=pt),g=W,w=!1}function be(W,Fe){W.side===ln?$(n.CULL_FACE):O(n.CULL_FACE);let Ae=W.side===fi;Fe&&(Ae=!Ae),ge(Ae),W.blending===wa&&W.transparent===!1?Me(so):Me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let ft=W.stencilWrite;a.setTest(ft),ft&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function ae(W){W!==Dv?(O(n.CULL_FACE),W!==C&&(W===Bm?n.cullFace(n.BACK):W===Uv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),C=W}function Ne(W){W!==I&&(V&&n.lineWidth(W),I=W)}function Te(W,Fe,Ae){W?(O(n.POLYGON_OFFSET_FILL),(D!==Fe||k!==Ae)&&(n.polygonOffset(Fe,Ae),D=Fe,k=Ae)):$(n.POLYGON_OFFSET_FILL)}function ze(W){W?O(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function yt(W){W===void 0&&(W=n.TEXTURE0+U-1),de!==W&&(n.activeTexture(W),de=W)}function mt(W,Fe,Ae){Ae===void 0&&(de===null?Ae=n.TEXTURE0+U-1:Ae=de);let ft=xe[Ae];ft===void 0&&(ft={type:void 0,texture:void 0},xe[Ae]=ft),(ft.type!==W||ft.texture!==Fe)&&(de!==Ae&&(n.activeTexture(Ae),de=Ae),n.bindTexture(W,Fe||z[W]),ft.type=W,ft.texture=Fe)}function P(){let W=xe[de];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(W){ee.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ee.copy(W))}function it(W){fe.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),fe.copy(W))}function et(W,Fe){let Ae=l.get(Fe);Ae===void 0&&(Ae=new WeakMap,l.set(Fe,Ae));let ft=Ae.get(W);ft===void 0&&(ft=n.getUniformBlockIndex(Fe,W.name),Ae.set(W,ft))}function We(W,Fe){let ft=l.get(Fe).get(W);c.get(Fe)!==ft&&(n.uniformBlockBinding(Fe,ft,W.__bindingPointIndex),c.set(Fe,ft))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,xe={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,b=null,T=null,S=new st(0,0,0),A=0,w=!1,M=null,C=null,I=null,D=null,k=null,ee.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:$,bindFramebuffer:he,drawBuffers:_e,useProgram:Ie,setBlending:Me,setMaterial:be,setFlipSided:ge,setCullFace:ae,setLineWidth:Ne,setPolygonOffset:Te,setScissorTest:ze,activeTexture:yt,bindTexture:mt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:K,texImage2D:je,texImage3D:De,updateUBOMapping:et,uniformBlockBinding:We,texStorage2D:Xe,texStorage3D:ot,texSubImage2D:le,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:at,scissor:Ge,viewport:it,reset:ht}}function ZE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,R){return d?new OffscreenCanvas(P,R):cu("canvas")}function x(P,R,K){let le=1,Ce=mt(P);if((Ce.width>K||Ce.height>K)&&(le=K/Math.max(Ce.width,Ce.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pe=Math.floor(le*Ce.width),at=Math.floor(le*Ce.height);h===void 0&&(h=m(pe,at));let Xe=R?m(pe,at):h;return Xe.width=pe,Xe.height=at,Xe.getContext("2d").drawImage(P,0,0,pe,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+pe+"x"+at+")."),Xe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,K,le,Ce=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe=R;if(R===n.RED&&(K===n.FLOAT&&(pe=n.R32F),K===n.HALF_FLOAT&&(pe=n.R16F),K===n.UNSIGNED_BYTE&&(pe=n.R8)),R===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(pe=n.R8UI),K===n.UNSIGNED_SHORT&&(pe=n.R16UI),K===n.UNSIGNED_INT&&(pe=n.R32UI),K===n.BYTE&&(pe=n.R8I),K===n.SHORT&&(pe=n.R16I),K===n.INT&&(pe=n.R32I)),R===n.RG&&(K===n.FLOAT&&(pe=n.RG32F),K===n.HALF_FLOAT&&(pe=n.RG16F),K===n.UNSIGNED_BYTE&&(pe=n.RG8)),R===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(pe=n.RG8UI),K===n.UNSIGNED_SHORT&&(pe=n.RG16UI),K===n.UNSIGNED_INT&&(pe=n.RG32UI),K===n.BYTE&&(pe=n.RG8I),K===n.SHORT&&(pe=n.RG16I),K===n.INT&&(pe=n.RG32I)),R===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),K===n.UNSIGNED_INT&&(pe=n.RGB32UI),K===n.BYTE&&(pe=n.RGB8I),K===n.SHORT&&(pe=n.RGB16I),K===n.INT&&(pe=n.RGB32I)),R===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),K===n.UNSIGNED_INT&&(pe=n.RGBA32UI),K===n.BYTE&&(pe=n.RGBA8I),K===n.SHORT&&(pe=n.RGBA16I),K===n.INT&&(pe=n.RGBA32I)),R===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),R===n.RGBA){let at=Ce?ou:dn.getTransfer(le);K===n.FLOAT&&(pe=n.RGBA32F),K===n.HALF_FLOAT&&(pe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(pe=at===Cn?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(P,R){let K;return P?R===null||R===Go||R===jc?K=n.DEPTH24_STENCIL8:R===hr?K=n.DEPTH32F_STENCIL8:R===Kc&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Go||R===jc?K=n.DEPTH_COMPONENT24:R===hr?K=n.DEPTH_COMPONENT32F:R===Kc&&(K=n.DEPTH_COMPONENT16),K}function b(P,R){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qi&&P.minFilter!==Bi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function T(P){let R=P.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&u.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),M(R)}function A(P){let R=i.get(P);if(R.__webglInit===void 0)return;let K=P.source,le=f.get(K);if(le){let Ce=le[R.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&w(P),Object.keys(le).length===0&&f.delete(K)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let K=P.source,le=f.get(K);delete le[R.__cacheKey],o.memory.textures--}function M(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let Ce=0;Ce<R.__webglFramebuffer[le].length;Ce++)n.deleteFramebuffer(R.__webglFramebuffer[le][Ce]);else n.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)n.deleteFramebuffer(R.__webglFramebuffer[le]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=P.textures;for(let le=0,Ce=K.length;le<Ce;le++){let pe=i.get(K[le]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(K[le])}i.remove(P)}let C=0;function I(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function k(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function U(P,R){let K=i.get(P);if(P.isVideoTexture&&ze(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let le=P.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(K,P,R);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+R)}function V(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){z(K,P,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+R)}function se(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){z(K,P,R);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+R)}function Y(P,R){let K=i.get(P);if(P.version>0&&K.__version!==P.version){O(K,P,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+R)}let de={[cr]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},xe={[Qi]:n.NEAREST,[ed]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Bi]:n.LINEAR,[Jc]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},ne={[d1]:n.NEVER,[y1]:n.ALWAYS,[p1]:n.LESS,[eg]:n.LEQUAL,[m1]:n.EQUAL,[v1]:n.GEQUAL,[g1]:n.GREATER,[x1]:n.NOTEQUAL};function we(P,R){if(R.type===hr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Bi||R.magFilter===Jc||R.magFilter===ka||R.magFilter===$s||R.minFilter===Bi||R.minFilter===Jc||R.minFilter===ka||R.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,de[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,de[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,de[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,xe[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,xe[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ne[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qi||R.minFilter!==ka&&R.minFilter!==$s||R.type===hr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(P,R){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T));let le=R.source,Ce=f.get(le);Ce===void 0&&(Ce={},f.set(le,Ce));let pe=k(R);if(pe!==P.__cacheKey){Ce[pe]===void 0&&(Ce[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),Ce[pe].usedTimes++;let at=Ce[P.__cacheKey];at!==void 0&&(Ce[P.__cacheKey].usedTimes--,at.usedTimes===0&&w(R)),P.__cacheKey=pe,P.__webglTexture=Ce[pe].texture}return K}function fe(P,R,K){return Math.floor(Math.floor(P/K)/R)}function B(P,R,K,le){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,K,le,R.data);else{pe.sort((De,Ge)=>De.start-Ge.start);let at=0;for(let De=1;De<pe.length;De++){let Ge=pe[at],it=pe[De],et=Ge.start+Ge.count,We=fe(it.start,R.width,4),ht=fe(Ge.start,R.width,4);it.start<=et+1&&We===ht&&fe(it.start+it.count-1,R.width,4)===We?Ge.count=Math.max(Ge.count,it.start+it.count-Ge.start):(++at,pe[at]=it)}pe.length=at+1;let Xe=n.getParameter(n.UNPACK_ROW_LENGTH),ot=n.getParameter(n.UNPACK_SKIP_PIXELS),je=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let De=0,Ge=pe.length;De<Ge;De++){let it=pe[De],et=Math.floor(it.start/4),We=Math.ceil(it.count/4),ht=et%R.width,W=Math.floor(et/R.width),Fe=We,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,ht,W,Fe,Ae,K,le,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,je)}}function z(P,R,K){let le=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=n.TEXTURE_3D);let Ce=ee(P,R),pe=R.source;t.bindTexture(le,P.__webglTexture,n.TEXTURE0+K);let at=i.get(pe);if(pe.version!==at.__version||Ce===!0){t.activeTexture(n.TEXTURE0+K);let Xe=dn.getPrimaries(dn.workingColorSpace),ot=R.colorSpace===Ns?null:dn.getPrimaries(R.colorSpace),je=R.colorSpace===Ns||Xe===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let De=x(R.image,!1,s.maxTextureSize);De=yt(R,De);let Ge=r.convert(R.format,R.colorSpace),it=r.convert(R.type),et=v(R.internalFormat,Ge,it,R.colorSpace,R.isVideoTexture);we(le,R);let We,ht=R.mipmaps,W=R.isVideoTexture!==!0,Fe=at.__version===void 0||Ce===!0,Ae=pe.dataReady,ft=b(R,De);if(R.isDepthTexture)et=y(R.format===Qc,R.type),Fe&&(W?t.texStorage2D(n.TEXTURE_2D,1,et,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,et,De.width,De.height,0,Ge,it,null));else if(R.isDataTexture)if(ht.length>0){W&&Fe&&t.texStorage2D(n.TEXTURE_2D,ft,et,ht[0].width,ht[0].height);for(let q=0,Q=ht.length;q<Q;q++)We=ht[q],W?Ae&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,We.width,We.height,Ge,it,We.data):t.texImage2D(n.TEXTURE_2D,q,et,We.width,We.height,0,Ge,it,We.data);R.generateMipmaps=!1}else W?(Fe&&t.texStorage2D(n.TEXTURE_2D,ft,et,De.width,De.height),Ae&&B(R,De,Ge,it)):t.texImage2D(n.TEXTURE_2D,0,et,De.width,De.height,0,Ge,it,De.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){W&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,et,ht[0].width,ht[0].height,De.depth);for(let q=0,Q=ht.length;q<Q;q++)if(We=ht[q],R.format!==ts)if(Ge!==null)if(W){if(Ae)if(R.layerUpdates.size>0){let ve=cg(We.width,We.height,R.format,R.type);for(let ct of R.layerUpdates){let pt=We.data.subarray(ct*ve/We.data.BYTES_PER_ELEMENT,(ct+1)*ve/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ct,We.width,We.height,1,Ge,pt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,We.width,We.height,De.depth,Ge,We.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,et,We.width,We.height,De.depth,0,We.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,We.width,We.height,De.depth,Ge,it,We.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,et,We.width,We.height,De.depth,0,Ge,it,We.data)}else{W&&Fe&&t.texStorage2D(n.TEXTURE_2D,ft,et,ht[0].width,ht[0].height);for(let q=0,Q=ht.length;q<Q;q++)We=ht[q],R.format!==ts?Ge!==null?W?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,We.width,We.height,Ge,We.data):t.compressedTexImage2D(n.TEXTURE_2D,q,et,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ae&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,We.width,We.height,Ge,it,We.data):t.texImage2D(n.TEXTURE_2D,q,et,We.width,We.height,0,Ge,it,We.data)}else if(R.isDataArrayTexture)if(W){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,et,De.width,De.height,De.depth),Ae)if(R.layerUpdates.size>0){let q=cg(De.width,De.height,R.format,R.type);for(let Q of R.layerUpdates){let ve=De.data.subarray(Q*q/De.data.BYTES_PER_ELEMENT,(Q+1)*q/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,De.width,De.height,1,Ge,it,ve)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Ge,it,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,De.width,De.height,De.depth,0,Ge,it,De.data);else if(R.isData3DTexture)W?(Fe&&t.texStorage3D(n.TEXTURE_3D,ft,et,De.width,De.height,De.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Ge,it,De.data)):t.texImage3D(n.TEXTURE_3D,0,et,De.width,De.height,De.depth,0,Ge,it,De.data);else if(R.isFramebufferTexture){if(Fe)if(W)t.texStorage2D(n.TEXTURE_2D,ft,et,De.width,De.height);else{let q=De.width,Q=De.height;for(let ve=0;ve<ft;ve++)t.texImage2D(n.TEXTURE_2D,ve,et,q,Q,0,Ge,it,null),q>>=1,Q>>=1}}else if(ht.length>0){if(W&&Fe){let q=mt(ht[0]);t.texStorage2D(n.TEXTURE_2D,ft,et,q.width,q.height)}for(let q=0,Q=ht.length;q<Q;q++)We=ht[q],W?Ae&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ge,it,We):t.texImage2D(n.TEXTURE_2D,q,et,Ge,it,We);R.generateMipmaps=!1}else if(W){if(Fe){let q=mt(De);t.texStorage2D(n.TEXTURE_2D,ft,et,q.width,q.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,it,De)}else t.texImage2D(n.TEXTURE_2D,0,et,Ge,it,De);g(R)&&p(le),at.__version=pe.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function O(P,R,K){if(R.image.length!==6)return;let le=ee(P,R),Ce=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let pe=i.get(Ce);if(Ce.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+K);let at=dn.getPrimaries(dn.workingColorSpace),Xe=R.colorSpace===Ns?null:dn.getPrimaries(R.colorSpace),ot=R.colorSpace===Ns||at===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let je=R.isCompressedTexture||R.image[0].isCompressedTexture,De=R.image[0]&&R.image[0].isDataTexture,Ge=[];for(let Q=0;Q<6;Q++)!je&&!De?Ge[Q]=x(R.image[Q],!0,s.maxCubemapSize):Ge[Q]=De?R.image[Q].image:R.image[Q],Ge[Q]=yt(R,Ge[Q]);let it=Ge[0],et=r.convert(R.format,R.colorSpace),We=r.convert(R.type),ht=v(R.internalFormat,et,We,R.colorSpace),W=R.isVideoTexture!==!0,Fe=pe.__version===void 0||le===!0,Ae=Ce.dataReady,ft=b(R,it);we(n.TEXTURE_CUBE_MAP,R);let q;if(je){W&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ht,it.width,it.height);for(let Q=0;Q<6;Q++){q=Ge[Q].mipmaps;for(let ve=0;ve<q.length;ve++){let ct=q[ve];R.format!==ts?et!==null?W?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,ct.width,ct.height,et,ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,ht,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,ct.width,ct.height,et,We,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,ht,ct.width,ct.height,0,et,We,ct.data)}}}else{if(q=R.mipmaps,W&&Fe){q.length>0&&ft++;let Q=mt(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ht,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(De){W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ge[Q].width,Ge[Q].height,et,We,Ge[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ht,Ge[Q].width,Ge[Q].height,0,et,We,Ge[Q].data);for(let ve=0;ve<q.length;ve++){let pt=q[ve].image[Q].image;W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,pt.width,pt.height,et,We,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,ht,pt.width,pt.height,0,et,We,pt.data)}}else{W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,et,We,Ge[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ht,et,We,Ge[Q]);for(let ve=0;ve<q.length;ve++){let ct=q[ve];W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,et,We,ct.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,ht,et,We,ct.image[Q])}}}g(R)&&p(n.TEXTURE_CUBE_MAP),pe.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $(P,R,K,le,Ce,pe){let at=r.convert(K.format,K.colorSpace),Xe=r.convert(K.type),ot=v(K.internalFormat,at,Xe,K.colorSpace),je=i.get(R),De=i.get(K);if(De.__renderTarget=R,!je.__hasExternalTextures){let Ge=Math.max(1,R.width>>pe),it=Math.max(1,R.height>>pe);Ce===n.TEXTURE_3D||Ce===n.TEXTURE_2D_ARRAY?t.texImage3D(Ce,pe,ot,Ge,it,R.depth,0,at,Xe,null):t.texImage2D(Ce,pe,ot,Ge,it,0,at,Xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Ce,De.__webglTexture,0,Ne(R)):(Ce===n.TEXTURE_2D||Ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,Ce,De.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(P,R,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let le=R.depthTexture,Ce=le&&le.isDepthTexture?le.type:null,pe=y(R.stencilBuffer,Ce),at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=Ne(R);Te(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,pe,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,pe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,pe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,P)}else{let le=R.textures;for(let Ce=0;Ce<le.length;Ce++){let pe=le[Ce],at=r.convert(pe.format,pe.colorSpace),Xe=r.convert(pe.type),ot=v(pe.internalFormat,at,Xe,pe.colorSpace),je=Ne(R);K&&Te(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,ot,R.width,R.height):Te(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,ot,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ot,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let Ce=le.__webglTexture,pe=Ne(R);if(R.depthTexture.format===kc)Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ce,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ce,0);else if(R.depthTexture.format===Qc)Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ce,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function Ie(P){let R=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){let Ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",Ce)};le.addEventListener("dispose",Ce),R.__depthDisposeCallback=Ce}R.__boundDepthTexture=le}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let le=P.texture.mipmaps;le&&le.length>0?_e(R.__webglFramebuffer[0],P):_e(R.__webglFramebuffer,P)}else if(K){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=n.createRenderbuffer(),he(R.__webglDepthbuffer[le],P,!1);else{let Ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,pe)}}else{let le=P.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),he(R.__webglDepthbuffer,P,!1);else{let Ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,R,K){let le=i.get(P);R!==void 0&&$(le.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ie(P)}function L(P){let R=P.texture,K=i.get(P),le=i.get(R);P.addEventListener("dispose",S);let Ce=P.textures,pe=P.isWebGLCubeRenderTarget===!0,at=Ce.length>1;if(at||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=R.version,o.memory.textures++),pe){K.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[Xe]=[];for(let ot=0;ot<R.mipmaps.length;ot++)K.__webglFramebuffer[Xe][ot]=n.createFramebuffer()}else K.__webglFramebuffer[Xe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let Xe=0;Xe<R.mipmaps.length;Xe++)K.__webglFramebuffer[Xe]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(at)for(let Xe=0,ot=Ce.length;Xe<ot;Xe++){let je=i.get(Ce[Xe]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Xe=0;Xe<Ce.length;Xe++){let ot=Ce[Xe];K.__webglColorRenderbuffer[Xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Xe]);let je=r.convert(ot.format,ot.colorSpace),De=r.convert(ot.type),Ge=v(ot.internalFormat,je,De,ot.colorSpace,P.isXRRenderTarget===!0),it=Ne(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ge,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,K.__webglColorRenderbuffer[Xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),he(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),we(n.TEXTURE_CUBE_MAP,R);for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)$(K.__webglFramebuffer[Xe][ot],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ot);else $(K.__webglFramebuffer[Xe],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);g(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(at){for(let Xe=0,ot=Ce.length;Xe<ot;Xe++){let je=Ce[Xe],De=i.get(je),Ge=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ge=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ge,De.__webglTexture),we(Ge,je),$(K.__webglFramebuffer,P,je,n.COLOR_ATTACHMENT0+Xe,Ge,0),g(je)&&p(Ge)}t.unbindTexture()}else{let Xe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,le.__webglTexture),we(Xe,R),R.mipmaps&&R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)$(K.__webglFramebuffer[ot],P,R,n.COLOR_ATTACHMENT0,Xe,ot);else $(K.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,Xe,0);g(R)&&p(Xe),t.unbindTexture()}P.depthBuffer&&Ie(P)}function Me(P){let R=P.textures;for(let K=0,le=R.length;K<le;K++){let Ce=R[K];if(g(Ce)){let pe=_(P),at=i.get(Ce).__webglTexture;t.bindTexture(pe,at),p(pe),t.unbindTexture()}}}let be=[],ge=[];function ae(P){if(P.samples>0){if(Te(P)===!1){let R=P.textures,K=P.width,le=P.height,Ce=n.COLOR_BUFFER_BIT,pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=i.get(P),Xe=R.length>1;if(Xe)for(let je=0;je<R.length;je++)t.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+je,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+je,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);let ot=P.texture.mipmaps;ot&&ot.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let je=0;je<R.length;je++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Ce|=n.STENCIL_BUFFER_BIT)),Xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,at.__webglColorRenderbuffer[je]);let De=i.get(R[je]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,K,le,0,0,K,le,Ce,n.NEAREST),c===!0&&(be.length=0,ge.length=0,be.push(n.COLOR_ATTACHMENT0+je),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(pe),ge.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Xe)for(let je=0;je<R.length;je++){t.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+je,n.RENDERBUFFER,at.__webglColorRenderbuffer[je]);let De=i.get(R[je]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+je,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Ne(P){return Math.min(s.maxSamples,P.samples)}function Te(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ze(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function yt(P,R){let K=P.colorSpace,le=P.format,Ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Aa&&K!==Ns&&(dn.getTransfer(K)===Cn?(le!==ts||Ce!==ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=se,this.setTextureCube=Y,this.rebindTextures=Je,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Te}function $E(n,e){function t(i,s=Ns){let r,o=dn.getTransfer(s);if(i===ur)return n.UNSIGNED_BYTE;if(i===nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===id)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$m)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qm)return n.BYTE;if(i===Ym)return n.SHORT;if(i===Kc)return n.UNSIGNED_SHORT;if(i===td)return n.INT;if(i===Go)return n.UNSIGNED_INT;if(i===hr)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===Jm)return n.ALPHA;if(i===Km)return n.RGB;if(i===ts)return n.RGBA;if(i===kc)return n.DEPTH_COMPONENT;if(i===Qc)return n.DEPTH_STENCIL;if(i===sd)return n.RED;if(i===rd)return n.RED_INTEGER;if(i===jm)return n.RG;if(i===od)return n.RG_INTEGER;if(i===ad)return n.RGBA_INTEGER;if(i===zu||i===ku||i===Ou||i===Bu)if(o===Cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ou)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ou)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cd||i===ld||i===ud||i===hd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ld)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fd||i===dd||i===pd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fd||i===dd)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===md||i===gd||i===xd||i===vd||i===yd||i===_d||i===Md||i===bd||i===wd||i===Sd||i===Td||i===Ad||i===Ed||i===Cd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===md)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_d)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Md)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Td)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ad)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ed)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rd||i===Id||i===Pd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rd)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Id)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ld||i===Dd||i===Ud||i===Nd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ld)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ud)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var JE=`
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

}`,Mg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:JE,fragmentShader:KE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bg=class extends Zr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Mg,p={},_=t.getContextAttributes(),v=null,y=null,b=[],T=[],S=new Ye,A=null,w=new Qn;w.viewport=new Yt;let M=new Qn;M.viewport=new Yt;let C=[w,M],I=new Wf,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let O=b[z];return O===void 0&&(O=new Wc,b[z]=O),O.getTargetRaySpace()},this.getControllerGrip=function(z){let O=b[z];return O===void 0&&(O=new Wc,b[z]=O),O.getGripSpace()},this.getHand=function(z){let O=b[z];return O===void 0&&(O=new Wc,b[z]=O),O.getHandSpace()};function U(z){let O=T.indexOf(z.inputSource);if(O===-1)return;let $=b[O];$!==void 0&&($.update(z.inputSource,z.frame,l||o),$.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let z=0;z<b.length;z++){let O=T[z];O!==null&&(T[z]=null,b[z].disconnect(O))}D=null,k=null,g.reset();for(let z in p)delete p[z];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,B.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,he=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?Qc:kc,he=_.stencil?jc:Go);let Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new vs(f.textureWidth,f.textureHeight,{format:ts,type:ur,depthTexture:new Ra(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vs(d.framebufferWidth,d.framebufferHeight,{format:ts,type:ur,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(z){for(let O=0;O<z.removed.length;O++){let $=z.removed[O],he=T.indexOf($);he>=0&&(T[he]=null,b[he].disconnect($))}for(let O=0;O<z.added.length;O++){let $=z.added[O],he=T.indexOf($);if(he===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=T.length){T.push($),he=Ie;break}else if(T[Ie]===null){T[Ie]=$,he=Ie;break}if(he===-1)break}let _e=b[he];_e&&_e.connect($)}}let Y=new N,de=new N;function xe(z,O,$){Y.setFromMatrixPosition(O.matrixWorld),de.setFromMatrixPosition($.matrixWorld);let he=Y.distanceTo(de),_e=O.projectionMatrix.elements,Ie=$.projectionMatrix.elements,Je=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),Me=(_e[9]+1)/_e[5],be=(_e[9]-1)/_e[5],ge=(_e[8]-1)/_e[0],ae=(Ie[8]+1)/Ie[0],Ne=Je*ge,Te=Je*ae,ze=he/(-ge+ae),yt=ze*-ge;if(O.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(yt),z.translateZ(ze),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),_e[10]===-1)z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let mt=Je+ze,P=L+ze,R=Ne-yt,K=Te+(he-yt),le=Me*L/P*mt,Ce=be*L/P*mt;z.projectionMatrix.makePerspective(R,K,le,Ce,mt,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ne(z,O){O===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(O.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let O=z.near,$=z.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&($=g.depthFar)),I.near=M.near=w.near=O,I.far=M.far=w.far=$,(D!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,k=I.far),I.layers.mask=z.layers.mask|6,w.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let he=z.parent,_e=I.cameras;ne(I,he);for(let Ie=0;Ie<_e.length;Ie++)ne(_e[Ie],he);_e.length===2?xe(I,w,M):I.projectionMatrix.copy(w.projectionMatrix),we(z,I,he)};function we(z,O,$){$===null?z.matrix.copy(O.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(O.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Bc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return p[z]};let ee=null;function fe(z,O){if(u=O.getViewerPose(l||o),m=O,u!==null){let $=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let he=!1;$.length!==I.cameras.length&&(I.cameras.length=0,he=!0);for(let L=0;L<$.length;L++){let Me=$[L],be=null;if(d!==null)be=d.getViewport(Me);else{let ae=h.getViewSubImage(f,Me);be=ae.viewport,L===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let ge=C[L];ge===void 0&&(ge=new Qn,ge.layers.enable(L),ge.viewport=new Yt,C[L]=ge),ge.matrix.fromArray(Me.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Me.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(be.x,be.y,be.width,be.height),L===0&&(I.matrix.copy(ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),he===!0&&I.cameras.push(ge)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation($[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<$.length;L++){let Me=$[L].camera;if(Me){let be=p[Me];be||(be=new gu,p[Me]=be);let ge=h.getCameraImage(Me);be.sourceTexture=ge}}}}for(let $=0;$<b.length;$++){let he=T[$],_e=b[$];he!==null&&_e!==void 0&&_e.update(he,O,l||o)}ee&&ee(z,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}let B=new j1;B.setAnimationLoop(fe),this.setAnimationLoop=function(z){ee=z},this.dispose=function(){}}},Ga=new es,jE=new Rt;function QE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sg(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Ga.copy(y),Ga.x*=-1,Ga.y*=-1,Ga.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ga.y*=-1,Ga.z*=-1),g.envMapRotation.value.setFromMatrix4(jE.makeRotationFromEuler(Ga)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let b=v.program;i.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),b=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=A.length;w<M;w++){let C=A[w];if(d(C,T,w,b)===!0){let I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<D.length;U++){let V=D[U],se=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,I+k,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,k),k+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,b){let T=_.value,S=v+"_"+y;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{let A=b[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return b[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let S=0,A=v.length;S<A;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,C=w.length;M<C;M++){let I=w[M],D=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=D.length;k<U;k++){let V=D[k],se=x(V),Y=y%b,de=Y%se.boundary,xe=Y+de;y+=de,xe!==0&&b-xe<se.storage&&(y+=b-xe),I.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=se.storage}}}let T=y%b;return T>0&&(y+=b-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var il=class{constructor(e={}){let{canvas:t=_1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ro,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Ln;let T=0,S=0,A=null,w=-1,M=null,C=new Yt,I=new Yt,D=null,k=new st(0),U=0,V=t.width,se=t.height,Y=1,de=null,xe=null,ne=new Yt(0,0,V,se),we=new Yt(0,0,V,se),ee=!1,fe=new qc,B=!1,z=!1,O=new Rt,$=new N,he=new Yt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Je(){return A===null?Y:1}let L=i;function Me(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",q,!1),L===null){let F="webgl2";if(L=Me(F,E),L===null)throw Me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,ge,ae,Ne,Te,ze,yt,mt,P,R,K,le,Ce,pe,at,Xe,ot,je,De,Ge,it,et,We,ht;function W(){be=new vA(L),be.init(),et=new $E(L,be),ge=new hA(L,be,e,et),ae=new YE(L,be),ge.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Ne=new MA(L),Te=new UE,ze=new ZE(L,be,ae,Te,ge,et,Ne),yt=new dA(y),mt=new xA(y),P=new ES(L),We=new lA(L,P),R=new yA(L,P,Ne,We),K=new wA(L,R,P,Ne),De=new bA(L,ge,ze),Xe=new fA(Te),le=new DE(y,yt,mt,be,ge,We,Xe),Ce=new QE(y,Te),pe=new FE,at=new HE(be),je=new cA(y,yt,mt,ae,K,d,c),ot=new XE(y,K,ge),ht=new e3(L,Ne,ge,ae),Ge=new uA(L,be,Ne),it=new _A(L,be,Ne),Ne.programs=le.programs,y.capabilities=ge,y.extensions=be,y.properties=Te,y.renderLists=pe,y.shadowMap=ot,y.state=ae,y.info=Ne}W();let Fe=new bg(y,L);this.xr=Fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(V,se,!1))},this.getSize=function(E){return E.set(V,se)},this.setSize=function(E,F,j=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,se=F,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),j===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*Y,se*Y).floor()},this.setDrawingBufferSize=function(E,F,j){V=E,se=F,Y=j,t.width=Math.floor(E*j),t.height=Math.floor(F*j),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,F,j,Z){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,F,j,Z),ae.viewport(C.copy(ne).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(we)},this.setScissor=function(E,F,j,Z){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,F,j,Z),ae.scissor(I.copy(we).multiplyScalar(Y).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){ae.setScissorTest(ee=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,j=!0){let Z=0;if(E){let X=!1;if(A!==null){let ue=A.texture.format;X=ue===ad||ue===od||ue===rd}if(X){let ue=A.texture.type,me=ue===ur||ue===Go||ue===Kc||ue===jc||ue===nd||ue===id,Re=je.getClearColor(),Pe=je.getClearAlpha(),Ke=Re.r,Le=Re.g,ke=Re.b;me?(m[0]=Ke,m[1]=Le,m[2]=ke,m[3]=Pe,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ke,x[1]=Le,x[2]=ke,x[3]=Pe,L.clearBufferiv(L.COLOR,0,x))}else Z|=L.COLOR_BUFFER_BIT}F&&(Z|=L.DEPTH_BUFFER_BIT),j&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",q,!1),je.dispose(),pe.dispose(),at.dispose(),Te.dispose(),yt.dispose(),mt.dispose(),K.dispose(),We.dispose(),ht.dispose(),le.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",At),Fe.removeEventListener("sessionend",Sn),xn.stop()};function Ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=Ne.autoReset,F=ot.enabled,j=ot.autoUpdate,Z=ot.needsUpdate,X=ot.type;W(),Ne.autoReset=E,ot.enabled=F,ot.autoUpdate=j,ot.needsUpdate=Z,ot.type=X}function q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let F=E.target;F.removeEventListener("dispose",Q),ve(F)}function ve(E){ct(E),Te.remove(E)}function ct(E){let F=Te.get(E).programs;F!==void 0&&(F.forEach(function(j){le.releaseProgram(j)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,j,Z,X,ue){F===null&&(F=_e);let me=X.isMesh&&X.matrixWorld.determinant()<0,Re=Oe(E,F,j,Z,X);ae.setMaterial(Z,me);let Pe=j.index,Ke=1;if(Z.wireframe===!0){if(Pe=R.getWireframeAttribute(j),Pe===void 0)return;Ke=2}let Le=j.drawRange,ke=j.attributes.position,Mt=Le.start*Ke,Et=(Le.start+Le.count)*Ke;ue!==null&&(Mt=Math.max(Mt,ue.start*Ke),Et=Math.min(Et,(ue.start+ue.count)*Ke)),Pe!==null?(Mt=Math.max(Mt,0),Et=Math.min(Et,Pe.count)):ke!=null&&(Mt=Math.max(Mt,0),Et=Math.min(Et,ke.count));let Bt=Et-Mt;if(Bt<0||Bt===1/0)return;We.setup(X,Z,Re,j,Pe);let Ot,Ft=Ge;if(Pe!==null&&(Ot=P.get(Pe),Ft=it,Ft.setIndex(Ot)),X.isMesh)Z.wireframe===!0?(ae.setLineWidth(Z.wireframeLinewidth*Je()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(X.isLine){let nt=Z.linewidth;nt===void 0&&(nt=1),ae.setLineWidth(nt*Je()),X.isLineSegments?Ft.setMode(L.LINES):X.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else X.isPoints?Ft.setMode(L.POINTS):X.isSprite&&Ft.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Vc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let nt=X._multiDrawStarts,zt=X._multiDrawCounts,kt=X._multiDrawCount,an=Pe?P.get(Pe).bytesPerElement:1,ai=Te.get(Z).currentProgram.getUniforms();for(let On=0;On<kt;On++)ai.setValue(L,"_gl_DrawID",On),Ft.render(nt[On]/an,zt[On])}else if(X.isInstancedMesh)Ft.renderInstances(Mt,Bt,X.count);else if(j.isInstancedBufferGeometry){let nt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,zt=Math.min(j.instanceCount,nt);Ft.renderInstances(Mt,Bt,zt)}else Ft.render(Mt,Bt)};function pt(E,F,j){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=fi,E.needsUpdate=!0,tt(E,F,j),E.side=xs,E.needsUpdate=!0,tt(E,F,j),E.side=ln):tt(E,F,j)}this.compile=function(E,F,j=null){j===null&&(j=E),p=at.get(j),p.init(F),v.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),E!==j&&E.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Z=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let me=0;me<ue.length;me++){let Re=ue[me];pt(Re,j,X),Z.add(Re)}else pt(ue,j,X),Z.add(ue)}),p=v.pop(),Z},this.compileAsync=function(E,F,j=null){let Z=this.compile(E,F,j);return new Promise(X=>{function ue(){if(Z.forEach(function(me){Te.get(me).currentProgram.isReady()&&Z.delete(me)}),Z.size===0){X(E);return}setTimeout(ue,10)}be.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let wt=null;function St(E){wt&&wt(E)}function At(){xn.stop()}function Sn(){xn.start()}let xn=new j1;xn.setAnimationLoop(St),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(E){wt=E,Fe.setAnimationLoop(E),E===null?xn.stop():xn.start()},Fe.addEventListener("sessionstart",At),Fe.addEventListener("sessionend",Sn),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(F),F=Fe.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,A),p=at.get(E,v.length),p.init(F),v.push(p),O.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),fe.setFromProjectionMatrix(O,ar,F.reversedDepth),z=this.localClippingEnabled,B=Xe.init(this.clippingPlanes,z),g=pe.get(E,_.length),g.init(),_.push(g),Fe.enabled===!0&&Fe.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&G(ue,F,-1/0,y.sortObjects)}G(E,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,xe),Ie=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Ie&&je.addToRenderList(g,E),this.info.render.frame++,B===!0&&Xe.beginShadows();let j=p.state.shadowsArray;ot.render(j,E,F),B===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,X=g.transmissive;if(p.setupLights(),F.isArrayCamera){let ue=F.cameras;if(X.length>0)for(let me=0,Re=ue.length;me<Re;me++){let Pe=ue[me];Se(Z,X,E,Pe)}Ie&&je.render(E);for(let me=0,Re=ue.length;me<Re;me++){let Pe=ue[me];ce(g,E,Pe,Pe.viewport)}}else X.length>0&&Se(Z,X,E,F),Ie&&je.render(E),ce(g,E,F);A!==null&&S===0&&(ze.updateMultisampleRenderTarget(A),ze.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,F),We.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],B===!0&&Xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function G(E,F,j,Z){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||fe.intersectsSprite(E)){Z&&he.setFromMatrixPosition(E.matrixWorld).applyMatrix4(O);let me=K.update(E),Re=E.material;Re.visible&&g.push(E,me,Re,j,he.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||fe.intersectsObject(E))){let me=K.update(E),Re=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),he.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),he.copy(me.boundingSphere.center)),he.applyMatrix4(E.matrixWorld).applyMatrix4(O)),Array.isArray(Re)){let Pe=me.groups;for(let Ke=0,Le=Pe.length;Ke<Le;Ke++){let ke=Pe[Ke],Mt=Re[ke.materialIndex];Mt&&Mt.visible&&g.push(E,me,Mt,j,he.z,ke)}}else Re.visible&&g.push(E,me,Re,j,he.z,null)}}let ue=E.children;for(let me=0,Re=ue.length;me<Re;me++)G(ue[me],F,j,Z)}function ce(E,F,j,Z){let X=E.opaque,ue=E.transmissive,me=E.transparent;p.setupLightsView(j),B===!0&&Xe.setGlobalState(y.clippingPlanes,j),Z&&ae.viewport(C.copy(Z)),X.length>0&&Ve(X,F,j),ue.length>0&&Ve(ue,F,j),me.length>0&&Ve(me,F,j),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Se(E,F,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new vs(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Wo:ur,minFilter:$s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dn.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Z.id],me=Z.viewport||C;ue.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Ke=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(k),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&je.render(j);let Le=y.toneMapping;y.toneMapping=ro;let ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),B===!0&&Xe.setGlobalState(y.clippingPlanes,Z),Ve(E,j,Z),ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Et=0,Bt=F.length;Et<Bt;Et++){let Ot=F[Et],Ft=Ot.object,nt=Ot.geometry,zt=Ot.material,kt=Ot.group;if(zt.side===ln&&Ft.layers.test(Z.layers)){let an=zt.side;zt.side=fi,zt.needsUpdate=!0,Ue(Ft,j,Z,nt,zt,kt),zt.side=an,zt.needsUpdate=!0,Mt=!0}}Mt===!0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue))}y.setRenderTarget(Re,Pe,Ke),y.setClearColor(k,U),ke!==void 0&&(Z.viewport=ke),y.toneMapping=Le}function Ve(E,F,j){let Z=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ue=E.length;X<ue;X++){let me=E[X],Re=me.object,Pe=me.geometry,Ke=me.group,Le=me.material;Le.allowOverride===!0&&Z!==null&&(Le=Z),Re.layers.test(j.layers)&&Ue(Re,F,j,Pe,Le,Ke)}}function Ue(E,F,j,Z,X,ue){E.onBeforeRender(y,F,j,Z,X,ue),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(y,F,j,Z,E,ue),X.transparent===!0&&X.side===ln&&X.forceSinglePass===!1?(X.side=fi,X.needsUpdate=!0,y.renderBufferDirect(j,F,Z,X,E,ue),X.side=xs,X.needsUpdate=!0,y.renderBufferDirect(j,F,Z,X,E,ue),X.side=ln):y.renderBufferDirect(j,F,Z,X,E,ue),E.onAfterRender(y,F,j,Z,X,ue)}function tt(E,F,j){F.isScene!==!0&&(F=_e);let Z=Te.get(E),X=p.state.lights,ue=p.state.shadowsArray,me=X.state.version,Re=le.getParameters(E,X.state,ue,F,j),Pe=le.getProgramCacheKey(Re),Ke=Z.programs;Z.environment=E.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(E.isMeshStandardMaterial?mt:yt).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",Q),Ke=new Map,Z.programs=Ke);let Le=Ke.get(Pe);if(Le!==void 0){if(Z.currentProgram===Le&&Z.lightsStateVersion===me)return Qe(E,Re),Le}else Re.uniforms=le.getUniforms(E),E.onBeforeCompile(Re,y),Le=le.acquireProgram(Re,Pe),Ke.set(Pe,Le),Z.uniforms=Re.uniforms;let ke=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=Xe.uniform),Qe(E,Re),Z.needsLights=H(E),Z.lightsStateVersion=me,Z.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=Le,Z.uniformsList=null,Le}function He(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=nl.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Qe(E,F){let j=Te.get(E);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Oe(E,F,j,Z,X){F.isScene!==!0&&(F=_e),ze.resetTextureUnits();let ue=F.fog,me=Z.isMeshStandardMaterial?F.environment:null,Re=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Aa,Pe=(Z.isMeshStandardMaterial?mt:yt).get(Z.envMap||me),Ke=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Le=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!j.morphAttributes.position,Mt=!!j.morphAttributes.normal,Et=!!j.morphAttributes.color,Bt=ro;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let Ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ft=Ot!==void 0?Ot.length:0,nt=Te.get(Z),zt=p.state.lights;if(B===!0&&(z===!0||E!==M)){let Kn=E===M&&Z.id===w;Xe.setState(Z,E,Kn)}let kt=!1;Z.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==zt.state.version||nt.outputColorSpace!==Re||X.isBatchedMesh&&nt.batching===!1||!X.isBatchedMesh&&nt.batching===!0||X.isBatchedMesh&&nt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&nt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&nt.instancing===!1||!X.isInstancedMesh&&nt.instancing===!0||X.isSkinnedMesh&&nt.skinning===!1||!X.isSkinnedMesh&&nt.skinning===!0||X.isInstancedMesh&&nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&nt.instancingMorph===!1&&X.morphTexture!==null||nt.envMap!==Pe||Z.fog===!0&&nt.fog!==ue||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Xe.numPlanes||nt.numIntersection!==Xe.numIntersection)||nt.vertexAlphas!==Ke||nt.vertexTangents!==Le||nt.morphTargets!==ke||nt.morphNormals!==Mt||nt.morphColors!==Et||nt.toneMapping!==Bt||nt.morphTargetsCount!==Ft)&&(kt=!0):(kt=!0,nt.__version=Z.version);let an=nt.currentProgram;kt===!0&&(an=tt(Z,F,X));let ai=!1,On=!1,rs=!1,Ut=an.getUniforms(),ci=nt.uniforms;if(ae.useProgram(an.program)&&(ai=!0,On=!0,rs=!0),Z.id!==w&&(w=Z.id,On=!0),ai||M!==E){ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(L,"projectionMatrix",E.projectionMatrix),Ut.setValue(L,"viewMatrix",E.matrixWorldInverse);let Bn=Ut.map.cameraPosition;Bn!==void 0&&Bn.setValue(L,$.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,On=!0,rs=!0)}if(X.isSkinnedMesh){Ut.setOptional(L,X,"bindMatrix"),Ut.setOptional(L,X,"bindMatrixInverse");let Kn=X.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Ut.setValue(L,"boneTexture",Kn.boneTexture,ze))}X.isBatchedMesh&&(Ut.setOptional(L,X,"batchingTexture"),Ut.setValue(L,"batchingTexture",X._matricesTexture,ze),Ut.setOptional(L,X,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",X._indirectTexture,ze),Ut.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",X._colorsTexture,ze));let li=j.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&De.update(X,j,an),(On||nt.receiveShadow!==X.receiveShadow)&&(nt.receiveShadow=X.receiveShadow,Ut.setValue(L,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ci.envMap.value=Pe,ci.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(ci.envMapIntensity.value=F.environmentIntensity),On&&(Ut.setValue(L,"toneMappingExposure",y.toneMappingExposure),nt.needsLights&&$e(ci,rs),ue&&Z.fog===!0&&Ce.refreshFogUniforms(ci,ue),Ce.refreshMaterialUniforms(ci,Z,Y,se,p.state.transmissionRenderTarget[E.id]),nl.upload(L,He(nt),ci,ze)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(nl.upload(L,He(nt),ci,ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ut.setValue(L,"center",X.center),Ut.setValue(L,"modelViewMatrix",X.modelViewMatrix),Ut.setValue(L,"normalMatrix",X.normalMatrix),Ut.setValue(L,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Kn=Z.uniformsGroups;for(let Bn=0,gs=Kn.length;Bn<gs;Bn++){let Di=Kn[Bn];ht.update(Di,an),ht.bind(Di,an)}}return an}function $e(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function H(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,F,j){let Z=Te.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=F,Te.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let j=Te.get(E);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0};let re=L.createFramebuffer();this.setRenderTarget=function(E,F=0,j=0){A=E,T=F,S=j;let Z=!0,X=null,ue=!1,me=!1;if(E){let Pe=Te.get(E);if(Pe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(Pe.__hasExternalTextures)ze.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&Te.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}let Ke=E.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(me=!0);let Le=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?X=Le[F][j]:X=Le[F],ue=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?X=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?X=Le[j]:X=Le,C.copy(E.viewport),I.copy(E.scissor),D=E.scissorTest}else C.copy(ne).multiplyScalar(Y).floor(),I.copy(we).multiplyScalar(Y).floor(),D=ee;if(j!==0&&(X=re),ae.bindFramebuffer(L.FRAMEBUFFER,X)&&Z&&ae.drawBuffers(E,X),ae.viewport(C),ae.scissor(I),ae.setScissorTest(D),ue){let Pe=Te.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,j)}else if(me){let Pe=F;for(let Ke=0;Ke<E.textures.length;Ke++){let Le=Te.get(E.textures[Ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ke,Le.__webglTexture,j,Pe)}}else if(E!==null&&j!==0){let Pe=Te.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(E,F,j,Z,X,ue,me,Re=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Pe=Pe[me]),Pe){ae.bindFramebuffer(L.FRAMEBUFFER,Pe);try{let Ke=E.textures[Re],Le=Ke.format,ke=Ke.type;if(!ge.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Z&&j>=0&&j<=E.height-X&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,j,Z,X,et.convert(Le),et.convert(ke),ue))}finally{let Ke=A!==null?Te.get(A).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(E,F,j,Z,X,ue,me,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Pe=Pe[me]),Pe)if(F>=0&&F<=E.width-Z&&j>=0&&j<=E.height-X){ae.bindFramebuffer(L.FRAMEBUFFER,Pe);let Ke=E.textures[Re],Le=Ke.format,ke=Ke.type;if(!ge.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,j,Z,X,et.convert(Le),et.convert(ke),0);let Et=A!==null?Te.get(A).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,Et);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await M1(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(Mt),L.deleteSync(Bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,j=0){let Z=Math.pow(2,-j),X=Math.floor(E.image.width*Z),ue=Math.floor(E.image.height*Z),me=F!==null?F.x:0,Re=F!==null?F.y:0;ze.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,me,Re,X,ue),ae.unbindTexture()};let ie=L.createFramebuffer(),ye=L.createFramebuffer();this.copyTextureToTexture=function(E,F,j=null,Z=null,X=0,ue=null){ue===null&&(X!==0?(Vc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0):ue=0);let me,Re,Pe,Ke,Le,ke,Mt,Et,Bt,Ot=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(j!==null)me=j.max.x-j.min.x,Re=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Ke=j.min.x,Le=j.min.y,ke=j.isBox3?j.min.z:0;else{let li=Math.pow(2,-X);me=Math.floor(Ot.width*li),Re=Math.floor(Ot.height*li),E.isDataArrayTexture?Pe=Ot.depth:E.isData3DTexture?Pe=Math.floor(Ot.depth*li):Pe=1,Ke=0,Le=0,ke=0}Z!==null?(Mt=Z.x,Et=Z.y,Bt=Z.z):(Mt=0,Et=0,Bt=0);let Ft=et.convert(F.format),nt=et.convert(F.type),zt;F.isData3DTexture?(ze.setTexture3D(F,0),zt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),zt=L.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),zt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let kt=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ai=L.getParameter(L.UNPACK_SKIP_PIXELS),On=L.getParameter(L.UNPACK_SKIP_ROWS),rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,Le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let Ut=E.isDataArrayTexture||E.isData3DTexture,ci=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let li=Te.get(E),Kn=Te.get(F),Bn=Te.get(li.__renderTarget),gs=Te.get(Kn.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let Di=0;Di<Pe;Di++)Ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,X,ke+Di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,ue,Bt+Di)),L.blitFramebuffer(Ke,Le,me,Re,Mt,Et,me,Re,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Te.has(E)){let li=Te.get(E),Kn=Te.get(F);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ie),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,ye);for(let Bn=0;Bn<Pe;Bn++)Ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,li.__webglTexture,X,ke+Bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,li.__webglTexture,X),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kn.__webglTexture,ue,Bt+Bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kn.__webglTexture,ue),X!==0?L.blitFramebuffer(Ke,Le,me,Re,Mt,Et,me,Re,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(zt,ue,Mt,Et,Bt+Bn,Ke,Le,me,Re):L.copyTexSubImage2D(zt,ue,Mt,Et,Ke,Le,me,Re);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(zt,ue,Mt,Et,Bt,me,Re,Pe,Ft,nt,Ot.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(zt,ue,Mt,Et,Bt,me,Re,Pe,Ft,Ot.data):L.texSubImage3D(zt,ue,Mt,Et,Bt,me,Re,Pe,Ft,nt,Ot):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,Mt,Et,me,Re,Ft,nt,Ot.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,Mt,Et,Ot.width,Ot.height,Ft,Ot.data):L.texSubImage2D(L.TEXTURE_2D,ue,Mt,Et,me,Re,Ft,nt,Ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,On),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rs),ue===0&&F.generateMipmaps&&L.generateMipmap(zt),ae.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),ae.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,ae.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}};var iy={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},oo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Cg(e)}),this.register(function(e){return new Rg(e)}),this.register(function(e){return new Dg(e)}),this.register(function(e){return new Ug(e)}),this.register(function(e){return new Ng(e)}),this.register(function(e){return new Fg(e)}),this.register(function(e){return new Ig(e)}),this.register(function(e){return new Pg(e)}),this.register(function(e){return new Lg(e)}),this.register(function(e){return new zg(e)}),this.register(function(e){return new kg(e)}),this.register(function(e){return new Og(e)}),this.register(function(e){return new Bg(e)}),this.register(function(e){return new Vg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Eg,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Tg="KHR_mesh_quantization",Fs={};Fs[Qi]=nn.NEAREST;Fs[ed]=nn.NEAREST_MIPMAP_NEAREST;Fs[ka]=nn.NEAREST_MIPMAP_LINEAR;Fs[Bi]=nn.LINEAR;Fs[Jc]=nn.LINEAR_MIPMAP_NEAREST;Fs[$s]=nn.LINEAR_MIPMAP_LINEAR;Fs[br]=nn.CLAMP_TO_EDGE;Fs[cr]=nn.REPEAT;Fs[Oo]=nn.MIRRORED_REPEAT;var sy={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},t3=new st,ry=12,n3=1179937895,i3=2,oy=8,s3=1313821514,r3=5130562;function Hu(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function o3(n){return new TextEncoder().encode(n).buffer}function a3(n){return Hu(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function c3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Ba.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function cy(n){return Math.ceil(n/4)*4}function Ag(n,e=0){let t=cy(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function ay(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function l3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Eg=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Ag(f.result),m=new DataView(new ArrayBuffer(oy));m.setUint32(0,d.byteLength,!0),m.setUint32(4,r3,!0);let x=Ag(o3(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(oy));g.setUint32(0,x.byteLength,!0),g.setUint32(4,s3,!0);let p=new ArrayBuffer(ry),_=new DataView(p);_.setUint32(0,n3,!0),_.setUint32(4,i3,!0);let v=ry+g.byteLength+x.byteLength+m.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,g,x,m,d],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(y),b.onloadend=function(){t(b.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===Ln?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ca&&(e=await this.decompressTextureAsync(e)),t instanceof Ca&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=ay();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),m=l.getImageData(0,0,o,a).data;for(let x=2;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),m=l.getImageData(0,0,o,a).data;for(let x=1;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Bo(c),f.colorSpace=Ns,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case nn.BYTE:case nn.UNSIGNED_BYTE:a=1;break;case nn.SHORT:case nn.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===nn.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=cy(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let m=i;m<i+s;m++){for(let x=0;x<e.itemSize;x++){let g;e.itemSize>4?g=e.array[m*e.itemSize+x]:(x===0?g=e.getX(m):x===1?g=e.getY(m):x===2?g=e.getZ(m):x===3&&(g=e.getW(m)),e.normalized===!0&&(g=Ba.normalize(g,e.array))),t===nn.FLOAT?u.setFloat32(h,g,!0):t===nn.INT?u.setInt32(h,g,!0):t===nn.UNSIGNED_INT?u.setUint32(h,g,!0):t===nn.SHORT?u.setInt16(h,g,!0):t===nn.UNSIGNED_SHORT?u.setUint16(h,g,!0):t===nn.BYTE?u.setInt8(h,g):t===nn.UNSIGNED_BYTE&&u.setUint8(h,g),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===nn.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Ag(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=nn.FLOAT;else if(e.array.constructor===Int32Array)a=nn.INT;else if(e.array.constructor===Uint32Array)a=nn.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=nn.SHORT;else if(e.array.constructor===Uint16Array)a=nn.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=nn.BYTE;else if(e.array.constructor===Uint8Array)a=nn.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=c3(e,i,s),l;t!==void 0&&(l=e===t.index?nn.ELEMENT_ARRAY_BUFFER:nn.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=ay();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==ts&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<g.length;p+=4)g[p+0]=e.data[p+0],g[p+1]=e.data[p+1],g[p+2]=e.data[p+2],g[p+3]=e.data[p+3];m.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(l3(d,s).then(g=>r.processBufferViewImage(g)).then(g=>{f.bufferView=g})):f.uri=Hc.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Fs[e.magFilter],minFilter:Fs[e.minFilter],wrapS:Fs[e.wrapS],wrapT:Fs[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ca&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Hu(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===ln&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,b=e.material.length;y<b;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=nn.LINES:e.isLineLoop?a=nn.LINE_LOOP:e.isLine?a=nn.LINE_STRIP:e.isPoints?a=nn.POINTS:a=e.material.wireframe?nn.LINES:nn.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let b=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(b))){l[y]=t.attributes.get(this.getUID(b));continue}m=null;let S=b.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=new qt(new Uint16Array(S),b.itemSize,b.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),m=oo.Utils.toFloat32BufferAttribute(b));let A=this.processAccessor(m||b,o);A!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,b),l[y]=A,t.attributes.set(this.getUID(b),A))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],b=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let A={},w=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[M][S],I=M.toUpperCase(),D=o.attributes[M];if(t.attributes.has(this.getUID(C,!0))){A[I]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let U=0,V=C.count;U<V;U++)for(let se=0;se<C.itemSize;se++)se===0&&k.setX(U,C.getX(U)-D.getX(U)),se===1&&k.setY(U,C.getY(U)-D.getY(U)),se===2&&k.setZ(U,C.getZ(U)-D.getZ(U)),se===3&&k.setW(U,C.getW(U)-D.getW(U));A[I]=this.processAccessor(k,o),t.attributes.set(this.getUID(D,!0),A[I])}h.push(A),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&b.push(T[S])}c.weights=y,b.length>0&&(c.extras={},c.extras.targetNames=b)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let g=!1;if(x&&o.index===null){let y=[];for(let b=0,T=o.attributes.position.count;b<T;b++)y[b]=b;o.setIndex(y),g=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,b=_.length;y<b;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let A=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(A+=":"+_[y].start+":"+_[y].count),t.attributes.has(A)?T.indices=t.attributes.get(A):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(A,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}g===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Tg])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];iy[s]&&iy[s].includes(i)&&(this.extensionsUsed[Tg]=!0,this.extensionsRequired[Tg]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Ba.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=oo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=Tn.parseTrackName(u.name),f=Tn.findNode(t,h.nodeName),d=sy[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;d===sy.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let g;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",x/=3):u.getInterpolation()===Ta?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new qt(u.times,m)),output:this.processAccessor(new qt(u.values,x)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Rt;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new qt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Hu(a,[0,0,0,1])||(r.rotation=a),Hu(c,[0,0,0])||(r.translation=c),Hu(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),a3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new cs;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof cs?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Cg=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Rg=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Ig=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Pg=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Lg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Dg=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ug=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ng=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Fg=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(t3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},zg=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},kg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Og=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bg=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Vg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new Rt,l=new N,u=new Nn,h=new N;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new qt(r,3)),ROTATION:i.processAccessor(new qt(o,4)),SCALE:i.processAccessor(new qt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};oo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Tn.parseTrackName(o.name),c=Tn.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Oc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let m=0;m<h.times.length;m++)d[m*l+u]=h.values[m];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let m=this.insertKeyframe(h,o.times[d]);h.values[m*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new qt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var Hi=Uint8Array,zs=Uint16Array,Yg=Int32Array,Zg=new Hi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$g=new Hi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ly=new Hi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),my=function(n,e){for(var t=new zs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Yg(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},gy=my(Zg,2),u3=gy.b,Gg=gy.r;u3[28]=258,Gg[258]=28;var xy=my($g,0),iL=xy.b,uy=xy.r,Wg=new zs(32768);for(wn=0;wn<32768;++wn)ao=(wn&43690)>>1|(wn&21845)<<1,ao=(ao&52428)>>2|(ao&13107)<<2,ao=(ao&61680)>>4|(ao&3855)<<4,Wg[wn]=((ao&65280)>>8|(ao&255)<<8)>>1;var ao,wn,Xu=(function(n,e,t){for(var i=n.length,s=0,r=new zs(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new zs(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new zs(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Wg[h]>>c]=l}else for(a=new zs(i),s=0;s<i;++s)n[s]&&(a[s]=Wg[o[n[s]-1]++]>>15-n[s]);return a}),qa=new Hi(288);for(wn=0;wn<144;++wn)qa[wn]=8;var wn;for(wn=144;wn<256;++wn)qa[wn]=9;var wn;for(wn=256;wn<280;++wn)qa[wn]=7;var wn;for(wn=280;wn<288;++wn)qa[wn]=8;var wn,Hd=new Hi(32);for(wn=0;wn<32;++wn)Hd[wn]=5;var wn,h3=Xu(qa,9,0);var f3=Xu(Hd,5,0);var vy=function(n){return(n+7)/8|0},yy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Hi(n.subarray(e,t))};var d3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gd=function(n,e,t){var i=new Error(e||d3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Gd),!t)throw i;return i};var co=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Gu=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Hg=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:My,l:0};if(s==1){var o=new Hi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(b,T){return b.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new zs(f+1),m=Xg(t[u-1],d,0);if(m>e){var i=0,x=0,g=m-e,p=1<<g;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<m-d[_]),d[_]=e;else break}for(x>>=g;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}m=e}return{t:new Hi(d),l:m}},Xg=function(n,e,t){return n.s==-1?Math.max(Xg(n.l,e,t+1),Xg(n.r,e,t+1)):e[n.s]=t},hy=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new zs(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Wu=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},_y=function(n,e,t){var i=t.length,s=vy(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},fy=function(n,e,t,i,s,r,o,a,c,l,u){co(e,u++,t),++s[256];for(var h=Hg(s,15),f=h.t,d=h.l,m=Hg(r,15),x=m.t,g=m.l,p=hy(f),_=p.c,v=p.n,y=hy(x),b=y.c,T=y.n,S=new zs(19),A=0;A<_.length;++A)++S[_[A]&31];for(var A=0;A<b.length;++A)++S[b[A]&31];for(var w=Hg(S,7),M=w.t,C=w.l,I=19;I>4&&!M[ly[I-1]];--I);var D=l+5<<3,k=Wu(s,qa)+Wu(r,Hd)+o,U=Wu(s,f)+Wu(r,x)+o+14+3*I+Wu(S,M)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&D<=k&&D<=U)return _y(e,u,n.subarray(c,c+l));var V,se,Y,de;if(co(e,u,1+(U<k)),u+=2,U<k){V=Xu(f,d,0),se=f,Y=Xu(x,g,0),de=x;var xe=Xu(M,C,0);co(e,u,v-257),co(e,u+5,T-1),co(e,u+10,I-4),u+=14;for(var A=0;A<I;++A)co(e,u+3*A,M[ly[A]]);u+=3*I;for(var ne=[_,b],we=0;we<2;++we)for(var ee=ne[we],A=0;A<ee.length;++A){var fe=ee[A]&31;co(e,u,xe[fe]),u+=M[fe],fe>15&&(co(e,u,ee[A]>>5&127),u+=ee[A]>>12)}}else V=h3,se=qa,Y=f3,de=Hd;for(var A=0;A<a;++A){var B=i[A];if(B>255){var fe=B>>18&31;Gu(e,u,V[fe+257]),u+=se[fe+257],fe>7&&(co(e,u,B>>23&31),u+=Zg[fe]);var z=B&31;Gu(e,u,Y[z]),u+=de[z],z>3&&(Gu(e,u,B>>5&8191),u+=$g[z])}else Gu(e,u,V[B]),u+=se[B]}return Gu(e,u,V[256]),u+se[256]},p3=new Yg([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),My=new Hi(0),m3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new Hi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=p3[e-1],f=h>>13,d=h&8191,m=(1<<t)-1,x=r.p||new zs(32768),g=r.h||new zs(m+1),p=Math.ceil(t/3),_=2*p,v=function(Me){return(n[Me]^n[Me+1]<<p^n[Me+2]<<_)&m},y=new Yg(25e3),b=new zs(288),T=new zs(32),S=0,A=0,w=r.i||0,M=0,C=r.w||0,I=0;w+2<o;++w){var D=v(w),k=w&32767,U=g[D];if(x[k]=U,g[D]=k,C<=w){var V=o-w;if((S>7e3||M>24576)&&(V>423||!l)){u=fy(n,c,0,y,b,T,A,M,I,w-I,u),M=S=A=0,I=w;for(var se=0;se<286;++se)b[se]=0;for(var se=0;se<30;++se)T[se]=0}var Y=2,de=0,xe=d,ne=k-U&32767;if(V>2&&D==v(w-ne))for(var we=Math.min(f,V)-1,ee=Math.min(32767,w),fe=Math.min(258,V);ne<=ee&&--xe&&k!=U;){if(n[w+Y]==n[w+Y-ne]){for(var B=0;B<fe&&n[w+B]==n[w+B-ne];++B);if(B>Y){if(Y=B,de=ne,B>we)break;for(var z=Math.min(ne,B-2),O=0,se=0;se<z;++se){var $=w-ne+se&32767,he=x[$],_e=$-he&32767;_e>O&&(O=_e,U=$)}}}k=U,U=x[k],ne+=k-U&32767}if(de){y[M++]=268435456|Gg[Y]<<18|uy[de];var Ie=Gg[Y]&31,Je=uy[de]&31;A+=Zg[Ie]+$g[Je],++b[257+Ie],++T[Je],C=w+Y,++S}else y[M++]=n[w],++b[n[w]]}}for(w=Math.max(w,C);w<o;++w)y[M++]=n[w],++b[n[w]];u=fy(n,c,l,y,b,T,A,M,I,w-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=g,r.p=x,r.i=w,r.w=C)}else{for(var w=r.w||0;w<o+l;w+=65535){var L=w+65535;L>=o&&(c[u/8|0]=l,L=o),u=_y(c,u+1,n.subarray(w,L))}r.i=o}return yy(a,0,i+vy(u)+s)},g3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),x3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=g3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var v3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new Hi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return m3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},by=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Vi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function y3(n,e){return v3(n,e||{},0,0)}var wy=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=by(i,r[1]),r=r[0]),r instanceof Hi?t[o]=[r,a]:(t[o+="/"]=[new Hi(0),a],wy(r,o,t,i))}},dy=typeof TextEncoder<"u"&&new TextEncoder,_3=typeof TextDecoder<"u"&&new TextDecoder,M3=0;try{_3.decode(My,{stream:!0}),M3=1}catch{}function qu(n,e){if(e){for(var t=new Hi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(dy)return dy.encode(n);for(var s=n.length,r=new Hi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new Hi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return yy(r,0,o)}var qg=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Gd(9),e+=i+4}return e},py=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=qg(l);Vi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Gd(10),Vi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Vi(n,e,t.crc),Vi(n,e+4,r<0?-r-2:r),Vi(n,e+8,t.size)),Vi(n,e+12,c),Vi(n,e+14,h),e+=16,o!=null&&(Vi(n,e,u),Vi(n,e+6,t.attrs),Vi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var m in l){var x=l[m],g=x.length;Vi(n,e,+m),Vi(n,e+2,g),n.set(x,e+4),e+=4+g}return u&&(n.set(a,e),e+=u),e},b3=function(n,e,t,i,s){Vi(n,e,101010256),Vi(n,e+8,t),Vi(n,e+10,t),Vi(n,e+12,i),Vi(n,e+16,s)};function Sy(n,e){e||(e={});var t={},i=[];wy(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=qu(o),f=h.length,d=l.comment,m=d&&qu(d),x=m&&m.length,g=qg(l.extra);f>65535&&Gd(11);var p=u?y3(c,l):c,_=p.length,v=x3();v.p(c),i.push(by(l,{size:c.length,crc:v.d(),c:p,f:h,m,u:f!=o.length||m&&d.length!=x,o:s,compression:u})),s+=30+f+g+_,r+=76+2*(f+g)+(x||0)+_}for(var y=new Hi(r+22),b=s,T=r-s,S=0;S<i.length;++S){var h=i[S];py(y,h.o,h,h.f,h.u,h.c.length);var A=30+h.f.length+qg(h.extra);y.set(h.c,h.o+A),py(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+A+(h.m?h.m.length:0)}return b3(y,s,i.length,T,b),y}var us=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(m=>{d.push(`${t}		${m}`)}),d.push(`${t}	}`),d.join(`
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
${t}}`}},Xd=class{constructor(){this.textureUtils=null}setTextureUtils(e){this.textureUtils=e}parse(e,t,i,s){this.parseAsync(e,s).then(t).catch(i)}async parseAsync(e,t={}){t=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},t);let i=new Set,s={},r="model.usda";s[r]=null;let o=new us("Root","Xform"),a=new us("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let c="Scene",l=new us(c,"Xform");l.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${c}"`]),l.addMetadata("sceneName",`"${c}"`),t.includeAnchoringProperties&&(l.addProperty(`token preliminary:anchoring:type = "${t.ar.anchoring.type}"`),l.addProperty(`token preliminary:planeAnchoring:alignment = "${t.ar.planeAnchoring.alignment}"`)),a.addChild(l);let u,h={},f={};Ry(e,l,h,i,s,t);let d=I3(h,f,t.quickLookCompatible);u=Cy()+`
`+o.toString()+`

`+d.toString(),s[r]=qu(u),u=null;for(let x in f){let g=f[x];if(g.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");g=await this.textureUtils.decompress(g)}let p=w3(g.image,g.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let m=0;for(let x in s){let g=s[x],p=34+x.length;m+=p;let _=m&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[g,{extra:{12345:y}}]}m=g.length}return Sy(s,{level:0})}};function Ey(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function w3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var Ms=7;function Cy(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Ry(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=T3(u);s[f]=qu(Cy()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=S3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=D3(c,i):l=Iy(c,i);l&&(e.addChild(l),Ry(c,l,t,i,s,r))}}function Iy(n,e){let t=Ey(n,e),i=Py(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new us(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function S3(n,e,t,i){let s=Iy(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function Py(n){let e=n.elements;return`( ${Wd(e,0)}, ${Wd(e,4)}, ${Wd(e,8)}, ${Wd(e,12)} )`}function Wd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function T3(n){let e=new us("Geometry"),t=A3(n);return e.addChild(t),e}function A3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new us(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${E3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${C3(n)}]`),s.addProperty(`normal3f[] normals = [${Jg(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${Jg(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${R3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${Jg(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function E3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function C3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function Jg(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(Ms)}, ${r.toPrecision(Ms)}, ${o.toPrecision(Ms)})`)}return t.join(", ")}function R3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(Ms)}, ${1-s.toPrecision(Ms)})`)}return e.join(", ")}function I3(n,e,t=!1){let i=new us("Materials");for(let s in n){let r=n[s];i.addChild(P3(r,e,t))}return i}function P3(n,e,t=!1){let i=new us(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),m=o.rotation,x=Math.sin(m),g=Math.cos(m);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=g-1):(d.x+=x*f.x,d.y+=(1-g)*f.y);let p=new us(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new us(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(m*(180/Math.PI)).toFixed(Ms)}`),_.addProperty(`float2 inputs:scale = ${Ay(f)}`),_.addProperty(`float2 inputs:translation = ${Ay(d)}`),_.addProperty("float2 outputs:result");let v=new us(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${L3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===Ns?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===ln&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new us("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${Ty(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new st(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${Ty(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new st(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new st(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new st(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new st(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new st(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function Ty(n){return`(${n.r}, ${n.g}, ${n.b})`}function L3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Ay(n){return`(${n.x}, ${n.y})`}function D3(n,e){let t=Ey(n,e),i=Py(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new us(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(Ms)}, ${n.far.toPrecision(Ms)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(Ms):a=n.getFilmWidth().toPrecision(Ms),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(Ms):c=n.getFilmHeight().toPrecision(Ms),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(Ms);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(Ms);s.addProperty(`float focusDistance = ${u}`)}return s}function Yu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new An,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Ly(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=Ly(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Ly(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new qt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var lo=Object.freeze({width:210,height:297,caliper:.175}),Dy=lo.width/lo.height,Uy=2.8,Ya=Uy*Dy,pn=2/Dy,Ny=lo.caliper*Uy/lo.height,qo=lo.caliper*2/lo.width,Tr=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function Fy(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let g=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+g*l;i[x]=i[x-1]+Math.sqrt(g*g*c*c+p*p)}let m=Ya/i[n];o[h]=f;for(let x=1,g=1;x<=n;x++){let p=x*i[n]/n;for(;g<n&&i[g]<p;)g++;let _=(p-i[g-1])/(i[g]-i[g-1]);o[h+x]=f+m*(r(h+g-1)*(1-_)+r(h+g)*_-f),a[h+x]=d+m*(s[g-1]*(1-_)+s[g]*_-d)}}}}function U3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(pn*.5))**4}function Za(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+U3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/pn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function $a(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var zy=new WeakMap;function N3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=zy.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];zy.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function ky(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new Vt(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new lr,c=[],l=pn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let m=e[d];if(!m.visible)continue;let{matrixWorld:x,scale:g,material:p}=m,_=p.uniforms,v=_.cloth.value,y=p.transparent?m.renderOrder:0;if(f&&y<f.order)continue;let b=_.flexure?.value,T=(b?Math.abs(b.x)+Math.max(Math.abs(b.y),Math.abs(b.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(g.x,l*g.y,(T+.002)*g.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){Za(m.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),$a(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||N3(t[d],S.uv)&&(f={object:m,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function F3(n){let e=n.map(({pts:i,r:s})=>{let r=new ls(i.map(o=>new N(...o)),!1,"catmullrom",.5);return new Kr(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=Yu(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function z3(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new An;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new qt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,b)=>v.copyAt(b,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,m]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(m[1]-f[1])<(d[1]-f[1])*(m[0]-f[0]),g=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?g.push(v,y,v+1,y,y+1,v+1):g.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(g),l}function Oy(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function k3(n){let e=n.attributes.normal,t=new N;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function O3(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Ds(t);return r.colorSpace=Ln,r.userData.poseOnly=!0,r}function qd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?F3(l):c?z3(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let b=u.index.array;u.setIndex(Array.from(t?b.slice(y.start,y.start+y.count):b.slice(0,y.start)))}Za(h,h,f,v,t),u.computeVertexNormals()}r.side===fi&&Oy(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,m=t?O3(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new st(a?e.thread:16777215),g=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);g&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new un({color:x,side:r.side===ln&&!l?ln:xs,roughness:r.roughness??.79,metalness:g&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&m?.image&&!m.isDataTexture&&m.image.width>1&&m.image.height>1&&(p.map=m);let _=new Vt(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&$a(h,d.cloth?.value)&&u.computeVertexNormals(),k3(u),_}function By(n,e,t){let i=new vn;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=qd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(qd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new ys().setFromObject(i,!0),o=r.getCenter(new N);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function Vy(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function Hy(n,e){let t=new cs;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==ln)continue;let a=o.geometry,c=Oy(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=Yu([a,c]),o.material.side=xs,a.dispose(),c.dispose()}let r=await new Xd().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new oo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{Vy(n)}}var Zu;function Kg(){Zu?.()}function Gy(n,e){Kg();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,Zu===o&&(Zu=null),window.removeEventListener("pagehide",o),s.remove(),Vy(n))};Zu=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(Zu=null,s.remove(),c=new il({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let m=new cs,x=new Qn(60,1,.01,25),g=new vn;g.add(n),g.visible=!1,g.matrixAutoUpdate=!1,u=new Vt(new Eu(.055,.067,46).rotateX(-Math.PI/2),new Ea({color:16733490,side:ln})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new io(16776180,2.1);p.position.set(1,2,-1),m.add(g,u,p,new Ua(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(g.matrix.copy(u.matrix),g.matrixWorldNeedsUpdate=!0,g.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(m,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var Xy=(n,e,t)=>n+(e-n)*t,Wy=(n,e,t)=>"#"+new st(n).lerp(new st(e),t).getHexString();function qy(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?Wy(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?Wy(c,e.tint,e.environment):s.color},u=e.scatter>=0?Xy(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function Yy(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=vi[n.paper],h=vi[e?.paper]||u,f=e?.material||0,d=(g,p)=>Xy(g,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new st(h.color),f);for(let g of o)g.map?.userData.leaf?.paper||(g.color.copy(s.value),g.userData.sheetStock.value.copy(r.value),g.bumpScale=16e-5*r.value.z);for(let g of a)g.color.copy(s.value).multiplyScalar(.978);for(let g of c)g.color.set(n.binding);let m=e?.finish&&e.finish!==l.finish,x=m&&f>=.5?e.finish:l.finish;i.value.x=Object.keys(Hh).indexOf(x),i.value.y=l.strength/100*(m?Math.abs(1-2*f):1)}function Zy(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,Be((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new N(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new N(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function B3(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((g,[,p])=>g+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(g,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(g=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,b=Math.sin(v)*g,T=e*(o-t)+y*t,S=g*(a-t)+b*t;return{x:T,y:S,nx:y,ny:b,d:y*T+b*S}})),f=n.index?.array||u.map((g,p)=>p),d=[];for(let g=0;g<f.length;g+=3){let p=[u[f[g]],u[f[g+1]],u[f[g+2]]];for(let _ of h)for(let{nx:v,ny:y,d:b}of _){if(!p.length)break;let T=A=>v*A[0]+y*A[1]-b;if(p.every(A=>T(A)<1e-7))continue;let S=[];for(let A=0;A<p.length;A++){let w=p[A],M=p[(A+1)%p.length],C=T(w),I=T(M);C<=0&&S.push(w),C>0!=I>0&&S.push(w.map((D,k)=>D+(M[k]-D)*C/(C-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let g=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(g(v,s.z),g(y,s.z),g(v,r.z),g(v,r.z),g(y,s.z),g(y,r.z))}}if(!d.length||d[0].length!==l)return n;let m=new An,x=0;for(let[g,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];m.setAttribute(g,new qt(_,p.itemSize)),x+=p.itemSize}return m.normalizeNormals(),m}function $y(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?B3(o,r.userData.board||1,c,a):o,s.r=c)}}}function Yd(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function Zd(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=Yd(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var $u=class n extends Vt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Qn;let i=this,s=t.color!==void 0?new st(t.color):new st(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ji,h=new N,f=new N,d=new N,m=new Rt,x=new N(0,0,-1),g=new Yt,p=new N,_=new N,v=new Yt,y=new Rt,b=this.camera,T=new vs(r,o,{samples:l,type:Wo}),S=new $n({name:c.name!==void 0?c.name:"unspecified",uniforms:Fd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(A,w,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),m.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(h),b.lookAt(_),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=b.projectionMatrix;v.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(v)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-a,I.elements[14]=g.w,i.visible=!1;let D=A.getRenderTarget(),k=A.xr.enabled,U=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,b),A.xr.enabled=k,A.shadowMap.autoUpdate=U,A.setRenderTarget(D);let V=M.viewport;V!==void 0&&A.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};$u.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ju=new N;function Js(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ju.copy(e),Ju[i]=0,Ju.normalize();let l=.5*o/(o+a),u=1-Ju.angleTo(n)/c;return Math.sign(Ju[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ar=class n extends Ti{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new N,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=Js(x,l,"z","y",r,i),d[_+1]=1-Js(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Js(x,l,"z","y",r,i),d[_+1]=1-Js(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Js(x,l,"x","z",r,e),d[_+1]=Js(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Js(x,l,"x","z",r,e),d[_+1]=1-Js(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Js(x,l,"x","y",r,e),d[_+1]=1-Js(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Js(x,l,"x","y",r,e),d[_+1]=1-Js(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Jy=`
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
`,Ky=Jy+`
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
`,jy=`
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
`,Qy=`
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
`;function e_(){return{skyInfo:{value:new Yt(0,1,1,1)},skyTop:{value:new st},skyFoot:{value:new st},skyPhoto:{value:null},roomLight:{value:new Yt},edgeA:{value:new st},edgeB:{value:new st},edgeArt:{value:null},edgeStyle:{value:0}}}function V3(n){let e=new $u(new bn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function H3(n){let e=new un({roughness:.65}),t=new un({roughness:.8}),i=new un({roughness:.63}),s=new un({roughness:.79}),r=[[new Ar(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Ar(1.991,2.81,.131,2,.009),t,.043,0,.09],[new bn(2.026,2.853),i,.008,0,.1805],[new bn(.171,2.827),s,-1.035,0,.0895]],o=new Si,a=r.map(([c,l,u,h,f],d)=>{let m=new pu(c,l,84);m.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],m.frustumCulled=!1,m.castShadow=d===0,m.receiveShadow=!0,n.add(m);let x=new Rt().compose(new N(u,h,f),new Nn().setFromEuler(new es(0,d===3?-Math.PI/2:0,0)),new N(1,1,1));return{mesh:m,local:x}});return(c,l,u,h,f,d,m,x)=>{let g=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let b=0;b<y;b++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,m+d*b),o.rotation.set(0,0,.046*Math.sin(b*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:A,local:w}of a)A.setMatrixAt(g,new Rt().multiplyMatrices(o.matrix,w));g++}}for(let{mesh:p}of a)p.visible=!!g,p.count=g,p.instanceMatrix.needsUpdate=!0}}function t_(n,e,t,i,s){let r=new Vt(new bn(2,2),new $n({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:Jy+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new vn;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new vn;o.add(a);let c=H3(a),l=new un({roughness:.64}),u=new Vt(new Ia(1,1,1,96),l),h=new Vt(new Ar(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let g of[u,h])g.castShadow=!0,g.receiveShadow=!0,o.add(g);let f,d=0,m="",x;return{step(g,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,g)*.001,!0)},prepare(g,p,_,v,y,b,T,S,A){let w=g.design,M=w.stage,C=w.build,I=p("backdrop"),D=I?.image,k=A??d,{width:U,height:V}=s.domElement,se=M.sky==="photo"&&!I?"color":M.sky,Y=Object.keys(Gh).indexOf(M.ground),de=se!=="stock"||Y>0||M.mount!=="none"||M.copies>1||M.stack>1||!!M.float||M.window!=="none";r.visible=!S&&(se!=="stock"||M.ground==="white"),i.skyTop.value.set(se==="stock"?"#ffffff":M.color),i.skyFoot.value.set(M.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(Kp).indexOf(se),D?U*D.height/V/D.width:1,U,V);let xe=M.float*.011,ne=v*(M.stack-1),we=M.mount==="none"?0:M.height*.01,ee=xe*(1+.166*Math.sin(k*1.41)),fe=ne+we;i.roomLight.value.set(["none","panes","blinds"].indexOf(M.window),k*M.drift*.013,Y,Math.min(1,fe*4+ee*3)),i.edgeA.value.set(C.ink),i.edgeB.value.set(C.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=C.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(C.edge);let B=y?1.06:2.08,z=(B+Math.ceil((M.copies-1)/2)*2.35)*t.x,O=[y,M.copies,M.stack,v,g.binding,C.ink,C.edge,w.media.spine,!!p("spine")].join("|");(m!==O||_!==x)&&(c(g,w,t,_,p,v,-ne,B),m=O,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-fe,o.visible=!b,h.visible=M.mount==="block"||M.mount==="plate",u.visible=M.mount==="disc",h.scale.set(z+.49,t.y*1.88,we);let $=Math.hypot(z,t.y*1.62)+.27;u.scale.set($,we,$),h.position.z=u.position.z=-ne-we*.5-.003,l.color.set(M.standColor),l.transparent!==(M.mount==="plate")&&(l.transparent=M.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let he=!S&&!b&&M.ground!=="none"&&(!T||de),_e=he&&["glass","steel","mirror"].includes(M.ground)&&M.reflection>0;return _e&&!f&&(f=V3(n)),f&&(f.visible=_e,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=M.reflection*.01*(M.ground==="mirror"?1:M.ground==="glass"?.52:.29)),{visible:he,custom:de,lifted:ee,shift:fe,at:k,pitch:xe*.073*Math.cos(k*1.23),yaw:xe*.08*Math.sin(k*.92),scale:M.copies>1?Math.max(1,z/B*.92):1+Math.min(.6,(fe+xe)*.215)}},orient(g){f&&(f.visible=f.visible&&g)}}}function n_(n){let e=new cs,t=new Na(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new Ye},px:{value:new Ye},invertPV:{value:new Rt},oldPV:{value:new Rt}},a=new $n({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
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
 }`});e.add(new Vt(new bn(2,2),a));let c=new Rt;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:m,height:x}=n.domElement;(!i||i.width!==m||i.height!==x)&&(i?.dispose(),s=-1,i=new vs(m,x,{depthTexture:new Ra(m,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/m,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let g=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&g>0&&g<.24?d.blur/100*Math.min(2,1/(24*g)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:Ka,max:uo,sin:bs,cos:$d,exp:jg,abs:i_,sqrt:rl,PI:Ja}=Math;function G3(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=rl(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function s_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=i_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function r_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*Ja/180,a=$d(o)*n.wind/100,c=bs(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*Ja/180,f=n.depth/100,d=s*n.x/100,m=r*n.y/100,x=n.tether/100,g=i_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,b,T,S=1)=>{let A=1/rl(S),w=uo(0,i-.18*(S-1)*(1-jg(-i*2))),M=y*2.39996,C=w*1.63+M,I=A*(.68+.21*bs(C)+.09*bs(C*2.27))*(1-jg(-2*T)),D=l*jg(-2.41*T)*bs(T*Ja*3.6)*bs(T*Ja),k=v.x*(1+D)+a*s*.61*I+u*s*.12*(bs(w*1.56+M)+.36*$d(w*3.35+y)),U=v.y*(1+D)+c*r*.68*I+u*r*.16*($d(w*1.79+M)+.31*bs(w*4.12-y)),V=v.z*f+u*2*bs(w*2.1+y*1.1)+(f-1)*3.2*bs(M),se=U-p*G3(uo(0,r*.84+p*U),g*rl(S),.08+.78*l,uo(0,w-b*.45)),Y=x*(1+.08*l*bs(3*w+M))*(.91+.09*T),de=n.paper&&n.collisions?uo(0,Y-.48):0,xe=1-Y+de*de/(de+.25);return _.dx=T*(k*xe+d*Y-v.x),_.dy=T*(se*xe+m*Y-v.y),_.dz=T*(Ka(30,V*xe+n.z*Y+.008*b*x)-v.z),_.angle=T*h*w,_.curl=T*((.16*u+.001*n.wind)*$d(3.41*w+M)+l*.14*bs(C))*Ka(1.2,.72+.63*l),_}}function o_(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=Ka(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?uo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function a_(n,e=1){let t=Ka(2.5,uo(.42,n/140));return{mass:t,flex:Ka(1.95,uo(.22,(t*e)**-1.42))}}function c_(n,e,t,i){let s=.23+.17*i+.08/rl(t),r=Ka(1,.79+.09*i+.076/rl(t)),o=Ka(1,uo(0,(n/e-s)/(r-s))),a=Be(o/.8),c=uo(0,(o-.73)/.27),l=.125*bs(c*Ja)*(1-c)/rl(t);return{slide:a,hop:l,rest:Be(o),impact:bs(o*Ja)*bs(o*Ja)}}var ol=`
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
`;function Qg(n,e=!1){let t=ol.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),i=ol.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",t);if(t<0||i<0)return ol;let s=n?10:14,r=n?16:28;return ol.slice(0,t)+`#if defined( SHADOWMAP_TYPE_PCF )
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
  for(int i=0;i<${s};i++){
    float t=(float(i)+.45)/${s}.;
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
  for(int i=0;i<${r};i++){
    float t=(float(i)+.5)/${r}.;
    vec2 delta=disk*radius*sqrt(t);
    float depth=z+dot(slope,delta)-.038*length(delta);
    shadow+=(1.5-t)*texture2DCompare(shadowMap,uv+delta,depth);
    disk=spin*disk;
  }
  shadow/=${r}.;
  ${e?`
  // When the turning leaf lines up with the key its footprint can be
  // narrower than one depth texel. Resolve the contact in paper space
  // and retain the depth map for the rest of the scene.
  if(flatTurn>0. && abs(bookPoint.x)<.58){
    float contact=1.-smoothstep(.22,.58,abs(bookPoint.x));
    shadow=mix(shadow,foldVisibility(bookPoint,shadowRadius),contact);
  }`:""}
 `+ol.slice(i)}var l_=`
 uniform vec2 paperTrace[21];
 vec2 tracePoint(int i, float y){
   vec2 b=paperTrace[i+7];
   return mix(b,y<0.?paperTrace[i]:paperTrace[i+14],min(abs(y)/1.4,1.));
 }
 // Project the bent sheet onto the open spread from a finite light.
 // The sewn edge is fixed. Measure each strip's height from that edge
 // so the tiny offset between mesh faces cannot cast a detached line.
 float foldVisibility(vec3 p,float radius){
   vec2 root=tracePoint(0,p.y);
   float side=p.x<root.x?-1.:1.,d=abs(p.x-root.x);
   vec2 cone=radius*.059*(1.+raySlope*raySlope);
   float blocked=0.;
   for(int i=1;i<7;i++){
     vec2 tip=tracePoint(i,p.y);
     float h=max(0.,tip.y-root.y);
     float span=side*(tip.x-root.x-raySlope.x*h);
     float blur=.002+h*cone.x;
     float cover=smoothstep(-blur,blur,span-d);
     // The ray can clear the head or tail of the page near its ends.
     float z=h*d/max(.002,max(span,d));
     float edge=.004+z*cone.y;
     float lip=1.4-abs(p.y+raySlope.y*z);
     blocked=max(blocked,cover*smoothstep(-edge,edge,lip));
   }
   return 1.-blocked;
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
`;function u_(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Ds(e);return i.anisotropy=4,i}var h_=`
 uniform vec2 pileHeight;
 uniform float flatTurn;
 varying vec3 bookPoint;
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
`;function g_(n,e,t){let i=new vn;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new vn,r=new vn;i.add(s,r);let o=new un({roughness:.82}),a=new un({color:14276817,metalness:.38,roughness:.23}),c=new un({roughness:.73,side:ln});function l(I,D,k,U,V,se,Y){let de=new Vt(k,U);return de.name=D,de.castShadow=de.receiveShadow=!0,de.position.set(V,se,Y),I.add(de),de}function u(I,D,k,U,V,se,Y,de,xe){return l(I,D,new Ar(k,U,V,2,Math.min(.01,V*.41,k*.41,U*.41)),se,Y,de,xe)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new ls([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new N(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new Kr(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new un({roughness:.43,alphaTest:.32}),m=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new xu(.253,72),d,-.514,-.86,.203);m.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new bn(.58,.58),new un({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let g=new Iu({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:ln});g.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,g,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new Ho;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new La(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let b=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,D,k)=>{I.material.color.set(D?16777215:k),I.material.map!==D&&(I.material.map=D||null,I.material.needsUpdate=!0)},A=0,w=0,M;function C(){r.position.set(-2.44*A,.14*A,.115*Math.sin(Math.PI*A)),r.rotation.z=.052*A}return{assign(I){let D=I.build;s.visible=D.elastic,o.color.set(D.accent),f.visible=T.visible=D.clip,p.visible=D.plastic;let k=t(I.media.sticker);if(m.visible=D.seal&&!k,x.visible=D.seal&&!!k,d.color.set(D.accent),S(x,k,D.accent),k){let V=k.image.width/k.image.height;x.scale.set(Math.min(1,V),Math.min(1,1/V),1)}let U=I.media.jacket?.203:.18;m.position.z=x.position.z=U+.003,f.position.z=U,r.visible=D.box,c.color.set(D.boxColor),S(b,t(I.media.caseArt),D.boxColor),M!==D.slide&&(M=D.slide,w=A=M/100),C()},update(I){if(!T.visible)return;let D=I.geometry.attributes.position,k=D.count-1;T.position.set(D.getX(k)-.31,D.getY(k)+.012,D.getZ(k)+.006)},get open(){return w>.5},get extension(){return r.visible?A:0},toggle(){return w=w>.5?0:1,w},step(I){return A===w?!1:(A=Math.abs(A-w)<.002?w:w+(A-w)*Math.exp(-I*.006),C(),!0)}}}function e0(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of Bp(e,s.page,t))i.set(r,s);return i}function Jd(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,m=r*e.height/100,x=Math.max(1,Math.min(d,m)*e.size/200),g=x*s/d,p=x*r/m;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=g*2*i.width/v,b=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-b/2,y,b),a.restore()}return o}let _=(v,y)=>{a.beginPath();let b=g+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,b,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-b,f-S,b*2,S*2,Math.min(S,b*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function x_(n,e,t,i,s){let r=new vn;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new Jr(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function m(B,z,O){let $=new Vt(z,new un({roughness:.72,side:ln,...O}));return $.castShadow=$.receiveShadow=!0,$.visible=!1,B.add($),$}function x(B,z,O,$,he,_e,Ie=0){let Je=m(B,new bn(z,O),{});return Je.position.set($,he,_e),Je.rotation.y=Ie,Je}let g=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(B=>B.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&B.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new vn;r.add(y);let b=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=m(y,new Ti(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let A=m(y,new Ti(.26,2.878,.005),{color:16051938});A.position.set(.916,0,.182);let w=m(y,new Ti(.012,2.882,.021),{color:16051938});w.position.set(1.043,0,.187);let M=m(n,new bn(1,1,6,80),{roughness:.41}),C=m(r,new bn(1,1,6,28),{roughness:.41}),I=[-1,1].map(B=>({side:B,sheet:n.children.find(z=>z.name===(B<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:m(n,new bn(1,1,40,36),{}),amount:0,goal:0}));function D(B,z){B.visible=!!z,B.material.map!==z&&(B.material.map=z||null,B.material.needsUpdate=!0)}let k={side:1,sheet:n.children.find(B=>B.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:m(n,new bn(1,1,40,36),{}),amount:0,goal:0};for(let B of I)B.obj.userData.board=B.side;let U=B=>o.get(B)?.texture,V=g_(r,n,U);function se(){V.assign(c.design);let B=c.design.media;D(g,U(B.back)),D(_,U(B.back)),D(v,U(B.spine));let z=!!U(B.jacket);D(b,U(B.jacket)),D(T,U(B.back)||U(B.jacket)),y.visible=z&&h<.997,S.visible=A.visible=w.visible=z,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function Y(B){if(o.has(B))return o.get(B).promise;let z={};o.set(B,z);let O=new Image;return O.src=i(B),z.promise=O.decode().then(()=>{if(o.get(B)!==z)return;let $=Math.min(1,2304/Math.max(O.naturalWidth,O.naturalHeight)),he=document.createElement("canvas");he.width=Math.max(1,Math.round(O.naturalWidth*$)),he.height=Math.max(1,Math.round(O.naturalHeight*$));let _e=he.getContext("2d");B!==c.design.media.sticker&&!c.design.leaves.some(Je=>Je.stencil===B)&&(_e.fillStyle="#fff",_e.fillRect(0,0,he.width,he.height)),_e.drawImage(O,0,0,he.width,he.height);let Ie=z.texture=new Ds(he);Ie.colorSpace=Ln,Ie.anisotropy=4,se()}).catch(()=>{o.get(B)===z&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),z.promise}function de(B){let z=B.design;c?.design.media.jacket!==z.media.jacket&&(f=h=0),c=B;let O=new Set(Object.keys(z.media).filter($=>$!=="music").map($=>z.media[$]).filter(Boolean));for(let $ of z.leaves)$.wing&&$.art&&O.add($.art),$.stencil&&O.add($.stencil);for(let[$,he]of o)O.has($)||(he.texture?.dispose(),o.delete($));u=Promise.all([...O].map(Y)),M.material.color.set(z.ribbonColor),C.material.color.copy(M.material.color),se()}function xe(B){let z=B.sheet.geometry.attributes,O=1;for(;O<z.uv.count&&z.uv.getY(O)===z.uv.getY(0);)O++;return{pos:z.position,w:O,h:z.uv.count/O-1}}function ne(B,z){let{side:O,obj:$}=B,he=B.leaf,_e=B===k;if($.visible=!!he?.wing&&(!_e||z.turning),!$.visible)return;D($,U(he.art)||d),$.material.color.set(he.art?16777215:16118505);let Ie=$.geometry.attributes.position,Je=$.geometry.attributes.uv,{pos:L,w:Me,h:be}=xe(B),ge=(1-B.amount)*Math.PI,ae=he.wing*.0196*he.width/100;for(let Ne=0;Ne<Ie.count;Ne++){let Te=Je.getY(Ne)*be,ze=Math.floor(Te),yt=Te-ze,mt=(ze+1)*Me-1,P=Math.min(L.count-1,mt+Me),R=O===1?Je.getX(Ne):1-Je.getX(Ne),K=L.getX(mt)*(1-yt)+L.getX(P)*yt,le=L.getZ(mt)*(1-yt)+L.getZ(P)*yt,Ce=L.getY(mt)*(1-yt)+L.getY(P)*yt,pe=Math.atan2(L.getZ(mt)-L.getZ(mt-1),O*(L.getX(mt)-L.getX(mt-1))),at=ge+pe,Xe=.006+.017*Math.sin(R*Math.PI)*Math.sin(ge),ot=ae*R,je=K+O*(ot*Math.cos(at)-Xe*Math.sin(pe)),De=le+ot*Math.sin(at)+Xe*Math.cos(pe);if(he.fold==="poster"){let Ge=ae*.72;je=K,De=le+.011;for(let it=0;it<4;it++){let et=Math.min(1,Math.max(0,4*R-it))*Ge,We=Math.max(0,Math.min(1,B.amount*1.48-.16*it)),ht=pe+(it%2===0?Math.PI-.016:.014)*(1-We);je+=O*et*Math.cos(ht),De+=et*Math.sin(ht)}}else if(he.fold==="photo"||he.fold==="card"){let Ge=B.amount,it=Math.sin(Math.PI*Ge),et=ae*(he.fold==="photo"?.8:.91),We=et*(he.fold==="photo"?1.14:.614),ht=O*(.14+.52*Ge+.24*it),W=(Je.getX(Ne)-.5)*et,Fe=(Je.getY(Ne)-.5)*We;je=O*(.84+Ge*1.57)+W*Math.cos(ht)-Fe*Math.sin(ht),Ce=.33-1.64*Ge+W*Math.sin(ht)+Fe*Math.cos(ht),De=(.046+Math.max(.16,le))*(1-Ge)+.021+it*(.49+W*.17+Fe*.21)}else if(he.fold==="concertina"){let Ge=ae/1.6,it=(1-B.amount)*Math.PI*.975+.025;je=K,De=le+.007;for(let et=0;et<3;et++){let We=Math.min(1,Math.max(0,3*R-et))*Ge,ht=pe+(et%2===0?it:.015);je+=O*We*Math.cos(ht),De+=We*Math.sin(ht)}}else if(he.fold==="pocket"){let Ge=Math.abs(R-.5)*2,it=Math.max(0,(Te/be-.58)/.42),et=(.58+.29*Ge)*Math.min(1,Te/be/.58),We=it*(.36-.29*Ge);Ce=L.getY(0)+(L.getY(be*Me)-L.getY(0))*(et+We*(1-2*B.amount)),je=K-O*ot*Math.cos(pe),De=le-O*(K-je)*Math.sin(pe)+.035+.05*Math.sin(R*Math.PI)+We*.9*Math.sin(B.amount*Math.PI)+.02*it}else if(B.amount<.5){let Ge=(Me-1)*R*he.wing/100,it=mt-Math.floor(Ge),et=Ge%1,We=Math.min(L.count-1,it+Me),ht=Ae=>(Ae(it)*(1-et)+Ae(it-1)*et)*(1-yt)+(Ae(We)*(1-et)+Ae(We-1)*et)*yt,W=(1-2*B.amount)**3,Fe=Math.atan2(L.getZ(it)-L.getZ(it-1),O*(L.getX(it)-L.getX(it-1)));je+=(ht(Ae=>L.getX(Ae))-O*Xe*Math.sin(Fe)-je)*W,De+=(ht(Ae=>L.getZ(Ae))+Xe*Math.cos(Fe)-De)*W}Ie.setXYZ(Ne,je,Ce,De)}Ie.needsUpdate=!0,$.geometry.computeVertexNormals(),$.geometry.boundingSphere=null}function we(B,z,O){let $=B.geometry.attributes.position,he=B.geometry.attributes.uv,_e=c.design.ribbon,Ie=O.ribbonHere;if(B.visible=!!_e,!B.visible)return;let Je=O.ribbonSide??(_e<O.page?-1:1);B.userData.board=Je;let{pos:L,w:Me,h:be}=xe(I[Je===1?1:0]);for(let ge=0;ge<$.count;ge++){let ae=he.getX(ge)-.5,Ne=1-he.getY(ge),ze=1-(.11+.89*(z?0:O.ribbonExposure??(Ie?1:0)))*(1-Ne),yt=1.392-ze*3.1+(Ne>.98?ae*.04:0),mt=.145+.326*ze+.066*Math.sin(5.1*ze),P=Math.round(Math.max(0,Math.min(1,.5+yt/2.8))*be)*Me+Math.round(mt/1.98*(Me-1)),R=yt<-1.4?Math.max(.007,.04-(Math.abs(yt)-1.4)*.13):Ie||O.ribbonExposure>0?L.getZ(P)+.011:.041;$.setXYZ(ge,(z?-.956+mt:Je*mt)+ae*.063,yt,(z?.105:R)+.002*Math.cos(ae*6)+.012*Math.sin(21*ze)*Math.max(0,ze-.9)*4)}$.needsUpdate=!0,B.geometry.computeVertexNormals(),B.geometry.boundingSphere=null}function ee(B){l=B,V.update(I[1].sheet);for(let z of I){let O=z.side<0?B.leftLeaf:B.rightLeaf,$=O?.page;z.leaf?.page!==$&&(z.amount=a.get($)??0),z.leaf=O,z.goal=a.get($)??0,ne(z,B)}k.leaf=B.turnLeaf,k.amount=a.get(k.leaf?.page)??0,ne(k,B),we(M,!1,B),we(C,!0,B)}function fe(B){let z=V.step(B),O=($,he)=>$===he||(z=!0,Math.abs($-he)<.002)?he:$+(he-$)*(1-Math.exp(-B*.007));if(h=O(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!b.material.map&&h<.997,l)for(let $ of I)$.amount!==$.goal&&($.amount=O($.amount,$.goal),ne($,l));return z}return{finish:de,update:ee,step:fe,get ready(){return u},file:U,art:B=>U(c?.design.media[B]),get front(){return U(c.design.media.front)},get mask(){return U(c.design.media.mask)},get caseOpen(){return V.open},get caseExtension(){return V.extension},toggleCase(){let B=V.toggle();return t(),B},get center(){return I.reduce((B,z)=>B+z.side*z.amount*(z.leaf?.wing||0)*.0098*(z.leaf?.fold==="poster"?2.88:z.leaf?.fold==="concertina"?1.87:["card","photo"].includes(z.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,k].map(B=>B.amount*(B.leaf?.wing||0)/100*(B.leaf?.fold==="poster"?3.26:B.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(B){let z=I.find(O=>O.leaf?.page===B);z&&(z.goal=1-z.goal,a.set(B,z.goal),t())}}}var{PI:Ku,cos:W3,sin:X3}=Math;function v_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new Ia(h,h,f,32);d.rotateX(Ku/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,m=u?.119:.139,x=u?.132:.119,g=(_,v)=>[f+m*W3(_),v,d+x*X3(_)],p=(_,v,y,b=0,T=34)=>Array.from({length:T+1},(S,A)=>g(_+(v-_)*A/T,y+b*A/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,A=u?.73:.19,w=o?p(A-Ku,A+Ku,S-c/2,c):p(A,A+Ku*1.89,S);if(i(h,l,w,o?.0095:.0068,44),!o&&T<0){let M=A+Ku*1.89;i(h,l,[g(M,S),g(M+.06,S+.012),g(M+.06,S+.03),g(M,S+.042)],.0068,12)}}let b=u?[-.903]:[-.134,.134];for(let T of b){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ti(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new N((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function y_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",m=["case5","case9","case8"].includes(f);for(let ee of a)l.includes(ee.name)&&(ee.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(ee.name)&&o.push([ee.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===e&&(ee.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===n&&(ee.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,g=d?0:(x+.001)/1.979;for(let[ee,fe]of c){for(let B=0;B<ee.count;B++)ee.setXY(B,(fe[2*B]-g)/(1-g),.5+(fe[2*B+1]-.5)/(1-g));ee.needsUpdate=!0}if(d)return;let p=new Map;function _(ee,fe,B){if(B.index){let O=B.toNonIndexed();B.dispose(),B=O}let z=ee+"/"+fe;p.has(z)||p.set(z,{where:ee,kind:fe,list:[]}),p.get(z).list.push(B)}function v(ee,fe,B,z,O,$,he,_e,Ie=.0018){let Je=new Ar($,he,_e,3,Math.min($/2,he/2,_e/2,Ie));Je.translate(B,z,O),_(ee,fe,Je)}function y(ee,fe,B,z,O,$,he,_e,Ie){v("shut",fe,B,z,O,$,he,_e,Ie),v(ee?"front":"back",fe,(ee?-1:1)*(B+1.0695),z,ee?.1746-O:O,$,he,_e,Ie)}function b(ee,fe,B,z,O=28){let $=new ls(B.map(([he,_e,Ie])=>new N(he,_e,Ie)));_(ee,fe,new Kr($,O,z,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",A=f==="flap",w=f==="wire",M=f==="coil",C=w||M,I=f==="screws",D=f==="japanese",k=f==="coptic",U=f==="swiss",V=m&&f!=="case8"||U?"linen":"paper",se=m?2.858:2.847,Y=S?-1.078:U?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,de=f==="case8"?.039:m?.018:.009,xe=f==="case9"?"ivory":V;function ne(ee,fe,B){let z=new Ho(ee.map(([$,he])=>new Ye($,he))),O=new La(z,{steps:1,depth:B,bevelEnabled:!1});O.rotateX(Math.PI/2),O.translate(0,B/2,0),_("shut",fe,O)}if(T||S||f==="case5"||U){let fe=[],B=T?.037:U?.005:S?.045:.032,z=T?.087:S?.084:.086;for(let $=0;$<=36;$++){let he=$/36*Math.PI;fe.push([Y-de*.5+B*(1-Math.sin(he)),.0875-z*Math.cos(he)])}let O=fe.map(([$,he])=>[$+de*.73,.0875+(he-.0875)*(1-de*4)]);ne([[-.941,.0875-z],...fe,[-.941,.0875+z],[-.941,O.at(-1)[1]],...O.reverse(),[-.941,O.at(-1)[1]]],V,se)}else!C&&!I&&!k&&!D&&v("shut",V,Y,0,.0875,de,f==="case9"?2.805:se,f==="case9"?.126:.171,.008);!C&&!I&&!k&&!D&&v("open",V,U?.04:0,0,.008,S?.36:U?.39:.24,se,.013,.005);for(let ee of[!0,!1]){let fe=ee?.164:.011,B=f==="case8"?-.959:-.948;!T&&!S&&!U&&!C&&!I&&!k&&!D&&f!=="case5"&&v("shut",V,(Y+B)/2,0,f==="case9"?ee?.147:.028:fe,B-Y+.008,se,f==="case9"?.006:.019,.005);let z=ee?.1757:4e-4;if(x>.001&&(y(ee,xe,-.962+x/2,0,z,x,se,.0036,.0014),!T&&!C&&y(ee,"score",-.963+x,0,z,.0036,se-.004,.0039,.0015)),f==="glue"||S){let O=S?[-.917,-.879]:[-.9];for(let $ of O)y(ee,"score",$,0,z,.0036,se-.004,.0028,.001),y(ee,"ivory",$+.0029,0,z,.0013,se-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let O=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let $ of[-1,1])y(ee,O,.031,$*1.426,fe,1.987,.009,.023,.003),f==="case8"&&y(ee,"paper",.031,$*1.43,z,1.99,.016,.009,.003);y(ee,O,1.021,0,fe,.009,2.851,.023,.003),f==="case8"&&(y(ee,"paper",-.951,0,fe,.02,2.861,.033,.005),v("shut","score",-.978,0,fe,.011,2.845,.023,.004)),f==="case9"&&y(ee,"ivory",-.964,0,fe,.017,2.855,.029,.003)}}if(U&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(C||I||D||k)&&v_(f,{add:_,box:v,tube:b,trim:i}),S){for(let ee=0;ee<8;ee++){let fe=.038+ee*.01435;b("shut","ivory",[[-.986,-1.401,fe-.006],[-.999,-1.401,fe],[-.986,-1.401,fe+.006]],.00145,12),b("shut","ivory",[[-.986,1.401,fe-.006],[-.999,1.401,fe],[-.986,1.401,fe+.006]],.00145,12)}for(let ee of[-1,1])v("open","ivory",ee*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let ee of[-1,1]){v("shut","ivory",-.991,ee*1.405,.088,.018,.012,.114);for(let fe=0;fe<16;fe++){let B=.034+fe*.0071;b("shut",fe%2?"gold":"linen",[[-.99,ee*1.397,B],[-.997,ee*1.413,B+.002],[-.984,ee*1.407,B+.003]],.0033,10)}}for(let ee=0;ee<3;ee++){let fe=["ruby","gold","blue"][ee],B=.055+ee*.032,z=(O,$,he,_e)=>{let Ie=new bn(.056,.22,6,24),Je=Ie.attributes.position;for(let L=0;L<Je.count;L++){let Me=Je.getX(L),be=Je.getY(L)/.22+.5;Je.setXYZ(L,$+Me+(.018+ee*.059)*be*be,he+(.222+ee*.033)*be+Me*.36*be,_e+.021*Math.sin(be*5+ee*.6)+.002*Math.cos(Me*115))}Ie.computeVertexNormals(),_(O,fe,Ie)};z("shut",-.915,1.377,B),z("open",.118+ee*.039,1.373,.047+ee*.008)}}if(A){for(let ee of[-1,1])b("shut","ivory",[[.275,ee*1.424,.033],[.91,ee*1.424,.033],[1.028,ee*1.424,.029],[1.026,ee*1.424,.009],[.956,ee*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let ee of[-1,1])y(!1,"ivory",.65,ee*1.421,.026,.732,.004,.004);for(let ee=0;ee<8;ee++)v("shut","thread",-.985,1.401,.037+ee*.01435,.019,.004,.003)}if(T){let ee=f==="staples",fe=f==="knot",B=ee?"wire":"thread";for(let z of[!0,!1]){let O=z?"shut":"open",$=(_e,Ie=0,Je=0)=>z?[Y-de/2-Ie,_e,.088+Je]:[Je,_e,.057+Ie],he=_e=>{let Ie=new Cu(fe?.013:.0062,12,8);Ie.scale(...z?[.34,1,1]:[1,1,.34]),Ie.translate(...$(_e,8e-4)),_(O,"hole",Ie)};if(ee)for(let _e of[-.68,.68]){let Ie=_e-.077,Je=_e+.077;if(he(Ie),he(Je),z)b(O,B,[$(Ie,-.01),$(Ie,.003),$(Ie+.009,.005),$(Je-.009,.005),$(Je,.003),$(Je,-.01)],.0037,36);else for(let L of[-1,1])b(O,B,[$(_e+L*.077,-.009),$(_e+L*.077,.004),$(_e+L*.064,.006),$(_e+L*.022,.003)],.0034,18)}else if(fe){let _e=(Ie,Je)=>{let L=new ls(Ie.map(ge=>new N(...$(...ge)))),Me=Math.max(24,Math.ceil(L.getLength()*222)),be=L.computeFrenetFrames(Me,!1);for(let ge=0;ge<3;ge++){let ae=[];for(let Ne=0;Ne<=Me;Ne++){let Te=Ne*.89+ge*2*Math.PI/3;ae.push(L.getPointAt(Ne/Me).addScaledVector(be.normals[Ne],Je*.49*Math.cos(Te)).addScaledVector(be.binormals[Ne],Je*.49*Math.sin(Te)).toArray())}b(O,ge===1?"ply":"thread",ae,Je*.59,Me)}};for(let Ie of[-1.12,0,1.12])he(Ie);for(let Ie of[-1,1])_e([[0,-.004],[Ie*.022,.01],[Ie*.53,.009],[Ie*1.102,.009],[Ie*1.12,-.004]],.0083),z&&(_e([[Ie*.005,.008],[Ie*.019,.021,.009],[Ie*.013,.043,.013],[-Ie*.013,.041,.002],[-Ie*.017,.026,-.003],[0,.018,.011]],.009),Ie<0?_e([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):_e([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let _e=0;_e<43;_e++){let Ie=-1.333+_e*.062,Je=8e-4*Math.sin(_e*12.23);he(Ie),b(O,B,[$(Ie,-.003,Je),$(Ie+.006,.003,Je),$(Ie+.031,.004,Je),$(Ie+.056,.003,Je),$(Ie+.062,-.003,Je)],.003,16)}he(1.333),z&&b(O,B,[$(1.333),$(1.384,.008),$(1.421,.012,.008),$(1.457,.028,.018)],.0024)}}}let we={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:ee,kind:fe,list:B}of p.values()){let z=Yu(B);B.forEach(Je=>Je.dispose());let O=fe==="wire"||fe==="brass",$=fe==="linen",he=new un({color:we[fe]??16777215,side:ln,roughness:O?.23:$?.86:["ruby","blue","gold"].includes(fe)?.34:.66,metalness:O?.57:0});Object.hasOwn(we,fe)||o.push([he,["thread","ply"].includes(fe)?"thread":"binding",fe==="score"?.39:fe==="ply"?.7:1]);let _e=new Vt(z,he);ee==="shut"&&T&&["thread","ply","wire","hole"].includes(fe)&&(_e.userData.atFold=!0),_e.name=$?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+fe,fe==="enamel"&&(he.roughness=.24,he.metalness=.14),(fe==="thread"||fe==="ply"||fe==="wire")&&(he.roughness=O?.18:.82),_e.castShadow=!0,_e.receiveShadow=!0,(ee==="shut"?e:ee==="open"?n:n.children.find(Je=>Je.userData.board===(ee==="front"?-1:1)&&Je.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(_e),r.push(_e),t(_e)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let m=kr(f);for(let x of a)l.includes(x.name)&&(x.visible=m&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=m);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,g,p]of o)x.color.set(f[g]).multiplyScalar(p)}}function __(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function M_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,m,x,g,p,_){let v=d[m],y=d[m+x],b=g===0?2*v-y:d[m-x],T=g+2>p?2*y-v:d[m+x*2];return v+.5*_*(y-b+_*(2*b-5*v+4*y-T+_*(3*(v-y)+T-b)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,m]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let g=0;g<=o;g++){let p=Math.min(s-1,Math.floor(g/2));for(let _=0;_<3;_++)l[(x*(o+1)+g)*3+_]=u(m,(x*(s+1)+p)*3+_,3,p,s,g/2-p)}for(let x=0;x<=a;x++){let g=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(g*(o+1)+p)*3+v,(o+1)*3,g,r,x/i-g);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:ei,sin:tn,cos:Ci,exp:ks,max:Zo,min:ho,sqrt:b_}=Math,Ks=n=>Zo(0,ho(1,+n||0)),Kd=16776956;function q3(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=ho(255,Zo(0,u)),i[l+3]=255}let o=new Jr(i,n,e,ts);return o.wrapS=o.wrapT=cr,o.generateMipmaps=!0,o.magFilter=Bi,o.minFilter=$s,o.anisotropy=4,o.needsUpdate=!0,o}function Yo(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function ju(n,e){let t=new An;return t.setAttribute("position",new en(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function al(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],m=s[u+1]-s[l+1],x=s[u+2]-s[l+2],g=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=m*_-x*p,y=x*g-d*_,b=d*p-m*g,T=i/b_(Zo(1e-22,v*v+y*y+b*b));r[c]=v*T,r[c+1]=y*T,r[c+2]=b*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function ja(n,e,t,i,s=!0){let r=new Vt(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Y3={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function w_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?__(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let m of u.p)f.p.push(m);for(let m of u.i)f.i.push(m+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new ls(u.pts.map(_=>new N(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,m=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(m,!1),g=h.getSpacedPoints(m),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(g[0],g[m]);for(let _=2;_<m-1;_+=5){let v=g[_],y=tn(v.y*1317+v.z*728)*ei,b=x.normals[_],T=x.binormals[_],S=x.tangents[_],A=b.clone().multiplyScalar(Ci(y)).addScaledVector(T,tn(y)),w=v.clone().addScaledVector(A,u.r*.88),M=w.clone().addScaledVector(A,u.r*(.64+.31*tn(v.y*2574))),C=M.clone().lerp(w,.34).addScaledVector(S,.0013);M.addScaledVector(S,.0031+.0017*Ci(y)),a.push(...w.toArray(),...C.toArray(),...C.toArray(),...M.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=m;y++){let b=y*f/m,T=b*ei*2/.0164+2*ei*_/d+.082*tn(b*136),S=u.r*(1+.036*tn(b*184)+.017*tn(b*563)),A=.962+.045*Ci(4.1*_+.7)+.026*tn(b*97+_),w=.47*S,M=.58*S,C=g[y],I=x.normals[y],D=x.binormals[y];for(let k=0;k<p;k++){let U=k*2*ei/p+T,V=w*Ci(T)+M*Ci(U),se=w*tn(T)+M*tn(U);o.p.push(C.x+V*I.x+se*D.x,C.y+V*I.y+se*D.y,C.z+V*I.z+se*D.z);let de=(.76+.24*Ci(U-T))*A;if(o.shading.push(de,de*(1+.07*tn(_*2)),de),y){let xe=v+y*p+k,ne=v+y*p+(k+1)%p;o.i.push(xe-p,ne-p,xe,ne-p,ne,xe)}}}}}if(a.length){let u=new An;u.setAttribute("position",new en(a,3));let h=new mu(u,new Yc({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:m,print:x}of i.values()){let g=new un({color:Y3[h]||Kd,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:ln});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let b of c){let T=(f[v+1]-b.y)*102,S=(f[v+2]-b.z)*131;y=ho(y,T*T+S*S)}f[v]+=.00106*ks(-y)*ho(1,(-.99-f[v])*170)}let p=ju(f,d);if(m&&(p.setAttribute("color",new en(m,3)),g.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let b=0;b<y.length;b+=3)v.push((y[b]-.031)/1.979+.5,y[b+1]/2.846+.5);p.setAttribute("uv",new en(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new en(v,2))}let _=ja(t,h,p,g,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function S_(n){let e=new vn;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=w_(n,"closed",e);return{group:e,cover:i=>i&&Yo(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function T_(n,e=!1){let t=new vn;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:c,ry:l}=M_(n,e),u=(s+1)*(i+1),{boards:h,title:f}=w_(n,"bindings",t),d=[-1,1].map(G=>{let Se=new bn(1,1,12,1),Ve=ja(t,"\u0428\u0430\u0440\u043D\u0438\u0440",Se,new un({color:13220516,side:ln,roughness:.9}));return Ve.userData.board=G,()=>{let Ue=Se.attributes.position;for(let tt=0;tt<=12;tt++){let He=tt/12,Qe=ae.layFlat?.004*(1-He)+(.017*ee+.004*fe)*He:.084*(1-He)+(.119*ee+.004*fe)*He,Oe=.046*(1-He)+(m+ze(G)+.119*fe-.004*ee)*He+.003*tn(He*ei);Ue.setXYZ(tt,G*Qe,1.398,Oe),Ue.setXYZ(tt+12+1,G*Qe,-1.398,Oe)}Ue.needsUpdate=!0,Se.computeVertexNormals(),Se.boundingSphere=null}}),m=n.base,x=n.pulp;function g(G){return new un({color:Kd,roughness:.84,side:G,shadowSide:ln,vertexColors:!0})}function p(G,ce,Se){let Ve=G<0?r:o,Ue=ju(Ve.p,Ve.i);Ue.attributes.position.setUsage(Oa);let tt=new Float32Array(2*u),He=new Float32Array(2*u),Qe=new Float32Array(3*u);for(let H=0;H<u;H++){let re=H%(i+1)/i,ie=Math.floor(H/(i+1))/s;tt[2*H]=G<0?1-re:re,He[2*H]=1-tt[2*H],tt[2*H+1]=He[2*H+1]=ie;let ye=1-.32*ks(-60*re)-.045*ks(-15*re)-.018*Math.pow(re,15);Qe[3*H]=Qe[3*H+1]=Qe[3*H+2]=ye}Ue.setAttribute("color",new qt(Qe,3)),Ue.setAttribute("uv",new qt(tt,2));let Oe=ja(t,ce,Ue,g(xs));Oe.userData.grid=[i,s];let $e={s:G,geo:Ue,face:Oe};if(Oe.material.userData.paper=!0,Oe.userData.board=G,Se){let H=new An;H.setIndex(Ue.getIndex());for(let re of["position","normal","color"])H.setAttribute(re,Ue.attributes[re]);H.setAttribute("uv",new qt(He,2)),$e.verso=ja(t,ce+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",H,g(fi),!1),$e.verso.userData.board=G,$e.verso.userData.grid=[i,s],Oe.material.userData.back={value:null},$e.verso.material.userData.back={value:null},$e.verso.material.userData.paper=!0}return $e}let _=p(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),v=p(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=p(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),b=p(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),S=Array.from({length:3},(G,ce)=>p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(ce+2),!0));function A(G,ce,Se){Yo(G.face,ce),Yo(G.verso,Se),G.face.material.userData.back.value=Se||null,G.verso.material.userData.back.value=ce||null}let w;function M(G){w||(w=new Jr(new Uint8Array([249,250,247,90]),1,1),w.colorSpace=Ln);let ce=G.userData.transmission;return w.userData.transmission!==ce&&(w.userData.transmission=ce,w.image.data[3]=Math.round(255*(1-ce)),w.needsUpdate=!0),w}let C=[_.face,v.face,_.verso,v.verso],I=[];for(let G=0;G<i;G++)I.push(G);for(let G=0;G<s;G++)I.push(G*(i+1)+i);for(let G=i;G>=0;G--)I.push(s*(i+1)+G);let D=I.length,k=I.filter(G=>G%(i+1)%c===0&&Math.floor(G/(i+1))%l===0),U=k.length,V=189,se=q3(256,512,(G,ce,Se)=>{let Ve=ce>>3;return[187,215,237,245,249,241,231,199][ce%8]+8*(Se()-.5)+5*tn(Ve*2.455)+2*Ci(.5*G+Ve)});function Y(G){let ce=new Float32Array(3*U*(V+1)),Se=new Float32Array(2*U*(V+1)),Ve=[],Ue=new Float32Array(ce.length);for(let Qe=0;Qe<=V;Qe++)for(let Oe=0;Oe<U;Oe++){let $e=Qe*U+Oe;Se[2*$e]=Oe/(U-1)*7,Se[2*$e+1]=Qe/192;let H=Math.floor(Qe/3),re=[.64,1,.94][Qe%3]*(.977+.023*Ci(1.32*H))*(H%8===0&&Qe%3===0?.81:1);Ue[3*$e]=re,Ue[3*$e+1]=re*.996,Ue[3*$e+2]=re*.984,Qe<V&&Oe<U-1&&(G>0?Ve.push($e,$e+1,$e+1+U,$e,$e+1+U,$e+U):Ve.push($e,$e+1+U,$e+1,$e,$e+U,$e+1+U))}let tt=ju(ce,Ve);tt.setAttribute("uv",new qt(Se,2)),tt.setAttribute("color",new qt(Ue,3));let He=new un({map:se,color:16776696,roughness:.8,vertexColors:!0,side:ln});return ja(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",tt,He).userData.board=G,{g:tt,s:G}}let de=[Y(-1),Y(1)];function xe(G){let ce=[],Se=new Float32Array(D*6);for(let Qe=1;Qe<D;Qe++){let Oe=Qe*2;ce.push(Oe-2,Oe-1,Oe,Oe,Oe-1,Oe+1)}let Ve=ju(Se,ce),Ue=new un({color:Kd,roughness:.78,side:ln}),tt=ja(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",Ve,Ue,!1);tt.userData.board=G.s,tt.userData.moving=G===T||S.includes(G);let He=G.verso.geometry;He.setAttribute("position",G.geo.attributes.position.clone().setUsage(Oa)),G.rim=tt,G.thicken=()=>{let Qe=G.geo.attributes.position.array,Oe=G.geo.attributes.normal.array,$e=He.attributes.position.array,H=Ve.attributes.position.array;for(let re=0;re<Qe.length;re++)$e[re]=Qe[re]-Ny*(G.gauge||ae.caliper||1)*Oe[re];for(let re=0;re<D;re++){let ie=3*I[re];for(let ye=0;ye<3;ye++)H[re*6+ye]=Qe[ie+ye],H[re*6+3+ye]=$e[ie+ye]}Ve.attributes.position.needsUpdate=He.attributes.position.needsUpdate=!0,Ve.computeVertexNormals(),Ve.boundingSphere=He.boundingSphere=null}}[_,v,T,...S].forEach(xe);let ne,we,ee,fe,B,z=new Float32Array(u),O=new Float32Array(u),$=new Float32Array(u),he=new Float32Array(u),_e=Fy(i,s,o.p),Ie=new Float32Array(u),Je=new Float32Array(u),L=de.flatMap(({s:G})=>[0,.47].map(ce=>{let Se=G<0?r:o,Ve=ju(Se.p,Se.i),Ue=new un({color:ce?Kd:16382196,roughness:.82,side:ln}),tt=ja(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Ve,Ue);return tt.userData.grid=[i,s],tt.userData.board=G,tt.userData.wind=ce?.69:.36,{g:Ve,s:G,lift:ce,slip:tt}}));function Me(G,ce){if(!ae.corner)return;let Se=Ya*(ce?.width||100)/100,Ve=2.8*(ce?.height||100)/100,Ue=ae.corner*.0032,tt=Math.max(0,Math.floor(i*(1-Ue/Se)));for(let He=0;He<=s;He++){let Qe=Math.min(He,s-He)*Ve/s;if(!(Qe>=Ue))for(let Oe=i;Oe>=tt;Oe--){let $e=(i-Oe)*Se/i,H=Yd($e,Qe,Ue);if(!H)continue;let re=(He*(i+1)+Oe)*3,ie=Oe-(Ue-$e)*H*i/Se,ye=Math.floor(ie),E=ie-ye,F=(He*(i+1)+ye)*3;for(let j=0;j<3;j++)G[re+j]=G[F+j]*(1-E)+G[F+j+3]*E;G[re+1]+=(He<s*.5?1:-1)*(Ue-Qe)*H}}}function be({g:G,s:ce,lift:Se,slip:Ve}){let Ue=ce>0?z:O,tt=ce>0?Ie:Je,He=ce<0?ne:1-ne;if(Ve.visible=He>.024&&B>0,!Ve.visible)return;let Qe=G.attributes.position.array;for(let Oe=0;Oe<u;Oe++){let $e=Oe%(i+1)/i,H=(ce>0?$:he)[Oe],re=o.p[Oe*3+1],ie=tt[Oe],ye=ie*(Se?.11:.23),E=ye*$e;Qe[Oe*3]=ce*(H+E)*ee,Qe[Oe*3+1]=re*(1+ye*.33),Qe[Oe*3+2]=Ue[Oe]+fe*(H+E)-.0036-(1-Se)*ie}Me(Qe),al(G,i+1,s+1,ce)}function ge(G,ce,Se){let Ve=ce/1.4,Ue=(1-Se*Ve)*.5,tt=2.3*Se+ne*7,He=.014*G**4*(.81+.19*tn(3*ce+tt))+(.031*Ue**5+.017*(1-Ue)**6)*G**3+.006*Ve**8*(1-ks(-4*G)),Qe=ho(1,(Se>0?1-ne:ne)*18)*ho(1,B*3.9)*(1+.34*B);return He*Qe}let ae={pile:1,ridge:1,flexibility:1,open:0},Ne=!1,Te=()=>m+Math.max(.074,x*ae.pile)+.004;function ze(G){if(!ae.layFlat)return 0;let ce=G<0?ne:1-ne;return Te()-m-Zo(.004,x*ce*ae.pile)}function yt(G){if(!!G.layFlat!=!!ae.layFlat)for(let ce of[_,v,y,b,T,...S]){let Se=ce.geo.attributes.color;for(let Ve=0;Ve<=i;Ve++){let Ue=Ve/i,tt=1-.018*Math.pow(Ue,15)-(G.layFlat?0:.32*ks(-60*Ue)+.045*ks(-15*Ue));for(let He=Ve;He<u;He+=i+1)Se.setXYZ(He,tt,tt,tt)}Se.needsUpdate=!0}ae=G,Ne=!0}function mt(){let G=i+1;if(ae.layFlat){let ce=Te();for(let Se=0;Se<=i;Se++){let Ve=Se/i,Ue=Ya*Ve,tt=B*.12*tn(ei*Ve);for(let He=Se;He<u;He+=G)he[He]=$[He]=Ue,O[He]=z[He]=ce+tt,Je[He]=Ie[He]=0}return}for(let ce=0;ce<=i;ce++){let Se=ce/i,Ve=(ne-a)*x*(1-ks(-10*Se))*ae.pile,Ue=B*.115*tn(ei*Se)*(1.25-.65*Se),tt=ee+(1-ee)*ks(-12*Se);for(let He=ce;He<u;He+=G){let Qe=o.p[He*3+1],Oe=ei*ne*10,H=(.65*B+.23*Math.abs(ne-a))*Se*Se*(.012*tn(3.2*Qe+2*Se+Oe)+.003*Ci(6*Qe-Se*3));Ie[He]=ge(Se,Qe,1),Je[He]=ge(Se,Qe,-1);let re=o.p[He*3+2]-m,ie=(re-x*(1-a))*(ae.ridge-1)*(1-ks(-30*Se))*ks(-6*Se),ye=(re+ie)*ae.pile;z[He]=m+Zo(.003,(ye-Ve+Ue+H+Ie[He])*tt),O[He]=m+Zo(.003,(ye+Ve+Ue-.86*H+Je[He])*tt)}}_e($,z,ee,fe),_e(he,O,ee,fe)}function P({g:G,s:ce}){let Se=G.attributes.position.array,Ve=ce<0?O:z,Ue=ce<0?Je:Ie,tt=ce<0?ne:1-ne,He=3*Zo(1,Math.round(tt*63)),Qe=m+ze(ce);G.setDrawRange(0,6*(U-1)*He);for(let Oe=0;Oe<=He;Oe++){let $e=Math.floor(Oe/3),H=Oe%3,re=($e+[0,.19,.82][H])/(He/3),ie=re+.0017*tn($e*.785398)*tn(re*ei),ye=(1-ie)*(.004+.008*tt),E=.0015*tn($e*.77)+64e-5*Ci($e*2.71)+.00125*tn(ie*11)+29e-5*($e%8-3.5),F=Oe===He?0:H===0?-49e-5:24e-5,j=(ae.layFlat?.014:.116)*(1-ie),Z=E*(1-ie*ie*ie*ie);for(let X=0;X<U;X++){let ue=k[X],me=3*(Oe*U+X),Re=(ce>0?$:he)[ue],Pe=o.p[ue*3+1],Ke=ue%(i+1)/i,Le=ie*Ue[ue]*.23,ke=j*ks(-8*Ke)+Ke*(ye+Z+F+Le);Se[me]=ce*(Re+ke)*ee,Se[me+1]=Pe*(1+Le*.33+.58*F+5e-4*(1-ie)+.53*Z+46e-5*tn($e*1.2+3*Re)*(1-ie));let Mt=ho(.55*(Ve[ue]-Qe),.004*(1-ks(-4*Re))+.014*Ke**4);if(Se[me+2]=Qe+fe*(Re+ke)+ie*(Ve[ue]-Qe-Ue[ue]-.0036*ho(1,Ue[ue]*1e3))+(ie**5-ie)*Mt,ae.corner){let Et=ae.corner*.0032,Bt=Ya*(1-Ke),Ot=1.4-Math.abs(Pe),Ft=Yd(Bt,Ot,Et);Se[me]-=ce*ee*(Et-Bt)*Ft,Se[me+1]-=Math.sign(Pe)*(Et-Ot)*Ft,Se[me+2]-=fe*(Et-Bt)*Ft}}}al(G,U,He+1,ce)}let R=new Float32Array(153),K=!1,le=0,Ce=1,pe=.18;function at(G){if(!n.elastic)return;let ce=Math.acos(1-2*(K?1-G:G))*48/ei,Se=Math.min(47,Math.floor(ce)),Ve=ce-Se,Ue=n.elastic[Se],tt=n.elastic[Se+1],He=K?-1:1;for(let Qe=0;Qe<153;Qe++)R[Qe]=He*(Ue[Qe]+Ve*(tt[Qe]-Ue[Qe]))}function Xe(G,ce){let Se=G*16,Ve=ce*8,Ue=Math.min(15,Se|0),tt=Math.min(7,Ve|0),He=Se-Ue,Qe=Ve-tt,Oe=tt*17+Ue,$e=R;return($e[Oe]*(1-He)+$e[Oe+1]*He)*(1-Qe)+($e[Oe+17]*(1-He)+$e[Oe+18]*He)*Qe}function ot({s:G,geo:ce,verso:Se,thicken:Ve},Ue,tt,He,Qe,Oe){let $e=ce.attributes.position.array,H=tn(ei*Ue),re=ei*Ue,ie=He?1:-1;Qe&&(tt*=Math.abs(Ci(re)),at(Ue));let ye=.66*b_(tt),E=.052,F=ei*.952*Math.pow(tt,.53);for(let Z=0;Z<=s;Z++){let X=Z/s,ue=0,me=0,Re=0,Pe=(Qe?Ue>.5:G<0)?he:$,Ke=Pe[Z*(i+1)+i]+1.4;for(let Le=0;Le<=i;Le++){let ke=Le+Z*(i+1),Mt=ke*3,Et=Le/i,Bt=Pe[ke],Ot=o.p[Mt+1],Ft=0,nt=(Bt+ie*Ot-Ke+ye)*Math.SQRT1_2;if(tt>0&&nt>0){let zt=ho(F,nt/E),kt=Zo(0,nt-E*zt),an=(E*tn(zt)+kt*Ci(zt)-nt)*Math.SQRT1_2;Bt+=an,Ot+=ie*an,Ft=E*(1-Ci(zt))+kt*tn(zt)}if(Qe){if(!Le)ue=Bt*ee*(1-2*Ue),me=z[ke]*(1-Ue)+O[ke]*Ue+Bt*fe,Re=we;else{let an=Et-.5/i,ai=(z[ke]-z[ke-1])/($[ke]-$[ke-1])+fe,On=(O[ke]-O[ke-1])/(he[ke]-he[ke-1])+fe,rs=Math.atan2(ai,ee),Ut=ei-Math.atan2(On,ee),ci=H*((1.67*Ci(re)+.94)*(an-.44)+.37*tn(ei*(1.45*an-.48*Ue))-.17),li=(pe-.5)*2*(X-.5),Kn=K?1-Ue:Ue,Bn=H*((.24+.49*an)*li+.086*tn(3*re+1.4*an)),gs=.088*H*an**2*tn(12*Kn-3.5*an-2*li)*Math.exp(-3.2*(Kn-.73)**2),Di=.027*H*an**3*tn(4*re+3*X+2*an);Re=rs*(1-Ue)+Ut*Ue+Ce*(.87*ci+(K?-1:1)*(.87*Bn+gs)+Di+Xe(an,X)*(.24+.76*an))*(1-ks(-8*an))*(1-.48*we),Re=Math.max(rs,Math.min(Ut,Re));let Qs=Ya/i;ue+=Qs*Ci(Re),me+=Qs*tn(Re)}let zt=we+(ei-2*we)*Ue,kt=Bt-Pe[ke];Ue>.5&&(Ft=-Ft),$e[Mt]=ue+kt*Ci(zt)-Ft*tn(zt),$e[Mt+1]=Ot+Ce*((.5-pe)*.082*H*Et**1.65*(.68+.18*Ci(ei*X))+.008*tn(2*re)*Et*Et),$e[Mt+2]=me+kt*tn(zt)+Ft*Ci(zt)+Oe}else{if(!Oe&&G===(K?-1:1)&&le){let zt=1-Math.abs(X-pe);Ft+=le*(.078*Et**4*zt**3+.015*Et**3*zt),Bt-=le*.0031*Et**4*zt**4}$e[Mt]=G*(Bt*ee-Ft*fe),$e[Mt+1]=Ot,$e[Mt+2]=(G<0?O[ke]:z[ke])+Bt*fe+Ft*ee+Oe}}}let j=ce.userData.leaf;if(j&&(j.width!==100||j.height!==100)){let Z=ce.userData.copy||(ce.userData.copy=new Float32Array($e.length));Z.set($e);for(let X=0;X<=s;X++)for(let ue=0;ue<=i;ue++){let me=ue*j.width/100,Re=Math.max(0,Math.min(s,s/2+(X-s/2)*j.height/100)),Pe=Math.floor(me),Ke=Math.floor(Re),Le=me-Pe,ke=Re-Ke,Mt=(X*(i+1)+ue)*3,Et=(Ke*(i+1)+Pe)*3,Bt=Pe<i?Et+3:Et,Ot=Ke<s?Et+(i+1)*3:Et,Ft=Ot+Bt-Et;for(let nt=0;nt<3;nt++)$e[Mt+nt]=((1-Le)*Z[Et+nt]+Le*Z[Bt+nt])*(1-ke)+((1-Le)*Z[Ot+nt]+Le*Z[Ft+nt])*ke;$e[Mt+2]+=.002}}Me($e,j),al(ce,i+1,s+1,G),Se&&Ve()}let je={};function De(G){Ae(),Q&&pt(0),G.cover&&Yo(f,G.cover);let ce=Ks(G.fraction),Se=Ks(G.open),Ve=Ks(G.curve),Ue=_.geo.userData.leaf!==G.leftLeaf||v.geo.userData.leaf!==G.rightLeaf;for(let[re,ie]of[[_,G.leftLeaf],[v,G.rightLeaf],[T,G.turnLeaf]])re.geo.userData.leaf=ie,re.gauge=ie?.weight?ie.weight/140:ae.caliper;let tt=Ue||Ne||ne!==ce||je.open!==Se||B!==Ve,He=Ks(Math.max(G.foldL,(G.leftLeaf?.crease||0)/100)),Qe=Ks(Math.max(G.foldR,(G.rightLeaf?.crease||0)/100)),Oe=G.turn!=null;Ne=!1,ne=ce,B=Ve,we=ae.layFlat?.47*Se:ae.open+(.47-ae.open)*Se,ee=Ci(we),fe=tn(we),pe=Ks(G.grip??.18),K=G.direction===-1,Ce=(.36+Ks(G.flexLeaf??Tr.flexLeaf/100))*ae.flexibility*(G.turnLeaf?.weight?Math.pow((ae.weight||140)/G.turnLeaf.weight,.65):1),Ce*=1.6-.012*(G.turnLeaf?.flex??50);let $e=Oe?K?1-G.turn:G.turn:0,H=le;if(le=Oe?Ce*(Math.min(1,$e*17)*Math.exp(-(($e-.105)**2)/.0067)+.15*Math.exp(-(($e-.29)**2)/.0012)):0,tt){for(let{obj:re,side:ie}of h){re.rotation.y=-ie*we;let ye=ae.layFlat?.102:0;re.position.set(ie*(m*fe-ye*ee),0,m*(1-ee)+ze(ie)-ye*fe)}d.forEach(re=>re()),mt(),de.forEach(P),L.forEach(be)}for(let[re,ie,ye,E,F,j,Z,X,ue,me]of[[_,y,He,!!G.upperL,je.l,je.ul,G.left,G.leftBack,G.leftUnder,1],[v,b,Qe,!!G.upperR,je.r,je.ur,G.right,G.rightBack,G.rightUnder,0]]){if(ye>0&&Z?.userData.raw&&ue){let Ke=Z.userData.raw;A(re,Ke,X?.userData.raw||M(Ke))}else A(re,Z,X);(tt||H!==le||ye!==F||E!==j)&&ot(re,me,ye,E,!1,0);let Re=re.geo.userData.leaf,Pe=!!(Re&&(Re.shape!=="none"||Re.width<100||Re.height<100))||ye>0||!!(le&&re.s===(K?-1:1));ie.source=ue,ie.face.visible=Pe,Pe&&(Yo(ie.face,ue),(tt||!F||H!==le)&&ot(ie,me,0,!1,!1,-.00315))}if(T.rim.visible=T.face.visible=T.verso.visible=Oe,Oe){let re=G.front?.userData.raw||G.front,ie=G.back?.userData.raw||G.back;A(T,re,ie),!ie&&re?.userData.transmission&&Yo(T.verso,M(re)),!re&&ie?.userData.transmission&&Yo(T.face,M(ie)),ot(T,Ks(G.turn+(G.batch?.length||0)*.042*tn(ei*G.turn)),Ks(G.turnFold),!!G.turnUpper,!0,.00195)}for(let re=0;re<S.length;re++){let ie=S[re],ye=G.batch?.[re];if(ie.rim.visible=ie.face.visible=ie.verso.visible=!!ye,!ye)continue;ie.geo.userData.leaf=ye.spec,ie.gauge=ye.spec?.weight?ye.spec.weight/140:ae.caliper,A(ie,ye.front,ye.back);let E=G.turn+(G.batch.length-2*(re+1))*.042*tn(ei*G.turn);Ce=(.36+Ks(G.flexLeaf??.6))*ae.flexibility*(1.6-.012*(ye.spec?.flex??50))*Math.pow((ae.weight||140)/(ye.spec?.weight||ae.weight||140),.65),ot(ie,Ks(E),(ye.spec?.crease||0)/100,!1,!0,.00195+(2*G.turn-1)*.0019*(re+1))}je={open:Se,l:He,r:Qe,ul:!!G.upperL,ur:!!G.upperR}}function Ge(G){t.updateWorldMatrix(!0,!0);let ce=G.intersectObjects(C,!1)[0];if(!ce)return null;if(G.ray.direction.z>0){let Ue=G.intersectObjects(h.map(tt=>tt.obj),!1)[0];if(Ue&&Ue.distance<ce.distance)return null}let Se=ce.object===_.face||ce.object===_.verso?-1:1,Ve=Se<0?1-ce.uv.x:ce.uv.x;return(ce.object===_.verso||ce.object===v.verso)&&(Ve=1-Ve),{side:Se,u:Ve,v:ce.uv.y,point:ce.point}}function it(G){let ce=T.geo.attributes.position.array;for(let Se=0;Se<3;Se++)for(let Ve=0;Ve<7;Ve++){let Ue=3*(Math.round(Se*s/2)*(i+1)+Math.round(Ve*i/6));G[7*Se+Ve].set(ce[Ue],ce[Ue+2])}}function et(G){let ce=Math.round(s/2)*(i+1)+i;G.set(O[ce]-Je[ce],z[ce]-Ie[ce])}let We=new Map,ht=[new Float32Array(3*u),new Float32Array(3*u)],W=new N,Fe=new Rt;function Ae(G){for(let[ce,{page:Se,under:Ve,visible:Ue,saved:tt}]of We)G&&G!==ce||(Se.geo.attributes.position.array.set(tt),al(Se.geo,i+1,s+1,Se.s),Se.thicken(),Ve.face.visible=Ue,We.delete(ce))}function ft(G){if(!G){Ae();return}let ce=Array.isArray(G)?G:[G];for(let Se of We.keys())ce.some(Ve=>Ve.side===Se)||Ae(Se);for(let Se of ce)q(Se)}function q(G){if(G.progress<=.078||G.progress>=.53){Ae(G.side);return}let{side:ce,reversed:Se,matrix:Ve,twist:Ue,curl:tt,progress:He}=G,Qe=ce<0?_:v,Oe=ce<0?y:b,$e=Qe.geo.attributes.position.array,H=Qe.geo.attributes.uv.array,re=ht[ce<0?0:1];We.has(ce)||(re.set($e),We.set(ce,{page:Qe,under:Oe,visible:Oe.face.visible,saved:re}),Oe.face.visible||(Yo(Oe.face,Oe.source),ot(Oe,0,0,!1,!1,-.0035)),Oe.face.visible=!0),t.updateWorldMatrix(!0,!1),Fe.copy(t.matrixWorld).invert().multiply(Ve);let ie=Se?-1:1;for(let ye=0;ye<u;ye++){let E=ie*(2*H[ye*2]-1),F=pn*(H[ye*2+1]-.5),j=tt+Ue*F,Z=E*j,X=Math.abs(j)<1e-4?E:tn(Z)/j,ue=Math.abs(j)<1e-4?0:2*tn(Z*.5)**2/j;W.set(X,F,ue+ie*qo/2).applyMatrix4(Fe);let me=ye%(i+1)/i,Re=.078+.055*(1-me),Pe=Be((He-Re)/(.35-Re)),Ke=3*ye;$e[Ke]=re[Ke]+(W.x-re[Ke])*Pe,$e[Ke+1]=re[Ke+1]+(W.y-re[Ke+1])*Pe,$e[Ke+2]=re[Ke+2]+(W.z-re[Ke+2])*Pe+.075*me*me*tn(ei*Pe)}al(Qe.geo,i+1,s+1,ce),Qe.thicken()}let Q=0,ve=[];function ct(){let G=(ce,Se,Ve=0,Ue=!1,tt=null)=>{let He=ce.attributes.position.array,Qe=Ue?ce.drawRange.count/(6*(U-1))+1:s+1,Oe=Ue?U:i+1,$e=He.slice(0,Qe*Oe*3),H=new Float32Array($e.length),re=.005+.095*(Se<0?ne:1-ne);for(let ie=0;ie<Qe*Oe;ie++){let ye=ie*3,E=Ue?k[ie%U]*3:ye,F=Ue?Math.floor(ie/Oe)/(Qe-1):1,j=(re-Ve)*F,Z=Ya*(E/3%(i+1))/i+.082+(Ue?.0015*tn(5.2*F*Qe)*(1-F):0);H[ye]=Se*(Z*ee-j*fe),H[ye+1]=o.p[E+1],H[ye+2]=m+Z*fe+j*ee}ve.push({g:ce,s:Se,original:$e,target:H,width:Oe,rows:Qe,page:tt})};for(let{g:ce,s:Se}of de)G(ce,Se,0,!0);for(let{g:ce,s:Se,slip:Ve,lift:Ue}of L)Ve.visible&&G(ce,Se,.0027-.001*Ue);for(let ce of[_,v,y,b])ce.face.visible&&G(ce.geo,ce.s,ce.verso?0:.0035,!1,ce)}function pt(G){if(Q!==G){Q||ct(),Q=G;for(let{g:ce,s:Se,original:Ve,target:Ue,width:tt,rows:He,page:Qe}of ve){let Oe=ce.attributes.position.array;if(!G)Oe.set(Ve);else for(let $e=0;$e<Ve.length;$e++)Oe[$e]=Ve[$e]+(Ue[$e]-Ve[$e])*G;al(ce,tt,He,Se),Qe?.verso&&Qe.thicken()}G||(ve.length=0)}}let wt=[new Rt,new Rt],St=new Rt,At=new Rt,Sn=!1;function xn(G){if(G&&Ae(),!G&&!Sn)return;Sn=G>0;let ce=.0873,Se=Ks((G-.05)/.78);pt(Se*Se*(3-2*Se)),At.makeTranslation(-.987*G,0,.068+.0204*G),At.multiply(St.makeRotationY(ei*G*.5)),At.multiply(St.makeScale(1-(1-.01435/.027)*Q,1,1-.42*Q)),At.multiply(St.makeTranslation(0,0,-.068));for(let Ve=0;Ve<2;Ve++){let Ue=wt[Ve].makeTranslation(-1.0695*G,0,ce);Ue.multiply(St.makeRotationY(Ve?0:ei*G)),Ue.multiply(St.makeTranslation(0,0,m-ce)),Ue.multiply(St.makeRotationY((Ve?1:-1)*we*G)),Ue.multiply(St.makeTranslation(0,0,-m))}for(let Ve of t.children)if(Ve.updateMatrix(),Ve.matrixAutoUpdate=!Sn,Sn){let Ue=Ve.userData.board;Ue?Ve.matrix.premultiply(wt[Ue>0?1:0]):Ve.matrix.premultiply(At)}}return{group:t,update:De,hit:Ge,sampleLeaf:it,sampleBlock:et,shut:xn,land:ft,setProfile:yt}}var jd=[lo.width/32,lo.height/32],Qd=`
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
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z))*(1.-layFlat);
 float gutter=exp(-hinge*13.8)*inSpine;
 float ridge=exp(-pow(abs(hinge-.145)*6.8,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.222,.247,.272);
 outgoingLight+=key*diffuseColor.rgb*brightness*(vec3(.03,.022,.017)*gutter+.049*ridge);
`;var{abs:is,min:C_,max:cl,sin:R_,cos:I_,sqrt:Z3}=Math,ws=N,P_=pn*.5,t0=new ws,Qu=new ws,n0=new ws,ep=new ws,$3=new ws(1,0,0),L_=new ws(0,1,0),J3=new ws(0,0,1);function K3(n,e){return{sheet:n,index:e,center:new ws,axes:[new ws,new ws,new ws],r:[0,0,0],extent:new ws,body:null}}function Qa(n,e){let{r:t,axes:i}=n;return t[0]*is(i[0].dot(e))+t[1]*is(i[1].dot(e))+t[2]*is(i[2].dot(e))}function j3(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=is(l.twist.value)*P_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(I_(d),0,R_(d)).applyQuaternion(c),i[1].copy(L_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let m=qo*.55+.002+.27*is(h)+.51*f+cl(is(u.y),is(u.z));r[0]=a.x*I_(d)+a.z*is(R_(d))*(m+.635*is(u.x)),r[1]=P_*a.y,r[2]=a.z*(m+.135*is(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(Qa(n,$3),Qa(n,L_),Qa(n,J3)),n.body=e}function Q3(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let m=d.center.dot(t)-u,x=Qa(d,t);o=C_(o,m-x),a=cl(a,m+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let m=d.center.dot(t)-u,x=Qa(d,t);c=C_(c,m-x),l=cl(l,m+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function eC(n,e,t){if(Qu.subVectors(e.center,n.center),is(Qu.x)>=n.extent.x+e.extent.x||is(Qu.y)>=n.extent.y+e.extent.y||is(Qu.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{n0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=n0.lengthSq();if(h<1e-10)continue;r=n0.multiplyScalar(1/Z3(h))}let o=Qu.dot(r),a=Qa(n,r),c=Qa(e,r),l=a+c-is(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?Q3(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;is(u)<i&&(i=is(u),ep.copy(r).multiplyScalar(Math.sign(u)))}return ep.multiplyScalar(i+2e-5),!0}function D_(n,e){n.offset.addScaledVector(ep,e);for(let t of n.slabs)t.center.addScaledVector(ep,e)}function i0(n){return n.center.x-n.extent.x}function tC(n,e){return i0(n)-i0(e)||n.index-e.index}function U_(n,e){let t=n.map(K3),i=m=>m.map((x,g)=>({slabs:x.map(p=>t[p-1]),index:g,offset:new ws,mass:1})),s=i(e),r=i(n.map((m,x)=>[x+1])),o=[];function a(m,x,g){let p=m?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(j3(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(tC);let v=!1;for(let y=0;y<o.length;y++){let b=o[y],T=b.body,S=b.center.x+b.extent.x;for(let A=y+1;A<o.length;A++){let w=o[A],M=w.body;if(i0(w)>S)break;if(T===M||!eC(b,w,_>=3))continue;v=!0;let C=T.mass/(T.mass+M.mass);D_(T,C-1),D_(M,C)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,g);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new ws;function d(m,x,g){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(g);let p=m?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,b){b>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=b,c[v]=y):b>h[v]&&(h[v]=b,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let b=v+1;b<n.length;b++){let T=n[b];if(!T.visible||t[v].body===t[b].body)continue;let S=cl(y.scale.x,y.scale.y)+cl(T.scale.x,T.scale.y);t0.subVectors(T.position,y.position);let A=t0.lengthSq()/(S*S);if(A>10)continue;let w=t0.dot(f)/S,M=cl(0,A-.78*w*w),C=(1-A*.1)/(1+M);_(v,b,C*(w>0?1:.48)),_(b,v,C*(w<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:dt,cos:It,PI:Ri,max:Dn,min:Pt,sqrt:Ii,ceil:Ss,round:Gi,exp:nC,abs:s0,hypot:tp}=Math,hs=2*Ri,eh=n=>n-Math.floor(n),Er=(n,e=0)=>eh(dt(63.164*n+71.19*e+1.539)*43758.5453),th=(n,e)=>e<2?.5:n/(e-1),np=(n,e,t)=>n+hs*(Gi((e-n)/hs)-Gi(t/hs)),r0=(n,e,t)=>e>=1?n:n*Be(t/(1-e));function iC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ss(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*Pt(1,.72+n*.08),u=Pt(3.75,Dn(.44,o/12)),h=Pt(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Ri*u*f/(o-1),m=2*l*Pt(s0(dt(d)),s0(It(d)));h=Pt(h,tp(c*f/(o-1),m)/4.94)}return(f,d)=>{let m=th(f>>1,o),x=m*hs*u+Ri*(f%2)+i*.75,g=l*dt(x),p=l*It(x),_=(m-.5)*c;d(r,a?_:p,a?-p:_,g,h,-.22,.7*It(x),a?-.36:1.16,.11)}}function sC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Pt(Dn(e,t)*.338,Pt(e,t)*.44)*(.76+.26*r),l=Dn(1,Gi(Ii(n/8))),u=Ss(n/l),h=Pt(1.25,2*c*dt(Ri/Dn(3,u))*.236/o.x,c*.84/(pn*l*o.y)),f=e<t,d=-.88+.12*dt(i*.4);return(m,x)=>{let g=hs*Math.floor(m/l)/u,p=g+i*.21,_=(m%l-(l-1)*.5)*h*2.83*o.y,v=.5*(g+.48*i)+.26-hs*Gi((.5*(g+.48*s)+.26)/hs),y=It(p),b=dt(p),T=It(d),S=dt(d),A=(c-_*It(v))*y,w=(c-_*It(v))*b,M=_*dt(v),C=Math.atan2(-S*b,T)+v,I=Math.asin(-S*y),D=np(Math.atan2(T*y,-b),p+Ri/2,g+s*.21+Ri/2),k=w*T-M*S;x(a,f?-k:A,f?A:k,w*S+M*T,h,C,I,D+(f?Ri/2:0),0)}}function N_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=Gi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function rC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Dn(1,Gi(Ii(n/4.5))),c=Pt(e,t)*(.4+.092*s),l=N_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:m}=l(u),x=(d+1)/a,g=wi(hs*(u-f)/m+d*2.39996)+.25*dt(i*.4+.54*x),p=.5+.5*It(i*1.03+x*1.35),_=It(7*g+.23*i),v=.085+.69*p+.18*(1-x),y=c*Pt(.68,(.25+.19*x)*1.75*(.93+.07*_)/Ii(a)),b=n===1?0:c*(.2/a+.55*d/Dn(1,a-1)+.1),T=Pt(1.47,y/(4*Dn(r.x,.91*r.y)),c*(.12+x)*2.46/Dn(4,m)/r.y),S=n===1?0:b+2*T*r.x*It(v),A=c*.67*(1-x)+2*T*r.x*dt(v);h(o,S*It(g),S*dt(g),A,T,.4+.16*p,-v,g,0)}}function oC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=Pt(7,Dn(1,Gi(Ii((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=Pt(e*.46,t*.76)*u,d=Pt(t*.46,e*.76)*u,m=Pt(f,d),x=N_(n-1,l,.5),g=tp(a*o.x,pn*.5*o.y),p=Pt(Pt(m*.225,1.22)/Dn(o.x,o.y*.84),m*(.21+.42/l)/g);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*dt(i*.58),-.13,.1);return}let{first:y,index:b,count:T}=x(_-1),S=(b+1)/l,A=.21+.77*(1-S),w=hs*(_-1-y)/T+b*2.17,M=w+i*A,C=.23+.77*S,I=C*f*It(M),D=C*d*dt(M),k=m*C*.68*(h?dt(M):It(M)),U=1-k/36,V=.1*dt(.12*i+b*.87),se=m*.77/l,Y=2*m*C*dt(Ri/Dn(3,T)),de=Pt(1.06,se*.31/o.y,Y/(4.56*o.x)),xe=np(Math.atan2(d*It(M),-f*dt(M)),M+Ri/2,w+Ri/2+s*A);v(c,U*(I*It(V)-D*dt(V)),U*(I*dt(V)+D*It(V)),k,de*(.84+.16*S)*(.9+.15*It(2*M+b)),-.27+.26*dt(M),.27*It(M),xe+V,.048)}}function aC({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=Pt(n,Dn(1,Gi(Ii(n*e/(t*2.15))))),c=Ss(n/a),l=e*(.59+.24*s)/a,u=Pt(e*.134,t*.156,Ii(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),m=h%a-(Pt(a,n-d*a)-1)*.5,x=n===1?.5+.33*dt(i*.63):eh(Er(h)+i*(.058+.062*Er(h,1))),g=Pt(x,1-x)/.09,p=Be(g),_=i*(1.15+Er(h,4))+h,v=(m+(Er(d,2)-.5)*.81)*l+dt(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*It(_))*u;f(r0(o,r,g),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*dt(_*.86),.64*It(_),.28*dt(_*.53),.08*dt(_*1.3))}}function cC({count:n,w:e,h:t,t:i,gap:s},r){let o=Pt(e,t)*(.12+.14*s),a=Dn(1,Gi(Ii(n*.84))),c=Ss(n/a),l=Pt(o*(n===1?.72:.36),Ii(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*dt(h*.84)+o*.5*It(f*7+h),.22*t*dt(h*1.3+.32)+.04*t*It(h*3)];return(h,f)=>{let d=Math.floor(h/a),m=Pt(a,n-d*a),x=th(d,c),g=.79*i-2.85*x,p=d*2.4+g+hs*(h%a)/m,[_,v]=u(g,x),y=u(g+.02,x),b=dt(4.2*i+x*9+Er(h)*.6),T=m<2?0:o*(.53+.53*x)*(.93+.14*Er(h,1)),S=m<2?l:Pt(l,o*(.53+.53*x)*.368*dt(Ri/m)),A=(d-(c-1)*.5)*5.5*l+1.6*It(.72*i);f(r,_+T*It(p),v+T*dt(p),A,S*(.73+.33*Er(h,3)),-.48+.19*b,.26*It(p),Math.atan2(y[1]-v,s0(y[0]-_)+.015)*.6,.48*b)}}function lC({count:n,w:e,h:t,t:i,gap:s},r){let o=Pt(n,Dn(2,Gi(Ii(n*e/t*2.35)))),a=Ss(n/o),c=Pt(e*.72/o,t*.45/a)*(.69+.31*s),l=Pt(c*.57,t*.134),u=(.5-.5*It(i*.74))*(n+3)-1,h=-.32,f=.46,d=dt(h),m=It(h),x=dt(f),g=It(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,b=v%2?-1:1,T=Be((u-p)/2.75)*1.17,S=(y-(Pt(o,n-v*o)-1)*.5)*c*b+b*1.414*l*dt(T),A=1.414*l*(It(T)-.43),w=(v-(a-1)*.5)*l*4.38,M=S*m+w*d,C=w*m-S*d,I=d*b*dt(T);_(r,M,A*g-C*x,A*x+C*g,l,Math.atan2(x*It(T)-g*I,-x*b*dt(T)-g*d*It(T)),Math.asin(m*g),Math.atan2(m*x,-d),.01)}}function uC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ss(Ii(n*.36)),a=Ss(n/(o*o)),c=Pt(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*dt(i*.42);return(h,f)=>{let d=h%o,m=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),g=(m+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(m-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*dt(u)+_*It(u),b=u+(g?Ri/2:0),T=.51;f(r,p*It(u)-_*dt(u),v*It(T)+y*dt(T),y*It(T)-v*dt(T),c,Math.atan2(-It(T)*It(b),dt(T)),Math.asin(-It(T)*dt(b)),Math.atan2(dt(T)*dt(b),It(b)),0)}}function hC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=Pt(6,Dn(.66,n/17)),u=Pt(e*.339,t*.375)*(.73+.28*r),h=Pt(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=dt(f),m=It(f);return(x,g)=>{let p=D=>n<5?th(x,n):(x+.5-D*Pt(3,n*.085))/n,_=D=>{let k=p(D);return(k*l+(n<5?0:Math.floor(k)*(Gi(l)-l)))*hs+D*.49},v=n<5?p(i):eh(p(i)),y=_(i),b=_(s)+Ri/2,T=y+Ri/2,S=dt(T),A=It(T),w=u*It(y),M=(v-.5)*t*(.53+.09*r),C=n<5?1:Pt(v,1-v)*Pt(n,24),I=.01+.99*Be(C);g(r0(c,a,C),u*dt(y),M*m-w*d,M*d+w*m,h*I,Math.atan2(d,m*A)-Ri/2,Math.asin(m*S),np(Math.atan2(d*S,A),T,b),.008)}}function fC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Pt(e,t)*(.41+.16*r),l=Dn(1,Gi(Ii(Ss(n/6)*.71))),u=Ss(Ss(n/6)/l),h=Pt(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*dt(i*.5);return(m,x)=>{let g=m%6,p=Math.floor(m/6),_=g>=4,v=g===4?1:-1,y=_?0:wi(g*Ri/2),b=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,A=_?v*c*.5:S,w=_?-v*S:c*.5,M=T*It(b)+w*dt(b),C=-T*dt(b)+w*It(b),I=dt(d),D=It(d);x(a,M,A*D-C*I,A*I+C*D,h,Math.atan2(I,D*It(b))-(_?v*Ri/2:0),Math.asin(D*dt(b)),np(Math.atan2(I*dt(b),It(b)),-b,-(.67+.36*s+y)),0)}}function dC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=Pt(e,t)*(.275+.15*r),l=Pt(c*.31,c*.91/Ii(n));return(u,h)=>{let f=v=>n===1?.58+.31*It(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*hs+v*.58,m=eh(f(i)),x=d(i),g=.054+.946*Ii(m),p=Pt(m,1-m)*15,_=d(s)+1.24;h(r0(a,o,p),c*g*It(x),c*g*dt(x),-9*(1-m)**2+1.3*m,l*(.012+g*Be(p)),-.19+.75*(1-m),.09+.52*(1-m),x+1.24-hs*Gi(_/hs),.15*(1-Be((n-100)/120)))}}function pC({count:n,w:e,h:t,t:i,gap:s},r){let o=Dn(1,Gi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=Pt(n,Dn(1,Gi(Ii(n*e/(o*t))))),l=Ss(n/(o*c)),u=Ss(n/(c*l)),h=e*a/c,f=t*a/l,d=Pt(e*.145,t*.18,.24*Ii(e*t/n),h/6.92,f/6.92,3.5/u),m=.24*dt(i*.4),x=It(m),g=dt(m);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,b=i*(.22+.24*Er(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*dt(i*.72+v*2.4))+.54*d*It(b),S=f*(y-(l-1)*.5+.37*It(i*.62+v*1.75))+.54*d*dt(b*1.1),A=d*(6.85*(v-(u-1)*.5)+.46*dt(b*.74));_(r,T*x+A*g,S,A*x-T*g+1.5*dt(i*.33),d*(.76+.41*Er(p)),dt(b*.5)*.8,It(b*.77)*.95,(Er(p,1)-.5)*1.16+.63*dt(b*.4),.09*dt(b))}}function mC({count:n,w:e,h:t,t:i,gap:s},r){let o=Dn(1,Gi(Ii(n*1.2))),a=Ss(n/o),c=.64+.35*s,l=Pt(e,t)*.4*c,u=Pt(e*.14,t*.157,Ii(e*t/n)*.19,3.65/a,l*.358*dt(Ri/Dn(o,2))),h=eh((i+1.6)/7.6),f=(1-nC(-h*6.4))*(1-Be((h-.775)/.225)),d=Be((f-.48)/.42);return(m,x)=>{let g=Math.floor(m/o),p=Pt(o,n-g*o),_=th(g,a),v=wi(g*2.39996+.5+hs*(m%o)/p),y=.49+.47*Ii(_),b=f*c*y,T=Pt(u,l*y*.39*dt(Ri/Dn(p,2))),S=u*((g-(a-1)*.5)*5.1*f+.024*(m-(n-1)*.5));x(r,e*.4*b*It(v),t*(.41*b*dt(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*It(m)*1.34,d*dt(m*.71)*1.01,f*v,.16*d*(1-f))}}function gC({count:n,w:e,h:t,gap:i,trim:s},r){let o=Pt(n,Dn(1,Gi(Ii(n*e/t*.71*s.y/s.x)))),a=Ss(n/o),c=Pt(e/(o*4*s.x),t/(a*pn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),pn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var xC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function vC(n,e,t){let s=(n?.length>1?n:xC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+tp(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Dn(0,Pt(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Dn(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function yC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=vC(r,e*c,t*c),h=Dn(1,n-1),f=Pt(.065,.75/h),d=Dn(.7,o.x,o.y*.82),m=Pt(1.34,e*.14,t*.16,Dn(.048,u*(.59-.23*s)/(h*d))),x=Pt(.85*m,9/h),g=x/(.85*m);return(p,_)=>{let v=th(p,n),[y,b]=l(v),T=l(v-f),S=l(v+f),A=S[0]-T[0],w=S[1]-T[1];tp(A,w)<1e-5&&(A=y-T[0],w=b-T[1]);let M=Math.atan2(w,A),C=x*h*(v-.5+.017*dt(i*.94+v*8))+.3*dt(i*.71),I=1-C/36;_(a,y*I,b*I,C,m*I,.069*g*dt(i+v*9),.076*g,M,.018*g)}}var F_={dna:iC,mobius:sC,petals:rC,solar:oC,rain:aC,flock:cC,domino:lC,rooms:uC,stairs:hC,cube:fC,drain:dC,float:pC,burst:mC,fabric:gC,path:yC};var{sin:Ts,cos:fo,PI:a0,min:_i,max:ll,sqrt:ec}=Math,o0=2*a0,z_=Object.fromEntries(hi.map((n,e)=>[n,e]));function _C({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*Ts(i*.71),f=_i(l*.198,c*.32),d=4*f*r.x,m=_i(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*Ts(i*.4)),g=ll(1.25,m/d*.38),p=T=>Math.tanh((T-x)/g),_=p(0),v=1/(p(n)-_),y=_i(.43,(.994*d/m-1/n)/ll(1e-5,v/g-1/n)),b=T=>m*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let A=b(T),w=b(T+1),M=Math.acos(_i(.996,(w-A)/d)),C=(A+w)*.5,I=d*(.23-.5*Ts(M)),D=-I*Ts(h);S(o,C*fo(u)-D*Ts(u),C*Ts(u)+D*fo(u),I*fo(h),f,h,0,u,M)}}function MC({count:n,w:e,h:t,spin:i,gap:s},r){let o=_i(e,t)*(.31+.145*s)*_i(1,ec(n/7)),a=_i(_i(e,t)*_i(.159,.321/ec(n))*(1.09-.18*s),o*.814/ec(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=wi(h*ec(a0*1.41*n))+i,d=o*fo(h)*Ts(f),m=o*Ts(h);u(r,d*fo(c)-m*Ts(c),d*Ts(c)+m*fo(c),o*fo(h)*fo(f),a,-h,f,c,-.09)}}function bC({count:n,w:e,h:t,t:i,gap:s},r){let o=_i(n,ll(1,Math.round(ec(n*e/t*.37)))),a=Math.ceil(n/o),c=_i(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*_i(1,(a-1)*.52,.72+a*.04),u=_i(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),m=_i(o,n-d*o),x=a===1?0:d/(a-1)-.5,g=(h%o-(m-1)*.5)*(d%2?-1:1),p=Ts(i*1.17-x*6.4-g*.51),_=x*13+.46*p,v=1-_/36,y=g*c/o+x*e*.25,b=-x*l+u*(.5*p-.2*g);f(r,y*v,b*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function wC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=_i(5,ll(1,ec(n)*.36)),c=_i(e*_i(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=_i(1.34,t/a*.19,e*.15,c*.65/ec(n));return(h,f)=>{let d=n===1?.5:h/(n-1),m=wi(o0*a*d)+i,x=c*(.175+.825*d),g=x*fo(m),p=x*Ts(m)+c*.12*Ts(d*5+i),_=(d-.55)*l-g*.225,v=x*Ts(a0*_i(.5,a/ll(1,n-1)))*.444/r.x;f(o,p,_,g,_i(u*(.28+.72*d),v),-.34,m,.26,.1)}}var k_={accordion:_C,sphere:MC,cascade:bC,vortex:wC,...F_},SC=Object.keys(k_);function O_(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of SC){let g=e.weights[z_[x]]||0;if(!g){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||g===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/o0)*o0,b=g*e.expanded;a.push(k_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:b,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},g)),l+=g,u=ll(u,g)}let h=x=>e.weights[z_[x]]||0,f=h("fabric"),d=h("accordion"),m=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:m,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var nh=`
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
`;function TC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function G_(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Ds(n);s.generateMipmaps=!1,s.minFilter=Bi;let r={value:new Yt(0,0,0,0)},o={value:0},a={value:new Ye},c={value:s},l={value:0},u=new Yt(0,0,0,0),h={value:new Ye},f=0,d=[],m=!1,x=!1;function g(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let b of _){if(b?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,Zh(b,v/y).size*4.8)),S=M=>(1-b[M].x)*v,A=M=>b[M].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let w=(M,C,I=!1)=>{i.lineWidth=C*T,i.beginPath();for(let D of M)i.lineTo(S(D),A(D));I&&(i.closePath(),i.fill()),i.stroke()};w([0,1,2,5,9,13,17],21,!0);for(let M of[1,5,9,13,17])w([M,M+1,M+2],M===1?15:12),w([M+2,M+3],M===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),A(0)),i.lineTo(S(0)+(S(0)-S(9))*4,A(0)+(A(0)-A(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:g,hands(_){d=_,p(_),l.value=_.length?1:0},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([TC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,m=!0):m&&(m=!1,p(d),l.value=d.length?1:0)}}}var ip=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/pn,n*(s?.88:.84)/(t?4:2));function W_(n,e,t,i,s,r,o){let a=t*ip(e/t,o?.96:qh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*pn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function X_(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),c0(u,s,l+1,r,o,a,c),h&&f.scale){let d=Be(h.phase);for(let m in u)u[m]=f[m]+(u[m]-f[m])*d}return u}}function c0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=Be(u/(l+u||1)),f=e.spread,d=e.pitch,m=t-e.fanAt,x=Math.abs(m),g=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(m)*(.74*g+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,b=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*g-.075*x+.018*Math.tanh(m*3),S=1-Be(x),A=_*(1-.32*Math.abs(p)),w=i/2,M=em(t-e.ringAt,i),I=1.48*(Math.tanh(.276*M)/Math.tanh(.276*w))+(Math.PI-1.48)*M/w,D=Math.sin(I),k=Math.cos(I),U=(1-k)/2,V=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(M)*.19)),se=D*a*(.37+.03*d),Y=c*(-.14+U*(.26+.26*d)),de=6.4-U*21-(o?3.5*Math.tanh(Math.abs(M)*.55):0)+D*(1-U)**3,xe=1-Be((Math.abs(M)-.2)/2.8),ne=(z,O)=>z+(O-z)*h,we=ne(Math.exp(-x*1.1),xe),ee=e.marks.get(o?.first||t)?.lift||0,fe=Math.max(0,ee-.19);n.z=ne(T,de)+fe*1.45;let B=1-n.z/36;return n.x=ne(y,se)*B,n.y=(ne(b,Y)+fe*c*.073)*B,n.scale=ne(A,V)/pn*B,n.fold=ne(S,1-Be(Math.abs(M))),n.paper=ne(S,1-U),n.rx=ne(.055*S,(.04+U*(.09+.38*d))*(1-U)),n.ry=ne(-p*(.65+.37*f)*S,.5*I-.77*D),n.rz=ne(-p*(.49+.54*f),-.14*D),n.curl=.047+.124*(1-we),n.focus=we,n.shade=ne(.51+.49*Math.exp(-x*.34),.39+.34*(1-U)+.27*xe)+fe*.27,n}var{sin:sn,cos:zi,PI:Vn,max:fs,min:ti,abs:$o}=Math,Jt=(n,e,t)=>n+(e-n)*t,Wi=N,AC=`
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
 ${nh}
 ${Qd}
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
   vec2 surface=paperUV*vec2(${jd.join(",")});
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
 }`;function CC(n,e,t){let s=fs(24,n*6),r=Array.from({length:fs(2,n)},()=>new Wi),o=new ls(r,!1,"catmullrom",.42),a=new An,c=[],l=new qt(new Float32Array((s+1)*9*3),3).setUsage(Oa),u=new qt(new Float32Array(l.array.length),3).setUsage(Oa),h=new qt(new Float32Array(l.array.length),3),f=[],d=[];for(let b=0;b<9;b++)f.push(zi(2*Vn*b/9)),d.push(sn(2*Vn*b/9));for(let b=0;b<=s;b++)for(let T=0;T<9;T++){let S=b*9+T,A=b*9+(T+1)%9,w=.9+.1*zi(T*6*Vn/9+b*.89);h.setXYZ(S,w,w,w),b&&c.push(S-9,A-9,S,A-9,A,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let m=new Vt(a,new $n({side:ln,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new st}},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));m.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",m.frustumCulled=!1;let x=new Wi,g=new Wi,p=new Wi,_=new Wi,v=new Wi;function y(b,T=n){if(m.visible=b>1e-4&&T>1,!!m.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(ti(1,(S+1)/s),g),S<s&&p.subVectors(g,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let A=0;A<9;A++){let w=f[A],M=d[A],C=w*_.x+M*v.x,I=w*_.y+M*v.y,D=w*_.z+M*v.z;u.setXYZ(S*9+A,C,I,D),l.setXYZ(S*9+A,x.x+b*C,x.y+b*I,x.z+b*D)}x.copy(g)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:m,points:r,update:y}}function q_(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Tr.translucency/100}}={}){let c=new vn;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ti(2,pn,qo,32,16,1),u=new bn(4,4.8);function h(){return new $n({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${pn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new Ye},d={value:0},m={value:0},x={value:0},g={value:new Wi},p={value:new st},_={value:1},v={value:0},y=e.map(q=>{let Q=new Fn(q);return Q.colorSpace=Ln,Q.anisotropy=4,Q.needsUpdate=!0,Q}),b=n.flat().map(q=>{let Q=y[q-1],ve=y[r[q]-1],ct=new $n({vertexShader:AC,fragmentShader:EC,uniforms:{flexure:{value:new Yt(0,0,0,0)},neighbourA:{value:new Yt(0,0,0,0)},neighbourB:{value:new Yt(0,0,0,0)},beforeLeaf:{value:new Rt},afterLeaf:{value:new Rt},bendPair:{value:new Yt},proximity:{value:new Ye},...i,cloth:f,onTable:d,glass:m,transmission:a,browseLight:x,printScale:{value:Q.repeat.y},verso:{value:ve||Q},otherHalf:{value:Q},hasBack:{value:+!!ve},fibres:{value:s},picked:{value:0},ink:{value:Q},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:g,tint:p,gain:_,mist:v}}),pt=new Vt(l,ct);return pt.name="\u041B\u0438\u0441\u0442 "+q,pt.userData.page=q,c.add(pt),pt}),T=new Set(n.filter(q=>q.length>1).map(q=>q[0])),S=0,A=[];function w(q,Q){if(S!==q){for(let ve of A)ve.dispose();S=q,A=S?[-1,1].map(ve=>Zd(l,ve,S*.0032,pn)):[]}for(let ve of b){let ct=ve.userData.page,pt=y[ct-1],wt=T.has(ct),St=o(ct);ve.geometry=S?A[wt?0:1]:l;let At=St?.shape==="svg"&&St.stencil?Q(St.stencil)?.image:null,Sn=pt.userData;if(!St&&!Sn.leaf||Sn.leaf===St&&Sn.stencil===At)continue;let xn=e[ct-1];pt.image!==xn&&(pt.image.width=pt.image.height=1),pt.image=Jd(xn,St,wt,At),pt.needsUpdate=!0,Sn.leaf=St,Sn.stencil=At,Sn.cut=!!St&&St.shape!=="none";let G=ve.material.uniforms;i.paperTint&&(G.paperTint=St?.paper?{value:new st(vi[St.paper].color)}:i.paperTint),ve.material.uniformsNeedUpdate=!0}}let M=b.map(()=>{let q=new Vt(u,h());return q.visible=!1,c.add(q),q}),C=b.length,I=CC(C,g,v);c.add(I.mesh);let D=U_(b,n),k=new Float32Array(C),U=new Float32Array(C),V=new Nn,se=new Nn,Y=new Wi,de=new Wi,xe=new Nn,ne=new es(0,0,0,"ZYX"),we=new es(0,0,0,"YXZ"),ee=new Nn,fe=new Nn,B=new Wi(0,0,1),z=b.map(()=>new Rt),O=new st,$={},he=new Nn,_e=new Wi,Ie=new Nn,Je=new Nn,L=X_(n.length),Me=new Wi,be=new Wi(1,0,0),ge=new Wi(0,1,0),ae=new Nn;function Ne(q,Q,ve,ct,pt,wt,St){Q.multiply(ae.setFromAxisAngle(ge,-ve*ct));let At=$o(wt)<1e-4?1:sn(wt)/wt,Sn=$o(wt)<1e-4?0:(1-zi(wt))/wt;q.add(Me.set(ve*(At+St),0,-Sn).applyQuaternion(Q).multiplyScalar(pt))}let Te,ze,yt,mt,P,R=new Float32Array(C).fill(NaN),K=new Float32Array(C),le=Array.from({length:C},(q,Q)=>Q),Ce=n.map(q=>q[0]-1);function pe(q){let Q=q.marks,ve=P?Ce:le,ct=P?ze:Te;ve.sort((pt,wt)=>(Q.get(pt+1)?.order||0)-(Q.get(wt+1)?.order||0)||pt-wt);for(let pt=0;pt<ve.length;pt++){let wt=ve[pt],St=ct[wt],At=Q.get(wt+1),Sn=0;if(At?.order)for(let xn=0;xn<pt;xn++){let G=ve[xn],ce=Q.get(G+1),Se=P?St.span+ct[G].span+.02:2.02,Ve=$o((St.x-ct[G].x)/St.scale+At.x-(ce?.x||0));if(Ve>=Se)continue;let Ue=$o((St.y-ct[G].y)/St.scale+At.y-(ce?.y||0));if(Ue>=pn+.02)continue;let tt=Be(ti(Se-Ve,pn+.02-Ue)/.08);Sn=fs(Sn,tt*(K[G]+.035+.19*(ce?.lift||0)))}K[wt]=Sn+.56*(At?.lift||0)+1.2*sn(Vn*Be(At?.turn||0))}}let at=new vn;c.add(at);let Xe=new Ti(2.07*t.x,2.93*t.y,.084),ot=new un({roughness:.65}),je=new un({roughness:.86}),De=new Ru(.24,.016,8,56);for(let q of[-1,1]){let Q=new Vt(Xe,ot);Q.position.set(q*3.42,q*3.75,q*2.7),Q.rotation.set(-.88,-.14,-.24),Q.scale.setScalar(1.46),at.add(Q)}let Ge=Array.from({length:Math.ceil(n.length/5)},()=>{let q=new Vt(De,je);return q.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",q.visible=!1,c.add(q),q}),it=new Map,et=O_();function We(q,Q,ve,ct,pt){let wt=null,{expanded:St,clock:At,travel:Sn=0,weights:[xn,G,ce],page:Se,rx:Ve,ry:Ue,flex:tt=Tr.flexLeaf/100}=q,He=Be(St),[Qe=0,Oe=0,$e=0,H=0,re=0]=q.weights.slice(3),ie=q.options,ye=ie?.design,E=kr(ie);E&&I.mesh.material.uniforms.dye.value.set(ie.thread);let F=.45+.011*(ye?.scatter??50),j=ti(1,Q*1.22,ve*1.38);at.visible=Oe*He>.001,at.visible&&(ot.color.set(ie?.binding||"#142544"),E&&je.color.set(ie.thread),at.scale.setScalar(Oe*He*j*F));let Z=q.desk,X=(Z?.level||0)*xn;P=Z?.sequence;let ue=P?n.length:C,me=et(q,ue,Q,ve,t,(ye?.scatter??50)/100);f.value.set(me.cloth*He,At);let Re=ye?.forces,Pe=r_(Re,Q,ve,At),Le=!!Re?.paper&&!q.anchor&&X<.999?Be((St-.22)/.68)*(1-X):0;if(Le)for(let xt=0;xt<C;xt++){let Ee=y[xt].userData.leaf,fn=a_(Ee?.weight||ye.weight||140,vi[Ee?.paper||ie.paper]?.bulk);if(U[xt]=fn.flex,P){let lt=P.pages[xt+1],Pn=lt.number-1;lt.side<=0?k[Pn]=fn.mass:k[Pn]=(k[Pn]+fn.mass)*.5}else k[xt]=fn.mass}let ke=q.age??fs(0,At-(q.branchTime||0)),Mt=me.pleat+me.cloth+me.band,Et=me.rigid+H+Oe+ce+me.steps,Bt=1-Mt-(me.rigid-Mt)*.975-.9*me.steps-.55*me.cascade-H*(1-ti(1,1.02*F/ue))-Oe*(1-ti(1,1.12*F/ue))-ce*(1-ti(1,3.2/ue)),Ot=Et>.99999&&fs(me.strongest,ce,H,Oe)>.99999&&St===1,Ft=Le&&Re.settle?ke/Re.drop:0,nt=Be((Ft-.4)/.6)*Le,zt=Le&&Re.collisions?Be((Ft-.1)/.215)*Le:0,kt=Be((ue-30)/135);zt&&me.cloth&&(f.value.x*=1-zt),nt&&(at.scale.multiplyScalar(1-nt),at.visible=at.visible&&nt<.999,f.value.x*=1-nt);let an=Qe+Oe+$e+H+re+me.total,ai=!!P;for(let xt of Ge)xt.visible=!1;let On=Be((Z?.fan||0)+(Z?.ring||0));x.value=On*X*He,Le&&(x.value=fs(x.value,Le)),d.value=X*He*(1-On),m.value=(Z?.glass||0)*d.value,(Q!==yt||ve!==mt)&&(yt=Q,mt=ve,Te=Fx(n,Q,ve),ze=n.flatMap(xt=>{let Ee=Te[xt[0]-1],fn=Te[xt.at(-1)-1],lt={...Ee,x:(Ee.x+fn.x)*.5,span:xt.length};return xt.map(()=>lt)})),g.value.fromArray(ct.loc).normalize(),p.value.set(ct.key).lerp(O.set(ct.edge),.11),_.value=pt,v.value=.91*G,c.rotation.set(Ve*He,Ue*He,0,"YXZ");let rs=Le&&Re.collisions?Et*Le:0;if(c.position.set(0,0,0),Pe&&rs>0){let xt=Pe(c.position,0,.5,rs*(1-nt),ye.weight/140);c.position.set(xt.dx,xt.dy,xt.dz),xt.angle&&c.rotateOnAxis(Re.axis==="z"?B:Re.axis==="y"?ge:be,xt.angle)}let Ut=Q<.88,ci=Ut?ti(ve*.695,Q*.88):ti(1.28,ve*1.32,Q*.536),li=Be((ue-32)/100),Kn=(P?1.02:1.27)*(1-li*(Ut?.18:.07)),Bn=ti(1,Q/.95),gs=Be((ti(G,St)-.45)/.55),Di=Be((ue-1)/14),Qs=fs(0,ue-(P?16:28))*.5*(1-zi(Sn*.236))*gs,To=1-(1-G)**2,$i=4*G*(1-G),Ur=1-.19*sn(Vn*St)**2,Uh=Z?.held||Z?.hover,Il=(P?ze:Te)[Uh-1],Pl=Z?.marks.get(Uh),oa=0;if(X>0){pe(Z);for(let xt of Z.marks.values())oa=fs(oa,Be(xt.focus))}for(let xt=0;xt<C;xt++){let Ee=b[xt],fn=xt+1,lt=Ee.material.uniforms,Pn=P?.pages[fn],Ct=Pn?ze[xt]:Te[xt],jn=Pn?.first||fn,_n=Pn?.side||0,Lt=(Pn?.number||fn)-1,Ui=Lt/fs(1,ue-1),Ao=Z?.marks.get(jn),Ll=Z?.selected===jn,Mn=Be(Ao?.focus||0),Dp=Ao?.lift||0,Up=_n&&Ll&&Z.crease||0;lt.joinSide.value=_n;let V0=Ct.x+(Ao?.x||0)*Ct.scale,H0=Ct.y+(Ao?.y||0)*Ct.scale,Dl=Il&&!Z.close?Math.exp(-((Il.x+(Pl?.x||0)*Ct.scale-V0)**2+(Il.y+(Pl?.y||0)*Ct.scale-H0)**2)/(Ct.scale**2*9)):0,Eo=r[fn],pi=M[xt];lt.ink.value=(Ll||Mn)&&q.hd?.(fn)||y[xt],lt.otherHalf.value=(Ll||Mn)&&_n&&q.hd?.(fn-_n)||y[xt-_n],lt.verso.value=(Ll||Mn)&&Eo&&q.hd?.(Eo)||y[Eo-1]||y[xt],lt.focal.value=d.value*Mn,lt.defocus.value=X*He*oa*(1-Mn)*Be((St-.58)/.42),lt.picked.value=q.pointed===jn?1:Ll&&q.t==null?d.value*(1-Mn)*Be((St-.7)/.3):0,lt.opacity.value=1,Ee.material.polygonOffset=!1,lt.proximity.value.set(0,0),lt.flexure.value.set(0,0,0,0),Ee.material.transparent=m.value>.001,Ee.material.depthWrite=!Ee.material.transparent;let xc=q.anchor===jn,ca=$o(jn-Se)/C,Nh=q.anchor&&!xc,[G0,W0]=Nh?[.32+.27*ca,.635-.25*ca]:s_(Re?.lag||0,Ui,ca,me.vortex),Ul=Le?k[Lt]:1,tb=Le*(Math.sqrt(Ul)-1)*.52,Zt=Be((St-G0)/W0-tb*sn(Vn*Be((St-G0)/W0))*.32);Ee.visible=Zt>2e-4;let Fh=!!(!Pn&&Ao?.back&&Eo),Nl=xc?_n||((Fh?Eo:fn)===Se?-1:1):jn<=Se?-1:1,la=_n?jn<Se?-1:1:Nl,zh=_n?0:Nl,Nr=sn(Vn*Zt),ua=Ui*Vn*2.35-At*.66-.91,Fl=zi(ua),X0=.35*sn(At*.71+Ct.x*.22+Ct.row*.63),Np=Lt*.604+Sn*.19,q0=(1-gs)*(1-Be((Lt-Qs)/18)),Y0=Jt(ti(3,ue*.48),4.72,Di)+.38*sn(Lt*.158+At*.55)+q0*3.1,nb=Jt(13-Lt*2,36-(12.4+(Lt-Qs)*(P?1.19:.765))*Bn,Di),Z0=Np-Vn/2;if(q.t!=null){let vt=q.branchTime!=null||q.t<26.9?0:7.643999999999999;R[xt]=Math.round((Lt*.604+vt*.19-Vn/2)/(2*Vn))}else(G===0||G===1&&Zt===1||Number.isNaN(R[xt]))&&(R[xt]=Math.round(Z0/(2*Vn)));let $0=Ut?17.1:20.1,J0=(Ui-.5)*$0+.55*sn(ua),K0=3.1*sn(ua)+.41*sn(2*ua+.34),ib=4.05*Fl*ci*Ur,sb=(Ut?-K0:J0)*ci*Ur,rb=(Ut?J0:K0)*ci*Ur,ob=Ct.x,ab=Ct.y+X0*.21;Y.set((ob*xn+sb*ce)*(1-G)+Y0*zi(Np)*Bn*To,(ab*xn+rb*ce)*(1-G)+Y0*sn(Np)*Bn*To,(X0-Ct.x**2*.008)*xn+(nb-16*q0)*G+ib*ce);let j0=(xn*Ct.scale+G*Bn*(P?1.035:1.29)+ce*ci*Ur*Kn)*(1-.44*$i),Q0=.07*sn(At+Ct.row)*xn-.46*G,ex=-Ct.x*.015*xn+.2*G,tx=.012*sn(At+Ct.x*.21)*xn,nx=0;if(an){let vt=(_t,Gn,mi,ui,qn,yr=0,Un=0,gi=0,Fr=0)=>{Y.x+=_t*Gn,Y.y+=_t*mi,Y.z+=_t*ui,j0+=_t*qn,Q0+=yr*_t,ex+=Un*_t,tx+=gi*_t,nx+=_t*Fr};for(let _t of me.active)_t(Lt,vt);if(Qe){let _t=Ct.scale,Gn=ti(F,1.74*_t),mi=Ct.x*1.03+sn(At*.72+Lt*3.8)*.72*Gn,ui=Ct.y+zi(At*.81+Lt*1.19)*.64*Gn,qn=(Math.round(2*Ct.x/(4.58*_t))&2)+(Ct.row&1),yr=ue<3?1.6*sn(Lt*.45+At*.46):_t*((qn-1.5)*2.8+.32*sn(Lt*.45+At*.46)),Un=it.get(jn);if(q.t!=null?Un=null:!Un&&q.cursor&&(Un={x:0,y:0,dx:0,dy:0,t:At},it.set(jn,Un)),Un){let gi=ti(.05,fs(0,At-Un.t));Un.t=At;let Fr=mi-(q.cursor?.x??0)*Q,Co=ui-(q.cursor?.y??0),fa=q.cursor?F*65/(1+Fr*Fr+Co*Co)**1.62:0;for(let os of["x","y"])Un["d"+os]=(Un["d"+os]+gi*(fa*(os==="x"?Fr:Co)-Un[os]*14))*Math.exp(-gi*3.8),Un[os]+=Un["d"+os]*gi}vt(Qe,mi+(Un?.x||0),ui+(Un?.y||0),yr,_t*.87,.3*zi(Lt+At),.29*sn(At+Lt*.86),.14*zi(At*.62+Lt)+(Un?.x||0)*.13)}let Kt=j*F;if(Oe){let _t=Math.floor(Lt/5),Gn=(_t*1.3+Lt*.27)/fs(1,Math.floor((ue-1)/5)*1.3+(ue-1)*.27)-.5;vt(Oe,Gn*4.85*Kt,Gn*7.5*Kt,Gn*5.7*Kt,j*1.42,-.92,.1,-.28)}if(H){let _t=Ui-.5;vt(H,_t*9*Kt,_t*5*Kt,_t*14*Kt,1.72*j,-.42,-.65,.08)}if($e){let _t=Q<ve*1.14,Gn=Math.floor(Lt/3),mi=Math.ceil(ue/3),ui=ti(3,ue-Gn*3),qn=Lt%3-(ui-1)/2,Un=18+((mi-1)*(.5-.5*zi(At*ti(.18,5/fs(1,mi-1))))-Gn)*7.9,gi=(_t?3.2:4.48)*(.91+.21*F),Fr=7.98*(_t?ve:Q),Co=7.98*(_t?Q:ve),fa=ti(1.14,Co/(_t?4.6:3.26),Fr/((ui-1)*gi+(_t?3.08:4.24))),os=qn*gi*fa,zl=Be((Un-18)/13)*(Co*.64+fa*2.7)*(Gn%2?-1:1);vt($e,_t?zl:os,_t?os:zl,Un,fa,_t?.32*qn:0,_t?0:-.42*qn)}if(re){let _t=q.placements?.get(jn);_t?vt(re,_t.x*ti(1,Q),_t.y,_t.z,_t.scale,0,_t.tilt*Vn/180,_t.angle*Vn/180):vt(re,Ct.x,Ct.y,-.35+sn(Lt*.47)*.3,Ct.scale*.94)}}if(xe.setFromEuler(ne.set(Q0*Zt,ex*Zt,(tx+(Z0-2*Vn*R[xt])*G)*Zt)),ce){let vt=$0/(2.35*Vn)+.55*Fl,Kt=3.1*Fl+.82*zi(2*ua+.34),_t=-4.05*sn(ua);ee.setFromEuler(we.set(Math.atan2(Kt,Math.hypot(vt,_t))*ce*Zt,Math.atan2(-vt,-_t)*ce*Zt,(.54*Fl+.19*sn(ua+.73))*ce*Zt)),Ut&&ee.premultiply(fe.setFromAxisAngle(B,Vn/2*ce*Zt)),xe.premultiply(ee)}let kh=sn(Lt*.145+4.4*Zt);Ee.position.set(Jt(zh,Y.x,Zt)+Nr*(la*(Ut?.31:.92)+.24*kh),Y.y*Zt+Nr*.69*sn(Lt*.112+Zt*2),Jt(.084+.025*(1-ca),Y.z,Zt)+Nr*(.93+.49*kh)),Ee.scale.setScalar(Jt(.984,j0,Zt)*(1-(Ut?.21:.07)*Nr)),Ee.quaternion.setFromEuler(ne.set(0,-zh*(q.hinge||0)*(1-Zt),0)).multiply(xe),Nr&&Ee.rotateY(Nr*(-la*.62+.17*kh));let Ys=Jt(q.hinge||0,.04*xn+.11*G+.07*ce*(1-li)+nx,Zt)+Nr*.15*tt;lt.curl.value=(.13*xn+.33*G+.21*ce+.082*sn(Lt*.17+1.45*At))*Zt+Nr*la*.56*tt,_n&&(lt.curl.value*=.45),lt.curl.value*=1-.88*an,lt.twist.value=0,lt.twist.value=(.057+.035*ce)*sn(At*1.18+Lt*.122)*Zt+Nr*.13*kh*tt,ce&&P&&!_n&&(lt.curl.value*=1-.55*ce,lt.twist.value*=1-ce),lt.shade.value=Jt(.59,1,Zt)*(.97-.21*ce*(1-Fl)-.035*zi(Lt*.84)),q.pointed===jn&&(lt.shade.value+=.22);let Is=X*Zt,ha=0,ix=(q.anchor?Be((St-.94)/.06):Be((Is-.84)/.16))*(1-On);if(pi.visible=ix>.001&&Mn<.56,Ee.renderOrder=Is>.8?2+(Ao?.order||0)+(Mn>.05?1e6:0):0,Is>0){let vt=Dp*.56+Dl*.047,Kt=Be(Ao?.turn||0),_t=sn(Kt*Vn),Gn=.012+Ct.scale*(K[jn-1]+.047*Dl),mi=11.4*Mn;Y.set(Jt(V0,0,Mn),Jt(H0,0,Mn),Gn+mi),Ee.position.lerp(Y,Is);let ui=Jt(Ct.scale,15.96*ip(Q,ve,_n,Up,!1)*(1-mi/36),Mn);if(Ys=Jt(Ys,.018+.04*Mn+.48*Up,Is),Ee.scale.setScalar(Jt(Ee.scale.x,ui,Is)),ha=Vn*Kt*Be(Is),xe.setFromEuler(ne.set((-.12*vt-.023*Dl)*(1-Mn),.08*Dp*(1-Mn),.016*sn(Lt*3.1)*(Dp+Dl)*(1-Mn))),Ee.quaternion.slerp(xe,Is),lt.curl.value=Jt(lt.curl.value,(.013+.006*zi(Lt*7)+vt*.24+_t*.34)*(1-.68*Mn),Is),lt.twist.value=Jt(lt.twist.value,(.009+.028*Dl)*sn(xt*.28)*(1-Mn),Is),pi.visible){let qn=ti(1,Gn/Ct.scale+Mn*4),yr=pi.material.uniforms;yr.width.value=fs(.07,$o(zi(Vn*Kt))),yr.penumbra.value=.067+.54*qn,yr.opacity.value=(.39-.23*qn)*ix*(1-Be(Mn/.56))*(1-.65*_t),pi.scale.set(Ct.scale,Ct.scale,1),pi.position.set(Ee.position.x+Ct.scale*(.029+.22*qn),Ee.position.y-Ct.scale*(.041+.31*qn),-.04),pi.renderOrder=1}if(Nh){let qn=sn(Vn*Zt);Ee.position.set(Jt(zh,Y.x,Zt)+la*qn*((_n?2.1:1.17)+.46*ca),Y.y*Zt+qn*(.28*sn(Ct.row*1.17)+.29*la),Jt(.078+.042*(1-ca),ti(Y.z,1.65),Zt)+qn*(.55+.48*ca)),Ee.scale.setScalar(Jt(.984,Ct.scale,Zt)),Ee.quaternion.setFromEuler(ne.set(0,-zh*(q.hinge||0),0)).slerp(xe,Zt),ha=Vn*Kt*Zt,Ee.rotateY(-la*qn*.62),pi.visible&&(pi.position.x=Ee.position.x+Ct.scale*.03,pi.position.y=Ee.position.y-Ct.scale*.04),lt.curl.value=Jt(.04,lt.curl.value,Zt)+qn*.28*la*tt,lt.twist.value*=Zt}}if(On>0&&Is>0){let vt=Pn?L(Z,ue,Q,ve,Pn):c0($,Z,Lt+1,ue,Q,ve),Kt=On*(Nh?Be((Zt-.33)/.67):Is),_t=Pn?0:Math.sin(Be(Ao?.turn||0)*Vn);Pn&&(ha*=1-Kt),_e.set(vt.x*(1-Mn),vt.y*(1-Mn),Jt(vt.z+_t*3.25,11.4,Mn));let Gn=15.96*ip(Q,ve,_n,Up,!0)*(1-11.4/36),mi=Jt(vt.scale,Gn,Mn),ui=Jt((_n?.048:vt.curl)*vt.paper+.16*_t,.011,Mn);he.setFromEuler(ne.set(vt.rx*(1-Mn),vt.ry*(1-Mn),vt.rz*(1-Mn))),Ys=Jt(Ys,.06*vt.paper+.48*Z.crease*vt.fold,Kt),Ee.position.lerp(_e,Kt),Ee.scale.setScalar(Jt(Ee.scale.x,mi,Kt)),Kt===1?Ee.quaternion.copy(he):(Ie.copy(xe).invert().multiply(he),Ee.quaternion.multiply(Je.identity().slerp(Ie,Kt))),On>.5&&(Ee.renderOrder=Mn>.05?1e6:2),lt.curl.value=Jt(lt.curl.value,ui,Kt),lt.twist.value=Jt(lt.twist.value,.03*sn(fn*.48)*(1-Mn)*vt.paper,Kt),lt.shade.value=Jt(lt.shade.value,Jt(vt.shade,1,Mn),Kt)}let sx=me.rigid+H+Oe+ce*li*.88;if(sx){let vt=1-sx*Zt;lt.twist.value*=vt,lt.curl.value*=vt}if(me.cloth){let vt=me.cloth*Zt;!_n&&ue>1&&Ee.translateX((Lt===0?1:-1)*Ee.scale.x*t.x*vt)}if(Pe&&!xc&&!Nh&&Zt>0&&rs<1){let vt=Pe(Ee.position,Lt,Ui,Zt*(1-Is*.96)*(1-rs),Ul);Ee.position.x+=vt.dx,Ee.position.y+=vt.dy,Ee.position.z+=vt.dz,vt.angle&&(Re.axis==="x"?Ee.rotateX(vt.angle):Re.axis==="z"?Ee.rotateZ(vt.angle):Ee.rotateY(vt.angle)),lt.curl.value+=vt.curl,Ys+=vt.curl*.45}let vc=0;if(Le&&Zt>0){let vt=Le*Zt,Kt=Re.collisions?fs(0,Bt):1,_t=At*2.35+Lt*2.39996-.29*Ul,Gn=Kt*(.026+Re.wind*76e-5+Re.noise*55e-5)*vt/Math.sqrt(Ul);if(Ee.rotateX(Gn*sn(_t)),Ee.rotateZ(.43*Gn*zi(_t*.83)),Re.settle){let Un=c_(ke,Re.drop,Ul,Ui),gi=vt*Un.slide;vc=vt*Un.rest;let Fr=Ct.scale*(.022+Un.hop+1.25*Un.impact);if(Ee.position.lerp(Y.set(Ct.x,Ct.y,Fr),gi),me.pleat&&zt){let os=zt*(1-gi)*me.pleat*Ct.scale,zl=ue>110?10:ue>40?7:4;Ee.position.z+=os*(Lt*3%zl-(zl-1)*.5)*2.32}let Co=Jt(Ee.scale.x,ti(Ee.scale.x,Ct.scale*(.73-.17*kt-.15*me.pleat)),zt),fa=Jt(gi,Be((gi-.78)/.22),zt);if(Ee.scale.setScalar(Jt(Co,Ct.scale,fa)),Ee.quaternion.slerp(se,gi),Ys=Jt(Ys,.004,gi),lt.curl.value=Jt(lt.curl.value,.008+Un.hop*.24,gi),lt.twist.value*=1-gi,lt.shade.value=Jt(lt.shade.value,1,gi),gi>.6){let os=pi.material.uniforms;pi.visible=!0,os.width.value=1,os.opacity.value=Be((gi-.6)/.4)*(.16+.22*vc),os.penumbra.value=.07+.53*(1-vc),pi.position.set(Ee.position.x+.028*Ct.scale,Ee.position.y-.035*Ct.scale,-.04),pi.scale.set(Ct.scale,Ct.scale,1)}}let mi=_n||(Lt===0?1:-1),ui=Kt*U[xt]*vt*(1-vc)*Re.sag*.01,yr=-.174*(1-2*(Ee.quaternion.x**2+Ee.quaternion.y**2))+.048*sn(_t)+(.04+Re.wind*.0013)*sn(_t*1.6);lt.flexure.value.set(ui*yr,ui*(.092+.101*zi(_t+mi)),ui*(.063-.124*sn(_t*.81-mi)),mi)}if(xc){let vt=Be((1-St)/.29),Kt=Be((St-.145)/.47),_t=q.hinge||0,Gn=Fh?Vn:0,mi=Jt(.984,_n?ti(1.38,Q*2.15):ti(1.86,Q*3.1),Kt);Y.set(0,0,.14+_t+4.9*Kt),_n?(xe.setFromEuler(ne.set(-.12*Kt,0,0)),Ys=Jt(Ys,_t+.13*Kt,vt)):(Y.x=Nl*(1-.59*Kt),xe.setFromEuler(ne.set(-.12*Kt,-Nl*(_t+.13*Kt),0))),Ee.position.lerp(Y,vt),Ee.scale.setScalar(Jt(Ee.scale.x,mi,vt)),Ee.quaternion.slerp(xe,vt),ha=Jt(ha,Gn,vt),Ee.renderOrder=1000001,lt.curl.value=Jt(lt.curl.value,.086*Kt,vt),lt.twist.value*=1-vt,lt.shade.value=Jt(lt.shade.value,1,vt),Ee.visible=St>.136,Fh&&Eo!==fn&&(lt.verso.value=q.hd?.(Eo)||y[Eo-1])}ha&&Ee.rotateY(ha);let Oh=y[xt].userData.leaf,rx=t.x*(Oh?Oh.width*.01:1),ox=t.y*(Oh?Oh.height*.01:1);if(Ee.scale.x*=rx,Ee.scale.y*=ox,Ee.scale.z*=t.x,me.pleat&&!_n&&ue>1&&!xc){let vt=Lt===0?1:-1;Ee.rotateY(-vt*Ys*me.pleat*(1-vc)),Ee.translateX(vt*Ee.scale.x*me.pleat*Zt*(1-vc))}if(pi.visible&&(pi.scale.x*=rx,pi.scale.y*=ox),E&&ai&&_n<=0){let vt=-pn/2+.009,Kt=_n?0:Lt===0?-1:1,_t=lt.curl.value+lt.twist.value*vt,Gn=$o(_t)<1e-4?Kt:sn(_t*Kt)/_t,mi=$o(_t)<1e-4?0:(1-zi(_t*Kt))/_t;if(de.set(Gn,vt,mi).multiply(Ee.scale).applyQuaternion(Ee.quaternion).add(Ee.position),Oe*He>.001&&Lt%5===0){let ui=Ge[Lt/5],qn=Ee.scale.y*Oe*He;ui.visible=!0,ui.quaternion.copy(Ee.quaternion),ui.rotateX(Vn/2),ui.scale.set(qn*.64,qn*.33,qn),ui.position.set(0,.24*Ee.scale.y,0).applyQuaternion(Ee.quaternion).add(de)}I.points[Lt].set(0,-.55+1.1*Ui,.108).lerp(de,He)}if(_n&&(lt.twist.value=0,Ne(Ee.position,Ee.quaternion,_n,Ys,Ee.scale.x,lt.curl.value,6e-4*(1-me.rigid*Zt)),pi.visible&&(pi.position.x+=Me.x,pi.position.y+=Me.y,pi.material.uniforms.width.value=zi(Ys))),xc&&St<.53&&St>.078){Ee.updateWorldMatrix(!0,!1);let vt={sheet:Ee,side:Nl,reversed:Fh,progress:St,matrix:Ee.matrixWorld,curl:lt.curl.value,twist:lt.twist.value};wt=wt?[wt,vt]:vt}}let mc=Re?.settle&&ke>Re.drop*.26;if(Le&&Re.collisions&&nt<.999&&(!Ot||mc)){let xt=D.resolve(P,k,Le);if(E&&ai)for(let{index:Ee,offset:fn}of xt)I.points[Ee].addScaledVector(fn,Le*He),Ee%5===0&&Ge[Ee/5]?.visible&&Ge[Ee/5].position.addScaledVector(fn,Le)}let gc=(.36*ce+.44*G+.57*x.value+.46*me.total)*Be((St-.44)/.43),aa=Le?Jt(gc,Re.shadows*.0061,Le):gc;if(aa>.001){let xt=Le?D.neighbours(P,g.value,V.copy(c.quaternion).invert()):null;for(let Ee=0;Ee<C;Ee++)b[Ee].updateMatrix(),z[Ee].copy(b[Ee].matrix).invert();for(let Ee=0;Ee<C;Ee++){let fn=b[Ee],lt=fn.material.uniforms;if(!fn.visible)continue;let Pn=P?.pages[Ee+1],Ct=Pn?.side>0?-1:0,jn=ue>2?Be(Z?.ring||0)*x.value:0,_n=xt?xt.first[Ee]:Pn?(n[Pn.number-2]||(jn?n.at(-1):null))?.at(Ct)-1:Ee-1,Lt=xt?xt.second[Ee]:Pn?(n[Pn.number]||(jn?n[0]:null))?.at(Ct)-1:Ee+1;if(b[_n]?.visible){let Ui=b[_n].material.uniforms;lt.beforeLeaf.value.multiplyMatrices(z[_n],fn.matrix),lt.bendPair.value.x=Ui.curl.value,lt.bendPair.value.y=Ui.twist.value,lt.neighbourA.value.copy(Ui.flexure.value),lt.proximity.value.x=aa*(!xt&&Pn?.number===1?jn:1)}if(b[Lt]?.visible){let Ui=b[Lt].material.uniforms;lt.afterLeaf.value.multiplyMatrices(z[Lt],fn.matrix),lt.bendPair.value.z=Ui.curl.value,lt.bendPair.value.w=Ui.twist.value,lt.neighbourB.value.copy(Ui.flexure.value),lt.proximity.value.y=aa*(!xt&&Pn?.number===ue?jn:1)}}}let vr=Be((fs(xn,G,ce,Oe,H,me.strongest)-.81)/.19),hn=.019*ce+.015*G+.017*xn+.023*Oe+.014*H+.016*me.total*j;return I.update(+E*hn*(1-nt)*Be((St-.8)/.18)*(1-X)*vr,ai?ue:0),wt}let ht=ky(l,b,y);function W(q){if(!Te)return null;let Q=ht.pick(q);if(!Q)return null;let ve=Q.object.userData.page,ct=P?ve-P.pages[ve].side:r[ve]||ve,pt=Q.back?ct:ve;return{page:ve,facing:pt,scale:Te[0].scale,center:Q.object.getWorldPosition(new Wi)}}function Fe(){for(let q of y)q.dispose(),q.image?.tagName==="CANVAS"&&(q.image.width=q.image.height=1);for(let q of e)q?.tagName==="CANVAS"&&(q.width=q.height=1);for(let q of A)q.dispose();for(let q of b)q.material.dispose();ht.dispose(),u.dispose();for(let q of M)q.material.dispose();Xe.dispose(),ot.dispose(),je.dispose(),De.dispose(),it.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function Ae(q){let Q=b[q-1];if(!Q?.visible)return null;let ve=Q.getWorldPosition(new Wi),ct=P?.pages[q];if(ct?.side){let pt=b[q-ct.side-1];pt?.visible&&ve.lerp(pt.getWorldPosition(new Wi),.5)}return ve}function ft(q,Q){if(!P||!ze)return[];let ve=Math.min(1,q.aspect);return n.map(ct=>{let pt=ct[0],wt=ze[pt-1],St=Q.get(pt)||{page:pt,x:wt.x/ve,y:wt.y,z:-.35+sn((P.pages[pt].number-1)*.47)*.3,angle:0,tilt:0,scale:wt.scale*.94},At=Ae(pt);if(!At)return null;let Sn=At.project(q);return{page:pt,x:(Sn.x+1)*.5,y:(1-Sn.y)*.5,p:St}}).filter(Boolean)}return{group:c,update:We,pick:W,locate:Ae,anchors:ft,finish:w,dispose:Fe,prints:n.map(q=>q.map(Q=>b[Q-1]))}}var Y_=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],ul=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Z_(n,e,t=()=>{},i={x:1,y:1},s=125,r,o){let a=new il({antialias:!0,powerPreference:"high-performance",alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=Nu,a.outputColorSpace=Ln;let c=n_(a),l=new cs,u=new Qn(25,1,.24,120),h=G_(),f={value:new N},d=new Vt(new bn(460,460),new $n({depthWrite:!1,uniforms:{...h.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${nh}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));d.position.z=-.42,d.visible=!1,d.renderOrder=-2,l.add(d);let m=T_(e,innerWidth<700),x=new vn,g=new vn;x.scale.set(i.x,i.y,i.x),g.scale.copy(x.scale),x.add(m.group),l.add(x,g);let p=new Ua(16777215,11575956,1);p.position.set(0,0,10);let _=new io,v=new io;_.castShadow=!0,_.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(_.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-43e-6,_.shadow.normalBias=.00175;let y=Qg(innerWidth<760),b=Qg(innerWidth<760,!0),T={value:0},S={value:u_(e)},A={value:Array.from({length:21},()=>new Ye)},w={value:new Ye(.14,.14)},M={value:0},C={value:0},I={value:Tr.translucency/100},D={value:0},k={value:0};a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,v.position.set(1.3,3.9,1.58);let U=new io(16774889,0);U.position.set(-1.8,1.1,-3.8),l.add(p,_,v,U);let V=document.createElement("canvas");V.width=V.height=512;let se=V.getContext("2d");se.fillStyle="#eee",se.fillRect(0,0,512,512);let Y=445,de=()=>(Y=Math.imul(Y,1664525)+1013904223>>>0)/4294967296;for(let H of[8,28,100,512]){let re=document.createElement("canvas");re.width=re.height=H;let ie=re.getContext("2d"),ye=ie.createImageData(H,H);for(let E=0;E<H*H;E++){let F=255*de();ye.data.set([F,F,F,255],4*E)}ie.putImageData(ye,0,0),se.globalAlpha=H===512?.145:.058,se.drawImage(re,0,0,512,512)}let xe=new Ds(V);xe.wrapS=xe.wrapT=Oo,xe.repeat.set(54,54),xe.anisotropy=4;let ne=new Vt(new bn(110,110),new un({roughness:.92,map:xe,bumpMap:xe,bumpScale:.0035}));ne.position.z=-.003,ne.receiveShadow=!0,l.add(ne);let we=e_(),ee=t_(l,ne,i,we,a),fe=new st,B=S_(e),z=$y(m.group,B.group),O=B.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");B.group.visible=!1,g.add(B.group);let $=[],he={value:new N(1,1,1)},_e={value:0},Ie={value:0},Je={value:new Ye},L={value:1},Me={value:null},be={value:null},ge={value:new st},ae={value:0},Ne=Array.from({length:4},()=>[]);for(let H of["surface","flux"])for(let re=0;re<4;re++){let ie=new Image,ye=new Fn(ie);ie.src=e.maps[H][re],ye.colorSpace=Ln,ye.anisotropy=4,Ne[re].push(ie.decode().then(()=>{ye.needsUpdate=!0,t()}).catch(()=>{})),$[re]||($[re]={}),$[re][H]=ye}let Te={},ze={value:0},yt=[];for(let H of["linen","pulp"]){let re=new Image,ie=new Fn(re);ie.wrapS=ie.wrapT=cr,ie.anisotropy=6,re.src=e.surface3[H],yt.push(re.decode().then(()=>{ie.needsUpdate=!0,t()}).catch(()=>{})),Te[H]=ie}let mt=new Fn(Te.pulp.image),P=new Fn(Te.linen.image),R=new Fn(Te.pulp.image);for(let H of[mt,R,P])H.wrapS=H.wrapT=cr,H.anisotropy=6,yt.push(H.image.decode().then(()=>{H.needsUpdate=!0,t()}).catch(()=>{}));R.repeat.set(4.18,5.852),mt.repeat.set(...jd);let K={value:new N(1,0,1)},le={value:new st(16776956)},Ce={value:new Yt},pe={value:null},at={value:new N(i.x,i.y,i.x)},Xe={value:new N(.4,.45,0)},ot=[],je=[],De=[],Ge=[],it=(H,re=!1)=>{let ie=H.material,ye=!!ie.userData.paper,E=!!ie.userData.back,F=H.name==="\u041D\u0438\u0442\u044C",j=H.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||H.name==="\u0422\u043A\u0430\u043D\u044C",Z=H.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||H.name==="\u041F\u0435\u0447\u0430\u0442\u044C",X=H.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||H.userData.moving===!0,ue=H.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",me=H.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Re=H.name==="\u0421\u0433\u0438\u0431\u044B"||H.name==="\u041A\u0440\u0430\u0439",Pe=ye&&!X;F&&(ie.roughness=.89),ye&&(ie.userData.sheetStock={value:K.value.clone()},De.push(ie),ie.roughness=.685,ie.bumpMap=mt,ie.bumpScale=16e-5),(ue||me||H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&Ge.push(ie),Z&&(ot.push(ie),ie.bumpMap=R,ie.bumpScale=.032),j&&(H.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&je.push(ie),ie.bumpMap=P,ie.bumpScale=.024,ie.roughness=.81);let Ke=re?"ground":F?"cotton":j?"case":ye?E?X?"turn":"leaf":"under":Z?"cover":Re?"fold":ue?"edges":me?"slip":"board";ie.customProgramCacheKey=()=>H.name==="\u0421\u0440\u0435\u0437"?"book-trim":H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?X?"turnEdge":"pageEdge":Ke,E&&(ie.userData.show={value:0},ie.userData.vellum={value:0},ie.userData.turning=X),ie.onBeforeCompile=Le=>{Object.assign(Le.uniforms,we,h.uniforms,{stock:ie.userData.sheetStock||K,foil:Ce,plateMap:pe,air:f,objectScale:at,closingAngle:M,layFlat:C,flatTurn:k,windWeight:{value:me?H.userData.wind:1}}),(re||Pe)&&(Le.fragmentShader=Le.fragmentShader.replace("#include <shadowmap_pars_fragment>",Pe?b:y)),Object.assign(Le.uniforms,{pileHeight:w,textureControls:Xe,stitches:T,stitchMap:S,paperTrace:A,opacityPaper:I,turnPhase:D,floorTex:Me,lightTex:be,surfaceTex:{value:re||j?Te.linen:Te.pulp},flax:ze,flatRef:he,layerRise:_e,caseMode:Ie,raySlope:Je,brightness:L,outerColor:ge,turnLight:ae}),E&&(Le.uniforms.veil=ie.userData.vellum,Le.uniforms.reversePrint=ie.userData.back,Le.uniforms.reverseAmount=ie.userData.show),Le.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying vec3 bookPoint;varying float paperSpan;
`+Le.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;bookPoint=transformed;paperSpan=abs(position.x);`),!X&&(ye||me||H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(Le.vertexShader=`uniform vec3 air;uniform float windWeight;
`+Le.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),Le.fragmentShader=["uniform float layFlat;uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",h_,nh,Ky,ye?Qd:"",Pe?l_:"",E?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+Le.fragmentShader,(ye||Z)&&(Le.fragmentShader=Le.fragmentShader.replace("#include <roughnessmap_fragment>",ye?A_:d_)),E&&(Le.fragmentShader=Le.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),Le.fragmentShader=Le.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...re?[f_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...ye||Z?[ye?E_:p_,X?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
        // Both sides of the lifted paper meet the same contact shadow.
        // Horizontal distance alone would darken the whole upright leaf.
        float toFold=length(bookPoint.xz-vec2(0.,pileHeight.x));
        float edgeView=1.-smoothstep(0.,.34,abs(dot(nWorld,vWorld)));
        float foldShade=exp(-mix(8.,4.,edgeView)*toFold);
        outgoingLight*=1.-vec3(.37,.399,.43)*foldShade*flatTurn*smoothstep(0.,.85,turnLight);
      `:"",Pe?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(mix(worldSheet,bookPoint,flatTurn))*smoothstep(0.,mix(.235,.85,flatTurn),turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!j&&!F&&!ye&&!Z?[m_]:[],...ue?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...me?["outgoingLight*=vec3(.83,.82,.8);"]:[],...Re?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...F?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...j?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],B_,re?H_:V_,...Pe||me?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...F?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...ye||Z?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...ye?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...Z?[`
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
    `]:[],...ye||Z?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...Z?[`#ifdef USE_MAP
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
    `]:[],...ue||me||H.name==="\u0421\u0440\u0435\u0437"||H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[Qy]:[],"outgoingLight*=gobo(worldSheet);",re?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+jy+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":ye?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};it(ne,!0);for(let H of[m.group,B.group])H.traverse(re=>{re.isMesh&&it(re)});let et=y_(m.group,B.group,it,i),We=!0,ht="open",W=Xp("open",s),Fe=null,Ae=null,ft=new Map,q=x_(m.group,B.group,()=>{ve?.finish(Ae.design.build.corner,q.file),pe.value=q.mask||null,Ce.value.w=q.mask?1:0,Fe&&$e.update(Fe),a.shadowMap.needsUpdate=!0,t()},r,o),Q=new Uu,ve=null,ct=ul[1],pt=0,wt=!1;n.appendChild(a.domElement);let St=new N,At=!1,Sn,xn=1,G=!1,ce=0,Se=!1,Ue=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4?.75:1,tt=0,He=0,Qe=0;function Oe(H=1){let re=Ae?.design,ie=ct,{x:ye,y:E,z:F}=re?.lamps?re.key:{x:ie.loc[0],y:ie.loc[1],z:ie.loc[2]};_.position.set(ye,E,F),re?.lamps?v.position.set(re.rim.x,re.rim.y,re.rim.z):v.position.set(1.3,3.9,1.58),_.intensity=ie.power*(re?.lamps?re.key.gain:1),v.intensity=ie.rim*(re?.lamps?re.rim.gain:1),Je.value.set(ye/F,E/F),L.value=xn*H}let $e={eye(){return Sn},lamps(H){Ae={...Ae,design:{...Ae.design,...H}},Oe(),a.shadowMap.needsUpdate=!0},anchors(){return ve?.group.visible?ve.anchors(u,ft):[]},lampPoint(H){let re=Ae.design[H],ie=new N(re.x*.24,re.y*.24,.16).project(u);return{x:(1+ie.x)*.5,y:(1-ie.y)*.5}},planePoint(H,re,ie,ye=!1){Q.setFromCamera(new Ye(H*2-1,1-re*2),u);let E=new ji(new N(0,0,1),-ie);ye&&ve&&E.applyMatrix4(ve.group.matrixWorld);let F=Q.ray.intersectPlane(E,new N);return F?(ye&&ve?(ve.group.worldToLocal(F),F.x/=Math.min(1,u.aspect)):(F.x/=.24,F.y/=.24),F):null},canvas:a.domElement,capture(H=297){let re=[x,g,ve?.group].filter(ie=>ie?.visible);for(let ie of re)ie.updateWorldMatrix(!0,!0);return u.updateMatrixWorld(!0),{roots:re,camera:u,focusPoint:St,cover:B.group.visible||pt>.5,settings:Ae,mmPerUnit:H/(2.8*i.y),prints:ve?.group.visible?ve.prints:null}},model(H=297){return By([x,g,ve?.group],Ae,H/(2.8*i.y))},adapt(H,re){if(G||H<=0||H>200||re-Qe<1200||(tt+=H,He++,He<36))return;let ie=tt/He,ye=ie>34?Math.max(.5,Ue-.125):ie<19?Math.min(1,Ue+.125):Ue;ye!==Ue&&(Ue=ye,Qe=re,$e.resize(),t()),He=tt=0},output(H,re,ie=!1){if(Se=!!H&&ie,G=!!H,!H){$e.resize();return}a.setPixelRatio(1),a.setSize(H,re,!1),h.resize(a),u.aspect=H/re,u.updateProjectionMatrix()},finish(H,re){let ie=re.binding;ht=re.bindingType,We=ht==="open"&&kr(re),T.value=+We,Ae=re;let ye=re.design;ft=new Map(ye.placed.map(F=>[F.page,F]));let E=["paper","cloth","vinyl","metal","plastic","board"].indexOf(ye.skin);Xe.value.set(ye.fiber/100,ye.diffusion/100,E);for(let F of ot)F.bumpMap=E===1?P:R,F.bumpScale=[.032,.04,.004,.006,.003,.075][E],F.metalness=E===3?.34:0;Oe(),W=Ax(Xp(ht,s),ye.weight,H),W.weight=ye.weight,W.corner=ye.build.corner,z(ye.build),Ce.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(ye.finish),ye.strength/100,ye.wear/100,0),g.scale.z=i.x*W.depth,g.position.z=ce=i.x*(ht==="wire"||ht==="coil"?.046:ht==="japanese"?.012:0),W.layFlat=ht==="open",C.value=W.layFlat?1:0,m.setProfile(W),et(re,W.depth),a.shadowMap.needsUpdate=!0,K.value.set(H.shimmer,H.roughness,H.tooth),le.value.setHex(H.color);for(let F of je)F.color.set(ie);for(let F of De)F.color.copy(le.value),F.bumpScale=16e-5*H.tooth;for(let F of Ge)F.color.copy(le.value).multiplyScalar(.978);q.finish(re),t()},extras:q,ready:H=>Promise.all([q.ready,...yt,...Ne[H]||Ne[1]]),mount(H,re,ie,ye){ve?.dispose(),ve=q_(H,re,{trim:i,reverse:ie,leafAt:ye,uniforms:{...h.uniforms,stock:K,paperTint:le},fibres:Te.pulp,transmission:I}),ve.finish(Ae.design.build.corner,q.file),ve.group.visible=!1,l.add(ve.group)},hands:h.hands,step:H=>{let re=q.step(H),ie=ee.step(H,Ae?.design.stage);return(re||ie&&Ae?.design.stage.float)&&(a.shadowMap.needsUpdate=!0),h.step(H)||re||ie},leafAt(H,re){Q.setFromCamera(new Ye(2*H/innerWidth-1,1-2*re/innerHeight),u);let ie=ve?.pick(Q);if(!ie)return null;let ye=ie.center.project(u);return{page:ie.page,facing:ie.facing,scale:ie.scale,x:(1+ye.x)*innerWidth/2,y:(1-ye.y)*innerHeight/2}},unmount(){ve?.dispose(),ve=null},maxAnisotropy:a.capabilities.getMaxAnisotropy(),resize(){G||(a.setPixelRatio(Ue*Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),a.setSize(innerWidth,innerHeight,!1),h.resize(a),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix())},update(H){Fe=H,q.front&&(H={...H,cover:q.front}),(q.art("frontEnd")||q.art("rearEnd"))&&(H={...H},H.firstSpread&&q.art("frontEnd")&&(H.left=q.art("frontEnd")),H.lastSpread&&q.art("rearEnd")&&(H.right=q.art("rearEnd"))),m.update(H),q.update(H),m.sampleBlock(w.value),B.cover(H.cover),_e.value=H.binding?0:H.open,a.shadowMap.needsUpdate=!0,I.value=H.translucency??Tr.translucency/100,D.value=H.turn==null?0:1,k.value=+(W.layFlat&&H.turn!=null&&!H.open&&!H.curve&&!H.foldL&&!H.foldR&&!H.turnFold&&!H.batch?.length&&!H.leftLeaf&&!H.rightLeaf&&!H.turnLeaf&&!Ae.design.ribbon&&!Ae.design.stage.float),D.value&&m.sampleLeaf(A.value),ae.value=H.turn==null?0:Math.sin(Math.PI*H.turn);for(let ie of m.group.children){let ye=ie.material?.userData;if(ye?.sheetStock){ye.turning&&(ie.receiveShadow=!k.value);let E=ie.material.map?.userData.leaf,F=vi[E?.paper]||vi[Ae.paper];ye.sheetStock.value.set(F.shimmer,F.roughness,F.tooth),ie.material.color.setHex(F.color),ie.material.bumpScale=16e-5*F.tooth}ye?.show&&(ye.show.value=ye.back.value&&!ye.vellum.value&&!ie.material.map?.userData.raw?I.value*(ye.turning?.062+.245*ae.value:.06):0)}},light(H,re){h.light(H),H>=4&&(H=1);let ie=ul[H];ct=ie,xn=re,L.value=re,ze.value=H===1?1:0;let ye=ne.material;ye.bumpMap=H===1?Te.linen:xe,H===1&&ye.bumpMap.repeat.set(124.3,124.3),ye.bumpScale=H===1?.09:.047,ye.needsUpdate=!0,Me.value=$[H].surface,be.value=$[H].flux,Je.value.set(ie.loc[0]/ie.loc[2],ie.loc[1]/ie.loc[2]),ge.value.set(ie.bg),_.shadow.radius=[1.42,3.55,2.65,2.94][H],a.shadowMap.needsUpdate=!0,p.color.set(ie.sky),p.groundColor.set(ie.base).lerp(new st(14931660),.45),p.intensity=ie.fill,_.color.set(ie.key),_.position.set(...ie.loc),_.intensity=ie.power,v.color.set(ie.edge),v.intensity=ie.rim;let E=new st(ie.key).multiplyScalar(ie.power*_.position.z/_.position.length());E.add(new st(ie.sky).multiplyScalar(ie.fill)),E.add(new st(ie.edge).multiplyScalar(ie.rim*v.position.z/v.position.length())),he.value.set(E.r/Math.PI,E.g/Math.PI,E.b/Math.PI),ne.material.color.set(16777215),l.background=new st(ie.bg),Oe()},hit(H,re,ie=!1,ye=0){let E=(Re,Pe)=>(Q.setFromCamera(new Ye(2*Re/innerWidth-1,1-2*Pe/innerHeight),u),ie?B.hit(Q):m.hit(Q)),F=E(H,re);if(!F&&ye&&(F=E(H+ye,re)||E(H-ye,re)||E(H,re+ye)||E(H,re-ye)),!F)return null;let j=new N(-1.97*i.x,F.point.y,F.point.z).project(u),Z=new N(1.97*i.x,F.point.y,F.point.z).project(u),X=(Z.x-j.x)*innerWidth*.5,ue=(j.y-Z.y)*innerHeight*.5,me=Math.hypot(X,ue);return{...F,axis:me>1?{x:X/me,y:ue/me,span:me}:{x:1,y:0,span:innerWidth}}},render(H){let{orbit:re,open:ie,view:ye}=H,E=o_(H.show,Ae?.design.forces),F=qy(Ae,H.grade,H.background);if(ht!==F.bindingType){let hn=Ae;$e.finish(vi[hn.paper],F),Ae=hn,Fe&&$e.update(Fe)}(H.grade||At)&&(Yy(F,H.grade,{foil:Ce,paperTint:le,stock:K,paperMaterials:De,trimMaterials:Ge,clothMaterials:je}),et(F,W.depth),At=!!H.grade),h.demo(E,H.sceneTime),Oe(H.lightGain??1),f.value.set(...H.wind||[0,0,0]);let j=E?.macro||0,{yaw:Z,tilt:X,zoom:ue,panX:me,panY:Re}=H,Pe=E?.expanded||0,Ke=Be(Pe),Le=H.bindingTravel,ke=Le?.shut??E?.shut??0;M.value=ke,ke>0&&f.value.multiplyScalar(1-Be(ke*3));let Mt=!Le&&H.spine||ke>=.999,Et=1-Be((Pe-.115)/.45),Bt=!Mt&&Et>.044;(m.group.visible!==Bt||pt!==ke||Et!==m.group.scale.x)&&(a.shadowMap.needsUpdate=!0),m.shut(ke),pt=ke,x.scale.z=i.x*(1+(W.depth-1)*Be((ke-.67)/.33)),m.group.scale.setScalar(Et),m.group.position.z=-5*(1-Et),U.intensity=re?2.38:0,l.background=Se?null:fe.set(H.background??(re?0:ge.value));let Ot=ee.prepare(F,q.art,q.front||Fe?.cover,i.x*W.depth*.184,Mt,Pe>.08,re,Se,H.sceneTime??H.time);x.position.z=Ot.lifted,g.position.z=ce+Ot.lifted,x.rotation.set(Ot.pitch,Ot.yaw,0),g.rotation.copy(x.rotation),Se&&a.setClearColor(0,0),m.group.visible=Bt,B.group.visible=!!Mt,Ie.value=Mt?1:0;let Ft=H.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||E?.t!=null||!!H.background,nt=Ft?.93:qh(innerWidth,innerHeight,re),zt=(E?.desk?.level||0)*Be(Pe)*E?.weights[0]*(1-Be((E?.desk?.fan||0)+(E?.desk?.ring||0)))||0;d.visible=!Se&&zt>.005,d.material.uniforms.lit.value=E?.desk?.glass||0,d.material.uniforms.visibleGlass.value=zt;let kt=null;if(ve&&(ve.group.visible=Pe>0,Pe&&(kt=ve.update({...E,options:F,placements:ft},u.aspect,Ft?.96:nt,Ae?.design.lamps?{...ct,loc:_.position.toArray()}:ct,L.value*(Ae?.design.lamps?.35+.5*Ae.design.key.gain+.15*Ae.design.rim.gain:1)))),m.land(Bt?kt:null),wt&&(a.shadowMap.needsUpdate=!0),wt=!!kt&&Bt,kt&&Bt)for(let hn of Array.isArray(kt)?kt:[kt]){let xt=hn.sheet,Ee=xt.material;Ee.uniforms.opacity.value=Be((Pe-.35)/.09),Pe<.44&&(xt.visible=Pe>.35,Ee.transparent=!0,Ee.depthWrite=!1,Ee.polygonOffset=!0,Ee.polygonOffsetFactor=-2,Ee.polygonOffsetUnits=-4),a.shadowMap.needsUpdate=!0}let an=Le?ke:+!!H.spine,ai=Le?.seam??(H.spine?ye.seam:0),On=Le?0:H.spine?ye.top:0,rs=Math.max((2.29+.76*On)/nt,(3.98-1.62*On)/u.aspect),Ut=Ba.lerp,ci=Ut(re?Math.max(3.52/nt,3.93/u.aspect):rs,Math.max(.76/nt,1.34/u.aspect),ai),li=re?Dx(u.aspect,nt):Math.max(3.71/nt,(u.aspect<1?5.22:4.69)/u.aspect),Kn=Ut(li,ci,an),Bn=Ut(Kn,Math.max(3.56/nt,3.93/u.aspect),Le?0:ke)/(2*Math.tan(u.fov*Math.PI/360));if(!Le&&(Ke||ke)){if(Pe>0){let xt=Ux(ue,Pe);ue=xt.zoom,me*=xt.pan,Re*=xt.pan}let hn=(xt,Ee)=>xt+wi(Ee-xt)*(Ke||ke);Z=hn(Z,ke?-.61:0),X=hn(X,ke?.67:0),ue=Ut(ue,ke?1.05:E.zoom,Ke||ke),me=Ut(me,ke?0:E.panX,Ke||ke),Re=Ut(Re,ke?0:E.panY,Ke||ke)}if(j>0){let hn=Be(E.t/7);Z=Ut(Z,-1.29+.29*hn,j),X=Ut(X,1.351-.125*hn,j)}if(ke>0){let hn=Math.sin(Math.PI*ke);ue*=1-.23*hn,Re+=innerHeight*.085*hn*Math.min(1,u.aspect)}E?.anchor&&(X=wi(X)*(1-Be((Pe-.065)/.31)),Z=wi(Z)*(1-Be((Pe-.08)/.41)));let gs=Math.sin(Z),Di=Math.cos(Z),Qs=Math.cos(X),To=Math.sin(X),$i=new N(0,-.061,.12+.47*ie),Ur=ye.head||0,Uh=ht==="knot"||ht==="screws"?0:ht==="staples"?-.68:ht==="japanese"?-.428:-.535;$i.lerp(new N(-.039-.923*ai+.158*Ur,-.048*(1-ai)+Uh*(ai-Ur)+1.342*Ur,.087),an),Le||$i.lerp(new N(-.061,-.048,.087),ke).multiplyScalar(1-Ke),j>0&&$i.lerp(new N(-.992,-.82+1.09*Be(E.t/7.9),.087),j);let Il=.81+.18*Be((E?.t||0)/7.9),Pl=Mt?g.scale:x.scale;at.value.copy(Pl),$i.multiply(Pl),Mt&&($i.z+=ce,$i.x-=q.caseExtension*1.15*i.x,ht==="knot"&&($i.z+=.041*i.x*(ai-Ur)));let oa=Bn;if(Math.min(i.x,i.y)<.99){let hn=Ut(2.12,1.08,an)*i.x,xt=1.46*i.y,Ee=0;for(let Pn of[-hn,hn])for(let Ct of[-xt,xt])for(let jn of[-.11*i.x,.12*i.x]){let _n=Math.abs(Pn*Di+Ct*gs),Lt=Math.abs((-Pn*gs+Ct*Di)*Qs+To*jn);Ee=Math.max(Ee,(gs*Pn-Di*Ct)*To+Qs*jn+Math.max(_n/(u.aspect*.89),Lt/Math.min(.86,nt))/Math.tan(u.fov*Math.PI/360))}let fn=Math.max(2.55,Ee),lt=Be((1-Math.min(i.x,i.y))/.38);oa=Ut(Bn,Ut(fn,Bn*Math.max(.47,i.x),ai),lt)}Mt||($i.x+=q.center*i.x*(1-Ke)),$i.z+=(Ot.lifted*.72-Ot.shift*.39)*(1-Ke)*(1-ai),oa*=Ut(Ot.scale*(Mt?1+.7*q.caseExtension:1),1,ai);let mc=Ut(Ut(oa,36,Ke),Math.max(Il,.49/u.aspect)*Math.max(.47,i.x),j);O&&(O.visible=We&&mc/ue<2.8),u.up.set(-gs*Qs,Di*Qs,To),u.position.set(gs*To*mc,-Di*To*mc,Qs*mc).add($i),u.lookAt($i),u.zoom=ue/(1+q.extension*.52*(1-an)*(1-Ke));let gc=G?a.domElement.width:innerWidth,aa=G?a.domElement.height:innerHeight;if(u.setViewOffset(gc,aa,-me*gc/innerWidth,-Re*aa/innerHeight-(re&&!Ft?18:0),gc,aa),H.rig){let hn=H.rig;u.clearViewOffset(),u.position.fromArray(hn.p),u.up.fromArray(Zp(hn).up),u.lookAt(...hn.t),u.near=.035,u.zoom=bx(hn,u.fov,u.aspect),Sn=hn}else if(u.near=.24,H.measure){let hn=u.position.toArray(),xt=$i.toArray(),Ee=new N(1,0,0).applyQuaternion(u.quaternion),fn=Zp({p:hn,t:xt,r:0}),lt=Math.atan2(Ee.dot(new N(...fn.up)),Ee.dot(new N(...fn.right)))*180/Math.PI;Sn=Wl({p:hn,t:xt,r:lt,aspect:u.aspect,f:12*u.zoom/Math.tan(u.fov*Math.PI/360)})}let vr=H.rig?new N(...H.rig.t):$i;if(H.optics?.lock){let{fx:hn,fy:xt}=H.optics;if(vr=new N((hn/100-.5)*(Mt?2:4)*i.x,(.5-xt/100)*2.8*i.y,(Mt?.18:.12)*i.x),!Mt&&!Pe){let Ee=m.group.getObjectByName(hn<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:fn,position:lt}=Ee.geometry.attributes,Pn=1/0,Ct=0,jn=hn<50?hn/50:hn/50-1,_n=1-xt/100;for(let Lt=0;Lt<fn.count;Lt++){let Ui=(fn.getX(Lt)-jn)**2+(fn.getY(Lt)-_n)**2;Ui<Pn&&(Pn=Ui,Ct=Lt)}vr.fromBufferAttribute(lt,Ct),Ee.localToWorld(vr)}u.clearViewOffset(),u.lookAt(vr)}vr=Zy(u,vr,ve,{...H,target:$i}),St.copy(vr),u.updateProjectionMatrix(),ne.visible=Ot.visible&&u.position.z>ne.position.z,ee.orient(ne.visible),H.sampleOnly||c(l,u,vr,H)}};return $e.resize(),$e}function $_(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,m=n.createGain(),x=n.createStereoPanner(),g=n.createBiquadFilter(),p=n.createBufferSource();g.type="bandpass",g.Q.value=o==="seam"?2.9:.82,g.frequency.setValueAtTime(u,d),g.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(f*c,d+_),m.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(g).connect(m).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function RC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,m=n[4*h+2]/255,x=n[4*h+3]/255,g=1-x+x*(.2126*f+.7152*d+.0722*m);t+=g,i+=g*g,s+=x*(Math.max(f,d,m)-Math.min(f,d,m));let p=h%e;p&&Math.abs(g-o[p-1])>.13&&r++,h>=e&&Math.abs(g-o[p])>.13&&r++,o[p]=g}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function J_(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(RC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function IC(n,e=zr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Vh(o,e);a*c>i?r=o-1:s=o}return s}function sp(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var PC=()=>new Promise(n=>setTimeout(n,0));async function K_({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=zr}){let c=ir(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=IC(n,a,u),f=0,d=0,m=performance.now(),x,g=()=>!x&&r();async function p(){performance.now()-m>20&&(m=performance.now(),await PC())}async function _(){for(;g()&&d<c.length;){let y=c[d++],b=new Map;for(let T of y){let S=pa(t,T);b.has(S.ix)||b.set(S.ix,[]),b.get(S.ix).push({...S,p:T})}await Promise.all([...b].map(async([T,S])=>{let A;try{if({canvas:A}=await e.render(T,S[0].pair?h*2:h),!g())return;for(let{p:w,pair:M,right:C}of S)l[w-1]=i(A,M,C,h)}catch(w){x=w}finally{sp(A)}})),g()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!g())return;if(s?.vellum?.length){let y=l.slice();try{for(let b of s.vellum){if(!g())return;let T=await Bl(b,h,{split:t,total:n},s,y);try{l[b-1]=yc(y[b-1],T,s)}finally{Object.values(T).forEach(sp)}await p()}}finally{for(let b of s.vellum)l[b-1]!==y[b-1]&&sp(y[b-1])}}return g()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(sp)}}function j_(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var rp=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var Q_=[12,24,25,30,60],l0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function eM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function op(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function tM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function u0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var ih=n=>["fan","ring","table","archive"].includes(n),fr=n=>!!n&&(ih(n.kind)||hi.includes(n.kind)),LC=n=>["cover","spine","end","back"].includes(n),DC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},Jo=(n,e,t)=>n+(e-n)*t;function nM(n,e){let[t,i,s]=DC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=Be(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function iM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=nr(n.reverse?1-o:o),c=_r(n.tracks?.book,a),l=_r(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,m=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:m,age:a*u}}function UC(n,e,t,i){let{index:s,scene:r,progress:o}=Wh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=iM(r,t[s],o),m=_r(r.tracks?.light,a,!1)*(1+f*.19),x=_r(r.tracks?.sound,o,!1),g=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:g,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),b=nM(r,u),T=r.join==="morph"&&fr(p)&&fr(r),S=T?Be(c/.67):Be(c*d/Math.min(d*.42,1.45)),A=r.still||(g&&(T||r.join==="glide")?iM(g,t[s-1],1):null),w=r.still?r.still.pose:A?nM(g,A.camera):null;if((r.join==="glide"||T)&&w){let ne=w;for(let we of Object.keys(b)){let ee=b[we]-ne[we];b[we]=ne[we]+(we==="yaw"||we==="tilt"?wi(ee):ee)*S}}b.zoom*=1+f*.036;let M=r.join==="fade"&&!r.loop&&!r.still?Be(o*r.seconds/y):1,C=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?Be((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},D=v==="open"?1-Be((l-.11)/.78):v==="close"?Be((l-.11)/.78):0,k=null,U=n.pages[r.page],V=U.first,se=V,Y=null;if(v==="turn"&&n.rows.length>1){let ne=p?n.pages[p.page].number>U.number:!1,we=U.number===1?-1:U.number===n.rows.length?1:ne?-1:1;se=n.rows[U.number-1-we][0];let ee=Math.min(.97,2.4/(r.speed/100)/d);Y=Be((l-.5)/ee+.5)}if(fr(r)){let ne=T?p.kind:v,we=O=>Jo(+(ne===O),+(v===O),S),ee=n.pages[T?p.page:r.page].number,fe={sequence:n,paired:!0,level:Jo(+ih(ne),+ih(v),S),glass:0,fan:we("fan"),ring:we("ring"),spread:.59,crease:.08,pitch:.23,fanAt:Jo(ee,U.number,S),ringAt:Jo(ee,U.number,S),marks:new Map,hover:0,selected:V},B=hi.map(O=>Jo(+(O===(ih(ne)?"archive":ne)),+(O===(ih(v)?"archive":v)),S)),z=T?Jo(A?.age??0,a*d,Be(c/.4)):a*d;k={t:h,age:z,branchTime:r.still?.start??t[s],clock:T?Jo(A?.clock??h,h,S):h,expanded:1,weights:B,travel:(T?Jo(A?.book??l,l,S):l)*7.8,zoom:b.zoom,panX:0,panY:0,rx:b.tilt,ry:b.yaw,desk:fe,pointed:0,page:V,anchor:0}}let de=Mx(r.keys,u),xe={...r.grade,material:_r(r.tracks?.stock,a),cover:_r(r.tracks?.binding,a),environment:_r(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:m,volume:x,rig:de,pose:b,view:I,phase:a,lensTime:u,clock:h,grade:xe,closed:LC(v),binding:v==="open"||v==="close"?{shut:D,seam:0}:null,frame:k,opacity:Math.min(M,C),target:V,source:se,turn:Y}}function sh(n,e){let t=Cx(n);return{times:t,duration:t.at(-1),evaluate:i=>UC(e,n,t,i)}}var rh=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function NC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=rh(t+f/48e3,n.duration,s),{scene:m,index:x,progress:g}=Wh(e.scenes,n.times,d),p=_r(m.tracks.sound,g,!1),_=m.kind==="turn",v=fr(m);for(let y=f;y<Math.min(o,f+240);y++){let b=rh(t+y/48e3,n.duration,s),T=b-n.times[x]-(_?.5*m.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let A=u/2147483648-1;h+=.44*(A-h);let w=S*((A-h)*(_?.16:.07)+(m.kind==="close"?.12*Math.sin(T*410):0)),M=c?Math.floor(b*i.sampleRate)%i.length:0;for(let C=0;C<2;C++)l[C][y]=Math.min(1,Math.max(-1,p*(w+(c?c[C][M]*e.volume/100:0))))}}return a}async function sM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:m,BufferTarget:x,CanvasSource:g,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!rp.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,b]=e.split("x").map(Number),T=24,S=y*b>3e6?3e7:85e5,A=i==="webm",w=o.duration*(s?2:1),M=A?"vp9":"avc",C=A?"opus":"aac";if(!window.VideoEncoder||!await _(M,{width:y,height:b,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(A?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*w*(A?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(C,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+C.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let D;if(I&&a.media.music){let de=await fetch(c(a.media.music));if(!de.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");D=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await de.arrayBuffer())}h();let k=document.createElement("canvas");k.width=y,k.height=b;let U=k.getContext("2d",{alpha:A}),V=new f({format:A?new m:new d,target:new x}),se=new g(k,{codec:M,bitrate:S,alpha:A?"keep":"discard",keyFrameInterval:2}),Y=I?new p({codec:C,bitrate:128e3}):null;V.addVideoTrack(se,{frameRate:T}),Y&&V.addAudioTrack(Y),await V.start();try{let de=op(w,T);for(let xe=0;xe<de;xe++)h(),Y&&xe%T===0&&await Y.add(NC(o,a,xe/T,D,s)),await l(rh(xe/T,o.duration,s),y,b,ne=>{U.globalAlpha=1,A?U.clearRect(0,0,y,b):(U.fillStyle="#000",U.fillRect(0,0,y,b)),U.globalAlpha=ne,U.drawImage(r,0,0,y,b)}),await se.add(xe/T,1/T),xe%4===0&&(u({progress:Math.floor(xe*100/de)}),await new Promise(ne=>setTimeout(ne,0)));return h(),await V.finalize(),new Blob([V.target.buffer],{type:A?"video/webm":"video/mp4"})}catch(de){try{await V.cancel()}catch{}throw de}finally{k.width=k.height=1}}var FC=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],rM=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],ap=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function oM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!FC.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),ap(i.canvas);let h={};for(let[f,[d,m,x,g,p,_=0,v=0,y=0]]of rM.entries()){a(),i.render({open:s,spine:m,yaw:x,tilt:g,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let b=await ap(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await b.arrayBuffer()),o({progress:Math.round((f+1)*99/rM.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function zC(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((m,x)=>{if(m){o=m;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(tM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function aM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!Q_.includes(a)||!rp.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),m=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-m,g=op(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=zC(o);try{for(let y=0;y<g;y++){r();let b=Math.min(x-1e-6,rh(y/a,x,l));await i(m+b,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await ap(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/g),step:"PNG \xB7 "+(y+1)+" / "+g})}return r(),v.finish()}finally{p.width=p.height=1}}var lp=5,m0=2,cp=lp+1,p0=new bn(2,pn,lp,m0),hM=p0.attributes.position,oh=new qt(new Float64Array(hM.array.length),3),fM=[],g0=[];for(let n=0;n<p0.index.count;n+=3)fM.push(Array.from(p0.index.array.subarray(n,n+3)));for(let n=0;n<lp;n++)for(let e of[0,m0*cp])g0.push([e+n,e+n+1]);for(let n=0;n<m0*cp;n+=cp)for(let e of[0,lp])g0.push([e+n,e+n+cp]);function kC(n,e){let t=n.material.uniforms;Za(hM,oh,null,t),oh.applyMatrix4(n.matrixWorld),$a(oh,t.cloth.value);let i=Array.from({length:oh.count},(u,h)=>new N().fromBufferAttribute(oh,h)),s=new ys().setFromPoints(i),r=new N(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var h0=new Vo,OC=new N,f0=new ji;function cM(n,e){for(let[t,i]of g0){let s=n.points[t],r=n.points[i];h0.origin.copy(s),h0.direction.subVectors(r,s).normalize();for(let[o,a,c]of fM){let l=e.points[o],u=e.points[a],h=e.points[c];f0.setFromCoplanarPoints(l,u,h);let f=f0.distanceToPoint(s),d=f0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&h0.intersectTriangle(l,u,h,!1,OC))return!0}}return!1}function BC(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>kC(i,t)))}function VC(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(cM(s,o)||cM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function lM(n,e){let t=63,i=0;for(let s of n){let r=HC.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var HC=new Yt,ah=new N,d0=new Rt,uM=new Rt;function*GC(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield ah.fromBufferAttribute(e,s),yield ah.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield ah.fromBufferAttribute(e,s*(t+1)),yield ah.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield ah.fromBufferAttribute(e,i)}}function dM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),d0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=BC(e);for(let l of c)o(lM(l.points,d0),l.page);a=VC(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===fi||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(uM.multiplyMatrices(d0,l.matrixWorld),o(lM(GC(l),uM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function WC(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function x0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,m=f?l0:l0.filter(T=>T.ratio===eM(l));if(!m.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,g=h<0?0:h,p=t?u0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=g;T<(h<0?d:h+1);T++)for(let S of u0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],b=0;for(let{index:T,t:S,preview:A}of _){r();for(let{ratio:w,width:M,height:C}of m){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:w};await i(S,M,C,D=>{A&&y.push({...I,url:WC(e.canvas,D)});let k=dM(e.capture());(k.crop.length||k.out.length||k.collisions.length)&&v.push({...I,...k})},!A)}b++,s({progress:Math.floor(b*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+b+" / "+_.length}),b%2===0&&await new Promise(w=>setTimeout(w,0))}return{frames:y,issues:v,samples:b*m.length}}var tc=new N,po=new Nn,v0=new N,XC=new Rt,pM=()=>new Promise(n=>setTimeout(n,0)),qC=new N(1,1,1);function mM(n){let e=[],t=[],i=[],s=[],r=new Nn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,g)=>Math.abs(x-h[g%f])>1e-6)&&!(l&&u==="position"))continue;let m=f===4?eo:no;c.push(new m(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function YC(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(m){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let g=s.clone();if(l){let v=e.material.uniforms;Za(t.attributes.position,g,null,v),v.cloth.value.x>.001&&(g.applyMatrix4(e.matrixWorld),$a(g,v.cloth.value),g.applyMatrix4(XC.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>g.copyAt(y,x,v));else if(x.count===g.count)g.copyArray(x.array);else return;let p=(v,y)=>v.array.some((b,T)=>Math.abs(b-y.array[T])>1e-5);if(r.push(m),!p(g,s)){o.push(-1);return}if(c.length&&!p(g,c.at(-1))){o.push(c.length-1);return}let _=new An;_.setIndex(i.index),_.setAttribute("position",g),_.computeVertexNormals(),o.push(c.length),c.push(g),a.push(_.attributes.normal),_.dispose()}function d(m){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(g=>c.map((p,_)=>+(_===g)));m.push(new Qr(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function ZC(n,e,t){let i=n.material.uniforms?.ink,s=new vn;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=mM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=qd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(YC(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function $C(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(tc,po,v0),po.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,tc,po,y0),o.sample(c,tc,po,y0)),o.sample(e,tc,po,v0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,tc,po,v0),o.sample(e,tc,po,y0));n.active=t}var y0=new N;function JC(n,e,t,i,s,r){let o=tc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new N(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),po.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,po,qC)}async function gM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new cs,m=new vn,x=new Qn(25,c/l,.001,100);m.name=f,m.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(m,x);let g=mM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ti(2,pn,qo,12,8,1),b=new Map,T=1536;try{for(let w=0;w<=v;w++){o();let M=h*w/v;await s(u+Math.min(M,h-1e-5),c,l,()=>{let{roots:C,mmPerUnit:I,camera:D,focusPoint:k,settings:U,prints:V}=t.capture(a);V&&(T=768);let se=I*.001;m.scale.setScalar(se),JC(g,D,k,se,m.quaternion,M);let Y=new Set,de=V?8:16,xe=w===0||Math.floor(w*de/v)!==Math.floor((w-1)*de/v);for(let ne of C)ne.traverseVisible(we=>{if(!we.isMesh||we.isInstancedMesh||!we.geometry||!we.material.visible||we.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let ee=we.material.uniforms?.ink;if(we.material.isShaderMaterial&&!ee&&we.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let fe=we.uuid+"-"+(we.material.map?.uuid||""),B=_.get(fe);if(!B){let z;if(ee){let O=we.material.uniforms.joinSide.value||1,$=U.design.build.corner*.0032;b.has(O)||b.set(O,$?Zd(y,O,$,pn):y),z=b.get(O)}if(B=ZC(we,U,z),!B)return;_.set(fe,B),m.add(B.node)}Y.add(B)});for(let ne of _.values())$C(ne,M,Y.has(ne),xe,h/v)},!0),w%3===0&&(r({progress:Math.floor(78*w/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(w+1)+" / "+(v+1)}),await pM())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");g.addTracks(p,!0);for(let{keys:w,bends:M}of _.values()){w.addTracks(p);for(let C of M)C.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await pM(),o();let S=new Lu(f,h,p),A=await new oo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!A.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([A],{type:"model/gltf-binary"})}finally{m.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...b.values()]))S.dispose();d.clear()}}var ch=(...n)=>Uint8Array.of(...n),_0=n=>[n&255,n>>>8&255],xM=n=>new TextEncoder().encode(n);function KC(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let m=0;m<3;m++)s[m][d]+=n[f+m];r[h]=d}let a=h=>{let f=0,d=[31,31,31],m=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>m[_]&&(m[_]=v)}}let x=m.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),g=Math.max(...x);return{values:h,count:f,shift:x.indexOf(g)*5,score:g*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:m,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>m&31)-(v>>m&31));let g=0,p=0;for(;p<f.length-1&&g<d*.5;)g+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let m of f)i[m]=h;for(let m=0;m<3;m++)l[h*3+m]=Math.round(f.reduce((x,g)=>x+s[m][g],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function jC(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,m=a.get(d);if(m!==void 0){c=m;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function QC(n,e){let t=[..._0(n),..._0(e)],i=[xM("GIF89a"),ch(...t,112,0,0,33,255,11),xM("NETSCAPE2.0"),ch(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=KC(r),l=jC(c);if(i.push(ch(33,249,4,4,..._0(o),0,0,44,0,0,0,0,...t,135),a,ch(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,ch(59)],{type:"image/gif"})}}}async function vM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let m=QC(a,c);try{for(let x=0;x<d;x++){o();let g=x/l;await s(g>i.duration?f-g:g,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),m.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),m.finish()}finally{u.width=u.height=1}}var yl=zr,Pi=new Map,Vs=0,te=n=>document.getElementById(n),bi=n=>Array.from(document.querySelectorAll(n)),Dt=(n,e)=>te(n).onclick=e,eR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Th(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+eR[n]+'"/></svg>'}bi("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Th(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var hp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function tR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await hp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var qe,Mp=()=>{},ii=(n,e,t)=>Math.min(t,Math.max(e,n)),mh=(n,e,t)=>n+(e-n)*t,nR=()=>innerWidth<680&&innerHeight>innerWidth,Ze=null,bt="studio",Wt=1,xh=null,En=!1,Xt=1,rt=1,_o=nR(),Ht=1,si=0,ri=0,ni=.31,oi=.54,Tt=!0,ps=!1,vh=!1,fp=0,Nt=null,ta="RB",go=!0,Hs=0,on=!1,yM,_M,yh=new Map,zn=new Map,ml=n=>yh.get(n)||{amount:0,upper:!1},yn=()=>bt==="studio"||bt==="orbit"||bt==="spine",dp=()=>bt==="read"&&_o,rn=n=>Io(En,n),mn=n=>Mr(En,n),Hn=n=>n>=1&&n<=Xt,Es=n=>Hn(n)?dp()?[n]:[mn(rn(n)),mn(rn(n)+1)]:[],T0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},js=!1,Gs=!1,na="spread",fh=null,qi=()=>bt==="orbit"&&(na==="case"||na==="seam");function lc(n){go=!!n,fh=n?{yaw:ni,tilt:oi,ms:0}:null,te("circle").classList.toggle("on",go),te("circle").setAttribute("aria-pressed",String(go)),te("circle").title=go?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function ra(n,e=!1){let t=qi(),i=Wn?.binding||{shut:+t,seam:t?pr.seam:0,panX:si,panY:ri,yaw:ni,tilt:oi,zoom:Ht};na=n,lc(!1),Wn=null,Gs=!1,Rl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...T0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(pc("[data-flight]","flight",n),e&&!mr&&i.shut!==+qi()){let o={...r,shut:+qi(),seam:s.seam||0};Wn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!mr?Wn={ms:0,duration:660,from:{...pr,panX:si,panY:ri,yaw:r.yaw-wi(r.yaw-ni),tilt:r.tilt-wi(r.tilt-oi),zoom:Ht},to:r}:(qi()&&(pr={...s}),{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Ht}=r,te("zoom").textContent=Math.round(100*Ht)+"%");Tt=!0}var mr=matchMedia("(prefers-reduced-motion: reduce)").matches,gt=Nx(mr),J=Vx(mr),Xn=$_(),oe=null,Os=null,Ko=null,fl=0,ia=null,As=[0,0,0],uc={rx:0,ry:0,panX:0,panY:0,zoom:1},gn={...uc},jo=null,Ws=null,nc=0;function Ah(n){Ws={from:{...gn},to:n,ms:0},EM(mr?380:0)}function EM(n){if(!Ws)return;let{from:e,to:t}=Ws,i=Be((Ws.ms+=n)/380);for(let s in gn)gn[s]=mh(e[s],t[s],i);i===1&&(Ws=null),te("zoom").textContent=Math.round(100*gn.zoom)+"%",Tt=!0}var Rn=gt.tick(0),ss=null,Yi=null,_l=null,_h=0,mo=null;function Sl(){_h&&(Tt=!0),mo=null,_h=0}var Cs=()=>!!Yi||gt.active,Lr=()=>Cs()||gt.finale;function bp(){Ws=null,Object.assign(gn,uc),te("zoom").textContent="100%",Tt=!0}function iR(){if(!J.active||!J.close||Ws)return;let n=J.sequence.pages[J.close].side;W_(gn,innerWidth,innerHeight,n,n?J.crease:0,J.browsing,document.body.classList.contains("clean"))}function CM(n,e=innerWidth/2,t=innerHeight/2){Ws=null;let i=ii(n,.42,7),s=i/gn.zoom;gn.panX=gn.panX*s+(e-innerWidth/2)*(1-s),gn.panY=gn.panY*s+(t-innerHeight/2)*(1-s),gn.zoom=i,te("zoom").textContent=Math.round(100*i)+"%",Tt=!0}function Rr(){let n=Cs(),e=gt.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),te("formations").hidden=!n,te("showplay").hidden=!n||J.active||!!ia,Tl(),te("motion").disabled=!!Yi||gt.goal!=="out",Yi?te("motion").textContent=(ss?.count||0)+" / "+(ss?.length||ir(Xt,!1,En).length):te("motion").innerHTML=Th(gt.moving?"pause":"play")+(gt.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Yi||(J.active?J.layout:gt.target),i=t==="glass"?"table":t;te("spatial").value=pp.matches||Object.hasOwn(er,i)?i:"",pc("[data-form]","form",i),n||(te("zoom").textContent=Math.round(100*Ht)+"%"),te("stage").style.opacity=Rn.dark?String(1-Rn.dark):"",Tt=!0}function A0(n=!1){_l=null,Sl(),oe&&fc(),jo=Ws=null,hc(),J.reset(),Os=null,fl=0,Ko=null,ia=null,El(!1),Yi=null,gt.reset(),Rn=gt.tick(0),n&&(ss=null,Ze?.unmount()),Rr()}function Eh(){if(ss)return ss.ready;let n=ss={count:0,length:ir(Xt,!1,En).length};return n.ready=K_({total:Xt,source:xh,split:En,fit:gp,ratio:yl,settings:qe.settings,current:()=>ss===n,progress:(e,t)=>{n.count=e,Yi&&(te("motion").textContent=e+" / "+t),oe?.loading&&(te("time40").textContent=e+" / "+t)}}).then(e=>!e||ss!==n?!1:(n.sequence=bc(e.rows),qe.preview&&(n.proofs=e.images),Ze.mount(e.rows,e.images,Array.from({length:Xt+1},(t,i)=>Bx(i,Xt,En)),t=>Pi.get(t)),!0)).catch(e=>(ss===n&&(ss=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function E0(n=!1){return!Ze||!yn()||on||Nt||Li.active()?!1:(ps&&yo.resume(),gr(!1),B0(),xr("tweak"),xr("help"),bt!=="orbit"&&Lh("orbit"),Ip(),lc(!1),qi()&&ra("spread",n),xo(""),Gs=!1,Rl(),!0)}async function Dr(n=gt.target,e=null){if(oe||J.active&&n===J.layout||!J.active&&!Yi&&gt.goal==="out"&&n===gt.target||(hc(),!E0(!0)))return;_l=null,Sl();let t=rc();J.leave(),Os=null,ia=jo=null,Yi=n,gt.active?Ah(e?.view||uc):bp(),Rr();let i=await Eh();Yi!==n||bt!=="orbit"||(Yi=null,i?(J.sequence=ss.sequence,ql(n)?(J.enter(n,t,Xt),Al(J.selected),xo(Yh(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),gt.show("archive")):(gt.show(n,e),xo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Wn?.binding?Wn.release=!0:Xn.play("sweep",-.18)):Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Rn=gt.tick(0),Rr(),kn(!0))}function Mo(n=!1){oe||!Lr()&&!n||(hc(),E0()&&(Sl(),_l=null,J.active&&(J.selected===So(rt)&&(ia={...J,marks:new Map([...J.marks].map(([e,t])=>[e,{...t}]))}),J.leave(),Os=null,jo=null),(gn.zoom!==1||gn.panX||gn.panY||Ws)&&Ah({...uc,rx:gn.rx,ry:gn.ry}),Yi=null,gt.gather(n),gt.active||(ia=null,J.reset()),Xn.play(gt.active?"sweep":"seam",.24),Rn=gt.tick(0),Rr(),kn(!0)))}function wp(n=!1){J.active||J.selected&&gt.goal==="out"&&!Yi?Tp(n):Mo(n)}function C0(){wp(gt.goal!=="closed")}function sR(){Yi||gt.goal==="out"?wp():Dr()}function R0(n){let e=hi.indexOf(Yi||gt.target);Dr(hi[(e+n+hi.length)%hi.length])}function rR(n){if(EM(n),iR(),Wn?.binding)return;if(mo&&gt.goal==="out"&&!J.active&&!Xi&&Rn.expanded===1&&(mo.ms+=n,mo.ms>=42)){mo.ms=0;let s=So(Ze.leafAt(mo.x,mo.y)?.page||0);_h!==s&&(_h=s,Tt=!0),Mi.style.cursor=s?"pointer":"grab"}if(J.step(n)&&(Tt=!0),Xi?.seeking||J.active&&Rn.expanded===1&&Rn.weights[0]===1||!gt.running)return;let e=gt.active,t=gt.finale,i=Rn.shut;Rn=gt.tick(n),!gt.active&&e&&(ia=null,J.reset()),i<.96&&Rn.shut>=.96&&Xn.play("shut"),te("stage").style.opacity=Rn.dark?String(1-Rn.dark):"",(e!==gt.active||t!==gt.finale)&&Rr(),Tt=!0}function MM(n){if(dh()){if(gt.goal==="closed"){Mo();return}dr(n)}}function dh(){return!oe&&!ki&&te("thumbs").hidden&&!te("linkSheet").open&&!document.hidden}Dt("scatter",()=>Dr());Dt("gather",()=>wp());Dt("backForm",()=>R0(-1));Dt("nextForm",()=>R0(1));Dt("curtain",C0);Dt("motion",()=>{ps&&yo.resume(),gt.pause(),Rr()});var I0;addEventListener("pointermove",n=>{I0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>I0=null);var pp=matchMedia("(max-width: 620px)");function RM(){let n=te("spatial");if(n.length=1,te("formations").classList.toggle("compact",pp.matches),pp.matches)for(let e of bi("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(er))n.add(new Option(t,e))}RM();pp.addEventListener("change",()=>{RM(),Rr()});te("spatial").onchange=n=>Dr(n.target.value);bi("[data-form]").forEach(n=>n.onclick=()=>Dr(n.dataset.form));var So=n=>J.sequence?.pages[n]?.first??n,rc=()=>J.selected&&(J.active||gt.goal==="out"&&!oe)?J.selected:rt,Sp=()=>J.active&&Rn.expanded===1&&Rn.weights[0]===1&&J.level>.96;function hc(){nc&&nc===Hs&&(Hs++,on=!1),nc=0}function Tl(){let n=J.active,e=J.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",J.browsing),document.body.classList.toggle("glassDesk",n&&J.lit),te("shapeTune").hidden=te("browseScrub").hidden=!J.browsing,te("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=J.sequence.pages[e];if(J.browsing){let a=J.layout==="ring";te("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",qs("shapeAmount",Math.round((a?J.incline:J.aperture)*100)),te("browseScrub").max=J.count,qs("browseScrub",t),te("browseScrub").disabled=J.count===1,te("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+J.count)}te("tidy").title=J.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",te("lightBox").classList.toggle("on",J.lit),te("lightBox").setAttribute("aria-pressed",String(J.lit)),te("examine").textContent=(J.close?"\u2212 ":"+ ")+i,te("examine").title=(J.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,te("leafPrev").disabled=J.count<2||t<=1&&J.layout!=="ring",te("leafNext").disabled=J.count<2||t>=J.count&&J.layout!=="ring";let r=te("turnLeaf"),o=!!s&&J.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),te("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])te(a).setAttribute("aria-label",te(a).title);Tt=!0}var bM;function Al(n){!Hn(n)||!J.active||(n=So(n),n!==J.selected&&hc(),J.select(n),Tl(),kn(!0),clearTimeout(bM),J.browsing?bM=setTimeout(()=>{J.active&&J.selected===n&&!on&&wM(n)},85):wM(n))}function wM(n){let e=i=>J.sequence.rows[J.sequence.pages[i].number-1],t=new Set([1,...e(n),...Es(rt),...Es(Pr(1)),...Es(Pr(-1))]);for(let[i,s]of J.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of zn.keys())t.has(i)||cc(i);Promise.all(e(n).map(i=>Rs(i))).then(()=>{Tt=!0}).catch(()=>{J.active&&J.selected===n&&Zi("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Cr(n=J.selected){if(!J.active)return;xo(""),n=So(n),hc();let e=J.close===n;if(e&&_l){let t=_l;Dr(t.key,t);return}!e&&n!==J.selected&&Al(n),J.close||(jo={...gn}),J.close=e?0:n,J.held=J.hover=0,Ah(e&&jo?jo:uc),e&&(jo=null),Tl(),Xn.play(e?"land":"lift")}function IM(){!J.active||!J.sequence.pages[J.selected].side||(hc(),J.flip(),Tl(),kn(!0),Xn.play("fold",.22))}async function Tp(n=!1){if(!J.selected||on||gt.goal!=="out")return;let e=rc(),t=nc=++Hs;on=!0,ea++;try{let i=new Set(Es(e).filter(Hn)),s=rn(e);for(let r of[s,s+1])if(ml(mn(r)).amount)for(let o of[1,2])i.add(mn(r+(r===s?-o:o)));if(await Promise.all([...i].map(Rs)),t!==Hs||rc()!==e||gt.goal!=="out")return;(e!==rt||Math.cos(oi)<0)&&ra("spread"),rt=e,nc=0,on=!1,Ih(),Mo(n)}catch{t===Hs&&Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{nc===t&&(nc=0),t===Hs&&(on=!1)}}function PM(n,e){if(!Sp()||J.close||on||Ws)return null;let t=Ze.leafAt(n,e);if(!t)return null;if(J.browsing)return DM(n,e,t.page);Al(t.page);let i=So(t.page),s=J.leaf(i);return J.held=i,Xn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*gn.zoom/15.96,cx:t.x,cy:t.y}}function LM(n,e,t){if(n.browse){oR(n,e,t);return}let i=J.leaf(n.p),s=ii(e-n.x,12-n.cx,innerWidth-12-n.cx),r=ii(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,Tt=!0}function Mh(){J.held&&Xn.play("land",0,.52),Os=null,J.preview=null,J.held=J.scrubbing=0,Tt=!0}function DM(n,e,t=0){return J.hover=0,t=So(t),{browse:!0,x:n,y:e,p:t||J.selected,hit:t,origin:J.index,pitch:ii(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function oR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=J.count;J.scrubbing=J.layout==="ring"?((r-1)%o+o)%o+1:ii(r,1,o),Ir(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,Mi.style.cursor="grabbing",Tt=!0}else if(n.axis==="y"){!J.close&&n.hit&&J.selected!==n.hit&&Al(n.hit);let r=ii(innerHeight*.155,72,148);J.preview=ii((J.close?1:0)-s/r,0,1),J.held=s<-8&&!J.close?J.selected:0,Tt=!0}}function aR(n,e,t){let i=n.leaf;if(J.preview=null,J.scrubbing=J.hover=J.held=0,t){Ir(i.origin);return}if(!n.moved)J.close||i.hit===J.selected?Cr():i.hit&&Al(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?ii(s*76/i.pitch,-3,3):0;Ir(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(J.close?s>32:s<-32)&&Cr()}Tt=!0}async function cR(n){if(!Hn(n)||J.active||gt.goal!=="out"||oe)return;let e={key:gt.target,clock:Rn.clock,age:Rn.age,travel:Rn.travel,moving:gt.moving,view:{...gn}};J.select(n),await Dr("fan"),J.active&&J.layout==="fan"&&J.selected===So(n)&&!J.close&&(_l=e,Cr(n))}function Ir(n){if(!J.active)return;let e=zx(n,J.count,J.layout==="ring");e!==J.index&&Al(J.sequence.rows[e-1][0])}Dt("leafNext",()=>Ir(J.index+1));Dt("leafPrev",()=>Ir(J.index-1));te("browseScrub").oninput=()=>Ir(dc("browseScrub"));te("shapeAmount").oninput=()=>{let n=di("shapeAmount");J.layout==="ring"?J.incline=n:J.aperture=n,qs("shapeAmount"),Tt=!0};Dt("lightBox",()=>{J.lit=!J.lit,Tl(),kn(!0)});Dt("examine",()=>Cr());Dt("turnLeaf",IM);Dt("toSpread",()=>Tp());Dt("tidy",()=>{hc(),jo=null,Ah(uc),J.browsing?(J.close=J.hover=J.held=0,J.folded=!1,J.layout==="ring"?J.incline=.6:J.aperture=.68):J.clear(),Tl(),kn(!0)});Dt("fpTable",()=>Jn({mode:"orbit",page:Li.page,angle:"table",look:Wt}));function El(n){te("lightMenu").hidden=!n,te("rigs").setAttribute("aria-expanded",String(n))}Dt("rigs",()=>El(te("lightMenu").hidden));bi("[data-set]").forEach(n=>n.onclick=()=>{sa(+n.dataset.set,!1),El(!1),kn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||El(!1)});function UM(){for(let n of bi(".sound"))n.innerHTML=Th(Xn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(Xn.active)),n.title=(Xn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await Xn.toggle(),UM(),oc(!0)}catch{Zi("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}UM();var ds;async function lR(n={}){if(!qe.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ds){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}Kg();let t=ds={cancel:!1},i=qe.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Vs,d=rt,m=new Set(zn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function g(){if(t.cancel||c&&oe!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!Ze)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;ki||on||c?.loading||Yi;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!yn()||!Ze||Li.active()||Nt)&&await Jn({mode:"studio",page:rt,look:Wt},!0),await Lp(),g(),c=oe,c&&(h=!c.paused,c.paused=!0,oc(!1)),await p(),g(),d=rt,f=Vs,!a){if(await Ze.ready(c?.shot?.s.light??Wt),g(),["glb","usdz","ar"].includes(s)){ic();let I=Ze.model(qe.trim?.h||297);if(s==="ar"){Gy(I,Zi),e({done:!0});return}let D=await Hy(I,s);g(),e({blob:D,format:s});return}if(r){let D=await x0(n,Ze,null,async(k,U,V,se)=>{g(),l=!0,Ze.output(U,V),ic(),se(c?.shot?.opacity??1)},e,g);g(),e({report:D,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await hp("viewer/zip.js");let I=rt===1&&Xt>1?2:rt;await Promise.all(Qo({source:I,target:I}).map(Rs)),g(),u=rt,rt=I,In(null)}l=!0;let C=await oM(n,Ze,di("open"),ic,e,g,window.fflate?.zipSync);g(),e({blob:C,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await hp("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await hp("viewer/zip.js"),i.scenes.some(fr)&&!await Eh())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");g(),++ea;let _=sh(i.scenes,bc(ir(Xt,!1,En))),v=-1,y=0,b=0,T=0,S=C=>e({...C,progress:T+Math.floor(C.progress*(100-T)/100)}),A=s==="webm"||s==="sequence"&&n.alpha;async function w(C,I,D,k,U=!1){g();let V=_.evaluate(C);if(v!==V.index){let se=Qo(V);for(let Y of zn.keys())!m.has(Y)&&!se.includes(Y)&&cc(Y);Ze.light(V.s.light,1.05),await Promise.all([Ze.ready(V.s.light),...se.map(Rs)]),g(),v=V.index}(y!==I||b!==D)&&(Ze.output(I,D,A),l=!0,y=I,b=D);try{U||Ze.step(1e3/(s==="gif"?12:n.fps||24)),bh(V),P0(V,C,null,U),k(V.opacity,V)}finally{rt=d,Vs=f}}if(r||o&&n.check){let C=await x0(n,Ze,_,w,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),g);if(g(),r){e({report:C,done:!0});return}T=10,e({report:C,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let C=await aM(n,Ze.canvas,_,w,S,g,window.fflate);g(),e({parts:C,format:s});return}let M=s==="animated"?await gM(n,Ze,_,w,S,g,qe.trim?.h||297):s==="gif"?await vM(n,Ze.canvas,_,w,S,g):await sM(window.SdvigCodec,n,Ze.canvas,_,i,qe.artwork,w,S,g);g(),e({blob:M,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&Ze?.output(),ds=null,Ze){if((u||a)&&(!t.cancel||t.userCancel)){rt=u||d,Vs=f,Ze.light(oe?.shot?.s.light??Wt,oe?.shot?1.05:di("exposure")),oe?.shot?bh(oe.shot):In();for(let _ of zn.keys())!m.has(_)&&!Es(rt).includes(_)&&_!==1&&cc(_)}h&&oe===c&&(c.paused=!1,oc(!0))}Tt=!0}}function NM(){if(ds||!qe?.preview)return;let n=oe?.shot?.index||0,e=oe?.shot&&oe.paused&&!oe.loading&&!oe.editing?ii((oe.t-oe.custom.times[n])/oe.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!oe,paused:!!oe?.paused,ended:!!oe&&oe.t>=oe.duration,index:n,at:e}},location.origin)}function oc(n=!1){let e=oe;if(!e?.custom)return;let t=qe.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!Xn.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{oe===e&&Xn.active&&!e.paused&&Zi("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>oc(!0));async function SM(n,e=0){if(n==="stop"){oe&&Ml();return}if(n==="pause"){oe&&te("pause40").click();return}oe&&fc(),(bt!=="orbit"||!Ze||Li.active())&&await Jn({mode:"orbit",page:rt,look:Wt,angle:"spread"},!0),Ze&&await Ap(e,n==="cue")}function Qo(n){let e=new Set([1,...Vr(n.source,Xt,En),...Vr(n.target,Xt,En)]);for(let t of[...e]){if(!Pi.get(t))continue;let s=rn(t),r=mn(s)===t,o=mn(s+(r?-2:3));Hn(o)&&e.add(o)}return[...e]}function bh({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(rn(n),rn(e)),s=Math.max(rn(n),rn(e)),r=e>n?1:-1;t<=0?(rt=n,In()):t>=1?(rt=e,In()):(rt=n,In({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else rt=e,In(null)}function wh(n,e=!1){let t=oe;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?Qo(i):[];if(s&&o.some(u=>!zn.get(u)?.map)){let u=++t.request;t.loading=!0,vo(),Promise.all(o.map(Rs)).then(()=>{oe!==t||u!==t.request||(t.loading=!1,wh(n,!1),vo())}).catch(()=>{oe===t&&(Ml(),Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*qe.settings.design.volume/100)),s){Ze.light(a.light,1.05),rt=c;let u=t.custom.times[i.index+1],h=new Set([...o,...Qo({source:t.before.page,target:t.before.page})]),f=u<t.duration?Qo(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of zn.keys())h.has(d)||cc(d);for(let d of f)Rs(d).catch(()=>{});e&&qe.settings.design.fx&&Xn.play(fr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),In(),Mp(c)}l!=null&&(bh(i),e&&qe.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&Xn.play("lift",Math.sign(c-i.source)*.48,i.volume)),te("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?vo():qs("clock40",n),(!e||s)&&oc(!0),t.music&&qe.preview&&!ds&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),Tt=!0}function P0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;Ze.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:di("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:xl,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:di("flexLeaf")}:null})}function FM(){let n=oe.editing,{index:e,s:t}=oe.shot;if(P0(oe.shot,oe.t,n),n&&(!n.reply||!oe.paused||n.report)){let i=(oe.t-oe.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:Ze.eye(),paused:oe.paused},location.origin),n.reply=!0,n.report=!1}}async function zM(n){if(!qe.preview||!Number.isInteger(n?.index)||!qe.settings.design.scenes[n.index])return;if(n.action==="start"){oe&&fc(),(bt!=="orbit"||!Ze||Li.active())&&await Jn({mode:"orbit",page:rt,look:Wt,angle:"spread"},!0),Ze&&await Ap(n.index,!0,{index:n.index,at:n.at||0});return}let e=oe?.editing;if(!e||e.index!==n.index||oe.loading)return;if(n.action==="hand"){oe.paused||(oe.paused=!0,vo()),e.manual=Wl(n.pose),Tt=!0;return}e.manual=null,e.report=!0;let{times:t}=oe.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(oe.t>=s-1e-4&&wh(i),oe.paused=!oe.paused,vo(),Tt=!0):(oe.paused=!0,wh(i+ii(n.at,0,1)*(s-i)))}function vo(){te("clock40").max=oe.duration,oe.editing&&(oe.editing.report=!0,te("direct").hidden=!0),NM(),oc(),te("pause40").innerHTML=Th(oe.paused?"play":"pause"),te("pause40").title=oe.t===oe.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":oe.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",te("pause40").setAttribute("aria-label",te("pause40").title),te("direct").classList.toggle("retain",oe.paused||oe.loading);let n=e=>oe.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");te("time40").textContent=(oe.loading?"\u2026":n(oe.t))+" / "+n(oe.duration),qs("clock40",oe.t)}var w0;function kM(){oe&&(te("direct").classList.add("awake"),clearTimeout(w0),w0=setTimeout(()=>te("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",kM);window.addEventListener("pointerdown",kM);function fc(){clearTimeout(w0),te("direct").classList.remove("awake");let n=oe.before;oe.music&&(oe.music.pause(),oe.music.removeAttribute("src"),oe.music.load()),oe.custom&&(rt=n.page,In(),Ep()),oe=null,Cp(),NM(),te("direct").hidden=!0,document.body.classList.remove("screening"),n&&bt==="orbit"&&(ra(n.angleKey),{yaw:ni,tilt:oi,zoom:Ht,panX:si,panY:ri,view:pr,rotateMode:Gs}=n,lc(n.flight),Rl(),te("zoom").textContent=Math.round(100*Ht)+"%"),te("stage").style.opacity="",Ze?.light(Wt,di("exposure")),Tt=!0}async function Ap(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:rt,angleKey:na,yaw:ni,tilt:oi,zoom:Ht,panX:si,panY:ri,view:{...pr},flight:go,rotateMode:Gs};if(oe||!E0())return;document.body.classList.contains("clean")&&wo(),A0(),ra("spread"),bp();let s=qe.settings.design,r=s.scenes.length?sh(s.scenes,bc(ir(Xt,!1,En))):null;++ea;let o=oe={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(qe.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{oe===o&&oc(!0)}}document.body.classList.add("screening"),te("direct").hidden=!1,vo(),te("stage").style.opacity="0",kn(!0);let a=r&&!(t?fr(s.scenes[n]):s.scenes.some(fr))||await Eh();if(oe===o){if(!a){fc(),kn(!0),Zi("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;ac(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}Ze.light(5,1.08),ac(0),Xn.play("seam",-.5)}}function ac(n,e=!1){if(!oe)return;if(oe.custom)return wh(ii(n,0,oe.duration),e);let t=oe.t,i=oe.t=ii(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&Xn.play(r,o);oe.frame=Gx(i,rt,ss.sequence),te("stage").style.opacity=String(1-oe.frame.dark),i===40&&(oe.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?vo():qs("clock40",i),Tt=!0}function mp(n){if(!oe||oe.loading)return;let e=oe.custom?.times||Hx;ac(n<0?e.filter(t=>t<oe.t-.2).at(-1)||0:e.find(t=>t>oe.t+.01)??oe.duration)}function Ml(){oe&&(fc(),Rr(),kn(!0),te("play40").focus())}Dt("play40",Ap);Dt("exit40",Ml);Dt("pause40",()=>{!oe||oe.loading||(oe.t>=oe.duration&&ac(0),oe.paused=!oe.paused,vo())});Dt("prevCue",()=>mp(-1));Dt("nextCue",()=>mp(1));te("clock40").oninput=()=>{oe&&!oe.loading&&ac(dc("clock40"))};var pr={...T0.case},ms="case",Wn=null;function L0(n,e=!0){ms=n,Rh();let t={head:0,...T0[n]};if(n==="seam"&&["knot","singer","staples"].includes(qe.settings.bindingType)&&(t.zoom=qe.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),pc("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-ni),Math.cos(t.yaw-ni));Wn={ms:0,from:{head:0,...pr,yaw:t.yaw-i,tilt:oi,panX:si,panY:ri,zoom:Ht},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Wn=null,pr={...t},ni=t.yaw,oi=t.tilt,Ht=t.zoom||1,si=ri=0,te("zoom").textContent=Math.round(Ht*100)+"%";Tt=!0}var Pr=n=>dp()?rt+n:Op(En,rt,n),dc=n=>Number(te(n).value),di=n=>dc(n)/100;function Zi(n,e=3100){clearTimeout(yM),te("notice").textContent=n,te("notice").hidden=!1,yM=setTimeout(()=>te("notice").hidden=!0,e)}function xo(n){clearTimeout(_M),te("caption").textContent=n,_M=setTimeout(()=>te("caption").textContent="",6200)}function qs(n,e){let t=te(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function pc(n,e,t){bi(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function OM(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function gp(n,e,t,i=1400){let{w:s,h:r}=Vh(i,yl),o=OM(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function xp(n,e){let t=Pi.get(e),i=rn(e),s=mn(i)===e,r=t?.shape==="svg"&&t.stencil?Ze?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>Ze?.extras.ready).then(()=>{zn.get(e)===n&&Pi.get(e)?.stencil===t.stencil&&Ze?.extras.file(t.stencil)&&(xp(n,e),yn()&&In(),Tt=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=Jd(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function BM(n,e){let t=s=>{let r=new Fn(s);return r.userData.page=e,r.colorSpace=Ln,r.anisotropy=Math.min(8,Ze.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=qe.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),xp(n,e)}function Rs(n){if(!Hn(n))return Promise.resolve();if(zn.has(n))return zn.get(n).load;let e={};return zn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=pa(En,n),r=navigator.deviceMemory<=4||innerWidth<=760&&Xt>50,{canvas:o}=await xh.render(t,r?i?2048:1440:i?3024:2048);try{if(zn.get(n)!==e)return;e.image=gp(o,i,s,r?960:1400)}finally{o.width=o.height=1}let a=qe.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await Bl(n,e.print.width,{source:xh,fit:gp,total:Xt,split:En},a),zn.get(n)!==e)return;e.film=OM(e.print.width,e.print.height),e.image=yc(e.print,e.proofs,qe.settings,void 0,e.film)}return Ze&&!e.map&&BM(e,n),e})().catch(t=>{throw zn.get(n)===e&&zn.delete(n),t}),e.load}function cc(n){let e=zn.get(n);zn.delete(n),e&&D0(e)}function D0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function uR(){U0();let n=En?.rows?rt:rn(rt);for(let e of zn.keys())e!==1&&(e<n-3||e>n+4)&&cc(e)}var ea=0;async function Ep(){let n=rn(rt),e=++ea;for(let t of[n+2,n+3,n-1,n-2].map(mn)){if(e!==ea||on||Nt)return;try{await Rs(t),e===ea&&!Nt&&yn()&&In()}catch{}}}var gl=new Map;function hR(n){let e=zn.get(n);zn.delete(n),e?.map&&(gl.has(n)&&D0(gl.get(n)),gl.set(n,e))}function U0(){for(let n of gl.values())D0(n);gl.clear()}function xl(n){return zn.get(n)?.map||gl.get(n)?.map||null}function In(n=Nt){if(!Ze)return;n?.held&&n.progress===0&&(n=null),(n||oe||Vs&&rn(rt)!==rn(Vs))&&(Vs=0);let e=rn(rt),t=n?n.left:e,i=n?n.right:e+1,s=y=>xl(mn(y)),r=ml(mn(t)),o=ml(mn(i)),a=ml(mn(n&&(n.pos<.5?n.front:n.back))),c=n?Be((1-n.pos)/.28):1,l=n?Be(n.pos/.28):1,u=y=>ii((rn(y)-(En===!0?1:0))/(En?.slots?.length||2*Math.ceil(Xt/2)),0,1),h=qe.settings.design,f=Pi.get(mn(t)),d=Pi.get(mn(i)),m=n&&(Pi.get(mn(n.front))||Pi.get(mn(n.back))),x=h.ribbon?rn(h.ribbon):-10,g=x===e,p=n&&x===rn(n.target),_=n?g?1-Be(n.progress/.5):p?Be((n.progress-.5)/.5):0:+g,v=[];if(n&&n.back-n.front>1)for(let y=n.front+2;y<n.back&&v.length<3;y+=2)v.push({front:s(y),back:s(y+1),spec:Pi.get(mn(y))||Pi.get(mn(y+1))});Ze.update({batch:v,leftLeaf:f,rightLeaf:d,turnLeaf:m,turning:!!n,page:rt,firstSpread:!n&&rn(rt)===rn(1)&&(!mn(t)||Vs===1),lastSpread:!n&&rn(rt)===rn(Xt)&&(!mn(i)||Vs===Xt),ribbonHere:g,ribbonExposure:_,ribbonSide:g||p?mn(x)===h.ribbon?-1:1:x<e?-1:1,cover:xl(1)?.userData.cover||xl(1),binding:bt==="spine"||qi(),left:s(t),right:s(i),front:s(n?.front),back:s(v.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*c,foldR:o.amount*l,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:di("translucency"),open:di("open"),curve:di("curve"),flexLeaf:di("flexLeaf"),fraction:n?mh(u(rt),u(n.target),n.progress):u(rt)}),Tt=!0}function VM(){let n=te("flat").firstElementChild;n.replaceChildren();let e=Es(rt).filter(Hn),t=e.length===1;te("flat").classList.toggle("one",t);for(let i of e){let s=zn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}qe.contents?.(n,e,_o),Tt=!0}function ic(){if(yn()&&oe?.shot)return FM();if(yn()){let n=bt==="orbit"&&(oe||Lr())?{...Rn,...gn,cursor:I0,desk:ia||J,anchor:ia?.selected,hd:xl,...oe?.frame,pointed:oe?0:_h,page:mn(rn(rt))||rt-1,flex:di("flexLeaf"),hinge:.47*di("open")}:null;Ze.render({yaw:ni,tilt:oi,zoom:Ht,panX:si,panY:ri,wind:As,open:di("open"),orbit:bt==="orbit",spine:bt==="spine"||qi(),bindingTravel:bt==="orbit"&&!oe?Wn?.binding:null,view:pr,show:n}),wl?.update();return}if(bt==="read"){let n=te("flat").firstElementChild,e=yl*(Es(rt).filter(Hn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+si+"px,"+ri+"px) scale("+Ht+")"}}function Ch(){return mn(rn(rt)+(ta[0]==="R"?1:0))}function Cl(){let n=Ch(),e=ml(n);qs("fold",e.upper===(ta[1]==="T")?Math.round(e.amount*100):0),te("fold").disabled=!Hn(n),pc("[data-corner]","corner",ta)}function Rh(){if(!qe)return;let n=qe.settings.design,e=bt==="spine"||qi();te("rear").hidden=bt!=="spine"||!n.media.back,te("rear").textContent=ms==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",te("inside").hidden=e||!yn()||!(n.media.frontEnd&&rn(rt)===rn(1)||n.media.rearEnd&&rn(rt)===rn(Xt)),te("inside").textContent=Vs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",te("sleeve").hidden=!e||!n.build.box,te("sleeve").textContent=Ze?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",te("unwrap").hidden=!e||!n.media.jacket,te("unwrap").textContent=Ze?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",te("bookmark").hidden=!n.ribbon||!yn();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=mn(rn(rt)+t),r=Pi.get(s),o=te(i);o.hidden=e||!yn()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}te("bookDetails").hidden=Lr()||oe||![...te("bookDetails").children].some(t=>!t.hidden)}Dt("rear",()=>{L0(ms==="back"?"case":"back"),kn()});Dt("inside",()=>{Vs=Vs?0:rn(rt)===rn(1)&&qe.settings.design.media.frontEnd?1:Xt,In(),Rh()});Dt("sleeve",()=>{te("sleeve").textContent=Ze.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Dt("unwrap",()=>{te("unwrap").textContent=Ze.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Dt("bookmark",()=>Jn({mode:"studio",page:qe.settings.design.ribbon,one:!1,look:Wt},!0));for(let n of["panelLeft","panelRight"])Dt(n,()=>Ze.extras.wing(Pi.get(+te(n).dataset.page)?.page));function Cp(){Rh();let n=Es(rt).filter(Hn);te("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Xt+"</small>",te("prev").disabled=!Hn(Pr(-1)),te("next").disabled=!Hn(Pr(1)),te("play").disabled=te("prev").disabled&&te("next").disabled,te("scrub").max=Xt,te("goto").max=Xt,qs("scrub",rt),te("layout").hidden=bt!=="read",te("physical").hidden=!yn(),te("zoom").textContent=Math.round(100*Ht)+"%",pc("[data-view]","view",_o?"one":"pair"),Hn(Ch())||(ta=Hn(mn(rn(rt)))?"LB":"RB"),Cl()}function Ih(){Nt=null,fp=0,uR(),Cp(),bt==="read"?VM():yn()&&(In(),xl(1)||Rs(1).then(()=>In()).catch(()=>Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),Tt=!0,Ep(),kn(vh)}function gr(n){vh=n,fp=0,te("play").innerHTML=Th(n?"pause":"play"),te("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",te("play").setAttribute("aria-label",te("play").title)}function Rl(){for(let[n,e]of[["topView",js],["rotateView",Gs]])te(n).classList.toggle("on",e),te(n).setAttribute("aria-pressed",e)}function Ph(){if(Cs()){bp();return}if(Wn=null,Gs=!1,Rl(),bt==="spine"){L0(ms,!1);return}if(bt==="orbit"){ra(na);return}si=ri=0,Ht=1;let n=ul[Wt]||ul[1];oi=js?0:n.tilt,ni=js?0:n.yaw,te("zoom").textContent="100%",go=!0,Tt=!0}function HM(){if(bt!=="studio"||on||Nt)return;let n={yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Ht};if(js=!js,Ph(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=ni-n.yaw;n.yaw=ni-Math.atan2(Math.sin(e),Math.cos(e)),Wn={ms:0,duration:460,from:n,to:{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Ht}}}kn()}function Rp(){Lh("studio",!1,ms==="top")}function Ip(){Wn&&((bt==="studio"||bt==="orbit"||bt==="spine"&&ms==="top")&&((bt==="spine"||qi())&&(pr={...Wn.to}),{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Ht}=Wn.to,te("zoom").textContent=Math.round(Ht*100)+"%",Wn=null,ic()),Wn=null)}function bo(n,e=innerWidth/2,t=innerHeight/2){if(Cs()){CM(gn.zoom*n/Ht,e,t);return}if(Wn){let r=n/Ht;Ip(),n=Ht*r}bt==="orbit"&&lc(!1);let i=ii(n,.55,bt==="orbit"||bt==="spine"?12:6),s=i/Ht;si=si*s+(e-innerWidth/2)*(1-s),ri=ri*s+(t-innerHeight/2)*(1-s),i<=1&&(si=0,ri=0),Ht=i,te("zoom").textContent=Math.round(100*Ht)+"%",Tt=!0}function sa(n,e=!0){Wt=(n+8)%8;let i=ul[Wt]||{name:Y_[Wt-4]};te("lit").textContent=i.name,pc("[data-set]","set",Wt),te("rigs").classList.toggle("on",Wt>=4),document.body.classList.toggle("galleryLight",Wt===4),bi("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Wt),s.setAttribute("aria-pressed",+s.dataset.light===Wt),s.setAttribute("aria-label",s.title)}),Ze?.light(Wt,di("exposure")),e&&Ph(),Tt=!0}function GM(n,e=!1){let t=rn(rt),i=rn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return Xn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+qe.settings.design.inertia*6,grip:.18,held:e}}function WM(n,e){n.progress<.43&&e>=.43&&Xn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,In()}var XM=n=>Es(n).every(e=>!Hn(e)||!!zn.get(e)?.map);function N0(n){n.pending=!1,!(on||!Hn(n.target)||!XM(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Nt||(Nt=GM(n.target,!0),Nt.grip=n.hit.v),Nt.held&&WM(Nt,Jx(n.distance,n.span)))}async function bl(n,e=!0,t=!1){if(!Hn(n)||Nt||on||Lr())return;qi()&&ra("spread");let i=rn(rt),s=rn(n),r=++Hs;on=!0,ea++;try{let o=new Set([mn(s),mn(s+1),...Es(rt)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add(mn(a));for(let a of[s,s+1])if(ml(mn(a)).amount||Pi.has(mn(a)))for(let c of[1,2])o.add(mn(a+(a===s?-c:c)));for(let a of o)if(await Rs(a),r!==Hs)return;e&&yn()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Nt=GM(n),t&&(Nt.duration=168),In()):(rt=n,Ih())}catch(o){r===Hs&&(console.error(o),Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),gr(!1),Cp())}finally{r===Hs&&(on=!1,Nt||Ep())}}function dr(n,e=!0){if(!ps){if(J.active){Ir(J.index+n);return}if(gt.goal==="closed"){Mo();return}if(Cs()){R0(n);return}if(!gt.finale){if(bt==="spine"){Rp();return}if(qi()){ra("spread",!0),kn();return}if(e&&gr(!1),Hn(Pr(n))){let t=Pr(n);if(yn())for(let i=1;i<qe.settings.design.fanCount;i++){let s=Op(En,t,n);if(!Hn(s)||s===t)break;t=s}bl(t)}else e||gr(!1)}}}function Lh(n,e=!1,t=!1){A0(),n==="orbit"&&!e&&(na="spread"),Xi=null,Xs.clear(),Bs=null,Wn=null,!Ze&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Nt&&(!Nt.held&&Nt.finish!==0&&(rt=Nt.target),Nt=null),on&&(Hs++,on=!1),bt=n,js=n==="studio"&&t,Gs=!1,Mi.style.cursor="",document.body.dataset.mode=n,bi("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),te("stage").hidden=!yn(),te("flat").hidden=n!=="read",n==="spine"?(gr(!1),xr("tweak"),xo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):xo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),sa(Wt),Ih()}function Sh(n){Ko=null;let e=Ch();Hn(e)&&(n>0?yh.set(e,{amount:ii(n,0,1),upper:ta[1]==="T"}):yh.delete(e),Cl(),In())}function vp(n){ps=n,te("freeze").hidden=!n}var M0=0;function S0(n){if(ds){M0=n,requestAnimationFrame(S0);return}let e=n-M0,t=Math.min(66,e);if(M0=n,!ki&&!ps&&te("thumbs").hidden&&!document.hidden){if(yn()&&!oe?.paused&&Ze?.step(t)&&(Tt=!0),oe){if(!oe.loading&&!oe.paused){let i=oe.t+Math.min(500,e)/1e3;i>=oe.duration&&!oe.editing&&oe.custom&&qe.settings.design.repeat?ac(i%oe.duration,!1):ac(i,!0)}}else bt==="orbit"&&rR(t);if(yn()&&!oe){if(fl&&!Nt&&!on&&!Lr()){let i=Math.sign(fl);Hn(Pr(i))?(fl-=i,bl(Pr(i),!0,!0)):fl=0}if(Ko){let i=Ko;if(i.p!==Ch()||Nt)Ko=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Sh(mh(i.from,i.to,1-(1-s)**3)),s<1&&(Ko=i)}}if(As[0]+As[1]>1e-4){As[2]+=t*.011;for(let i=0;i<2;i++)As[i]*=Math.exp(-t/141);As[0]+As[1]<=1e-4&&As.fill(0),Tt=!0}if(Nt&&!mr){let i=Nt.dir>0?1:0;As[i]=Math.max(As[i],(.018+.042*di("flexLeaf"))*Math.sin(Math.PI*Nt.progress)**2)}}if(Xi?.pending&&N0(Xi),Wn){let i=Wn;i.ms+=t;let s=ii(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?Ox(i.from,i.to,s):bt==="spine"||qi()?pr:{};if(i.binding)i.binding=o,pr={...o,top:0};else for(let a of Object.keys(i.to))o[a]=mh(i.from[a],i.to[a],r);({yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Ht}=o),te("zoom").textContent=Math.round(100*Ht)+"%",Tt=!0,s===1&&(i.release&&Xn.play("sweep",-.18),Wn=null)}if(Nt){let i=Nt;if(!i.held){i.ms+=t;let s=ii(i.ms/i.duration,0,1);if(s>=1){i.finish&&(rt=i.target);let r=i.dir*(i.finish?-1:1);mr||(As[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*di("flexLeaf"))),Xn.play("land",r*.51,i.duration<200?.7:1),Ih()}else WM(i,mh(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else vh&&!on&&(fp+=t)>=dc("interval")*1e3&&(fp=0,dr(1,!1));if(bt==="orbit"&&go&&fh&&!Nt?.held){let i=(fh.ms+=t)*22e-5;ni=fh.yaw+.37*Math.sin(i)+.5*i,oi=fh.tilt+i,Tt=!0}}if(Tt&&!ki&&te("thumbs").hidden){Tt=!1;try{Ze?.adapt(e,n),ic()}catch(i){console.error(i),yn()&&F0()}}requestAnimationFrame(S0)}function F0(){Ze=null,gh=!0,bi("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Lh("read"),Zi("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var sc={tweak:"gear",handpanel:"gesture",help:"info"};function xr(n){let e=te(n);e.hidden||(e.hidden=!0,sc[n]&&te(sc[n]).classList.remove("on"),n==="handpanel"&&(ph=!1,yo.stop(),vp(!1),vl(!1)))}function z0(n,e=te(n).hidden){if(Object.keys(sc).forEach(t=>{t!==n&&t!=="handpanel"&&xr(t)}),!e){xr(n);return}te(n).hidden=!1,sc[n]&&te(sc[n]).classList.add("on"),te("panels").scrollTop=n==="handpanel"?te("panels").scrollHeight:0}bi(".close").forEach(n=>n.onclick=()=>xr(n.closest("section").id));Dt("gesture",()=>z0("handpanel"));Dt("gear",()=>z0("tweak"));Dt("info",()=>z0("help"));bi("[data-closeup]").forEach(n=>n.onclick=()=>{L0(n.dataset.closeup),kn()});Dt("openbook",Rp);bi("[data-flight]").forEach(n=>n.onclick=()=>{on||Nt||(gr(!1),ra(n.dataset.flight,!0),kn())});Dt("circle",()=>{Ip(),lc(!go)});Dt("topView",HM);Dt("rotateView",()=>{bt==="orbit"&&lc(!1),Gs=!Gs,Rl(),Mi.style.cursor=Gs?"grab":"",xo(Gs?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});bi("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Dh();return}if(t===bt&&!ki){J.active?Tp():Lr()&&Mo();return}if(J.active){Jn({mode:t,page:rc(),one:_o,look:Wt,focus:ms});return}!Ze&&["studio","orbit","spine"].includes(t)||on||ki?Jn({mode:t,page:rt,one:_o,look:Wt,focus:ms}):Lh(t,!1,bt==="spine"&&ms==="top")});bi("[data-light]").forEach(n=>n.onclick=()=>{El(!1),sa(+n.dataset.light,bt!=="spine"&&bt!=="orbit"),kn()});bi("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{ta=n.dataset.corner,Cl()}});bi("[data-view]").forEach(n=>n.onclick=()=>{_o=n.dataset.view==="one",Ph(),Ih()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])qs(n),te(n).oninput=()=>{qs(n),n==="fold"?Sh(di(n)):n==="exposure"?sa(Wt,!1):n==="interval"?te("seconds").textContent=dc(n)+" \u0441":In()};Dt("unfold",()=>{Ko=null,yh.delete(mn(rn(rt))),yh.delete(mn(rn(rt)+1)),Cl(),In()});Dt("reset",()=>{for(let[n,e]of Object.entries(Tr))qs(n,n==="curve"&&qe.settings.bindingType==="open"?0:e);sa(Br(qe.settings).look),In()});Dt("zoom",()=>{Ph()});Dt("plus",()=>bo(Ht*1.24));Dt("minus",()=>bo(Ht/1.24));Dt("prev",()=>dr(-1));Dt("next",()=>dr(1));Dt("play",()=>{ps&&yo.resume(),gr(!vh),vh&&!Hn(Pr(1))&&bl(1,!1)});function wo(){document.body.classList.toggle("clean"),Tt=!0}Dt("hide",wo);Dt("restore",wo);Dt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():wo()}catch{wo()}});te("scrub").oninput=()=>{qs("scrub"),te("number").textContent=dc("scrub")+" / "+Xt};te("scrub").onchange=()=>{if(gr(!1),Nt||on){Cp();return}bl(dc("scrub"),!1)};var ki=!1,up=0,dl=!1,yp=null,k0=!1;function Pp(){return Li.active()?{mode:"plan",page:Li.page,individual:Li.individual}:{mode:bt,page:rc(),look:Wt,one:_o,angle:oe?"show":Yi||(J.active?J.lit?"glass":J.layout:gt.goal==="out"?gt.target:na),focus:ms,top:js}}function O0(n){return $h(n,Xt,En,Br(qe.settings).look)}function fR(){let n=rc();for(let e of bi("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:js||bt==="spine"&&ms==="top",look:Wt,one:_o,focus:ms};e.href=O0(i),bt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of bi(".share"))e.hidden=qe.preview}function _p(){let n=Pp(),e=Vr(n.page,Xt,En),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(dp()?n.page:e.join("\u2013"));if(document.title=qe.title+" \xB7 "+Yx[n.mode]+t,qe.preview&&window.parent!==window){let i=n.mode==="spine"||qi()?[1]:dp()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return Mp(n.mode==="plan"?0:e[0]),fR(),O0(n)}function kn(n=!1){if(!dl||ki)return;let e=_p();e!==location.hash&&(n||qe.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function qM(){Li.hide(),k0=!1}function YM(){if(Li.active()){if(k0){history.back();return}qM(),yp?(yp=null,kn(!0)):Jn({mode:"read",page:Li.page,one:!1,look:Br(qe.settings).look},!0)}}function Dh(n=!1,e=!1,t=rc(),i=!1,s=!0){Li.active()||(yp=e?null:Pp()),B0(),Nt&&(Nt=null,In()),gr(!1),on&&(Hs++,on=!1),Object.keys(sc).forEach(xr),document.body.classList.contains("clean")&&wo(),Li.show({sourceLayer:pa,total:Xt,pdf:xh,settings:qe.settings,split:En,page:t,individual:i,center:s},n),e||(k0=!qe.preview&&window.parent===window,kn())}var Li=Qx({fit:gp,close:YM,changed:()=>kn(!0),open:n=>Jn(n)});Dt("gallerybtn",()=>Dh());Dt("number",()=>Dh(!0));async function dR(){if(qe.preview)return;let n=new URL(location.href);n.search="",qe.demo?qe.standalone||n.searchParams.set("demo",qe.demo):n.searchParams.set("id",qe.id),kr(qe.settings)||n.searchParams.set("thread","0"),n.hash=O0(Pp());try{await navigator.clipboard.writeText(n.href),Zi("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{te("address").value=n.href,te("linkSheet").showModal(),te("address").select()}}bi(".share").forEach(n=>n.onclick=dR);Dt("closeLink",()=>te("linkSheet").close());var b0,gh=!1;async function Lp(){Ze||gh||(b0||(b0=(async()=>{try{Ze=Z_(te("stage"),await tR(),()=>{Tt=!0},gx(yl),Xt,qe.artwork,Zi),Ze.finish(vi[qe.settings.paper],qe.settings);for(let[n,e]of zn)e.image&&!e.map&&(!e.print||e.proofs)&&BM(e,n);te("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),gh=!0,F0()})}catch(n){console.warn(n),Ze=null,gh=!0}})()),await b0)}async function Jn(n,e=!1,t=!1){A0();let i=++up,s=n.mode==="plan"?0:n.page||1;if(ki=!0,gr(!1),Hs++,ea++,on=!1,Nt=null,Wn=null,Xi=null,Xs.clear(),Bs=null,te("linkSheet").open&&te("linkSheet").close(),xr("tweak"),xr("help"),n.mode==="plan"){dl||(Wt=Br(qe.settings).look),Dh(!1,t,n.page,n.individual,n.page>1),dl=!0,ki=!1,te("loading").hidden=!0,t?_p():kn(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!Ze&&!gh&&!Li.active()&&(te("loading").hidden=!1),on=!0;try{let o=[];r&&o.push(Lp().then(()=>Ze?.ready(n.look??Wt)));let a=Vr(s,Xt,En),c=r&&a.some(l=>Pi.has(l))?Qo({source:s,target:s}):a;for(let l of c)o.push(Rs(l));if(r&&o.push(Rs(1)),await Promise.all(o),i!==up)return;qM(),yp=null,rt=s,n.one!==void 0&&(_o=n.one),n.focus&&(ms=n.focus),n.mode==="orbit"&&(na=hi.includes(n.angle)||kx(n.angle)?"spread":n.angle||"spread"),Wt=n.look??Wt,on=!1,r&&!Ze?F0():(Lh(n.mode,!0,n.top),U0(),n.mode==="orbit"&&(hi.includes(n.angle)||ql(n.angle))&&Dr(n.angle),n.mode==="orbit"&&n.angle==="show"&&Ap())}catch(o){if(i!==up)return;if(on=!1,console.error(o),!dl||!Ze&&yn()&&!Li.active()){jM("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===up&&(dl=!0,ki=!1,on=!1,te("loading").hidden=!0,te("error").hidden&&(t?_p():kn(e)))}}function ZM(){if(!qe)return;let n=Br(qe.settings);return Jn(location.hash?Zx(location.hash,Xt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",ZM);function vl(n){te("cam").hidden=!n,te("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var yo=window.SdvigHands.create({video:te("video"),canvas:te("pose"),landmarks(n,e,t){if(Ze?.hands(n),Tt=!0,n.length!==1||oe||!dh()||!yn()||ps)return Os&&Mh(),J.active&&(J.hover=0),!!oe;let i=n[0],s=Zh(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(J.active){if(Os)return s.pinch>.57?(Os.closed&&Cr(),Mh(),!0):(!J.close&&s.size>Os.size*1.36&&Cr(Os.p),J.close||LM(Os,r,o),!0);if(J.hover=Sp()&&!J.close?So(Ze.leafAt(r,o)?.page||0):0,s.pinch<.3){if(J.close)return Os={p:J.close,size:s.size,closed:!0},!0;let a=PM(r,o);return a&&(Os={...a,size:s.size}),!0}return!1}if(!Lr()&&!qi()&&bt!=="spine"&&!mr){let a=Ze.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(As[a.side>0?1:0]=.085*a.u)}return!1},next:()=>MM(1),prev:()=>MM(-1),spread:n=>{dh()&&(n?Dr():wp())},finish:()=>{dh()&&gt.goal!=="closed"&&C0()},zoom:n=>{dh()&&!ps&&!gt.finale&&bo(Ht*n)},paused:vp,status:(n,e)=>{te("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(vl(!1),vp(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(vl(!0),yo.active&&document.body.classList.add("camera-live"))}}),ph=!1;Dt("startcam",async()=>{if(ph||yo.active){yo.stop(),ph=!1,vl(!1),vp(!1);return}ph=!0,te("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await yo.start();vl(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),vl(!1),te("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{ph=!1}});Dt("freeze",()=>yo.resume());Dt("stopmini",()=>xr("handpanel"));Dt("rehearse",async()=>{bt!=="orbit"&&await Jn({mode:"orbit",page:rt,look:Wt}),bt==="orbit"&&!document.body.classList.contains("clean")&&wo()});var Mi=te("touch"),Xs=new Map,pR=jx(),Xi=null,Bs=null,pl=0;function $M(){let[n,e]=Array.from(Xs.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function B0(){Sl(),(J.held||J.scrubbing||J.preview!=null)&&Mh(),Nt?.held&&(Nt=null,In()),Xi=null,Bs=null,Xs.clear(),Mi.style.cursor=""}function mR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?tm(i,s,n.hit.axis):{across:i,down:s}}Mi.oncontextmenu=n=>n.preventDefault();Mi.onpointerdown=n=>{if(oe)return;if(gt.finale){gt.goal==="closed"&&Mo();return}if(ps||on||ki||Nt&&!Nt.held)return;let e=n.clientX,t=n.clientY;if(Ip(),Mi.setPointerCapture(n.pointerId),Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2){(J.held||J.scrubbing||J.preview!=null)&&Mh(),Nt?.held&&(Nt=null,In()),Bs=$M(),Xi=null,pl=0;return}if(Xs.size!==1)return;let i=bt==="spine"&&ms==="top"||qi(),s=yn()&&!Cs()&&(bt!=="spine"||i)?Ze.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=J.active&&!!J.close&&gn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=yn()&&(n.altKey||Gs),c="orbit";o||!yn()?c="pan":!a&&s?c=i?qi()?"orbit":"cover":"paper":!a&&Ht>=1.55&&bt!=="orbit"&&(c="pan"),bt==="orbit"&&lc(!1);let l=performance.now();Xi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},J.browsing&&!o&&Sp()?Xi.leaf=DM(e,t,J.close||Ze.leafAt(e,t)?.page):J.active&&!o?Xi.leaf=PM(e,t):Cs()&&!o&&Rn.expanded===1&&gt.goal==="out"&&(Xi.print=Ze.leafAt(e,t)?.facing,Sl()),(c==="paper"||c==="cover")&&gr(!1)};function JM(n){if(ps||oe)return;let e=n.clientX,t=n.clientY;if(!Xs.has(n.pointerId)){if(Sp()&&!J.close&&!Os){J.hover=So(Ze.leafAt(e,t)?.page||0),Mi.style.cursor=J.hover?"pointer":"grab",Tt=!0;return}if(!J.active&&Cs()&&Rn.expanded===1&&gt.goal==="out"&&n.pointerType!=="touch"){mo={x:e,y:t,ms:mo?.ms??42};return}if(yn()&&!Nt&&n.pointerType==="mouse"){let c=bt==="spine"&&ms==="top"||qi(),l=!Lr()&&!Gs&&!n.altKey&&(bt!=="spine"||c)?Ze.hit(e,t,c):null;Mi.style.cursor=n.shiftKey?"move":l?!c&&Yl(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2&&Bs){let c=$M();bo(Ht*c.d/Math.max(1,Bs.d),c.x,c.y),Cs()?(gn.panX+=c.x-Bs.x,gn.panY+=c.y-Bs.y):(si+=c.x-Bs.x,ri+=c.y-Bs.y),Bs=c,Tt=!0;return}let i=Xi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=mR(i,e,t);if(!i.moved){if(pl=0,i.print&&gt.goal==="out"&&!J.active&&!n.altKey){let c=gt.target==="wave"&&Rn.weights[2]===1,l=gt.target==="tunnel"&&Rn.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?Rn.clock:Rn.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=$x(i.hit,s,r),i.type==="fold"?(Xn.play("fold",i.hit.side*.7),ta=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Cl(),i.start=di("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Pr(i.dir),Hn(i.target)&&!XM(i.target)&&Promise.all(Es(i.target).filter(Hn).map(Rs)).then(()=>{Xi===i&&!on&&N0(i)}).catch(()=>{}))):i.type==="orbit"&&js&&(js=!1,Rl(),kn(!0))}if(i.moved=!0,Cs()){if(i.seeking){let c=i.seeking;gt.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),Rn=gt.tick(0),Mi.style.cursor="grabbing"}else i.leaf?LM(i.leaf,e,t):i.pan||J.active?(Ws=null,gn.panX+=e-i.lastX,gn.panY+=t-i.lastY):(gn.ry+=(e-i.lastX)*.004,gn.rx+=(t-i.lastY)*.004);Tt=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),mr||(As[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Sh(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,Mi.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Ht>1.01)&&(si+=e-i.lastX,ri+=t-i.lastY,Tt=!0);else if(i.type==="orbit"){if(!mr){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));As[e>i.lastX?0:1]=c}go=!1,ni-=(e-i.lastX)*.007,oi=bt==="orbit"?oi+(t-i.lastY)*.006:ii(oi+(t-i.lastY)*.006,0,1.374),Tt=!0}i.lastX=e,i.lastY=t}Mi.onpointermove=JM;Mi.onpointerleave=()=>{Sl(),!J.held&&J.hover&&(J.hover=0,Mi.style.cursor="",Tt=!0)};function KM(n,e=!1){if(!Xs.has(n.pointerId))return;let t=Xi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&JM(n),Xs.delete(n.pointerId),Xs.size<2&&(Bs=null),!t||n.pointerId!==t.id)return;if(Xi=null,Mi.style.cursor="",t.seeking){e&&(gt.seek(t.seeking.start),Rn=gt.tick(0),Tt=!0);return}if(J.active){if(t.detail&&!t.moved&&!e){Ah(uc);return}if(t.leaf?.browse){aR(t,n,e);return}if(e&&t.leaf){let a=J.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&Mh(),!t.moved&&!e&&!t.pan&&(J.close||t.leaf)&&Cr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&Cs()){cR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(fl=t.steps*t.hit.side,Xn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=di("fold"),c=e?t.start:a<.34?0:a*.82;mr?Sh(c):Ko={p:Ch(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ps&&Hn(t.target)&&Kx(t.distance,t.span,a);if(!e&&t.pending&&!ps&&N0(t),Nt?.held){let l=Nt;if(e||ps||!c&&l.progress===0){Nt=null,In();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&dr(t.dir);return}if(e||ps)return;if(t.type==="cover"&&(!t.moved||r)){Rp();return}if(t.type==="paper"){if(Yl(t.hit)){Xn.play("fold",t.hit.side*.65),ta=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Cl(),Sh(di("fold")>.4?0:.77);return}if(t.hit.u>.75){dr(t.hit.side);return}}if(!yn()&&Ht<=1&&r){si=ri=0,Tt=!0,dr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(pl&&o-pl<340){pl=0,Cs()?gn.zoom>1.01?bp():CM(2.1,n.clientX,n.clientY):Ht>1.01?bo(1):bo(2.05,n.clientX,n.clientY);return}pl=o,!yn()&&Ht<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&dr(t.x<innerWidth/2?-1:1)}Mi.onpointerup=n=>KM(n);Mi.onpointercancel=Mi.onlostpointercapture=n=>KM(n,!0);window.addEventListener("blur",B0);var lh=0,TM=0;Mi.addEventListener("wheel",n=>{if(n.preventDefault(),oe||ps||Xi||Bs||ki||gt.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(J.active&&J.close&&gn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){Ws=null,gn.panX-=n.deltaX*e,gn.panY-=n.deltaY*e,Tt=!0;return}if(J.browsing&&!J.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-TM>180||i*lh<0)&&(lh=0),TM=t,lh+=ii(i,-104,104);let s=Math.trunc(lh/64);s&&(lh-=64*s,Ir(J.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=pR(n.deltaX*e,performance.now());t&&dr(t);return}Nt||bo(Ht*Math.exp(ii(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{Ze?.resize(),Tt=!0});window.addEventListener("keydown",n=>{if(te("linkSheet").open||ki||!dl)return;if(oe){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Ml():n.key===" "?te("pause40").click():n.key==="ArrowRight"?mp(1):n.key==="ArrowLeft"&&mp(-1);return}if(n.key==="Escape"){te("thumbs").hidden?te("lightMenu").hidden?J.close?Cr():gt.goal==="closed"||Cs()?Mo():document.body.classList.contains("clean")?wo():Object.keys(sc).forEach(xr):El(!1):YM();return}let e=n.key.toLowerCase(),t=J.active&&["f","\u0430","enter"," "].includes(e),i=J.browsing&&(n.target===te("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===te("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!Lr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!te("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Tp():e===" "?Cr():IM();return}if(yn()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?C0():sR());return}if(gt.finale){gt.goal==="closed"&&!n.repeat&&Mo();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),bt==="spine"&&(e===" "||e==="enter")){Rp();return}e==="arrowright"||e==="pagedown"?dr(1):e==="arrowleft"||e==="pageup"?dr(-1):e==="home"?J.active?Ir(1):bl(1,!1):e==="end"?J.active?Ir(J.count):bl(Xt,!1):e===" "?te(Cs()?"motion":"play").click():e==="0"?(js=!1,Ph(),bt==="studio"&&kn(!0)):e==="t"||e==="\u0435"?HM():e==="="||e==="+"?bo(Ht*1.23):e==="-"?bo(Ht/1.23):e==="h"||e==="\u0440"?wo():e==="g"||e==="\u043F"?Dh():/^[1-8]$/.test(e)&&yn()&&(sa(+e-1,!1),kn())}});function jM(n){Mp(0),te("loading").hidden=!0,te("error").querySelector("p").textContent=n,te("error").hidden=!1,te("retry").onclick=()=>location.reload()}function QM(){let{title:n,author:e,settings:t}=qe;te("bookTitle").textContent=te("edition").textContent=n,te("brand").title=[n,e].filter(Boolean).join(" \xB7 "),te("byline").textContent=e,te("byline").hidden=!e,te("stockName").textContent=vi[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=Ex(t.design.scenes)||40,s=j_(i,!0),r=te("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),te("linkHint").hidden=qe.preview,te("loading").firstElementChild.textContent=n}var AM=0,hl=new Map;async function gR(n){let e=++AM;if(!n?.token||ds||!qe?.preview)return;let t=()=>e!==AM||ds||oe&&!oe.paused||!!oe?.editing,i=qe.settings.design;if(!i.scenes.length||(await Lp(),!Ze||t()))return;let s=sh(i.scenes,bc(ir(Xt,!1,En))),r=JSON.stringify({...qe.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!hl.has(c)){if(fr(a.s)&&!await Eh())continue;let l=Qo(a),u=l.filter(f=>!zn.has(f));if(await Promise.all([Ze.ready(a.s.light),...l.map(Rs)]),t()||!Ze)return;let h=rt;try{Ze.light(a.s.light,1.05),Ze.output(352,198),bh(a),P0(a,s.times[o]+a.s.seconds*.5,null),hl.set(c,Ze.canvas.toDataURL("image/webp",.84)),hl.size>64&&hl.delete(hl.keys().next().value)}finally{rt=h,Ze.output(),oe?.shot?(Ze.light(oe.shot.s.light,1.05),bh(oe.shot),FM()):(Ze.light(Wt,di("exposure")),In(),yn()&&ic());let f=new Set([1,...Vr(rt,Xt,En),...oe?.shot?Qo(oe.shot):[]]);if(!on&&!Nt)for(let d of u)!f.has(d)&&Math.abs(d-rt)>4&&cc(d);Tt=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:hl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var uh=0,wl,hh;function eb(n){if(!(!qe.preview||!Ze)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{Ze.output(Math.round(e*i),Math.round(t*i)),ic(),parent.postMessage({type:"sdvig-reference",url:Ze.canvas.toDataURL("image/webp",.94)},location.origin)}finally{Ze.output(),document.body.classList.remove("studio-clean"),Tt=!0}return}["lights","select",""].includes(n)&&(wl??(wl=ux(()=>Ze,()=>qe.settings,(e,t)=>{t?(Ze.lamps(e),Tt=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),wl.show(n))}}async function xR(n){let e=performance.now();try{for(;ki||on||Yi||oe?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!yn()||!Ze)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ds)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await Ze.ready(oe?.shot?.s.light??Wt),eb(n)}catch(t){Zi(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function vR(n){let e=[];try{if(await Lp(),Ze&&await Eh()){let t=ss;t?.proofs&&(t.analysis??(t.analysis=J_(t.proofs,()=>t===ss)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function yR(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(hh&&n.data?.cmd!=="cancel-export"&&await hh,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&qe?.preview)return hh=xR(n.data.data).finally(()=>{hh=null}),hh;if(n.data?.type==="sdvig-guides"&&qe?.preview)return eb(n.data.data);if(n.data?.type==="sdvig-analyse"&&qe?.preview)return vR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&qe?.preview)return gR(n.data.data);if(n.data?.type==="sdvig-clean"&&qe?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),Tt=!0;return}if(n.data?.type==="sdvig-move"&&qe?.preview)return zM(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ds&&n.data.cmd==="cancel-export"){ds.userCancel=!0,ds.cancel=!0;return}if(ds&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let m=Mc({...qe.settings,...n.data.settings},En,Xt);if(JSON.stringify(m)===JSON.stringify(qe.settings))return}ds.cancel=!0,ds.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;wl?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&wl.show("");let r=qe.settings;typeof e=="string"&&(qe.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(qe.author=t.trim());let o=qe.settings=Mc({...r,...i},En,Xt);QM();let a=o.design;oe&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(oe.editing&&a.scenes[oe.editing.index]?(oe.custom=sh(a.scenes,bc(ir(Xt,!1,En))),oe.duration=oe.custom.duration,!oe.loading&&oe.shot&&(oe.shot=oe.custom.evaluate(oe.t))):fc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let m=Pi;Pi=e0(a,En,Xt);for(let[x,g]of zn)g.map&&(m.has(x)||Pi.has(x))&&xp(g,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&gt.active&&!J.active&&!oe&&(gt.relaunch(),Rn=gt.tick(0),Rr());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(m=>JSON.stringify(a[m])!==JSON.stringify(r.design[m]));(c||l||["paper","binding","bindingType","thread"].some(m=>o[m]!==r[m]))&&(Ze?.finish(vi[o.paper],o),yn()&&Ze&&In()),Rh(),o.light!==r.light&&sa(Br(o).look,!1);let h=s===-3?!["studio","spine"].includes(bt)||Li.active()||on||Nt:Number.isInteger(s)&&s>=-2&&s<=Xt&&(s<=0||!["studio","read"].includes(bt)||ki||Li.active()||on||Nt||!Es(rt).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){ss&&(ss=null,Ze?.unmount());for(let[m,x]of zn)f&&(o.vellum.includes(m)||r.vellum.includes(m))?m===1||Es(rt).includes(m)?hR(m):cc(m):d&&x.film&&x.proofs&&(yc(x.print,x.proofs,o,x.image,x.film),x.map&&(xp(x,m),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return uh++,Jn(s===-2?{mode:"studio",page:rt===1&&Xt>1?2:rt,one:!1,look:Wt}:s>0?{mode:bt==="read"?"read":"studio",page:s,one:!1,look:Wt}:{mode:"spine",page:rt,look:Wt,focus:s===-1?"head":"seam"},!0);if(f||d){if(Li.active()||Lr()||ki||on||Nt){if(o.view===r.view&&o.start===r.start)return Jn(Pp(),!0)}else if(f){let m=++uh,x=[...new Set([...Vr(rt,Xt,En),1])];try{await Promise.all(x.map(Rs))}catch{Zi("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(m!==uh)return;bt==="read"?VM():In(),U0(),Ep()}else yn()&&In();Tt=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let m=++uh;if(await Jn(Br(o),!0),m!==uh)return;o.light!==qe.settings.light&&sa(Br(qe.settings).look,!1)}if(n.data.cmd){await _R(n.data.cmd,n.data.data);return}ki||_p()}async function _R(n,e){if(n==="export")return lR(e);if(n==="grab"){if(!oe?.custom||!oe.shot||oe.loading||!qe.preview)return;oe.paused=!0,vo();let{s:i,index:s}=oe.shot,r=ii((oe.t-oe.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!qe.settings.design.scenes[e.index])return;(!oe?.custom||oe.editing||oe.shot?.index!==e.index)&&await SM("cue",e.index),oe?.custom&&(oe.paused=!0,wh(oe.custom.times[e.index]+ii(e.at,0,.999999)*qe.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!gt.active||oe||J.active)&&await Jn({mode:"orbit",page:rt,look:Wt,angle:"wave"},!0),gt.relaunch(),Rn=gt.tick(0),Rr(),Tt=!0;return}if(n==="layout"){if(e!=="book"&&!hi.includes(e)&&!ql(e))return;if(wl?.show(""),oe&&fc(),bt!=="orbit"||Li.active()||on||ki||Nt)return Jn({mode:"orbit",page:rt,look:Wt,angle:e==="book"?"spread":e},!0);if(e==="book"){Mo(),kn(!0);return}return Dr(e)}if(n==="macro"){if(oe&&Ml(),e==="thread")return Jn({mode:"spine",page:rt,look:Wt,focus:"macro"},!0);await Jn({mode:"studio",page:rt===1&&Xt>1?2:rt,look:Wt,one:!1},!0),Ze&&(js=!0,oi=.25,ni=0,Ht=8,si=-1.05*innerHeight*Ht/5.4,ri=0,Tt=!0,te("zoom").textContent="800%");return}if(n==="rig")return zM(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return SM(n,e);if(oe&&Ml(),n==="capture"){if(bt!=="studio"){Zi("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:ni,tilt:oi,zoom:Ht,x:si/innerWidth,y:ri/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(bt!=="studio"||!Es(rt).includes(e)||n==="frame")&&await Jn({mode:"studio",page:e,one:!1,look:Wt},!0),n==="wing"&&Ze?.extras.wing(Pi.get(e)?.page);return}if(n==="edge"){await Jn({mode:"spine",page:rt,look:Wt,focus:"case"},!0),Wn=null,ni=1.28,oi=1.22,Ht=1.13,Tt=!0;return}if(n==="endpaper"){await Jn({mode:"studio",page:e,one:!1,look:Wt},!0),Vs=e,In(),Rh();return}if(n==="jacket"&&bt==="spine"){te("unwrap").click();return}await Jn({mode:"spine",page:rt,look:Wt,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&te("unwrap").click()}function MR(){if(qe.preview||!kr(qe.settings))return;te("stitchChoice").hidden=!1;function n(e){qe.settings.design.threadVisible=e,pc("[data-sewing]","sewing",+e),Ze&&(Ze.finish(vi[qe.settings.paper],qe.settings),yn()&&In()),Tt=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of bi("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function bR(){try{qe=await Ix(new URLSearchParams(location.search)),qe.settings.bindingType==="open"&&qs("curve",0),{total:Xt,source:xh,split:En}=qe,MR(),document.body.classList.toggle("editing",!!qe.preview);let n=!qe.preview&&lx(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new N(...new st(n.accent).toArray()).dot(new N(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Pi=e0(qe.settings.design,En,Xt),qe.trim=await Px(qe),yl=qe.trim.w/qe.trim.h,document.documentElement.style.setProperty("--trim",String(yl)),te("pageSize").textContent=mx(qe.trim),Mp=Lx(qe),QM(),await ZM(),(qe.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!te("error").hidden)return;requestAnimationFrame(S0),qe.preview&&window.parent!==window&&(window.addEventListener("message",yR),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:qe.trim},location.origin))}catch(n){console.warn(n),jM(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}bR();})();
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
