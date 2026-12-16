"use strict";(()=>{var cw=Object.defineProperty;var lw=(n,e,t)=>e in n?cw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ox=(n,e,t)=>lw(n,typeof e!="symbol"?e+"":e,t);var nr={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},uw={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},hw=[0,0,1,1],Kt=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Fp=n=>Kt(n,0,1,0);function pa(n={},e=!0){let t=hw.map((s,r)=>Kt(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Fp(s.at);i.set(r,{at:r,v:Kt(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function fw(n){return{camera:pa(n?.camera),book:pa(n?.book),light:pa(n?.light,!1),sound:pa(n?.sound,!1),stock:pa(n?.stock),binding:pa(n?.binding),set:pa(n?.set)}}function dw(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function Mr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*dw((e-i.at)/(s.at-i.at),n.curve)}function kl(n={}){return{x:Kt(n?.x,-8,8,-3),y:Kt(n?.y,-8,8,2),z:Kt(n?.z,.5,8,5),gain:Kt(n?.gain,0,2,1)}}function zp(n={}){return{page:Kt(Math.round(n.page),1,600,1),x:Kt(n.x,-10,10,0),y:Kt(n.y,-7,7,0),z:Kt(n.z,-14,12,0),scale:Kt(n.scale,.15,3,1),angle:Kt(n.angle,-180,180,0),tilt:Kt(n.tilt,-85,85,0)}}function pw(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:Kt(n?.sag,0,100,60),shadows:Kt(n?.shadows,0,100,68),settle:n?.settle===!0,drop:Kt(n?.drop,1,18,4),gravity:Kt(n?.gravity,-100,100,0),wind:Kt(n?.wind,0,100,0),heading:Kt(n?.heading,-180,180,0),noise:Kt(n?.noise,0,100,0),tether:Kt(n?.tether,0,100,0),x:Kt(n?.x,-100,100,0),y:Kt(n?.y,-100,100,0),z:Kt(n?.z,-12,12,0),spring:Kt(n?.spring,0,100,0),lag:Kt(n?.lag,-100,100,0),spin:Kt(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:Kt(n?.depth,0,200,100),manual:n?.manual===!0,progress:Kt(n?.progress,0,100,100)}}function mw(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Fp(t[0]),s=Fp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function ax(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,zp(i));return{forces:pw(n.forces),path:mw(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(uw,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:kl(n.key),rim:kl(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:Kt(n.scatter,0,100,50),inertia:Kt(n.inertia,0,100,48),fanCount:Kt(Math.round(n.fanCount),1,4,1),diffusion:Kt(n.diffusion,0,100,45),fiber:Kt(n.fiber,0,100,40)}}function kp(n){return{tracks:fw(n.tracks),dof:Kt(n.dof,0,100,0),blur:Kt(n.blur,0,100,0),lock:n.lock===!0,fx:Kt(n.fx,0,100,50),fy:Kt(n.fy,0,100,50)}}var ER={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...nr};var gw={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},xw=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",vw=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function cx(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=xw("#"+n.get("accent"));return{skin:vw(gw,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Oh=n=>Math.min(.95,Math.max(.05,n)),Co=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function lx(n,e,t){let i=Co("div",{class:"authorGuides"}),s=Co("div",{class:"guideBar"}),r=Co("div",{class:"guideBox"}),o=Co("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),m=S=>(S*100).toFixed(3)+"%",x=(S,A,b)=>{S.style.left=m(A),S.style.top=m(b)};function g(S,A,b,w=!1){let E=Co("button",{type:"button"},S);b!=null&&E.setAttribute("aria-pressed",String(b)),E.onclick=A,E.disabled=w,s.appendChild(E)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(Co("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(Co("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),g("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),g("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),g("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),g("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(A=>!c.has(A.page));t({placed:S}),c.clear(),p()},null,!c.size)),g("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),M(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let A=new Map(e().design.placed.map(b=>[b.page,b]));for(let b of h)if(c.has(b.page)){let w=zp(S(b.p));A.set(w.page,w)}t({placed:[...A.values()].slice(0,300)})}function y(S){let A=h.filter(w=>c.has(w.page));if(!A.length)return;let b=A.reduce((w,E)=>w+E.p[S],0)/A.length;v(w=>({...w,[S]:u?Math.round(b*4)/4:b}))}function M(){if(!a||!n()||l)return;o.replaceChildren();let S=(A,b,w,E,I)=>{let U=Co("button",{"data-id":E,"aria-pressed":String(I),"aria-label":w},w);x(U,A,b),o.appendChild(U)};if(a==="lights")for(let A of["key","rim"]){let{x:b,y:w}=n().lampPoint(A);S(Oh(b),Oh(w),A==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",A,A==="key")}else{h=n().anchors();for(let A of h)A.x>=0&&A.x<=1&&A.y>=0&&A.y<=1&&S(A.x,A.y,String(A.page),A.page,c.has(A.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,M()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let A=d(S),b=S.target.closest("button"),w=b?.dataset.id;if(!(a==="lights"&&!w))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:w,el:b,pos:A};else if(w){let E=Number(w);S.shiftKey&&c.has(E)?c.delete(E):(!S.shiftKey&&!c.has(E)&&c.clear(),c.add(E)),l={kind:"move",pos:A},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:A,add:new Set(c)},r.hidden=!1,x(r,A.x,A.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:A,pos:b}=l,w=d(S);if(A==="light"){x(l.el,Oh(w.x),Oh(w.y));let E=n().planePoint(w.x,w.y,.16);E&&t({[l.id]:kl({...e().design[l.id],x:E.x,y:E.y}),lamps:!0},!0)}else if(A==="move")for(let E of o.children)c.has(+E.dataset.id)&&(E.style.translate=(w.x-b.x)*innerWidth+"px "+(w.y-b.y)*innerHeight+"px");else{let E=Math.min(w.x,b.x),I=Math.min(w.y,b.y),U=Math.abs(w.x-b.x),z=Math.abs(w.y-b.y);x(r,E,I),r.style.width=m(U),r.style.height=m(z),c=new Set(l.add);for(let D of h)D.x>=E&&D.x<=E+U&&D.y>=I&&D.y<=I+z&&c.add(D.page);for(let D of o.children)D.setAttribute("aria-pressed",String(c.has(+D.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:A,pos:b}=l,w=d(S);if(A==="move"&&Math.hypot(b.x-w.x,b.y-w.y)>.002&&v(E=>{let I=n().planePoint(b.x,b.y,E.z,!0),U=n().planePoint(w.x,w.y,E.z,!0);if(!I||!U)return E;let z=D=>{let V=E[D]+U[D]-I[D];return u?Math.round(V*4)/4:V};return{...E,x:z("x"),y:z("y")}}),A==="light"){let E=n().planePoint(w.x,w.y,.16);E&&t({[l.id]:kl({...e().design[l.id],x:E.x,y:E.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function ux(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function ma(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Ro(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function wr(n,e){return n?.slots?n.slots[e]||0:e}function Op(n,e,t){let i=Ro(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function Bp(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Ro(n,e),s=wr(n,i)!==e,r=wr(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function hx(n,e,t){return[...new Set(e.flatMap(i=>Bp(n,i,t)))].sort((i,s)=>i-s)}function yw(n,e,t,i){let s=Ro(n,e),r=wr(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=wr(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function Ol(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function _w(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=ma(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function Bl(n,e,t,i,s){let{split:r,total:o}=t,a=yw(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await _w(u,h,t),d=Ol(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),m=d.getContext("2d");l==="reverse"&&(m.translate(h,0),m.scale(-1,1)),m.imageSmoothingQuality="high",m.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function Mw(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Vp(n,e){let t=Ol(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Mw(s.data,e),i.putImageData(s,0,0),t}function yc(n,e,t,i=Ol(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Vp(n,l),e.verso=e.reverse&&Vp(e.reverse,l),e.mode=l);let u=s||Ol(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let m=(t.design?.diffusion??45)/100;if(!m)return d;let x=Ol(Math.max(32,Math.round(d.width/(1+m**2*11))),Math.max(32,Math.round(d.height/(1+m**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Vp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function fx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await Bl(n,e.width,t,i),r=yc(e,s,i);return e.width=e.height=1,r}var zr=.7070707070707071;function Vl(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function dx(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!Vl({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function px(n){if(!Vl(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Bh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/zr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function mx(n){let e=n/zr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var _c=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function ww(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=_c,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:_c.width,height:_c.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),m=document.createElement("canvas"),x=m.width=f?i:d.naturalWidth,g=m.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*g:0;return m.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,g,0,0,x,g),{canvas:m}},releaseThumbs(){o.clear()},close(){o.clear()}}}function Hp(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=_c;return{preview:!1,id:null,contents:Sw,demo:"sdvig",versionId:e,title:i,author:s,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:ww(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var bw=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function Sw(n,e,t){let i=e.indexOf(_c.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of bw){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var Wp={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Tw=new Set(["open","singer","knot","flap","japanese","coptic"]),Aw=n=>Tw.has(n),kr=n=>!!n&&Aw(n.bindingType)&&n.design?.threadVisible!==!1;var Ew={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},Gp={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function gx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(Wp,n.bindingType)?n.bindingType:Gp.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:Gp.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Ew,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):Gp.translucency}}function Xp(n,e){let t=["staples","singer","knot"].includes(n),i=Math.min(1,Math.max(0,e/160)),s=["otabind","swiss","coptic","wire","coil"].includes(n),r=["japanese","screws"].includes(n);return{depth:t?.16+.16*i:{glue:.45+.4*i,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,pile:t?.28:s?.78:n==="glue"?.87:1,ridge:s?.19:t?.35:r?1.67:n==="glue"?1.66:1,open:r?.31:n==="glue"?.165:s?0:t?.08:n==="case5"?.09:.03,flexibility:s?1.07:r?.67:t?1.18:1,soft:t,pinned:r,flat:s}}var Cw={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},Rw=20,Hl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,Yp=(n,e)=>n.map((t,i)=>t+e[i]),ga=(n,e)=>n.map((t,i)=>t-e[i]),Or=(n,e)=>n.map(t=>t*e),Gl=n=>Or(n,1/(Math.hypot(...n)||1)),qp=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Iw=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),xx=(n,e)=>e.map((t,i)=>Hl(n?.[i],-68,68,t));function Wl(n={}){let e=xx(n.t,[0,0,0]),t=xx(n.p,[0,0,8]);return Math.hypot(...ga(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Hl(n.at,0,1),p:t,t:e,r:Hl(n.r,-1080,1080),f:Hl(n.f,9,450,45),aspect:Hl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Cw,n.curve)?n.curve:"smooth"}}function yx(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,Rw)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=Wl(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function vx(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Pw(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Gl(n),o=Gl(e),a=Math.min(1,Math.max(-1,Iw(r,o))),c=Math.acos(a),l=ga(o,Or(r,a));return Math.hypot(...l)<1e-7&&(l=qp(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Or(Yp(Or(r,Math.cos(t*c)),Or(Gl(l),Math.sin(t*c))),i+(s-i)*t)}function _x(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,g,p,_)=>{let v=g+(p-g)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?vx(x,g,p,i.at-r.at,a):0,M=s.curve==="smooth"?vx(g,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+M*c*c*(c-1))},f=x=>i[x].map((g,p)=>h(r[x][p],g,s[x][p],o[x][p])),d=f("t"),m=f("p");return(i.curve==="arc"||Math.hypot(...ga(m,d))<.08)&&(m=Yp(d,Pw(ga(i.p,i.t),ga(s.p,s.t),u))),{at:e,t:d,p:m,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function Mx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function Zp(n){let e=Gl(ga(n.t,n.p)),t=Gl(qp(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=qp(t,e),s=n.r*Math.PI/180;return{direction:e,right:Yp(Or(t,Math.cos(s)),Or(i,Math.sin(s))),up:ga(Or(i,Math.cos(s)),Or(t,Math.sin(s)))}}var _i={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},Vh={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Hh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},Kp={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},Lw={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},Dw={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Uw={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},wx={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...nr,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},Nw={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},Fw={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var zw=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],yi=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,cn=(n,e,t,i)=>Math.round(yi(n,e,t,i)),Bi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,$p=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",ir=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,Jp=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function kw(n={}){return{ground:Bi(Hh,n?.ground,"stock"),sky:Bi(Kp,n?.sky,"stock"),color:ir(n?.color,"#f1ede5"),second:ir(n?.second,"#837d76"),reflection:cn(n?.reflection,0,100,65),window:Bi({none:1,panes:1,blinds:1},n?.window,"none"),drift:cn(n?.drift,0,100,30),mount:Bi(Lw,n?.mount,"none"),standColor:ir(n?.standColor,"#f3efe6"),height:cn(n?.height,5,120,42),copies:cn(n?.copies,1,7,1),stack:cn(n?.stack,1,12,1),float:cn(n?.float,0,100,0)}}function Ow(n={}){return{corner:cn(n?.corner,0,100,0),board:cn(n?.board,0,100,0),edge:Bi(Dw,n?.edge,"paper"),ink:ir(n?.ink,"#be482a"),tail:ir(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:ir(n?.accent,"#dd442c"),boxColor:ir(n?.boxColor,"#21334c"),slide:cn(n?.slide,0,100,0)}}var Bw=[24,35,50,85,100];function bx(n={},e=600){let t=n.camera,{tracks:i,...s}=kp(n);return{...s,keys:yx(n.keys),move:Bi(Nw,n.move,"in"),zoom:cn(n.zoom,55,300,100),focal:Bw.includes(n.focal)?n.focal:0,hand:cn(n.hand,0,100,0),follow:n.follow===!0,focusA:cn(n.focusA,0,e,0),focusB:cn(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:yi(t.yaw,-30,30,0),tilt:yi(t.tilt,-7,7,.6),zoom:yi(t.zoom,.4,10,1),x:yi(t.x,-3,3,0),y:yi(t.y,-3,3,0)}:null}}function Vw(n){return n&&typeof n=="object"?{x:yi(n.x,-4,4,0),y:yi(n.y,-4,4,0),yaw:yi(n.yaw,-40,40,0),tilt:yi(n.tilt,-9,9,0),zoom:yi(n.zoom,.1,42,1)}:null}function Hw(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of Jp(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...bx(r,e)});return{...bx(n,e),tracks:kp(n).tracks,kind:Bi(wx,n.kind,"spread"),page:cn(n.page,1,e,1),seconds:+yi(n.seconds,1,45,5).toFixed(3),light:cn(n.light,0,7,5),background:ir(n.background,"#000000"),join:Bi(Fw,n.join,"fade"),speed:cn(n.speed,40,220,100),slot:cn(n.slot,0,2,0),bank:[...s.values()],rate:cn(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?cn(n.bpm,40,240,120):0,beat:cn(n.beat,0,100,30),still:i&&typeof i=="object"?{at:yi(i.at,0,1,.5),start:yi(i.start,0,1440,0),length:yi(i.length,1,45,5),kind:Bi(wx,i.kind,""),page:cn(i.page,1,e,1),clock:yi(i.clock,0,1620,0),age:yi(i.age,0,45,0),book:yi(i.book,0,1,1),pose:Vw(i.pose)}:null,grade:{paper:Bi(_i,t.paper,""),finish:Bi(Vh,t.finish,""),binding:ir(t.binding,""),type:Bi(Wp,t.type,""),ground:Bi(Hh,t.ground,""),tint:ir(t.tint,""),scatter:yi(t.scatter,-1,100,-1)}}}function Gw(n={},e=600){return{fold:Bi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:cn(n.flex,0,100,50),crease:cn(n.crease,0,100,0),page:cn(n.page,1,e,1),shape:Bi(Uw,n.shape,"none"),x:cn(n.x,5,95,58),y:cn(n.y,5,95,48),size:cn(n.size,5,84,38),width:cn(n.width,35,100,100),height:cn(n.height,35,100,100),wing:cn(n.wing,0,95,0),art:$p(n.art),stencil:$p(n.stencil),paper:Bi(_i,n.paper,""),weight:n.weight?cn(n.weight,60,350,140):0}}function Sx(n={},e=600){return n=n||{},{...ax(n,e),stage:kw(n.stage),build:Ow(n.build),weight:cn(n.weight,60,350,140),finish:Bi(Vh,n.finish,"plain"),strength:cn(n.strength,0,100,80),wear:cn(n.wear,0,100,0),ribbon:cn(n.ribbon,0,e,0),ribbonColor:ir(n.ribbonColor,"#da3524"),media:Object.fromEntries(zw.map(t=>[t,$p(n.media?.[t])])),leaves:Jp(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>Gw(t,e)),repeat:n.repeat===!0,scenes:Jp(n.scenes,32).map(t=>Hw(t,e)),volume:cn(n.volume,0,100,50),fx:n.fx!==!1}}function Tx(n,e=140,t=_i.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:n.depth*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function Ax(n){return n.reduce((e,t)=>e+t.seconds,0)}function Ex(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Gh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:yi((t-e[i])/n[i].seconds,0,1,0)}}var Xl=class extends Error{constructor(){super(...arguments);ox(this,"name","PublicationError")}};var Cx={studio:1,soft:4,contrast:0},jp=[...Object.keys(nr),"show","fan","ring","wave","tunnel","table","archive"],Ww=["case","studio","read","orbit",...jp];function Xw(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Sx(n.design,e),paper:typeof t=="string"&&Object.hasOwn(_i,t)?t:"silk",light:Object.hasOwn(Cx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:Ww.includes(o)?o:"case",...gx(n,e)}}function Mc(n,e,t){let i=Xw(n,t);return i.vellum=hx(e,i.vellum,t),i}function Br({view:n,start:e,light:t}){return{mode:n==="case"?"spine":jp.includes(n)?"orbit":n,page:e,look:Cx[t],one:!1,focus:"case",angle:jp.includes(n)?n:"spread"}}function qw({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Xl("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=ux(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function Yw(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var Wh;function Zw(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(Wh||(Wh=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{Wh=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),Wh)}function $w(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([Zw(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function Jw(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Rx(n){if(typeof document<"u"&&document.documentElement?.dataset?.edition==="sdvig"){let l=Hp(Mc);return l.standalone=!0,l.settings.view="case",l.settings.start=1,l}let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return Hp(Mc);if(!e&&!t)throw new Xl("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await Jw(t,s)),!r.ok)throw new Xl(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=qw(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Mc(o.settings,c,a),source:o.format==="sheets"?$w(i,o.versionId,o.count):Yw(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function Ix(n){if(Vl(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=dx(s.map(o=>o||{}),i.map(o=>t[o]));return Vl(r)?{...r,estimated:n.estimated}:{w:zr,h:1,estimated:!0}}function Px({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var ui=["archive","tunnel","wave",...Object.keys(nr)],Kw=2350,jw=2380,sr=n=>Math.min(1,Math.max(0,n)),Ti=n=>Math.atan2(Math.sin(n),Math.cos(n)),Lx=(n,e)=>Math.max(3.99/e,5.68/n);function Xh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function Ve(n){let e=sr(n);return e*e*(3-2*e)}function Dx(n,e){let t=1-Ve(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Ux(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=ui.map(m=>+(m===i)),f=h,d=!1;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(m,x=null){ui.indexOf(m)!==-1&&(d=!1,(m!==i||c!=="out")&&(t=e+t*(1-Ve(u)),e=0),m!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=m,u===1&&(h=ui.map(p=>+(p===m)))),c!=="out"&&(l=!n),c="out",x&&(s=x.clock,e=x.age??0,t=0,r=m==="tunnel"?x.travel:0,l=x.moving),n&&(o=1,a=0))},seek(m){c!=="out"||o<1||u<1||!Number.isFinite(m)||(i==="wave"&&(s=m),i==="tunnel"&&(r=m))},gather(m=!1){d=!1,c=m?"closed":"book",n&&(o=0,a=m?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=ui.map(m=>+(m===i))},tick(m){if(d&&(m=0),c!=="closed"&&a>0?a=sr(a-m/1380):c!=="out"&&o>0?o=sr(o-m/1760):c==="closed"?a=sr(a+m/jw):c==="out"&&(o=sr(o+m/Kw)),u<1){u=sr(u+m/1450);let x=Ve(u);h=f.map((g,p)=>g+(+(ui[p]===i)-g)*x)}return l&&o>0&&(s+=m/1e3,e+=m/1e3,r+=m/1e3*Ve((h[1]-.7)/.3)*Ve((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=ui.map(x=>+(x===i))),{expanded:o,clock:s,age:e+t*(1-Ve(u)),travel:r,weights:h,shut:Ve(a/.52),dark:Ve((a-.67)/.33)}}}}function Nx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let m=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+m*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var Qp=["table","glass","fan","ring"],qh=n=>n==="fan"||n==="ring",ql=n=>Qp.includes(n),Fx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),em=(n,e)=>n-e*Math.round(n/e);function wc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var zx=n=>ql(n)||n==="show";function kx(n,e,t){let i=sr(t),s=n.seam*.38,r=1-e.seam*.38,o=Ve((i-s)/(r-s)),a=n.seam>0?1-Ve(i/Math.max(.001,s)):Ve((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],m=h==="yaw"||h==="tilt",x=f+(m?Ti(d-f):d-f)*o,g=(n.seam?n:e)[h]-x;u[h]=x+(m?Ti(g):g)*a}return i===0?{...n}:i===1?{...e}:u}function Ox(n,e,t){if(n<1||n>e)return 0;let i=Ro(t,n),s=wr(t,wr(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Bx(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&qh(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=qh(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,m,x=1/0)=>{let g=d-h[f];if(g===0)return;let p=n?1:1-Math.exp(-o/m),_=n?g:Math.max(-x,Math.min(x,g*p));h[f]=Math.abs(g)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),m=f?em(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?m:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=m,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+m,r.scrubbing?36:122,d*.88):r.ringAt+=m),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,m=u?0:d?r.preview:+(r.close===h);c(f,"focus",m,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var Vx=[0,5,10,15,22,28,34,40];function Hx(n,e,t=null){t&&(e=t.pages[e].first),n=sr(n/40)*40;let i=(l,u)=>Ve((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function Yh(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var Wx=["case","seam","reverse",...Qp,"show",...ui],Xx={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},qx={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Gx={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(Xx).map(([n,e])=>[e,n]))};function Vr(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function rr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Vr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Zh({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+Xx[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&Wx.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let m=Vr(e,c,l);return m.length===1?e===1?h:h+"/spread/"+e:h+"/"+m.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function Yx(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(Gx,o)?Gx[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,M)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(M,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),m=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=l==="read"?!m&&(!!h||o==="page"||t):t,g=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&Wx.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?f(u.get("page")||"",e,1):d,one:x,look:g,focus:p,individual:u.get("view")==="pages"}}function tm(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var Yl=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function Zx(n,e,t){let{across:i,down:s}=tm(e,t,n.axis);return Yl(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!Yl(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function $x(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Jx(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function Kx(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Jn=n=>document.getElementById(n),xa=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function jx({fit:n,open:e,changed:t,close:i}){let s=Jn("thumbs"),r=Jn("gallery"),o=Jn("goto"),a=0,c,l,u=!1,h=0,f=1,d,m=()=>!s.hidden;function x(S,A,b){let w=xa("a",b);return w.href=Zh(S,l.total,l.split),w.setAttribute("aria-label",A),w.title=A,w.onclick=E=>{E.ctrlKey||E.metaKey||E.shiftKey||E.altKey||(E.preventDefault(),f=S.page,t(f,u),e(S))},w}function g(){let S=innerWidth<610,A=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),b=S?u?4:2:Math.max(2,Math.floor((A+14)/(u?121:195))),w=Math.max(u?2:1,Math.min(u?20:12,Math.floor(A/(u?72:112)))),E=Math.min(w,Math.max(u?2:1,b-h*(u?2:1)));r.style.setProperty("--cols",E),Jn("fpMinus").disabled=h<=-2||E>=w,Jn("fpPlus").disabled=E<=(u?2:1)}function p(S,A=!0){f=Math.max(1,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let w of r.querySelectorAll(".current"))w.classList.remove("current");let b=Jn("leaf-"+f)?.closest(".fp-tile");if(b&&(b.classList.add("current"),A)){let w=b.getBoundingClientRect(),E=Jn("fpHead").getBoundingClientRect().height;s.scrollTop+=w.top-(s.clientHeight+E-w.height)/2}}function _(){let S=xa("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let A=++a,{total:b,pdf:w,split:E}=l,I=rr(b,u,E),U=new Set,z=new Set,D=new Set,V=new Map,ne=innerWidth<=760?2:4,q=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/b)));async function ue(){for(;A===a&&D.size<ne&&U.size;){let ie=U.values().next().value;if(U.delete(ie),!ie.isConnected||!z.has(ie)||D.has(ie))continue;let be=Number(ie.dataset.p),{ix:K,pair:pe,right:W}=l.sourceLayer(E,be);D.add(ie);let F;try{let O=V.get(K)||{users:0,ready:w.render(K,pe?620:440)};O.users++,V.set(K,O);let Z;try{if({canvas:Z}=await O.ready,A!==a||!z.has(ie))continue;F=n(Z,pe,W,q)}finally{--O.users===0&&(V.delete(K),Z&&(Z.width=Z.height=1))}let fe=await fx(be,F,{source:w,fit:n,split:E,total:b},l.settings);A===a&&z.has(ie)?ie.replaceChildren(fe):fe.width=fe.height=1}catch{F&&(F.width=F.height=1),A===a&&z.has(ie)&&(ie.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+be)}finally{D.delete(ie)}}}c=new IntersectionObserver(ie=>{if(A===a){for(let{target:be,isIntersecting:K}of ie)if(K)z.add(be),!D.has(be)&&!be.querySelector("canvas")&&U.add(be);else{z.delete(be),U.delete(be);let pe=be.querySelector("canvas");pe&&(pe.width=pe.height=1,be.replaceChildren(_()))}for(let be=D.size;be<ne&&U.size;be++)ue()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),Jn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Jn("fpCount").textContent=b+" \u0441\u0442\u0440.";for(let ie of[Jn("fpPages"),Jn("fpPairs")]){let be=u===(ie.id==="fpPages");ie.classList.toggle("on",be),ie.setAttribute("aria-pressed",be)}let Me=document.createDocumentFragment();for(let ie of I){let be=ie[0],K=ie.length===1,pe=be===1||!!E?.rows,W=xa("article","fp-tile"),F=x({mode:"read",page:be,one:u},K?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+be:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ie.join("\u2013"),"fp-image"),O=xa("div","fp-line");!u&&K&&pe&&F.append(xa("span","fp-empty"));for(let fe of ie){let ve=xa("span","fp-leaf");ve.id="leaf-"+fe,ve.dataset.p=fe,ve.append(_()),F.append(ve),c.observe(ve);let Le=x({mode:"read",page:fe,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+fe,"fp-page");Le.textContent=fe,O.append(Le)}!u&&K&&!pe&&F.append(xa("span","fp-empty"));let Z=x({mode:"studio",page:be},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ie.join("\u2013"),"fp-3d");Z.textContent="3D",O.insertBefore(Z,O.children[1]||null),K&&!u&&pe&&O.prepend(Z),W.append(F,O),Me.append(W)}r.append(Me),g(),s.scrollTop=0,p(f,S)}function M(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return Jn("fpPairs").onclick=()=>T(!1),Jn("fpPages").onclick=()=>T(!0),Jn("fpMinus").onclick=()=>{h--,g(),p(f)},Jn("fpPlus").onclick=()=>{h++,g(),p(f)},Jn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(1,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),Jn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;M(+S),o.value=S}},Jn("closethumbs").onclick=i,window.addEventListener("resize",()=>{m()&&g()}),{active:m,show(S,A=!1){m()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.max=S.total,s.hidden=!1,Jn("hud").inert=!0,Jn("scene").inert=!0,y(S.center),A?(o.focus(),o.select()):Jn("closethumbs").focus({preventScroll:!0})},hide(){m()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),Jn("hud").inert=!1,Jn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Lv=0,Bm=1,Dv=2;var Nu=1,Uv=2,Sr=3,ys=0,hi=1,un=2,so=0,Sa=1,Vm=2,Hm=3,Gm=4,Nv=5,zo=100,Fv=101,zv=102,kv=103,Ov=104,Bv=200,Vv=201,Hv=202,Gv=203,Mf=204,wf=205,Wv=206,Xv=207,qv=208,Yv=209,Zv=210,$v=211,Jv=212,Kv=213,jv=214,Wf=0,Xf=1,qf=2,Ta=3,Yf=4,Zf=5,$f=6,Jf=7,Wm=0,Qv=1,e1=2,ro=0,t1=1,n1=2,i1=3,s1=4,r1=5,o1=6,a1=7;var Xm=300,za=301,ka=302,Kf=303,jf=304,Fu=306,ur=1e3,br=1001,ko=1002,Qi=1003,Qf=1004;var Oa=1005;var Vi=1006,Jc=1007;var Ks=1008;var fr=1009,qm=1010,Ym=1011,Kc=1012,ed=1013,Ho=1014,dr=1015,Go=1016,td=1017,nd=1018,jc=1020,Zm=35902,$m=35899,Jm=1021,Km=1022,ts=1023,kc=1026,Qc=1027,id=1028,sd=1029,jm=1030,rd=1031;var od=1033,zu=33776,ku=33777,Ou=33778,Bu=33779,ad=35840,cd=35841,ld=35842,ud=35843,hd=36196,fd=37492,dd=37496,pd=37808,md=37809,gd=37810,xd=37811,vd=37812,yd=37813,_d=37814,Md=37815,wd=37816,bd=37817,Sd=37818,Td=37819,Ad=37820,Ed=37821,Cd=36492,Rd=36494,Id=36495,Pd=36283,Ld=36284,Dd=36285,Ud=36286;var Aa=2300,Oc=2301,_f=2302,Cm=2400,Rm=2401,Im=2402,c1=2500;var l1=3200,u1=3201;var Qm=0,h1=1,zs="",Ln="srgb",Ea="srgb-linear",ou="linear",Rn="srgb";var wa=7680;var Pm=519,f1=512,d1=513,p1=514,eg=515,m1=516,g1=517,x1=518,v1=519,Lm=35044,Ba=35048;var tg="300 es",lr=2e3,au=2001;var Zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qx=1234567,nu=Math.PI/180,Bc=180/Math.PI;function Wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]+"-"+Ji[e&255]+Ji[e>>8&255]+"-"+Ji[e>>16&15|64]+Ji[e>>24&255]+"-"+Ji[t&63|128]+Ji[t>>8&255]+"-"+Ji[t>>16&255]+Ji[t>>24&255]+Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function ng(n,e){return(n%e+e)%e}function Qw(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function eb(n,e,t){return n!==e?(t-n)/(e-n):0}function iu(n,e,t){return(1-t)*n+t*e}function tb(n,e,t,i){return iu(n,e,1-Math.exp(-t*i))}function nb(n,e=1){return e-Math.abs(ng(n,e*2)-e)}function ib(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ob(n,e){return n+Math.random()*(e-n)}function ab(n){return n*(.5-Math.random())}function cb(n){n!==void 0&&(Qx=n);let e=Qx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lb(n){return n*nu}function ub(n){return n*Bc}function hb(n){return(n&n-1)===0&&n!==0}function fb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function db(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pb(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Va={DEG2RAD:nu,RAD2DEG:Bc,generateUUID:Wo,clamp:jt,euclideanModulo:ng,mapLinear:Qw,inverseLerp:eb,lerp:iu,damp:tb,pingpong:nb,smoothstep:ib,smootherstep:sb,randInt:rb,randFloat:ob,randFloatSpread:ab,seededRandom:cb,degToRad:lb,radToDeg:ub,isPowerOfTwo:hb,ceilPowerOfTwo:fb,floorPowerOfTwo:db,setQuaternionFromProperEuler:pb,normalize:cs,denormalize:Fc},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,p*_);g=Math.sin(g*T)/M,a=Math.sin(a*T)/M}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ev.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ev.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nm.copy(this).projectOnVector(e),this.sub(nm)}reflect(e){return this.sub(nm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nm=new N,ev=new kn,Ht=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],M=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*g+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*M,r[4]=l*g+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+m*M,r[5]=f*g+d*v+m*T,r[8]=f*p+d*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(im.makeScale(e,t)),this}rotate(e){return this.premultiply(im.makeRotation(-e)),this}translate(e,t){return this.premultiply(im.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},im=new Ht;function ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y1(){let n=cu("canvas");return n.style.display="block",n}var tv={};function Vc(n){n in tv||(tv[n]=!0,console.warn(n))}function _1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nv=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iv=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mb(){let n={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rn&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rn&&(s.r=zc(s.r),s.g=zc(s.g),s.b=zc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?ou:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ea]:{primaries:e,whitePoint:i,transfer:ou,toXYZ:nv,fromXYZ:iv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:Rn,toXYZ:nv,fromXYZ:iv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var pn=mb();function Yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bc,Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bc===void 0&&(bc=cu("canvas")),bc.width=e.width,bc.height=e.height;let s=bc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=bc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yr(t[i]/255)*255):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gb=0,Oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sm(s[o].image)):r.push(sm(s[o]))}else r=sm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xb=0,rm=new N,On=class n extends Zr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=br,s=br,r=Vi,o=Ks,a=ts,c=fr,l=n.DEFAULT_ANISOTROPY,u=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Wo(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rm).x}get height(){return this.source.getSize(rm).y}get depth(){return this.source.getSize(rm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Xm;On.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,M=(p+1)/2,T=(u+f)/4,S=(h+x)/4,A=(m+g)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=A/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=S/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this.w=jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this.w=jt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bf=class extends Zr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new On(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class extends bf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},lu=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sf=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,or):or.fromBufferAttribute(r,o),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$h.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$h.copy(i.boundingBox)),$h.applyMatrix4(e.matrixWorld),this.union($h)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zl),Jh.subVectors(this.max,Zl),Sc.subVectors(e.a,Zl),Tc.subVectors(e.b,Zl),Ac.subVectors(e.c,Zl),Io.subVectors(Tc,Sc),Po.subVectors(Ac,Tc),va.subVectors(Sc,Ac);let t=[0,-Io.z,Io.y,0,-Po.z,Po.y,0,-va.z,va.y,Io.z,0,-Io.x,Po.z,0,-Po.x,va.z,0,-va.x,-Io.y,Io.x,0,-Po.y,Po.x,0,-va.y,va.x,0];return!om(t,Sc,Tc,Ac,Jh)||(t=[1,0,0,0,1,0,0,0,1],!om(t,Sc,Tc,Ac,Jh))?!1:(Kh.crossVectors(Io,Po),t=[Kh.x,Kh.y,Kh.z],om(t,Sc,Tc,Ac,Jh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hr=[new N,new N,new N,new N,new N,new N,new N,new N],or=new N,$h=new Ms,Sc=new N,Tc=new N,Ac=new N,Io=new N,Po=new N,va=new N,Zl=new N,Jh=new N,Kh=new N,ya=new N;function om(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ya.fromArray(n,r);let a=s.x*Math.abs(ya.x)+s.y*Math.abs(ya.y)+s.z*Math.abs(ya.z),c=e.dot(ya),l=t.dot(ya),u=i.dot(ya);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vb=new Ms,$l=new N,am=new N,hr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$l.subVectors(e,this.center);let t=$l.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($l,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(am.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($l.copy(e.center).add(am)),this.expandByPoint($l.copy(e.center).sub(am))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gr=new N,cm=new N,jh=new N,Lo=new N,lm=new N,Qh=new N,um=new N,Bo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cm.copy(e).add(t).multiplyScalar(.5),jh.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(cm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jh),a=Lo.dot(this.direction),c=-Lo.dot(jh),l=Lo.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cm).addScaledVector(jh,f),d}intersectSphere(e,t){Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),s=Gr.dot(Gr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,s,r){lm.subVectors(t,e),Qh.subVectors(i,e),um.crossVectors(lm,Qh);let o=this.direction.dot(um),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Lo.subVectors(this.origin,e);let c=a*this.direction.dot(Qh.crossVectors(Lo,Qh));if(c<0)return null;let l=a*this.direction.dot(lm.cross(Lo));if(l<0||c+l>o)return null;let u=-a*Lo.dot(um);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ec.setFromMatrixColumn(e,0).length(),r=1/Ec.setFromMatrixColumn(e,1).length(),o=1/Ec.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yb,e,_b)}lookAt(e,t,i){let s=this.elements;return Ds.subVectors(e,t),Ds.lengthSq()===0&&(Ds.z=1),Ds.normalize(),Do.crossVectors(i,Ds),Do.lengthSq()===0&&(Math.abs(i.z)===1?Ds.x+=1e-4:Ds.z+=1e-4,Ds.normalize(),Do.crossVectors(i,Ds)),Do.normalize(),ef.crossVectors(Ds,Do),s[0]=Do.x,s[4]=ef.x,s[8]=Ds.x,s[1]=Do.y,s[5]=ef.y,s[9]=Ds.y,s[2]=Do.z,s[6]=ef.z,s[10]=Ds.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],M=i[15],T=s[0],S=s[4],A=s[8],b=s[12],w=s[1],E=s[5],I=s[9],U=s[13],z=s[2],D=s[6],V=s[10],ne=s[14],q=s[3],ue=s[7],Me=s[11],ie=s[15];return r[0]=o*T+a*w+c*z+l*q,r[4]=o*S+a*E+c*D+l*ue,r[8]=o*A+a*I+c*V+l*Me,r[12]=o*b+a*U+c*ne+l*ie,r[1]=u*T+h*w+f*z+d*q,r[5]=u*S+h*E+f*D+d*ue,r[9]=u*A+h*I+f*V+d*Me,r[13]=u*b+h*U+f*ne+d*ie,r[2]=m*T+x*w+g*z+p*q,r[6]=m*S+x*E+g*D+p*ue,r[10]=m*A+x*I+g*V+p*Me,r[14]=m*b+x*U+g*ne+p*ie,r[3]=_*T+v*w+y*z+M*q,r[7]=_*S+v*E+y*D+M*ue,r[11]=_*A+v*I+y*V+M*Me,r[15]=_*b+v*U+y*ne+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,v=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,y=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,M=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,T=t*_+i*v+s*y+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*S,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*S,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=M*S,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*S,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,_=c*l,v=c*u,y=c*h,M=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+v)*S,s[9]=(g-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ec.set(s[0],s[1],s[2]).length(),o=Ec.set(s[4],s[5],s[6]).length(),a=Ec.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ar.copy(this);let l=1/r,u=1/o,h=1/a;return ar.elements[0]*=l,ar.elements[1]*=l,ar.elements[2]*=l,ar.elements[4]*=u,ar.elements[5]*=u,ar.elements[6]*=u,ar.elements[8]*=h,ar.elements[9]*=h,ar.elements[10]*=h,t.setFromRotationMatrix(ar),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=lr,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===lr)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===au)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=lr,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===lr)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===au)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ec=new N,ar=new Ct,yb=new N(0,0,0),_b=new N(1,1,1),Do=new N,ef=new N,Ds=new N,sv=new Ct,rv=new kn,es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rv.setFromEuler(this),this.setFromQuaternion(rv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mb=0,ov=new N,Cc=new kn,Wr=new Ct,tf=new N,Jl=new N,wb=new N,bb=new kn,av=new N(1,0,0),cv=new N(0,1,0),lv=new N(0,0,1),uv={type:"added"},Sb={type:"removed"},Rc={type:"childadded",child:null},hm={type:"childremoved",child:null},Ai=class n extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new es,i=new kn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Ht}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cc.setFromAxisAngle(e,t),this.quaternion.multiply(Cc),this}rotateOnWorldAxis(e,t){return Cc.setFromAxisAngle(e,t),this.quaternion.premultiply(Cc),this}rotateX(e){return this.rotateOnAxis(av,e)}rotateY(e){return this.rotateOnAxis(cv,e)}rotateZ(e){return this.rotateOnAxis(lv,e)}translateOnAxis(e,t){return ov.copy(e).applyQuaternion(this.quaternion),this.position.add(ov.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(av,e)}translateY(e){return this.translateOnAxis(cv,e)}translateZ(e){return this.translateOnAxis(lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tf.copy(e):tf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wr.lookAt(Jl,tf,this.up):Wr.lookAt(tf,Jl,this.up),this.quaternion.setFromRotationMatrix(Wr),s&&(Wr.extractRotation(s.matrixWorld),Cc.setFromRotationMatrix(Wr),this.quaternion.premultiply(Cc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uv),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sb),hm.child=e,this.dispatchEvent(hm),hm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uv),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,e,wb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ai.DEFAULT_UP=new N(0,1,0);Ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cr=new N,Xr=new N,fm=new N,qr=new N,Ic=new N,Pc=new N,hv=new N,dm=new N,pm=new N,mm=new N,gm=new qt,xm=new qt,vm=new qt,Fo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),cr.subVectors(e,t),s.cross(cr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){cr.subVectors(s,t),Xr.subVectors(i,t),fm.subVectors(e,t);let o=cr.dot(cr),a=cr.dot(Xr),c=cr.dot(fm),l=Xr.dot(Xr),u=Xr.dot(fm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qr)===null?!1:qr.x>=0&&qr.y>=0&&qr.x+qr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qr.x),c.addScaledVector(o,qr.y),c.addScaledVector(a,qr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return gm.setScalar(0),xm.setScalar(0),vm.setScalar(0),gm.fromBufferAttribute(e,t),xm.fromBufferAttribute(e,i),vm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gm,r.x),o.addScaledVector(xm,r.y),o.addScaledVector(vm,r.z),o}static isFrontFacing(e,t,i,s){return cr.subVectors(i,t),Xr.subVectors(e,t),cr.cross(Xr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cr.subVectors(this.c,this.b),Xr.subVectors(this.a,this.b),cr.cross(Xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ic.subVectors(s,i),Pc.subVectors(r,i),dm.subVectors(e,i);let c=Ic.dot(dm),l=Pc.dot(dm);if(c<=0&&l<=0)return t.copy(i);pm.subVectors(e,s);let u=Ic.dot(pm),h=Pc.dot(pm);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ic,o);mm.subVectors(e,r);let d=Ic.dot(mm),m=Pc.dot(mm);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Pc,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return hv.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(hv,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ic,o).addScaledVector(Pc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Uo={h:0,s:0,l:0},nf={h:0,s:0,l:0};function ym(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pn.workingColorSpace){return this.r=e,this.g=t,this.b=i,pn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pn.workingColorSpace){if(e=ng(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ym(o,r,e+1/3),this.g=ym(o,r,e),this.b=ym(o,r,e-1/3)}return pn.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=M1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=zc(e.r),this.g=zc(e.g),this.b=zc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return pn.workingToColorSpace(Ki.copy(this),e),Math.round(jt(Ki.r*255,0,255))*65536+Math.round(jt(Ki.g*255,0,255))*256+Math.round(jt(Ki.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(Ki.copy(this),t);let i=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=Ln){pn.workingToColorSpace(Ki.copy(this),e);let t=Ki.r,i=Ki.g,s=Ki.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Uo),this.setHSL(Uo.h+e,Uo.s+t,Uo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Uo),e.getHSL(nf);let i=iu(Uo.h,nf.h,t),s=iu(Uo.s,nf.s,t),r=iu(Uo.l,nf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new rt;rt.NAMES=M1;var Tb=0,$r=class extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=Sa,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mf,this.blendDst=wf,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sa&&(i.blending=this.blending),this.side!==ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mf&&(i.blendSrc=this.blendSrc),this.blendDst!==wf&&(i.blendDst=this.blendDst),this.blendEquation!==zo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ca=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mi=new N,sf=new Ye,Ab=0,Xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ab++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lm,this.updateRanges=[],this.gpuType=dr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix3(e),this.setXY(t,sf.x,sf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix3(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cs(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fc(t,this.array)),t}setX(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fc(t,this.array)),t}setY(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fc(t,this.array)),t}setW(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array),r=cs(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lm&&(e.usage=this.usage),e}};var uu=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hu=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qt=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Eb=0,Js=new Ct,_m=new Ai,Lc=new N,Us=new Ms,Kl=new Ms,Fi=new N,En=class n extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?hu:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Js.makeRotationFromQuaternion(e),this.applyMatrix4(Js),this}rotateX(e){return Js.makeRotationX(e),this.applyMatrix4(Js),this}rotateY(e){return Js.makeRotationY(e),this.applyMatrix4(Js),this}rotateZ(e){return Js.makeRotationZ(e),this.applyMatrix4(Js),this}translate(e,t,i){return Js.makeTranslation(e,t,i),this.applyMatrix4(Js),this}scale(e,t,i){return Js.makeScale(e,t,i),this.applyMatrix4(Js),this}lookAt(e){return _m.lookAt(e),_m.updateMatrix(),this.applyMatrix4(_m.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lc).negate(),this.translate(Lc.x,Lc.y,Lc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Us.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,Us.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,Us.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(Us.min),this.boundingBox.expandByPoint(Us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Us.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kl.setFromBufferAttribute(a),this.morphTargetsRelative?(Fi.addVectors(Us.min,Kl.min),Us.expandByPoint(Fi),Fi.addVectors(Us.max,Kl.max),Us.expandByPoint(Fi)):(Us.expandByPoint(Kl.min),Us.expandByPoint(Kl.max))}Us.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fi.fromBufferAttribute(a,l),c&&(Lc.fromBufferAttribute(e,l),Fi.add(Lc)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new N,c[A]=new N;let l=new N,u=new N,h=new N,f=new Ye,d=new Ye,m=new Ye,x=new N,g=new N;function p(A,b,w){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(E),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(E),a[A].add(x),a[b].add(x),a[w].add(x),c[A].add(g),c[b].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){let w=_[A],E=w.start,I=w.count;for(let U=E,z=E+I;U<z;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new N,y=new N,M=new N,T=new N;function S(A){M.fromBufferAttribute(s,A),T.copy(M);let b=a[A];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(T,b);let E=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,b=_.length;A<b;++A){let w=_[A],E=w.start,I=w.count;for(let U=E,z=E+I;U<z;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fv=new Ct,_a=new Bo,rf=new hr,dv=new N,of=new N,af=new N,cf=new N,Mm=new N,lf=new N,pv=new N,uf=new N,Ot=class extends Ai{constructor(e=new En,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Mm.fromBufferAttribute(h,e),o?lf.addScaledVector(Mm,u):lf.addScaledVector(Mm.sub(t),u))}t.add(lf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rf.copy(i.boundingSphere),rf.applyMatrix4(r),_a.copy(e.ray).recast(e.near),!(rf.containsPoint(_a.origin)===!1&&(_a.intersectSphere(rf,dv)===null||_a.origin.distanceToSquared(dv)>(e.far-e.near)**2))&&(fv.copy(r).invert(),_a.copy(e.ray).applyMatrix4(fv),!(i.boundingBox!==null&&_a.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_a)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);s=hf(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=hf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=y,S=y+1,A=y+2;s=hf(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=hf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cb(n,e,t,i,s,r,o,a){let c;if(e.side===hi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;uf.copy(a),uf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(uf);return l<t.near||l>t.far?null:{distance:l,point:uf.clone(),object:n}}function hf(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,of),n.getVertexPosition(c,af),n.getVertexPosition(l,cf);let u=Cb(n,e,t,i,of,af,cf,pv);if(u){let h=new N;Fo.getBarycoord(pv,of,af,cf,h),s&&(u.uv=Fo.getInterpolatedAttribute(s,a,c,l,h,new Ye)),r&&(u.uv1=Fo.getInterpolatedAttribute(r,a,c,l,h,new Ye)),o&&(u.normal=Fo.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Fo.getNormal(of,af,cf,f.normal),u.face=f,u.barycoord=h}return u}var Ei=class n extends En{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function m(x,g,p,_,v,y,M,T,S,A,b){let w=y/S,E=M/A,I=y/2,U=M/2,z=T/2,D=S+1,V=A+1,ne=0,q=0,ue=new N;for(let Me=0;Me<V;Me++){let ie=Me*E-U;for(let be=0;be<D;be++){let K=be*w-I;ue[x]=K*_,ue[g]=ie*v,ue[p]=z,l.push(ue.x,ue.y,ue.z),ue[x]=0,ue[g]=0,ue[p]=T>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(be/S),h.push(1-Me/A),ne+=1}}for(let Me=0;Me<A;Me++)for(let ie=0;ie<S;ie++){let be=f+ie+D*Me,K=f+ie+D*(Me+1),pe=f+(ie+1)+D*(Me+1),W=f+(ie+1)+D*Me;c.push(be,K,W),c.push(K,pe,W),q+=6}a.addGroup(d,q,b),d+=q,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ha(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ns(n){let e={};for(let t=0;t<n.length;t++){let i=Ha(n[t]);for(let s in i)e[s]=i[s]}return e}function Rb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pn.workingColorSpace}var Nd={clone:Ha,merge:ns},Ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ib,this.fragmentShader=Pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=Rb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fu=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},No=new N,mv=new Ye,gv=new Ye,ei=class extends fu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){No.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(No.x,No.y).multiplyScalar(-e/No.z),No.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(No.x,No.y).multiplyScalar(-e/No.z)}getViewSize(e,t){return this.getViewBounds(e,mv,gv),t.subVectors(gv,mv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dc=-90,Uc=1,Tf=class extends Ai{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Dc,Uc,e,t);s.layers=this.layers,this.add(s);let r=new ei(Dc,Uc,e,t);r.layers=this.layers,this.add(r);let o=new ei(Dc,Uc,e,t);o.layers=this.layers,this.add(o);let a=new ei(Dc,Uc,e,t);a.layers=this.layers,this.add(a);let c=new ei(Dc,Uc,e,t);c.layers=this.layers,this.add(c);let l=new ei(Dc,Uc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===lr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===au)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},du=class extends On{constructor(e=[],t=za,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Af=class extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new du(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:so});r.uniforms.tEquirect.value=t;let o=new Ot(s,r),a=t.minFilter;return t.minFilter===Ks&&(t.minFilter=Vi),new Tf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},yn=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lb={type:"move"},Wc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ls=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jr=class extends On{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Qi,u=Qi,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xc=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nc=new Ct,xv=new Ct,ff=[],vv=new Ms,Db=new Ct,jl=new Ot,Ql=new hr,pu=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Db)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nc),vv.copy(e.boundingBox).applyMatrix4(Nc),this.boundingBox.union(vv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nc),Ql.copy(e.boundingSphere).applyMatrix4(Nc),this.boundingSphere.union(Ql)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jl.geometry=this.geometry,jl.material=this.material,jl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(i),e.ray.intersectsSphere(Ql)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nc),xv.multiplyMatrices(i,Nc),jl.matrixWorld=xv,jl.raycast(e,ff);for(let o=0,a=ff.length;o<a;o++){let c=ff[o];c.instanceId=r,c.object=this,t.push(c)}ff.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,id,dr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wm=new N,Ub=new N,Nb=new Ht,ji=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wm.subVectors(i,t).cross(Ub.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nb.getNormalMatrix(e),s=this.coplanarPoint(wm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ma=new hr,Fb=new Ye(.5,.5),df=new N,qc=class{constructor(e=new ji,t=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=lr,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,p-m,M-_).normalize(),s[1].setComponents(l+o,d+u,p+m,M+_).normalize(),s[2].setComponents(l+a,d+h,p+x,M+v).normalize(),s[3].setComponents(l-a,d-h,p-x,M-v).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,p-g,M-y).normalize();else if(s[4].setComponents(l-c,d-f,p-g,M-y).normalize(),t===lr)s[5].setComponents(l+c,d+f,p+g,M+y).normalize();else if(t===au)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ma.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ma.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ma)}intersectsSprite(e){Ma.center.set(0,0,0);let t=Fb.distanceTo(e.center);return Ma.radius=.7071067811865476+t,Ma.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ma)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(df.x=s.normal.x>0?e.max.x:e.min.x,df.y=s.normal.y>0?e.max.y:e.min.y,df.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(df)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yc=class extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ef=new N,Cf=new N,yv=new Ct,eu=new Bo,pf=new hr,bm=new N,_v=new N,Rf=class extends Ai{constructor(e=new En,t=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ef.fromBufferAttribute(t,s-1),Cf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ef.distanceTo(Cf);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pf.copy(i.boundingSphere),pf.applyMatrix4(s),pf.radius+=r,e.ray.intersectsSphere(pf)===!1)return;yv.copy(s).invert(),eu.copy(e.ray).applyMatrix4(yv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=u.getX(x),_=u.getX(x+1),v=mf(this,e,eu,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=mf(this,e,eu,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=mf(this,e,eu,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=mf(this,e,eu,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ef.fromBufferAttribute(a,s),Cf.fromBufferAttribute(a,r),t.distanceSqToSegment(Ef,Cf,bm,_v)>i)return;bm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(bm);if(!(l<e.near||l>e.far))return{distance:l,point:_v.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Mv=new N,wv=new N,mu=class extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Mv.fromBufferAttribute(t,s),wv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Mv.distanceTo(wv);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ra=class extends On{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ns=class extends On{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ia=class extends On{constructor(e,t,i=Ho,s,r,o,a=Qi,c=Qi,l,u=kc,h=1){if(u!==kc&&u!==Qc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gu=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xu=class n extends En{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pa=class n extends En{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){let y=new N,M=new N,T=0,S=(t-e)/i;for(let A=0;A<=r;A++){let b=[],w=A/r,E=w*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,z=U*c+a,D=Math.sin(z),V=Math.cos(z);M.x=E*D,M.y=-w*i+g,M.z=E*V,h.push(M.x,M.y,M.z),y.set(D,S,V).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-w),b.push(m++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let w=x[b][A],E=x[b+1][A],I=x[b+1][A+1],U=x[b][A+1];(e>0||b!==0)&&(u.push(w,E,U),T+=3),(t>0||b!==r-1)&&(u.push(E,I,U),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let M=m,T=new Ye,S=new N,A=0,b=y===!0?e:t,w=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let E=m;for(let I=0;I<=s;I++){let z=I/s*c+a,D=Math.cos(z),V=Math.sin(z);S.x=b*V,S.y=g*w,S.z=b*D,h.push(S.x,S.y,S.z),f.push(0,w,0),T.x=D*.5+.5,T.y=V*.5*w+.5,d.push(T.x,T.y),m++}for(let I=0;I<s;I++){let U=M+I,z=E+I;y===!0?u.push(z,z+1,U):u.push(z+1,z,U),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ye:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new Ct;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zc=class extends Fs{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},If=class extends Zc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var gf=new N,Sm=new rg,Tm=new rg,Am=new rg,us=class extends Fs{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(gf.subVectors(s[0],s[1]).add(s[0]),l=gf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Sm.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),Tm.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Am.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Sm.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Tm.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Am.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Sm.calc(c),Tm.calc(c),Am.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bv(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function zb(n,e){let t=1-n;return t*t*e}function kb(n,e){return 2*(1-n)*n*e}function Ob(n,e){return n*n*e}function su(n,e,t,i){return zb(n,e)+kb(n,t)+Ob(n,i)}function Bb(n,e){let t=1-n;return t*t*t*e}function Vb(n,e){let t=1-n;return 3*t*t*n*e}function Hb(n,e){return 3*(1-n)*n*n*e}function Gb(n,e){return n*n*n*e}function ru(n,e,t,i,s){return Bb(n,e)+Vb(n,t)+Hb(n,i)+Gb(n,s)}var vu=class extends Fs{constructor(e=new Ye,t=new Ye,i=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ru(e,s.x,r.x,o.x,a.x),ru(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pf=class extends Fs{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ru(e,s.x,r.x,o.x,a.x),ru(e,s.y,r.y,o.y,a.y),ru(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends Fs{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lf=class extends Fs{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends Fs{constructor(e=new Ye,t=new Ye,i=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(su(e,s.x,r.x,o.x),su(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends Fs{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(su(e,s.x,r.x,o.x),su(e,s.y,r.y,o.y),su(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends Fs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(bv(a,c.x,l.x,u.x,h.x),bv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:If,CatmullRomCurve3:us,CubicBezierCurve:vu,CubicBezierCurve3:Pf,EllipseCurve:Zc,LineCurve:yu,LineCurve3:Lf,QuadraticBezierCurve:_u,QuadraticBezierCurve3:Mu,SplineCurve:wu}),Uf=class extends Fs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Df[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Df[s.type]().fromJSON(s))}return this}},bu=class extends Uf{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yu(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _u(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new vu(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Zc(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class extends bu{constructor(e){super(e),this.uuid=Wo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new bu().fromJSON(s))}return this}};function Wb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=w1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=$b(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Su(r,o,t,a,c,l,0),o}function w1(n,e,t,i,s){let r;if(s===oS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Sv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Sv(o/i|0,n[o],n[o+1],r);return r&&$c(r,r.next)&&(Au(r),r=r.next),r}function La(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($c(t,t.next)||Kn(t.prev,t,t.next)===0)){if(Au(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Su(n,e,t,i,s,r,o){if(!n)return;!o&&r&&eS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?qb(n,i,s,r):Xb(n)){e.push(c.i,n.i,l.i),Au(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Yb(La(n),e),Su(n,e,t,i,s,r,2)):o===2&&Zb(n,e,t,i,s,r):Su(La(n),e,t,i,s,r,1);break}}}function Xb(n){let e=n.prev,t=n,i=n.next;if(Kn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&tu(s,a,r,c,o,l,m.x,m.y)&&Kn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qb(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Kn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=Dm(d,m,e,t,i),_=Dm(x,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&tu(a,u,c,h,l,f,v.x,v.y)&&Kn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&tu(a,u,c,h,l,f,y.x,y.y)&&Kn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&tu(a,u,c,h,l,f,v.x,v.y)&&Kn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&tu(a,u,c,h,l,f,y.x,y.y)&&Kn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!$c(i,s)&&S1(i,t,t.next,s)&&Tu(i,s)&&Tu(s,i)&&(e.push(i.i,t.i,s.i),Au(t),Au(t.next),t=n=s),t=t.next}while(t!==n);return La(t)}function Zb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iS(o,a)){let c=T1(o,a);o=La(o,o.next),c=La(c,c.next),Su(o,e,t,i,s,r,0),Su(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $b(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=w1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(nS(l))}s.sort(Jb);for(let r=0;r<s.length;r++)t=Kb(s[r],t);return t}function Jb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kb(n,e){let t=jb(n,e);if(!t)return e;let i=T1(t,n);return La(i,i.next),La(t,t.next)}function jb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if($c(n,t))return t;do{if($c(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&b1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Tu(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Qb(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Qb(n,e){return Kn(n.prev,n,e.prev)<0&&Kn(e.next,n,n.next)<0}function eS(n,e,t,i){let s=n;do s.z===0&&(s.z=Dm(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tS(s)}function tS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Dm(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function b1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function tu(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&b1(n,e,t,i,s,r,o,a)}function iS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sS(n,e)&&(Tu(n,e)&&Tu(e,n)&&rS(n,e)&&(Kn(n.prev,n,e.prev)||Kn(n,e.prev,e))||$c(n,e)&&Kn(n.prev,n,n.next)>0&&Kn(e.prev,e,e.next)>0)}function Kn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $c(n,e){return n.x===e.x&&n.y===e.y}function S1(n,e,t,i){let s=vf(Kn(n,e,t)),r=vf(Kn(n,e,i)),o=vf(Kn(t,i,n)),a=vf(Kn(t,i,e));return!!(s!==r&&o!==a||s===0&&xf(n,t,e)||r===0&&xf(n,i,e)||o===0&&xf(t,n,i)||a===0&&xf(t,e,i))}function xf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vf(n){return n>0?1:n<0?-1:0}function sS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&S1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Tu(n,e){return Kn(n.prev,n,n.next)<0?Kn(n,e,n.next)>=0&&Kn(n,n.prev,e)>=0:Kn(n,e,n.prev)<0||Kn(n,n.next,e)<0}function rS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function T1(n,e){let t=Um(n.i,n.x,n.y),i=Um(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Sv(n,e,t,i){let s=Um(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Au(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Um(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nm=class{static triangulate(e,t,i=2){return Wb(e,t,i)}},ba=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Tv(e),Av(i,e);let o=e.length;t.forEach(Tv);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Av(i,t[c]);let a=Nm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Av(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Da=class n extends En{constructor(e=new Vo([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:aS,v,y=!1,M,T,S,A;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,M=p.computeFrenetFrames(u,!1),T=new N,S=new N,A=new N),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(l),w=b.shape,E=b.holes;if(!ba.isClockWise(w)){w=w.reverse();for(let ye=0,_e=E.length;ye<_e;ye++){let xe=E[ye];ba.isClockWise(xe)&&(E[ye]=xe.reverse())}}function U(ye){let xe=10000000000000001e-36,ae=ye[0];for(let Ue=1;Ue<=ye.length;Ue++){let Ce=Ue%ye.length,ke=ye[Ce],vt=ke.x-ae.x,dt=ke.y-ae.y,P=vt*vt+dt*dt,C=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(ae.x),Math.abs(ae.y)),Q=xe*C*C;if(P<=Q){ye.splice(Ce,1),Ue--;continue}ae=ke}}U(w),E.forEach(U);let z=E.length,D=w;for(let ye=0;ye<z;ye++){let _e=E[ye];w=w.concat(_e)}function V(ye,_e,xe){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(_e,xe)}let ne=w.length;function q(ye,_e,xe){let ae,Ue,Ce,ke=ye.x-_e.x,vt=ye.y-_e.y,dt=xe.x-ye.x,P=xe.y-ye.y,C=ke*ke+vt*vt,Q=ke*P-vt*dt;if(Math.abs(Q)>Number.EPSILON){let he=Math.sqrt(C),Re=Math.sqrt(dt*dt+P*P),me=_e.x-vt/he,at=_e.y+ke/he,Ge=xe.x-P/Re,st=xe.y+dt/Re,Qe=((Ge-me)*P-(st-at)*dt)/(ke*P-vt*dt);ae=me+ke*Qe-ye.x,Ue=at+vt*Qe-ye.y;let De=ae*ae+Ue*Ue;if(De<=2)return new Ye(ae,Ue);Ce=Math.sqrt(De/2)}else{let he=!1;ke>Number.EPSILON?dt>Number.EPSILON&&(he=!0):ke<-Number.EPSILON?dt<-Number.EPSILON&&(he=!0):Math.sign(vt)===Math.sign(P)&&(he=!0),he?(ae=-vt,Ue=ke,Ce=Math.sqrt(C)):(ae=ke,Ue=vt,Ce=Math.sqrt(C/2))}return new Ye(ae/Ce,Ue/Ce)}let ue=[];for(let ye=0,_e=D.length,xe=_e-1,ae=ye+1;ye<_e;ye++,xe++,ae++)xe===_e&&(xe=0),ae===_e&&(ae=0),ue[ye]=q(D[ye],D[xe],D[ae]);let Me=[],ie,be=ue.concat();for(let ye=0,_e=z;ye<_e;ye++){let xe=E[ye];ie=[];for(let ae=0,Ue=xe.length,Ce=Ue-1,ke=ae+1;ae<Ue;ae++,Ce++,ke++)Ce===Ue&&(Ce=0),ke===Ue&&(ke=0),ie[ae]=q(xe[ae],xe[Ce],xe[ke]);Me.push(ie),be=be.concat(ie)}let K;if(g===0)K=ba.triangulateShape(D,E);else{let ye=[],_e=[];for(let xe=0;xe<g;xe++){let ae=xe/g,Ue=d*Math.cos(ae*Math.PI/2),Ce=m*Math.sin(ae*Math.PI/2)+x;for(let ke=0,vt=D.length;ke<vt;ke++){let dt=V(D[ke],ue[ke],Ce);fe(dt.x,dt.y,-Ue),ae===0&&ye.push(dt)}for(let ke=0,vt=z;ke<vt;ke++){let dt=E[ke];ie=Me[ke];let P=[];for(let C=0,Q=dt.length;C<Q;C++){let he=V(dt[C],ie[C],Ce);fe(he.x,he.y,-Ue),ae===0&&P.push(he)}ae===0&&_e.push(P)}}K=ba.triangulateShape(ye,_e)}let pe=K.length,W=m+x;for(let ye=0;ye<ne;ye++){let _e=f?V(w[ye],be[ye],W):w[ye];y?(S.copy(M.normals[0]).multiplyScalar(_e.x),T.copy(M.binormals[0]).multiplyScalar(_e.y),A.copy(v[0]).add(S).add(T),fe(A.x,A.y,A.z)):fe(_e.x,_e.y,0)}for(let ye=1;ye<=u;ye++)for(let _e=0;_e<ne;_e++){let xe=f?V(w[_e],be[_e],W):w[_e];y?(S.copy(M.normals[ye]).multiplyScalar(xe.x),T.copy(M.binormals[ye]).multiplyScalar(xe.y),A.copy(v[ye]).add(S).add(T),fe(A.x,A.y,A.z)):fe(xe.x,xe.y,h/u*ye)}for(let ye=g-1;ye>=0;ye--){let _e=ye/g,xe=d*Math.cos(_e*Math.PI/2),ae=m*Math.sin(_e*Math.PI/2)+x;for(let Ue=0,Ce=D.length;Ue<Ce;Ue++){let ke=V(D[Ue],ue[Ue],ae);fe(ke.x,ke.y,h+xe)}for(let Ue=0,Ce=E.length;Ue<Ce;Ue++){let ke=E[Ue];ie=Me[Ue];for(let vt=0,dt=ke.length;vt<dt;vt++){let P=V(ke[vt],ie[vt],ae);y?fe(P.x,P.y+v[u-1].y,v[u-1].x+xe):fe(P.x,P.y,h+xe)}}}F(),O();function F(){let ye=s.length/3;if(f){let _e=0,xe=ne*_e;for(let ae=0;ae<pe;ae++){let Ue=K[ae];ve(Ue[2]+xe,Ue[1]+xe,Ue[0]+xe)}_e=u+g*2,xe=ne*_e;for(let ae=0;ae<pe;ae++){let Ue=K[ae];ve(Ue[0]+xe,Ue[1]+xe,Ue[2]+xe)}}else{for(let _e=0;_e<pe;_e++){let xe=K[_e];ve(xe[2],xe[1],xe[0])}for(let _e=0;_e<pe;_e++){let xe=K[_e];ve(xe[0]+ne*u,xe[1]+ne*u,xe[2]+ne*u)}}i.addGroup(ye,s.length/3-ye,0)}function O(){let ye=s.length/3,_e=0;Z(D,_e),_e+=D.length;for(let xe=0,ae=E.length;xe<ae;xe++){let Ue=E[xe];Z(Ue,_e),_e+=Ue.length}i.addGroup(ye,s.length/3-ye,1)}function Z(ye,_e){let xe=ye.length;for(;--xe>=0;){let ae=xe,Ue=xe-1;Ue<0&&(Ue=ye.length-1);for(let Ce=0,ke=u+g*2;Ce<ke;Ce++){let vt=ne*Ce,dt=ne*(Ce+1),P=_e+ae+vt,C=_e+Ue+vt,Q=_e+Ue+dt,he=_e+ae+dt;Le(P,C,Q,he)}}}function fe(ye,_e,xe){c.push(ye),c.push(_e),c.push(xe)}function ve(ye,_e,xe){je(ye),je(_e),je(xe);let ae=s.length/3,Ue=_.generateTopUV(i,s,ae-3,ae-2,ae-1);L(Ue[0]),L(Ue[1]),L(Ue[2])}function Le(ye,_e,xe,ae){je(ye),je(_e),je(ae),je(_e),je(xe),je(ae);let Ue=s.length/3,Ce=_.generateSideWallUV(i,s,Ue-6,Ue-3,Ue-2,Ue-1);L(Ce[0]),L(Ce[1]),L(Ce[3]),L(Ce[1]),L(Ce[2]),L(Ce[3])}function je(ye){s.push(c[ye*3+0]),s.push(c[ye*3+1]),s.push(c[ye*3+2])}function L(ye){r.push(ye.x),r.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return cS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Df[s.type]().fromJSON(s)),new n(i,e.options)}},aS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Ye(r,o),new Ye(a,c),new Ye(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ye(o,1-c),new Ye(l,1-h),new Ye(f,1-m),new Ye(x,1-p)]:[new Ye(a,1-c),new Ye(u,1-h),new Ye(d,1-m),new Ye(g,1-p)]}};function cS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),M=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Eu=class n extends En{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new N,m=new Ye;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,v=_,y=_+i+1,M=_+i+2,T=_+1;a.push(v,y,T),a.push(y,M,T)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cu=class n extends En{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let T=M/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],M=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ru=class n extends En{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kr=class n extends En{constructor(e=new Mu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Ye,u=new N,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),p()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],M=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,A=Math.sin(S),b=-Math.cos(S);c.x=b*y.x+A*M.x,c.y=b*y.y+A*M.y,c.z=b*y.z+A*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,A=(s+1)*(v-1)+y;m.push(M,T,A),m.push(T,S,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Df[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var fn=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qm,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Iu=class extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nf=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ff=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yf(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function uS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ev(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function A1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ua=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zf=class extends Ua{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cm,endingEnd:Cm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rm:r=e,a=2*t-i;break;case Im:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rm:o=e,c=2*i-t;break;case Im:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+_*o[l+M]+v*o[c+M]+y*o[h+M];return r}},kf=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Of=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ws=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yf(t,this.TimeBufferType),this.values=yf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yf(e.times,Array),values:yf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case Oc:t=this.InterpolantFactoryMethodLinear;break;case _f:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return _f}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&lS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_f,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ws.prototype.ValueTypeName="";ws.prototype.TimeBufferType=Float32Array;ws.prototype.ValueBufferType=Float32Array;ws.prototype.DefaultInterpolation=Oc;var jr=class extends ws{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Aa;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pu=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}};Pu.prototype.ValueTypeName="color";var Qr=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}};Qr.prototype.ValueTypeName="number";var Bf=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends ws{constructor(e,t,i){super(e,t,i)}};to.prototype.ValueTypeName="string";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=Aa;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}};no.prototype.ValueTypeName="vector";var Lu=class{constructor(e="",t=-1,i=[],s=c1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Wo(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(fS(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ws.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=uS(c);c=Ev(c,1,u),l=Ev(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];A1(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Qr(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(no,d+".position",f,"pos",s),i(eo,d+".quaternion",f,"rot",s),i(no,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qr;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return Pu;case"quaternion":return eo;case"bool":case"boolean":return jr;case"string":return to}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function fS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hS(n.type);if(n.times===void 0){let t=[],i=[];A1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Vf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},E1=new Vf,Hf=class{constructor(e){this.manager=e!==void 0?e:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Du=class extends Ai{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Na=class extends Du{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Em=new Ct,Cv=new N,Rv=new N,Fm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=fr,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Cv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cv),Rv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rv),t.updateMatrixWorld(),Em.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Em,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fa=class extends fu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zm=class extends Fm{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.target=new Ai,this.shadow=new zm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gf=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var og="\\[\\]\\.:\\/",dS=new RegExp("["+og+"]","g"),ag="[^"+og+"]",pS="[^"+og.replace("\\.","")+"]",mS=/((?:WC+[\/:])*)/.source.replace("WC",ag),gS=/(WCOD+)?/.source.replace("WCOD",pS),xS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ag),vS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ag),yS=new RegExp("^"+mS+gS+xS+vS+"$"),_S=["material","materials","bones","map"],km=class{constructor(e,t,i){let s=i||An.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},An=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dS,"")}static parseTrackName(e){let t=yS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_S.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=km;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uI=new Float32Array(1);var Iv=new Ct,Uu=class{constructor(e,t,i=0,s=1/0){this.ray=new Bo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Iv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iv),this}intersectObject(e,t=!0,i=[]){return Om(e,this,i,t),i.sort(Pv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Om(e[s],this,i,t);return i.sort(Pv),i}};function Pv(n,e){return n.distance-e.distance}function Om(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Om(r[o],e,t,!0)}}function cg(n,e,t,i){let s=MS(i);switch(t){case Jm:return n*e;case id:return n*e/s.components*s.byteLength;case sd:return n*e/s.components*s.byteLength;case jm:return n*e*2/s.components*s.byteLength;case rd:return n*e*2/s.components*s.byteLength;case Km:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case od:return n*e*4/s.components*s.byteLength;case zu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:case ud:return Math.max(n,16)*Math.max(e,8)/4;case ad:case ld:return Math.max(n,8)*Math.max(e,8)/2;case hd:case fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ad:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cd:case Rd:case Id:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function MS(n){switch(n){case fr:case qm:return{byteLength:1,components:1};case Kc:case Ym:case Go:return{byteLength:2,components:1};case td:case nd:return{byteLength:2,components:4};case Ho:case ed:case dr:return{byteLength:4,components:1};case Zm:case $m:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function K1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ES(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var CS=`#ifdef USE_ALPHAHASH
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
}`,Zt={alphahash_fragment:CS,alphahash_pars_fragment:RS,alphamap_fragment:IS,alphamap_pars_fragment:PS,alphatest_fragment:LS,alphatest_pars_fragment:DS,aomap_fragment:US,aomap_pars_fragment:NS,batching_pars_vertex:FS,batching_vertex:zS,begin_vertex:kS,beginnormal_vertex:OS,bsdfs:BS,iridescence_fragment:VS,bumpmap_pars_fragment:HS,clipping_planes_fragment:GS,clipping_planes_pars_fragment:WS,clipping_planes_pars_vertex:XS,clipping_planes_vertex:qS,color_fragment:YS,color_pars_fragment:ZS,color_pars_vertex:$S,color_vertex:JS,common:KS,cube_uv_reflection_fragment:jS,defaultnormal_vertex:QS,displacementmap_pars_vertex:e2,displacementmap_vertex:t2,emissivemap_fragment:n2,emissivemap_pars_fragment:i2,colorspace_fragment:s2,colorspace_pars_fragment:r2,envmap_fragment:o2,envmap_common_pars_fragment:a2,envmap_pars_fragment:c2,envmap_pars_vertex:l2,envmap_physical_pars_fragment:_2,envmap_vertex:u2,fog_vertex:h2,fog_pars_vertex:f2,fog_fragment:d2,fog_pars_fragment:p2,gradientmap_pars_fragment:m2,lightmap_pars_fragment:g2,lights_lambert_fragment:x2,lights_lambert_pars_fragment:v2,lights_pars_begin:y2,lights_toon_fragment:M2,lights_toon_pars_fragment:w2,lights_phong_fragment:b2,lights_phong_pars_fragment:S2,lights_physical_fragment:T2,lights_physical_pars_fragment:A2,lights_fragment_begin:E2,lights_fragment_maps:C2,lights_fragment_end:R2,logdepthbuf_fragment:I2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:L2,logdepthbuf_vertex:D2,map_fragment:U2,map_pars_fragment:N2,map_particle_fragment:F2,map_particle_pars_fragment:z2,metalnessmap_fragment:k2,metalnessmap_pars_fragment:O2,morphinstance_vertex:B2,morphcolor_vertex:V2,morphnormal_vertex:H2,morphtarget_pars_vertex:G2,morphtarget_vertex:W2,normal_fragment_begin:X2,normal_fragment_maps:q2,normal_pars_fragment:Y2,normal_pars_vertex:Z2,normal_vertex:$2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:K2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:Q2,iridescence_pars_fragment:eT,opaque_fragment:tT,packing:nT,premultiplied_alpha_fragment:iT,project_vertex:sT,dithering_fragment:rT,dithering_pars_fragment:oT,roughnessmap_fragment:aT,roughnessmap_pars_fragment:cT,shadowmap_pars_fragment:lT,shadowmap_pars_vertex:uT,shadowmap_vertex:hT,shadowmask_pars_fragment:fT,skinbase_vertex:dT,skinning_pars_vertex:pT,skinning_vertex:mT,skinnormal_vertex:gT,specularmap_fragment:xT,specularmap_pars_fragment:vT,tonemapping_fragment:yT,tonemapping_pars_fragment:_T,transmission_fragment:MT,transmission_pars_fragment:wT,uv_pars_fragment:bT,uv_pars_vertex:ST,uv_vertex:TT,worldpos_vertex:AT,background_vert:ET,background_frag:CT,backgroundCube_vert:RT,backgroundCube_frag:IT,cube_vert:PT,cube_frag:LT,depth_vert:DT,depth_frag:UT,distanceRGBA_vert:NT,distanceRGBA_frag:FT,equirect_vert:zT,equirect_frag:kT,linedashed_vert:OT,linedashed_frag:BT,meshbasic_vert:VT,meshbasic_frag:HT,meshlambert_vert:GT,meshlambert_frag:WT,meshmatcap_vert:XT,meshmatcap_frag:qT,meshnormal_vert:YT,meshnormal_frag:ZT,meshphong_vert:$T,meshphong_frag:JT,meshphysical_vert:KT,meshphysical_frag:jT,meshtoon_vert:QT,meshtoon_frag:eA,points_vert:tA,points_frag:nA,shadow_vert:iA,shadow_frag:sA,sprite_vert:rA,sprite_frag:oA},ut={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Tr={basic:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new rt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ns([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ns([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new rt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ns([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ns([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ns([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ns([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ns([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ns([ut.lights,ut.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Tr.physical={uniforms:ns([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Fd={r:0,b:0,g:0},Ga=new es,aA=new Ct;function cA(n,e,t,i,s,r,o){let a=new rt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,M=m(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Fu)?(u===void 0&&(u=new Ot(new Ei(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ha(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ga.copy(y.backgroundRotation),Ga.x*=-1,Ga.y*=-1,Ga.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ga.y*=-1,Ga.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aA.makeRotationFromEuler(Ga)),u.material.toneMapped=pn.getTransfer(M.colorSpace)!==Rn,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ot(new bn(2,2),new jn({name:"BackgroundMaterial",uniforms:Ha(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pn.getTransfer(M.colorSpace)!==Rn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Fd,sg(n)),i.buffers.color.setClear(Fd.r,Fd.g,Fd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function lA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,E,I,U,z){let D=!1,V=h(U,I,E);r!==V&&(r=V,l(r.object)),D=d(w,U,I,z),D&&m(w,U,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(w,E,I,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,E,I){let U=I.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let D=z[E.id];D===void 0&&(D={},z[E.id]=D);let V=D[U];return V===void 0&&(V=f(c()),D[U]=V),V}function f(w){let E=[],I=[],U=[];for(let z=0;z<t;z++)E[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,E,I,U){let z=r.attributes,D=E.attributes,V=0,ne=I.getAttributes();for(let q in ne)if(ne[q].location>=0){let Me=z[q],ie=D[q];if(ie===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),Me===void 0||Me.attribute!==ie||ie&&Me.data!==ie.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(w,E,I,U){let z={},D=E.attributes,V=0,ne=I.getAttributes();for(let q in ne)if(ne[q].location>=0){let Me=D[q];Me===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor));let ie={};ie.attribute=Me,Me&&Me.data&&(ie.data=Me.data),z[q]=ie,V++}r.attributes=z,r.attributesNum=V,r.index=U}function x(){let w=r.newAttributes;for(let E=0,I=w.length;E<I;E++)w[E]=0}function g(w){p(w,0)}function p(w,E){let I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[w]=1,U[w]===0&&(n.enableVertexAttribArray(w),U[w]=1),z[w]!==E&&(n.vertexAttribDivisor(w,E),z[w]=E)}function _(){let w=r.newAttributes,E=r.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==w[I]&&(n.disableVertexAttribArray(I),E[I]=0)}function v(w,E,I,U,z,D,V){V===!0?n.vertexAttribIPointer(w,E,I,z,D):n.vertexAttribPointer(w,E,I,U,z,D)}function y(w,E,I,U){x();let z=U.attributes,D=I.getAttributes(),V=E.defaultAttributeValues;for(let ne in D){let q=D[ne];if(q.location>=0){let ue=z[ne];if(ue===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),ue!==void 0){let Me=ue.normalized,ie=ue.itemSize,be=e.get(ue);if(be===void 0)continue;let K=be.buffer,pe=be.type,W=be.bytesPerElement,F=pe===n.INT||pe===n.UNSIGNED_INT||ue.gpuType===ed;if(ue.isInterleavedBufferAttribute){let O=ue.data,Z=O.stride,fe=ue.offset;if(O.isInstancedInterleavedBuffer){for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve,O.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<q.locationSize;ve++)v(q.location+ve,ie/q.locationSize,pe,Me,Z*W,(fe+ie/q.locationSize*ve)*W,F)}else{if(ue.isInstancedBufferAttribute){for(let O=0;O<q.locationSize;O++)p(q.location+O,ue.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let O=0;O<q.locationSize;O++)g(q.location+O);n.bindBuffer(n.ARRAY_BUFFER,K);for(let O=0;O<q.locationSize;O++)v(q.location+O,ie/q.locationSize,pe,Me,ie*W,ie/q.locationSize*O*W,F)}}else if(V!==void 0){let Me=V[ne];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(q.location,Me);break;case 3:n.vertexAttrib3fv(q.location,Me);break;case 4:n.vertexAttrib4fv(q.location,Me);break;default:n.vertexAttrib1fv(q.location,Me)}}}}_()}function M(){A();for(let w in i){let E=i[w];for(let I in E){let U=E[I];for(let z in U)u(U[z].object),delete U[z];delete E[I]}delete i[w]}}function T(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let I in E){let U=E[I];for(let z in U)u(U[z].object),delete U[z];delete E[I]}delete i[w.id]}function S(w){for(let E in i){let I=i[E];if(I[w.id]===void 0)continue;let U=I[w.id];for(let z in U)u(U[z].object),delete U[z];delete I[w.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function uA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ts&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==fr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==dr&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:T}}function fA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ji,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(m,f,v,d);for(let M=0;M!==v;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function dA(n){let e=new WeakMap;function t(o,a){return a===Kf?o.mapping=za:a===jf&&(o.mapping=ka),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kf||a===jf)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Af(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var tl=4,C1=[.125,.215,.35,.446,.526,.582],qa=20,lg=new Fa,R1=new rt,ug=null,hg=0,fg=0,dg=!1,Xa=(1+Math.sqrt(5))/2,el=1/Xa,I1=[new N(-Xa,el,0),new N(Xa,el,0),new N(-el,0,Xa),new N(el,0,Xa),new N(0,Xa,-el),new N(0,Xa,el),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pA=new N,Od=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pA}=r;ug=this._renderer.getRenderTarget(),hg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),dg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ug,hg,fg),this._renderer.xr.enabled=dg,e.scissorTest=!1,zd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===za||e.mapping===ka?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ug=this._renderer.getRenderTarget(),hg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),dg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Go,format:ts,colorSpace:Ea,depthBuffer:!1},s=P1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mA(r)),this._blurMaterial=gA(r,e,t)}return s}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,lg)}_sceneToCubeUV(e,t,i,s,r){let c=new ei(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(R1),h.toneMapping=ro,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ca({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),g=new Ot(new Ei,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(R1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let M=this._cubeSize;zd(s,y*M,v>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===za||e.mapping===ka;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;zd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,lg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=I1[(s-r-1)%I1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qa-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):qa;g>qa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qa}`);let p=[],_=0;for(let S=0;S<qa;++S){let A=S/x,b=Math.exp(-A*A/2);p.push(b),S===0?_+=b:S<g&&(_+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],M=3*y*(s>v-tl?s-v+tl:0),T=4*(this._cubeSize-y);zd(t,M,T,3*y,2*y),c.setRenderTarget(t),c.render(h,lg)}};function mA(n){let e=[],t=[],i=[],s=n,r=n-tl+1+C1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-tl?c=C1[o-n+tl-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,b=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(b,x*m*T),v.set(f,g*m*T);let w=[T,T,T,T,T,T];y.set(w,p*m*T)}let M=new En;M.setAttribute("position",new Xt(_,x)),M.setAttribute("uv",new Xt(v,g)),M.setAttribute("faceIndex",new Xt(y,p)),e.push(M),s>tl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function P1(n,e,t){let i=new _s(n,e,t);return i.texture.mapping=Fu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gA(n,e,t){let i=new Float32Array(qa),s=new N(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:qa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sg(),fragmentShader:`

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
		`,blending:so,depthTest:!1,depthWrite:!1})}function L1(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sg(),fragmentShader:`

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
		`,blending:so,depthTest:!1,depthWrite:!1})}function D1(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sg(),fragmentShader:`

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
	`}function xA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Kf||c===jf,u=c===za||c===ka;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],T=_[v+1],S=_[v+2];f.push(M,T,T,S,S,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,T=v+1,S=v+2;f.push(M,T,T,S,S,M)}}else return;let g=new(ig(f)?hu:uu)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function _A(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function MA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wA(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*M*4*h),S=new lu(T,y,M,h);S.type=dr,S.needsUpdate=!0;let A=v*4;for(let w=0;w<h;w++){let E=g[w],I=p[w],U=_[w],z=y*M*4*w;for(let D=0;D<E.count;D++){let V=D*A;d===!0&&(s.fromBufferAttribute(E,D),T[z+V+0]=s.x,T[z+V+1]=s.y,T[z+V+2]=s.z,T[z+V+3]=0),m===!0&&(s.fromBufferAttribute(I,D),T[z+V+4]=s.x,T[z+V+5]=s.y,T[z+V+6]=s.z,T[z+V+7]=0),x===!0&&(s.fromBufferAttribute(U,D),T[z+V+8]=s.x,T[z+V+9]=s.y,T[z+V+10]=s.z,T[z+V+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new Ye(y,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function bA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var j1=new On,U1=new Ia(1,1),Q1=new lu,ey=new Sf,ty=new du,N1=[],F1=[],z1=new Float32Array(16),k1=new Float32Array(9),O1=new Float32Array(4);function sl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=N1[s];if(r===void 0&&(r=new Float32Array(s),N1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ci(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ri(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bd(n,e){let t=F1[e];t===void 0&&(t=new Int32Array(e),F1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function TA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2fv(this.addr,e),Ri(t,e)}}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ci(t,e))return;n.uniform3fv(this.addr,e),Ri(t,e)}}function EA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4fv(this.addr,e),Ri(t,e)}}function CA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;O1.set(i),n.uniformMatrix2fv(this.addr,!1,O1),Ri(t,i)}}function RA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;k1.set(i),n.uniformMatrix3fv(this.addr,!1,k1),Ri(t,i)}}function IA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;z1.set(i),n.uniformMatrix4fv(this.addr,!1,z1),Ri(t,i)}}function PA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2iv(this.addr,e),Ri(t,e)}}function DA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ci(t,e))return;n.uniform3iv(this.addr,e),Ri(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4iv(this.addr,e),Ri(t,e)}}function NA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function FA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2uiv(this.addr,e),Ri(t,e)}}function zA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ci(t,e))return;n.uniform3uiv(this.addr,e),Ri(t,e)}}function kA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4uiv(this.addr,e),Ri(t,e)}}function OA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(U1.compareFunction=eg,r=U1):r=j1,t.setTexture2D(e||r,s)}function BA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ey,s)}function VA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ty,s)}function HA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Q1,s)}function GA(n){switch(n){case 5126:return SA;case 35664:return TA;case 35665:return AA;case 35666:return EA;case 35674:return CA;case 35675:return RA;case 35676:return IA;case 5124:case 35670:return PA;case 35667:case 35671:return LA;case 35668:case 35672:return DA;case 35669:case 35673:return UA;case 5125:return NA;case 36294:return FA;case 36295:return zA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return HA}}function WA(n,e){n.uniform1fv(this.addr,e)}function XA(n,e){let t=sl(e,this.size,2);n.uniform2fv(this.addr,t)}function qA(n,e){let t=sl(e,this.size,3);n.uniform3fv(this.addr,t)}function YA(n,e){let t=sl(e,this.size,4);n.uniform4fv(this.addr,t)}function ZA(n,e){let t=sl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $A(n,e){let t=sl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JA(n,e){let t=sl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KA(n,e){n.uniform1iv(this.addr,e)}function jA(n,e){n.uniform2iv(this.addr,e)}function QA(n,e){n.uniform3iv(this.addr,e)}function eE(n,e){n.uniform4iv(this.addr,e)}function tE(n,e){n.uniform1uiv(this.addr,e)}function nE(n,e){n.uniform2uiv(this.addr,e)}function iE(n,e){n.uniform3uiv(this.addr,e)}function sE(n,e){n.uniform4uiv(this.addr,e)}function rE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||j1,r[o])}function oE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ey,r[o])}function aE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ty,r[o])}function cE(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Q1,r[o])}function lE(n){switch(n){case 5126:return WA;case 35664:return XA;case 35665:return qA;case 35666:return YA;case 35674:return ZA;case 35675:return $A;case 35676:return JA;case 5124:case 35670:return KA;case 35667:case 35671:return jA;case 35668:case 35672:return QA;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return rE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return cE}}var mg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=GA(t.type)}},gg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lE(t.type)}},xg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},pg=/(\w+)(\])?(\[|\.)?/g;function B1(n,e){n.seq.push(e),n.map[e.id]=e}function uE(n,e,t){let i=n.name,s=i.length;for(pg.lastIndex=0;;){let r=pg.exec(i),o=pg.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){B1(t,l===void 0?new mg(a,n,e):new gg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xg(a),B1(t,h)),t=h}}}var nl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function V1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hE=37297,fE=0;function dE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var H1=new Ht;function pE(n){pn._getMatrix(H1,pn.workingColorSpace,n);let e=`mat3( ${H1.elements.map(t=>t.toFixed(4))} )`;switch(pn.getTransfer(n)){case ou:return[e,"LinearTransferOETF"];case Rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function G1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dE(n.getShaderSource(e),a)}else return r}function mE(n,e){let t=pE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gE(n,e){let t;switch(e){case t1:t="Linear";break;case n1:t="Reinhard";break;case i1:t="Cineon";break;case s1:t="ACESFilmic";break;case o1:t="AgX";break;case a1:t="Neutral";break;case r1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kd=new N;function xE(){pn.getLuminanceCoefficients(kd);let n=kd.x.toFixed(4),e=kd.y.toFixed(4),t=kd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vu).join(`
`)}function yE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _E(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vu(n){return n!==""}function W1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function X1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ME=/^[ \t]*#include +<([\w\d./]+)>/gm;function vg(n){return n.replace(ME,bE)}var wE=new Map;function bE(n,e){let t=Zt[e];if(t===void 0){let i=wE.get(e);if(i!==void 0)t=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vg(t)}var SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q1(n){return n.replace(SE,TE)}function TE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function AE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function EE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case za:case ka:e="ENVMAP_TYPE_CUBE";break;case Fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ka&&(e="ENVMAP_MODE_REFRACTION"),e}function RE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case Qv:e="ENVMAP_BLENDING_MIX";break;case e1:e="ENVMAP_BLENDING_ADD";break}return e}function IE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function PE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=AE(t),l=EE(t),u=CE(t),h=RE(t),f=IE(t),d=vE(t),m=yE(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vu).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vu).join(`
`),p.length>0&&(p+=`
`)):(g=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vu).join(`
`),p=[Y1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ro?"#define TONE_MAPPING":"",t.toneMapping!==ro?Zt.tonemapping_pars_fragment:"",t.toneMapping!==ro?gE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,mE("linearToOutputTexel",t.outputColorSpace),xE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vu).join(`
`)),o=vg(o),o=W1(o,t),o=X1(o,t),a=vg(a),a=W1(a,t),a=X1(a,t),o=q1(o),a=q1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,M=V1(s,s.VERTEX_SHADER,v),T=V1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(T)||"",D=I.trim(),V=U.trim(),ne=z.trim(),q=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,T);else{let Me=G1(s,M,"vertex"),ie=G1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+Me+`
`+ie)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(V===""||ne==="")&&(ue=!1);ue&&(E.diagnostics={runnable:q,programLog:D,vertexShader:{log:V,prefix:g},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(M),s.deleteShader(T),A=new nl(s,x),b=_E(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,hE)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var LE=0,yg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _g(e),t.set(e,i)),i}},_g=class{constructor(e){this.id=LE++,this.code=e,this.usedTimes=0}};function DE(n,e,t,i,s,r,o){let a=new Gc,c=new yg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,E,I,U){let z=I.fog,D=U.geometry,V=b.isMeshStandardMaterial?I.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),q=ne&&ne.mapping===Fu?ne.image.height:null,ue=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Me=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=Me!==void 0?Me.length:0,be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let K,pe,W,F;if(ue){let Mt=Tr[ue];K=Mt.vertexShader,pe=Mt.fragmentShader}else K=b.vertexShader,pe=b.fragmentShader,c.update(b),W=c.getVertexShaderID(b),F=c.getFragmentShaderID(b);let O=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),fe=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,Le=!!b.map,je=!!b.matcap,L=!!ne,ye=!!b.aoMap,_e=!!b.lightMap,xe=!!b.bumpMap,ae=!!b.normalMap,Ue=!!b.displacementMap,Ce=!!b.emissiveMap,ke=!!b.metalnessMap,vt=!!b.roughnessMap,dt=b.anisotropy>0,P=b.clearcoat>0,C=b.dispersion>0,Q=b.iridescence>0,he=b.sheen>0,Re=b.transmission>0,me=dt&&!!b.anisotropyMap,at=P&&!!b.clearcoatMap,Ge=P&&!!b.clearcoatNormalMap,st=P&&!!b.clearcoatRoughnessMap,Qe=Q&&!!b.iridescenceMap,De=Q&&!!b.iridescenceThicknessMap,Xe=he&&!!b.sheenColorMap,nt=he&&!!b.sheenRoughnessMap,Je=!!b.specularMap,ze=!!b.specularColorMap,gt=!!b.specularIntensityMap,B=Re&&!!b.transmissionMap,Oe=Re&&!!b.thicknessMap,Te=!!b.gradientMap,lt=!!b.alphaMap,Y=b.alphaTest>0,te=!!b.alphaHash,Pe=!!b.extensions,ht=ro;b.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ht=n.toneMapping);let pt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:pe,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:fe,instancingColor:fe&&U.instanceColor!==null,instancingMorph:fe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ea,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:je,envMap:L,envMapMode:L&&ne.mapping,envMapCubeUVHeight:q,aoMap:ye,lightMap:_e,bumpMap:xe,normalMap:ae,displacementMap:f&&Ue,emissiveMap:Ce,normalMapObjectSpace:ae&&b.normalMapType===h1,normalMapTangentSpace:ae&&b.normalMapType===Qm,metalnessMap:ke,roughnessMap:vt,anisotropy:dt,anisotropyMap:me,clearcoat:P,clearcoatMap:at,clearcoatNormalMap:Ge,clearcoatRoughnessMap:st,dispersion:C,iridescence:Q,iridescenceMap:Qe,iridescenceThicknessMap:De,sheen:he,sheenColorMap:Xe,sheenRoughnessMap:nt,specularMap:Je,specularColorMap:ze,specularIntensityMap:gt,transmission:Re,transmissionMap:B,thicknessMap:Oe,gradientMap:Te,opaque:b.transparent===!1&&b.blending===Sa&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Y,alphaHash:te,combine:b.combine,mapUv:Le&&x(b.map.channel),aoMapUv:ye&&x(b.aoMap.channel),lightMapUv:_e&&x(b.lightMap.channel),bumpMapUv:xe&&x(b.bumpMap.channel),normalMapUv:ae&&x(b.normalMap.channel),displacementMapUv:Ue&&x(b.displacementMap.channel),emissiveMapUv:Ce&&x(b.emissiveMap.channel),metalnessMapUv:ke&&x(b.metalnessMap.channel),roughnessMapUv:vt&&x(b.roughnessMap.channel),anisotropyMapUv:me&&x(b.anisotropyMap.channel),clearcoatMapUv:at&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:nt&&x(b.sheenRoughnessMap.channel),specularMapUv:Je&&x(b.specularMap.channel),specularColorMapUv:ze&&x(b.specularColorMap.channel),specularIntensityMapUv:gt&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:Oe&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ae||dt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Le||lt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&pn.getTransfer(b.map.colorSpace)===Rn,decodeVideoTextureEmissive:Ce&&b.emissiveMap.isVideoTexture===!0&&pn.getTransfer(b.emissiveMap.colorSpace)===Rn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===hi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)w.push(E),w.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(_(w,b),v(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let w=m[b.type],E;if(w){let I=Tr[w];E=Nd.clone(I.uniforms)}else E=b.uniforms;return E}function M(b,w){let E;for(let I=0,U=u.length;I<U;I++){let z=u[I];if(z.cacheKey===w){E=z,++E.usedTimes;break}}return E===void 0&&(E=new PE(n,w,b,r),u.push(E)),E}function T(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function S(b){c.remove(b)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function UE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Z1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||NE),i.length>1&&i.sort(f||Z1),s.length>1&&s.sort(f||Z1)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function FE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new $1,n.set(i,[o])):s>=r.length?(o=new $1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new rt};break;case"SpotLight":t={position:new N,direction:new N,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function kE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var OE=0;function BE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VE(n){let e=new zE,t=kE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new Ct,o=new Ct;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,M=0,T=0,S=0;l.sort(BE);for(let b=0,w=l.length;b<w;b++){let E=l[b],I=E.color,U=E.intensity,z=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],U);S++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ne=E.shadow,q=t.get(E);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=E.shadow.matrix,_++}i.directional[d]=V,d++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(I).multiplyScalar(U),V.distance=z,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[x]=V;let ne=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,ne.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[x]=ne.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=D,y++}x++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(I).multiplyScalar(U),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=V,g++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let ne=E.shadow,q=t.get(E);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=E.shadow.matrix,v++}i.point[m]=V,m++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(U),V.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==M||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=M,A.numLightProbes=S,i.version=OE++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function J1(n){let e=new VE(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function HE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new J1(n),e.set(s,[a])):r>=o.length?(a=new J1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var GE=`void main() {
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
}`;function XE(n,e,t){let i=new qc,s=new Ye,r=new Ye,o=new qt,a=new Nf({depthPacking:u1}),c=new Ff,l={},u=t.maxTextureSize,h={[ys]:hi,[hi]:ys,[un]:un},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:GE,fragmentShader:WE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new En;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(T,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(so),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Sr&&this.type===Sr,z=p===Sr&&this.type!==Sr;for(let D=0,V=T.length;D<V;D++){let ne=T[D],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ue=q.getFrameExtents();if(s.multiply(ue),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,q.mapSize.y=r.y)),q.map===null||U===!0||z===!0){let ie=this.type!==Sr?{minFilter:Qi,magFilter:Qi}:{};q.map!==null&&q.map.dispose(),q.map=new _s(s.x,s.y,ie),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Me=q.getViewportCount();for(let ie=0;ie<Me;ie++){let be=q.getViewport(ie);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),I.viewport(o),q.updateMatrices(ne,ie),i=q.getFrustum(),y(S,A,q.camera,ne,this.type)}q.isPointLightShadow!==!0&&this.type===Sr&&_(q,A),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,E)};function _(T,S){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _s(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,A,d,x,null)}function v(T,S,A,b){let w=null,E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=w.uuid,U=S.uuid,z=l[I];z===void 0&&(z={},l[I]=z);let D=z[U];D===void 0&&(D=w.clone(),z[U]=D,S.addEventListener("dispose",M)),w=D}if(w.visible=S.visible,w.wireframe=S.wireframe,b===Sr?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=A}return w}function y(T,S,A,b,w){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Sr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let U=e.update(T),z=T.material;if(Array.isArray(z)){let D=U.groups;for(let V=0,ne=D.length;V<ne;V++){let q=D[V],ue=z[q.materialIndex];if(ue&&ue.visible){let Me=v(T,ue,b,w);T.onBeforeShadow(n,T,S,A,U,Me,q),n.renderBufferDirect(A,null,U,Me,T,q),T.onAfterShadow(n,T,S,A,U,Me,q)}}}else if(z.visible){let D=v(T,z,b,w);T.onBeforeShadow(n,T,S,A,U,D,null),n.renderBufferDirect(A,null,U,D,T,null),T.onAfterShadow(n,T,S,A,U,D,null)}}let I=T.children;for(let U=0,z=I.length;U<z;U++)y(I[U],S,A,b,w)}function M(T){T.target.removeEventListener("dispose",M);for(let A in l){let b=l[A],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var qE={[Wf]:Xf,[qf]:$f,[Yf]:Jf,[Ta]:Zf,[Xf]:Wf,[$f]:qf,[Jf]:Yf,[Zf]:Ta};function YE(n,e){function t(){let B=!1,Oe=new qt,Te=null,lt=new qt(0,0,0,0);return{setMask:function(Y){Te!==Y&&!B&&(n.colorMask(Y,Y,Y,Y),Te=Y)},setLocked:function(Y){B=Y},setClear:function(Y,te,Pe,ht,pt){pt===!0&&(Y*=ht,te*=ht,Pe*=ht),Oe.set(Y,te,Pe,ht),lt.equals(Oe)===!1&&(n.clearColor(Y,te,Pe,ht),lt.copy(Oe))},reset:function(){B=!1,Te=null,lt.set(-1,0,0,0)}}}function i(){let B=!1,Oe=!1,Te=null,lt=null,Y=null;return{setReversed:function(te){if(Oe!==te){let Pe=e.get("EXT_clip_control");te?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Oe=te;let ht=Y;Y=null,this.setClear(ht)}},getReversed:function(){return Oe},setTest:function(te){te?O(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(te){Te!==te&&!B&&(n.depthMask(te),Te=te)},setFunc:function(te){if(Oe&&(te=qE[te]),lt!==te){switch(te){case Wf:n.depthFunc(n.NEVER);break;case Xf:n.depthFunc(n.ALWAYS);break;case qf:n.depthFunc(n.LESS);break;case Ta:n.depthFunc(n.LEQUAL);break;case Yf:n.depthFunc(n.EQUAL);break;case Zf:n.depthFunc(n.GEQUAL);break;case $f:n.depthFunc(n.GREATER);break;case Jf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=te}},setLocked:function(te){B=te},setClear:function(te){Y!==te&&(Oe&&(te=1-te),n.clearDepth(te),Y=te)},reset:function(){B=!1,Te=null,lt=null,Y=null,Oe=!1}}}function s(){let B=!1,Oe=null,Te=null,lt=null,Y=null,te=null,Pe=null,ht=null,pt=null;return{setTest:function(Mt){B||(Mt?O(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(Mt){Oe!==Mt&&!B&&(n.stencilMask(Mt),Oe=Mt)},setFunc:function(Mt,wt,At){(Te!==Mt||lt!==wt||Y!==At)&&(n.stencilFunc(Mt,wt,At),Te=Mt,lt=wt,Y=At)},setOp:function(Mt,wt,At){(te!==Mt||Pe!==wt||ht!==At)&&(n.stencilOp(Mt,wt,At),te=Mt,Pe=wt,ht=At)},setLocked:function(Mt){B=Mt},setClear:function(Mt){pt!==Mt&&(n.clearStencil(Mt),pt=Mt)},reset:function(){B=!1,Oe=null,Te=null,lt=null,Y=null,te=null,Pe=null,ht=null,pt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new rt(0,0,0),A=0,b=!1,w=null,E=null,I=null,U=null,z=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ne>=2);let ue=null,Me={},ie=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),K=new qt().fromArray(ie),pe=new qt().fromArray(be);function W(B,Oe,Te,lt){let Y=new Uint8Array(4),te=n.createTexture();n.bindTexture(B,te),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Te;Pe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Oe,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(Oe+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return te}let F={};F[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(Ta),xe(!1),ae(Bm),O(n.CULL_FACE),ye(so);function O(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Z(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function fe(B,Oe){return h[B]!==Oe?(n.bindFramebuffer(B,Oe),h[B]=Oe,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Oe),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Oe),!0):!1}function ve(B,Oe){let Te=d,lt=!1;if(B){Te=f.get(Oe),Te===void 0&&(Te=[],f.set(Oe,Te));let Y=B.textures;if(Te.length!==Y.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Pe=Y.length;te<Pe;te++)Te[te]=n.COLOR_ATTACHMENT0+te;Te.length=Y.length,lt=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,lt=!0);lt&&n.drawBuffers(Te)}function Le(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let je={[zo]:n.FUNC_ADD,[Fv]:n.FUNC_SUBTRACT,[zv]:n.FUNC_REVERSE_SUBTRACT};je[kv]=n.MIN,je[Ov]=n.MAX;let L={[Bv]:n.ZERO,[Vv]:n.ONE,[Hv]:n.SRC_COLOR,[Mf]:n.SRC_ALPHA,[Zv]:n.SRC_ALPHA_SATURATE,[qv]:n.DST_COLOR,[Wv]:n.DST_ALPHA,[Gv]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[Yv]:n.ONE_MINUS_DST_COLOR,[Xv]:n.ONE_MINUS_DST_ALPHA,[$v]:n.CONSTANT_COLOR,[Jv]:n.ONE_MINUS_CONSTANT_COLOR,[Kv]:n.CONSTANT_ALPHA,[jv]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(B,Oe,Te,lt,Y,te,Pe,ht,pt,Mt){if(B===so){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),B!==Nv){if(B!==g||Mt!==b){if((p!==zo||y!==zo)&&(n.blendEquation(n.FUNC_ADD),p=zo,y=zo),Mt)switch(B){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vm:n.blendFunc(n.ONE,n.ONE);break;case Hm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,v=null,M=null,T=null,S.set(0,0,0),A=0,g=B,b=Mt}return}Y=Y||Oe,te=te||Te,Pe=Pe||lt,(Oe!==p||Y!==y)&&(n.blendEquationSeparate(je[Oe],je[Y]),p=Oe,y=Y),(Te!==_||lt!==v||te!==M||Pe!==T)&&(n.blendFuncSeparate(L[Te],L[lt],L[te],L[Pe]),_=Te,v=lt,M=te,T=Pe),(ht.equals(S)===!1||pt!==A)&&(n.blendColor(ht.r,ht.g,ht.b,pt),S.copy(ht),A=pt),g=B,b=!1}function _e(B,Oe){B.side===un?Z(n.CULL_FACE):O(n.CULL_FACE);let Te=B.side===hi;Oe&&(Te=!Te),xe(Te),B.blending===Sa&&B.transparent===!1?ye(so):ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let lt=B.stencilWrite;a.setTest(lt),lt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function ae(B){B!==Lv?(O(n.CULL_FACE),B!==E&&(B===Bm?n.cullFace(n.BACK):B===Dv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),E=B}function Ue(B){B!==I&&(V&&n.lineWidth(B),I=B)}function Ce(B,Oe,Te){B?(O(n.POLYGON_OFFSET_FILL),(U!==Oe||z!==Te)&&(n.polygonOffset(Oe,Te),U=Oe,z=Te)):Z(n.POLYGON_OFFSET_FILL)}function ke(B){B?O(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function vt(B){B===void 0&&(B=n.TEXTURE0+D-1),ue!==B&&(n.activeTexture(B),ue=B)}function dt(B,Oe,Te){Te===void 0&&(ue===null?Te=n.TEXTURE0+D-1:Te=ue);let lt=Me[Te];lt===void 0&&(lt={type:void 0,texture:void 0},Me[Te]=lt),(lt.type!==B||lt.texture!==Oe)&&(ue!==Te&&(n.activeTexture(Te),ue=Te),n.bindTexture(B,Oe||F[B]),lt.type=B,lt.texture=Oe)}function P(){let B=Me[ue];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(B){K.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),K.copy(B))}function nt(B){pe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),pe.copy(B))}function Je(B,Oe){let Te=l.get(Oe);Te===void 0&&(Te=new WeakMap,l.set(Oe,Te));let lt=Te.get(B);lt===void 0&&(lt=n.getUniformBlockIndex(Oe,B.name),Te.set(B,lt))}function ze(B,Oe){let lt=l.get(Oe).get(B);c.get(Oe)!==lt&&(n.uniformBlockBinding(Oe,lt,B.__bindingPointIndex),c.set(Oe,lt))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,Me={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new rt(0,0,0),A=0,b=!1,w=null,E=null,I=null,U=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:Z,bindFramebuffer:fe,drawBuffers:ve,useProgram:Le,setBlending:ye,setMaterial:_e,setFlipSided:xe,setCullFace:ae,setLineWidth:Ue,setPolygonOffset:Ce,setScissorTest:ke,activeTexture:vt,bindTexture:dt,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Q,texImage2D:Qe,texImage3D:De,updateUBOMapping:Je,uniformBlockBinding:ze,texStorage2D:Ge,texStorage3D:st,texSubImage2D:he,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:at,scissor:Xe,viewport:nt,reset:gt}}function ZE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return d?new OffscreenCanvas(P,C):cu("canvas")}function x(P,C,Q){let he=1,Re=dt(P);if((Re.width>Q||Re.height>Q)&&(he=Q/Math.max(Re.width,Re.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(he*Re.width),at=Math.floor(he*Re.height);h===void 0&&(h=m(me,at));let Ge=C?m(me,at):h;return Ge.width=me,Ge.height=at,Ge.getContext("2d").drawImage(P,0,0,me,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+me+"x"+at+")."),Ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,C,Q,he,Re=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=C;if(C===n.RED&&(Q===n.FLOAT&&(me=n.R32F),Q===n.HALF_FLOAT&&(me=n.R16F),Q===n.UNSIGNED_BYTE&&(me=n.R8)),C===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.R8UI),Q===n.UNSIGNED_SHORT&&(me=n.R16UI),Q===n.UNSIGNED_INT&&(me=n.R32UI),Q===n.BYTE&&(me=n.R8I),Q===n.SHORT&&(me=n.R16I),Q===n.INT&&(me=n.R32I)),C===n.RG&&(Q===n.FLOAT&&(me=n.RG32F),Q===n.HALF_FLOAT&&(me=n.RG16F),Q===n.UNSIGNED_BYTE&&(me=n.RG8)),C===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RG8UI),Q===n.UNSIGNED_SHORT&&(me=n.RG16UI),Q===n.UNSIGNED_INT&&(me=n.RG32UI),Q===n.BYTE&&(me=n.RG8I),Q===n.SHORT&&(me=n.RG16I),Q===n.INT&&(me=n.RG32I)),C===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(me=n.RGB16UI),Q===n.UNSIGNED_INT&&(me=n.RGB32UI),Q===n.BYTE&&(me=n.RGB8I),Q===n.SHORT&&(me=n.RGB16I),Q===n.INT&&(me=n.RGB32I)),C===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),Q===n.UNSIGNED_INT&&(me=n.RGBA32UI),Q===n.BYTE&&(me=n.RGBA8I),Q===n.SHORT&&(me=n.RGBA16I),Q===n.INT&&(me=n.RGBA32I)),C===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),C===n.RGBA){let at=Re?ou:pn.getTransfer(he);Q===n.FLOAT&&(me=n.RGBA32F),Q===n.HALF_FLOAT&&(me=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(me=at===Rn?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(P,C){let Q;return P?C===null||C===Ho||C===jc?Q=n.DEPTH24_STENCIL8:C===dr?Q=n.DEPTH32F_STENCIL8:C===Kc&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ho||C===jc?Q=n.DEPTH_COMPONENT24:C===dr?Q=n.DEPTH_COMPONENT32F:C===Kc&&(Q=n.DEPTH_COMPONENT16),Q}function M(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qi&&P.minFilter!==Vi?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function T(P){let C=P.target;C.removeEventListener("dispose",T),A(C),C.isVideoTexture&&u.delete(C)}function S(P){let C=P.target;C.removeEventListener("dispose",S),w(C)}function A(P){let C=i.get(P);if(C.__webglInit===void 0)return;let Q=P.source,he=f.get(Q);if(he){let Re=he[C.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&b(P),Object.keys(he).length===0&&f.delete(Q)}i.remove(P)}function b(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let Q=P.source,he=f.get(Q);delete he[C.__cacheKey],o.memory.textures--}function w(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let Re=0;Re<C.__webglFramebuffer[he].length;Re++)n.deleteFramebuffer(C.__webglFramebuffer[he][Re]);else n.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)n.deleteFramebuffer(C.__webglFramebuffer[he]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Q=P.textures;for(let he=0,Re=Q.length;he<Re;he++){let me=i.get(Q[he]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(Q[he])}i.remove(P)}let E=0;function I(){E=0}function U(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function z(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function D(P,C){let Q=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let he=P.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(Q,P,C);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+C)}function V(P,C){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){F(Q,P,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+C)}function ne(P,C){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){F(Q,P,C);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+C)}function q(P,C){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){O(Q,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+C)}let ue={[ur]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[ko]:n.MIRRORED_REPEAT},Me={[Qi]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[Jc]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},ie={[f1]:n.NEVER,[v1]:n.ALWAYS,[d1]:n.LESS,[eg]:n.LEQUAL,[p1]:n.EQUAL,[x1]:n.GEQUAL,[m1]:n.GREATER,[g1]:n.NOTEQUAL};function be(P,C){if(C.type===dr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Vi||C.magFilter===Jc||C.magFilter===Oa||C.magFilter===Ks||C.minFilter===Vi||C.minFilter===Jc||C.minFilter===Oa||C.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ue[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ue[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ue[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Me[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Me[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ie[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qi||C.minFilter!==Oa&&C.minFilter!==Ks||C.type===dr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function K(P,C){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",T));let he=C.source,Re=f.get(he);Re===void 0&&(Re={},f.set(he,Re));let me=z(C);if(me!==P.__cacheKey){Re[me]===void 0&&(Re[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),Re[me].usedTimes++;let at=Re[P.__cacheKey];at!==void 0&&(Re[P.__cacheKey].usedTimes--,at.usedTimes===0&&b(C)),P.__cacheKey=me,P.__webglTexture=Re[me].texture}return Q}function pe(P,C,Q){return Math.floor(Math.floor(P/Q)/C)}function W(P,C,Q,he){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Q,he,C.data);else{me.sort((De,Xe)=>De.start-Xe.start);let at=0;for(let De=1;De<me.length;De++){let Xe=me[at],nt=me[De],Je=Xe.start+Xe.count,ze=pe(nt.start,C.width,4),gt=pe(Xe.start,C.width,4);nt.start<=Je+1&&ze===gt&&pe(nt.start+nt.count-1,C.width,4)===ze?Xe.count=Math.max(Xe.count,nt.start+nt.count-Xe.start):(++at,me[at]=nt)}me.length=at+1;let Ge=n.getParameter(n.UNPACK_ROW_LENGTH),st=n.getParameter(n.UNPACK_SKIP_PIXELS),Qe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let De=0,Xe=me.length;De<Xe;De++){let nt=me[De],Je=Math.floor(nt.start/4),ze=Math.ceil(nt.count/4),gt=Je%C.width,B=Math.floor(Je/C.width),Oe=ze,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,gt,B,Oe,Te,Q,he,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,Qe)}}function F(P,C,Q){let he=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=n.TEXTURE_3D);let Re=K(P,C),me=C.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+Q);let at=i.get(me);if(me.version!==at.__version||Re===!0){t.activeTexture(n.TEXTURE0+Q);let Ge=pn.getPrimaries(pn.workingColorSpace),st=C.colorSpace===zs?null:pn.getPrimaries(C.colorSpace),Qe=C.colorSpace===zs||Ge===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let De=x(C.image,!1,s.maxTextureSize);De=vt(C,De);let Xe=r.convert(C.format,C.colorSpace),nt=r.convert(C.type),Je=v(C.internalFormat,Xe,nt,C.colorSpace,C.isVideoTexture);be(he,C);let ze,gt=C.mipmaps,B=C.isVideoTexture!==!0,Oe=at.__version===void 0||Re===!0,Te=me.dataReady,lt=M(C,De);if(C.isDepthTexture)Je=y(C.format===Qc,C.type),Oe&&(B?t.texStorage2D(n.TEXTURE_2D,1,Je,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,Je,De.width,De.height,0,Xe,nt,null));else if(C.isDataTexture)if(gt.length>0){B&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,Je,gt[0].width,gt[0].height);for(let Y=0,te=gt.length;Y<te;Y++)ze=gt[Y],B?Te&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ze.width,ze.height,Xe,nt,ze.data):t.texImage2D(n.TEXTURE_2D,Y,Je,ze.width,ze.height,0,Xe,nt,ze.data);C.generateMipmaps=!1}else B?(Oe&&t.texStorage2D(n.TEXTURE_2D,lt,Je,De.width,De.height),Te&&W(C,De,Xe,nt)):t.texImage2D(n.TEXTURE_2D,0,Je,De.width,De.height,0,Xe,nt,De.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Je,gt[0].width,gt[0].height,De.depth);for(let Y=0,te=gt.length;Y<te;Y++)if(ze=gt[Y],C.format!==ts)if(Xe!==null)if(B){if(Te)if(C.layerUpdates.size>0){let Pe=cg(ze.width,ze.height,C.format,C.type);for(let ht of C.layerUpdates){let pt=ze.data.subarray(ht*Pe/ze.data.BYTES_PER_ELEMENT,(ht+1)*Pe/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ht,ze.width,ze.height,1,Xe,pt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ze.width,ze.height,De.depth,Xe,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Je,ze.width,ze.height,De.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ze.width,ze.height,De.depth,Xe,nt,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Je,ze.width,ze.height,De.depth,0,Xe,nt,ze.data)}else{B&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,Je,gt[0].width,gt[0].height);for(let Y=0,te=gt.length;Y<te;Y++)ze=gt[Y],C.format!==ts?Xe!==null?B?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ze.width,ze.height,Xe,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Je,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Te&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ze.width,ze.height,Xe,nt,ze.data):t.texImage2D(n.TEXTURE_2D,Y,Je,ze.width,ze.height,0,Xe,nt,ze.data)}else if(C.isDataArrayTexture)if(B){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Je,De.width,De.height,De.depth),Te)if(C.layerUpdates.size>0){let Y=cg(De.width,De.height,C.format,C.type);for(let te of C.layerUpdates){let Pe=De.data.subarray(te*Y/De.data.BYTES_PER_ELEMENT,(te+1)*Y/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,De.width,De.height,1,Xe,nt,Pe)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Xe,nt,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,De.width,De.height,De.depth,0,Xe,nt,De.data);else if(C.isData3DTexture)B?(Oe&&t.texStorage3D(n.TEXTURE_3D,lt,Je,De.width,De.height,De.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Xe,nt,De.data)):t.texImage3D(n.TEXTURE_3D,0,Je,De.width,De.height,De.depth,0,Xe,nt,De.data);else if(C.isFramebufferTexture){if(Oe)if(B)t.texStorage2D(n.TEXTURE_2D,lt,Je,De.width,De.height);else{let Y=De.width,te=De.height;for(let Pe=0;Pe<lt;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Je,Y,te,0,Xe,nt,null),Y>>=1,te>>=1}}else if(gt.length>0){if(B&&Oe){let Y=dt(gt[0]);t.texStorage2D(n.TEXTURE_2D,lt,Je,Y.width,Y.height)}for(let Y=0,te=gt.length;Y<te;Y++)ze=gt[Y],B?Te&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Xe,nt,ze):t.texImage2D(n.TEXTURE_2D,Y,Je,Xe,nt,ze);C.generateMipmaps=!1}else if(B){if(Oe){let Y=dt(De);t.texStorage2D(n.TEXTURE_2D,lt,Je,Y.width,Y.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Xe,nt,De)}else t.texImage2D(n.TEXTURE_2D,0,Je,Xe,nt,De);g(C)&&p(he),at.__version=me.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function O(P,C,Q){if(C.image.length!==6)return;let he=K(P,C),Re=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);let me=i.get(Re);if(Re.version!==me.__version||he===!0){t.activeTexture(n.TEXTURE0+Q);let at=pn.getPrimaries(pn.workingColorSpace),Ge=C.colorSpace===zs?null:pn.getPrimaries(C.colorSpace),st=C.colorSpace===zs||at===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Qe=C.isCompressedTexture||C.image[0].isCompressedTexture,De=C.image[0]&&C.image[0].isDataTexture,Xe=[];for(let te=0;te<6;te++)!Qe&&!De?Xe[te]=x(C.image[te],!0,s.maxCubemapSize):Xe[te]=De?C.image[te].image:C.image[te],Xe[te]=vt(C,Xe[te]);let nt=Xe[0],Je=r.convert(C.format,C.colorSpace),ze=r.convert(C.type),gt=v(C.internalFormat,Je,ze,C.colorSpace),B=C.isVideoTexture!==!0,Oe=me.__version===void 0||he===!0,Te=Re.dataReady,lt=M(C,nt);be(n.TEXTURE_CUBE_MAP,C);let Y;if(Qe){B&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,gt,nt.width,nt.height);for(let te=0;te<6;te++){Y=Xe[te].mipmaps;for(let Pe=0;Pe<Y.length;Pe++){let ht=Y[Pe];C.format!==ts?Je!==null?B?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,ht.width,ht.height,Je,ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,gt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,ht.width,ht.height,Je,ze,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,gt,ht.width,ht.height,0,Je,ze,ht.data)}}}else{if(Y=C.mipmaps,B&&Oe){Y.length>0&&lt++;let te=dt(Xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,gt,te.width,te.height)}for(let te=0;te<6;te++)if(De){B?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Xe[te].width,Xe[te].height,Je,ze,Xe[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,gt,Xe[te].width,Xe[te].height,0,Je,ze,Xe[te].data);for(let Pe=0;Pe<Y.length;Pe++){let pt=Y[Pe].image[te].image;B?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,pt.width,pt.height,Je,ze,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,gt,pt.width,pt.height,0,Je,ze,pt.data)}}else{B?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Je,ze,Xe[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,gt,Je,ze,Xe[te]);for(let Pe=0;Pe<Y.length;Pe++){let ht=Y[Pe];B?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,Je,ze,ht.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,gt,Je,ze,ht.image[te])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),me.__version=Re.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function Z(P,C,Q,he,Re,me){let at=r.convert(Q.format,Q.colorSpace),Ge=r.convert(Q.type),st=v(Q.internalFormat,at,Ge,Q.colorSpace),Qe=i.get(C),De=i.get(Q);if(De.__renderTarget=C,!Qe.__hasExternalTextures){let Xe=Math.max(1,C.width>>me),nt=Math.max(1,C.height>>me);Re===n.TEXTURE_3D||Re===n.TEXTURE_2D_ARRAY?t.texImage3D(Re,me,st,Xe,nt,C.depth,0,at,Ge,null):t.texImage2D(Re,me,st,Xe,nt,0,at,Ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ce(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Re,De.__webglTexture,0,Ue(C)):(Re===n.TEXTURE_2D||Re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,Re,De.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(P,C,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let he=C.depthTexture,Re=he&&he.isDepthTexture?he.type:null,me=y(C.stencilBuffer,Re),at=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=Ue(C);Ce(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,me,C.width,C.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,me,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,P)}else{let he=C.textures;for(let Re=0;Re<he.length;Re++){let me=he[Re],at=r.convert(me.format,me.colorSpace),Ge=r.convert(me.type),st=v(me.internalFormat,at,Ge,me.colorSpace),Qe=Ue(C);Q&&Ce(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,st,C.width,C.height):Ce(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,st,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,st,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=i.get(C.depthTexture);he.__renderTarget=C,(!he.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let Re=he.__webglTexture,me=Ue(C);if(C.depthTexture.format===kc)Ce(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Re,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Re,0);else if(C.depthTexture.format===Qc)Ce(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Re,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function Le(P){let C=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){let Re=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",Re)};he.addEventListener("dispose",Re),C.__depthDisposeCallback=Re}C.__boundDepthTexture=he}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let he=P.texture.mipmaps;he&&he.length>0?ve(C.__webglFramebuffer[0],P):ve(C.__webglFramebuffer,P)}else if(Q){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=n.createRenderbuffer(),fe(C.__webglDepthbuffer[he],P,!1);else{let Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,me)}}else{let he=P.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),fe(C.__webglDepthbuffer,P,!1);else{let Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(P,C,Q){let he=i.get(P);C!==void 0&&Z(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Le(P)}function L(P){let C=P.texture,Q=i.get(P),he=i.get(C);P.addEventListener("dispose",S);let Re=P.textures,me=P.isWebGLCubeRenderTarget===!0,at=Re.length>1;if(at||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=C.version,o.memory.textures++),me){Q.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[Ge]=[];for(let st=0;st<C.mipmaps.length;st++)Q.__webglFramebuffer[Ge][st]=n.createFramebuffer()}else Q.__webglFramebuffer[Ge]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ge=0;Ge<C.mipmaps.length;Ge++)Q.__webglFramebuffer[Ge]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(at)for(let Ge=0,st=Re.length;Ge<st;Ge++){let Qe=i.get(Re[Ge]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ce(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ge=0;Ge<Re.length;Ge++){let st=Re[Ge];Q.__webglColorRenderbuffer[Ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ge]);let Qe=r.convert(st.format,st.colorSpace),De=r.convert(st.type),Xe=v(st.internalFormat,Qe,De,st.colorSpace,P.isXRRenderTarget===!0),nt=Ue(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Xe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),be(n.TEXTURE_CUBE_MAP,C);for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let st=0;st<C.mipmaps.length;st++)Z(Q.__webglFramebuffer[Ge][st],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,st);else Z(Q.__webglFramebuffer[Ge],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);g(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(at){for(let Ge=0,st=Re.length;Ge<st;Ge++){let Qe=Re[Ge],De=i.get(Qe),Xe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,De.__webglTexture),be(Xe,Qe),Z(Q.__webglFramebuffer,P,Qe,n.COLOR_ATTACHMENT0+Ge,Xe,0),g(Qe)&&p(Xe)}t.unbindTexture()}else{let Ge=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ge=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ge,he.__webglTexture),be(Ge,C),C.mipmaps&&C.mipmaps.length>0)for(let st=0;st<C.mipmaps.length;st++)Z(Q.__webglFramebuffer[st],P,C,n.COLOR_ATTACHMENT0,Ge,st);else Z(Q.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,Ge,0);g(C)&&p(Ge),t.unbindTexture()}P.depthBuffer&&Le(P)}function ye(P){let C=P.textures;for(let Q=0,he=C.length;Q<he;Q++){let Re=C[Q];if(g(Re)){let me=_(P),at=i.get(Re).__webglTexture;t.bindTexture(me,at),p(me),t.unbindTexture()}}}let _e=[],xe=[];function ae(P){if(P.samples>0){if(Ce(P)===!1){let C=P.textures,Q=P.width,he=P.height,Re=n.COLOR_BUFFER_BIT,me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=i.get(P),Ge=C.length>1;if(Ge)for(let Qe=0;Qe<C.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);let st=P.texture.mipmaps;st&&st.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let Qe=0;Qe<C.length;Qe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Re|=n.STENCIL_BUFFER_BIT)),Ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,at.__webglColorRenderbuffer[Qe]);let De=i.get(C[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,Q,he,0,0,Q,he,Re,n.NEAREST),c===!0&&(_e.length=0,xe.length=0,_e.push(n.COLOR_ATTACHMENT0+Qe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_e.push(me),xe.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ge)for(let Qe=0;Qe<C.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,at.__webglColorRenderbuffer[Qe]);let De=i.get(C[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Ue(P){return Math.min(s.maxSamples,P.samples)}function Ce(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ke(P){let C=o.render.frame;u.get(P)!==C&&(u.set(P,C),P.update())}function vt(P,C){let Q=P.colorSpace,he=P.format,Re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Ea&&Q!==zs&&(pn.getTransfer(Q)===Rn?(he!==ts||Re!==fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=V,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=je,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ce}function $E(n,e){function t(i,s=zs){let r,o=pn.getTransfer(s);if(i===fr)return n.UNSIGNED_BYTE;if(i===td)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$m)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qm)return n.BYTE;if(i===Ym)return n.SHORT;if(i===Kc)return n.UNSIGNED_SHORT;if(i===ed)return n.INT;if(i===Ho)return n.UNSIGNED_INT;if(i===dr)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===Jm)return n.ALPHA;if(i===Km)return n.RGB;if(i===ts)return n.RGBA;if(i===kc)return n.DEPTH_COMPONENT;if(i===Qc)return n.DEPTH_STENCIL;if(i===id)return n.RED;if(i===sd)return n.RED_INTEGER;if(i===jm)return n.RG;if(i===rd)return n.RG_INTEGER;if(i===od)return n.RGBA_INTEGER;if(i===zu||i===ku||i===Ou||i===Bu)if(o===Rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ou)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ku)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ou)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ad||i===cd||i===ld||i===ud)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ad)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ld)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hd||i===fd||i===dd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hd||i===fd)return o===Rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pd||i===md||i===gd||i===xd||i===vd||i===yd||i===_d||i===Md||i===wd||i===bd||i===Sd||i===Td||i===Ad||i===Ed)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===md)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Md)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Td)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ad)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ed)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cd||i===Rd||i===Id)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cd)return o===Rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pd||i===Ld||i===Dd||i===Ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jc?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var JE=`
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

}`,Mg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jn({vertexShader:JE,fragmentShader:KE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wg=class extends Zr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Mg,p={},_=t.getContextAttributes(),v=null,y=null,M=[],T=[],S=new Ye,A=null,b=new ei;b.viewport=new qt;let w=new ei;w.viewport=new qt;let E=[b,w],I=new Gf,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let O=M[F];return O===void 0&&(O=new Wc,M[F]=O),O.getTargetRaySpace()},this.getControllerGrip=function(F){let O=M[F];return O===void 0&&(O=new Wc,M[F]=O),O.getGripSpace()},this.getHand=function(F){let O=M[F];return O===void 0&&(O=new Wc,M[F]=O),O.getHandSpace()};function D(F){let O=T.indexOf(F.inputSource);if(O===-1)return;let Z=M[O];Z!==void 0&&(Z.update(F.inputSource,F.frame,l||o),Z.dispatchEvent({type:F.type,data:F.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ne);for(let F=0;F<M.length;F++){let O=T[F];O!==null&&(T[F]=null,M[F].disconnect(O))}U=null,z=null,g.reset();for(let F in p)delete p[F];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,fe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?Qc:kc,fe=_.stencil?jc:Ho);let Le={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new _s(f.textureWidth,f.textureHeight,{format:ts,type:fr,depthTexture:new Ia(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _s(d.framebufferWidth,d.framebufferHeight,{format:ts,type:fr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(F){for(let O=0;O<F.removed.length;O++){let Z=F.removed[O],fe=T.indexOf(Z);fe>=0&&(T[fe]=null,M[fe].disconnect(Z))}for(let O=0;O<F.added.length;O++){let Z=F.added[O],fe=T.indexOf(Z);if(fe===-1){for(let Le=0;Le<M.length;Le++)if(Le>=T.length){T.push(Z),fe=Le;break}else if(T[Le]===null){T[Le]=Z,fe=Le;break}if(fe===-1)break}let ve=M[fe];ve&&ve.connect(Z)}}let q=new N,ue=new N;function Me(F,O,Z){q.setFromMatrixPosition(O.matrixWorld),ue.setFromMatrixPosition(Z.matrixWorld);let fe=q.distanceTo(ue),ve=O.projectionMatrix.elements,Le=Z.projectionMatrix.elements,je=ve[14]/(ve[10]-1),L=ve[14]/(ve[10]+1),ye=(ve[9]+1)/ve[5],_e=(ve[9]-1)/ve[5],xe=(ve[8]-1)/ve[0],ae=(Le[8]+1)/Le[0],Ue=je*xe,Ce=je*ae,ke=fe/(-xe+ae),vt=ke*-xe;if(O.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(vt),F.translateZ(ke),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ve[10]===-1)F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let dt=je+ke,P=L+ke,C=Ue-vt,Q=Ce+(fe-vt),he=ye*L/P*dt,Re=_e*L/P*dt;F.projectionMatrix.makePerspective(C,Q,he,Re,dt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ie(F,O){O===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(O.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let O=F.near,Z=F.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),I.near=w.near=b.near=O,I.far=w.far=b.far=Z,(U!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far),I.layers.mask=F.layers.mask|6,b.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let fe=F.parent,ve=I.cameras;ie(I,fe);for(let Le=0;Le<ve.length;Le++)ie(ve[Le],fe);ve.length===2?Me(I,b,w):I.projectionMatrix.copy(b.projectionMatrix),be(F,I,fe)};function be(F,O,Z){Z===null?F.matrix.copy(O.matrixWorld):(F.matrix.copy(Z.matrixWorld),F.matrix.invert(),F.matrix.multiply(O.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Bc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(F){return p[F]};let K=null;function pe(F,O){if(u=O.getViewerPose(l||o),m=O,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;Z.length!==I.cameras.length&&(I.cameras.length=0,fe=!0);for(let L=0;L<Z.length;L++){let ye=Z[L],_e=null;if(d!==null)_e=d.getViewport(ye);else{let ae=h.getViewSubImage(f,ye);_e=ae.viewport,L===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let xe=E[L];xe===void 0&&(xe=new ei,xe.layers.enable(L),xe.viewport=new qt,E[L]=xe),xe.matrix.fromArray(ye.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ye.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(_e.x,_e.y,_e.width,_e.height),L===0&&(I.matrix.copy(xe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),fe===!0&&I.cameras.push(xe)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<Z.length;L++){let ye=Z[L].camera;if(ye){let _e=p[ye];_e||(_e=new gu,p[ye]=_e);let xe=h.getCameraImage(ye);_e.sourceTexture=xe}}}}for(let Z=0;Z<M.length;Z++){let fe=T[Z],ve=M[Z];fe!==null&&ve!==void 0&&ve.update(fe,O,l||o)}K&&K(F,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}let W=new K1;W.setAnimationLoop(pe),this.setAnimationLoop=function(F){K=F},this.dispose=function(){}}},Wa=new es,jE=new Ct;function QE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sg(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Wa.copy(y),Wa.x*=-1,Wa.y*=-1,Wa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wa.y*=-1,Wa.z*=-1),g.envMapRotation.value.setFromMatrix4(jE.makeRotationFromEuler(Wa)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",g));let M=v.program;i.updateUBOMapping(_,M);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,w=A.length;b<w;b++){let E=A[b];if(d(E,T,b,M)===!0){let I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],z=0;for(let D=0;D<U.length;D++){let V=U[D],ne=x(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,I+z,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,z),z+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,M){let T=_.value,S=v+"_"+y;if(M[S]===void 0)return typeof T=="number"||typeof T=="boolean"?M[S]=T:M[S]=T.clone(),!0;{let A=M[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return M[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(_){let v=_.uniforms,y=0,M=16;for(let S=0,A=v.length;S<A;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,E=b.length;w<E;w++){let I=b[w],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,D=U.length;z<D;z++){let V=U[z],ne=x(V),q=y%M,ue=q%ne.boundary,Me=q+ue;y+=ue,Me!==0&&M-Me<ne.storage&&(y+=M-Me),I.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=ne.storage}}}let T=y%M;return T>0&&(y+=M-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var il=class{constructor(e={}){let{canvas:t=y1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ro,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Ln;let T=0,S=0,A=null,b=-1,w=null,E=new qt,I=new qt,U=null,z=new rt(0),D=0,V=t.width,ne=t.height,q=1,ue=null,Me=null,ie=new qt(0,0,V,ne),be=new qt(0,0,V,ne),K=!1,pe=new qc,W=!1,F=!1,O=new Ct,Z=new N,fe=new qt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function je(){return A===null?q:1}let L=i;function ye(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Y,!1),L===null){let G="webgl2";if(L=ye(G,R),L===null)throw ye(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let _e,xe,ae,Ue,Ce,ke,vt,dt,P,C,Q,he,Re,me,at,Ge,st,Qe,De,Xe,nt,Je,ze,gt;function B(){_e=new vA(L),_e.init(),Je=new $E(L,_e),xe=new hA(L,_e,e,Je),ae=new YE(L,_e),xe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Ue=new MA(L),Ce=new UE,ke=new ZE(L,_e,ae,Ce,xe,Je,Ue),vt=new dA(y),dt=new xA(y),P=new ES(L),ze=new lA(L,P),C=new yA(L,P,Ue,ze),Q=new bA(L,C,P,Ue),De=new wA(L,xe,ke),Ge=new fA(Ce),he=new DE(y,vt,dt,_e,xe,ze,Ge),Re=new QE(y,Ce),me=new FE,at=new HE(_e),Qe=new cA(y,vt,dt,ae,Q,d,c),st=new XE(y,Q,xe),gt=new e3(L,Ue,xe,ae),Xe=new uA(L,_e,Ue),nt=new _A(L,_e,Ue),Ue.programs=he.programs,y.capabilities=xe,y.extensions=_e,y.properties=Ce,y.renderLists=me,y.shadowMap=st,y.state=ae,y.info=Ue}B();let Oe=new wg(y,L);this.xr=Oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=_e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=_e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(V,ne,!1))},this.getSize=function(R){return R.set(V,ne)},this.setSize=function(R,G,j=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,ne=G,t.width=Math.floor(R*q),t.height=Math.floor(G*q),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(V*q,ne*q).floor()},this.setDrawingBufferSize=function(R,G,j){V=R,ne=G,q=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ie)},this.setViewport=function(R,G,j,$){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,G,j,$),ae.viewport(E.copy(ie).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(be)},this.setScissor=function(R,G,j,$){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,G,j,$),ae.scissor(I.copy(be).multiplyScalar(q).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(R){ae.setScissorTest(K=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){Me=R},this.getClearColor=function(R){return R.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let $=0;if(R){let X=!1;if(A!==null){let de=A.texture.format;X=de===od||de===rd||de===sd}if(X){let de=A.texture.type,ge=de===fr||de===Ho||de===Kc||de===jc||de===td||de===nd,Ae=Qe.getClearColor(),Ee=Qe.getClearAlpha(),We=Ae.r,Ze=Ae.g,et=Ae.b;ge?(m[0]=We,m[1]=Ze,m[2]=et,m[3]=Ee,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=We,x[1]=Ze,x[2]=et,x[3]=Ee,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}G&&($|=L.DEPTH_BUFFER_BIT),j&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),Qe.dispose(),me.dispose(),at.dispose(),Ce.dispose(),vt.dispose(),dt.dispose(),Q.dispose(),ze.dispose(),gt.dispose(),he.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",At),Oe.removeEventListener("sessionend",vn),dn.stop()};function Te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Ue.autoReset,G=st.enabled,j=st.autoUpdate,$=st.needsUpdate,X=st.type;B(),Ue.autoReset=R,st.enabled=G,st.autoUpdate=j,st.needsUpdate=$,st.type=X}function Y(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){let G=R.target;G.removeEventListener("dispose",te),Pe(G)}function Pe(R){ht(R),Ce.remove(R)}function ht(R){let G=Ce.get(R).programs;G!==void 0&&(G.forEach(function(j){he.releaseProgram(j)}),R.isShaderMaterial&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,$,X,de){G===null&&(G=ve);let ge=X.isMesh&&X.matrixWorld.determinant()<0,Ae=k(R,G,j,$,X);ae.setMaterial($,ge);let Ee=j.index,We=1;if($.wireframe===!0){if(Ee=C.getWireframeAttribute(j),Ee===void 0)return;We=2}let Ze=j.drawRange,et=j.attributes.position,Tt=Ze.start*We,bt=(Ze.start+Ze.count)*We;de!==null&&(Tt=Math.max(Tt,de.start*We),bt=Math.min(bt,(de.start+de.count)*We)),Ee!==null?(Tt=Math.max(Tt,0),bt=Math.min(bt,Ee.count)):et!=null&&(Tt=Math.max(Tt,0),bt=Math.min(bt,et.count));let kt=bt-Tt;if(kt<0||kt===1/0)return;ze.setup(X,$,Ae,j,Ee);let zt,Ft=Xe;if(Ee!==null&&(zt=P.get(Ee),Ft=nt,Ft.setIndex(zt)),X.isMesh)$.wireframe===!0?(ae.setLineWidth($.wireframeLinewidth*je()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(X.isLine){let it=$.linewidth;it===void 0&&(it=1),ae.setLineWidth(it*je()),X.isLineSegments?Ft.setMode(L.LINES):X.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else X.isPoints?Ft.setMode(L.POINTS):X.isSprite&&Ft.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Vc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let it=X._multiDrawStarts,Dt=X._multiDrawCounts,Nt=X._multiDrawCount,hn=Ee?P.get(Ee).bytesPerElement:1,xs=Ce.get($).currentProgram.getUniforms();for(let tn=0;tn<Nt;tn++)xs.setValue(L,"_gl_DrawID",tn),Ft.render(it[tn]/hn,Dt[tn])}else if(X.isInstancedMesh)Ft.renderInstances(Tt,kt,X.count);else if(j.isInstancedBufferGeometry){let it=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,it);Ft.renderInstances(Tt,kt,Dt)}else Ft.render(Tt,kt)};function pt(R,G,j){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=hi,R.needsUpdate=!0,tt(R,G,j),R.side=ys,R.needsUpdate=!0,tt(R,G,j),R.side=un):tt(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),p=at.get(j),p.init(G),v.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==j&&R.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let $=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let de=X.material;if(de)if(Array.isArray(de))for(let ge=0;ge<de.length;ge++){let Ae=de[ge];pt(Ae,j,X),$.add(Ae)}else pt(de,j,X),$.add(de)}),p=v.pop(),$},this.compileAsync=function(R,G,j=null){let $=this.compile(R,G,j);return new Promise(X=>{function de(){if($.forEach(function(ge){Ce.get(ge).currentProgram.isReady()&&$.delete(ge)}),$.size===0){X(R);return}setTimeout(de,10)}_e.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Mt=null;function wt(R){Mt&&Mt(R)}function At(){dn.stop()}function vn(){dn.start()}let dn=new K1;dn.setAnimationLoop(wt),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(R){Mt=R,Oe.setAnimationLoop(R),R===null?dn.stop():dn.start()},Oe.addEventListener("sessionstart",At),Oe.addEventListener("sessionend",vn),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(G),G=Oe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,G,A),p=at.get(R,v.length),p.init(G),v.push(p),O.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),pe.setFromProjectionMatrix(O,lr,G.reversedDepth),F=this.localClippingEnabled,W=Ge.init(this.clippingPlanes,F),g=me.get(R,_.length),g.init(),_.push(g),Oe.enabled===!0&&Oe.isPresenting===!0){let de=y.xr.getDepthSensingMesh();de!==null&&H(de,G,-1/0,y.sortObjects)}H(R,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ue,Me),Le=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Le&&Qe.addToRenderList(g,R),this.info.render.frame++,W===!0&&Ge.beginShadows();let j=p.state.shadowsArray;st.render(j,R,G),W===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,X=g.transmissive;if(p.setupLights(),G.isArrayCamera){let de=G.cameras;if(X.length>0)for(let ge=0,Ae=de.length;ge<Ae;ge++){let Ee=de[ge];Se($,X,R,Ee)}Le&&Qe.render(R);for(let ge=0,Ae=de.length;ge<Ae;ge++){let Ee=de[ge];ce(g,R,Ee,Ee.viewport)}}else X.length>0&&Se($,X,R,G),Le&&Qe.render(R),ce(g,R,G);A!==null&&S===0&&(ke.updateMultisampleRenderTarget(A),ke.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,G),ze.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],W===!0&&Ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function H(R,G,j,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||pe.intersectsSprite(R)){$&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(O);let ge=Q.update(R),Ae=R.material;Ae.visible&&g.push(R,ge,Ae,j,fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||pe.intersectsObject(R))){let ge=Q.update(R),Ae=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),fe.copy(ge.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(O)),Array.isArray(Ae)){let Ee=ge.groups;for(let We=0,Ze=Ee.length;We<Ze;We++){let et=Ee[We],Tt=Ae[et.materialIndex];Tt&&Tt.visible&&g.push(R,ge,Tt,j,fe.z,et)}}else Ae.visible&&g.push(R,ge,Ae,j,fe.z,null)}}let de=R.children;for(let ge=0,Ae=de.length;ge<Ae;ge++)H(de[ge],G,j,$)}function ce(R,G,j,$){let X=R.opaque,de=R.transmissive,ge=R.transparent;p.setupLightsView(j),W===!0&&Ge.setGlobalState(y.clippingPlanes,j),$&&ae.viewport(E.copy($)),X.length>0&&Be(X,G,j),de.length>0&&Be(de,G,j),ge.length>0&&Be(ge,G,j),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Se(R,G,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _s(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Go:fr,minFilter:Ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pn.workingColorSpace}));let de=p.state.transmissionRenderTarget[$.id],ge=$.viewport||E;de.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),Ee=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(de),y.getClearColor(z),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Le&&Qe.render(j);let Ze=y.toneMapping;y.toneMapping=ro;let et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),W===!0&&Ge.setGlobalState(y.clippingPlanes,$),Be(R,j,$),ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let bt=0,kt=G.length;bt<kt;bt++){let zt=G[bt],Ft=zt.object,it=zt.geometry,Dt=zt.material,Nt=zt.group;if(Dt.side===un&&Ft.layers.test($.layers)){let hn=Dt.side;Dt.side=hi,Dt.needsUpdate=!0,Ne(Ft,j,$,it,Dt,Nt),Dt.side=hn,Dt.needsUpdate=!0,Tt=!0}}Tt===!0&&(ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de))}y.setRenderTarget(Ae,Ee,We),y.setClearColor(z,D),et!==void 0&&($.viewport=et),y.toneMapping=Ze}function Be(R,G,j){let $=G.isScene===!0?G.overrideMaterial:null;for(let X=0,de=R.length;X<de;X++){let ge=R[X],Ae=ge.object,Ee=ge.geometry,We=ge.group,Ze=ge.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),Ae.layers.test(j.layers)&&Ne(Ae,G,j,Ee,Ze,We)}}function Ne(R,G,j,$,X,de){R.onBeforeRender(y,G,j,$,X,de),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(y,G,j,$,R,de),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=hi,X.needsUpdate=!0,y.renderBufferDirect(j,G,$,X,R,de),X.side=ys,X.needsUpdate=!0,y.renderBufferDirect(j,G,$,X,R,de),X.side=un):y.renderBufferDirect(j,G,$,X,R,de),R.onAfterRender(y,G,j,$,X,de)}function tt(R,G,j){G.isScene!==!0&&(G=ve);let $=Ce.get(R),X=p.state.lights,de=p.state.shadowsArray,ge=X.state.version,Ae=he.getParameters(R,X.state,de,G,j),Ee=he.getProgramCacheKey(Ae),We=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?dt:vt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",te),We=new Map,$.programs=We);let Ze=We.get(Ee);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===ge)return Ke(R,Ae),Ze}else Ae.uniforms=he.getUniforms(R),R.onBeforeCompile(Ae,y),Ze=he.acquireProgram(Ae,Ee),We.set(Ee,Ze),$.uniforms=Ae.uniforms;let et=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=Ge.uniform),Ke(R,Ae),$.needsLights=se(R),$.lightsStateVersion=ge,$.needsLights&&(et.ambientLightColor.value=X.state.ambient,et.lightProbe.value=X.state.probe,et.directionalLights.value=X.state.directional,et.directionalLightShadows.value=X.state.directionalShadow,et.spotLights.value=X.state.spot,et.spotLightShadows.value=X.state.spotShadow,et.rectAreaLights.value=X.state.rectArea,et.ltc_1.value=X.state.rectAreaLTC1,et.ltc_2.value=X.state.rectAreaLTC2,et.pointLights.value=X.state.point,et.pointLightShadows.value=X.state.pointShadow,et.hemisphereLights.value=X.state.hemi,et.directionalShadowMap.value=X.state.directionalShadowMap,et.directionalShadowMatrix.value=X.state.directionalShadowMatrix,et.spotShadowMap.value=X.state.spotShadowMap,et.spotLightMatrix.value=X.state.spotLightMatrix,et.spotLightMap.value=X.state.spotLightMap,et.pointShadowMap.value=X.state.pointShadowMap,et.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Ze,$.uniformsList=null,Ze}function He(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=nl.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Ke(R,G){let j=Ce.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function k(R,G,j,$,X){G.isScene!==!0&&(G=ve),ke.resetTextureUnits();let de=G.fog,ge=$.isMeshStandardMaterial?G.environment:null,Ae=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ea,Ee=($.isMeshStandardMaterial?dt:vt).get($.envMap||ge),We=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ze=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),et=!!j.morphAttributes.position,Tt=!!j.morphAttributes.normal,bt=!!j.morphAttributes.color,kt=ro;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(kt=y.toneMapping);let zt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ft=zt!==void 0?zt.length:0,it=Ce.get($),Dt=p.state.lights;if(W===!0&&(F===!0||R!==w)){let Nn=R===w&&$.id===b;Ge.setState($,R,Nn)}let Nt=!1;$.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Dt.state.version||it.outputColorSpace!==Ae||X.isBatchedMesh&&it.batching===!1||!X.isBatchedMesh&&it.batching===!0||X.isBatchedMesh&&it.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&it.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&it.instancing===!1||!X.isInstancedMesh&&it.instancing===!0||X.isSkinnedMesh&&it.skinning===!1||!X.isSkinnedMesh&&it.skinning===!0||X.isInstancedMesh&&it.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&it.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&it.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&it.instancingMorph===!1&&X.morphTexture!==null||it.envMap!==Ee||$.fog===!0&&it.fog!==de||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ge.numPlanes||it.numIntersection!==Ge.numIntersection)||it.vertexAlphas!==We||it.vertexTangents!==Ze||it.morphTargets!==et||it.morphNormals!==Tt||it.morphColors!==bt||it.toneMapping!==kt||it.morphTargetsCount!==Ft)&&(Nt=!0):(Nt=!0,it.__version=$.version);let hn=it.currentProgram;Nt===!0&&(hn=tt($,G,X));let xs=!1,tn=!1,rs=!1,nn=hn.getUniforms(),ci=it.uniforms;if(ae.useProgram(hn.program)&&(xs=!0,tn=!0,rs=!0),$.id!==b&&(b=$.id,tn=!0),xs||w!==R){ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),nn.setValue(L,"projectionMatrix",R.projectionMatrix),nn.setValue(L,"viewMatrix",R.matrixWorldInverse);let Dn=nn.map.cameraPosition;Dn!==void 0&&Dn.setValue(L,Z.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&nn.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&nn.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,tn=!0,rs=!0)}if(X.isSkinnedMesh){nn.setOptional(L,X,"bindMatrix"),nn.setOptional(L,X,"bindMatrixInverse");let Nn=X.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),nn.setValue(L,"boneTexture",Nn.boneTexture,ke))}X.isBatchedMesh&&(nn.setOptional(L,X,"batchingTexture"),nn.setValue(L,"batchingTexture",X._matricesTexture,ke),nn.setOptional(L,X,"batchingIdTexture"),nn.setValue(L,"batchingIdTexture",X._indirectTexture,ke),nn.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&nn.setValue(L,"batchingColorTexture",X._colorsTexture,ke));let Zn=j.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&De.update(X,j,hn),(tn||it.receiveShadow!==X.receiveShadow)&&(it.receiveShadow=X.receiveShadow,nn.setValue(L,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ci.envMap.value=Ee,ci.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(ci.envMapIntensity.value=G.environmentIntensity),tn&&(nn.setValue(L,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&re(ci,rs),de&&$.fog===!0&&Re.refreshFogUniforms(ci,de),Re.refreshMaterialUniforms(ci,$,q,ne,p.state.transmissionRenderTarget[R.id]),nl.upload(L,He(it),ci,ke)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(nl.upload(L,He(it),ci,ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&nn.setValue(L,"center",X.center),nn.setValue(L,"modelViewMatrix",X.modelViewMatrix),nn.setValue(L,"normalMatrix",X.normalMatrix),nn.setValue(L,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Nn=$.uniformsGroups;for(let Dn=0,vs=Nn.length;Dn<vs;Dn++){let Ni=Nn[Dn];gt.update(Ni,hn),gt.bind(Ni,hn)}}return hn}function re(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function se(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,G,j){let $=Ce.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=G,Ce.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let j=Ce.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let le=L.createFramebuffer();this.setRenderTarget=function(R,G=0,j=0){A=R,T=G,S=j;let $=!0,X=null,de=!1,ge=!1;if(R){let Ee=Ce.get(R);if(Ee.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Ee.__webglFramebuffer===void 0)ke.setupRenderTarget(R);else if(Ee.__hasExternalTextures)ke.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&Ce.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ge=!0);let Ze=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?X=Ze[G][j]:X=Ze[G],de=!0):R.samples>0&&ke.useMultisampledRTT(R)===!1?X=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?X=Ze[j]:X=Ze,E.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else E.copy(ie).multiplyScalar(q).floor(),I.copy(be).multiplyScalar(q).floor(),U=K;if(j!==0&&(X=le),ae.bindFramebuffer(L.FRAMEBUFFER,X)&&$&&ae.drawBuffers(R,X),ae.viewport(E),ae.scissor(I),ae.setScissorTest(U),de){let Ee=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,j)}else if(ge){let Ee=G;for(let We=0;We<R.textures.length;We++){let Ze=Ce.get(R.textures[We]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+We,Ze.__webglTexture,j,Ee)}}else if(R!==null&&j!==0){let Ee=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(R,G,j,$,X,de,ge,Ae=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee){ae.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let We=R.textures[Ae],Ze=We.format,et=We.type;if(!xe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&j>=0&&j<=R.height-X&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(G,j,$,X,Je.convert(Ze),Je.convert(et),de))}finally{let We=A!==null?Ce.get(A).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,$,X,de,ge,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee)if(G>=0&&G<=R.width-$&&j>=0&&j<=R.height-X){ae.bindFramebuffer(L.FRAMEBUFFER,Ee);let We=R.textures[Ae],Ze=We.format,et=We.type;if(!xe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(G,j,$,X,Je.convert(Ze),Je.convert(et),0);let bt=A!==null?Ce.get(A).__webglFramebuffer:null;ae.bindFramebuffer(L.FRAMEBUFFER,bt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _1(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(Tt),L.deleteSync(kt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){let $=Math.pow(2,-j),X=Math.floor(R.image.width*$),de=Math.floor(R.image.height*$),ge=G!==null?G.x:0,Ae=G!==null?G.y:0;ke.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,ge,Ae,X,de),ae.unbindTexture()};let we=L.createFramebuffer(),Ie=L.createFramebuffer();this.copyTextureToTexture=function(R,G,j=null,$=null,X=0,de=null){de===null&&(X!==0?(Vc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=X,X=0):de=0);let ge,Ae,Ee,We,Ze,et,Tt,bt,kt,zt=R.isCompressedTexture?R.mipmaps[de]:R.image;if(j!==null)ge=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,Ze=j.min.y,et=j.isBox3?j.min.z:0;else{let Zn=Math.pow(2,-X);ge=Math.floor(zt.width*Zn),Ae=Math.floor(zt.height*Zn),R.isDataArrayTexture?Ee=zt.depth:R.isData3DTexture?Ee=Math.floor(zt.depth*Zn):Ee=1,We=0,Ze=0,et=0}$!==null?(Tt=$.x,bt=$.y,kt=$.z):(Tt=0,bt=0,kt=0);let Ft=Je.convert(G.format),it=Je.convert(G.type),Dt;G.isData3DTexture?(ke.setTexture3D(G,0),Dt=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ke.setTexture2DArray(G,0),Dt=L.TEXTURE_2D_ARRAY):(ke.setTexture2D(G,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let Nt=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),xs=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,zt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,zt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,We),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,et);let nn=R.isDataArrayTexture||R.isData3DTexture,ci=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Zn=Ce.get(R),Nn=Ce.get(G),Dn=Ce.get(Zn.__renderTarget),vs=Ce.get(Nn.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let Ni=0;Ni<Ee;Ni++)nn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,X,et+Ni),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(G).__webglTexture,de,kt+Ni)),L.blitFramebuffer(We,Ze,ge,Ae,Tt,bt,ge,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ce.has(R)){let Zn=Ce.get(R),Nn=Ce.get(G);ae.bindFramebuffer(L.READ_FRAMEBUFFER,we),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ie);for(let Dn=0;Dn<Ee;Dn++)nn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zn.__webglTexture,X,et+Dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zn.__webglTexture,X),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nn.__webglTexture,de,kt+Dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nn.__webglTexture,de),X!==0?L.blitFramebuffer(We,Ze,ge,Ae,Tt,bt,ge,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(Dt,de,Tt,bt,kt+Dn,We,Ze,ge,Ae):L.copyTexSubImage2D(Dt,de,Tt,bt,We,Ze,ge,Ae);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Dt,de,Tt,bt,kt,ge,Ae,Ee,Ft,it,zt.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,de,Tt,bt,kt,ge,Ae,Ee,Ft,zt.data):L.texSubImage3D(Dt,de,Tt,bt,kt,ge,Ae,Ee,Ft,it,zt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,Tt,bt,ge,Ae,Ft,it,zt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,Tt,bt,zt.width,zt.height,Ft,zt.data):L.texSubImage2D(L.TEXTURE_2D,de,Tt,bt,ge,Ae,Ft,it,zt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,xs),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rs),de===0&&G.generateMipmaps&&L.generateMipmap(Dt),ae.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ke.setTextureCube(R,0):R.isData3DTexture?ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ke.setTexture2DArray(R,0):ke.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,ae.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(e),t.unpackColorSpace=pn._getUnpackColorSpace()}};var ny={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},oo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Cg(e)}),this.register(function(e){return new Rg(e)}),this.register(function(e){return new Dg(e)}),this.register(function(e){return new Ug(e)}),this.register(function(e){return new Ng(e)}),this.register(function(e){return new Fg(e)}),this.register(function(e){return new Ig(e)}),this.register(function(e){return new Pg(e)}),this.register(function(e){return new Lg(e)}),this.register(function(e){return new zg(e)}),this.register(function(e){return new kg(e)}),this.register(function(e){return new Og(e)}),this.register(function(e){return new Bg(e)}),this.register(function(e){return new Vg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Eg,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Tg="KHR_mesh_quantization",ks={};ks[Qi]=sn.NEAREST;ks[Qf]=sn.NEAREST_MIPMAP_NEAREST;ks[Oa]=sn.NEAREST_MIPMAP_LINEAR;ks[Vi]=sn.LINEAR;ks[Jc]=sn.LINEAR_MIPMAP_NEAREST;ks[Ks]=sn.LINEAR_MIPMAP_LINEAR;ks[br]=sn.CLAMP_TO_EDGE;ks[ur]=sn.REPEAT;ks[ko]=sn.MIRRORED_REPEAT;var iy={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},t3=new rt,sy=12,n3=1179937895,i3=2,ry=8,s3=1313821514,r3=5130562;function Hu(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function o3(n){return new TextEncoder().encode(n).buffer}function a3(n){return Hu(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function c3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Va.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function ay(n){return Math.ceil(n/4)*4}function Ag(n,e=0){let t=ay(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function oy(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function l3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Eg=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Ag(f.result),m=new DataView(new ArrayBuffer(ry));m.setUint32(0,d.byteLength,!0),m.setUint32(4,r3,!0);let x=Ag(o3(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(ry));g.setUint32(0,x.byteLength,!0),g.setUint32(4,s3,!0);let p=new ArrayBuffer(sy),_=new DataView(p);_.setUint32(0,n3,!0),_.setUint32(4,i3,!0);let v=sy+g.byteLength+x.byteLength+m.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,g,x,m,d],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(y),M.onloadend=function(){t(M.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===Ln?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ra&&(e=await this.decompressTextureAsync(e)),t instanceof Ra&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=oy();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),m=l.getImageData(0,0,o,a).data;for(let x=2;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),m=l.getImageData(0,0,o,a).data;for(let x=1;x<m.length;x+=4)u.data[x]=d(m[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Oo(c),f.colorSpace=zs,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case sn.BYTE:case sn.UNSIGNED_BYTE:a=1;break;case sn.SHORT:case sn.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===sn.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=ay(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let m=i;m<i+s;m++){for(let x=0;x<e.itemSize;x++){let g;e.itemSize>4?g=e.array[m*e.itemSize+x]:(x===0?g=e.getX(m):x===1?g=e.getY(m):x===2?g=e.getZ(m):x===3&&(g=e.getW(m)),e.normalized===!0&&(g=Va.normalize(g,e.array))),t===sn.FLOAT?u.setFloat32(h,g,!0):t===sn.INT?u.setInt32(h,g,!0):t===sn.UNSIGNED_INT?u.setUint32(h,g,!0):t===sn.SHORT?u.setInt16(h,g,!0):t===sn.UNSIGNED_SHORT?u.setUint16(h,g,!0):t===sn.BYTE?u.setInt8(h,g):t===sn.UNSIGNED_BYTE&&u.setUint8(h,g),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===sn.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Ag(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=sn.FLOAT;else if(e.array.constructor===Int32Array)a=sn.INT;else if(e.array.constructor===Uint32Array)a=sn.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=sn.SHORT;else if(e.array.constructor===Uint16Array)a=sn.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=sn.BYTE;else if(e.array.constructor===Uint8Array)a=sn.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=c3(e,i,s),l;t!==void 0&&(l=e===t.index?sn.ELEMENT_ARRAY_BUFFER:sn.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=oy();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let m=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(m.translate(0,d.height),m.scale(1,-1)),e.data!==void 0){t!==ts&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let g=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<g.length;p+=4)g[p+0]=e.data[p+0],g[p+1]=e.data[p+1],g[p+2]=e.data[p+2],g[p+3]=e.data[p+3];m.putImageData(new ImageData(g,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)m.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(l3(d,s).then(g=>r.processBufferViewImage(g)).then(g=>{f.bufferView=g})):f.uri=Hc.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:ks[e.magFilter],minFilter:ks[e.minFilter],wrapS:ks[e.wrapS],wrapT:ks[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ra&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Hu(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===un&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,M=e.material.length;y<M;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=sn.LINES:e.isLineLoop?a=sn.LINE_LOOP:e.isLine?a=sn.LINE_STRIP:e.isPoints?a=sn.POINTS:a=e.material.wireframe?sn.LINES:sn.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let m=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let M=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(M))){l[y]=t.attributes.get(this.getUID(M));continue}m=null;let S=M.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=new Xt(new Uint16Array(S),M.itemSize,M.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),m=oo.Utils.toFloat32BufferAttribute(M));let A=this.processAccessor(m||M,o);A!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,M),l[y]=A,t.attributes.set(this.getUID(M),A))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],M=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let A={},b=!1;for(let w in o.morphAttributes){if(w!=="position"&&w!=="normal"){b||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),b=!0);continue}let E=o.morphAttributes[w][S],I=w.toUpperCase(),U=o.attributes[w];if(t.attributes.has(this.getUID(E,!0))){A[I]=t.attributes.get(this.getUID(E,!0));continue}let z=E.clone();if(!o.morphTargetsRelative)for(let D=0,V=E.count;D<V;D++)for(let ne=0;ne<E.itemSize;ne++)ne===0&&z.setX(D,E.getX(D)-U.getX(D)),ne===1&&z.setY(D,E.getY(D)-U.getY(D)),ne===2&&z.setZ(D,E.getZ(D)-U.getZ(D)),ne===3&&z.setW(D,E.getW(D)-U.getW(D));A[I]=this.processAccessor(z,o),t.attributes.set(this.getUID(U,!0),A[I])}h.push(A),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&M.push(T[S])}c.weights=y,M.length>0&&(c.extras={},c.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let g=!1;if(x&&o.index===null){let y=[];for(let M=0,T=o.attributes.position.count;M<T;M++)y[M]=M;o.setIndex(y),g=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,M=_.length;y<M;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let A=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(A+=":"+_[y].start+":"+_[y].count),t.attributes.has(A)?T.indices=t.attributes.get(A):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(A,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}g===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Tg])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];ny[s]&&ny[s].includes(i)&&(this.extensionsUsed[Tg]=!0,this.extensionsRequired[Tg]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Va.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=oo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=An.parseTrackName(u.name),f=An.findNode(t,h.nodeName),d=iy[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let m=1,x=u.values.length/u.times.length;d===iy.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let g;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",x/=3):u.getInterpolation()===Aa?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new Xt(u.times,m)),output:this.processAccessor(new Xt(u.values,x)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Ct;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Xt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Hu(a,[0,0,0,1])||(r.rotation=a),Hu(c,[0,0,0])||(r.translation=c),Hu(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),a3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ls;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof ls?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Cg=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Rg=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Ig=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Pg=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Lg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Dg=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ug=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ng=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Fg=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(t3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},zg=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},kg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Og=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bg=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Vg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new Ct,l=new N,u=new kn,h=new N;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new Xt(r,3)),ROTATION:i.processAccessor(new Xt(o,4)),SCALE:i.processAccessor(new Xt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};oo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=An.parseTrackName(o.name),c=An.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Oc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let m=0;m<h.times.length;m++)d[m*l+u]=h.values[m];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let m=this.insertKeyframe(h,o.times[d]);h.values[m*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new Xt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var Gi=Uint8Array,Os=Uint16Array,Yg=Int32Array,Zg=new Gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$g=new Gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cy=new Gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),py=function(n,e){for(var t=new Os(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Yg(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},my=py(Zg,2),u3=my.b,Gg=my.r;u3[28]=258,Gg[258]=28;var gy=py($g,0),iL=gy.b,ly=gy.r,Wg=new Os(32768);for(Sn=0;Sn<32768;++Sn)ao=(Sn&43690)>>1|(Sn&21845)<<1,ao=(ao&52428)>>2|(ao&13107)<<2,ao=(ao&61680)>>4|(ao&3855)<<4,Wg[Sn]=((ao&65280)>>8|(ao&255)<<8)>>1;var ao,Sn,Xu=(function(n,e,t){for(var i=n.length,s=0,r=new Os(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new Os(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Os(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Wg[h]>>c]=l}else for(a=new Os(i),s=0;s<i;++s)n[s]&&(a[s]=Wg[o[n[s]-1]++]>>15-n[s]);return a}),Ya=new Gi(288);for(Sn=0;Sn<144;++Sn)Ya[Sn]=8;var Sn;for(Sn=144;Sn<256;++Sn)Ya[Sn]=9;var Sn;for(Sn=256;Sn<280;++Sn)Ya[Sn]=7;var Sn;for(Sn=280;Sn<288;++Sn)Ya[Sn]=8;var Sn,Vd=new Gi(32);for(Sn=0;Sn<32;++Sn)Vd[Sn]=5;var Sn,h3=Xu(Ya,9,0);var f3=Xu(Vd,5,0);var xy=function(n){return(n+7)/8|0},vy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Gi(n.subarray(e,t))};var d3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hd=function(n,e,t){var i=new Error(e||d3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Hd),!t)throw i;return i};var co=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Gu=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Hg=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:_y,l:0};if(s==1){var o=new Gi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(M,T){return M.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new Os(f+1),m=Xg(t[u-1],d,0);if(m>e){var i=0,x=0,g=m-e,p=1<<g;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<m-d[_]),d[_]=e;else break}for(x>>=g;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}m=e}return{t:new Gi(d),l:m}},Xg=function(n,e,t){return n.s==-1?Math.max(Xg(n.l,e,t+1),Xg(n.r,e,t+1)):e[n.s]=t},uy=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Os(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Wu=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},yy=function(n,e,t){var i=t.length,s=xy(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},hy=function(n,e,t,i,s,r,o,a,c,l,u){co(e,u++,t),++s[256];for(var h=Hg(s,15),f=h.t,d=h.l,m=Hg(r,15),x=m.t,g=m.l,p=uy(f),_=p.c,v=p.n,y=uy(x),M=y.c,T=y.n,S=new Os(19),A=0;A<_.length;++A)++S[_[A]&31];for(var A=0;A<M.length;++A)++S[M[A]&31];for(var b=Hg(S,7),w=b.t,E=b.l,I=19;I>4&&!w[cy[I-1]];--I);var U=l+5<<3,z=Wu(s,Ya)+Wu(r,Vd)+o,D=Wu(s,f)+Wu(r,x)+o+14+3*I+Wu(S,w)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&U<=z&&U<=D)return yy(e,u,n.subarray(c,c+l));var V,ne,q,ue;if(co(e,u,1+(D<z)),u+=2,D<z){V=Xu(f,d,0),ne=f,q=Xu(x,g,0),ue=x;var Me=Xu(w,E,0);co(e,u,v-257),co(e,u+5,T-1),co(e,u+10,I-4),u+=14;for(var A=0;A<I;++A)co(e,u+3*A,w[cy[A]]);u+=3*I;for(var ie=[_,M],be=0;be<2;++be)for(var K=ie[be],A=0;A<K.length;++A){var pe=K[A]&31;co(e,u,Me[pe]),u+=w[pe],pe>15&&(co(e,u,K[A]>>5&127),u+=K[A]>>12)}}else V=h3,ne=Ya,q=f3,ue=Vd;for(var A=0;A<a;++A){var W=i[A];if(W>255){var pe=W>>18&31;Gu(e,u,V[pe+257]),u+=ne[pe+257],pe>7&&(co(e,u,W>>23&31),u+=Zg[pe]);var F=W&31;Gu(e,u,q[F]),u+=ue[F],F>3&&(Gu(e,u,W>>5&8191),u+=$g[F])}else Gu(e,u,V[W]),u+=ne[W]}return Gu(e,u,V[256]),u+ne[256]},p3=new Yg([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_y=new Gi(0),m3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new Gi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=p3[e-1],f=h>>13,d=h&8191,m=(1<<t)-1,x=r.p||new Os(32768),g=r.h||new Os(m+1),p=Math.ceil(t/3),_=2*p,v=function(ye){return(n[ye]^n[ye+1]<<p^n[ye+2]<<_)&m},y=new Yg(25e3),M=new Os(288),T=new Os(32),S=0,A=0,b=r.i||0,w=0,E=r.w||0,I=0;b+2<o;++b){var U=v(b),z=b&32767,D=g[U];if(x[z]=D,g[U]=z,E<=b){var V=o-b;if((S>7e3||w>24576)&&(V>423||!l)){u=hy(n,c,0,y,M,T,A,w,I,b-I,u),w=S=A=0,I=b;for(var ne=0;ne<286;++ne)M[ne]=0;for(var ne=0;ne<30;++ne)T[ne]=0}var q=2,ue=0,Me=d,ie=z-D&32767;if(V>2&&U==v(b-ie))for(var be=Math.min(f,V)-1,K=Math.min(32767,b),pe=Math.min(258,V);ie<=K&&--Me&&z!=D;){if(n[b+q]==n[b+q-ie]){for(var W=0;W<pe&&n[b+W]==n[b+W-ie];++W);if(W>q){if(q=W,ue=ie,W>be)break;for(var F=Math.min(ie,W-2),O=0,ne=0;ne<F;++ne){var Z=b-ie+ne&32767,fe=x[Z],ve=Z-fe&32767;ve>O&&(O=ve,D=Z)}}}z=D,D=x[z],ie+=z-D&32767}if(ue){y[w++]=268435456|Gg[q]<<18|ly[ue];var Le=Gg[q]&31,je=ly[ue]&31;A+=Zg[Le]+$g[je],++M[257+Le],++T[je],E=b+q,++S}else y[w++]=n[b],++M[n[b]]}}for(b=Math.max(b,E);b<o;++b)y[w++]=n[b],++M[n[b]];u=hy(n,c,l,y,M,T,A,w,I,b-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=g,r.p=x,r.i=b,r.w=E)}else{for(var b=r.w||0;b<o+l;b+=65535){var L=b+65535;L>=o&&(c[u/8|0]=l,L=o),u=yy(c,u+1,n.subarray(b,L))}r.i=o}return vy(a,0,i+xy(u)+s)},g3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),x3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=g3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var v3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new Gi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return m3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},My=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Hi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function y3(n,e){return v3(n,e||{},0,0)}var wy=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=My(i,r[1]),r=r[0]),r instanceof Gi?t[o]=[r,a]:(t[o+="/"]=[new Gi(0),a],wy(r,o,t,i))}},fy=typeof TextEncoder<"u"&&new TextEncoder,_3=typeof TextDecoder<"u"&&new TextDecoder,M3=0;try{_3.decode(_y,{stream:!0}),M3=1}catch{}function qu(n,e){if(e){for(var t=new Gi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(fy)return fy.encode(n);for(var s=n.length,r=new Gi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new Gi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return vy(r,0,o)}var qg=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Hd(9),e+=i+4}return e},dy=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=qg(l);Hi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Hd(10),Hi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Hi(n,e,t.crc),Hi(n,e+4,r<0?-r-2:r),Hi(n,e+8,t.size)),Hi(n,e+12,c),Hi(n,e+14,h),e+=16,o!=null&&(Hi(n,e,u),Hi(n,e+6,t.attrs),Hi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var m in l){var x=l[m],g=x.length;Hi(n,e,+m),Hi(n,e+2,g),n.set(x,e+4),e+=4+g}return u&&(n.set(a,e),e+=u),e},w3=function(n,e,t,i,s){Hi(n,e,101010256),Hi(n,e+8,t),Hi(n,e+10,t),Hi(n,e+12,i),Hi(n,e+16,s)};function by(n,e){e||(e={});var t={},i=[];wy(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=qu(o),f=h.length,d=l.comment,m=d&&qu(d),x=m&&m.length,g=qg(l.extra);f>65535&&Hd(11);var p=u?y3(c,l):c,_=p.length,v=x3();v.p(c),i.push(My(l,{size:c.length,crc:v.d(),c:p,f:h,m,u:f!=o.length||m&&d.length!=x,o:s,compression:u})),s+=30+f+g+_,r+=76+2*(f+g)+(x||0)+_}for(var y=new Gi(r+22),M=s,T=r-s,S=0;S<i.length;++S){var h=i[S];dy(y,h.o,h,h.f,h.u,h.c.length);var A=30+h.f.length+qg(h.extra);y.set(h.c,h.o+A),dy(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+A+(h.m?h.m.length:0)}return w3(y,s,i.length,T,M),y}var hs=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(m=>{d.push(`${t}		${m}`)}),d.push(`${t}	}`),d.join(`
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

`+d.toString(),s[r]=qu(u),u=null;for(let x in f){let g=f[x];if(g.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");g=await this.textureUtils.decompress(g)}let p=b3(g.image,g.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let m=0;for(let x in s){let g=s[x],p=34+x.length;m+=p;let _=m&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[g,{extra:{12345:y}}]}m=g.length}return by(s,{level:0})}};function Ay(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function b3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var bs=7;function Ey(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Cy(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=T3(u);s[f]=qu(Ey()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=S3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=D3(c,i):l=Ry(c,i);l&&(e.addChild(l),Cy(c,l,t,i,s,r))}}function Ry(n,e){let t=Ay(n,e),i=Iy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function S3(n,e,t,i){let s=Ry(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function Iy(n){let e=n.elements;return`( ${Gd(e,0)}, ${Gd(e,4)}, ${Gd(e,8)}, ${Gd(e,12)} )`}function Gd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function T3(n){let e=new hs("Geometry"),t=A3(n);return e.addChild(t),e}function A3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new hs(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${E3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${C3(n)}]`),s.addProperty(`normal3f[] normals = [${Jg(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${Jg(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${R3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${Jg(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function E3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function C3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function Jg(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(bs)}, ${r.toPrecision(bs)}, ${o.toPrecision(bs)})`)}return t.join(", ")}function R3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(bs)}, ${1-s.toPrecision(bs)})`)}return e.join(", ")}function I3(n,e,t=!1){let i=new hs("Materials");for(let s in n){let r=n[s];i.addChild(P3(r,e,t))}return i}function P3(n,e,t=!1){let i=new hs(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),m=o.rotation,x=Math.sin(m),g=Math.cos(m);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=g-1):(d.x+=x*f.x,d.y+=(1-g)*f.y);let p=new hs(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new hs(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(m*(180/Math.PI)).toFixed(bs)}`),_.addProperty(`float2 inputs:scale = ${Ty(f)}`),_.addProperty(`float2 inputs:translation = ${Ty(d)}`),_.addProperty("float2 outputs:result");let v=new hs(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${L3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===zs?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===un&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new hs("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${Sy(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new rt(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${Sy(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new rt(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new rt(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new rt(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new rt(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new rt(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function Sy(n){return`(${n.r}, ${n.g}, ${n.b})`}function L3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Ty(n){return`(${n.x}, ${n.y})`}function D3(n,e){let t=Ay(n,e),i=Iy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(bs)}, ${n.far.toPrecision(bs)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(bs):a=n.getFilmWidth().toPrecision(bs),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(bs):c=n.getFilmHeight().toPrecision(bs),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(bs);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(bs);s.addProperty(`float focusDistance = ${u}`)}return s}function Yu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new En,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Py(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=Py(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Py(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Xt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var lo=Object.freeze({width:210,height:297,caliper:.175}),Ly=lo.width/lo.height,Dy=2.8,Za=Dy*Ly,mn=2/Ly,Uy=lo.caliper*Dy/lo.height,Xo=lo.caliper*2/lo.width,Ar=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function Ny(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let g=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+g*l;i[x]=i[x-1]+Math.sqrt(g*g*c*c+p*p)}let m=Za/i[n];o[h]=f;for(let x=1,g=1;x<=n;x++){let p=x*i[n]/n;for(;g<n&&i[g]<p;)g++;let _=(p-i[g-1])/(i[g]-i[g-1]);o[h+x]=f+m*(r(h+g-1)*(1-_)+r(h+g)*_-f),a[h+x]=d+m*(s[g-1]*(1-_)+s[g]*_-d)}}}}function U3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(mn*.5))**4}function $a(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+U3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/mn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function Ja(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var Fy=new WeakMap;function N3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=Fy.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];Fy.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function zy(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new Ot(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new hr,c=[],l=mn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let m=e[d];if(!m.visible)continue;let{matrixWorld:x,scale:g,material:p}=m,_=p.uniforms,v=_.cloth.value,y=p.transparent?m.renderOrder:0;if(f&&y<f.order)continue;let M=_.flexure?.value,T=(M?Math.abs(M.x)+Math.max(Math.abs(M.y),Math.abs(M.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(g.x,l*g.y,(T+.002)*g.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){$a(m.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),Ja(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||N3(t[d],S.uv)&&(f={object:m,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function F3(n){let e=n.map(({pts:i,r:s})=>{let r=new us(i.map(o=>new N(...o)),!1,"catmullrom",.5);return new Kr(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=Yu(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function z3(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new En;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new Xt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,M)=>v.copyAt(M,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,m]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(m[1]-f[1])<(d[1]-f[1])*(m[0]-f[0]),g=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?g.push(v,y,v+1,y,y+1,v+1):g.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(g),l}function ky(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function k3(n){let e=n.attributes.normal,t=new N;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function O3(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Ns(t);return r.colorSpace=Ln,r.userData.poseOnly=!0,r}function Xd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?F3(l):c?z3(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let M=u.index.array;u.setIndex(Array.from(t?M.slice(y.start,y.start+y.count):M.slice(0,y.start)))}$a(h,h,f,v,t),u.computeVertexNormals()}r.side===hi&&ky(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,m=t?O3(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new rt(a?e.thread:16777215),g=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);g&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new fn({color:x,side:r.side===un&&!l?un:ys,roughness:r.roughness??.79,metalness:g&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&m?.image&&!m.isDataTexture&&m.image.width>1&&m.image.height>1&&(p.map=m);let _=new Ot(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&Ja(h,d.cloth?.value)&&u.computeVertexNormals(),k3(u),_}function Oy(n,e,t){let i=new yn;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=Xd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(Xd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new Ms().setFromObject(i,!0),o=r.getCenter(new N);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function By(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function Vy(n,e){let t=new ls;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==un)continue;let a=o.geometry,c=ky(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=Yu([a,c]),o.material.side=ys,a.dispose(),c.dispose()}let r=await new Wd().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new oo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{By(n)}}var Zu;function Kg(){Zu?.()}function Hy(n,e){Kg();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,Zu===o&&(Zu=null),window.removeEventListener("pagehide",o),s.remove(),By(n))};Zu=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(Zu=null,s.remove(),c=new il({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let m=new ls,x=new ei(60,1,.01,25),g=new yn;g.add(n),g.visible=!1,g.matrixAutoUpdate=!1,u=new Ot(new Eu(.055,.067,46).rotateX(-Math.PI/2),new Ca({color:16733490,side:un})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new io(16776180,2.1);p.position.set(1,2,-1),m.add(g,u,p,new Na(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(g.matrix.copy(u.matrix),g.matrixWorldNeedsUpdate=!0,g.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(m,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var Wy=(n,e,t)=>n+(e-n)*t,Gy=(n,e,t)=>"#"+new rt(n).lerp(new rt(e),t).getHexString();function Xy(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?Gy(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?Gy(c,e.tint,e.environment):s.color},u=e.scatter>=0?Wy(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function qy(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=_i[n.paper],h=_i[e?.paper]||u,f=e?.material||0,d=(g,p)=>Wy(g,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new rt(h.color),f);for(let g of o)g.map?.userData.leaf?.paper||(g.color.copy(s.value),g.userData.sheetStock.value.copy(r.value),g.bumpScale=16e-5*r.value.z);for(let g of a)g.color.copy(s.value).multiplyScalar(.978);for(let g of c)g.color.set(n.binding);let m=e?.finish&&e.finish!==l.finish,x=m&&f>=.5?e.finish:l.finish;i.value.x=Object.keys(Vh).indexOf(x),i.value.y=l.strength/100*(m?Math.abs(1-2*f):1)}function Yy(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,Ve((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new N(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new N(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function B3(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((g,[,p])=>g+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(g,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(g=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,M=Math.sin(v)*g,T=e*(o-t)+y*t,S=g*(a-t)+M*t;return{x:T,y:S,nx:y,ny:M,d:y*T+M*S}})),f=n.index?.array||u.map((g,p)=>p),d=[];for(let g=0;g<f.length;g+=3){let p=[u[f[g]],u[f[g+1]],u[f[g+2]]];for(let _ of h)for(let{nx:v,ny:y,d:M}of _){if(!p.length)break;let T=A=>v*A[0]+y*A[1]-M;if(p.every(A=>T(A)<1e-7))continue;let S=[];for(let A=0;A<p.length;A++){let b=p[A],w=p[(A+1)%p.length],E=T(b),I=T(w);E<=0&&S.push(b),E>0!=I>0&&S.push(b.map((U,z)=>U+(w[z]-U)*E/(E-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let g=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(g(v,s.z),g(y,s.z),g(v,r.z),g(v,r.z),g(y,s.z),g(y,r.z))}}if(!d.length||d[0].length!==l)return n;let m=new En,x=0;for(let[g,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];m.setAttribute(g,new Xt(_,p.itemSize)),x+=p.itemSize}return m.normalizeNormals(),m}function Zy(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?B3(o,r.userData.board||1,c,a):o,s.r=c)}}}function qd(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function Yd(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=qd(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var $u=class n extends Ot{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ei;let i=this,s=t.color!==void 0?new rt(t.color):new rt(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ji,h=new N,f=new N,d=new N,m=new Ct,x=new N(0,0,-1),g=new qt,p=new N,_=new N,v=new qt,y=new Ct,M=this.camera,T=new _s(r,o,{samples:l,type:Go}),S=new jn({name:c.name!==void 0?c.name:"unspecified",uniforms:Nd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(A,b,w){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),m.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(m),M.up.reflect(h),M.lookAt(_),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(M.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=M.projectionMatrix;v.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(v)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-a,I.elements[14]=g.w,i.visible=!1;let U=A.getRenderTarget(),z=A.xr.enabled,D=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(b,M),A.xr.enabled=z,A.shadowMap.autoUpdate=D,A.setRenderTarget(U);let V=w.viewport;V!==void 0&&A.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};$u.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ju=new N;function js(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ju.copy(e),Ju[i]=0,Ju.normalize();let l=.5*o/(o+a),u=1-Ju.angleTo(n)/c;return Math.sign(Ju[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Er=class n extends Ei{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new N,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=js(x,l,"z","y",r,i),d[_+1]=1-js(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-js(x,l,"z","y",r,i),d[_+1]=1-js(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-js(x,l,"x","z",r,e),d[_+1]=js(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-js(x,l,"x","z",r,e),d[_+1]=1-js(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-js(x,l,"x","y",r,e),d[_+1]=1-js(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=js(x,l,"x","y",r,e),d[_+1]=1-js(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var $y=`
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
`;function Qy(){return{skyInfo:{value:new qt(0,1,1,1)},skyTop:{value:new rt},skyFoot:{value:new rt},skyPhoto:{value:null},roomLight:{value:new qt},edgeA:{value:new rt},edgeB:{value:new rt},edgeArt:{value:null},edgeStyle:{value:0}}}function V3(n){let e=new $u(new bn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function H3(n){let e=new fn({roughness:.65}),t=new fn({roughness:.8}),i=new fn({roughness:.63}),s=new fn({roughness:.79}),r=[[new Er(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Er(1.991,2.81,.131,2,.009),t,.043,0,.09],[new bn(2.026,2.853),i,.008,0,.1805],[new bn(.171,2.827),s,-1.035,0,.0895]],o=new Ai,a=r.map(([c,l,u,h,f],d)=>{let m=new pu(c,l,84);m.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],m.frustumCulled=!1,m.castShadow=d===0,m.receiveShadow=!0,n.add(m);let x=new Ct().compose(new N(u,h,f),new kn().setFromEuler(new es(0,d===3?-Math.PI/2:0,0)),new N(1,1,1));return{mesh:m,local:x}});return(c,l,u,h,f,d,m,x)=>{let g=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let M=0;M<y;M++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,m+d*M),o.rotation.set(0,0,.046*Math.sin(M*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:A,local:b}of a)A.setMatrixAt(g,new Ct().multiplyMatrices(o.matrix,b));g++}}for(let{mesh:p}of a)p.visible=!!g,p.count=g,p.instanceMatrix.needsUpdate=!0}}function e_(n,e,t,i,s){let r=new Ot(new bn(2,2),new jn({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:$y+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new yn;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new yn;o.add(a);let c=H3(a),l=new fn({roughness:.64}),u=new Ot(new Pa(1,1,1,96),l),h=new Ot(new Er(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let g of[u,h])g.castShadow=!0,g.receiveShadow=!0,o.add(g);let f,d=0,m="",x;return{step(g,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,g)*.001,!0)},prepare(g,p,_,v,y,M,T,S,A){let b=g.design,w=b.stage,E=b.build,I=p("backdrop"),U=I?.image,z=A??d,{width:D,height:V}=s.domElement,ne=w.sky==="photo"&&!I?"color":w.sky,q=Object.keys(Hh).indexOf(w.ground),ue=ne!=="stock"||q>0||w.mount!=="none"||w.copies>1||w.stack>1||!!w.float||w.window!=="none";r.visible=!S&&(ne!=="stock"||w.ground==="white"),i.skyTop.value.set(ne==="stock"?"#ffffff":w.color),i.skyFoot.value.set(w.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(Kp).indexOf(ne),U?D*U.height/V/U.width:1,D,V);let Me=w.float*.011,ie=v*(w.stack-1),be=w.mount==="none"?0:w.height*.01,K=Me*(1+.166*Math.sin(z*1.41)),pe=ie+be;i.roomLight.value.set(["none","panes","blinds"].indexOf(w.window),z*w.drift*.013,q,Math.min(1,pe*4+K*3)),i.edgeA.value.set(E.ink),i.edgeB.value.set(E.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=E.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(E.edge);let W=y?1.06:2.08,F=(W+Math.ceil((w.copies-1)/2)*2.35)*t.x,O=[y,w.copies,w.stack,v,g.binding,E.ink,E.edge,b.media.spine,!!p("spine")].join("|");(m!==O||_!==x)&&(c(g,b,t,_,p,v,-ie,W),m=O,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-pe,o.visible=!M,h.visible=w.mount==="block"||w.mount==="plate",u.visible=w.mount==="disc",h.scale.set(F+.49,t.y*1.88,be);let Z=Math.hypot(F,t.y*1.62)+.27;u.scale.set(Z,be,Z),h.position.z=u.position.z=-ie-be*.5-.003,l.color.set(w.standColor),l.transparent!==(w.mount==="plate")&&(l.transparent=w.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let fe=!S&&!M&&w.ground!=="none"&&(!T||ue),ve=fe&&["glass","steel","mirror"].includes(w.ground)&&w.reflection>0;return ve&&!f&&(f=V3(n)),f&&(f.visible=ve,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=w.reflection*.01*(w.ground==="mirror"?1:w.ground==="glass"?.52:.29)),{visible:fe,custom:ue,lifted:K,shift:pe,at:z,pitch:Me*.073*Math.cos(z*1.23),yaw:Me*.08*Math.sin(z*.92),scale:w.copies>1?Math.max(1,F/W*.92):1+Math.min(.6,(pe+Me)*.215)}},orient(g){f&&(f.visible=f.visible&&g)}}}function t_(n){let e=new ls,t=new Fa(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new Ye},px:{value:new Ye},invertPV:{value:new Ct},oldPV:{value:new Ct}},a=new jn({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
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
 }`});e.add(new Ot(new bn(2,2),a));let c=new Ct;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:m,height:x}=n.domElement;(!i||i.width!==m||i.height!==x)&&(i?.dispose(),s=-1,i=new _s(m,x,{depthTexture:new Ia(m,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/m,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let g=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&g>0&&g<.24?d.blur/100*Math.min(2,1/(24*g)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:ja,max:uo,sin:Ss,cos:Zd,exp:jg,abs:n_,sqrt:rl,PI:Ka}=Math;function G3(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=rl(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function i_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=n_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function s_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*Ka/180,a=Zd(o)*n.wind/100,c=Ss(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*Ka/180,f=n.depth/100,d=s*n.x/100,m=r*n.y/100,x=n.tether/100,g=n_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,M,T,S=1)=>{let A=1/rl(S),b=uo(0,i-.18*(S-1)*(1-jg(-i*2))),w=y*2.39996,E=b*1.63+w,I=A*(.68+.21*Ss(E)+.09*Ss(E*2.27))*(1-jg(-2*T)),U=l*jg(-2.41*T)*Ss(T*Ka*3.6)*Ss(T*Ka),z=v.x*(1+U)+a*s*.61*I+u*s*.12*(Ss(b*1.56+w)+.36*Zd(b*3.35+y)),D=v.y*(1+U)+c*r*.68*I+u*r*.16*(Zd(b*1.79+w)+.31*Ss(b*4.12-y)),V=v.z*f+u*2*Ss(b*2.1+y*1.1)+(f-1)*3.2*Ss(w),ne=D-p*G3(uo(0,r*.84+p*D),g*rl(S),.08+.78*l,uo(0,b-M*.45)),q=x*(1+.08*l*Ss(3*b+w))*(.91+.09*T),ue=n.paper&&n.collisions?uo(0,q-.48):0,Me=1-q+ue*ue/(ue+.25);return _.dx=T*(z*Me+d*q-v.x),_.dy=T*(ne*Me+m*q-v.y),_.dz=T*(ja(30,V*Me+n.z*q+.008*M*x)-v.z),_.angle=T*h*b,_.curl=T*((.16*u+.001*n.wind)*Zd(3.41*b+w)+l*.14*Ss(E))*ja(1.2,.72+.63*l),_}}function r_(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=ja(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?uo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function o_(n,e=1){let t=ja(2.5,uo(.42,n/140));return{mass:t,flex:ja(1.95,uo(.22,(t*e)**-1.42))}}function a_(n,e,t,i){let s=.23+.17*i+.08/rl(t),r=ja(1,.79+.09*i+.076/rl(t)),o=ja(1,uo(0,(n/e-s)/(r-s))),a=Ve(o/.8),c=uo(0,(o-.73)/.27),l=.125*Ss(c*Ka)*(1-c)/rl(t);return{slide:a,hop:l,rest:Ve(o),impact:Ss(o*Ka)*Ss(o*Ka)}}var ol=`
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
`;function u_(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Ns(e);return i.anisotropy=4,i}var h_=`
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
`;function g_(n,e,t){let i=new yn;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new yn,r=new yn;i.add(s,r);let o=new fn({roughness:.82}),a=new fn({color:14276817,metalness:.38,roughness:.23}),c=new fn({roughness:.73,side:un});function l(I,U,z,D,V,ne,q){let ue=new Ot(z,D);return ue.name=U,ue.castShadow=ue.receiveShadow=!0,ue.position.set(V,ne,q),I.add(ue),ue}function u(I,U,z,D,V,ne,q,ue,Me){return l(I,U,new Er(z,D,V,2,Math.min(.01,V*.41,z*.41,D*.41)),ne,q,ue,Me)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new us([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new N(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new Kr(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new fn({roughness:.43,alphaTest:.32}),m=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new xu(.253,72),d,-.514,-.86,.203);m.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new bn(.58,.58),new fn({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let g=new Iu({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:un});g.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,g,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new Vo;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new Da(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let M=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,U,z)=>{I.material.color.set(U?16777215:z),I.material.map!==U&&(I.material.map=U||null,I.material.needsUpdate=!0)},A=0,b=0,w;function E(){r.position.set(-2.44*A,.14*A,.115*Math.sin(Math.PI*A)),r.rotation.z=.052*A}return{assign(I){let U=I.build;s.visible=U.elastic,o.color.set(U.accent),f.visible=T.visible=U.clip,p.visible=U.plastic;let z=t(I.media.sticker);if(m.visible=U.seal&&!z,x.visible=U.seal&&!!z,d.color.set(U.accent),S(x,z,U.accent),z){let V=z.image.width/z.image.height;x.scale.set(Math.min(1,V),Math.min(1,1/V),1)}let D=I.media.jacket?.203:.18;m.position.z=x.position.z=D+.003,f.position.z=D,r.visible=U.box,c.color.set(U.boxColor),S(M,t(I.media.caseArt),U.boxColor),w!==U.slide&&(w=U.slide,b=A=w/100),E()},update(I){if(!T.visible)return;let U=I.geometry.attributes.position,z=U.count-1;T.position.set(U.getX(z)-.31,U.getY(z)+.012,U.getZ(z)+.006)},get open(){return b>.5},get extension(){return r.visible?A:0},toggle(){return b=b>.5?0:1,b},step(I){return A===b?!1:(A=Math.abs(A-b)<.002?b:b+(A-b)*Math.exp(-I*.006),E(),!0)}}}function Qg(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of Bp(e,s.page,t))i.set(r,s);return i}function $d(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,m=r*e.height/100,x=Math.max(1,Math.min(d,m)*e.size/200),g=x*s/d,p=x*r/m;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=g*2*i.width/v,M=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-M/2,y,M),a.restore()}return o}let _=(v,y)=>{a.beginPath();let M=g+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,M,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-M,f-S,M*2,S*2,Math.min(S,M*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function x_(n,e,t,i,s){let r=new yn;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new Jr(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function m(W,F,O){let Z=new Ot(F,new fn({roughness:.72,side:un,...O}));return Z.castShadow=Z.receiveShadow=!0,Z.visible=!1,W.add(Z),Z}function x(W,F,O,Z,fe,ve,Le=0){let je=m(W,new bn(F,O),{});return je.position.set(Z,fe,ve),je.rotation.y=Le,je}let g=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(W=>W.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&W.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new yn;r.add(y);let M=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=m(y,new Ei(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let A=m(y,new Ei(.26,2.878,.005),{color:16051938});A.position.set(.916,0,.182);let b=m(y,new Ei(.012,2.882,.021),{color:16051938});b.position.set(1.043,0,.187);let w=m(n,new bn(1,1,6,80),{roughness:.41}),E=m(r,new bn(1,1,6,28),{roughness:.41}),I=[-1,1].map(W=>({side:W,sheet:n.children.find(F=>F.name===(W<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:m(n,new bn(1,1,40,36),{}),amount:0,goal:0}));function U(W,F){W.visible=!!F,W.material.map!==F&&(W.material.map=F||null,W.material.needsUpdate=!0)}let z={side:1,sheet:n.children.find(W=>W.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:m(n,new bn(1,1,40,36),{}),amount:0,goal:0};for(let W of I)W.obj.userData.board=W.side;let D=W=>o.get(W)?.texture,V=g_(r,n,D);function ne(){V.assign(c.design);let W=c.design.media;U(g,D(W.back)),U(_,D(W.back)),U(v,D(W.spine));let F=!!D(W.jacket);U(M,D(W.jacket)),U(T,D(W.back)||D(W.jacket)),y.visible=F&&h<.997,S.visible=A.visible=b.visible=F,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function q(W){if(o.has(W))return o.get(W).promise;let F={};o.set(W,F);let O=new Image;return O.src=i(W),F.promise=O.decode().then(()=>{if(o.get(W)!==F)return;let Z=Math.min(1,2304/Math.max(O.naturalWidth,O.naturalHeight)),fe=document.createElement("canvas");fe.width=Math.max(1,Math.round(O.naturalWidth*Z)),fe.height=Math.max(1,Math.round(O.naturalHeight*Z));let ve=fe.getContext("2d");W!==c.design.media.sticker&&!c.design.leaves.some(je=>je.stencil===W)&&(ve.fillStyle="#fff",ve.fillRect(0,0,fe.width,fe.height)),ve.drawImage(O,0,0,fe.width,fe.height);let Le=F.texture=new Ns(fe);Le.colorSpace=Ln,Le.anisotropy=4,ne()}).catch(()=>{o.get(W)===F&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),F.promise}function ue(W){let F=W.design;c?.design.media.jacket!==F.media.jacket&&(f=h=0),c=W;let O=new Set(Object.keys(F.media).filter(Z=>Z!=="music").map(Z=>F.media[Z]).filter(Boolean));for(let Z of F.leaves)Z.wing&&Z.art&&O.add(Z.art),Z.stencil&&O.add(Z.stencil);for(let[Z,fe]of o)O.has(Z)||(fe.texture?.dispose(),o.delete(Z));u=Promise.all([...O].map(q)),w.material.color.set(F.ribbonColor),E.material.color.copy(w.material.color),ne()}function Me(W){let F=W.sheet.geometry.attributes,O=1;for(;O<F.uv.count&&F.uv.getY(O)===F.uv.getY(0);)O++;return{pos:F.position,w:O,h:F.uv.count/O-1}}function ie(W,F){let{side:O,obj:Z}=W,fe=W.leaf,ve=W===z;if(Z.visible=!!fe?.wing&&(!ve||F.turning),!Z.visible)return;U(Z,D(fe.art)||d),Z.material.color.set(fe.art?16777215:16118505);let Le=Z.geometry.attributes.position,je=Z.geometry.attributes.uv,{pos:L,w:ye,h:_e}=Me(W),xe=(1-W.amount)*Math.PI,ae=fe.wing*.0196*fe.width/100;for(let Ue=0;Ue<Le.count;Ue++){let Ce=je.getY(Ue)*_e,ke=Math.floor(Ce),vt=Ce-ke,dt=(ke+1)*ye-1,P=Math.min(L.count-1,dt+ye),C=O===1?je.getX(Ue):1-je.getX(Ue),Q=L.getX(dt)*(1-vt)+L.getX(P)*vt,he=L.getZ(dt)*(1-vt)+L.getZ(P)*vt,Re=L.getY(dt)*(1-vt)+L.getY(P)*vt,me=Math.atan2(L.getZ(dt)-L.getZ(dt-1),O*(L.getX(dt)-L.getX(dt-1))),at=xe+me,Ge=.006+.017*Math.sin(C*Math.PI)*Math.sin(xe),st=ae*C,Qe=Q+O*(st*Math.cos(at)-Ge*Math.sin(me)),De=he+st*Math.sin(at)+Ge*Math.cos(me);if(fe.fold==="poster"){let Xe=ae*.72;Qe=Q,De=he+.011;for(let nt=0;nt<4;nt++){let Je=Math.min(1,Math.max(0,4*C-nt))*Xe,ze=Math.max(0,Math.min(1,W.amount*1.48-.16*nt)),gt=me+(nt%2===0?Math.PI-.016:.014)*(1-ze);Qe+=O*Je*Math.cos(gt),De+=Je*Math.sin(gt)}}else if(fe.fold==="photo"||fe.fold==="card"){let Xe=W.amount,nt=Math.sin(Math.PI*Xe),Je=ae*(fe.fold==="photo"?.8:.91),ze=Je*(fe.fold==="photo"?1.14:.614),gt=O*(.14+.52*Xe+.24*nt),B=(je.getX(Ue)-.5)*Je,Oe=(je.getY(Ue)-.5)*ze;Qe=O*(.84+Xe*1.57)+B*Math.cos(gt)-Oe*Math.sin(gt),Re=.33-1.64*Xe+B*Math.sin(gt)+Oe*Math.cos(gt),De=(.046+Math.max(.16,he))*(1-Xe)+.021+nt*(.49+B*.17+Oe*.21)}else if(fe.fold==="concertina"){let Xe=ae/1.6,nt=(1-W.amount)*Math.PI*.975+.025;Qe=Q,De=he+.007;for(let Je=0;Je<3;Je++){let ze=Math.min(1,Math.max(0,3*C-Je))*Xe,gt=me+(Je%2===0?nt:.015);Qe+=O*ze*Math.cos(gt),De+=ze*Math.sin(gt)}}else if(fe.fold==="pocket"){let Xe=Math.abs(C-.5)*2,nt=Math.max(0,(Ce/_e-.58)/.42),Je=(.58+.29*Xe)*Math.min(1,Ce/_e/.58),ze=nt*(.36-.29*Xe);Re=L.getY(0)+(L.getY(_e*ye)-L.getY(0))*(Je+ze*(1-2*W.amount)),Qe=Q-O*st*Math.cos(me),De=he-O*(Q-Qe)*Math.sin(me)+.035+.05*Math.sin(C*Math.PI)+ze*.9*Math.sin(W.amount*Math.PI)+.02*nt}else if(W.amount<.5){let Xe=(ye-1)*C*fe.wing/100,nt=dt-Math.floor(Xe),Je=Xe%1,ze=Math.min(L.count-1,nt+ye),gt=Te=>(Te(nt)*(1-Je)+Te(nt-1)*Je)*(1-vt)+(Te(ze)*(1-Je)+Te(ze-1)*Je)*vt,B=(1-2*W.amount)**3,Oe=Math.atan2(L.getZ(nt)-L.getZ(nt-1),O*(L.getX(nt)-L.getX(nt-1)));Qe+=(gt(Te=>L.getX(Te))-O*Ge*Math.sin(Oe)-Qe)*B,De+=(gt(Te=>L.getZ(Te))+Ge*Math.cos(Oe)-De)*B}Le.setXYZ(Ue,Qe,Re,De)}Le.needsUpdate=!0,Z.geometry.computeVertexNormals(),Z.geometry.boundingSphere=null}function be(W,F,O){let Z=W.geometry.attributes.position,fe=W.geometry.attributes.uv,ve=c.design.ribbon,Le=O.ribbonHere;if(W.visible=!!ve,!W.visible)return;let je=O.ribbonSide??(ve<O.page?-1:1);W.userData.board=je;let{pos:L,w:ye,h:_e}=Me(I[je===1?1:0]);for(let xe=0;xe<Z.count;xe++){let ae=fe.getX(xe)-.5,Ue=1-fe.getY(xe),ke=1-(.11+.89*(F?0:O.ribbonExposure??(Le?1:0)))*(1-Ue),vt=1.392-ke*3.1+(Ue>.98?ae*.04:0),dt=.145+.326*ke+.066*Math.sin(5.1*ke),P=Math.round(Math.max(0,Math.min(1,.5+vt/2.8))*_e)*ye+Math.round(dt/1.98*(ye-1)),C=vt<-1.4?Math.max(.007,.04-(Math.abs(vt)-1.4)*.13):Le||O.ribbonExposure>0?L.getZ(P)+.011:.041;Z.setXYZ(xe,(F?-.956+dt:je*dt)+ae*.063,vt,(F?.105:C)+.002*Math.cos(ae*6)+.012*Math.sin(21*ke)*Math.max(0,ke-.9)*4)}Z.needsUpdate=!0,W.geometry.computeVertexNormals(),W.geometry.boundingSphere=null}function K(W){l=W,V.update(I[1].sheet);for(let F of I){let O=F.side<0?W.leftLeaf:W.rightLeaf,Z=O?.page;F.leaf?.page!==Z&&(F.amount=a.get(Z)??0),F.leaf=O,F.goal=a.get(Z)??0,ie(F,W)}z.leaf=W.turnLeaf,z.amount=a.get(z.leaf?.page)??0,ie(z,W),be(w,!1,W),be(E,!0,W)}function pe(W){let F=V.step(W),O=(Z,fe)=>Z===fe||(F=!0,Math.abs(Z-fe)<.002)?fe:Z+(fe-Z)*(1-Math.exp(-W*.007));if(h=O(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!M.material.map&&h<.997,l)for(let Z of I)Z.amount!==Z.goal&&(Z.amount=O(Z.amount,Z.goal),ie(Z,l));return F}return{finish:ue,update:K,step:pe,get ready(){return u},file:D,art:W=>D(c?.design.media[W]),get front(){return D(c.design.media.front)},get mask(){return D(c.design.media.mask)},get caseOpen(){return V.open},get caseExtension(){return V.extension},toggleCase(){let W=V.toggle();return t(),W},get center(){return I.reduce((W,F)=>W+F.side*F.amount*(F.leaf?.wing||0)*.0098*(F.leaf?.fold==="poster"?2.88:F.leaf?.fold==="concertina"?1.87:["card","photo"].includes(F.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,z].map(W=>W.amount*(W.leaf?.wing||0)/100*(W.leaf?.fold==="poster"?3.26:W.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(W){let F=I.find(O=>O.leaf?.page===W);F&&(F.goal=1-F.goal,a.set(W,F.goal),t())}}}var{PI:Ku,cos:W3,sin:X3}=Math;function v_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new Pa(h,h,f,32);d.rotateX(Ku/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,m=u?.119:.139,x=u?.132:.119,g=(_,v)=>[f+m*W3(_),v,d+x*X3(_)],p=(_,v,y,M=0,T=34)=>Array.from({length:T+1},(S,A)=>g(_+(v-_)*A/T,y+M*A/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,A=u?.73:.19,b=o?p(A-Ku,A+Ku,S-c/2,c):p(A,A+Ku*1.89,S);if(i(h,l,b,o?.0095:.0068,44),!o&&T<0){let w=A+Ku*1.89;i(h,l,[g(w,S),g(w+.06,S+.012),g(w+.06,S+.03),g(w,S+.042)],.0068,12)}}let M=u?[-.903]:[-.134,.134];for(let T of M){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ei(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new N((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function y_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",m=["case5","case9","case8"].includes(f);for(let K of a)l.includes(K.name)&&(K.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(K.name)&&o.push([K.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(K.name)&&K.parent===e&&(K.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(K.name)&&K.parent===n&&(K.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,g=d?0:(x+.001)/1.979;for(let[K,pe]of c){for(let W=0;W<K.count;W++)K.setXY(W,(pe[2*W]-g)/(1-g),.5+(pe[2*W+1]-.5)/(1-g));K.needsUpdate=!0}if(d)return;let p=new Map;function _(K,pe,W){if(W.index){let O=W.toNonIndexed();W.dispose(),W=O}let F=K+"/"+pe;p.has(F)||p.set(F,{where:K,kind:pe,list:[]}),p.get(F).list.push(W)}function v(K,pe,W,F,O,Z,fe,ve,Le=.0018){let je=new Er(Z,fe,ve,3,Math.min(Z/2,fe/2,ve/2,Le));je.translate(W,F,O),_(K,pe,je)}function y(K,pe,W,F,O,Z,fe,ve,Le){v("shut",pe,W,F,O,Z,fe,ve,Le),v(K?"front":"back",pe,(K?-1:1)*(W+1.0695),F,K?.1746-O:O,Z,fe,ve,Le)}function M(K,pe,W,F,O=28){let Z=new us(W.map(([fe,ve,Le])=>new N(fe,ve,Le)));_(K,pe,new Kr(Z,O,F,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",A=f==="flap",b=f==="wire",w=f==="coil",E=b||w,I=f==="screws",U=f==="japanese",z=f==="coptic",D=f==="swiss",V=m&&f!=="case8"||D?"linen":"paper",ne=m?2.858:2.847,q=S?-1.078:D?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,ue=f==="case8"?.039:m?.018:.009,Me=f==="case9"?"ivory":V;function ie(K,pe,W){let F=new Vo(K.map(([Z,fe])=>new Ye(Z,fe))),O=new Da(F,{steps:1,depth:W,bevelEnabled:!1});O.rotateX(Math.PI/2),O.translate(0,W/2,0),_("shut",pe,O)}if(T||S||f==="case5"||D){let pe=[],W=T?.037:D?.005:S?.045:.032,F=T?.087:S?.084:.086;for(let Z=0;Z<=36;Z++){let fe=Z/36*Math.PI;pe.push([q-ue*.5+W*(1-Math.sin(fe)),.0875-F*Math.cos(fe)])}let O=pe.map(([Z,fe])=>[Z+ue*.73,.0875+(fe-.0875)*(1-ue*4)]);ie([[-.941,.0875-F],...pe,[-.941,.0875+F],[-.941,O.at(-1)[1]],...O.reverse(),[-.941,O.at(-1)[1]]],V,ne)}else!E&&!I&&!z&&!U&&v("shut",V,q,0,.0875,ue,f==="case9"?2.805:ne,f==="case9"?.126:.171,.008);!E&&!I&&!z&&!U&&v("open",V,D?.04:0,0,.008,S?.36:D?.39:.24,ne,.013,.005);for(let K of[!0,!1]){let pe=K?.164:.011,W=f==="case8"?-.959:-.948;!T&&!S&&!D&&!E&&!I&&!z&&!U&&f!=="case5"&&v("shut",V,(q+W)/2,0,f==="case9"?K?.147:.028:pe,W-q+.008,ne,f==="case9"?.006:.019,.005);let F=K?.1757:4e-4;if(x>.001&&(y(K,Me,-.962+x/2,0,F,x,ne,.0036,.0014),!T&&!E&&y(K,"score",-.963+x,0,F,.0036,ne-.004,.0039,.0015)),f==="glue"||S){let O=S?[-.917,-.879]:[-.9];for(let Z of O)y(K,"score",Z,0,F,.0036,ne-.004,.0028,.001),y(K,"ivory",Z+.0029,0,F,.0013,ne-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let O=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let Z of[-1,1])y(K,O,.031,Z*1.426,pe,1.987,.009,.023,.003),f==="case8"&&y(K,"paper",.031,Z*1.43,F,1.99,.016,.009,.003);y(K,O,1.021,0,pe,.009,2.851,.023,.003),f==="case8"&&(y(K,"paper",-.951,0,pe,.02,2.861,.033,.005),v("shut","score",-.978,0,pe,.011,2.845,.023,.004)),f==="case9"&&y(K,"ivory",-.964,0,pe,.017,2.855,.029,.003)}}if(D&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(E||I||U||z)&&v_(f,{add:_,box:v,tube:M,trim:i}),S){for(let K=0;K<8;K++){let pe=.038+K*.01435;M("shut","ivory",[[-.986,-1.401,pe-.006],[-.999,-1.401,pe],[-.986,-1.401,pe+.006]],.00145,12),M("shut","ivory",[[-.986,1.401,pe-.006],[-.999,1.401,pe],[-.986,1.401,pe+.006]],.00145,12)}for(let K of[-1,1])v("open","ivory",K*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let K of[-1,1]){v("shut","ivory",-.991,K*1.405,.088,.018,.012,.114);for(let pe=0;pe<16;pe++){let W=.034+pe*.0071;M("shut",pe%2?"gold":"linen",[[-.99,K*1.397,W],[-.997,K*1.413,W+.002],[-.984,K*1.407,W+.003]],.0033,10)}}for(let K=0;K<3;K++){let pe=["ruby","gold","blue"][K],W=.055+K*.032,F=(O,Z,fe,ve)=>{let Le=new bn(.056,.22,6,24),je=Le.attributes.position;for(let L=0;L<je.count;L++){let ye=je.getX(L),_e=je.getY(L)/.22+.5;je.setXYZ(L,Z+ye+(.018+K*.059)*_e*_e,fe+(.222+K*.033)*_e+ye*.36*_e,ve+.021*Math.sin(_e*5+K*.6)+.002*Math.cos(ye*115))}Le.computeVertexNormals(),_(O,pe,Le)};F("shut",-.915,1.377,W),F("open",.118+K*.039,1.373,.047+K*.008)}}if(A){for(let K of[-1,1])M("shut","ivory",[[.275,K*1.424,.033],[.91,K*1.424,.033],[1.028,K*1.424,.029],[1.026,K*1.424,.009],[.956,K*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let K of[-1,1])y(!1,"ivory",.65,K*1.421,.026,.732,.004,.004);for(let K=0;K<8;K++)v("shut","thread",-.985,1.401,.037+K*.01435,.019,.004,.003)}if(T){let K=f==="staples",pe=f==="knot",W=K?"wire":"thread";for(let F of[!0,!1]){let O=F?"shut":"open",Z=(ve,Le=0,je=0)=>F?[q-ue/2-Le,ve,.088+je]:[je,ve,.057+Le],fe=ve=>{let Le=new Cu(pe?.013:.0062,12,8);Le.scale(...F?[.34,1,1]:[1,1,.34]),Le.translate(...Z(ve,8e-4)),_(O,"hole",Le)};if(K)for(let ve of[-.68,.68]){let Le=ve-.077,je=ve+.077;if(fe(Le),fe(je),F)M(O,W,[Z(Le,-.01),Z(Le,.003),Z(Le+.009,.005),Z(je-.009,.005),Z(je,.003),Z(je,-.01)],.0037,36);else for(let L of[-1,1])M(O,W,[Z(ve+L*.077,-.009),Z(ve+L*.077,.004),Z(ve+L*.064,.006),Z(ve+L*.022,.003)],.0034,18)}else if(pe){let ve=(Le,je)=>{let L=new us(Le.map(xe=>new N(...Z(...xe)))),ye=Math.max(24,Math.ceil(L.getLength()*222)),_e=L.computeFrenetFrames(ye,!1);for(let xe=0;xe<3;xe++){let ae=[];for(let Ue=0;Ue<=ye;Ue++){let Ce=Ue*.89+xe*2*Math.PI/3;ae.push(L.getPointAt(Ue/ye).addScaledVector(_e.normals[Ue],je*.49*Math.cos(Ce)).addScaledVector(_e.binormals[Ue],je*.49*Math.sin(Ce)).toArray())}M(O,xe===1?"ply":"thread",ae,je*.59,ye)}};for(let Le of[-1.12,0,1.12])fe(Le);for(let Le of[-1,1])ve([[0,-.004],[Le*.022,.01],[Le*.53,.009],[Le*1.102,.009],[Le*1.12,-.004]],.0083),F&&(ve([[Le*.005,.008],[Le*.019,.021,.009],[Le*.013,.043,.013],[-Le*.013,.041,.002],[-Le*.017,.026,-.003],[0,.018,.011]],.009),Le<0?ve([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):ve([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let ve=0;ve<43;ve++){let Le=-1.333+ve*.062,je=8e-4*Math.sin(ve*12.23);fe(Le),M(O,W,[Z(Le,-.003,je),Z(Le+.006,.003,je),Z(Le+.031,.004,je),Z(Le+.056,.003,je),Z(Le+.062,-.003,je)],.003,16)}fe(1.333),F&&M(O,W,[Z(1.333),Z(1.384,.008),Z(1.421,.012,.008),Z(1.457,.028,.018)],.0024)}}}let be={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:K,kind:pe,list:W}of p.values()){let F=Yu(W);W.forEach(je=>je.dispose());let O=pe==="wire"||pe==="brass",Z=pe==="linen",fe=new fn({color:be[pe]??16777215,side:un,roughness:O?.23:Z?.86:["ruby","blue","gold"].includes(pe)?.34:.66,metalness:O?.57:0});Object.hasOwn(be,pe)||o.push([fe,["thread","ply"].includes(pe)?"thread":"binding",pe==="score"?.39:pe==="ply"?.7:1]);let ve=new Ot(F,fe);K==="shut"&&T&&["thread","ply","wire","hole"].includes(pe)&&(ve.userData.atFold=!0),ve.name=Z?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+pe,pe==="enamel"&&(fe.roughness=.24,fe.metalness=.14),(pe==="thread"||pe==="ply"||pe==="wire")&&(fe.roughness=O?.18:.82),ve.castShadow=!0,ve.receiveShadow=!0,(K==="shut"?e:K==="open"?n:n.children.find(je=>je.userData.board===(K==="front"?-1:1)&&je.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(ve),r.push(ve),t(ve)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let m=kr(f);for(let x of a)l.includes(x.name)&&(x.visible=m&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=m);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,g,p]of o)x.color.set(f[g]).multiplyScalar(p)}}function __(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function M_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,m,x,g,p,_){let v=d[m],y=d[m+x],M=g===0?2*v-y:d[m-x],T=g+2>p?2*y-v:d[m+x*2];return v+.5*_*(y-M+_*(2*M-5*v+4*y-T+_*(3*(v-y)+T-M)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,m]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let g=0;g<=o;g++){let p=Math.min(s-1,Math.floor(g/2));for(let _=0;_<3;_++)l[(x*(o+1)+g)*3+_]=u(m,(x*(s+1)+p)*3+_,3,p,s,g/2-p)}for(let x=0;x<=a;x++){let g=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(g*(o+1)+p)*3+v,(o+1)*3,g,r,x/i-g);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:ti,sin:en,cos:Ii,exp:Bs,max:Yo,min:ho,sqrt:w_}=Math,Qs=n=>Yo(0,ho(1,+n||0)),Jd=16776956;function q3(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=ho(255,Yo(0,u)),i[l+3]=255}let o=new Jr(i,n,e,ts);return o.wrapS=o.wrapT=ur,o.generateMipmaps=!0,o.magFilter=Vi,o.minFilter=Ks,o.anisotropy=4,o.needsUpdate=!0,o}function qo(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function ju(n,e){let t=new En;return t.setAttribute("position",new Qt(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function al(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],m=s[u+1]-s[l+1],x=s[u+2]-s[l+2],g=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=m*_-x*p,y=x*g-d*_,M=d*p-m*g,T=i/w_(Yo(1e-22,v*v+y*y+M*M));r[c]=v*T,r[c+1]=y*T,r[c+2]=M*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function Qa(n,e,t,i,s=!0){let r=new Ot(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Y3={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function b_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?__(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let m of u.p)f.p.push(m);for(let m of u.i)f.i.push(m+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new us(u.pts.map(_=>new N(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,m=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(m,!1),g=h.getSpacedPoints(m),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(g[0],g[m]);for(let _=2;_<m-1;_+=5){let v=g[_],y=en(v.y*1317+v.z*728)*ti,M=x.normals[_],T=x.binormals[_],S=x.tangents[_],A=M.clone().multiplyScalar(Ii(y)).addScaledVector(T,en(y)),b=v.clone().addScaledVector(A,u.r*.88),w=b.clone().addScaledVector(A,u.r*(.64+.31*en(v.y*2574))),E=w.clone().lerp(b,.34).addScaledVector(S,.0013);w.addScaledVector(S,.0031+.0017*Ii(y)),a.push(...b.toArray(),...E.toArray(),...E.toArray(),...w.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=m;y++){let M=y*f/m,T=M*ti*2/.0164+2*ti*_/d+.082*en(M*136),S=u.r*(1+.036*en(M*184)+.017*en(M*563)),A=.962+.045*Ii(4.1*_+.7)+.026*en(M*97+_),b=.47*S,w=.58*S,E=g[y],I=x.normals[y],U=x.binormals[y];for(let z=0;z<p;z++){let D=z*2*ti/p+T,V=b*Ii(T)+w*Ii(D),ne=b*en(T)+w*en(D);o.p.push(E.x+V*I.x+ne*U.x,E.y+V*I.y+ne*U.y,E.z+V*I.z+ne*U.z);let ue=(.76+.24*Ii(D-T))*A;if(o.shading.push(ue,ue*(1+.07*en(_*2)),ue),y){let Me=v+y*p+z,ie=v+y*p+(z+1)%p;o.i.push(Me-p,ie-p,Me,ie-p,ie,Me)}}}}}if(a.length){let u=new En;u.setAttribute("position",new Qt(a,3));let h=new mu(u,new Yc({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:m,print:x}of i.values()){let g=new fn({color:Y3[h]||Jd,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:un});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let M of c){let T=(f[v+1]-M.y)*102,S=(f[v+2]-M.z)*131;y=ho(y,T*T+S*S)}f[v]+=.00106*Bs(-y)*ho(1,(-.99-f[v])*170)}let p=ju(f,d);if(m&&(p.setAttribute("color",new Qt(m,3)),g.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let M=0;M<y.length;M+=3)v.push((y[M]-.031)/1.979+.5,y[M+1]/2.846+.5);p.setAttribute("uv",new Qt(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new Qt(v,2))}let _=Qa(t,h,p,g,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function S_(n){let e=new yn;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=b_(n,"closed",e);return{group:e,cover:i=>i&&qo(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function T_(n,e=!1){let t=new yn;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:c,ry:l}=M_(n,e),u=(s+1)*(i+1),{boards:h,title:f}=b_(n,"bindings",t),d=[-1,1].map(H=>{let Se=new bn(1,1,12,1),Be=Qa(t,"\u0428\u0430\u0440\u043D\u0438\u0440",Se,new fn({color:13220516,side:un,roughness:.9}));return Be.userData.board=H,()=>{let Ne=Se.attributes.position;for(let tt=0;tt<=12;tt++){let He=tt/12,Ke=ae.layFlat?.004*(1-He)+(.017*K+.004*pe)*He:.084*(1-He)+(.119*K+.004*pe)*He,k=.046*(1-He)+(m+ke(H)+.119*pe-.004*K)*He+.003*en(He*ti);Ne.setXYZ(tt,H*Ke,1.398,k),Ne.setXYZ(tt+12+1,H*Ke,-1.398,k)}Ne.needsUpdate=!0,Se.computeVertexNormals(),Se.boundingSphere=null}}),m=n.base,x=n.pulp;function g(H){return new fn({color:Jd,roughness:.84,side:H,shadowSide:un,vertexColors:!0})}function p(H,ce,Se){let Be=H<0?r:o,Ne=ju(Be.p,Be.i);Ne.attributes.position.setUsage(Ba);let tt=new Float32Array(2*u),He=new Float32Array(2*u),Ke=new Float32Array(3*u);for(let se=0;se<u;se++){let le=se%(i+1)/i,we=Math.floor(se/(i+1))/s;tt[2*se]=H<0?1-le:le,He[2*se]=1-tt[2*se],tt[2*se+1]=He[2*se+1]=we;let Ie=1-.32*Bs(-60*le)-.045*Bs(-15*le)-.018*Math.pow(le,15);Ke[3*se]=Ke[3*se+1]=Ke[3*se+2]=Ie}Ne.setAttribute("color",new Xt(Ke,3)),Ne.setAttribute("uv",new Xt(tt,2));let k=Qa(t,ce,Ne,g(ys));k.userData.grid=[i,s];let re={s:H,geo:Ne,face:k};if(k.material.userData.paper=!0,k.userData.board=H,Se){let se=new En;se.setIndex(Ne.getIndex());for(let le of["position","normal","color"])se.setAttribute(le,Ne.attributes[le]);se.setAttribute("uv",new Xt(He,2)),re.verso=Qa(t,ce+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",se,g(hi),!1),re.verso.userData.board=H,re.verso.userData.grid=[i,s],k.material.userData.back={value:null},re.verso.material.userData.back={value:null},re.verso.material.userData.paper=!0}return re}let _=p(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),v=p(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=p(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),M=p(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),S=Array.from({length:3},(H,ce)=>p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(ce+2),!0));function A(H,ce,Se){qo(H.face,ce),qo(H.verso,Se),H.face.material.userData.back.value=Se||null,H.verso.material.userData.back.value=ce||null}let b;function w(H){b||(b=new Jr(new Uint8Array([249,250,247,90]),1,1),b.colorSpace=Ln);let ce=H.userData.transmission;return b.userData.transmission!==ce&&(b.userData.transmission=ce,b.image.data[3]=Math.round(255*(1-ce)),b.needsUpdate=!0),b}let E=[_.face,v.face,_.verso,v.verso],I=[];for(let H=0;H<i;H++)I.push(H);for(let H=0;H<s;H++)I.push(H*(i+1)+i);for(let H=i;H>=0;H--)I.push(s*(i+1)+H);let U=I.length,z=I.filter(H=>H%(i+1)%c===0&&Math.floor(H/(i+1))%l===0),D=z.length,V=189,ne=q3(256,512,(H,ce,Se)=>{let Be=ce>>3;return[187,215,237,245,249,241,231,199][ce%8]+8*(Se()-.5)+5*en(Be*2.455)+2*Ii(.5*H+Be)});function q(H){let ce=new Float32Array(3*D*(V+1)),Se=new Float32Array(2*D*(V+1)),Be=[],Ne=new Float32Array(ce.length);for(let Ke=0;Ke<=V;Ke++)for(let k=0;k<D;k++){let re=Ke*D+k;Se[2*re]=k/(D-1)*7,Se[2*re+1]=Ke/192;let se=Math.floor(Ke/3),le=[.64,1,.94][Ke%3]*(.977+.023*Ii(1.32*se))*(se%8===0&&Ke%3===0?.81:1);Ne[3*re]=le,Ne[3*re+1]=le*.996,Ne[3*re+2]=le*.984,Ke<V&&k<D-1&&(H>0?Be.push(re,re+1,re+1+D,re,re+1+D,re+D):Be.push(re,re+1+D,re+1,re,re+D,re+1+D))}let tt=ju(ce,Be);tt.setAttribute("uv",new Xt(Se,2)),tt.setAttribute("color",new Xt(Ne,3));let He=new fn({map:ne,color:16776696,roughness:.8,vertexColors:!0,side:un});return Qa(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",tt,He).userData.board=H,{g:tt,s:H}}let ue=[q(-1),q(1)];function Me(H){let ce=[],Se=new Float32Array(U*6);for(let Ke=1;Ke<U;Ke++){let k=Ke*2;ce.push(k-2,k-1,k,k,k-1,k+1)}let Be=ju(Se,ce),Ne=new fn({color:Jd,roughness:.78,side:un}),tt=Qa(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",Be,Ne,!1);tt.userData.board=H.s,tt.userData.moving=H===T||S.includes(H);let He=H.verso.geometry;He.setAttribute("position",H.geo.attributes.position.clone().setUsage(Ba)),H.rim=tt,H.thicken=()=>{let Ke=H.geo.attributes.position.array,k=H.geo.attributes.normal.array,re=He.attributes.position.array,se=Be.attributes.position.array;for(let le=0;le<Ke.length;le++)re[le]=Ke[le]-Uy*(H.gauge||ae.caliper||1)*k[le];for(let le=0;le<U;le++){let we=3*I[le];for(let Ie=0;Ie<3;Ie++)se[le*6+Ie]=Ke[we+Ie],se[le*6+3+Ie]=re[we+Ie]}Be.attributes.position.needsUpdate=He.attributes.position.needsUpdate=!0,Be.computeVertexNormals(),Be.boundingSphere=He.boundingSphere=null}}[_,v,T,...S].forEach(Me);let ie,be,K,pe,W,F=new Float32Array(u),O=new Float32Array(u),Z=new Float32Array(u),fe=new Float32Array(u),ve=Ny(i,s,o.p),Le=new Float32Array(u),je=new Float32Array(u),L=ue.flatMap(({s:H})=>[0,.47].map(ce=>{let Se=H<0?r:o,Be=ju(Se.p,Se.i),Ne=new fn({color:ce?Jd:16382196,roughness:.82,side:un}),tt=Qa(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Be,Ne);return tt.userData.grid=[i,s],tt.userData.board=H,tt.userData.wind=ce?.69:.36,{g:Be,s:H,lift:ce,slip:tt}}));function ye(H,ce){if(!ae.corner)return;let Se=Za*(ce?.width||100)/100,Be=2.8*(ce?.height||100)/100,Ne=ae.corner*.0032,tt=Math.max(0,Math.floor(i*(1-Ne/Se)));for(let He=0;He<=s;He++){let Ke=Math.min(He,s-He)*Be/s;if(!(Ke>=Ne))for(let k=i;k>=tt;k--){let re=(i-k)*Se/i,se=qd(re,Ke,Ne);if(!se)continue;let le=(He*(i+1)+k)*3,we=k-(Ne-re)*se*i/Se,Ie=Math.floor(we),R=we-Ie,G=(He*(i+1)+Ie)*3;for(let j=0;j<3;j++)H[le+j]=H[G+j]*(1-R)+H[G+j+3]*R;H[le+1]+=(He<s*.5?1:-1)*(Ne-Ke)*se}}}function _e({g:H,s:ce,lift:Se,slip:Be}){let Ne=ce>0?F:O,tt=ce>0?Le:je,He=ce<0?ie:1-ie;if(Be.visible=He>.024&&W>0,!Be.visible)return;let Ke=H.attributes.position.array;for(let k=0;k<u;k++){let re=k%(i+1)/i,se=(ce>0?Z:fe)[k],le=o.p[k*3+1],we=tt[k],Ie=we*(Se?.11:.23),R=Ie*re;Ke[k*3]=ce*(se+R)*K,Ke[k*3+1]=le*(1+Ie*.33),Ke[k*3+2]=Ne[k]+pe*(se+R)-.0036-(1-Se)*we}ye(Ke),al(H,i+1,s+1,ce)}function xe(H,ce,Se){let Be=ce/1.4,Ne=(1-Se*Be)*.5,tt=2.3*Se+ie*7,He=.014*H**4*(.81+.19*en(3*ce+tt))+(.031*Ne**5+.017*(1-Ne)**6)*H**3+.006*Be**8*(1-Bs(-4*H)),Ke=ho(1,(Se>0?1-ie:ie)*18)*ho(1,W*3.9)*(1+.34*W);return He*Ke}let ae={pile:1,ridge:1,flexibility:1,open:0},Ue=!1,Ce=()=>m+Math.max(.074,x*ae.pile)+.004;function ke(H){if(!ae.layFlat)return 0;let ce=H<0?ie:1-ie;return Ce()-m-Yo(.004,x*ce*ae.pile)}function vt(H){if(!!H.layFlat!=!!ae.layFlat)for(let ce of[_,v,y,M,T,...S]){let Se=ce.geo.attributes.color;for(let Be=0;Be<=i;Be++){let Ne=Be/i,tt=1-.018*Math.pow(Ne,15)-(H.layFlat?0:.32*Bs(-60*Ne)+.045*Bs(-15*Ne));for(let He=Be;He<u;He+=i+1)Se.setXYZ(He,tt,tt,tt)}Se.needsUpdate=!0}ae=H,Ue=!0}function dt(){let H=i+1;if(ae.layFlat){let ce=Ce();for(let Se=0;Se<=i;Se++){let Be=Se/i,Ne=Za*Be,tt=W*.12*en(ti*Be);for(let He=Se;He<u;He+=H)fe[He]=Z[He]=Ne,O[He]=F[He]=ce+tt,je[He]=Le[He]=0}return}for(let ce=0;ce<=i;ce++){let Se=ce/i,Be=(ie-a)*x*(1-Bs(-10*Se))*ae.pile,Ne=W*.115*en(ti*Se)*(1.25-.65*Se),tt=K+(1-K)*Bs(-12*Se);for(let He=ce;He<u;He+=H){let Ke=o.p[He*3+1],k=ti*ie*10,se=(.65*W+.23*Math.abs(ie-a))*Se*Se*(.012*en(3.2*Ke+2*Se+k)+.003*Ii(6*Ke-Se*3));Le[He]=xe(Se,Ke,1),je[He]=xe(Se,Ke,-1);let le=o.p[He*3+2]-m,we=(le-x*(1-a))*(ae.ridge-1)*(1-Bs(-30*Se))*Bs(-6*Se),Ie=(le+we)*ae.pile;F[He]=m+Yo(.003,(Ie-Be+Ne+se+Le[He])*tt),O[He]=m+Yo(.003,(Ie+Be+Ne-.86*se+je[He])*tt)}}ve(Z,F,K,pe),ve(fe,O,K,pe)}function P({g:H,s:ce}){let Se=H.attributes.position.array,Be=ce<0?O:F,Ne=ce<0?je:Le,tt=ce<0?ie:1-ie,He=3*Yo(1,Math.round(tt*63)),Ke=m+ke(ce);H.setDrawRange(0,6*(D-1)*He);for(let k=0;k<=He;k++){let re=Math.floor(k/3),se=k%3,le=(re+[0,.19,.82][se])/(He/3),we=le+.0017*en(re*.785398)*en(le*ti),Ie=(1-we)*(.004+.008*tt),R=.0015*en(re*.77)+64e-5*Ii(re*2.71)+.00125*en(we*11)+29e-5*(re%8-3.5),G=k===He?0:se===0?-49e-5:24e-5,j=(ae.layFlat?.014:.116)*(1-we),$=R*(1-we*we*we*we);for(let X=0;X<D;X++){let de=z[X],ge=3*(k*D+X),Ae=(ce>0?Z:fe)[de],Ee=o.p[de*3+1],We=de%(i+1)/i,Ze=we*Ne[de]*.23,et=j*Bs(-8*We)+We*(Ie+$+G+Ze);Se[ge]=ce*(Ae+et)*K,Se[ge+1]=Ee*(1+Ze*.33+.58*G+5e-4*(1-we)+.53*$+46e-5*en(re*1.2+3*Ae)*(1-we));let Tt=ho(.55*(Be[de]-Ke),.004*(1-Bs(-4*Ae))+.014*We**4);if(Se[ge+2]=Ke+pe*(Ae+et)+we*(Be[de]-Ke-Ne[de]-.0036*ho(1,Ne[de]*1e3))+(we**5-we)*Tt,ae.corner){let bt=ae.corner*.0032,kt=Za*(1-We),zt=1.4-Math.abs(Ee),Ft=qd(kt,zt,bt);Se[ge]-=ce*K*(bt-kt)*Ft,Se[ge+1]-=Math.sign(Ee)*(bt-zt)*Ft,Se[ge+2]-=pe*(bt-kt)*Ft}}}al(H,D,He+1,ce)}let C=new Float32Array(153),Q=!1,he=0,Re=1,me=.18;function at(H){if(!n.elastic)return;let ce=Math.acos(1-2*(Q?1-H:H))*48/ti,Se=Math.min(47,Math.floor(ce)),Be=ce-Se,Ne=n.elastic[Se],tt=n.elastic[Se+1],He=Q?-1:1;for(let Ke=0;Ke<153;Ke++)C[Ke]=He*(Ne[Ke]+Be*(tt[Ke]-Ne[Ke]))}function Ge(H,ce){let Se=H*16,Be=ce*8,Ne=Math.min(15,Se|0),tt=Math.min(7,Be|0),He=Se-Ne,Ke=Be-tt,k=tt*17+Ne,re=C;return(re[k]*(1-He)+re[k+1]*He)*(1-Ke)+(re[k+17]*(1-He)+re[k+18]*He)*Ke}function st({s:H,geo:ce,verso:Se,thicken:Be},Ne,tt,He,Ke,k){let re=ce.attributes.position.array,se=en(ti*Ne),le=ti*Ne,we=He?1:-1;Ke&&(tt*=Math.abs(Ii(le)),at(Ne));let Ie=.66*w_(tt),R=.052,G=ti*.952*Math.pow(tt,.53);for(let $=0;$<=s;$++){let X=$/s,de=0,ge=0,Ae=0,Ee=(Ke?Ne>.5:H<0)?fe:Z,We=Ee[$*(i+1)+i]+1.4;for(let Ze=0;Ze<=i;Ze++){let et=Ze+$*(i+1),Tt=et*3,bt=Ze/i,kt=Ee[et],zt=o.p[Tt+1],Ft=0,it=(kt+we*zt-We+Ie)*Math.SQRT1_2;if(tt>0&&it>0){let Dt=ho(G,it/R),Nt=Yo(0,it-R*Dt),hn=(R*en(Dt)+Nt*Ii(Dt)-it)*Math.SQRT1_2;kt+=hn,zt+=we*hn,Ft=R*(1-Ii(Dt))+Nt*en(Dt)}if(Ke){if(!Ze)de=kt*K*(1-2*Ne),ge=F[et]*(1-Ne)+O[et]*Ne+kt*pe,Ae=be;else{let hn=bt-.5/i,xs=(F[et]-F[et-1])/(Z[et]-Z[et-1])+pe,tn=(O[et]-O[et-1])/(fe[et]-fe[et-1])+pe,rs=Math.atan2(xs,K),nn=ti-Math.atan2(tn,K),ci=se*((1.67*Ii(le)+.94)*(hn-.44)+.37*en(ti*(1.45*hn-.48*Ne))-.17),Zn=(me-.5)*2*(X-.5),Nn=Q?1-Ne:Ne,Dn=se*((.24+.49*hn)*Zn+.086*en(3*le+1.4*hn)),vs=.088*se*hn**2*en(12*Nn-3.5*hn-2*Zn)*Math.exp(-3.2*(Nn-.73)**2),Ni=.027*se*hn**3*en(4*le+3*X+2*hn);Ae=rs*(1-Ne)+nn*Ne+Re*(.87*ci+(Q?-1:1)*(.87*Dn+vs)+Ni+Ge(hn,X)*(.24+.76*hn))*(1-Bs(-8*hn))*(1-.48*be),Ae=Math.max(rs,Math.min(nn,Ae));let di=Za/i;de+=di*Ii(Ae),ge+=di*en(Ae)}let Dt=be+(ti-2*be)*Ne,Nt=kt-Ee[et];Ne>.5&&(Ft=-Ft),re[Tt]=de+Nt*Ii(Dt)-Ft*en(Dt),re[Tt+1]=zt+Re*((.5-me)*.082*se*bt**1.65*(.68+.18*Ii(ti*X))+.008*en(2*le)*bt*bt),re[Tt+2]=ge+Nt*en(Dt)+Ft*Ii(Dt)+k}else{if(!k&&H===(Q?-1:1)&&he){let Dt=1-Math.abs(X-me);Ft+=he*(.078*bt**4*Dt**3+.015*bt**3*Dt),kt-=he*.0031*bt**4*Dt**4}re[Tt]=H*(kt*K-Ft*pe),re[Tt+1]=zt,re[Tt+2]=(H<0?O[et]:F[et])+kt*pe+Ft*K+k}}}let j=ce.userData.leaf;if(j&&(j.width!==100||j.height!==100)){let $=ce.userData.copy||(ce.userData.copy=new Float32Array(re.length));$.set(re);for(let X=0;X<=s;X++)for(let de=0;de<=i;de++){let ge=de*j.width/100,Ae=Math.max(0,Math.min(s,s/2+(X-s/2)*j.height/100)),Ee=Math.floor(ge),We=Math.floor(Ae),Ze=ge-Ee,et=Ae-We,Tt=(X*(i+1)+de)*3,bt=(We*(i+1)+Ee)*3,kt=Ee<i?bt+3:bt,zt=We<s?bt+(i+1)*3:bt,Ft=zt+kt-bt;for(let it=0;it<3;it++)re[Tt+it]=((1-Ze)*$[bt+it]+Ze*$[kt+it])*(1-et)+((1-Ze)*$[zt+it]+Ze*$[Ft+it])*et;re[Tt+2]+=.002}}ye(re,j),al(ce,i+1,s+1,H),Se&&Be()}let Qe={};function De(H){Te(),te&&pt(0),H.cover&&qo(f,H.cover);let ce=Qs(H.fraction),Se=Qs(H.open),Be=Qs(H.curve),Ne=_.geo.userData.leaf!==H.leftLeaf||v.geo.userData.leaf!==H.rightLeaf;for(let[le,we]of[[_,H.leftLeaf],[v,H.rightLeaf],[T,H.turnLeaf]])le.geo.userData.leaf=we,le.gauge=we?.weight?we.weight/140:ae.caliper;let tt=Ne||Ue||ie!==ce||Qe.open!==Se||W!==Be,He=Qs(Math.max(H.foldL,(H.leftLeaf?.crease||0)/100)),Ke=Qs(Math.max(H.foldR,(H.rightLeaf?.crease||0)/100)),k=H.turn!=null;Ue=!1,ie=ce,W=Be,be=ae.layFlat?.47*Se:ae.open+(.47-ae.open)*Se,K=Ii(be),pe=en(be),me=Qs(H.grip??.18),Q=H.direction===-1,Re=(.36+Qs(H.flexLeaf??Ar.flexLeaf/100))*ae.flexibility*(H.turnLeaf?.weight?Math.pow((ae.weight||140)/H.turnLeaf.weight,.65):1),Re*=1.6-.012*(H.turnLeaf?.flex??50);let re=k?Q?1-H.turn:H.turn:0,se=he;if(he=k?Re*(Math.min(1,re*17)*Math.exp(-((re-.105)**2)/.0067)+.15*Math.exp(-((re-.29)**2)/.0012)):0,tt){for(let{obj:le,side:we}of h){le.rotation.y=-we*be;let Ie=ae.layFlat?.102:0;le.position.set(we*(m*pe-Ie*K),0,m*(1-K)+ke(we)-Ie*pe)}d.forEach(le=>le()),dt(),ue.forEach(P),L.forEach(_e)}for(let[le,we,Ie,R,G,j,$,X,de,ge]of[[_,y,He,!!H.upperL,Qe.l,Qe.ul,H.left,H.leftBack,H.leftUnder,1],[v,M,Ke,!!H.upperR,Qe.r,Qe.ur,H.right,H.rightBack,H.rightUnder,0]]){if(Ie>0&&$?.userData.raw&&de){let We=$.userData.raw;A(le,We,X?.userData.raw||w(We))}else A(le,$,X);(tt||se!==he||Ie!==G||R!==j)&&st(le,ge,Ie,R,!1,0);let Ae=le.geo.userData.leaf,Ee=!!(Ae&&(Ae.shape!=="none"||Ae.width<100||Ae.height<100))||Ie>0||!!(he&&le.s===(Q?-1:1));we.source=de,we.face.visible=Ee,Ee&&(qo(we.face,de),(tt||!G||se!==he)&&st(we,ge,0,!1,!1,-.00315))}if(T.rim.visible=T.face.visible=T.verso.visible=k,k){let le=H.front?.userData.raw||H.front,we=H.back?.userData.raw||H.back;A(T,le,we),!we&&le?.userData.transmission&&qo(T.verso,w(le)),!le&&we?.userData.transmission&&qo(T.face,w(we)),st(T,Qs(H.turn+(H.batch?.length||0)*.042*en(ti*H.turn)),Qs(H.turnFold),!!H.turnUpper,!0,.00195)}for(let le=0;le<S.length;le++){let we=S[le],Ie=H.batch?.[le];if(we.rim.visible=we.face.visible=we.verso.visible=!!Ie,!Ie)continue;we.geo.userData.leaf=Ie.spec,we.gauge=Ie.spec?.weight?Ie.spec.weight/140:ae.caliper,A(we,Ie.front,Ie.back);let R=H.turn+(H.batch.length-2*(le+1))*.042*en(ti*H.turn);Re=(.36+Qs(H.flexLeaf??.6))*ae.flexibility*(1.6-.012*(Ie.spec?.flex??50))*Math.pow((ae.weight||140)/(Ie.spec?.weight||ae.weight||140),.65),st(we,Qs(R),(Ie.spec?.crease||0)/100,!1,!0,.00195+(2*H.turn-1)*.0019*(le+1))}Qe={open:Se,l:He,r:Ke,ul:!!H.upperL,ur:!!H.upperR}}function Xe(H){t.updateWorldMatrix(!0,!0);let ce=H.intersectObjects(E,!1)[0];if(!ce)return null;if(H.ray.direction.z>0){let Ne=H.intersectObjects(h.map(tt=>tt.obj),!1)[0];if(Ne&&Ne.distance<ce.distance)return null}let Se=ce.object===_.face||ce.object===_.verso?-1:1,Be=Se<0?1-ce.uv.x:ce.uv.x;return(ce.object===_.verso||ce.object===v.verso)&&(Be=1-Be),{side:Se,u:Be,v:ce.uv.y,point:ce.point}}function nt(H){let ce=T.geo.attributes.position.array;for(let Se=0;Se<3;Se++)for(let Be=0;Be<7;Be++){let Ne=3*(Math.round(Se*s/2)*(i+1)+Math.round(Be*i/6));H[7*Se+Be].set(ce[Ne],ce[Ne+2])}}function Je(H){let ce=Math.round(s/2)*(i+1)+i;H.set(O[ce]-je[ce],F[ce]-Le[ce])}let ze=new Map,gt=[new Float32Array(3*u),new Float32Array(3*u)],B=new N,Oe=new Ct;function Te(H){for(let[ce,{page:Se,under:Be,visible:Ne,saved:tt}]of ze)H&&H!==ce||(Se.geo.attributes.position.array.set(tt),al(Se.geo,i+1,s+1,Se.s),Se.thicken(),Be.face.visible=Ne,ze.delete(ce))}function lt(H){if(!H){Te();return}let ce=Array.isArray(H)?H:[H];for(let Se of ze.keys())ce.some(Be=>Be.side===Se)||Te(Se);for(let Se of ce)Y(Se)}function Y(H){if(H.progress<=.078||H.progress>=.53){Te(H.side);return}let{side:ce,reversed:Se,matrix:Be,twist:Ne,curl:tt,progress:He}=H,Ke=ce<0?_:v,k=ce<0?y:M,re=Ke.geo.attributes.position.array,se=Ke.geo.attributes.uv.array,le=gt[ce<0?0:1];ze.has(ce)||(le.set(re),ze.set(ce,{page:Ke,under:k,visible:k.face.visible,saved:le}),k.face.visible||(qo(k.face,k.source),st(k,0,0,!1,!1,-.0035)),k.face.visible=!0),t.updateWorldMatrix(!0,!1),Oe.copy(t.matrixWorld).invert().multiply(Be);let we=Se?-1:1;for(let Ie=0;Ie<u;Ie++){let R=we*(2*se[Ie*2]-1),G=mn*(se[Ie*2+1]-.5),j=tt+Ne*G,$=R*j,X=Math.abs(j)<1e-4?R:en($)/j,de=Math.abs(j)<1e-4?0:2*en($*.5)**2/j;B.set(X,G,de+we*Xo/2).applyMatrix4(Oe);let ge=Ie%(i+1)/i,Ae=.078+.055*(1-ge),Ee=Ve((He-Ae)/(.35-Ae)),We=3*Ie;re[We]=le[We]+(B.x-le[We])*Ee,re[We+1]=le[We+1]+(B.y-le[We+1])*Ee,re[We+2]=le[We+2]+(B.z-le[We+2])*Ee+.075*ge*ge*en(ti*Ee)}al(Ke.geo,i+1,s+1,ce),Ke.thicken()}let te=0,Pe=[];function ht(){let H=(ce,Se,Be=0,Ne=!1,tt=null)=>{let He=ce.attributes.position.array,Ke=Ne?ce.drawRange.count/(6*(D-1))+1:s+1,k=Ne?D:i+1,re=He.slice(0,Ke*k*3),se=new Float32Array(re.length),le=.005+.095*(Se<0?ie:1-ie);for(let we=0;we<Ke*k;we++){let Ie=we*3,R=Ne?z[we%D]*3:Ie,G=Ne?Math.floor(we/k)/(Ke-1):1,j=(le-Be)*G,$=Za*(R/3%(i+1))/i+.082+(Ne?.0015*en(5.2*G*Ke)*(1-G):0);se[Ie]=Se*($*K-j*pe),se[Ie+1]=o.p[R+1],se[Ie+2]=m+$*pe+j*K}Pe.push({g:ce,s:Se,original:re,target:se,width:k,rows:Ke,page:tt})};for(let{g:ce,s:Se}of ue)H(ce,Se,0,!0);for(let{g:ce,s:Se,slip:Be,lift:Ne}of L)Be.visible&&H(ce,Se,.0027-.001*Ne);for(let ce of[_,v,y,M])ce.face.visible&&H(ce.geo,ce.s,ce.verso?0:.0035,!1,ce)}function pt(H){if(te!==H){te||ht(),te=H;for(let{g:ce,s:Se,original:Be,target:Ne,width:tt,rows:He,page:Ke}of Pe){let k=ce.attributes.position.array;if(!H)k.set(Be);else for(let re=0;re<Be.length;re++)k[re]=Be[re]+(Ne[re]-Be[re])*H;al(ce,tt,He,Se),Ke?.verso&&Ke.thicken()}H||(Pe.length=0)}}let Mt=[new Ct,new Ct],wt=new Ct,At=new Ct,vn=!1;function dn(H){if(H&&Te(),!H&&!vn)return;vn=H>0;let ce=.0873,Se=Qs((H-.05)/.78);pt(Se*Se*(3-2*Se)),At.makeTranslation(-.987*H,0,.068+.0204*H),At.multiply(wt.makeRotationY(ti*H*.5)),At.multiply(wt.makeScale(1-(1-.01435/.027)*te,1,1-.42*te)),At.multiply(wt.makeTranslation(0,0,-.068));for(let Be=0;Be<2;Be++){let Ne=Mt[Be].makeTranslation(-1.0695*H,0,ce);Ne.multiply(wt.makeRotationY(Be?0:ti*H)),Ne.multiply(wt.makeTranslation(0,0,m-ce)),Ne.multiply(wt.makeRotationY((Be?1:-1)*be*H)),Ne.multiply(wt.makeTranslation(0,0,-m))}for(let Be of t.children)if(Be.updateMatrix(),Be.matrixAutoUpdate=!vn,vn){let Ne=Be.userData.board;Ne?Be.matrix.premultiply(Mt[Ne>0?1:0]):Be.matrix.premultiply(At)}}return{group:t,update:De,hit:Xe,sampleLeaf:nt,sampleBlock:Je,shut:dn,land:lt,setProfile:vt}}var Kd=[lo.width/32,lo.height/32],jd=`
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
`;var{abs:is,min:C_,max:cl,sin:R_,cos:I_,sqrt:Z3}=Math,Ts=N,P_=mn*.5,e0=new Ts,Qu=new Ts,t0=new Ts,Qd=new Ts,$3=new Ts(1,0,0),L_=new Ts(0,1,0),J3=new Ts(0,0,1);function K3(n,e){return{sheet:n,index:e,center:new Ts,axes:[new Ts,new Ts,new Ts],r:[0,0,0],extent:new Ts,body:null}}function ec(n,e){let{r:t,axes:i}=n;return t[0]*is(i[0].dot(e))+t[1]*is(i[1].dot(e))+t[2]*is(i[2].dot(e))}function j3(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=is(l.twist.value)*P_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(I_(d),0,R_(d)).applyQuaternion(c),i[1].copy(L_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let m=Xo*.55+.002+.27*is(h)+.51*f+cl(is(u.y),is(u.z));r[0]=a.x*I_(d)+a.z*is(R_(d))*(m+.635*is(u.x)),r[1]=P_*a.y,r[2]=a.z*(m+.135*is(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(ec(n,$3),ec(n,L_),ec(n,J3)),n.body=e}function Q3(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let m=d.center.dot(t)-u,x=ec(d,t);o=C_(o,m-x),a=cl(a,m+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let m=d.center.dot(t)-u,x=ec(d,t);c=C_(c,m-x),l=cl(l,m+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function eC(n,e,t){if(Qu.subVectors(e.center,n.center),is(Qu.x)>=n.extent.x+e.extent.x||is(Qu.y)>=n.extent.y+e.extent.y||is(Qu.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{t0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=t0.lengthSq();if(h<1e-10)continue;r=t0.multiplyScalar(1/Z3(h))}let o=Qu.dot(r),a=ec(n,r),c=ec(e,r),l=a+c-is(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?Q3(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;is(u)<i&&(i=is(u),Qd.copy(r).multiplyScalar(Math.sign(u)))}return Qd.multiplyScalar(i+2e-5),!0}function D_(n,e){n.offset.addScaledVector(Qd,e);for(let t of n.slabs)t.center.addScaledVector(Qd,e)}function n0(n){return n.center.x-n.extent.x}function tC(n,e){return n0(n)-n0(e)||n.index-e.index}function U_(n,e){let t=n.map(K3),i=m=>m.map((x,g)=>({slabs:x.map(p=>t[p-1]),index:g,offset:new Ts,mass:1})),s=i(e),r=i(n.map((m,x)=>[x+1])),o=[];function a(m,x,g){let p=m?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(j3(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(tC);let v=!1;for(let y=0;y<o.length;y++){let M=o[y],T=M.body,S=M.center.x+M.extent.x;for(let A=y+1;A<o.length;A++){let b=o[A],w=b.body;if(n0(b)>S)break;if(T===w||!eC(M,b,_>=3))continue;v=!0;let E=T.mass/(T.mass+w.mass);D_(T,E-1),D_(w,E)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,g);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new Ts;function d(m,x,g){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(g);let p=m?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,M){M>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=M,c[v]=y):M>h[v]&&(h[v]=M,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let M=v+1;M<n.length;M++){let T=n[M];if(!T.visible||t[v].body===t[M].body)continue;let S=cl(y.scale.x,y.scale.y)+cl(T.scale.x,T.scale.y);e0.subVectors(T.position,y.position);let A=e0.lengthSq()/(S*S);if(A>10)continue;let b=e0.dot(f)/S,w=cl(0,A-.78*b*b),E=(1-A*.1)/(1+w);_(v,M,E*(b>0?1:.48)),_(M,v,E*(b<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:ft,cos:Rt,PI:Pi,max:Un,min:It,sqrt:Li,ceil:As,round:Wi,exp:nC,abs:i0,hypot:ep}=Math,fs=2*Pi,eh=n=>n-Math.floor(n),Cr=(n,e=0)=>eh(ft(63.164*n+71.19*e+1.539)*43758.5453),th=(n,e)=>e<2?.5:n/(e-1),tp=(n,e,t)=>n+fs*(Wi((e-n)/fs)-Wi(t/fs)),s0=(n,e,t)=>e>=1?n:n*Ve(t/(1-e));function iC({count:n,w:e,h:t,t:i,gap:s},r){let o=As(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*It(1,.72+n*.08),u=It(3.75,Un(.44,o/12)),h=It(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Pi*u*f/(o-1),m=2*l*It(i0(ft(d)),i0(Rt(d)));h=It(h,ep(c*f/(o-1),m)/4.94)}return(f,d)=>{let m=th(f>>1,o),x=m*fs*u+Pi*(f%2)+i*.75,g=l*ft(x),p=l*Rt(x),_=(m-.5)*c;d(r,a?_:p,a?-p:_,g,h,-.22,.7*Rt(x),a?-.36:1.16,.11)}}function sC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(Un(e,t)*.338,It(e,t)*.44)*(.76+.26*r),l=Un(1,Wi(Li(n/8))),u=As(n/l),h=It(1.25,2*c*ft(Pi/Un(3,u))*.236/o.x,c*.84/(mn*l*o.y)),f=e<t,d=-.88+.12*ft(i*.4);return(m,x)=>{let g=fs*Math.floor(m/l)/u,p=g+i*.21,_=(m%l-(l-1)*.5)*h*2.83*o.y,v=.5*(g+.48*i)+.26-fs*Wi((.5*(g+.48*s)+.26)/fs),y=Rt(p),M=ft(p),T=Rt(d),S=ft(d),A=(c-_*Rt(v))*y,b=(c-_*Rt(v))*M,w=_*ft(v),E=Math.atan2(-S*M,T)+v,I=Math.asin(-S*y),U=tp(Math.atan2(T*y,-M),p+Pi/2,g+s*.21+Pi/2),z=b*T-w*S;x(a,f?-z:A,f?A:z,b*S+w*T,h,E,I,U+(f?Pi/2:0),0)}}function N_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=Wi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function rC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Un(1,Wi(Li(n/4.5))),c=It(e,t)*(.4+.092*s),l=N_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:m}=l(u),x=(d+1)/a,g=Ti(fs*(u-f)/m+d*2.39996)+.25*ft(i*.4+.54*x),p=.5+.5*Rt(i*1.03+x*1.35),_=Rt(7*g+.23*i),v=.085+.69*p+.18*(1-x),y=c*It(.68,(.25+.19*x)*1.75*(.93+.07*_)/Li(a)),M=n===1?0:c*(.2/a+.55*d/Un(1,a-1)+.1),T=It(1.47,y/(4*Un(r.x,.91*r.y)),c*(.12+x)*2.46/Un(4,m)/r.y),S=n===1?0:M+2*T*r.x*Rt(v),A=c*.67*(1-x)+2*T*r.x*ft(v);h(o,S*Rt(g),S*ft(g),A,T,.4+.16*p,-v,g,0)}}function oC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=It(7,Un(1,Wi(Li((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=It(e*.46,t*.76)*u,d=It(t*.46,e*.76)*u,m=It(f,d),x=N_(n-1,l,.5),g=ep(a*o.x,mn*.5*o.y),p=It(It(m*.225,1.22)/Un(o.x,o.y*.84),m*(.21+.42/l)/g);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*ft(i*.58),-.13,.1);return}let{first:y,index:M,count:T}=x(_-1),S=(M+1)/l,A=.21+.77*(1-S),b=fs*(_-1-y)/T+M*2.17,w=b+i*A,E=.23+.77*S,I=E*f*Rt(w),U=E*d*ft(w),z=m*E*.68*(h?ft(w):Rt(w)),D=1-z/36,V=.1*ft(.12*i+M*.87),ne=m*.77/l,q=2*m*E*ft(Pi/Un(3,T)),ue=It(1.06,ne*.31/o.y,q/(4.56*o.x)),Me=tp(Math.atan2(d*Rt(w),-f*ft(w)),w+Pi/2,b+Pi/2+s*A);v(c,D*(I*Rt(V)-U*ft(V)),D*(I*ft(V)+U*Rt(V)),z,ue*(.84+.16*S)*(.9+.15*Rt(2*w+M)),-.27+.26*ft(w),.27*Rt(w),Me+V,.048)}}function aC({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=It(n,Un(1,Wi(Li(n*e/(t*2.15))))),c=As(n/a),l=e*(.59+.24*s)/a,u=It(e*.134,t*.156,Li(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),m=h%a-(It(a,n-d*a)-1)*.5,x=n===1?.5+.33*ft(i*.63):eh(Cr(h)+i*(.058+.062*Cr(h,1))),g=It(x,1-x)/.09,p=Ve(g),_=i*(1.15+Cr(h,4))+h,v=(m+(Cr(d,2)-.5)*.81)*l+ft(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*Rt(_))*u;f(s0(o,r,g),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*ft(_*.86),.64*Rt(_),.28*ft(_*.53),.08*ft(_*1.3))}}function cC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(e,t)*(.12+.14*s),a=Un(1,Wi(Li(n*.84))),c=As(n/a),l=It(o*(n===1?.72:.36),Li(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*ft(h*.84)+o*.5*Rt(f*7+h),.22*t*ft(h*1.3+.32)+.04*t*Rt(h*3)];return(h,f)=>{let d=Math.floor(h/a),m=It(a,n-d*a),x=th(d,c),g=.79*i-2.85*x,p=d*2.4+g+fs*(h%a)/m,[_,v]=u(g,x),y=u(g+.02,x),M=ft(4.2*i+x*9+Cr(h)*.6),T=m<2?0:o*(.53+.53*x)*(.93+.14*Cr(h,1)),S=m<2?l:It(l,o*(.53+.53*x)*.368*ft(Pi/m)),A=(d-(c-1)*.5)*5.5*l+1.6*Rt(.72*i);f(r,_+T*Rt(p),v+T*ft(p),A,S*(.73+.33*Cr(h,3)),-.48+.19*M,.26*Rt(p),Math.atan2(y[1]-v,i0(y[0]-_)+.015)*.6,.48*M)}}function lC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(n,Un(2,Wi(Li(n*e/t*2.35)))),a=As(n/o),c=It(e*.72/o,t*.45/a)*(.69+.31*s),l=It(c*.57,t*.134),u=(.5-.5*Rt(i*.74))*(n+3)-1,h=-.32,f=.46,d=ft(h),m=Rt(h),x=ft(f),g=Rt(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,M=v%2?-1:1,T=Ve((u-p)/2.75)*1.17,S=(y-(It(o,n-v*o)-1)*.5)*c*M+M*1.414*l*ft(T),A=1.414*l*(Rt(T)-.43),b=(v-(a-1)*.5)*l*4.38,w=S*m+b*d,E=b*m-S*d,I=d*M*ft(T);_(r,w,A*g-E*x,A*x+E*g,l,Math.atan2(x*Rt(T)-g*I,-x*M*ft(T)-g*d*Rt(T)),Math.asin(m*g),Math.atan2(m*x,-d),.01)}}function uC({count:n,w:e,h:t,t:i,gap:s},r){let o=As(Li(n*.36)),a=As(n/(o*o)),c=It(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*ft(i*.42);return(h,f)=>{let d=h%o,m=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),g=(m+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(m-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*ft(u)+_*Rt(u),M=u+(g?Pi/2:0),T=.51;f(r,p*Rt(u)-_*ft(u),v*Rt(T)+y*ft(T),y*Rt(T)-v*ft(T),c,Math.atan2(-Rt(T)*Rt(M),ft(T)),Math.asin(-Rt(T)*ft(M)),Math.atan2(ft(T)*ft(M),Rt(M)),0)}}function hC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=It(6,Un(.66,n/17)),u=It(e*.339,t*.375)*(.73+.28*r),h=It(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=ft(f),m=Rt(f);return(x,g)=>{let p=U=>n<5?th(x,n):(x+.5-U*It(3,n*.085))/n,_=U=>{let z=p(U);return(z*l+(n<5?0:Math.floor(z)*(Wi(l)-l)))*fs+U*.49},v=n<5?p(i):eh(p(i)),y=_(i),M=_(s)+Pi/2,T=y+Pi/2,S=ft(T),A=Rt(T),b=u*Rt(y),w=(v-.5)*t*(.53+.09*r),E=n<5?1:It(v,1-v)*It(n,24),I=.01+.99*Ve(E);g(s0(c,a,E),u*ft(y),w*m-b*d,w*d+b*m,h*I,Math.atan2(d,m*A)-Pi/2,Math.asin(m*S),tp(Math.atan2(d*S,A),T,M),.008)}}function fC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(e,t)*(.41+.16*r),l=Un(1,Wi(Li(As(n/6)*.71))),u=As(As(n/6)/l),h=It(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*ft(i*.5);return(m,x)=>{let g=m%6,p=Math.floor(m/6),_=g>=4,v=g===4?1:-1,y=_?0:Ti(g*Pi/2),M=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,A=_?v*c*.5:S,b=_?-v*S:c*.5,w=T*Rt(M)+b*ft(M),E=-T*ft(M)+b*Rt(M),I=ft(d),U=Rt(d);x(a,w,A*U-E*I,A*I+E*U,h,Math.atan2(I,U*Rt(M))-(_?v*Pi/2:0),Math.asin(U*ft(M)),tp(Math.atan2(I*ft(M),Rt(M)),-M,-(.67+.36*s+y)),0)}}function dC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=It(e,t)*(.275+.15*r),l=It(c*.31,c*.91/Li(n));return(u,h)=>{let f=v=>n===1?.58+.31*Rt(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*fs+v*.58,m=eh(f(i)),x=d(i),g=.054+.946*Li(m),p=It(m,1-m)*15,_=d(s)+1.24;h(s0(a,o,p),c*g*Rt(x),c*g*ft(x),-9*(1-m)**2+1.3*m,l*(.012+g*Ve(p)),-.19+.75*(1-m),.09+.52*(1-m),x+1.24-fs*Wi(_/fs),.15*(1-Ve((n-100)/120)))}}function pC({count:n,w:e,h:t,t:i,gap:s},r){let o=Un(1,Wi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=It(n,Un(1,Wi(Li(n*e/(o*t))))),l=As(n/(o*c)),u=As(n/(c*l)),h=e*a/c,f=t*a/l,d=It(e*.145,t*.18,.24*Li(e*t/n),h/6.92,f/6.92,3.5/u),m=.24*ft(i*.4),x=Rt(m),g=ft(m);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,M=i*(.22+.24*Cr(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*ft(i*.72+v*2.4))+.54*d*Rt(M),S=f*(y-(l-1)*.5+.37*Rt(i*.62+v*1.75))+.54*d*ft(M*1.1),A=d*(6.85*(v-(u-1)*.5)+.46*ft(M*.74));_(r,T*x+A*g,S,A*x-T*g+1.5*ft(i*.33),d*(.76+.41*Cr(p)),ft(M*.5)*.8,Rt(M*.77)*.95,(Cr(p,1)-.5)*1.16+.63*ft(M*.4),.09*ft(M))}}function mC({count:n,w:e,h:t,t:i,gap:s},r){let o=Un(1,Wi(Li(n*1.2))),a=As(n/o),c=.64+.35*s,l=It(e,t)*.4*c,u=It(e*.14,t*.157,Li(e*t/n)*.19,3.65/a,l*.358*ft(Pi/Un(o,2))),h=eh((i+1.6)/7.6),f=(1-nC(-h*6.4))*(1-Ve((h-.775)/.225)),d=Ve((f-.48)/.42);return(m,x)=>{let g=Math.floor(m/o),p=It(o,n-g*o),_=th(g,a),v=Ti(g*2.39996+.5+fs*(m%o)/p),y=.49+.47*Li(_),M=f*c*y,T=It(u,l*y*.39*ft(Pi/Un(p,2))),S=u*((g-(a-1)*.5)*5.1*f+.024*(m-(n-1)*.5));x(r,e*.4*M*Rt(v),t*(.41*M*ft(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*Rt(m)*1.34,d*ft(m*.71)*1.01,f*v,.16*d*(1-f))}}function gC({count:n,w:e,h:t,gap:i,trim:s},r){let o=It(n,Un(1,Wi(Li(n*e/t*.71*s.y/s.x)))),a=As(n/o),c=It(e/(o*4*s.x),t/(a*mn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),mn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var xC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function vC(n,e,t){let s=(n?.length>1?n:xC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+ep(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Un(0,It(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Un(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function yC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=vC(r,e*c,t*c),h=Un(1,n-1),f=It(.065,.75/h),d=Un(.7,o.x,o.y*.82),m=It(1.34,e*.14,t*.16,Un(.048,u*(.59-.23*s)/(h*d))),x=It(.85*m,9/h),g=x/(.85*m);return(p,_)=>{let v=th(p,n),[y,M]=l(v),T=l(v-f),S=l(v+f),A=S[0]-T[0],b=S[1]-T[1];ep(A,b)<1e-5&&(A=y-T[0],b=M-T[1]);let w=Math.atan2(b,A),E=x*h*(v-.5+.017*ft(i*.94+v*8))+.3*ft(i*.71),I=1-E/36;_(a,y*I,M*I,E,m*I,.069*g*ft(i+v*9),.076*g,w,.018*g)}}var F_={dna:iC,mobius:sC,petals:rC,solar:oC,rain:aC,flock:cC,domino:lC,rooms:uC,stairs:hC,cube:fC,drain:dC,float:pC,burst:mC,fabric:gC,path:yC};var{sin:Es,cos:fo,PI:o0,min:wi,max:ll,sqrt:tc}=Math,r0=2*o0,z_=Object.fromEntries(ui.map((n,e)=>[n,e]));function _C({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*Es(i*.71),f=wi(l*.198,c*.32),d=4*f*r.x,m=wi(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*Es(i*.4)),g=ll(1.25,m/d*.38),p=T=>Math.tanh((T-x)/g),_=p(0),v=1/(p(n)-_),y=wi(.43,(.994*d/m-1/n)/ll(1e-5,v/g-1/n)),M=T=>m*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let A=M(T),b=M(T+1),w=Math.acos(wi(.996,(b-A)/d)),E=(A+b)*.5,I=d*(.23-.5*Es(w)),U=-I*Es(h);S(o,E*fo(u)-U*Es(u),E*Es(u)+U*fo(u),I*fo(h),f,h,0,u,w)}}function MC({count:n,w:e,h:t,spin:i,gap:s},r){let o=wi(e,t)*(.31+.145*s)*wi(1,tc(n/7)),a=wi(wi(e,t)*wi(.159,.321/tc(n))*(1.09-.18*s),o*.814/tc(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=Ti(h*tc(o0*1.41*n))+i,d=o*fo(h)*Es(f),m=o*Es(h);u(r,d*fo(c)-m*Es(c),d*Es(c)+m*fo(c),o*fo(h)*fo(f),a,-h,f,c,-.09)}}function wC({count:n,w:e,h:t,t:i,gap:s},r){let o=wi(n,ll(1,Math.round(tc(n*e/t*.37)))),a=Math.ceil(n/o),c=wi(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*wi(1,(a-1)*.52,.72+a*.04),u=wi(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),m=wi(o,n-d*o),x=a===1?0:d/(a-1)-.5,g=(h%o-(m-1)*.5)*(d%2?-1:1),p=Es(i*1.17-x*6.4-g*.51),_=x*13+.46*p,v=1-_/36,y=g*c/o+x*e*.25,M=-x*l+u*(.5*p-.2*g);f(r,y*v,M*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function bC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=wi(5,ll(1,tc(n)*.36)),c=wi(e*wi(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=wi(1.34,t/a*.19,e*.15,c*.65/tc(n));return(h,f)=>{let d=n===1?.5:h/(n-1),m=Ti(r0*a*d)+i,x=c*(.175+.825*d),g=x*fo(m),p=x*Es(m)+c*.12*Es(d*5+i),_=(d-.55)*l-g*.225,v=x*Es(o0*wi(.5,a/ll(1,n-1)))*.444/r.x;f(o,p,_,g,wi(u*(.28+.72*d),v),-.34,m,.26,.1)}}var k_={accordion:_C,sphere:MC,cascade:wC,vortex:bC,...F_},SC=Object.keys(k_);function O_(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of SC){let g=e.weights[z_[x]]||0;if(!g){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||g===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/r0)*r0,M=g*e.expanded;a.push(k_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:M,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},g)),l+=g,u=ll(u,g)}let h=x=>e.weights[z_[x]]||0,f=h("fabric"),d=h("accordion"),m=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:m,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var nh=`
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
`;function TC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function G_(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Ns(n);s.generateMipmaps=!1,s.minFilter=Vi;let r={value:new qt(0,0,0,0)},o={value:0},a={value:new Ye},c={value:s},l={value:0},u=new qt(0,0,0,0),h={value:new Ye},f=0,d=[],m=!1,x=!1;function g(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let M of _){if(M?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,Yh(M,v/y).size*4.8)),S=w=>(1-M[w].x)*v,A=w=>M[w].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let b=(w,E,I=!1)=>{i.lineWidth=E*T,i.beginPath();for(let U of w)i.lineTo(S(U),A(U));I&&(i.closePath(),i.fill()),i.stroke()};b([0,1,2,5,9,13,17],21,!0);for(let w of[1,5,9,13,17])b([w,w+1,w+2],w===1?15:12),b([w+2,w+3],w===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),A(0)),i.lineTo(S(0)+(S(0)-S(9))*4,A(0)+(A(0)-A(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:g,hands(_){d=_,p(_),l.value=_.length?1:0},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([TC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,m=!0):m&&(m=!1,p(d),l.value=d.length?1:0)}}}var np=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/mn,n*(s?.88:.84)/(t?4:2));function W_(n,e,t,i,s,r,o){let a=t*np(e/t,o?.96:Xh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*mn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function X_(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),a0(u,s,l+1,r,o,a,c),h&&f.scale){let d=Ve(h.phase);for(let m in u)u[m]=f[m]+(u[m]-f[m])*d}return u}}function a0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=Ve(u/(l+u||1)),f=e.spread,d=e.pitch,m=t-e.fanAt,x=Math.abs(m),g=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(m)*(.74*g+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,M=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*g-.075*x+.018*Math.tanh(m*3),S=1-Ve(x),A=_*(1-.32*Math.abs(p)),b=i/2,w=em(t-e.ringAt,i),I=1.48*(Math.tanh(.276*w)/Math.tanh(.276*b))+(Math.PI-1.48)*w/b,U=Math.sin(I),z=Math.cos(I),D=(1-z)/2,V=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(w)*.19)),ne=U*a*(.37+.03*d),q=c*(-.14+D*(.26+.26*d)),ue=6.4-D*21-(o?3.5*Math.tanh(Math.abs(w)*.55):0)+U*(1-D)**3,Me=1-Ve((Math.abs(w)-.2)/2.8),ie=(F,O)=>F+(O-F)*h,be=ie(Math.exp(-x*1.1),Me),K=e.marks.get(o?.first||t)?.lift||0,pe=Math.max(0,K-.19);n.z=ie(T,ue)+pe*1.45;let W=1-n.z/36;return n.x=ie(y,ne)*W,n.y=(ie(M,q)+pe*c*.073)*W,n.scale=ie(A,V)/mn*W,n.fold=ie(S,1-Ve(Math.abs(w))),n.paper=ie(S,1-D),n.rx=ie(.055*S,(.04+D*(.09+.38*d))*(1-D)),n.ry=ie(-p*(.65+.37*f)*S,.5*I-.77*U),n.rz=ie(-p*(.49+.54*f),-.14*U),n.curl=.047+.124*(1-be),n.focus=be,n.shade=ie(.51+.49*Math.exp(-x*.34),.39+.34*(1-D)+.27*Me)+pe*.27,n}var{sin:rn,cos:ki,PI:Gn,max:ds,min:ni,abs:Zo}=Math,$t=(n,e,t)=>n+(e-n)*t,Xi=N,AC=`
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
   float t=at.y/${mn/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/mn}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${mn/2});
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
   paperUV=position.xy/vec2(2.,${mn})+.5;face=normal.z;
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
 }`;function CC(n,e,t){let s=ds(24,n*6),r=Array.from({length:ds(2,n)},()=>new Xi),o=new us(r,!1,"catmullrom",.42),a=new En,c=[],l=new Xt(new Float32Array((s+1)*9*3),3).setUsage(Ba),u=new Xt(new Float32Array(l.array.length),3).setUsage(Ba),h=new Xt(new Float32Array(l.array.length),3),f=[],d=[];for(let M=0;M<9;M++)f.push(ki(2*Gn*M/9)),d.push(rn(2*Gn*M/9));for(let M=0;M<=s;M++)for(let T=0;T<9;T++){let S=M*9+T,A=M*9+(T+1)%9,b=.9+.1*ki(T*6*Gn/9+M*.89);h.setXYZ(S,b,b,b),M&&c.push(S-9,A-9,S,A-9,A,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let m=new Ot(a,new jn({side:un,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new rt}},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));m.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",m.frustumCulled=!1;let x=new Xi,g=new Xi,p=new Xi,_=new Xi,v=new Xi;function y(M,T=n){if(m.visible=M>1e-4&&T>1,!!m.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(ni(1,(S+1)/s),g),S<s&&p.subVectors(g,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let A=0;A<9;A++){let b=f[A],w=d[A],E=b*_.x+w*v.x,I=b*_.y+w*v.y,U=b*_.z+w*v.z;u.setXYZ(S*9+A,E,I,U),l.setXYZ(S*9+A,x.x+M*E,x.y+M*I,x.z+M*U)}x.copy(g)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:m,points:r,update:y}}function q_(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Ar.translucency/100}}={}){let c=new yn;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ei(2,mn,Xo,32,16,1),u=new bn(4,4.8);function h(){return new jn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${mn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new Ye},d={value:0},m={value:0},x={value:0},g={value:new Xi},p={value:new rt},_={value:1},v={value:0},y=e.map(Y=>{let te=new On(Y);return te.colorSpace=Ln,te.anisotropy=4,te.needsUpdate=!0,te}),M=n.flat().map(Y=>{let te=y[Y-1],Pe=y[r[Y]-1],ht=new jn({vertexShader:AC,fragmentShader:EC,uniforms:{flexure:{value:new qt(0,0,0,0)},neighbourA:{value:new qt(0,0,0,0)},neighbourB:{value:new qt(0,0,0,0)},beforeLeaf:{value:new Ct},afterLeaf:{value:new Ct},bendPair:{value:new qt},proximity:{value:new Ye},...i,cloth:f,onTable:d,glass:m,transmission:a,browseLight:x,printScale:{value:te.repeat.y},verso:{value:Pe||te},otherHalf:{value:te},hasBack:{value:+!!Pe},fibres:{value:s},picked:{value:0},ink:{value:te},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:g,tint:p,gain:_,mist:v}}),pt=new Ot(l,ht);return pt.name="\u041B\u0438\u0441\u0442 "+Y,pt.userData.page=Y,c.add(pt),pt}),T=new Set(n.filter(Y=>Y.length>1).map(Y=>Y[0])),S=0,A=[];function b(Y,te){if(S!==Y){for(let Pe of A)Pe.dispose();S=Y,A=S?[-1,1].map(Pe=>Yd(l,Pe,S*.0032,mn)):[]}for(let Pe of M){let ht=Pe.userData.page,pt=y[ht-1],Mt=T.has(ht),wt=o(ht);Pe.geometry=S?A[Mt?0:1]:l;let At=wt?.shape==="svg"&&wt.stencil?te(wt.stencil)?.image:null,vn=pt.userData;if(!wt&&!vn.leaf||vn.leaf===wt&&vn.stencil===At)continue;let dn=e[ht-1];pt.image!==dn&&(pt.image.width=pt.image.height=1),pt.image=$d(dn,wt,Mt,At),pt.needsUpdate=!0,vn.leaf=wt,vn.stencil=At,vn.cut=!!wt&&wt.shape!=="none";let H=Pe.material.uniforms;i.paperTint&&(H.paperTint=wt?.paper?{value:new rt(_i[wt.paper].color)}:i.paperTint),Pe.material.uniformsNeedUpdate=!0}}let w=M.map(()=>{let Y=new Ot(u,h());return Y.visible=!1,c.add(Y),Y}),E=M.length,I=CC(E,g,v);c.add(I.mesh);let U=U_(M,n),z=new Float32Array(E),D=new Float32Array(E),V=new kn,ne=new kn,q=new Xi,ue=new Xi,Me=new kn,ie=new es(0,0,0,"ZYX"),be=new es(0,0,0,"YXZ"),K=new kn,pe=new kn,W=new Xi(0,0,1),F=M.map(()=>new Ct),O=new rt,Z={},fe=new kn,ve=new Xi,Le=new kn,je=new kn,L=X_(n.length),ye=new Xi,_e=new Xi(1,0,0),xe=new Xi(0,1,0),ae=new kn;function Ue(Y,te,Pe,ht,pt,Mt,wt){te.multiply(ae.setFromAxisAngle(xe,-Pe*ht));let At=Zo(Mt)<1e-4?1:rn(Mt)/Mt,vn=Zo(Mt)<1e-4?0:(1-ki(Mt))/Mt;Y.add(ye.set(Pe*(At+wt),0,-vn).applyQuaternion(te).multiplyScalar(pt))}let Ce,ke,vt,dt,P,C=new Float32Array(E).fill(NaN),Q=new Float32Array(E),he=Array.from({length:E},(Y,te)=>te),Re=n.map(Y=>Y[0]-1);function me(Y){let te=Y.marks,Pe=P?Re:he,ht=P?ke:Ce;Pe.sort((pt,Mt)=>(te.get(pt+1)?.order||0)-(te.get(Mt+1)?.order||0)||pt-Mt);for(let pt=0;pt<Pe.length;pt++){let Mt=Pe[pt],wt=ht[Mt],At=te.get(Mt+1),vn=0;if(At?.order)for(let dn=0;dn<pt;dn++){let H=Pe[dn],ce=te.get(H+1),Se=P?wt.span+ht[H].span+.02:2.02,Be=Zo((wt.x-ht[H].x)/wt.scale+At.x-(ce?.x||0));if(Be>=Se)continue;let Ne=Zo((wt.y-ht[H].y)/wt.scale+At.y-(ce?.y||0));if(Ne>=mn+.02)continue;let tt=Ve(ni(Se-Be,mn+.02-Ne)/.08);vn=ds(vn,tt*(Q[H]+.035+.19*(ce?.lift||0)))}Q[Mt]=vn+.56*(At?.lift||0)+1.2*rn(Gn*Ve(At?.turn||0))}}let at=new yn;c.add(at);let Ge=new Ei(2.07*t.x,2.93*t.y,.084),st=new fn({roughness:.65}),Qe=new fn({roughness:.86}),De=new Ru(.24,.016,8,56);for(let Y of[-1,1]){let te=new Ot(Ge,st);te.position.set(Y*3.42,Y*3.75,Y*2.7),te.rotation.set(-.88,-.14,-.24),te.scale.setScalar(1.46),at.add(te)}let Xe=Array.from({length:Math.ceil(n.length/5)},()=>{let Y=new Ot(De,Qe);return Y.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",Y.visible=!1,c.add(Y),Y}),nt=new Map,Je=O_();function ze(Y,te,Pe,ht,pt){let Mt=null,{expanded:wt,clock:At,travel:vn=0,weights:[dn,H,ce],page:Se,rx:Be,ry:Ne,flex:tt=Ar.flexLeaf/100}=Y,He=Ve(wt),[Ke=0,k=0,re=0,se=0,le=0]=Y.weights.slice(3),we=Y.options,Ie=we?.design,R=kr(we);R&&I.mesh.material.uniforms.dye.value.set(we.thread);let G=.45+.011*(Ie?.scatter??50),j=ni(1,te*1.22,Pe*1.38);at.visible=k*He>.001,at.visible&&(st.color.set(we?.binding||"#142544"),R&&Qe.color.set(we.thread),at.scale.setScalar(k*He*j*G));let $=Y.desk,X=($?.level||0)*dn;P=$?.sequence;let de=P?n.length:E,ge=Je(Y,de,te,Pe,t,(Ie?.scatter??50)/100);f.value.set(ge.cloth*He,At);let Ae=Ie?.forces,Ee=s_(Ae,te,Pe,At),Ze=!!Ae?.paper&&!Y.anchor&&X<.999?Ve((wt-.22)/.68)*(1-X):0;if(Ze)for(let Et=0;Et<E;Et++){let Fe=y[Et].userData.leaf,Mn=o_(Fe?.weight||Ie.weight||140,_i[Fe?.paper||we.paper]?.bulk);if(D[Et]=Mn.flex,P){let ct=P.pages[Et+1],Fn=ct.number-1;ct.side<=0?z[Fn]=Mn.mass:z[Fn]=(z[Fn]+Mn.mass)*.5}else z[Et]=Mn.mass}let et=Y.age??ds(0,At-(Y.branchTime||0)),Tt=ge.pleat+ge.cloth+ge.band,bt=ge.rigid+se+k+ce+ge.steps,kt=1-Tt-(ge.rigid-Tt)*.975-.9*ge.steps-.55*ge.cascade-se*(1-ni(1,1.02*G/de))-k*(1-ni(1,1.12*G/de))-ce*(1-ni(1,3.2/de)),zt=bt>.99999&&ds(ge.strongest,ce,se,k)>.99999&&wt===1,Ft=Ze&&Ae.settle?et/Ae.drop:0,it=Ve((Ft-.4)/.6)*Ze,Dt=Ze&&Ae.collisions?Ve((Ft-.1)/.215)*Ze:0,Nt=Ve((de-30)/135);Dt&&ge.cloth&&(f.value.x*=1-Dt),it&&(at.scale.multiplyScalar(1-it),at.visible=at.visible&&it<.999,f.value.x*=1-it);let hn=Ke+k+re+se+le+ge.total,xs=!!P;for(let Et of Xe)Et.visible=!1;let tn=Ve(($?.fan||0)+($?.ring||0));x.value=tn*X*He,Ze&&(x.value=ds(x.value,Ze)),d.value=X*He*(1-tn),m.value=($?.glass||0)*d.value,(te!==vt||Pe!==dt)&&(vt=te,dt=Pe,Ce=Nx(n,te,Pe),ke=n.flatMap(Et=>{let Fe=Ce[Et[0]-1],Mn=Ce[Et.at(-1)-1],ct={...Fe,x:(Fe.x+Mn.x)*.5,span:Et.length};return Et.map(()=>ct)})),g.value.fromArray(ht.loc).normalize(),p.value.set(ht.key).lerp(O.set(ht.edge),.11),_.value=pt,v.value=.91*H,c.rotation.set(Be*He,Ne*He,0,"YXZ");let rs=Ze&&Ae.collisions?bt*Ze:0;if(c.position.set(0,0,0),Ee&&rs>0){let Et=Ee(c.position,0,.5,rs*(1-it),Ie.weight/140);c.position.set(Et.dx,Et.dy,Et.dz),Et.angle&&c.rotateOnAxis(Ae.axis==="z"?W:Ae.axis==="y"?xe:_e,Et.angle)}let nn=te<.88,ci=nn?ni(Pe*.695,te*.88):ni(1.28,Pe*1.32,te*.536),Zn=Ve((de-32)/100),Nn=(P?1.02:1.27)*(1-Zn*(nn?.18:.07)),Dn=ni(1,te/.95),vs=Ve((ni(H,wt)-.45)/.55),Ni=Ve((de-1)/14),di=ds(0,de-(P?16:28))*.5*(1-ki(vn*.236))*vs,ra=1-(1-H)**2,Lp=4*H*(1-H),gc=1-.19*rn(Gn*wt)**2,Il=$?.held||$?.hover,oa=(P?ke:Ce)[Il-1],aa=$?.marks.get(Il),ca=0;if(X>0){me($);for(let Et of $.marks.values())ca=ds(ca,Ve(Et.focus))}for(let Et=0;Et<E;Et++){let Fe=M[Et],Mn=Et+1,ct=Fe.material.uniforms,Fn=P?.pages[Mn],Pt=Fn?ke[Et]:Ce[Et],Hn=Fn?.first||Mn,Tn=Fn?.side||0,Bt=(Fn?.number||Mn)-1,os=Bt/ds(1,de-1),To=$?.marks.get(Hn),Ll=$?.selected===Hn,wn=Ve(To?.focus||0),Dp=To?.lift||0,Up=Tn&&Ll&&$.crease||0;ct.joinSide.value=Tn;let B0=Pt.x+(To?.x||0)*Pt.scale,V0=Pt.y+(To?.y||0)*Pt.scale,Dl=oa&&!$.close?Math.exp(-((oa.x+(aa?.x||0)*Pt.scale-B0)**2+(oa.y+(aa?.y||0)*Pt.scale-V0)**2)/(Pt.scale**2*9)):0,Ao=r[Mn],gi=w[Et];ct.ink.value=(Ll||wn)&&Y.hd?.(Mn)||y[Et],ct.otherHalf.value=(Ll||wn)&&Tn&&Y.hd?.(Mn-Tn)||y[Et-Tn],ct.verso.value=(Ll||wn)&&Ao&&Y.hd?.(Ao)||y[Ao-1]||y[Et],ct.focal.value=d.value*wn,ct.defocus.value=X*He*ca*(1-wn)*Ve((wt-.58)/.42),ct.picked.value=Y.pointed===Hn?1:Ll&&Y.t==null?d.value*(1-wn)*Ve((wt-.7)/.3):0,ct.opacity.value=1,Fe.material.polygonOffset=!1,ct.proximity.value.set(0,0),ct.flexure.value.set(0,0,0,0),Fe.material.transparent=m.value>.001,Fe.material.depthWrite=!Fe.material.transparent;let xc=Y.anchor===Hn,la=Zo(Hn-Se)/E,Uh=Y.anchor&&!xc,[H0,G0]=Uh?[.32+.27*la,.635-.25*la]:i_(Ae?.lag||0,os,la,ge.vortex),Ul=Ze?z[Bt]:1,tw=Ze*(Math.sqrt(Ul)-1)*.52,Yt=Ve((wt-H0)/G0-tw*rn(Gn*Ve((wt-H0)/G0))*.32);Fe.visible=Yt>2e-4;let Nh=!!(!Fn&&To?.back&&Ao),Nl=xc?Tn||((Nh?Ao:Mn)===Se?-1:1):Hn<=Se?-1:1,ua=Tn?Hn<Se?-1:1:Nl,Fh=Tn?0:Nl,Nr=rn(Gn*Yt),ha=os*Gn*2.35-At*.66-.91,Fl=ki(ha),W0=.35*rn(At*.71+Pt.x*.22+Pt.row*.63),Np=Bt*.604+vn*.19,X0=(1-vs)*(1-Ve((Bt-di)/18)),q0=$t(ni(3,de*.48),4.72,Ni)+.38*rn(Bt*.158+At*.55)+X0*3.1,nw=$t(13-Bt*2,36-(12.4+(Bt-di)*(P?1.19:.765))*Dn,Ni),Y0=Np-Gn/2;if(Y.t!=null){let xt=Y.branchTime!=null||Y.t<26.9?0:7.643999999999999;C[Et]=Math.round((Bt*.604+xt*.19-Gn/2)/(2*Gn))}else(H===0||H===1&&Yt===1||Number.isNaN(C[Et]))&&(C[Et]=Math.round(Y0/(2*Gn)));let Z0=nn?17.1:20.1,$0=(os-.5)*Z0+.55*rn(ha),J0=3.1*rn(ha)+.41*rn(2*ha+.34),iw=4.05*Fl*ci*gc,sw=(nn?-J0:$0)*ci*gc,rw=(nn?$0:J0)*ci*gc,ow=Pt.x,aw=Pt.y+W0*.21;q.set((ow*dn+sw*ce)*(1-H)+q0*ki(Np)*Dn*ra,(aw*dn+rw*ce)*(1-H)+q0*rn(Np)*Dn*ra,(W0-Pt.x**2*.008)*dn+(nw-16*X0)*H+iw*ce);let K0=(dn*Pt.scale+H*Dn*(P?1.035:1.29)+ce*ci*gc*Nn)*(1-.44*Lp),j0=.07*rn(At+Pt.row)*dn-.46*H,Q0=-Pt.x*.015*dn+.2*H,ex=.012*rn(At+Pt.x*.21)*dn,tx=0;if(hn){let xt=(yt,Xn,xi,li,$n,_r=0,zn=0,vi=0,Fr=0)=>{q.x+=yt*Xn,q.y+=yt*xi,q.z+=yt*li,K0+=yt*$n,j0+=_r*yt,Q0+=zn*yt,ex+=vi*yt,tx+=yt*Fr};for(let yt of ge.active)yt(Bt,xt);if(Ke){let yt=Pt.scale,Xn=ni(G,1.74*yt),xi=Pt.x*1.03+rn(At*.72+Bt*3.8)*.72*Xn,li=Pt.y+ki(At*.81+Bt*1.19)*.64*Xn,$n=(Math.round(2*Pt.x/(4.58*yt))&2)+(Pt.row&1),_r=de<3?1.6*rn(Bt*.45+At*.46):yt*(($n-1.5)*2.8+.32*rn(Bt*.45+At*.46)),zn=nt.get(Hn);if(Y.t!=null?zn=null:!zn&&Y.cursor&&(zn={x:0,y:0,dx:0,dy:0,t:At},nt.set(Hn,zn)),zn){let vi=ni(.05,ds(0,At-zn.t));zn.t=At;let Fr=xi-(Y.cursor?.x??0)*te,Eo=li-(Y.cursor?.y??0),da=Y.cursor?G*65/(1+Fr*Fr+Eo*Eo)**1.62:0;for(let as of["x","y"])zn["d"+as]=(zn["d"+as]+vi*(da*(as==="x"?Fr:Eo)-zn[as]*14))*Math.exp(-vi*3.8),zn[as]+=zn["d"+as]*vi}xt(Ke,xi+(zn?.x||0),li+(zn?.y||0),_r,yt*.87,.3*ki(Bt+At),.29*rn(At+Bt*.86),.14*ki(At*.62+Bt)+(zn?.x||0)*.13)}let Jt=j*G;if(k){let yt=Math.floor(Bt/5),Xn=(yt*1.3+Bt*.27)/ds(1,Math.floor((de-1)/5)*1.3+(de-1)*.27)-.5;xt(k,Xn*4.85*Jt,Xn*7.5*Jt,Xn*5.7*Jt,j*1.42,-.92,.1,-.28)}if(se){let yt=os-.5;xt(se,yt*9*Jt,yt*5*Jt,yt*14*Jt,1.72*j,-.42,-.65,.08)}if(re){let yt=te<Pe*1.14,Xn=Math.floor(Bt/3),xi=Math.ceil(de/3),li=ni(3,de-Xn*3),$n=Bt%3-(li-1)/2,zn=18+((xi-1)*(.5-.5*ki(At*ni(.18,5/ds(1,xi-1))))-Xn)*7.9,vi=(yt?3.2:4.48)*(.91+.21*G),Fr=7.98*(yt?Pe:te),Eo=7.98*(yt?te:Pe),da=ni(1.14,Eo/(yt?4.6:3.26),Fr/((li-1)*vi+(yt?3.08:4.24))),as=$n*vi*da,zl=Ve((zn-18)/13)*(Eo*.64+da*2.7)*(Xn%2?-1:1);xt(re,yt?zl:as,yt?as:zl,zn,da,yt?.32*$n:0,yt?0:-.42*$n)}if(le){let yt=Y.placements?.get(Hn);yt?xt(le,yt.x*ni(1,te),yt.y,yt.z,yt.scale,0,yt.tilt*Gn/180,yt.angle*Gn/180):xt(le,Pt.x,Pt.y,-.35+rn(Bt*.47)*.3,Pt.scale*.94)}}if(Me.setFromEuler(ie.set(j0*Yt,Q0*Yt,(ex+(Y0-2*Gn*C[Et])*H)*Yt)),ce){let xt=Z0/(2.35*Gn)+.55*Fl,Jt=3.1*Fl+.82*ki(2*ha+.34),yt=-4.05*rn(ha);K.setFromEuler(be.set(Math.atan2(Jt,Math.hypot(xt,yt))*ce*Yt,Math.atan2(-xt,-yt)*ce*Yt,(.54*Fl+.19*rn(ha+.73))*ce*Yt)),nn&&K.premultiply(pe.setFromAxisAngle(W,Gn/2*ce*Yt)),Me.premultiply(K)}let zh=rn(Bt*.145+4.4*Yt);Fe.position.set($t(Fh,q.x,Yt)+Nr*(ua*(nn?.31:.92)+.24*zh),q.y*Yt+Nr*.69*rn(Bt*.112+Yt*2),$t(.084+.025*(1-la),q.z,Yt)+Nr*(.93+.49*zh)),Fe.scale.setScalar($t(.984,K0,Yt)*(1-(nn?.21:.07)*Nr)),Fe.quaternion.setFromEuler(ie.set(0,-Fh*(Y.hinge||0)*(1-Yt),0)).multiply(Me),Nr&&Fe.rotateY(Nr*(-ua*.62+.17*zh));let $s=$t(Y.hinge||0,.04*dn+.11*H+.07*ce*(1-Zn)+tx,Yt)+Nr*.15*tt;ct.curl.value=(.13*dn+.33*H+.21*ce+.082*rn(Bt*.17+1.45*At))*Yt+Nr*ua*.56*tt,Tn&&(ct.curl.value*=.45),ct.curl.value*=1-.88*hn,ct.twist.value=0,ct.twist.value=(.057+.035*ce)*rn(At*1.18+Bt*.122)*Yt+Nr*.13*zh*tt,ce&&P&&!Tn&&(ct.curl.value*=1-.55*ce,ct.twist.value*=1-ce),ct.shade.value=$t(.59,1,Yt)*(.97-.21*ce*(1-Fl)-.035*ki(Bt*.84)),Y.pointed===Hn&&(ct.shade.value+=.22);let Ls=X*Yt,fa=0,nx=(Y.anchor?Ve((wt-.94)/.06):Ve((Ls-.84)/.16))*(1-tn);if(gi.visible=nx>.001&&wn<.56,Fe.renderOrder=Ls>.8?2+(To?.order||0)+(wn>.05?1e6:0):0,Ls>0){let xt=Dp*.56+Dl*.047,Jt=Ve(To?.turn||0),yt=rn(Jt*Gn),Xn=.012+Pt.scale*(Q[Hn-1]+.047*Dl),xi=11.4*wn;q.set($t(B0,0,wn),$t(V0,0,wn),Xn+xi),Fe.position.lerp(q,Ls);let li=$t(Pt.scale,15.96*np(te,Pe,Tn,Up,!1)*(1-xi/36),wn);if($s=$t($s,.018+.04*wn+.48*Up,Ls),Fe.scale.setScalar($t(Fe.scale.x,li,Ls)),fa=Gn*Jt*Ve(Ls),Me.setFromEuler(ie.set((-.12*xt-.023*Dl)*(1-wn),.08*Dp*(1-wn),.016*rn(Bt*3.1)*(Dp+Dl)*(1-wn))),Fe.quaternion.slerp(Me,Ls),ct.curl.value=$t(ct.curl.value,(.013+.006*ki(Bt*7)+xt*.24+yt*.34)*(1-.68*wn),Ls),ct.twist.value=$t(ct.twist.value,(.009+.028*Dl)*rn(Et*.28)*(1-wn),Ls),gi.visible){let $n=ni(1,Xn/Pt.scale+wn*4),_r=gi.material.uniforms;_r.width.value=ds(.07,Zo(ki(Gn*Jt))),_r.penumbra.value=.067+.54*$n,_r.opacity.value=(.39-.23*$n)*nx*(1-Ve(wn/.56))*(1-.65*yt),gi.scale.set(Pt.scale,Pt.scale,1),gi.position.set(Fe.position.x+Pt.scale*(.029+.22*$n),Fe.position.y-Pt.scale*(.041+.31*$n),-.04),gi.renderOrder=1}if(Uh){let $n=rn(Gn*Yt);Fe.position.set($t(Fh,q.x,Yt)+ua*$n*((Tn?2.1:1.17)+.46*la),q.y*Yt+$n*(.28*rn(Pt.row*1.17)+.29*ua),$t(.078+.042*(1-la),ni(q.z,1.65),Yt)+$n*(.55+.48*la)),Fe.scale.setScalar($t(.984,Pt.scale,Yt)),Fe.quaternion.setFromEuler(ie.set(0,-Fh*(Y.hinge||0),0)).slerp(Me,Yt),fa=Gn*Jt*Yt,Fe.rotateY(-ua*$n*.62),gi.visible&&(gi.position.x=Fe.position.x+Pt.scale*.03,gi.position.y=Fe.position.y-Pt.scale*.04),ct.curl.value=$t(.04,ct.curl.value,Yt)+$n*.28*ua*tt,ct.twist.value*=Yt}}if(tn>0&&Ls>0){let xt=Fn?L($,de,te,Pe,Fn):a0(Z,$,Bt+1,de,te,Pe),Jt=tn*(Uh?Ve((Yt-.33)/.67):Ls),yt=Fn?0:Math.sin(Ve(To?.turn||0)*Gn);Fn&&(fa*=1-Jt),ve.set(xt.x*(1-wn),xt.y*(1-wn),$t(xt.z+yt*3.25,11.4,wn));let Xn=15.96*np(te,Pe,Tn,Up,!0)*(1-11.4/36),xi=$t(xt.scale,Xn,wn),li=$t((Tn?.048:xt.curl)*xt.paper+.16*yt,.011,wn);fe.setFromEuler(ie.set(xt.rx*(1-wn),xt.ry*(1-wn),xt.rz*(1-wn))),$s=$t($s,.06*xt.paper+.48*$.crease*xt.fold,Jt),Fe.position.lerp(ve,Jt),Fe.scale.setScalar($t(Fe.scale.x,xi,Jt)),Jt===1?Fe.quaternion.copy(fe):(Le.copy(Me).invert().multiply(fe),Fe.quaternion.multiply(je.identity().slerp(Le,Jt))),tn>.5&&(Fe.renderOrder=wn>.05?1e6:2),ct.curl.value=$t(ct.curl.value,li,Jt),ct.twist.value=$t(ct.twist.value,.03*rn(Mn*.48)*(1-wn)*xt.paper,Jt),ct.shade.value=$t(ct.shade.value,$t(xt.shade,1,wn),Jt)}let ix=ge.rigid+se+k+ce*Zn*.88;if(ix){let xt=1-ix*Yt;ct.twist.value*=xt,ct.curl.value*=xt}if(ge.cloth){let xt=ge.cloth*Yt;!Tn&&de>1&&Fe.translateX((Bt===0?1:-1)*Fe.scale.x*t.x*xt)}if(Ee&&!xc&&!Uh&&Yt>0&&rs<1){let xt=Ee(Fe.position,Bt,os,Yt*(1-Ls*.96)*(1-rs),Ul);Fe.position.x+=xt.dx,Fe.position.y+=xt.dy,Fe.position.z+=xt.dz,xt.angle&&(Ae.axis==="x"?Fe.rotateX(xt.angle):Ae.axis==="z"?Fe.rotateZ(xt.angle):Fe.rotateY(xt.angle)),ct.curl.value+=xt.curl,$s+=xt.curl*.45}let vc=0;if(Ze&&Yt>0){let xt=Ze*Yt,Jt=Ae.collisions?ds(0,kt):1,yt=At*2.35+Bt*2.39996-.29*Ul,Xn=Jt*(.026+Ae.wind*76e-5+Ae.noise*55e-5)*xt/Math.sqrt(Ul);if(Fe.rotateX(Xn*rn(yt)),Fe.rotateZ(.43*Xn*ki(yt*.83)),Ae.settle){let zn=a_(et,Ae.drop,Ul,os),vi=xt*zn.slide;vc=xt*zn.rest;let Fr=Pt.scale*(.022+zn.hop+1.25*zn.impact);if(Fe.position.lerp(q.set(Pt.x,Pt.y,Fr),vi),ge.pleat&&Dt){let as=Dt*(1-vi)*ge.pleat*Pt.scale,zl=de>110?10:de>40?7:4;Fe.position.z+=as*(Bt*3%zl-(zl-1)*.5)*2.32}let Eo=$t(Fe.scale.x,ni(Fe.scale.x,Pt.scale*(.73-.17*Nt-.15*ge.pleat)),Dt),da=$t(vi,Ve((vi-.78)/.22),Dt);if(Fe.scale.setScalar($t(Eo,Pt.scale,da)),Fe.quaternion.slerp(ne,vi),$s=$t($s,.004,vi),ct.curl.value=$t(ct.curl.value,.008+zn.hop*.24,vi),ct.twist.value*=1-vi,ct.shade.value=$t(ct.shade.value,1,vi),vi>.6){let as=gi.material.uniforms;gi.visible=!0,as.width.value=1,as.opacity.value=Ve((vi-.6)/.4)*(.16+.22*vc),as.penumbra.value=.07+.53*(1-vc),gi.position.set(Fe.position.x+.028*Pt.scale,Fe.position.y-.035*Pt.scale,-.04),gi.scale.set(Pt.scale,Pt.scale,1)}}let xi=Tn||(Bt===0?1:-1),li=Jt*D[Et]*xt*(1-vc)*Ae.sag*.01,_r=-.174*(1-2*(Fe.quaternion.x**2+Fe.quaternion.y**2))+.048*rn(yt)+(.04+Ae.wind*.0013)*rn(yt*1.6);ct.flexure.value.set(li*_r,li*(.092+.101*ki(yt+xi)),li*(.063-.124*rn(yt*.81-xi)),xi)}if(xc){let xt=Ve((1-wt)/.29),Jt=Ve((wt-.145)/.47),yt=Y.hinge||0,Xn=Nh?Gn:0,xi=$t(.984,Tn?ni(1.38,te*2.15):ni(1.86,te*3.1),Jt);q.set(0,0,.14+yt+4.9*Jt),Tn?(Me.setFromEuler(ie.set(-.12*Jt,0,0)),$s=$t($s,yt+.13*Jt,xt)):(q.x=Nl*(1-.59*Jt),Me.setFromEuler(ie.set(-.12*Jt,-Nl*(yt+.13*Jt),0))),Fe.position.lerp(q,xt),Fe.scale.setScalar($t(Fe.scale.x,xi,xt)),Fe.quaternion.slerp(Me,xt),fa=$t(fa,Xn,xt),Fe.renderOrder=1000001,ct.curl.value=$t(ct.curl.value,.086*Jt,xt),ct.twist.value*=1-xt,ct.shade.value=$t(ct.shade.value,1,xt),Fe.visible=wt>.136,Nh&&Ao!==Mn&&(ct.verso.value=Y.hd?.(Ao)||y[Ao-1])}fa&&Fe.rotateY(fa);let kh=y[Et].userData.leaf,sx=t.x*(kh?kh.width*.01:1),rx=t.y*(kh?kh.height*.01:1);if(Fe.scale.x*=sx,Fe.scale.y*=rx,Fe.scale.z*=t.x,ge.pleat&&!Tn&&de>1&&!xc){let xt=Bt===0?1:-1;Fe.rotateY(-xt*$s*ge.pleat*(1-vc)),Fe.translateX(xt*Fe.scale.x*ge.pleat*Yt*(1-vc))}if(gi.visible&&(gi.scale.x*=sx,gi.scale.y*=rx),R&&xs&&Tn<=0){let xt=-mn/2+.009,Jt=Tn?0:Bt===0?-1:1,yt=ct.curl.value+ct.twist.value*xt,Xn=Zo(yt)<1e-4?Jt:rn(yt*Jt)/yt,xi=Zo(yt)<1e-4?0:(1-ki(yt*Jt))/yt;if(ue.set(Xn,xt,xi).multiply(Fe.scale).applyQuaternion(Fe.quaternion).add(Fe.position),k*He>.001&&Bt%5===0){let li=Xe[Bt/5],$n=Fe.scale.y*k*He;li.visible=!0,li.quaternion.copy(Fe.quaternion),li.rotateX(Gn/2),li.scale.set($n*.64,$n*.33,$n),li.position.set(0,.24*Fe.scale.y,0).applyQuaternion(Fe.quaternion).add(ue)}I.points[Bt].set(0,-.55+1.1*os,.108).lerp(ue,He)}if(Tn&&(ct.twist.value=0,Ue(Fe.position,Fe.quaternion,Tn,$s,Fe.scale.x,ct.curl.value,6e-4*(1-ge.rigid*Yt)),gi.visible&&(gi.position.x+=ye.x,gi.position.y+=ye.y,gi.material.uniforms.width.value=ki($s))),xc&&wt<.53&&wt>.078){Fe.updateWorldMatrix(!0,!1);let xt={sheet:Fe,side:Nl,reversed:Nh,progress:wt,matrix:Fe.matrixWorld,curl:ct.curl.value,twist:ct.twist.value};Mt=Mt?[Mt,xt]:xt}}let Pl=Ae?.settle&&et>Ae.drop*.26;if(Ze&&Ae.collisions&&it<.999&&(!zt||Pl)){let Et=U.resolve(P,z,Ze);if(R&&xs)for(let{index:Fe,offset:Mn}of Et)I.points[Fe].addScaledVector(Mn,Ze*He),Fe%5===0&&Xe[Fe/5]?.visible&&Xe[Fe/5].position.addScaledVector(Mn,Ze)}let tr=(.36*ce+.44*H+.57*x.value+.46*ge.total)*Ve((wt-.44)/.43),ln=Ze?$t(tr,Ae.shadows*.0061,Ze):tr;if(ln>.001){let Et=Ze?U.neighbours(P,g.value,V.copy(c.quaternion).invert()):null;for(let Fe=0;Fe<E;Fe++)M[Fe].updateMatrix(),F[Fe].copy(M[Fe].matrix).invert();for(let Fe=0;Fe<E;Fe++){let Mn=M[Fe],ct=Mn.material.uniforms;if(!Mn.visible)continue;let Fn=P?.pages[Fe+1],Pt=Fn?.side>0?-1:0,Hn=de>2?Ve($?.ring||0)*x.value:0,Tn=Et?Et.first[Fe]:Fn?(n[Fn.number-2]||(Hn?n.at(-1):null))?.at(Pt)-1:Fe-1,Bt=Et?Et.second[Fe]:Fn?(n[Fn.number]||(Hn?n[0]:null))?.at(Pt)-1:Fe+1;if(M[Tn]?.visible){let os=M[Tn].material.uniforms;ct.beforeLeaf.value.multiplyMatrices(F[Tn],Mn.matrix),ct.bendPair.value.x=os.curl.value,ct.bendPair.value.y=os.twist.value,ct.neighbourA.value.copy(os.flexure.value),ct.proximity.value.x=ln*(!Et&&Fn?.number===1?Hn:1)}if(M[Bt]?.visible){let os=M[Bt].material.uniforms;ct.afterLeaf.value.multiplyMatrices(F[Bt],Mn.matrix),ct.bendPair.value.z=os.curl.value,ct.bendPair.value.w=os.twist.value,ct.neighbourB.value.copy(os.flexure.value),ct.proximity.value.y=ln*(!Et&&Fn?.number===de?Hn:1)}}}let pi=Ve((ds(dn,H,ce,k,se,ge.strongest)-.81)/.19),mi=.019*ce+.015*H+.017*dn+.023*k+.014*se+.016*ge.total*j;return I.update(+R*mi*(1-it)*Ve((wt-.8)/.18)*(1-X)*pi,xs?de:0),Mt}let gt=zy(l,M,y);function B(Y){if(!Ce)return null;let te=gt.pick(Y);if(!te)return null;let Pe=te.object.userData.page,ht=P?Pe-P.pages[Pe].side:r[Pe]||Pe,pt=te.back?ht:Pe;return{page:Pe,facing:pt,scale:Ce[0].scale,center:te.object.getWorldPosition(new Xi)}}function Oe(){for(let Y of y)Y.dispose(),Y.image?.tagName==="CANVAS"&&(Y.image.width=Y.image.height=1);for(let Y of e)Y?.tagName==="CANVAS"&&(Y.width=Y.height=1);for(let Y of A)Y.dispose();for(let Y of M)Y.material.dispose();gt.dispose(),u.dispose();for(let Y of w)Y.material.dispose();Ge.dispose(),st.dispose(),Qe.dispose(),De.dispose(),nt.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function Te(Y){let te=M[Y-1];if(!te?.visible)return null;let Pe=te.getWorldPosition(new Xi),ht=P?.pages[Y];if(ht?.side){let pt=M[Y-ht.side-1];pt?.visible&&Pe.lerp(pt.getWorldPosition(new Xi),.5)}return Pe}function lt(Y,te){if(!P||!ke)return[];let Pe=Math.min(1,Y.aspect);return n.map(ht=>{let pt=ht[0],Mt=ke[pt-1],wt=te.get(pt)||{page:pt,x:Mt.x/Pe,y:Mt.y,z:-.35+rn((P.pages[pt].number-1)*.47)*.3,angle:0,tilt:0,scale:Mt.scale*.94},At=Te(pt);if(!At)return null;let vn=At.project(Y);return{page:pt,x:(vn.x+1)*.5,y:(1-vn.y)*.5,p:wt}}).filter(Boolean)}return{group:c,update:ze,pick:B,locate:Te,anchors:lt,finish:b,dispose:Oe,prints:n.map(Y=>Y.map(te=>M[te-1]))}}var Y_=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],ul=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Z_(n,e,t=()=>{},i={x:1,y:1},s=125,r,o){let a=new il({antialias:!0,powerPreference:"high-performance",alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=Nu,a.outputColorSpace=Ln;let c=t_(a),l=new ls,u=new ei(25,1,.24,120),h=G_(),f={value:new N},d=new Ot(new bn(460,460),new jn({depthWrite:!1,uniforms:{...h.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${nh}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));d.position.z=-.42,d.visible=!1,d.renderOrder=-2,l.add(d);let m=T_(e,innerWidth<700),x=new yn,g=new yn;x.scale.set(i.x,i.y,i.x),g.scale.copy(x.scale),x.add(m.group),l.add(x,g);let p=new Na(16777215,11575956,1);p.position.set(0,0,10);let _=new io,v=new io;_.castShadow=!0,_.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(_.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-43e-6,_.shadow.normalBias=.00175;let y=c_(innerWidth<760),M={value:0},T={value:u_(e)},S={value:Array.from({length:21},()=>new Ye)},A={value:new Ye(.14,.14)},b={value:0},w={value:0},E={value:Ar.translucency/100},I={value:0};a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,v.position.set(1.3,3.9,1.58);let U=new io(16774889,0);U.position.set(-1.8,1.1,-3.8),l.add(p,_,v,U);let z=document.createElement("canvas");z.width=z.height=512;let D=z.getContext("2d");D.fillStyle="#eee",D.fillRect(0,0,512,512);let V=445,ne=()=>(V=Math.imul(V,1664525)+1013904223>>>0)/4294967296;for(let k of[8,28,100,512]){let re=document.createElement("canvas");re.width=re.height=k;let se=re.getContext("2d"),le=se.createImageData(k,k);for(let we=0;we<k*k;we++){let Ie=255*ne();le.data.set([Ie,Ie,Ie,255],4*we)}se.putImageData(le,0,0),D.globalAlpha=k===512?.145:.058,D.drawImage(re,0,0,512,512)}let q=new Ns(z);q.wrapS=q.wrapT=ko,q.repeat.set(54,54),q.anisotropy=4;let ue=new Ot(new bn(110,110),new fn({roughness:.92,map:q,bumpMap:q,bumpScale:.0035}));ue.position.z=-.003,ue.receiveShadow=!0,l.add(ue);let Me=Qy(),ie=e_(l,ue,i,Me,a),be=new rt,K=S_(e),pe=Zy(m.group,K.group),W=K.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");K.group.visible=!1,g.add(K.group);let F=[],O={value:new N(1,1,1)},Z={value:0},fe={value:0},ve={value:new Ye},Le={value:1},je={value:null},L={value:null},ye={value:new rt},_e={value:0},xe=Array.from({length:4},()=>[]);for(let k of["surface","flux"])for(let re=0;re<4;re++){let se=new Image,le=new On(se);se.src=e.maps[k][re],le.colorSpace=Ln,le.anisotropy=4,xe[re].push(se.decode().then(()=>{le.needsUpdate=!0,t()}).catch(()=>{})),F[re]||(F[re]={}),F[re][k]=le}let ae={},Ue={value:0},Ce=[];for(let k of["linen","pulp"]){let re=new Image,se=new On(re);se.wrapS=se.wrapT=ur,se.anisotropy=6,re.src=e.surface3[k],Ce.push(re.decode().then(()=>{se.needsUpdate=!0,t()}).catch(()=>{})),ae[k]=se}let ke=new On(ae.pulp.image),vt=new On(ae.linen.image),dt=new On(ae.pulp.image);for(let k of[ke,dt,vt])k.wrapS=k.wrapT=ur,k.anisotropy=6,Ce.push(k.image.decode().then(()=>{k.needsUpdate=!0,t()}).catch(()=>{}));dt.repeat.set(4.18,5.852),ke.repeat.set(...Kd);let P={value:new N(1,0,1)},C={value:new rt(16776956)},Q={value:new qt},he={value:null},Re={value:new N(i.x,i.y,i.x)},me={value:new N(.4,.45,0)},at=[],Ge=[],st=[],Qe=[],De=(k,re=!1)=>{let se=k.material,le=!!se.userData.paper,we=!!se.userData.back,Ie=k.name==="\u041D\u0438\u0442\u044C",R=k.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||k.name==="\u0422\u043A\u0430\u043D\u044C",G=k.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||k.name==="\u041F\u0435\u0447\u0430\u0442\u044C",j=k.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||k.userData.moving===!0,$=k.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",X=k.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",de=k.name==="\u0421\u0433\u0438\u0431\u044B"||k.name==="\u041A\u0440\u0430\u0439",ge=le&&!j;Ie&&(se.roughness=.89),le&&(se.userData.sheetStock={value:P.value.clone()},st.push(se),se.roughness=.685,se.bumpMap=ke,se.bumpScale=16e-5),($||X||k.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&Qe.push(se),G&&(at.push(se),se.bumpMap=dt,se.bumpScale=.032),R&&(k.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&Ge.push(se),se.bumpMap=vt,se.bumpScale=.024,se.roughness=.81);let Ae=re?"ground":Ie?"cotton":R?"case":le?we?j?"turn":"leaf":"under":G?"cover":de?"fold":$?"edges":X?"slip":"board";se.customProgramCacheKey=()=>k.name==="\u0421\u0440\u0435\u0437"?"book-trim":k.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?j?"turnEdge":"pageEdge":Ae,we&&(se.userData.show={value:0},se.userData.vellum={value:0}),se.onBeforeCompile=Ee=>{Object.assign(Ee.uniforms,Me,h.uniforms,{stock:se.userData.sheetStock||P,foil:Q,plateMap:he,air:f,objectScale:Re,closingAngle:b,layFlat:w,windWeight:{value:X?k.userData.wind:1}}),(re||ge)&&(Ee.fragmentShader=Ee.fragmentShader.replace("#include <shadowmap_pars_fragment>",y)),Object.assign(Ee.uniforms,{pileHeight:A,textureControls:me,stitches:M,stitchMap:T,paperTrace:S,opacityPaper:E,turnPhase:I,floorTex:je,lightTex:L,surfaceTex:{value:re||R?ae.linen:ae.pulp},flax:Ue,flatRef:O,layerRise:Z,caseMode:fe,raySlope:ve,brightness:Le,outerColor:ye,turnLight:_e}),we&&(Ee.uniforms.veil=se.userData.vellum,Ee.uniforms.reversePrint=se.userData.back,Ee.uniforms.reverseAmount=se.userData.show),Ee.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying float paperSpan;
`+Ee.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;paperSpan=abs(position.x);`),!j&&(le||X||k.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(Ee.vertexShader=`uniform vec3 air;uniform float windWeight;
`+Ee.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),Ee.fragmentShader=["uniform float layFlat;uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",h_,nh,Jy,le?jd:"",ge?l_:"",we?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+Ee.fragmentShader,(le||G)&&(Ee.fragmentShader=Ee.fragmentShader.replace("#include <roughnessmap_fragment>",le?A_:d_)),we&&(Ee.fragmentShader=Ee.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),Ee.fragmentShader=Ee.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...re?[f_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...le||G?[le?E_:p_,j?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",ge?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!R&&!Ie&&!le&&!G?[m_]:[],...$?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...X?["outgoingLight*=vec3(.83,.82,.8);"]:[],...de?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...Ie?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...R?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],B_,re?H_:V_,...ge||X?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...Ie?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...le||G?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...le?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...G?[`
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
    `]:[],...le||G?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...G?[`#ifdef USE_MAP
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
    `]:[],...$||X||k.name==="\u0421\u0440\u0435\u0437"||k.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[jy]:[],"outgoingLight*=gobo(worldSheet);",re?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+Ky+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":le?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};De(ue,!0);for(let k of[m.group,K.group])k.traverse(re=>{re.isMesh&&De(re)});let Xe=y_(m.group,K.group,De,i),nt=!0,Je="open",ze=Xp("open",s),gt=null,B=null,Oe=new Map,Te=x_(m.group,K.group,()=>{Y?.finish(B.design.build.corner,Te.file),he.value=Te.mask||null,Q.value.w=Te.mask?1:0,gt&&Ke.update(gt),a.shadowMap.needsUpdate=!0,t()},r,o),lt=new Uu,Y=null,te=ul[1],Pe=0,ht=!1;n.appendChild(a.domElement);let pt=new N,Mt=!1,wt,At=1,vn=!1,dn=0,H=!1,Se=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4?.75:1,Be=0,Ne=0,tt=0;function He(k=1){let re=B?.design,se=te,{x:le,y:we,z:Ie}=re?.lamps?re.key:{x:se.loc[0],y:se.loc[1],z:se.loc[2]};_.position.set(le,we,Ie),re?.lamps?v.position.set(re.rim.x,re.rim.y,re.rim.z):v.position.set(1.3,3.9,1.58),_.intensity=se.power*(re?.lamps?re.key.gain:1),v.intensity=se.rim*(re?.lamps?re.rim.gain:1),ve.value.set(le/Ie,we/Ie),Le.value=At*k}let Ke={eye(){return wt},lamps(k){B={...B,design:{...B.design,...k}},He(),a.shadowMap.needsUpdate=!0},anchors(){return Y?.group.visible?Y.anchors(u,Oe):[]},lampPoint(k){let re=B.design[k],se=new N(re.x*.24,re.y*.24,.16).project(u);return{x:(1+se.x)*.5,y:(1-se.y)*.5}},planePoint(k,re,se,le=!1){lt.setFromCamera(new Ye(k*2-1,1-re*2),u);let we=new ji(new N(0,0,1),-se);le&&Y&&we.applyMatrix4(Y.group.matrixWorld);let Ie=lt.ray.intersectPlane(we,new N);return Ie?(le&&Y?(Y.group.worldToLocal(Ie),Ie.x/=Math.min(1,u.aspect)):(Ie.x/=.24,Ie.y/=.24),Ie):null},canvas:a.domElement,capture(k=297){let re=[x,g,Y?.group].filter(se=>se?.visible);for(let se of re)se.updateWorldMatrix(!0,!0);return u.updateMatrixWorld(!0),{roots:re,camera:u,focusPoint:pt,cover:K.group.visible||Pe>.5,settings:B,mmPerUnit:k/(2.8*i.y),prints:Y?.group.visible?Y.prints:null}},model(k=297){return Oy([x,g,Y?.group],B,k/(2.8*i.y))},adapt(k,re){if(vn||k<=0||k>200||re-tt<1200||(Be+=k,Ne++,Ne<36))return;let se=Be/Ne,le=se>34?Math.max(.5,Se-.125):se<19?Math.min(1,Se+.125):Se;le!==Se&&(Se=le,tt=re,Ke.resize(),t()),Ne=Be=0},output(k,re,se=!1){if(H=!!k&&se,vn=!!k,!k){Ke.resize();return}a.setPixelRatio(1),a.setSize(k,re,!1),h.resize(a),u.aspect=k/re,u.updateProjectionMatrix()},finish(k,re){let se=re.binding;Je=re.bindingType,nt=Je==="open"&&kr(re),M.value=+nt,B=re;let le=re.design;Oe=new Map(le.placed.map(Ie=>[Ie.page,Ie]));let we=["paper","cloth","vinyl","metal","plastic","board"].indexOf(le.skin);me.value.set(le.fiber/100,le.diffusion/100,we);for(let Ie of at)Ie.bumpMap=we===1?vt:dt,Ie.bumpScale=[.032,.04,.004,.006,.003,.075][we],Ie.metalness=we===3?.34:0;He(),ze=Tx(Xp(Je,s),le.weight,k),ze.weight=le.weight,ze.corner=le.build.corner,pe(le.build),Q.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(le.finish),le.strength/100,le.wear/100,0),g.scale.z=i.x*ze.depth,g.position.z=dn=i.x*(Je==="wire"||Je==="coil"?.046:Je==="japanese"?.012:0),ze.layFlat=Je==="open",w.value=ze.layFlat?1:0,m.setProfile(ze),Xe(re,ze.depth),a.shadowMap.needsUpdate=!0,P.value.set(k.shimmer,k.roughness,k.tooth),C.value.setHex(k.color);for(let Ie of Ge)Ie.color.set(se);for(let Ie of st)Ie.color.copy(C.value),Ie.bumpScale=16e-5*k.tooth;for(let Ie of Qe)Ie.color.copy(C.value).multiplyScalar(.978);Te.finish(re),t()},extras:Te,ready:k=>Promise.all([Te.ready,...Ce,...xe[k]||xe[1]]),mount(k,re,se,le){Y?.dispose(),Y=q_(k,re,{trim:i,reverse:se,leafAt:le,uniforms:{...h.uniforms,stock:P,paperTint:C},fibres:ae.pulp,transmission:E}),Y.finish(B.design.build.corner,Te.file),Y.group.visible=!1,l.add(Y.group)},hands:h.hands,step:k=>{let re=Te.step(k),se=ie.step(k,B?.design.stage);return(re||se&&B?.design.stage.float)&&(a.shadowMap.needsUpdate=!0),h.step(k)||re||se},leafAt(k,re){lt.setFromCamera(new Ye(2*k/innerWidth-1,1-2*re/innerHeight),u);let se=Y?.pick(lt);if(!se)return null;let le=se.center.project(u);return{page:se.page,facing:se.facing,scale:se.scale,x:(1+le.x)*innerWidth/2,y:(1-le.y)*innerHeight/2}},unmount(){Y?.dispose(),Y=null},maxAnisotropy:a.capabilities.getMaxAnisotropy(),resize(){vn||(a.setPixelRatio(Se*Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),a.setSize(innerWidth,innerHeight,!1),h.resize(a),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix())},update(k){gt=k,Te.front&&(k={...k,cover:Te.front}),(Te.art("frontEnd")||Te.art("rearEnd"))&&(k={...k},k.firstSpread&&Te.art("frontEnd")&&(k.left=Te.art("frontEnd")),k.lastSpread&&Te.art("rearEnd")&&(k.right=Te.art("rearEnd"))),m.update(k),Te.update(k),m.sampleBlock(A.value),K.cover(k.cover),Z.value=k.binding?0:k.open,a.shadowMap.needsUpdate=!0,E.value=k.translucency??Ar.translucency/100,I.value=k.turn==null?0:1,I.value&&m.sampleLeaf(S.value),_e.value=k.turn==null?0:Math.sin(Math.PI*k.turn);for(let se of m.group.children){let le=se.material?.userData;if(le?.sheetStock){let we=se.material.map?.userData.leaf,Ie=_i[we?.paper]||_i[B.paper];le.sheetStock.value.set(Ie.shimmer,Ie.roughness,Ie.tooth),se.material.color.setHex(Ie.color),se.material.bumpScale=16e-5*Ie.tooth}le?.show&&(le.show.value=le.back.value&&!le.vellum.value&&!se.material.map?.userData.raw?E.value*(se.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.062+.245*_e.value:.06):0)}},light(k,re){h.light(k),k>=4&&(k=1);let se=ul[k];te=se,At=re,Le.value=re,Ue.value=k===1?1:0;let le=ue.material;le.bumpMap=k===1?ae.linen:q,k===1&&le.bumpMap.repeat.set(124.3,124.3),le.bumpScale=k===1?.09:.047,le.needsUpdate=!0,je.value=F[k].surface,L.value=F[k].flux,ve.value.set(se.loc[0]/se.loc[2],se.loc[1]/se.loc[2]),ye.value.set(se.bg),_.shadow.radius=[1.42,3.55,2.65,2.94][k],a.shadowMap.needsUpdate=!0,p.color.set(se.sky),p.groundColor.set(se.base).lerp(new rt(14931660),.45),p.intensity=se.fill,_.color.set(se.key),_.position.set(...se.loc),_.intensity=se.power,v.color.set(se.edge),v.intensity=se.rim;let we=new rt(se.key).multiplyScalar(se.power*_.position.z/_.position.length());we.add(new rt(se.sky).multiplyScalar(se.fill)),we.add(new rt(se.edge).multiplyScalar(se.rim*v.position.z/v.position.length())),O.value.set(we.r/Math.PI,we.g/Math.PI,we.b/Math.PI),ue.material.color.set(16777215),l.background=new rt(se.bg),He()},hit(k,re,se=!1,le=0){let we=(de,ge)=>(lt.setFromCamera(new Ye(2*de/innerWidth-1,1-2*ge/innerHeight),u),se?K.hit(lt):m.hit(lt)),Ie=we(k,re);if(!Ie&&le&&(Ie=we(k+le,re)||we(k-le,re)||we(k,re+le)||we(k,re-le)),!Ie)return null;let R=new N(-1.97*i.x,Ie.point.y,Ie.point.z).project(u),G=new N(1.97*i.x,Ie.point.y,Ie.point.z).project(u),j=(G.x-R.x)*innerWidth*.5,$=(R.y-G.y)*innerHeight*.5,X=Math.hypot(j,$);return{...Ie,axis:X>1?{x:j/X,y:$/X,span:X}:{x:1,y:0,span:innerWidth}}},render(k){let{orbit:re,open:se,view:le}=k,we=r_(k.show,B?.design.forces),Ie=Xy(B,k.grade,k.background);if(Je!==Ie.bindingType){let ln=B;Ke.finish(_i[ln.paper],Ie),B=ln,gt&&Ke.update(gt)}(k.grade||Mt)&&(qy(Ie,k.grade,{foil:Q,paperTint:C,stock:P,paperMaterials:st,trimMaterials:Qe,clothMaterials:Ge}),Xe(Ie,ze.depth),Mt=!!k.grade),h.demo(we,k.sceneTime),He(k.lightGain??1),f.value.set(...k.wind||[0,0,0]);let R=we?.macro||0,{yaw:G,tilt:j,zoom:$,panX:X,panY:de}=k,ge=we?.expanded||0,Ae=Ve(ge),Ee=k.bindingTravel,We=Ee?.shut??we?.shut??0;b.value=We,We>0&&f.value.multiplyScalar(1-Ve(We*3));let Ze=!Ee&&k.spine||We>=.999,et=1-Ve((ge-.115)/.45),Tt=!Ze&&et>.044;(m.group.visible!==Tt||Pe!==We||et!==m.group.scale.x)&&(a.shadowMap.needsUpdate=!0),m.shut(We),Pe=We,x.scale.z=i.x*(1+(ze.depth-1)*Ve((We-.67)/.33)),m.group.scale.setScalar(et),m.group.position.z=-5*(1-et),U.intensity=re?2.38:0,l.background=H?null:be.set(k.background??(re?0:ye.value));let bt=ie.prepare(Ie,Te.art,Te.front||gt?.cover,i.x*ze.depth*.184,Ze,ge>.08,re,H,k.sceneTime??k.time);x.position.z=bt.lifted,g.position.z=dn+bt.lifted,x.rotation.set(bt.pitch,bt.yaw,0),g.rotation.copy(x.rotation),H&&a.setClearColor(0,0),m.group.visible=Tt,K.group.visible=!!Ze,fe.value=Ze?1:0;let kt=k.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||we?.t!=null||!!k.background,zt=kt?.93:Xh(innerWidth,innerHeight,re),Ft=(we?.desk?.level||0)*Ve(ge)*we?.weights[0]*(1-Ve((we?.desk?.fan||0)+(we?.desk?.ring||0)))||0;d.visible=!H&&Ft>.005,d.material.uniforms.lit.value=we?.desk?.glass||0,d.material.uniforms.visibleGlass.value=Ft;let it=null;if(Y&&(Y.group.visible=ge>0,ge&&(it=Y.update({...we,options:Ie,placements:Oe},u.aspect,kt?.96:zt,B?.design.lamps?{...te,loc:_.position.toArray()}:te,Le.value*(B?.design.lamps?.35+.5*B.design.key.gain+.15*B.design.rim.gain:1)))),m.land(Tt?it:null),ht&&(a.shadowMap.needsUpdate=!0),ht=!!it&&Tt,it&&Tt)for(let ln of Array.isArray(it)?it:[it]){let pi=ln.sheet,mi=pi.material;mi.uniforms.opacity.value=Ve((ge-.35)/.09),ge<.44&&(pi.visible=ge>.35,mi.transparent=!0,mi.depthWrite=!1,mi.polygonOffset=!0,mi.polygonOffsetFactor=-2,mi.polygonOffsetUnits=-4),a.shadowMap.needsUpdate=!0}let Dt=Ee?We:+!!k.spine,Nt=Ee?.seam??(k.spine?le.seam:0),hn=Ee?0:k.spine?le.top:0,xs=Math.max((2.29+.76*hn)/zt,(3.98-1.62*hn)/u.aspect),tn=Va.lerp,rs=tn(re?Math.max(3.52/zt,3.93/u.aspect):xs,Math.max(.76/zt,1.34/u.aspect),Nt),nn=re?Lx(u.aspect,zt):Math.max(3.71/zt,(u.aspect<1?5.22:4.69)/u.aspect),ci=tn(nn,rs,Dt),Zn=tn(ci,Math.max(3.56/zt,3.93/u.aspect),Ee?0:We)/(2*Math.tan(u.fov*Math.PI/360));if(!Ee&&(Ae||We)){if(ge>0){let pi=Dx($,ge);$=pi.zoom,X*=pi.pan,de*=pi.pan}let ln=(pi,mi)=>pi+Ti(mi-pi)*(Ae||We);G=ln(G,We?-.61:0),j=ln(j,We?.67:0),$=tn($,We?1.05:we.zoom,Ae||We),X=tn(X,We?0:we.panX,Ae||We),de=tn(de,We?0:we.panY,Ae||We)}if(R>0){let ln=Ve(we.t/7);G=tn(G,-1.29+.29*ln,R),j=tn(j,1.351-.125*ln,R)}if(We>0){let ln=Math.sin(Math.PI*We);$*=1-.23*ln,de+=innerHeight*.085*ln*Math.min(1,u.aspect)}we?.anchor&&(j=Ti(j)*(1-Ve((ge-.065)/.31)),G=Ti(G)*(1-Ve((ge-.08)/.41)));let Nn=Math.sin(G),Dn=Math.cos(G),vs=Math.cos(j),Ni=Math.sin(j),di=new N(0,-.061,.12+.47*se),ra=le.head||0,Lp=Je==="knot"||Je==="screws"?0:Je==="staples"?-.68:Je==="japanese"?-.428:-.535;di.lerp(new N(-.039-.923*Nt+.158*ra,-.048*(1-Nt)+Lp*(Nt-ra)+1.342*ra,.087),Dt),Ee||di.lerp(new N(-.061,-.048,.087),We).multiplyScalar(1-Ae),R>0&&di.lerp(new N(-.992,-.82+1.09*Ve(we.t/7.9),.087),R);let gc=.81+.18*Ve((we?.t||0)/7.9),Il=Ze?g.scale:x.scale;Re.value.copy(Il),di.multiply(Il),Ze&&(di.z+=dn,di.x-=Te.caseExtension*1.15*i.x,Je==="knot"&&(di.z+=.041*i.x*(Nt-ra)));let oa=Zn;if(Math.min(i.x,i.y)<.99){let ln=tn(2.12,1.08,Dt)*i.x,pi=1.46*i.y,mi=0;for(let Mn of[-ln,ln])for(let ct of[-pi,pi])for(let Fn of[-.11*i.x,.12*i.x]){let Pt=Math.abs(Mn*Dn+ct*Nn),Hn=Math.abs((-Mn*Nn+ct*Dn)*vs+Ni*Fn);mi=Math.max(mi,(Nn*Mn-Dn*ct)*Ni+vs*Fn+Math.max(Pt/(u.aspect*.89),Hn/Math.min(.86,zt))/Math.tan(u.fov*Math.PI/360))}let Et=Math.max(2.55,mi),Fe=Ve((1-Math.min(i.x,i.y))/.38);oa=tn(Zn,tn(Et,Zn*Math.max(.47,i.x),Nt),Fe)}Ze||(di.x+=Te.center*i.x*(1-Ae)),di.z+=(bt.lifted*.72-bt.shift*.39)*(1-Ae)*(1-Nt),oa*=tn(bt.scale*(Ze?1+.7*Te.caseExtension:1),1,Nt);let aa=tn(tn(oa,36,Ae),Math.max(gc,.49/u.aspect)*Math.max(.47,i.x),R);W&&(W.visible=nt&&aa/$<2.8),u.up.set(-Nn*vs,Dn*vs,Ni),u.position.set(Nn*Ni*aa,-Dn*Ni*aa,vs*aa).add(di),u.lookAt(di),u.zoom=$/(1+Te.extension*.52*(1-Dt)*(1-Ae));let ca=vn?a.domElement.width:innerWidth,Pl=vn?a.domElement.height:innerHeight;if(u.setViewOffset(ca,Pl,-X*ca/innerWidth,-de*Pl/innerHeight-(re&&!kt?18:0),ca,Pl),k.rig){let ln=k.rig;u.clearViewOffset(),u.position.fromArray(ln.p),u.up.fromArray(Zp(ln).up),u.lookAt(...ln.t),u.near=.035,u.zoom=Mx(ln,u.fov,u.aspect),wt=ln}else if(u.near=.24,k.measure){let ln=u.position.toArray(),pi=di.toArray(),mi=new N(1,0,0).applyQuaternion(u.quaternion),Et=Zp({p:ln,t:pi,r:0}),Fe=Math.atan2(mi.dot(new N(...Et.up)),mi.dot(new N(...Et.right)))*180/Math.PI;wt=Wl({p:ln,t:pi,r:Fe,aspect:u.aspect,f:12*u.zoom/Math.tan(u.fov*Math.PI/360)})}let tr=k.rig?new N(...k.rig.t):di;if(k.optics?.lock){let{fx:ln,fy:pi}=k.optics;if(tr=new N((ln/100-.5)*(Ze?2:4)*i.x,(.5-pi/100)*2.8*i.y,(Ze?.18:.12)*i.x),!Ze&&!ge){let mi=m.group.getObjectByName(ln<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:Et,position:Fe}=mi.geometry.attributes,Mn=1/0,ct=0,Fn=ln<50?ln/50:ln/50-1,Pt=1-pi/100;for(let Hn=0;Hn<Et.count;Hn++){let Tn=(Et.getX(Hn)-Fn)**2+(Et.getY(Hn)-Pt)**2;Tn<Mn&&(Mn=Tn,ct=Hn)}tr.fromBufferAttribute(Fe,ct),mi.localToWorld(tr)}u.clearViewOffset(),u.lookAt(tr)}tr=Yy(u,tr,Y,{...k,target:di}),pt.copy(tr),u.updateProjectionMatrix(),ue.visible=bt.visible&&u.position.z>ue.position.z,ie.orient(ue.visible),k.sampleOnly||c(l,u,tr,k)}};return Ke.resize(),Ke}function $_(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,m=n.createGain(),x=n.createStereoPanner(),g=n.createBiquadFilter(),p=n.createBufferSource();g.type="bandpass",g.Q.value=o==="seam"?2.9:.82,g.frequency.setValueAtTime(u,d),g.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(f*c,d+_),m.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(g).connect(m).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function RC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,m=n[4*h+2]/255,x=n[4*h+3]/255,g=1-x+x*(.2126*f+.7152*d+.0722*m);t+=g,i+=g*g,s+=x*(Math.max(f,d,m)-Math.min(f,d,m));let p=h%e;p&&Math.abs(g-o[p-1])>.13&&r++,h>=e&&Math.abs(g-o[p])>.13&&r++,o[p]=g}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function J_(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(RC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function IC(n,e=zr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Bh(o,e);a*c>i?r=o-1:s=o}return s}function ip(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var PC=()=>new Promise(n=>setTimeout(n,0));async function K_({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=zr}){let c=rr(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=IC(n,a,u),f=0,d=0,m=performance.now(),x,g=()=>!x&&r();async function p(){performance.now()-m>20&&(m=performance.now(),await PC())}async function _(){for(;g()&&d<c.length;){let y=c[d++],M=new Map;for(let T of y){let S=ma(t,T);M.has(S.ix)||M.set(S.ix,[]),M.get(S.ix).push({...S,p:T})}await Promise.all([...M].map(async([T,S])=>{let A;try{if({canvas:A}=await e.render(T,S[0].pair?h*2:h),!g())return;for(let{p:b,pair:w,right:E}of S)l[b-1]=i(A,w,E,h)}catch(b){x=b}finally{ip(A)}})),g()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!g())return;if(s?.vellum?.length){let y=l.slice();try{for(let M of s.vellum){if(!g())return;let T=await Bl(M,h,{split:t,total:n},s,y);try{l[M-1]=yc(y[M-1],T,s)}finally{Object.values(T).forEach(ip)}await p()}}finally{for(let M of s.vellum)l[M-1]!==y[M-1]&&ip(y[M-1])}}return g()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(ip)}}function j_(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var sp=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var Q_=[12,24,25,30,60],c0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function eM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function rp(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function tM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function l0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var ih=n=>["fan","ring","table","archive"].includes(n),pr=n=>!!n&&(ih(n.kind)||ui.includes(n.kind)),LC=n=>["cover","spine","end","back"].includes(n),DC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},$o=(n,e,t)=>n+(e-n)*t;function nM(n,e){let[t,i,s]=DC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=Ve(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function iM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=sr(n.reverse?1-o:o),c=Mr(n.tracks?.book,a),l=Mr(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,m=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:m,age:a*u}}function UC(n,e,t,i){let{index:s,scene:r,progress:o}=Gh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=iM(r,t[s],o),m=Mr(r.tracks?.light,a,!1)*(1+f*.19),x=Mr(r.tracks?.sound,o,!1),g=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:g,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),M=nM(r,u),T=r.join==="morph"&&pr(p)&&pr(r),S=T?Ve(c/.67):Ve(c*d/Math.min(d*.42,1.45)),A=r.still||(g&&(T||r.join==="glide")?iM(g,t[s-1],1):null),b=r.still?r.still.pose:A?nM(g,A.camera):null;if((r.join==="glide"||T)&&b){let ie=b;for(let be of Object.keys(M)){let K=M[be]-ie[be];M[be]=ie[be]+(be==="yaw"||be==="tilt"?Ti(K):K)*S}}M.zoom*=1+f*.036;let w=r.join==="fade"&&!r.loop&&!r.still?Ve(o*r.seconds/y):1,E=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?Ve((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},U=v==="open"?1-Ve((l-.11)/.78):v==="close"?Ve((l-.11)/.78):0,z=null,D=n.pages[r.page],V=D.first,ne=V,q=null;if(v==="turn"&&n.rows.length>1){let ie=p?n.pages[p.page].number>D.number:!1,be=D.number===1?-1:D.number===n.rows.length?1:ie?-1:1;ne=n.rows[D.number-1-be][0];let K=Math.min(.97,2.4/(r.speed/100)/d);q=Ve((l-.5)/K+.5)}if(pr(r)){let ie=T?p.kind:v,be=O=>$o(+(ie===O),+(v===O),S),K=n.pages[T?p.page:r.page].number,pe={sequence:n,paired:!0,level:$o(+ih(ie),+ih(v),S),glass:0,fan:be("fan"),ring:be("ring"),spread:.59,crease:.08,pitch:.23,fanAt:$o(K,D.number,S),ringAt:$o(K,D.number,S),marks:new Map,hover:0,selected:V},W=ui.map(O=>$o(+(O===(ih(ie)?"archive":ie)),+(O===(ih(v)?"archive":v)),S)),F=T?$o(A?.age??0,a*d,Ve(c/.4)):a*d;z={t:h,age:F,branchTime:r.still?.start??t[s],clock:T?$o(A?.clock??h,h,S):h,expanded:1,weights:W,travel:(T?$o(A?.book??l,l,S):l)*7.8,zoom:M.zoom,panX:0,panY:0,rx:M.tilt,ry:M.yaw,desk:pe,pointed:0,page:V,anchor:0}}let ue=_x(r.keys,u),Me={...r.grade,material:Mr(r.tracks?.stock,a),cover:Mr(r.tracks?.binding,a),environment:Mr(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:m,volume:x,rig:ue,pose:M,view:I,phase:a,lensTime:u,clock:h,grade:Me,closed:LC(v),binding:v==="open"||v==="close"?{shut:U,seam:0}:null,frame:z,opacity:Math.min(w,E),target:V,source:ne,turn:q}}function sh(n,e){let t=Ex(n);return{times:t,duration:t.at(-1),evaluate:i=>UC(e,n,t,i)}}var rh=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function NC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=rh(t+f/48e3,n.duration,s),{scene:m,index:x,progress:g}=Gh(e.scenes,n.times,d),p=Mr(m.tracks.sound,g,!1),_=m.kind==="turn",v=pr(m);for(let y=f;y<Math.min(o,f+240);y++){let M=rh(t+y/48e3,n.duration,s),T=M-n.times[x]-(_?.5*m.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let A=u/2147483648-1;h+=.44*(A-h);let b=S*((A-h)*(_?.16:.07)+(m.kind==="close"?.12*Math.sin(T*410):0)),w=c?Math.floor(M*i.sampleRate)%i.length:0;for(let E=0;E<2;E++)l[E][y]=Math.min(1,Math.max(-1,p*(b+(c?c[E][w]*e.volume/100:0))))}}return a}async function sM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:m,BufferTarget:x,CanvasSource:g,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!sp.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,M]=e.split("x").map(Number),T=24,S=y*M>3e6?3e7:85e5,A=i==="webm",b=o.duration*(s?2:1),w=A?"vp9":"avc",E=A?"opus":"aac";if(!window.VideoEncoder||!await _(w,{width:y,height:M,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(A?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*b*(A?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(E,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+E.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let U;if(I&&a.media.music){let ue=await fetch(c(a.media.music));if(!ue.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");U=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await ue.arrayBuffer())}h();let z=document.createElement("canvas");z.width=y,z.height=M;let D=z.getContext("2d",{alpha:A}),V=new f({format:A?new m:new d,target:new x}),ne=new g(z,{codec:w,bitrate:S,alpha:A?"keep":"discard",keyFrameInterval:2}),q=I?new p({codec:E,bitrate:128e3}):null;V.addVideoTrack(ne,{frameRate:T}),q&&V.addAudioTrack(q),await V.start();try{let ue=rp(b,T);for(let Me=0;Me<ue;Me++)h(),q&&Me%T===0&&await q.add(NC(o,a,Me/T,U,s)),await l(rh(Me/T,o.duration,s),y,M,ie=>{D.globalAlpha=1,A?D.clearRect(0,0,y,M):(D.fillStyle="#000",D.fillRect(0,0,y,M)),D.globalAlpha=ie,D.drawImage(r,0,0,y,M)}),await ne.add(Me/T,1/T),Me%4===0&&(u({progress:Math.floor(Me*100/ue)}),await new Promise(ie=>setTimeout(ie,0)));return h(),await V.finalize(),new Blob([V.target.buffer],{type:A?"video/webm":"video/mp4"})}catch(ue){try{await V.cancel()}catch{}throw ue}finally{z.width=z.height=1}}var FC=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],rM=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],op=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function oM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!FC.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),op(i.canvas);let h={};for(let[f,[d,m,x,g,p,_=0,v=0,y=0]]of rM.entries()){a(),i.render({open:s,spine:m,yaw:x,tilt:g,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let M=await op(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await M.arrayBuffer()),o({progress:Math.round((f+1)*99/rM.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function zC(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((m,x)=>{if(m){o=m;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(tM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function aM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!Q_.includes(a)||!sp.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),m=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-m,g=rp(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=zC(o);try{for(let y=0;y<g;y++){r();let M=Math.min(x-1e-6,rh(y/a,x,l));await i(m+M,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await op(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/g),step:"PNG \xB7 "+(y+1)+" / "+g})}return r(),v.finish()}finally{p.width=p.height=1}}var cp=5,p0=2,ap=cp+1,d0=new bn(2,mn,cp,p0),hM=d0.attributes.position,oh=new Xt(new Float64Array(hM.array.length),3),fM=[],m0=[];for(let n=0;n<d0.index.count;n+=3)fM.push(Array.from(d0.index.array.subarray(n,n+3)));for(let n=0;n<cp;n++)for(let e of[0,p0*ap])m0.push([e+n,e+n+1]);for(let n=0;n<p0*ap;n+=ap)for(let e of[0,cp])m0.push([e+n,e+n+ap]);function kC(n,e){let t=n.material.uniforms;$a(hM,oh,null,t),oh.applyMatrix4(n.matrixWorld),Ja(oh,t.cloth.value);let i=Array.from({length:oh.count},(u,h)=>new N().fromBufferAttribute(oh,h)),s=new Ms().setFromPoints(i),r=new N(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var u0=new Bo,OC=new N,h0=new ji;function cM(n,e){for(let[t,i]of m0){let s=n.points[t],r=n.points[i];u0.origin.copy(s),u0.direction.subVectors(r,s).normalize();for(let[o,a,c]of fM){let l=e.points[o],u=e.points[a],h=e.points[c];h0.setFromCoplanarPoints(l,u,h);let f=h0.distanceToPoint(s),d=h0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&u0.intersectTriangle(l,u,h,!1,OC))return!0}}return!1}function BC(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>kC(i,t)))}function VC(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(cM(s,o)||cM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function lM(n,e){let t=63,i=0;for(let s of n){let r=HC.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var HC=new qt,ah=new N,f0=new Ct,uM=new Ct;function*GC(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield ah.fromBufferAttribute(e,s),yield ah.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield ah.fromBufferAttribute(e,s*(t+1)),yield ah.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield ah.fromBufferAttribute(e,i)}}function dM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),f0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=BC(e);for(let l of c)o(lM(l.points,f0),l.page);a=VC(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===hi||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(uM.multiplyMatrices(f0,l.matrixWorld),o(lM(GC(l),uM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function WC(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function g0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,m=f?c0:c0.filter(T=>T.ratio===eM(l));if(!m.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,g=h<0?0:h,p=t?l0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=g;T<(h<0?d:h+1);T++)for(let S of l0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],M=0;for(let{index:T,t:S,preview:A}of _){r();for(let{ratio:b,width:w,height:E}of m){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:b};await i(S,w,E,U=>{A&&y.push({...I,url:WC(e.canvas,U)});let z=dM(e.capture());(z.crop.length||z.out.length||z.collisions.length)&&v.push({...I,...z})},!A)}M++,s({progress:Math.floor(M*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+M+" / "+_.length}),M%2===0&&await new Promise(b=>setTimeout(b,0))}return{frames:y,issues:v,samples:M*m.length}}var nc=new N,po=new kn,x0=new N,XC=new Ct,pM=()=>new Promise(n=>setTimeout(n,0)),qC=new N(1,1,1);function mM(n){let e=[],t=[],i=[],s=[],r=new kn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,g)=>Math.abs(x-h[g%f])>1e-6)&&!(l&&u==="position"))continue;let m=f===4?eo:no;c.push(new m(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function YC(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(m){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let g=s.clone();if(l){let v=e.material.uniforms;$a(t.attributes.position,g,null,v),v.cloth.value.x>.001&&(g.applyMatrix4(e.matrixWorld),Ja(g,v.cloth.value),g.applyMatrix4(XC.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>g.copyAt(y,x,v));else if(x.count===g.count)g.copyArray(x.array);else return;let p=(v,y)=>v.array.some((M,T)=>Math.abs(M-y.array[T])>1e-5);if(r.push(m),!p(g,s)){o.push(-1);return}if(c.length&&!p(g,c.at(-1))){o.push(c.length-1);return}let _=new En;_.setIndex(i.index),_.setAttribute("position",g),_.computeVertexNormals(),o.push(c.length),c.push(g),a.push(_.attributes.normal),_.dispose()}function d(m){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(g=>c.map((p,_)=>+(_===g)));m.push(new Qr(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function ZC(n,e,t){let i=n.material.uniforms?.ink,s=new yn;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=mM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=Xd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(YC(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function $C(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(nc,po,x0),po.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,nc,po,v0),o.sample(c,nc,po,v0)),o.sample(e,nc,po,x0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,nc,po,x0),o.sample(e,nc,po,v0));n.active=t}var v0=new N;function JC(n,e,t,i,s,r){let o=nc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new N(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),po.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,po,qC)}async function gM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new ls,m=new yn,x=new ei(25,c/l,.001,100);m.name=f,m.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(m,x);let g=mM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ei(2,mn,Xo,12,8,1),M=new Map,T=1536;try{for(let b=0;b<=v;b++){o();let w=h*b/v;await s(u+Math.min(w,h-1e-5),c,l,()=>{let{roots:E,mmPerUnit:I,camera:U,focusPoint:z,settings:D,prints:V}=t.capture(a);V&&(T=768);let ne=I*.001;m.scale.setScalar(ne),JC(g,U,z,ne,m.quaternion,w);let q=new Set,ue=V?8:16,Me=b===0||Math.floor(b*ue/v)!==Math.floor((b-1)*ue/v);for(let ie of E)ie.traverseVisible(be=>{if(!be.isMesh||be.isInstancedMesh||!be.geometry||!be.material.visible||be.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let K=be.material.uniforms?.ink;if(be.material.isShaderMaterial&&!K&&be.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let pe=be.uuid+"-"+(be.material.map?.uuid||""),W=_.get(pe);if(!W){let F;if(K){let O=be.material.uniforms.joinSide.value||1,Z=D.design.build.corner*.0032;M.has(O)||M.set(O,Z?Yd(y,O,Z,mn):y),F=M.get(O)}if(W=ZC(be,D,F),!W)return;_.set(pe,W),m.add(W.node)}q.add(W)});for(let ie of _.values())$C(ie,w,q.has(ie),Me,h/v)},!0),b%3===0&&(r({progress:Math.floor(78*b/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(b+1)+" / "+(v+1)}),await pM())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");g.addTracks(p,!0);for(let{keys:b,bends:w}of _.values()){b.addTracks(p);for(let E of w)E.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await pM(),o();let S=new Lu(f,h,p),A=await new oo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!A.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([A],{type:"model/gltf-binary"})}finally{m.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...M.values()]))S.dispose();d.clear()}}var ch=(...n)=>Uint8Array.of(...n),y0=n=>[n&255,n>>>8&255],xM=n=>new TextEncoder().encode(n);function KC(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let m=0;m<3;m++)s[m][d]+=n[f+m];r[h]=d}let a=h=>{let f=0,d=[31,31,31],m=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>m[_]&&(m[_]=v)}}let x=m.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),g=Math.max(...x);return{values:h,count:f,shift:x.indexOf(g)*5,score:g*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:m,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>m&31)-(v>>m&31));let g=0,p=0;for(;p<f.length-1&&g<d*.5;)g+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let m of f)i[m]=h;for(let m=0;m<3;m++)l[h*3+m]=Math.round(f.reduce((x,g)=>x+s[m][g],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function jC(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,m=a.get(d);if(m!==void 0){c=m;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function QC(n,e){let t=[...y0(n),...y0(e)],i=[xM("GIF89a"),ch(...t,112,0,0,33,255,11),xM("NETSCAPE2.0"),ch(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=KC(r),l=jC(c);if(i.push(ch(33,249,4,4,...y0(o),0,0,44,0,0,0,0,...t,135),a,ch(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,ch(59)],{type:"image/gif"})}}}async function vM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let m=QC(a,c);try{for(let x=0;x<d;x++){o();let g=x/l;await s(g>i.duration?f-g:g,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),m.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),m.finish()}finally{u.width=u.height=1}}var yl=zr,Di=new Map,Gs=0,ee=n=>document.getElementById(n),Si=n=>Array.from(document.querySelectorAll(n)),Lt=(n,e)=>ee(n).onclick=e,eR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Th(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+eR[n]+'"/></svg>'}Si("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Th(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var up=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function tR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await up("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var qe,_p=()=>{},si=(n,e,t)=>Math.min(t,Math.max(e,n)),mh=(n,e,t)=>n+(e-n)*t,nR=()=>innerWidth<680&&innerHeight>innerWidth,$e=null,_t="studio",Gt=1,xh=null,Cn=!1,Wt=1,ot=1,_o=nR(),Vt=1,ri=0,oi=0,ii=.31,ai=.54,St=!0,ms=!1,vh=!1,hp=0,Ut=null,ea="RB",go=!0,Ws=0,an=!1,yM,_M,yh=new Map,Bn=new Map,ml=n=>yh.get(n)||{amount:0,upper:!1},_n=()=>_t==="studio"||_t==="orbit"||_t==="spine",fp=()=>_t==="read"&&_o,on=n=>Ro(Cn,n),gn=n=>wr(Cn,n),Wn=n=>n>=1&&n<=Wt,Rs=n=>Wn(n)?fp()?[n]:[gn(on(n)),gn(on(n)+1)]:[],S0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},er=!1,Xs=!1,ta="spread",fh=null,Yi=()=>_t==="orbit"&&(ta==="case"||ta==="seam");function uc(n){go=!!n,fh=n?{yaw:ii,tilt:ai,ms:0}:null,ee("circle").classList.toggle("on",go),ee("circle").setAttribute("aria-pressed",String(go)),ee("circle").title=go?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function sa(n,e=!1){let t=Yi(),i=qn?.binding||{shut:+t,seam:t?gr.seam:0,panX:ri,panY:oi,yaw:ii,tilt:ai,zoom:Vt};ta=n,uc(!1),qn=null,Xs=!1,Rl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...S0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(mc("[data-flight]","flight",n),e&&!xr&&i.shut!==+Yi()){let o={...r,shut:+Yi(),seam:s.seam||0};qn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!xr?qn={ms:0,duration:660,from:{...gr,panX:ri,panY:oi,yaw:r.yaw-Ti(r.yaw-ii),tilt:r.tilt-Ti(r.tilt-ai),zoom:Vt},to:r}:(Yi()&&(gr={...s}),{yaw:ii,tilt:ai,panX:ri,panY:oi,zoom:Vt}=r,ee("zoom").textContent=Math.round(100*Vt)+"%");St=!0}var xr=matchMedia("(prefers-reduced-motion: reduce)").matches,mt=Ux(xr),J=Bx(xr),Yn=$_(),oe=null,Vs=null,Jo=null,fl=0,na=null,Cs=[0,0,0],hc={rx:0,ry:0,panX:0,panY:0,zoom:1},xn={...hc},Ko=null,qs=null,ic=0;function Ah(n){qs={from:{...xn},to:n,ms:0},EM(xr?380:0)}function EM(n){if(!qs)return;let{from:e,to:t}=qs,i=Ve((qs.ms+=n)/380);for(let s in xn)xn[s]=mh(e[s],t[s],i);i===1&&(qs=null),ee("zoom").textContent=Math.round(100*xn.zoom)+"%",St=!0}var In=mt.tick(0),ss=null,Zi=null,_l=null,_h=0,mo=null;function Sl(){_h&&(St=!0),mo=null,_h=0}var Is=()=>!!Zi||mt.active,Dr=()=>Is()||mt.finale;function Mp(){qs=null,Object.assign(xn,hc),ee("zoom").textContent="100%",St=!0}function iR(){if(!J.active||!J.close||qs)return;let n=J.sequence.pages[J.close].side;W_(xn,innerWidth,innerHeight,n,n?J.crease:0,J.browsing,document.body.classList.contains("clean"))}function CM(n,e=innerWidth/2,t=innerHeight/2){qs=null;let i=si(n,.42,7),s=i/xn.zoom;xn.panX=xn.panX*s+(e-innerWidth/2)*(1-s),xn.panY=xn.panY*s+(t-innerHeight/2)*(1-s),xn.zoom=i,ee("zoom").textContent=Math.round(100*i)+"%",St=!0}function Ir(){let n=Is(),e=mt.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),ee("formations").hidden=!n,ee("showplay").hidden=!n||J.active||!!na,Tl(),ee("motion").disabled=!!Zi||mt.goal!=="out",Zi?ee("motion").textContent=(ss?.count||0)+" / "+(ss?.length||rr(Wt,!1,Cn).length):ee("motion").innerHTML=Th(mt.moving?"pause":"play")+(mt.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Zi||(J.active?J.layout:mt.target),i=t==="glass"?"table":t;ee("spatial").value=dp.matches||Object.hasOwn(nr,i)?i:"",mc("[data-form]","form",i),n||(ee("zoom").textContent=Math.round(100*Vt)+"%"),ee("stage").style.opacity=In.dark?String(1-In.dark):"",St=!0}function T0(n=!1){_l=null,Sl(),oe&&dc(),Ko=qs=null,fc(),J.reset(),Vs=null,fl=0,Jo=null,na=null,El(!1),Zi=null,mt.reset(),In=mt.tick(0),n&&(ss=null,$e?.unmount()),Ir()}function Eh(){if(ss)return ss.ready;let n=ss={count:0,length:rr(Wt,!1,Cn).length};return n.ready=K_({total:Wt,source:xh,split:Cn,fit:mp,ratio:yl,settings:qe.settings,current:()=>ss===n,progress:(e,t)=>{n.count=e,Zi&&(ee("motion").textContent=e+" / "+t),oe?.loading&&(ee("time40").textContent=e+" / "+t)}}).then(e=>!e||ss!==n?!1:(n.sequence=wc(e.rows),qe.preview&&(n.proofs=e.images),$e.mount(e.rows,e.images,Array.from({length:Wt+1},(t,i)=>Ox(i,Wt,Cn)),t=>Di.get(t)),!0)).catch(e=>(ss===n&&(ss=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function A0(n=!1){return!$e||!_n()||an||Ut||Ui.active()?!1:(ms&&yo.resume(),vr(!1),O0(),yr("tweak"),yr("help"),_t!=="orbit"&&Lh("orbit"),Rp(),uc(!1),Yi()&&sa("spread",n),xo(""),Xs=!1,Rl(),!0)}async function Ur(n=mt.target,e=null){if(oe||J.active&&n===J.layout||!J.active&&!Zi&&mt.goal==="out"&&n===mt.target||(fc(),!A0(!0)))return;_l=null,Sl();let t=oc();J.leave(),Vs=null,na=Ko=null,Zi=n,mt.active?Ah(e?.view||hc):Mp(),Ir();let i=await Eh();Zi!==n||_t!=="orbit"||(Zi=null,i?(J.sequence=ss.sequence,ql(n)?(J.enter(n,t,Wt),Al(J.selected),xo(qh(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),mt.show("archive")):(mt.show(n,e),xo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),qn?.binding?qn.release=!0:Yn.play("sweep",-.18)):$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),In=mt.tick(0),Ir(),Vn(!0))}function Mo(n=!1){oe||!Dr()&&!n||(fc(),A0()&&(Sl(),_l=null,J.active&&(J.selected===So(ot)&&(na={...J,marks:new Map([...J.marks].map(([e,t])=>[e,{...t}]))}),J.leave(),Vs=null,Ko=null),(xn.zoom!==1||xn.panX||xn.panY||qs)&&Ah({...hc,rx:xn.rx,ry:xn.ry}),Zi=null,mt.gather(n),mt.active||(na=null,J.reset()),Yn.play(mt.active?"sweep":"seam",.24),In=mt.tick(0),Ir(),Vn(!0)))}function wp(n=!1){J.active||J.selected&&mt.goal==="out"&&!Zi?Sp(n):Mo(n)}function E0(){wp(mt.goal!=="closed")}function sR(){Zi||mt.goal==="out"?wp():Ur()}function C0(n){let e=ui.indexOf(Zi||mt.target);Ur(ui[(e+n+ui.length)%ui.length])}function rR(n){if(EM(n),iR(),qn?.binding)return;if(mo&&mt.goal==="out"&&!J.active&&!qi&&In.expanded===1&&(mo.ms+=n,mo.ms>=42)){mo.ms=0;let s=So($e.leafAt(mo.x,mo.y)?.page||0);_h!==s&&(_h=s,St=!0),bi.style.cursor=s?"pointer":"grab"}if(J.step(n)&&(St=!0),qi?.seeking||J.active&&In.expanded===1&&In.weights[0]===1||!mt.running)return;let e=mt.active,t=mt.finale,i=In.shut;In=mt.tick(n),!mt.active&&e&&(na=null,J.reset()),i<.96&&In.shut>=.96&&Yn.play("shut"),ee("stage").style.opacity=In.dark?String(1-In.dark):"",(e!==mt.active||t!==mt.finale)&&Ir(),St=!0}function MM(n){if(dh()){if(mt.goal==="closed"){Mo();return}mr(n)}}function dh(){return!oe&&!Oi&&ee("thumbs").hidden&&!ee("linkSheet").open&&!document.hidden}Lt("scatter",()=>Ur());Lt("gather",()=>wp());Lt("backForm",()=>C0(-1));Lt("nextForm",()=>C0(1));Lt("curtain",E0);Lt("motion",()=>{ms&&yo.resume(),mt.pause(),Ir()});var R0;addEventListener("pointermove",n=>{R0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>R0=null);var dp=matchMedia("(max-width: 620px)");function RM(){let n=ee("spatial");if(n.length=1,ee("formations").classList.toggle("compact",dp.matches),dp.matches)for(let e of Si("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(nr))n.add(new Option(t,e))}RM();dp.addEventListener("change",()=>{RM(),Ir()});ee("spatial").onchange=n=>Ur(n.target.value);Si("[data-form]").forEach(n=>n.onclick=()=>Ur(n.dataset.form));var So=n=>J.sequence?.pages[n]?.first??n,oc=()=>J.selected&&(J.active||mt.goal==="out"&&!oe)?J.selected:ot,bp=()=>J.active&&In.expanded===1&&In.weights[0]===1&&J.level>.96;function fc(){ic&&ic===Ws&&(Ws++,an=!1),ic=0}function Tl(){let n=J.active,e=J.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",J.browsing),document.body.classList.toggle("glassDesk",n&&J.lit),ee("shapeTune").hidden=ee("browseScrub").hidden=!J.browsing,ee("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=J.sequence.pages[e];if(J.browsing){let a=J.layout==="ring";ee("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",Zs("shapeAmount",Math.round((a?J.incline:J.aperture)*100)),ee("browseScrub").max=J.count,Zs("browseScrub",t),ee("browseScrub").disabled=J.count===1,ee("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+J.count)}ee("tidy").title=J.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",ee("lightBox").classList.toggle("on",J.lit),ee("lightBox").setAttribute("aria-pressed",String(J.lit)),ee("examine").textContent=(J.close?"\u2212 ":"+ ")+i,ee("examine").title=(J.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,ee("leafPrev").disabled=J.count<2||t<=1&&J.layout!=="ring",ee("leafNext").disabled=J.count<2||t>=J.count&&J.layout!=="ring";let r=ee("turnLeaf"),o=!!s&&J.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),ee("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])ee(a).setAttribute("aria-label",ee(a).title);St=!0}var wM;function Al(n){!Wn(n)||!J.active||(n=So(n),n!==J.selected&&fc(),J.select(n),Tl(),Vn(!0),clearTimeout(wM),J.browsing?wM=setTimeout(()=>{J.active&&J.selected===n&&!an&&bM(n)},85):bM(n))}function bM(n){let e=i=>J.sequence.rows[J.sequence.pages[i].number-1],t=new Set([1,...e(n),...Rs(ot),...Rs(Lr(1)),...Rs(Lr(-1))]);for(let[i,s]of J.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of Bn.keys())t.has(i)||lc(i);Promise.all(e(n).map(i=>Ps(i))).then(()=>{St=!0}).catch(()=>{J.active&&J.selected===n&&$i("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Rr(n=J.selected){if(!J.active)return;xo(""),n=So(n),fc();let e=J.close===n;if(e&&_l){let t=_l;Ur(t.key,t);return}!e&&n!==J.selected&&Al(n),J.close||(Ko={...xn}),J.close=e?0:n,J.held=J.hover=0,Ah(e&&Ko?Ko:hc),e&&(Ko=null),Tl(),Yn.play(e?"land":"lift")}function IM(){!J.active||!J.sequence.pages[J.selected].side||(fc(),J.flip(),Tl(),Vn(!0),Yn.play("fold",.22))}async function Sp(n=!1){if(!J.selected||an||mt.goal!=="out")return;let e=oc(),t=ic=++Ws;an=!0,Qo++;try{let i=new Set(Rs(e).filter(Wn)),s=on(e);for(let r of[s,s+1])if(ml(gn(r)).amount)for(let o of[1,2])i.add(gn(r+(r===s?-o:o)));if(await Promise.all([...i].map(Ps)),t!==Ws||oc()!==e||mt.goal!=="out")return;(e!==ot||Math.cos(ai)<0)&&sa("spread"),ot=e,ic=0,an=!1,Ih(),Mo(n)}catch{t===Ws&&$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{ic===t&&(ic=0),t===Ws&&(an=!1)}}function PM(n,e){if(!bp()||J.close||an||qs)return null;let t=$e.leafAt(n,e);if(!t)return null;if(J.browsing)return DM(n,e,t.page);Al(t.page);let i=So(t.page),s=J.leaf(i);return J.held=i,Yn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*xn.zoom/15.96,cx:t.x,cy:t.y}}function LM(n,e,t){if(n.browse){oR(n,e,t);return}let i=J.leaf(n.p),s=si(e-n.x,12-n.cx,innerWidth-12-n.cx),r=si(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,St=!0}function Mh(){J.held&&Yn.play("land",0,.52),Vs=null,J.preview=null,J.held=J.scrubbing=0,St=!0}function DM(n,e,t=0){return J.hover=0,t=So(t),{browse:!0,x:n,y:e,p:t||J.selected,hit:t,origin:J.index,pitch:si(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function oR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=J.count;J.scrubbing=J.layout==="ring"?((r-1)%o+o)%o+1:si(r,1,o),Pr(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,bi.style.cursor="grabbing",St=!0}else if(n.axis==="y"){!J.close&&n.hit&&J.selected!==n.hit&&Al(n.hit);let r=si(innerHeight*.155,72,148);J.preview=si((J.close?1:0)-s/r,0,1),J.held=s<-8&&!J.close?J.selected:0,St=!0}}function aR(n,e,t){let i=n.leaf;if(J.preview=null,J.scrubbing=J.hover=J.held=0,t){Pr(i.origin);return}if(!n.moved)J.close||i.hit===J.selected?Rr():i.hit&&Al(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?si(s*76/i.pitch,-3,3):0;Pr(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(J.close?s>32:s<-32)&&Rr()}St=!0}async function cR(n){if(!Wn(n)||J.active||mt.goal!=="out"||oe)return;let e={key:mt.target,clock:In.clock,age:In.age,travel:In.travel,moving:mt.moving,view:{...xn}};J.select(n),await Ur("fan"),J.active&&J.layout==="fan"&&J.selected===So(n)&&!J.close&&(_l=e,Rr(n))}function Pr(n){if(!J.active)return;let e=Fx(n,J.count,J.layout==="ring");e!==J.index&&Al(J.sequence.rows[e-1][0])}Lt("leafNext",()=>Pr(J.index+1));Lt("leafPrev",()=>Pr(J.index-1));ee("browseScrub").oninput=()=>Pr(pc("browseScrub"));ee("shapeAmount").oninput=()=>{let n=fi("shapeAmount");J.layout==="ring"?J.incline=n:J.aperture=n,Zs("shapeAmount"),St=!0};Lt("lightBox",()=>{J.lit=!J.lit,Tl(),Vn(!0)});Lt("examine",()=>Rr());Lt("turnLeaf",IM);Lt("toSpread",()=>Sp());Lt("tidy",()=>{fc(),Ko=null,Ah(hc),J.browsing?(J.close=J.hover=J.held=0,J.folded=!1,J.layout==="ring"?J.incline=.6:J.aperture=.68):J.clear(),Tl(),Vn(!0)});Lt("fpTable",()=>Qn({mode:"orbit",page:Ui.page,angle:"table",look:Gt}));function El(n){ee("lightMenu").hidden=!n,ee("rigs").setAttribute("aria-expanded",String(n))}Lt("rigs",()=>El(ee("lightMenu").hidden));Si("[data-set]").forEach(n=>n.onclick=()=>{ia(+n.dataset.set,!1),El(!1),Vn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||El(!1)});function UM(){for(let n of Si(".sound"))n.innerHTML=Th(Yn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(Yn.active)),n.title=(Yn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await Yn.toggle(),UM(),ac(!0)}catch{$i("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}UM();var ps;async function lR(n={}){if(!qe.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ps){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}Kg();let t=ps={cancel:!1},i=qe.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Gs,d=ot,m=new Set(Bn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function g(){if(t.cancel||c&&oe!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!$e)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;Oi||an||c?.loading||Zi;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!_n()||!$e||Ui.active()||Ut)&&await Qn({mode:"studio",page:ot,look:Gt},!0),await Pp(),g(),c=oe,c&&(h=!c.paused,c.paused=!0,ac(!1)),await p(),g(),d=ot,f=Gs,!a){if(await $e.ready(c?.shot?.s.light??Gt),g(),["glb","usdz","ar"].includes(s)){sc();let I=$e.model(qe.trim?.h||297);if(s==="ar"){Hy(I,$i),e({done:!0});return}let U=await Vy(I,s);g(),e({blob:U,format:s});return}if(r){let U=await g0(n,$e,null,async(z,D,V,ne)=>{g(),l=!0,$e.output(D,V),sc(),ne(c?.shot?.opacity??1)},e,g);g(),e({report:U,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await up("viewer/zip.js");let I=ot===1&&Wt>1?2:ot;await Promise.all(jo({source:I,target:I}).map(Ps)),g(),u=ot,ot=I,Pn(null)}l=!0;let E=await oM(n,$e,fi("open"),sc,e,g,window.fflate?.zipSync);g(),e({blob:E,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await up("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await up("viewer/zip.js"),i.scenes.some(pr)&&!await Eh())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");g(),++Qo;let _=sh(i.scenes,wc(rr(Wt,!1,Cn))),v=-1,y=0,M=0,T=0,S=E=>e({...E,progress:T+Math.floor(E.progress*(100-T)/100)}),A=s==="webm"||s==="sequence"&&n.alpha;async function b(E,I,U,z,D=!1){g();let V=_.evaluate(E);if(v!==V.index){let ne=jo(V);for(let q of Bn.keys())!m.has(q)&&!ne.includes(q)&&lc(q);$e.light(V.s.light,1.05),await Promise.all([$e.ready(V.s.light),...ne.map(Ps)]),g(),v=V.index}(y!==I||M!==U)&&($e.output(I,U,A),l=!0,y=I,M=U);try{D||$e.step(1e3/(s==="gif"?12:n.fps||24)),wh(V),I0(V,E,null,D),z(V.opacity,V)}finally{ot=d,Gs=f}}if(r||o&&n.check){let E=await g0(n,$e,_,b,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),g);if(g(),r){e({report:E,done:!0});return}T=10,e({report:E,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let E=await aM(n,$e.canvas,_,b,S,g,window.fflate);g(),e({parts:E,format:s});return}let w=s==="animated"?await gM(n,$e,_,b,S,g,qe.trim?.h||297):s==="gif"?await vM(n,$e.canvas,_,b,S,g):await sM(window.SdvigCodec,n,$e.canvas,_,i,qe.artwork,b,S,g);g(),e({blob:w,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&$e?.output(),ps=null,$e){if((u||a)&&(!t.cancel||t.userCancel)){ot=u||d,Gs=f,$e.light(oe?.shot?.s.light??Gt,oe?.shot?1.05:fi("exposure")),oe?.shot?wh(oe.shot):Pn();for(let _ of Bn.keys())!m.has(_)&&!Rs(ot).includes(_)&&_!==1&&lc(_)}h&&oe===c&&(c.paused=!1,ac(!0))}St=!0}}function NM(){if(ps||!qe?.preview)return;let n=oe?.shot?.index||0,e=oe?.shot&&oe.paused&&!oe.loading&&!oe.editing?si((oe.t-oe.custom.times[n])/oe.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!oe,paused:!!oe?.paused,ended:!!oe&&oe.t>=oe.duration,index:n,at:e}},location.origin)}function ac(n=!1){let e=oe;if(!e?.custom)return;let t=qe.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!Yn.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{oe===e&&Yn.active&&!e.paused&&$i("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>ac(!0));async function SM(n,e=0){if(n==="stop"){oe&&Ml();return}if(n==="pause"){oe&&ee("pause40").click();return}oe&&dc(),(_t!=="orbit"||!$e||Ui.active())&&await Qn({mode:"orbit",page:ot,look:Gt,angle:"spread"},!0),$e&&await Tp(e,n==="cue")}function jo(n){let e=new Set([1,...Vr(n.source,Wt,Cn),...Vr(n.target,Wt,Cn)]);for(let t of[...e]){if(!Di.get(t))continue;let s=on(t),r=gn(s)===t,o=gn(s+(r?-2:3));Wn(o)&&e.add(o)}return[...e]}function wh({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(on(n),on(e)),s=Math.max(on(n),on(e)),r=e>n?1:-1;t<=0?(ot=n,Pn()):t>=1?(ot=e,Pn()):(ot=n,Pn({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else ot=e,Pn(null)}function bh(n,e=!1){let t=oe;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?jo(i):[];if(s&&o.some(u=>!Bn.get(u)?.map)){let u=++t.request;t.loading=!0,vo(),Promise.all(o.map(Ps)).then(()=>{oe!==t||u!==t.request||(t.loading=!1,bh(n,!1),vo())}).catch(()=>{oe===t&&(Ml(),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*qe.settings.design.volume/100)),s){$e.light(a.light,1.05),ot=c;let u=t.custom.times[i.index+1],h=new Set([...o,...jo({source:t.before.page,target:t.before.page})]),f=u<t.duration?jo(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of Bn.keys())h.has(d)||lc(d);for(let d of f)Ps(d).catch(()=>{});e&&qe.settings.design.fx&&Yn.play(pr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),Pn(),_p(c)}l!=null&&(wh(i),e&&qe.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&Yn.play("lift",Math.sign(c-i.source)*.48,i.volume)),ee("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?vo():Zs("clock40",n),(!e||s)&&ac(!0),t.music&&qe.preview&&!ps&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),St=!0}function I0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;$e.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:fi("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:xl,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:fi("flexLeaf")}:null})}function FM(){let n=oe.editing,{index:e,s:t}=oe.shot;if(I0(oe.shot,oe.t,n),n&&(!n.reply||!oe.paused||n.report)){let i=(oe.t-oe.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:$e.eye(),paused:oe.paused},location.origin),n.reply=!0,n.report=!1}}async function zM(n){if(!qe.preview||!Number.isInteger(n?.index)||!qe.settings.design.scenes[n.index])return;if(n.action==="start"){oe&&dc(),(_t!=="orbit"||!$e||Ui.active())&&await Qn({mode:"orbit",page:ot,look:Gt,angle:"spread"},!0),$e&&await Tp(n.index,!0,{index:n.index,at:n.at||0});return}let e=oe?.editing;if(!e||e.index!==n.index||oe.loading)return;if(n.action==="hand"){oe.paused||(oe.paused=!0,vo()),e.manual=Wl(n.pose),St=!0;return}e.manual=null,e.report=!0;let{times:t}=oe.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(oe.t>=s-1e-4&&bh(i),oe.paused=!oe.paused,vo(),St=!0):(oe.paused=!0,bh(i+si(n.at,0,1)*(s-i)))}function vo(){ee("clock40").max=oe.duration,oe.editing&&(oe.editing.report=!0,ee("direct").hidden=!0),NM(),ac(),ee("pause40").innerHTML=Th(oe.paused?"play":"pause"),ee("pause40").title=oe.t===oe.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":oe.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",ee("pause40").setAttribute("aria-label",ee("pause40").title),ee("direct").classList.toggle("retain",oe.paused||oe.loading);let n=e=>oe.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");ee("time40").textContent=(oe.loading?"\u2026":n(oe.t))+" / "+n(oe.duration),Zs("clock40",oe.t)}var w0;function kM(){oe&&(ee("direct").classList.add("awake"),clearTimeout(w0),w0=setTimeout(()=>ee("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",kM);window.addEventListener("pointerdown",kM);function dc(){clearTimeout(w0),ee("direct").classList.remove("awake");let n=oe.before;oe.music&&(oe.music.pause(),oe.music.removeAttribute("src"),oe.music.load()),oe.custom&&(ot=n.page,Pn(),Ap()),oe=null,Ep(),NM(),ee("direct").hidden=!0,document.body.classList.remove("screening"),n&&_t==="orbit"&&(sa(n.angleKey),{yaw:ii,tilt:ai,zoom:Vt,panX:ri,panY:oi,view:gr,rotateMode:Xs}=n,uc(n.flight),Rl(),ee("zoom").textContent=Math.round(100*Vt)+"%"),ee("stage").style.opacity="",$e?.light(Gt,fi("exposure")),St=!0}async function Tp(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:ot,angleKey:ta,yaw:ii,tilt:ai,zoom:Vt,panX:ri,panY:oi,view:{...gr},flight:go,rotateMode:Xs};if(oe||!A0())return;document.body.classList.contains("clean")&&bo(),T0(),sa("spread"),Mp();let s=qe.settings.design,r=s.scenes.length?sh(s.scenes,wc(rr(Wt,!1,Cn))):null;++Qo;let o=oe={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(qe.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{oe===o&&ac(!0)}}document.body.classList.add("screening"),ee("direct").hidden=!1,vo(),ee("stage").style.opacity="0",Vn(!0);let a=r&&!(t?pr(s.scenes[n]):s.scenes.some(pr))||await Eh();if(oe===o){if(!a){dc(),Vn(!0),$i("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;cc(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}$e.light(5,1.08),cc(0),Yn.play("seam",-.5)}}function cc(n,e=!1){if(!oe)return;if(oe.custom)return bh(si(n,0,oe.duration),e);let t=oe.t,i=oe.t=si(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&Yn.play(r,o);oe.frame=Hx(i,ot,ss.sequence),ee("stage").style.opacity=String(1-oe.frame.dark),i===40&&(oe.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?vo():Zs("clock40",i),St=!0}function pp(n){if(!oe||oe.loading)return;let e=oe.custom?.times||Vx;cc(n<0?e.filter(t=>t<oe.t-.2).at(-1)||0:e.find(t=>t>oe.t+.01)??oe.duration)}function Ml(){oe&&(dc(),Ir(),Vn(!0),ee("play40").focus())}Lt("play40",Tp);Lt("exit40",Ml);Lt("pause40",()=>{!oe||oe.loading||(oe.t>=oe.duration&&cc(0),oe.paused=!oe.paused,vo())});Lt("prevCue",()=>pp(-1));Lt("nextCue",()=>pp(1));ee("clock40").oninput=()=>{oe&&!oe.loading&&cc(pc("clock40"))};var gr={...S0.case},gs="case",qn=null;function P0(n,e=!0){gs=n,Rh();let t={head:0,...S0[n]};if(n==="seam"&&["knot","singer","staples"].includes(qe.settings.bindingType)&&(t.zoom=qe.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),mc("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-ii),Math.cos(t.yaw-ii));qn={ms:0,from:{head:0,...gr,yaw:t.yaw-i,tilt:ai,panX:ri,panY:oi,zoom:Vt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else qn=null,gr={...t},ii=t.yaw,ai=t.tilt,Vt=t.zoom||1,ri=oi=0,ee("zoom").textContent=Math.round(Vt*100)+"%";St=!0}var Lr=n=>fp()?ot+n:Op(Cn,ot,n),pc=n=>Number(ee(n).value),fi=n=>pc(n)/100;function $i(n,e=3100){clearTimeout(yM),ee("notice").textContent=n,ee("notice").hidden=!1,yM=setTimeout(()=>ee("notice").hidden=!0,e)}function xo(n){clearTimeout(_M),ee("caption").textContent=n,_M=setTimeout(()=>ee("caption").textContent="",6200)}function Zs(n,e){let t=ee(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function mc(n,e,t){Si(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function OM(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function mp(n,e,t,i=1400){let{w:s,h:r}=Bh(i,yl),o=OM(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function gp(n,e){let t=Di.get(e),i=on(e),s=gn(i)===e,r=t?.shape==="svg"&&t.stencil?$e?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>$e?.extras.ready).then(()=>{Bn.get(e)===n&&Di.get(e)?.stencil===t.stencil&&$e?.extras.file(t.stencil)&&(gp(n,e),_n()&&Pn(),St=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=$d(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function BM(n,e){let t=s=>{let r=new On(s);return r.userData.page=e,r.colorSpace=Ln,r.anisotropy=Math.min(8,$e.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=qe.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),gp(n,e)}function Ps(n){if(!Wn(n))return Promise.resolve();if(Bn.has(n))return Bn.get(n).load;let e={};return Bn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=ma(Cn,n),r=navigator.deviceMemory<=4||innerWidth<=760&&Wt>50,{canvas:o}=await xh.render(t,r?i?2048:1440:i?3024:2048);try{if(Bn.get(n)!==e)return;e.image=mp(o,i,s,r?960:1400)}finally{o.width=o.height=1}let a=qe.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await Bl(n,e.print.width,{source:xh,fit:mp,total:Wt,split:Cn},a),Bn.get(n)!==e)return;e.film=OM(e.print.width,e.print.height),e.image=yc(e.print,e.proofs,qe.settings,void 0,e.film)}return $e&&!e.map&&BM(e,n),e})().catch(t=>{throw Bn.get(n)===e&&Bn.delete(n),t}),e.load}function lc(n){let e=Bn.get(n);Bn.delete(n),e&&L0(e)}function L0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function uR(){D0();let n=Cn?.rows?ot:on(ot);for(let e of Bn.keys())e!==1&&(e<n-3||e>n+4)&&lc(e)}var Qo=0;async function Ap(){let n=on(ot),e=++Qo;for(let t of[n+2,n+3,n-1,n-2].map(gn)){if(e!==Qo||an||Ut)return;try{await Ps(t),e===Qo&&!Ut&&_n()&&Pn()}catch{}}}var gl=new Map;function hR(n){let e=Bn.get(n);Bn.delete(n),e?.map&&(gl.has(n)&&L0(gl.get(n)),gl.set(n,e))}function D0(){for(let n of gl.values())L0(n);gl.clear()}function xl(n){return Bn.get(n)?.map||gl.get(n)?.map||null}function Pn(n=Ut){if(!$e)return;(n||oe||Gs&&on(ot)!==on(Gs))&&(Gs=0);let e=on(ot),t=n?n.left:e,i=n?n.right:e+1,s=y=>xl(gn(y)),r=ml(gn(t)),o=ml(gn(i)),a=ml(gn(n&&(n.pos<.5?n.front:n.back))),c=n?Ve((1-n.pos)/.28):1,l=n?Ve(n.pos/.28):1,u=y=>si((on(y)-(Cn===!0?1:0))/(Cn?.slots?.length||2*Math.ceil(Wt/2)),0,1),h=qe.settings.design,f=Di.get(gn(t)),d=Di.get(gn(i)),m=n&&(Di.get(gn(n.front))||Di.get(gn(n.back))),x=h.ribbon?on(h.ribbon):-10,g=x===e,p=n&&x===on(n.target),_=n?g?1-Ve(n.progress/.5):p?Ve((n.progress-.5)/.5):0:+g,v=[];if(n&&n.back-n.front>1)for(let y=n.front+2;y<n.back&&v.length<3;y+=2)v.push({front:s(y),back:s(y+1),spec:Di.get(gn(y))||Di.get(gn(y+1))});$e.update({batch:v,leftLeaf:f,rightLeaf:d,turnLeaf:m,turning:!!n,page:ot,firstSpread:!n&&on(ot)===on(1)&&(!gn(t)||Gs===1),lastSpread:!n&&on(ot)===on(Wt)&&(!gn(i)||Gs===Wt),ribbonHere:g,ribbonExposure:_,ribbonSide:g||p?gn(x)===h.ribbon?-1:1:x<e?-1:1,cover:xl(1)?.userData.cover||xl(1),binding:_t==="spine"||Yi(),left:s(t),right:s(i),front:s(n?.front),back:s(v.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*c,foldR:o.amount*l,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:fi("translucency"),open:fi("open"),curve:fi("curve"),flexLeaf:fi("flexLeaf"),fraction:n?mh(u(ot),u(n.target),n.progress):u(ot)}),St=!0}function VM(){let n=ee("flat").firstElementChild;n.replaceChildren();let e=Rs(ot).filter(Wn),t=e.length===1;ee("flat").classList.toggle("one",t);for(let i of e){let s=Bn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}qe.contents?.(n,e,_o),St=!0}function sc(){if(_n()&&oe?.shot)return FM();if(_n()){let n=_t==="orbit"&&(oe||Dr())?{...In,...xn,cursor:R0,desk:na||J,anchor:na?.selected,hd:xl,...oe?.frame,pointed:oe?0:_h,page:gn(on(ot))||ot-1,flex:fi("flexLeaf"),hinge:.47*fi("open")}:null;$e.render({yaw:ii,tilt:ai,zoom:Vt,panX:ri,panY:oi,wind:Cs,open:fi("open"),orbit:_t==="orbit",spine:_t==="spine"||Yi(),bindingTravel:_t==="orbit"&&!oe?qn?.binding:null,view:gr,show:n}),bl?.update();return}if(_t==="read"){let n=ee("flat").firstElementChild,e=yl*(Rs(ot).filter(Wn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+ri+"px,"+oi+"px) scale("+Vt+")"}}function Ch(){return gn(on(ot)+(ea[0]==="R"?1:0))}function Cl(){let n=Ch(),e=ml(n);Zs("fold",e.upper===(ea[1]==="T")?Math.round(e.amount*100):0),ee("fold").disabled=!Wn(n),mc("[data-corner]","corner",ea)}function Rh(){if(!qe)return;let n=qe.settings.design,e=_t==="spine"||Yi();ee("rear").hidden=_t!=="spine"||!n.media.back,ee("rear").textContent=gs==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",ee("inside").hidden=e||!_n()||!(n.media.frontEnd&&on(ot)===on(1)||n.media.rearEnd&&on(ot)===on(Wt)),ee("inside").textContent=Gs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",ee("sleeve").hidden=!e||!n.build.box,ee("sleeve").textContent=$e?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",ee("unwrap").hidden=!e||!n.media.jacket,ee("unwrap").textContent=$e?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",ee("bookmark").hidden=!n.ribbon||!_n();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=gn(on(ot)+t),r=Di.get(s),o=ee(i);o.hidden=e||!_n()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}ee("bookDetails").hidden=Dr()||oe||![...ee("bookDetails").children].some(t=>!t.hidden)}Lt("rear",()=>{P0(gs==="back"?"case":"back"),Vn()});Lt("inside",()=>{Gs=Gs?0:on(ot)===on(1)&&qe.settings.design.media.frontEnd?1:Wt,Pn(),Rh()});Lt("sleeve",()=>{ee("sleeve").textContent=$e.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Lt("unwrap",()=>{ee("unwrap").textContent=$e.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Lt("bookmark",()=>Qn({mode:"studio",page:qe.settings.design.ribbon,one:!1,look:Gt},!0));for(let n of["panelLeft","panelRight"])Lt(n,()=>$e.extras.wing(Di.get(+ee(n).dataset.page)?.page));function Ep(){Rh();let n=Rs(ot).filter(Wn);ee("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Wt+"</small>",ee("prev").disabled=!Wn(Lr(-1)),ee("next").disabled=!Wn(Lr(1)),ee("play").disabled=ee("prev").disabled&&ee("next").disabled,ee("scrub").max=Wt,ee("goto").max=Wt,Zs("scrub",ot),ee("layout").hidden=_t!=="read",ee("physical").hidden=!_n(),ee("zoom").textContent=Math.round(100*Vt)+"%",mc("[data-view]","view",_o?"one":"pair"),Wn(Ch())||(ea=Wn(gn(on(ot)))?"LB":"RB"),Cl()}function Ih(){Ut=null,hp=0,uR(),Ep(),_t==="read"?VM():_n()&&(Pn(),xl(1)||Ps(1).then(()=>Pn()).catch(()=>$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),St=!0,Ap(),Vn(vh)}function vr(n){vh=n,hp=0,ee("play").innerHTML=Th(n?"pause":"play"),ee("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",ee("play").setAttribute("aria-label",ee("play").title)}function Rl(){for(let[n,e]of[["topView",er],["rotateView",Xs]])ee(n).classList.toggle("on",e),ee(n).setAttribute("aria-pressed",e)}function Ph(){if(Is()){Mp();return}if(qn=null,Xs=!1,Rl(),_t==="spine"){P0(gs,!1);return}if(_t==="orbit"){sa(ta);return}ri=oi=0,Vt=1;let n=ul[Gt]||ul[1];ai=er?0:n.tilt,ii=er?0:n.yaw,ee("zoom").textContent="100%",go=!0,St=!0}function HM(){if(_t!=="studio"||an||Ut)return;let n={yaw:ii,tilt:ai,panX:ri,panY:oi,zoom:Vt};if(er=!er,Ph(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=ii-n.yaw;n.yaw=ii-Math.atan2(Math.sin(e),Math.cos(e)),qn={ms:0,duration:460,from:n,to:{yaw:ii,tilt:ai,panX:ri,panY:oi,zoom:Vt}}}Vn()}function Cp(){Lh("studio",!1,gs==="top")}function Rp(){qn&&((_t==="studio"||_t==="orbit"||_t==="spine"&&gs==="top")&&((_t==="spine"||Yi())&&(gr={...qn.to}),{yaw:ii,tilt:ai,panX:ri,panY:oi,zoom:Vt}=qn.to,ee("zoom").textContent=Math.round(Vt*100)+"%",qn=null,sc()),qn=null)}function wo(n,e=innerWidth/2,t=innerHeight/2){if(Is()){CM(xn.zoom*n/Vt,e,t);return}if(qn){let r=n/Vt;Rp(),n=Vt*r}_t==="orbit"&&uc(!1);let i=si(n,.55,_t==="orbit"||_t==="spine"?12:6),s=i/Vt;ri=ri*s+(e-innerWidth/2)*(1-s),oi=oi*s+(t-innerHeight/2)*(1-s),i<=1&&(ri=0,oi=0),Vt=i,ee("zoom").textContent=Math.round(100*Vt)+"%",St=!0}function ia(n,e=!0){Gt=(n+8)%8;let i=ul[Gt]||{name:Y_[Gt-4]};ee("lit").textContent=i.name,mc("[data-set]","set",Gt),ee("rigs").classList.toggle("on",Gt>=4),document.body.classList.toggle("galleryLight",Gt===4),Si("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Gt),s.setAttribute("aria-pressed",+s.dataset.light===Gt),s.setAttribute("aria-label",s.title)}),$e?.light(Gt,fi("exposure")),e&&Ph(),St=!0}function GM(n,e=!1){let t=on(ot),i=on(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return Yn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+qe.settings.design.inertia*6,grip:.18,held:e}}function WM(n,e){n.progress<.43&&e>=.43&&Yn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,Pn()}var XM=n=>Rs(n).every(e=>!Wn(e)||!!Bn.get(e)?.map);function U0(n){n.pending=!1,!(an||!Wn(n.target)||!XM(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Ut||(Ut=GM(n.target,!0),Ut.grip=n.hit.v),Ut.held&&WM(Ut,$x(n.distance,n.span)))}async function wl(n,e=!0,t=!1){if(!Wn(n)||Ut||an||Dr())return;Yi()&&sa("spread");let i=on(ot),s=on(n),r=++Ws;an=!0,Qo++;try{let o=new Set([gn(s),gn(s+1),...Rs(ot)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add(gn(a));for(let a of[s,s+1])if(ml(gn(a)).amount||Di.has(gn(a)))for(let c of[1,2])o.add(gn(a+(a===s?-c:c)));for(let a of o)if(await Ps(a),r!==Ws)return;e&&_n()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Ut=GM(n),t&&(Ut.duration=168),Pn()):(ot=n,Ih())}catch(o){r===Ws&&(console.error(o),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),vr(!1),Ep())}finally{r===Ws&&(an=!1,Ut||Ap())}}function mr(n,e=!0){if(!ms){if(J.active){Pr(J.index+n);return}if(mt.goal==="closed"){Mo();return}if(Is()){C0(n);return}if(!mt.finale){if(_t==="spine"){Cp();return}if(Yi()){sa("spread",!0),Vn();return}if(e&&vr(!1),Wn(Lr(n))){let t=Lr(n);if(_n())for(let i=1;i<qe.settings.design.fanCount;i++){let s=Op(Cn,t,n);if(!Wn(s)||s===t)break;t=s}wl(t)}else e||vr(!1)}}}function Lh(n,e=!1,t=!1){T0(),n==="orbit"&&!e&&(ta="spread"),qi=null,Ys.clear(),Hs=null,qn=null,!$e&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Ut&&(!Ut.held&&Ut.finish!==0&&(ot=Ut.target),Ut=null),an&&(Ws++,an=!1),_t=n,er=n==="studio"&&t,Xs=!1,bi.style.cursor="",document.body.dataset.mode=n,Si("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),ee("stage").hidden=!_n(),ee("flat").hidden=n!=="read",n==="spine"?(vr(!1),yr("tweak"),xo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):xo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),ia(Gt),Ih()}function Sh(n){Jo=null;let e=Ch();Wn(e)&&(n>0?yh.set(e,{amount:si(n,0,1),upper:ea[1]==="T"}):yh.delete(e),Cl(),Pn())}function xp(n){ms=n,ee("freeze").hidden=!n}var _0=0;function b0(n){if(ps){_0=n,requestAnimationFrame(b0);return}let e=n-_0,t=Math.min(66,e);if(_0=n,!Oi&&!ms&&ee("thumbs").hidden&&!document.hidden){if(_n()&&!oe?.paused&&$e?.step(t)&&(St=!0),oe){if(!oe.loading&&!oe.paused){let i=oe.t+Math.min(500,e)/1e3;i>=oe.duration&&!oe.editing&&oe.custom&&qe.settings.design.repeat?cc(i%oe.duration,!1):cc(i,!0)}}else _t==="orbit"&&rR(t);if(_n()&&!oe){if(fl&&!Ut&&!an&&!Dr()){let i=Math.sign(fl);Wn(Lr(i))?(fl-=i,wl(Lr(i),!0,!0)):fl=0}if(Jo){let i=Jo;if(i.p!==Ch()||Ut)Jo=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Sh(mh(i.from,i.to,1-(1-s)**3)),s<1&&(Jo=i)}}if(Cs[0]+Cs[1]>1e-4){Cs[2]+=t*.011;for(let i=0;i<2;i++)Cs[i]*=Math.exp(-t/141);Cs[0]+Cs[1]<=1e-4&&Cs.fill(0),St=!0}if(Ut&&!xr){let i=Ut.dir>0?1:0;Cs[i]=Math.max(Cs[i],(.018+.042*fi("flexLeaf"))*Math.sin(Math.PI*Ut.progress)**2)}}if(qi?.pending&&U0(qi),qn){let i=qn;i.ms+=t;let s=si(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?kx(i.from,i.to,s):_t==="spine"||Yi()?gr:{};if(i.binding)i.binding=o,gr={...o,top:0};else for(let a of Object.keys(i.to))o[a]=mh(i.from[a],i.to[a],r);({yaw:ii,tilt:ai,panX:ri,panY:oi,zoom:Vt}=o),ee("zoom").textContent=Math.round(100*Vt)+"%",St=!0,s===1&&(i.release&&Yn.play("sweep",-.18),qn=null)}if(Ut){let i=Ut;if(!i.held){i.ms+=t;let s=si(i.ms/i.duration,0,1);if(s>=1){i.finish&&(ot=i.target);let r=i.dir*(i.finish?-1:1);xr||(Cs[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*fi("flexLeaf"))),Yn.play("land",r*.51,i.duration<200?.7:1),Ih()}else WM(i,mh(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else vh&&!an&&(hp+=t)>=pc("interval")*1e3&&(hp=0,mr(1,!1));if(_t==="orbit"&&go&&fh&&!Ut?.held){let i=(fh.ms+=t)*22e-5;ii=fh.yaw+.37*Math.sin(i)+.5*i,ai=fh.tilt+i,St=!0}}if(St&&!Oi&&ee("thumbs").hidden){St=!1;try{$e?.adapt(e,n),sc()}catch(i){console.error(i),_n()&&N0()}}requestAnimationFrame(b0)}function N0(){$e=null,gh=!0,Si("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Lh("read"),$i("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var rc={tweak:"gear",handpanel:"gesture",help:"info"};function yr(n){let e=ee(n);e.hidden||(e.hidden=!0,rc[n]&&ee(rc[n]).classList.remove("on"),n==="handpanel"&&(ph=!1,yo.stop(),xp(!1),vl(!1)))}function F0(n,e=ee(n).hidden){if(Object.keys(rc).forEach(t=>{t!==n&&t!=="handpanel"&&yr(t)}),!e){yr(n);return}ee(n).hidden=!1,rc[n]&&ee(rc[n]).classList.add("on"),ee("panels").scrollTop=n==="handpanel"?ee("panels").scrollHeight:0}Si(".close").forEach(n=>n.onclick=()=>yr(n.closest("section").id));Lt("gesture",()=>F0("handpanel"));Lt("gear",()=>F0("tweak"));Lt("info",()=>F0("help"));Si("[data-closeup]").forEach(n=>n.onclick=()=>{P0(n.dataset.closeup),Vn()});Lt("openbook",Cp);Si("[data-flight]").forEach(n=>n.onclick=()=>{an||Ut||(vr(!1),sa(n.dataset.flight,!0),Vn())});Lt("circle",()=>{Rp(),uc(!go)});Lt("topView",HM);Lt("rotateView",()=>{_t==="orbit"&&uc(!1),Xs=!Xs,Rl(),bi.style.cursor=Xs?"grab":"",xo(Xs?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Si("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Dh();return}if(t===_t&&!Oi){J.active?Sp():Dr()&&Mo();return}if(J.active){Qn({mode:t,page:oc(),one:_o,look:Gt,focus:gs});return}!$e&&["studio","orbit","spine"].includes(t)||an||Oi?Qn({mode:t,page:ot,one:_o,look:Gt,focus:gs}):Lh(t,!1,_t==="spine"&&gs==="top")});Si("[data-light]").forEach(n=>n.onclick=()=>{El(!1),ia(+n.dataset.light,_t!=="spine"&&_t!=="orbit"),Vn()});Si("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{ea=n.dataset.corner,Cl()}});Si("[data-view]").forEach(n=>n.onclick=()=>{_o=n.dataset.view==="one",Ph(),Ih()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])Zs(n),ee(n).oninput=()=>{Zs(n),n==="fold"?Sh(fi(n)):n==="exposure"?ia(Gt,!1):n==="interval"?ee("seconds").textContent=pc(n)+" \u0441":Pn()};Lt("unfold",()=>{Jo=null,yh.delete(gn(on(ot))),yh.delete(gn(on(ot)+1)),Cl(),Pn()});Lt("reset",()=>{for(let[n,e]of Object.entries(Ar))Zs(n,n==="curve"&&qe.settings.bindingType==="open"?0:e);ia(Br(qe.settings).look),Pn()});Lt("zoom",()=>{Ph()});Lt("plus",()=>wo(Vt*1.24));Lt("minus",()=>wo(Vt/1.24));Lt("prev",()=>mr(-1));Lt("next",()=>mr(1));Lt("play",()=>{ms&&yo.resume(),vr(!vh),vh&&!Wn(Lr(1))&&wl(1,!1)});function bo(){document.body.classList.toggle("clean"),St=!0}Lt("hide",bo);Lt("restore",bo);Lt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():bo()}catch{bo()}});ee("scrub").oninput=()=>{Zs("scrub"),ee("number").textContent=pc("scrub")+" / "+Wt};ee("scrub").onchange=()=>{if(vr(!1),Ut||an){Ep();return}wl(pc("scrub"),!1)};var Oi=!1,lp=0,dl=!1,vp=null,z0=!1;function Ip(){return Ui.active()?{mode:"plan",page:Ui.page,individual:Ui.individual}:{mode:_t,page:oc(),look:Gt,one:_o,angle:oe?"show":Zi||(J.active?J.lit?"glass":J.layout:mt.goal==="out"?mt.target:ta),focus:gs,top:er}}function k0(n){return Zh(n,Wt,Cn,Br(qe.settings).look)}function fR(){let n=oc();for(let e of Si("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:er||_t==="spine"&&gs==="top",look:Gt,one:_o,focus:gs};e.href=k0(i),_t===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Si(".share"))e.hidden=qe.preview}function yp(){let n=Ip(),e=Vr(n.page,Wt,Cn),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(fp()?n.page:e.join("\u2013"));if(document.title=qe.title+" \xB7 "+qx[n.mode]+t,qe.preview&&window.parent!==window){let i=n.mode==="spine"||Yi()?[1]:fp()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return _p(n.mode==="plan"?0:e[0]),fR(),k0(n)}function Vn(n=!1){if(!dl||Oi)return;let e=yp();e!==location.hash&&(n||qe.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function qM(){Ui.hide(),z0=!1}function YM(){if(Ui.active()){if(z0){history.back();return}qM(),vp?(vp=null,Vn(!0)):Qn({mode:"read",page:Ui.page,one:!1,look:Br(qe.settings).look},!0)}}function Dh(n=!1,e=!1,t=oc(),i=!1,s=!0){Ui.active()||(vp=e?null:Ip()),O0(),Ut&&(Ut=null,Pn()),vr(!1),an&&(Ws++,an=!1),Object.keys(rc).forEach(yr),document.body.classList.contains("clean")&&bo(),Ui.show({sourceLayer:ma,total:Wt,pdf:xh,settings:qe.settings,split:Cn,page:t,individual:i,center:s},n),e||(z0=!qe.preview&&window.parent===window,Vn())}var Ui=jx({fit:mp,close:YM,changed:()=>Vn(!0),open:n=>Qn(n)});Lt("gallerybtn",()=>Dh());Lt("number",()=>Dh(!0));async function dR(){if(qe.preview)return;let n=new URL(location.href);n.search="",qe.demo?qe.standalone||n.searchParams.set("demo",qe.demo):n.searchParams.set("id",qe.id),kr(qe.settings)||n.searchParams.set("thread","0"),n.hash=k0(Ip());try{await navigator.clipboard.writeText(n.href),$i("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{ee("address").value=n.href,ee("linkSheet").showModal(),ee("address").select()}}Si(".share").forEach(n=>n.onclick=dR);Lt("closeLink",()=>ee("linkSheet").close());var M0,gh=!1;async function Pp(){$e||gh||(M0||(M0=(async()=>{try{$e=Z_(ee("stage"),await tR(),()=>{St=!0},mx(yl),Wt,qe.artwork,$i),$e.finish(_i[qe.settings.paper],qe.settings);for(let[n,e]of Bn)e.image&&!e.map&&(!e.print||e.proofs)&&BM(e,n);ee("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),gh=!0,N0()})}catch(n){console.warn(n),$e=null,gh=!0}})()),await M0)}async function Qn(n,e=!1,t=!1){T0();let i=++lp,s=n.mode==="plan"?0:n.page||1;if(Oi=!0,vr(!1),Ws++,Qo++,an=!1,Ut=null,qn=null,qi=null,Ys.clear(),Hs=null,ee("linkSheet").open&&ee("linkSheet").close(),yr("tweak"),yr("help"),n.mode==="plan"){dl||(Gt=Br(qe.settings).look),Dh(!1,t,n.page,n.individual,n.page>1),dl=!0,Oi=!1,ee("loading").hidden=!0,t?yp():Vn(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!$e&&!gh&&!Ui.active()&&(ee("loading").hidden=!1),an=!0;try{let o=[];r&&o.push(Pp().then(()=>$e?.ready(n.look??Gt)));let a=Vr(s,Wt,Cn),c=r&&a.some(l=>Di.has(l))?jo({source:s,target:s}):a;for(let l of c)o.push(Ps(l));if(r&&o.push(Ps(1)),await Promise.all(o),i!==lp)return;qM(),vp=null,ot=s,n.one!==void 0&&(_o=n.one),n.focus&&(gs=n.focus),n.mode==="orbit"&&(ta=ui.includes(n.angle)||zx(n.angle)?"spread":n.angle||"spread"),Gt=n.look??Gt,an=!1,r&&!$e?N0():(Lh(n.mode,!0,n.top),D0(),n.mode==="orbit"&&(ui.includes(n.angle)||ql(n.angle))&&Ur(n.angle),n.mode==="orbit"&&n.angle==="show"&&Tp())}catch(o){if(i!==lp)return;if(an=!1,console.error(o),!dl||!$e&&_n()&&!Ui.active()){jM("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===lp&&(dl=!0,Oi=!1,an=!1,ee("loading").hidden=!0,ee("error").hidden&&(t?yp():Vn(e)))}}function ZM(){if(!qe)return;let n=Br(qe.settings);return Qn(location.hash?Yx(location.hash,Wt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",ZM);function vl(n){ee("cam").hidden=!n,ee("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var yo=window.SdvigHands.create({video:ee("video"),canvas:ee("pose"),landmarks(n,e,t){if($e?.hands(n),St=!0,n.length!==1||oe||!dh()||!_n()||ms)return Vs&&Mh(),J.active&&(J.hover=0),!!oe;let i=n[0],s=Yh(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(J.active){if(Vs)return s.pinch>.57?(Vs.closed&&Rr(),Mh(),!0):(!J.close&&s.size>Vs.size*1.36&&Rr(Vs.p),J.close||LM(Vs,r,o),!0);if(J.hover=bp()&&!J.close?So($e.leafAt(r,o)?.page||0):0,s.pinch<.3){if(J.close)return Vs={p:J.close,size:s.size,closed:!0},!0;let a=PM(r,o);return a&&(Vs={...a,size:s.size}),!0}return!1}if(!Dr()&&!Yi()&&_t!=="spine"&&!xr){let a=$e.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Cs[a.side>0?1:0]=.085*a.u)}return!1},next:()=>MM(1),prev:()=>MM(-1),spread:n=>{dh()&&(n?Ur():wp())},finish:()=>{dh()&&mt.goal!=="closed"&&E0()},zoom:n=>{dh()&&!ms&&!mt.finale&&wo(Vt*n)},paused:xp,status:(n,e)=>{ee("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(vl(!1),xp(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(vl(!0),yo.active&&document.body.classList.add("camera-live"))}}),ph=!1;Lt("startcam",async()=>{if(ph||yo.active){yo.stop(),ph=!1,vl(!1),xp(!1);return}ph=!0,ee("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await yo.start();vl(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),vl(!1),ee("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{ph=!1}});Lt("freeze",()=>yo.resume());Lt("stopmini",()=>yr("handpanel"));Lt("rehearse",async()=>{_t!=="orbit"&&await Qn({mode:"orbit",page:ot,look:Gt}),_t==="orbit"&&!document.body.classList.contains("clean")&&bo()});var bi=ee("touch"),Ys=new Map,pR=Kx(),qi=null,Hs=null,pl=0;function $M(){let[n,e]=Array.from(Ys.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function O0(){Sl(),(J.held||J.scrubbing||J.preview!=null)&&Mh(),Ut?.held&&(Ut=null,Pn()),qi=null,Hs=null,Ys.clear(),bi.style.cursor=""}function mR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?tm(i,s,n.hit.axis):{across:i,down:s}}bi.oncontextmenu=n=>n.preventDefault();bi.onpointerdown=n=>{if(oe)return;if(mt.finale){mt.goal==="closed"&&Mo();return}if(ms||an||Oi||Ut&&!Ut.held)return;let e=n.clientX,t=n.clientY;if(Rp(),bi.setPointerCapture(n.pointerId),Ys.set(n.pointerId,{x:e,y:t}),Ys.size===2){(J.held||J.scrubbing||J.preview!=null)&&Mh(),Ut?.held&&(Ut=null,Pn()),Hs=$M(),qi=null,pl=0;return}if(Ys.size!==1)return;let i=_t==="spine"&&gs==="top"||Yi(),s=_n()&&!Is()&&(_t!=="spine"||i)?$e.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=J.active&&!!J.close&&xn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=_n()&&(n.altKey||Xs),c="orbit";o||!_n()?c="pan":!a&&s?c=i?Yi()?"orbit":"cover":"paper":!a&&Vt>=1.55&&_t!=="orbit"&&(c="pan"),_t==="orbit"&&uc(!1);let l=performance.now();qi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},J.browsing&&!o&&bp()?qi.leaf=DM(e,t,J.close||$e.leafAt(e,t)?.page):J.active&&!o?qi.leaf=PM(e,t):Is()&&!o&&In.expanded===1&&mt.goal==="out"&&(qi.print=$e.leafAt(e,t)?.facing,Sl()),(c==="paper"||c==="cover")&&vr(!1)};function JM(n){if(ms||oe)return;let e=n.clientX,t=n.clientY;if(!Ys.has(n.pointerId)){if(bp()&&!J.close&&!Vs){J.hover=So($e.leafAt(e,t)?.page||0),bi.style.cursor=J.hover?"pointer":"grab",St=!0;return}if(!J.active&&Is()&&In.expanded===1&&mt.goal==="out"&&n.pointerType!=="touch"){mo={x:e,y:t,ms:mo?.ms??42};return}if(_n()&&!Ut&&n.pointerType==="mouse"){let c=_t==="spine"&&gs==="top"||Yi(),l=!Dr()&&!Xs&&!n.altKey&&(_t!=="spine"||c)?$e.hit(e,t,c):null;bi.style.cursor=n.shiftKey?"move":l?!c&&Yl(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(Ys.set(n.pointerId,{x:e,y:t}),Ys.size===2&&Hs){let c=$M();wo(Vt*c.d/Math.max(1,Hs.d),c.x,c.y),Is()?(xn.panX+=c.x-Hs.x,xn.panY+=c.y-Hs.y):(ri+=c.x-Hs.x,oi+=c.y-Hs.y),Hs=c,St=!0;return}let i=qi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=mR(i,e,t);if(!i.moved){if(pl=0,i.print&&mt.goal==="out"&&!J.active&&!n.altKey){let c=mt.target==="wave"&&In.weights[2]===1,l=mt.target==="tunnel"&&In.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?In.clock:In.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=Zx(i.hit,s,r),i.type==="fold"?(Yn.play("fold",i.hit.side*.7),ea=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Cl(),i.start=fi("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Lr(i.dir),Wn(i.target)&&!XM(i.target)&&Promise.all(Rs(i.target).filter(Wn).map(Ps)).then(()=>{qi===i&&!an&&U0(i)}).catch(()=>{}))):i.type==="orbit"&&er&&(er=!1,Rl(),Vn(!0))}if(i.moved=!0,Is()){if(i.seeking){let c=i.seeking;mt.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),In=mt.tick(0),bi.style.cursor="grabbing"}else i.leaf?LM(i.leaf,e,t):i.pan||J.active?(qs=null,xn.panX+=e-i.lastX,xn.panY+=t-i.lastY):(xn.ry+=(e-i.lastX)*.004,xn.rx+=(t-i.lastY)*.004);St=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),xr||(Cs[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Sh(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,bi.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Vt>1.01)&&(ri+=e-i.lastX,oi+=t-i.lastY,St=!0);else if(i.type==="orbit"){if(!xr){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Cs[e>i.lastX?0:1]=c}go=!1,ii-=(e-i.lastX)*.007,ai=_t==="orbit"?ai+(t-i.lastY)*.006:si(ai+(t-i.lastY)*.006,0,1.374),St=!0}i.lastX=e,i.lastY=t}bi.onpointermove=JM;bi.onpointerleave=()=>{Sl(),!J.held&&J.hover&&(J.hover=0,bi.style.cursor="",St=!0)};function KM(n,e=!1){if(!Ys.has(n.pointerId))return;let t=qi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&JM(n),Ys.delete(n.pointerId),Ys.size<2&&(Hs=null),!t||n.pointerId!==t.id)return;if(qi=null,bi.style.cursor="",t.seeking){e&&(mt.seek(t.seeking.start),In=mt.tick(0),St=!0);return}if(J.active){if(t.detail&&!t.moved&&!e){Ah(hc);return}if(t.leaf?.browse){aR(t,n,e);return}if(e&&t.leaf){let a=J.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&Mh(),!t.moved&&!e&&!t.pan&&(J.close||t.leaf)&&Rr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&Is()){cR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(fl=t.steps*t.hit.side,Yn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=fi("fold"),c=e?t.start:a<.34?0:a*.82;xr?Sh(c):Jo={p:Ch(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ms&&Wn(t.target)&&Jx(t.distance,t.span,a);if(!e&&t.pending&&!ms&&U0(t),Ut?.held){let l=Ut;if(e||ms){Ut=null,Pn();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&mr(t.dir);return}if(e||ms)return;if(t.type==="cover"&&(!t.moved||r)){Cp();return}if(t.type==="paper"){if(Yl(t.hit)){Yn.play("fold",t.hit.side*.65),ea=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Cl(),Sh(fi("fold")>.4?0:.77);return}if(t.hit.u>.75){mr(t.hit.side);return}}if(!_n()&&Vt<=1&&r){ri=oi=0,St=!0,mr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(pl&&o-pl<340){pl=0,Is()?xn.zoom>1.01?Mp():CM(2.1,n.clientX,n.clientY):Vt>1.01?wo(1):wo(2.05,n.clientX,n.clientY);return}pl=o,!_n()&&Vt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&mr(t.x<innerWidth/2?-1:1)}bi.onpointerup=n=>KM(n);bi.onpointercancel=bi.onlostpointercapture=n=>KM(n,!0);window.addEventListener("blur",O0);var lh=0,TM=0;bi.addEventListener("wheel",n=>{if(n.preventDefault(),oe||ms||qi||Hs||Oi||mt.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(J.active&&J.close&&xn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){qs=null,xn.panX-=n.deltaX*e,xn.panY-=n.deltaY*e,St=!0;return}if(J.browsing&&!J.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-TM>180||i*lh<0)&&(lh=0),TM=t,lh+=si(i,-104,104);let s=Math.trunc(lh/64);s&&(lh-=64*s,Pr(J.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=pR(n.deltaX*e,performance.now());t&&mr(t);return}Ut||wo(Vt*Math.exp(si(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{$e?.resize(),St=!0});window.addEventListener("keydown",n=>{if(ee("linkSheet").open||Oi||!dl)return;if(oe){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Ml():n.key===" "?ee("pause40").click():n.key==="ArrowRight"?pp(1):n.key==="ArrowLeft"&&pp(-1);return}if(n.key==="Escape"){ee("thumbs").hidden?ee("lightMenu").hidden?J.close?Rr():mt.goal==="closed"||Is()?Mo():document.body.classList.contains("clean")?bo():Object.keys(rc).forEach(yr):El(!1):YM();return}let e=n.key.toLowerCase(),t=J.active&&["f","\u0430","enter"," "].includes(e),i=J.browsing&&(n.target===ee("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===ee("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!Dr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!ee("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Sp():e===" "?Rr():IM();return}if(_n()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?E0():sR());return}if(mt.finale){mt.goal==="closed"&&!n.repeat&&Mo();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),_t==="spine"&&(e===" "||e==="enter")){Cp();return}e==="arrowright"||e==="pagedown"?mr(1):e==="arrowleft"||e==="pageup"?mr(-1):e==="home"?J.active?Pr(1):wl(1,!1):e==="end"?J.active?Pr(J.count):wl(Wt,!1):e===" "?ee(Is()?"motion":"play").click():e==="0"?(er=!1,Ph(),_t==="studio"&&Vn(!0)):e==="t"||e==="\u0435"?HM():e==="="||e==="+"?wo(Vt*1.23):e==="-"?wo(Vt/1.23):e==="h"||e==="\u0440"?bo():e==="g"||e==="\u043F"?Dh():/^[1-8]$/.test(e)&&_n()&&(ia(+e-1,!1),Vn())}});function jM(n){_p(0),ee("loading").hidden=!0,ee("error").querySelector("p").textContent=n,ee("error").hidden=!1,ee("retry").onclick=()=>location.reload()}function QM(){let{title:n,author:e,settings:t}=qe;ee("bookTitle").textContent=ee("edition").textContent=n,ee("brand").title=[n,e].filter(Boolean).join(" \xB7 "),ee("byline").textContent=e,ee("byline").hidden=!e,ee("stockName").textContent=_i[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=Ax(t.design.scenes)||40,s=j_(i,!0),r=ee("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),ee("linkHint").hidden=qe.preview,ee("loading").firstElementChild.textContent=n}var AM=0,hl=new Map;async function gR(n){let e=++AM;if(!n?.token||ps||!qe?.preview)return;let t=()=>e!==AM||ps||oe&&!oe.paused||!!oe?.editing,i=qe.settings.design;if(!i.scenes.length||(await Pp(),!$e||t()))return;let s=sh(i.scenes,wc(rr(Wt,!1,Cn))),r=JSON.stringify({...qe.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!hl.has(c)){if(pr(a.s)&&!await Eh())continue;let l=jo(a),u=l.filter(f=>!Bn.has(f));if(await Promise.all([$e.ready(a.s.light),...l.map(Ps)]),t()||!$e)return;let h=ot;try{$e.light(a.s.light,1.05),$e.output(352,198),wh(a),I0(a,s.times[o]+a.s.seconds*.5,null),hl.set(c,$e.canvas.toDataURL("image/webp",.84)),hl.size>64&&hl.delete(hl.keys().next().value)}finally{ot=h,$e.output(),oe?.shot?($e.light(oe.shot.s.light,1.05),wh(oe.shot),FM()):($e.light(Gt,fi("exposure")),Pn(),_n()&&sc());let f=new Set([1,...Vr(ot,Wt,Cn),...oe?.shot?jo(oe.shot):[]]);if(!an&&!Ut)for(let d of u)!f.has(d)&&Math.abs(d-ot)>4&&lc(d);St=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:hl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var uh=0,bl,hh;function ew(n){if(!(!qe.preview||!$e)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{$e.output(Math.round(e*i),Math.round(t*i)),sc(),parent.postMessage({type:"sdvig-reference",url:$e.canvas.toDataURL("image/webp",.94)},location.origin)}finally{$e.output(),document.body.classList.remove("studio-clean"),St=!0}return}["lights","select",""].includes(n)&&(bl??(bl=lx(()=>$e,()=>qe.settings,(e,t)=>{t?($e.lamps(e),St=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),bl.show(n))}}async function xR(n){let e=performance.now();try{for(;Oi||an||Zi||oe?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!_n()||!$e)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ps)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await $e.ready(oe?.shot?.s.light??Gt),ew(n)}catch(t){$i(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function vR(n){let e=[];try{if(await Pp(),$e&&await Eh()){let t=ss;t?.proofs&&(t.analysis??(t.analysis=J_(t.proofs,()=>t===ss)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function yR(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(hh&&n.data?.cmd!=="cancel-export"&&await hh,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&qe?.preview)return hh=xR(n.data.data).finally(()=>{hh=null}),hh;if(n.data?.type==="sdvig-guides"&&qe?.preview)return ew(n.data.data);if(n.data?.type==="sdvig-analyse"&&qe?.preview)return vR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&qe?.preview)return gR(n.data.data);if(n.data?.type==="sdvig-clean"&&qe?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),St=!0;return}if(n.data?.type==="sdvig-move"&&qe?.preview)return zM(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ps&&n.data.cmd==="cancel-export"){ps.userCancel=!0,ps.cancel=!0;return}if(ps&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let m=Mc({...qe.settings,...n.data.settings},Cn,Wt);if(JSON.stringify(m)===JSON.stringify(qe.settings))return}ps.cancel=!0,ps.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;bl?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&bl.show("");let r=qe.settings;typeof e=="string"&&(qe.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(qe.author=t.trim());let o=qe.settings=Mc({...r,...i},Cn,Wt);QM();let a=o.design;oe&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(oe.editing&&a.scenes[oe.editing.index]?(oe.custom=sh(a.scenes,wc(rr(Wt,!1,Cn))),oe.duration=oe.custom.duration,!oe.loading&&oe.shot&&(oe.shot=oe.custom.evaluate(oe.t))):dc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let m=Di;Di=Qg(a,Cn,Wt);for(let[x,g]of Bn)g.map&&(m.has(x)||Di.has(x))&&gp(g,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&mt.active&&!J.active&&!oe&&(mt.relaunch(),In=mt.tick(0),Ir());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(m=>JSON.stringify(a[m])!==JSON.stringify(r.design[m]));(c||l||["paper","binding","bindingType","thread"].some(m=>o[m]!==r[m]))&&($e?.finish(_i[o.paper],o),_n()&&$e&&Pn()),Rh(),o.light!==r.light&&ia(Br(o).look,!1);let h=s===-3?!["studio","spine"].includes(_t)||Ui.active()||an||Ut:Number.isInteger(s)&&s>=-2&&s<=Wt&&(s<=0||!["studio","read"].includes(_t)||Oi||Ui.active()||an||Ut||!Rs(ot).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){ss&&(ss=null,$e?.unmount());for(let[m,x]of Bn)f&&(o.vellum.includes(m)||r.vellum.includes(m))?m===1||Rs(ot).includes(m)?hR(m):lc(m):d&&x.film&&x.proofs&&(yc(x.print,x.proofs,o,x.image,x.film),x.map&&(gp(x,m),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return uh++,Qn(s===-2?{mode:"studio",page:ot===1&&Wt>1?2:ot,one:!1,look:Gt}:s>0?{mode:_t==="read"?"read":"studio",page:s,one:!1,look:Gt}:{mode:"spine",page:ot,look:Gt,focus:s===-1?"head":"seam"},!0);if(f||d){if(Ui.active()||Dr()||Oi||an||Ut){if(o.view===r.view&&o.start===r.start)return Qn(Ip(),!0)}else if(f){let m=++uh,x=[...new Set([...Vr(ot,Wt,Cn),1])];try{await Promise.all(x.map(Ps))}catch{$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(m!==uh)return;_t==="read"?VM():Pn(),D0(),Ap()}else _n()&&Pn();St=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let m=++uh;if(await Qn(Br(o),!0),m!==uh)return;o.light!==qe.settings.light&&ia(Br(qe.settings).look,!1)}if(n.data.cmd){await _R(n.data.cmd,n.data.data);return}Oi||yp()}async function _R(n,e){if(n==="export")return lR(e);if(n==="grab"){if(!oe?.custom||!oe.shot||oe.loading||!qe.preview)return;oe.paused=!0,vo();let{s:i,index:s}=oe.shot,r=si((oe.t-oe.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!qe.settings.design.scenes[e.index])return;(!oe?.custom||oe.editing||oe.shot?.index!==e.index)&&await SM("cue",e.index),oe?.custom&&(oe.paused=!0,bh(oe.custom.times[e.index]+si(e.at,0,.999999)*qe.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!mt.active||oe||J.active)&&await Qn({mode:"orbit",page:ot,look:Gt,angle:"wave"},!0),mt.relaunch(),In=mt.tick(0),Ir(),St=!0;return}if(n==="layout"){if(e!=="book"&&!ui.includes(e)&&!ql(e))return;if(bl?.show(""),oe&&dc(),_t!=="orbit"||Ui.active()||an||Oi||Ut)return Qn({mode:"orbit",page:ot,look:Gt,angle:e==="book"?"spread":e},!0);if(e==="book"){Mo(),Vn(!0);return}return Ur(e)}if(n==="macro"){if(oe&&Ml(),e==="thread")return Qn({mode:"spine",page:ot,look:Gt,focus:"macro"},!0);await Qn({mode:"studio",page:ot===1&&Wt>1?2:ot,look:Gt,one:!1},!0),$e&&(er=!0,ai=.25,ii=0,Vt=8,ri=-1.05*innerHeight*Vt/5.4,oi=0,St=!0,ee("zoom").textContent="800%");return}if(n==="rig")return zM(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return SM(n,e);if(oe&&Ml(),n==="capture"){if(_t!=="studio"){$i("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:ii,tilt:ai,zoom:Vt,x:ri/innerWidth,y:oi/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(_t!=="studio"||!Rs(ot).includes(e)||n==="frame")&&await Qn({mode:"studio",page:e,one:!1,look:Gt},!0),n==="wing"&&$e?.extras.wing(Di.get(e)?.page);return}if(n==="edge"){await Qn({mode:"spine",page:ot,look:Gt,focus:"case"},!0),qn=null,ii=1.28,ai=1.22,Vt=1.13,St=!0;return}if(n==="endpaper"){await Qn({mode:"studio",page:e,one:!1,look:Gt},!0),Gs=e,Pn(),Rh();return}if(n==="jacket"&&_t==="spine"){ee("unwrap").click();return}await Qn({mode:"spine",page:ot,look:Gt,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&ee("unwrap").click()}function MR(){if(qe.preview||!kr(qe.settings))return;ee("stitchChoice").hidden=!1;function n(e){qe.settings.design.threadVisible=e,mc("[data-sewing]","sewing",+e),$e&&($e.finish(_i[qe.settings.paper],qe.settings),_n()&&Pn()),St=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Si("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function wR(){try{qe=await Rx(new URLSearchParams(location.search)),qe.settings.bindingType==="open"&&Zs("curve",0),{total:Wt,source:xh,split:Cn}=qe,MR(),document.body.classList.toggle("editing",!!qe.preview);let n=!qe.preview&&cx(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new N(...new rt(n.accent).toArray()).dot(new N(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Di=Qg(qe.settings.design,Cn,Wt),qe.trim=await Ix(qe),yl=qe.trim.w/qe.trim.h,document.documentElement.style.setProperty("--trim",String(yl)),ee("pageSize").textContent=px(qe.trim),_p=Px(qe),QM(),await ZM(),(qe.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!ee("error").hidden)return;requestAnimationFrame(b0),qe.preview&&window.parent!==window&&(window.addEventListener("message",yR),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:qe.trim},location.origin))}catch(n){console.warn(n),jM(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}wR();})();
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
