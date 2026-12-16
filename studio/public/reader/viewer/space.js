"use strict";(()=>{var gb=Object.defineProperty;var xb=(n,e,t)=>e in n?gb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var dx=(n,e,t)=>xb(n,typeof e!="symbol"?e+"":e,t);var rr={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},vb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},yb=[0,0,1,1],tn=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Hp=n=>tn(n,0,1,0);function _a(n={},e=!0){let t=yb.map((s,r)=>tn(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Hp(s.at);i.set(r,{at:r,v:tn(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function _b(n){return{camera:_a(n?.camera),book:_a(n?.book),light:_a(n?.light,!1),sound:_a(n?.sound,!1),stock:_a(n?.stock),binding:_a(n?.binding),set:_a(n?.set)}}function Mb(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function wr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*Mb((e-i.at)/(s.at-i.at),n.curve)}function Vl(n={}){return{x:tn(n?.x,-8,8,-3),y:tn(n?.y,-8,8,2),z:tn(n?.z,.5,8,5),gain:tn(n?.gain,0,2,1)}}function Gp(n={}){return{page:tn(Math.round(n.page),1,600,1),x:tn(n.x,-10,10,0),y:tn(n.y,-7,7,0),z:tn(n.z,-14,12,0),scale:tn(n.scale,.15,3,1),angle:tn(n.angle,-180,180,0),tilt:tn(n.tilt,-85,85,0)}}function bb(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:tn(n?.sag,0,100,60),shadows:tn(n?.shadows,0,100,68),settle:n?.settle===!0,drop:tn(n?.drop,1,18,4),gravity:tn(n?.gravity,-100,100,0),wind:tn(n?.wind,0,100,0),heading:tn(n?.heading,-180,180,0),noise:tn(n?.noise,0,100,0),tether:tn(n?.tether,0,100,0),x:tn(n?.x,-100,100,0),y:tn(n?.y,-100,100,0),z:tn(n?.z,-12,12,0),spring:tn(n?.spring,0,100,0),lag:tn(n?.lag,-100,100,0),spin:tn(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:tn(n?.depth,0,200,100),manual:n?.manual===!0,progress:tn(n?.progress,0,100,100)}}function wb(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Hp(t[0]),s=Hp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function px(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,Gp(i));return{forces:bb(n.forces),path:wb(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(vb,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:Vl(n.key),rim:Vl(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:tn(n.scatter,0,100,50),inertia:tn(n.inertia,0,100,48),fanCount:tn(Math.round(n.fanCount),1,4,1),diffusion:tn(n.diffusion,0,100,45),fiber:tn(n.fiber,0,100,40)}}function Wp(n){return{tracks:_b(n.tracks),dof:tn(n.dof,0,100,0),blur:tn(n.blur,0,100,0),lock:n.lock===!0,fx:tn(n.fx,0,100,50),fy:tn(n.fy,0,100,50)}}var NR={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...rr};var Sb={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},Tb=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",Ab=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function mx(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=Tb("#"+n.get("accent"));return{skin:Ab(Sb,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Vh=n=>Math.min(.95,Math.max(.05,n)),Lo=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function gx(n,e,t){let i=Lo("div",{class:"authorGuides"}),s=Lo("div",{class:"guideBar"}),r=Lo("div",{class:"guideBox"}),o=Lo("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),g=S=>(S*100).toFixed(3)+"%",x=(S,A,w)=>{S.style.left=g(A),S.style.top=g(w)};function m(S,A,w,b=!1){let C=Lo("button",{type:"button"},S);w!=null&&C.setAttribute("aria-pressed",String(w)),C.onclick=A,C.disabled=b,s.appendChild(C)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(Lo("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(Lo("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),m("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),m("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),m("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),m("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(A=>!c.has(A.page));t({placed:S}),c.clear(),p()},null,!c.size)),m("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),M(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let A=new Map(e().design.placed.map(w=>[w.page,w]));for(let w of h)if(c.has(w.page)){let b=Gp(S(w.p));A.set(b.page,b)}t({placed:[...A.values()].slice(0,300)})}function y(S){let A=h.filter(b=>c.has(b.page));if(!A.length)return;let w=A.reduce((b,C)=>b+C.p[S],0)/A.length;v(b=>({...b,[S]:u?Math.round(w*4)/4:w}))}function M(){if(!a||!n()||l)return;o.replaceChildren();let S=(A,w,b,C,I)=>{let D=Lo("button",{"data-id":C,"aria-pressed":String(I),"aria-label":b},b);x(D,A,w),o.appendChild(D)};if(a==="lights")for(let A of["key","rim"]){let{x:w,y:b}=n().lampPoint(A);S(Vh(w),Vh(b),A==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",A,A==="key")}else{h=n().anchors();for(let A of h)A.x>=0&&A.x<=1&&A.y>=0&&A.y<=1&&S(A.x,A.y,String(A.page),A.page,c.has(A.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,M()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let A=d(S),w=S.target.closest("button"),b=w?.dataset.id;if(!(a==="lights"&&!b))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:b,el:w,pos:A};else if(b){let C=Number(b);S.shiftKey&&c.has(C)?c.delete(C):(!S.shiftKey&&!c.has(C)&&c.clear(),c.add(C)),l={kind:"move",pos:A},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:A,add:new Set(c)},r.hidden=!1,x(r,A.x,A.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:A,pos:w}=l,b=d(S);if(A==="light"){x(l.el,Vh(b.x),Vh(b.y));let C=n().planePoint(b.x,b.y,.16);C&&t({[l.id]:Vl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0},!0)}else if(A==="move")for(let C of o.children)c.has(+C.dataset.id)&&(C.style.translate=(b.x-w.x)*innerWidth+"px "+(b.y-w.y)*innerHeight+"px");else{let C=Math.min(b.x,w.x),I=Math.min(b.y,w.y),D=Math.abs(b.x-w.x),k=Math.abs(b.y-w.y);x(r,C,I),r.style.width=g(D),r.style.height=g(k),c=new Set(l.add);for(let U of h)U.x>=C&&U.x<=C+D&&U.y>=I&&U.y<=I+k&&c.add(U.page);for(let U of o.children)U.setAttribute("aria-pressed",String(c.has(+U.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:A,pos:w}=l,b=d(S);if(A==="move"&&Math.hypot(w.x-b.x,w.y-b.y)>.002&&v(C=>{let I=n().planePoint(w.x,w.y,C.z,!0),D=n().planePoint(b.x,b.y,C.z,!0);if(!I||!D)return C;let k=U=>{let H=C[U]+D[U]-I[U];return u?Math.round(H*4)/4:H};return{...C,x:k("x"),y:k("y")}}),A==="light"){let C=n().planePoint(b.x,b.y,.16);C&&t({[l.id]:Vl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function xx(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function Ma(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Do(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Sr(n,e){return n?.slots?n.slots[e]||0:e}function Xp(n,e,t){let i=Do(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function qp(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Do(n,e),s=Sr(n,i)!==e,r=Sr(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function vx(n,e,t){return[...new Set(e.flatMap(i=>qp(n,i,t)))].sort((i,s)=>i-s)}function Eb(n,e,t,i){let s=Do(n,e),r=Sr(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=Sr(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function Hl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function Cb(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=Ma(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function Gl(n,e,t,i,s){let{split:r,total:o}=t,a=Eb(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await Cb(u,h,t),d=Hl(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),g=d.getContext("2d");l==="reverse"&&(g.translate(h,0),g.scale(-1,1)),g.imageSmoothingQuality="high",g.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function Rb(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Yp(n,e){let t=Hl(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Rb(s.data,e),i.putImageData(s,0,0),t}function Sc(n,e,t,i=Hl(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Yp(n,l),e.verso=e.reverse&&Yp(e.reverse,l),e.mode=l);let u=s||Hl(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let g=(t.design?.diffusion??45)/100;if(!g)return d;let x=Hl(Math.max(32,Math.round(d.width/(1+g**2*11))),Math.max(32,Math.round(d.height/(1+g**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Yp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function yx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await Gl(n,e.width,t,i),r=Sc(e,s,i);return e.width=e.height=1,r}var Vr=.7070707070707071;function Wl(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function _x(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!Wl({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function Mx(n){if(!Wl(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Hh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/Vr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function bx(n){let e=n/Vr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var Tc=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function Ib(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=Tc,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:Tc.width,height:Tc.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),g=document.createElement("canvas"),x=g.width=f?i:d.naturalWidth,m=g.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*m:0;return g.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,m,0,0,x,m),{canvas:g}},releaseThumbs(){o.clear()},close(){o.clear()}}}function Zp(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=Tc;return{preview:!1,id:null,contents:Lb,demo:"sdvig",versionId:e,title:i,author:s,firstPage:2,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:Ib(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var Pb=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function Lb(n,e,t){let i=e.indexOf(Tc.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of Pb){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var Jp={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Db=new Set(["open","singer","knot","flap","japanese","coptic"]),Ub=n=>Db.has(n),Hr=n=>!!n&&Ub(n.bindingType)&&n.design?.threadVisible!==!1;var Nb={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},$p={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function wx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(Jp,n.bindingType)?n.bindingType:$p.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:$p.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Nb,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):$p.translucency}}function Kp(n,e){let t=["staples","singer","knot"].includes(n),i=Math.min(1,Math.max(0,e/160)),s=["otabind","swiss","coptic","wire","coil"].includes(n),r=["japanese","screws"].includes(n);return{depth:t?.16+.16*i:{glue:.45+.4*i,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,pile:t?.28:s?.78:n==="glue"?.87:1,ridge:s?.19:t?.35:r?1.67:n==="glue"?1.66:1,open:r?.31:n==="glue"?.165:s?0:t?.08:n==="case5"?.09:.03,flexibility:s?1.07:r?.67:t?1.18:1,soft:t,pinned:r,flat:s}}var Fb={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},zb=20,Xl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,Qp=(n,e)=>n.map((t,i)=>t+e[i]),ba=(n,e)=>n.map((t,i)=>t-e[i]),Gr=(n,e)=>n.map(t=>t*e),ql=n=>Gr(n,1/(Math.hypot(...n)||1)),jp=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],kb=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),Sx=(n,e)=>e.map((t,i)=>Xl(n?.[i],-68,68,t));function Yl(n={}){let e=Sx(n.t,[0,0,0]),t=Sx(n.p,[0,0,8]);return Math.hypot(...ba(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Xl(n.at,0,1),p:t,t:e,r:Xl(n.r,-1080,1080),f:Xl(n.f,9,450,45),aspect:Xl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Fb,n.curve)?n.curve:"smooth"}}function Ax(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,zb)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=Yl(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function Tx(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Ob(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=ql(n),o=ql(e),a=Math.min(1,Math.max(-1,kb(r,o))),c=Math.acos(a),l=ba(o,Gr(r,a));return Math.hypot(...l)<1e-7&&(l=jp(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Gr(Qp(Gr(r,Math.cos(t*c)),Gr(ql(l),Math.sin(t*c))),i+(s-i)*t)}function Ex(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,m,p,_)=>{let v=m+(p-m)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?Tx(x,m,p,i.at-r.at,a):0,M=s.curve==="smooth"?Tx(m,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+M*c*c*(c-1))},f=x=>i[x].map((m,p)=>h(r[x][p],m,s[x][p],o[x][p])),d=f("t"),g=f("p");return(i.curve==="arc"||Math.hypot(...ba(g,d))<.08)&&(g=Qp(d,Ob(ba(i.p,i.t),ba(s.p,s.t),u))),{at:e,t:d,p:g,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function Cx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function em(n){let e=ql(ba(n.t,n.p)),t=ql(jp(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=jp(t,e),s=n.r*Math.PI/180;return{direction:e,right:Qp(Gr(t,Math.cos(s)),Gr(i,Math.sin(s))),up:ba(Gr(i,Math.cos(s)),Gr(t,Math.sin(s)))}}var _i={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},Gh={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Wh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},im={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},Bb={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},Vb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Hb={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},Rx={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...rr,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},Gb={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},Wb={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var Xb=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],yi=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,un=(n,e,t,i)=>Math.round(yi(n,e,t,i)),Hi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,tm=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",or=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,nm=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function qb(n={}){return{ground:Hi(Wh,n?.ground,"stock"),sky:Hi(im,n?.sky,"stock"),color:or(n?.color,"#f1ede5"),second:or(n?.second,"#837d76"),reflection:un(n?.reflection,0,100,65),window:Hi({none:1,panes:1,blinds:1},n?.window,"none"),drift:un(n?.drift,0,100,30),mount:Hi(Bb,n?.mount,"none"),standColor:or(n?.standColor,"#f3efe6"),height:un(n?.height,5,120,42),copies:un(n?.copies,1,7,1),stack:un(n?.stack,1,12,1),float:un(n?.float,0,100,0)}}function Yb(n={}){return{corner:un(n?.corner,0,100,0),board:un(n?.board,0,100,0),edge:Hi(Vb,n?.edge,"paper"),ink:or(n?.ink,"#be482a"),tail:or(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:or(n?.accent,"#dd442c"),boxColor:or(n?.boxColor,"#21334c"),slide:un(n?.slide,0,100,0)}}var Zb=[24,35,50,85,100];function Ix(n={},e=600){let t=n.camera,{tracks:i,...s}=Wp(n);return{...s,keys:Ax(n.keys),move:Hi(Gb,n.move,"in"),zoom:un(n.zoom,55,300,100),focal:Zb.includes(n.focal)?n.focal:0,hand:un(n.hand,0,100,0),follow:n.follow===!0,focusA:un(n.focusA,0,e,0),focusB:un(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:yi(t.yaw,-30,30,0),tilt:yi(t.tilt,-7,7,.6),zoom:yi(t.zoom,.4,10,1),x:yi(t.x,-3,3,0),y:yi(t.y,-3,3,0)}:null}}function $b(n){return n&&typeof n=="object"?{x:yi(n.x,-4,4,0),y:yi(n.y,-4,4,0),yaw:yi(n.yaw,-40,40,0),tilt:yi(n.tilt,-9,9,0),zoom:yi(n.zoom,.1,42,1)}:null}function Jb(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of nm(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...Ix(r,e)});return{...Ix(n,e),tracks:Wp(n).tracks,kind:Hi(Rx,n.kind,"spread"),page:un(n.page,1,e,1),seconds:+yi(n.seconds,1,45,5).toFixed(3),light:un(n.light,0,7,5),background:or(n.background,"#000000"),join:Hi(Wb,n.join,"fade"),speed:un(n.speed,40,220,100),slot:un(n.slot,0,2,0),bank:[...s.values()],rate:un(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?un(n.bpm,40,240,120):0,beat:un(n.beat,0,100,30),still:i&&typeof i=="object"?{at:yi(i.at,0,1,.5),start:yi(i.start,0,1440,0),length:yi(i.length,1,45,5),kind:Hi(Rx,i.kind,""),page:un(i.page,1,e,1),clock:yi(i.clock,0,1620,0),age:yi(i.age,0,45,0),book:yi(i.book,0,1,1),pose:$b(i.pose)}:null,grade:{paper:Hi(_i,t.paper,""),finish:Hi(Gh,t.finish,""),binding:or(t.binding,""),type:Hi(Jp,t.type,""),ground:Hi(Wh,t.ground,""),tint:or(t.tint,""),scatter:yi(t.scatter,-1,100,-1)}}}function Kb(n={},e=600){return{fold:Hi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:un(n.flex,0,100,50),crease:un(n.crease,0,100,0),page:un(n.page,1,e,1),shape:Hi(Hb,n.shape,"none"),x:un(n.x,5,95,58),y:un(n.y,5,95,48),size:un(n.size,5,84,38),width:un(n.width,35,100,100),height:un(n.height,35,100,100),wing:un(n.wing,0,95,0),art:tm(n.art),stencil:tm(n.stencil),paper:Hi(_i,n.paper,""),weight:n.weight?un(n.weight,60,350,140):0}}function Px(n={},e=600){return n=n||{},{...px(n,e),stage:qb(n.stage),build:Yb(n.build),weight:un(n.weight,60,350,140),finish:Hi(Gh,n.finish,"plain"),strength:un(n.strength,0,100,80),wear:un(n.wear,0,100,0),ribbon:un(n.ribbon,0,e,0),ribbonColor:or(n.ribbonColor,"#da3524"),media:Object.fromEntries(Xb.map(t=>[t,tm(n.media?.[t])])),leaves:nm(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>Kb(t,e)),repeat:n.repeat===!0,scenes:nm(n.scenes,32).map(t=>Jb(t,e)),volume:un(n.volume,0,100,50),fx:n.fx!==!1}}function Lx(n,e=140,t=_i.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:n.depth*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function Dx(n){return n.reduce((e,t)=>e+t.seconds,0)}function Ux(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Xh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:yi((t-e[i])/n[i].seconds,0,1,0)}}var Zl=class extends Error{constructor(){super(...arguments);dx(this,"name","PublicationError")}};var Nx={studio:1,soft:4,contrast:0},sm=[...Object.keys(rr),"show","fan","ring","wave","tunnel","table","archive"],jb=["case","studio","read","orbit",...sm];function Qb(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Px(n.design,e),paper:typeof t=="string"&&Object.hasOwn(_i,t)?t:"silk",light:Object.hasOwn(Nx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:jb.includes(o)?o:"case",...wx(n,e)}}function Ac(n,e,t){let i=Qb(n,t);return i.vellum=vx(e,i.vellum,t),i}function Wr({view:n,start:e,light:t}){return{mode:n==="case"?"spine":sm.includes(n)?"orbit":n,page:e,look:Nx[t],one:!1,focus:"case",angle:sm.includes(n)?n:"spread"}}function ew({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Zl("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=xx(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function tw(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var qh;function nw(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(qh||(qh=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{qh=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),qh)}function iw(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([nw(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function sw(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Fx(n){if(typeof document<"u"&&document.documentElement?.dataset?.edition==="sdvig"){let l=Zp(Ac);return l.standalone=!0,l.settings.view="case",l.settings.start=l.firstPage,l}let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return Zp(Ac);if(!e&&!t)throw new Zl("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await sw(t,s)),!r.ok)throw new Zl(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=ew(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Ac(o.settings,c,a),source:o.format==="sheets"?iw(i,o.versionId,o.count):tw(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function zx(n){if(Wl(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=_x(s.map(o=>o||{}),i.map(o=>t[o]));return Wl(r)?{...r,estimated:n.estimated}:{w:Vr,h:1,estimated:!0}}function kx({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var ui=["archive","tunnel","wave",...Object.keys(rr)],rw=2350,ow=2380,ar=n=>Math.min(1,Math.max(0,n)),Ai=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ox=(n,e)=>Math.max(3.99/e,5.68/n);function Yh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function Ve(n){let e=ar(n);return e*e*(3-2*e)}function Bx(n,e){let t=1-Ve(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Vx(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=ui.map(x=>+(x===i)),f=h,d=!1,g=1760;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(x,m=null){ui.indexOf(x)!==-1&&(d=!1,(x!==i||c!=="out")&&(t=e+t*(1-Ve(u)),e=0),x!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=x,u===1&&(h=ui.map(_=>+(_===x)))),c!=="out"&&(l=!n),c="out",m&&(s=m.clock,e=m.age??0,t=0,r=x==="tunnel"?m.travel:0,l=m.moving),n&&(o=1,a=0))},seek(x){c!=="out"||o<1||u<1||!Number.isFinite(x)||(i==="wave"&&(s=x),i==="tunnel"&&(r=x))},gather(x=!1,m=!1){d=!1,g=m?1150:1760,c=x?"closed":"book",n&&(o=0,a=x?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=ui.map(x=>+(x===i))},tick(x){if(d&&(x=0),c!=="closed"&&a>0?a=ar(a-x/1380):c!=="out"&&o>0?o=ar(o-x/g):c==="closed"?a=ar(a+x/ow):c==="out"&&(o=ar(o+x/rw)),u<1){u=ar(u+x/1450);let m=Ve(u);h=f.map((p,_)=>p+(+(ui[_]===i)-p)*m)}return l&&o>0&&(s+=x/1e3,e+=x/1e3,r+=x/1e3*Ve((h[1]-.7)/.3)*Ve((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=ui.map(m=>+(m===i))),{expanded:o,clock:s,age:e+t*(1-Ve(u)),travel:r,weights:h,shut:Ve(a/.52),dark:Ve((a-.67)/.33)}}}}function Hx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let g=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+g*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var rm=["table","glass","fan","ring"],Zh=n=>n==="fan"||n==="ring",$l=n=>rm.includes(n),Gx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),om=(n,e)=>n-e*Math.round(n/e);function Ec(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var Wx=n=>$l(n)||n==="show";function Xx(n,e,t){let i=ar(t),s=n.seam*.38,r=1-e.seam*.38,o=Ve((i-s)/(r-s)),a=n.seam>0?1-Ve(i/Math.max(.001,s)):Ve((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],g=h==="yaw"||h==="tilt",x=f+(g?Ai(d-f):d-f)*o,m=(n.seam?n:e)[h]-x;u[h]=x+(g?Ai(m):m)*a}return i===0?{...n}:i===1?{...e}:u}function qx(n,e,t){if(n<1||n>e)return 0;let i=Do(t,n),s=Sr(t,Sr(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Yx(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&Zh(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=Zh(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,g,x=1/0)=>{let m=d-h[f];if(m===0)return;let p=n?1:1-Math.exp(-o/g),_=n?m:Math.max(-x,Math.min(x,m*p));h[f]=Math.abs(m)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),g=f?om(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?g:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=g,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+g,r.scrubbing?36:122,d*.88):r.ringAt+=g),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,g=u?0:d?r.preview:+(r.close===h);c(f,"focus",g,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var Zx=[0,5,10,15,22,28,34,40];function $x(n,e,t=null){t&&(e=t.pages[e].first),n=ar(n/40)*40;let i=(l,u)=>Ve((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function $h(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var Kx=["case","seam","reverse",...rm,"show",...ui],jx={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},Qx={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Jx={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(jx).map(([n,e])=>[e,n]))};function Xr(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function cr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Xr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Jh({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+jx[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&Kx.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let g=Xr(e,c,l);return g.length===1?e===1?h:h+"/spread/"+e:h+"/"+g.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function ev(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(Jx,o)?Jx[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,M)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(M,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),g=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=l==="read"?!g&&(!!h||o==="page"||t):t,m=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&Kx.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?f(u.get("page")||"",e,1):d,one:x,look:m,focus:p,individual:u.get("view")==="pages"}}function am(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var Jl=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function tv(n,e,t){let{across:i,down:s}=am(e,t,n.axis);return Jl(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!Jl(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function nv(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function iv(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function sv(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Jn=n=>document.getElementById(n),wa=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function rv({fit:n,open:e,changed:t,close:i}){let s=Jn("thumbs"),r=Jn("gallery"),o=Jn("goto"),a=0,c,l,u=!1,h=0,f=1,d,g=()=>!s.hidden;function x(S,A,w){let b=wa("a",w);return b.href=Jh(S,l.total,l.split),b.setAttribute("aria-label",A),b.title=A,b.onclick=C=>{C.ctrlKey||C.metaKey||C.shiftKey||C.altKey||(C.preventDefault(),f=S.page,t(f,u),e(S))},b}function m(){let S=innerWidth<610,A=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),w=S?u?4:2:Math.max(2,Math.floor((A+14)/(u?121:195))),b=Math.max(u?2:1,Math.min(u?20:12,Math.floor(A/(u?72:112)))),C=Math.min(b,Math.max(u?2:1,w-h*(u?2:1)));r.style.setProperty("--cols",C),Jn("fpMinus").disabled=h<=-2||C>=b,Jn("fpPlus").disabled=C<=(u?2:1)}function p(S,A=!0){f=Math.max(l.firstPage,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let b of r.querySelectorAll(".current"))b.classList.remove("current");let w=Jn("leaf-"+f)?.closest(".fp-tile");if(w&&(w.classList.add("current"),A)){let b=w.getBoundingClientRect(),C=Jn("fpHead").getBoundingClientRect().height;s.scrollTop+=b.top-(s.clientHeight+C-b.height)/2}}function _(){let S=wa("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let A=++a,{total:w,pdf:b,split:C}=l,I=cr(w,u,C).filter(te=>te[0]>=l.firstPage),D=new Set,k=new Set,U=new Set,H=new Map,ne=innerWidth<=760?2:4,Y=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/w)));async function de(){for(;A===a&&U.size<ne&&D.size;){let te=D.values().next().value;if(D.delete(te),!te.isConnected||!k.has(te)||U.has(te))continue;let be=Number(te.dataset.p),{ix:ee,pair:le,right:B}=l.sourceLayer(C,be);U.add(te);let z;try{let O=H.get(ee)||{users:0,ready:b.render(ee,le?620:440)};O.users++,H.set(ee,O);let Z;try{if({canvas:Z}=await O.ready,A!==a||!k.has(te))continue;z=n(Z,le,B,Y)}finally{--O.users===0&&(H.delete(ee),Z&&(Z.width=Z.height=1))}let ce=await yx(be,z,{source:b,fit:n,split:C,total:w},l.settings);A===a&&k.has(te)?te.replaceChildren(ce):ce.width=ce.height=1}catch{z&&(z.width=z.height=1),A===a&&k.has(te)&&(te.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+be)}finally{U.delete(te)}}}c=new IntersectionObserver(te=>{if(A===a){for(let{target:be,isIntersecting:ee}of te)if(ee)k.add(be),!U.has(be)&&!be.querySelector("canvas")&&D.add(be);else{k.delete(be),D.delete(be);let le=be.querySelector("canvas");le&&(le.width=le.height=1,be.replaceChildren(_()))}for(let be=U.size;be<ne&&D.size;be++)de()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),Jn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Jn("fpCount").textContent=w-l.firstPage+1+" \u0441\u0442\u0440.";for(let te of[Jn("fpPages"),Jn("fpPairs")]){let be=u===(te.id==="fpPages");te.classList.toggle("on",be),te.setAttribute("aria-pressed",be)}let ve=document.createDocumentFragment();for(let te of I){let be=te[0],ee=te.length===1,le=be===1||!!C?.rows,B=wa("article","fp-tile"),z=x({mode:"read",page:be,one:u},ee?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+be:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+te.join("\u2013"),"fp-image"),O=wa("div","fp-line");!u&&ee&&le&&z.append(wa("span","fp-empty"));for(let ce of te){let ye=wa("span","fp-leaf");ye.id="leaf-"+ce,ye.dataset.p=ce,ye.append(_()),z.append(ye),c.observe(ye);let De=x({mode:"read",page:ce,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+ce,"fp-page");De.textContent=ce,O.append(De)}!u&&ee&&!le&&z.append(wa("span","fp-empty"));let Z=x({mode:"studio",page:be},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+te.join("\u2013"),"fp-3d");Z.textContent="3D",O.insertBefore(Z,O.children[1]||null),ee&&!u&&le&&O.prepend(Z),B.append(z,O),ve.append(B)}r.append(ve),m(),s.scrollTop=0,p(f,S)}function M(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return Jn("fpPairs").onclick=()=>T(!1),Jn("fpPages").onclick=()=>T(!0),Jn("fpMinus").onclick=()=>{h--,m(),p(f)},Jn("fpPlus").onclick=()=>{h++,m(),p(f)},Jn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(l.firstPage,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),Jn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;M(+S),o.value=S}},Jn("closethumbs").onclick=i,window.addEventListener("resize",()=>{g()&&m()}),{active:g,show(S,A=!1){g()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.min=S.firstPage,o.max=S.total,s.hidden=!1,Jn("hud").inert=!0,Jn("scene").inert=!0,y(S.center),A?(o.focus(),o.select()):Jn("closethumbs").focus({preventScroll:!0})},hide(){g()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),Jn("hud").inert=!1,Jn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Ov=0,qm=1,Bv=2;var ku=1,Vv=2,Ar=3,ys=0,hi=1,fn=2,co=0,Ia=1,Ym=2,Zm=3,$m=4,Hv=5,Vo=100,Gv=101,Wv=102,Xv=103,qv=104,Yv=200,Zv=201,$v=202,Jv=203,wf=204,Sf=205,Kv=206,jv=207,Qv=208,e1=209,t1=210,n1=211,i1=212,s1=213,r1=214,qf=0,Yf=1,Zf=2,Pa=3,$f=4,Jf=5,Kf=6,jf=7,Jm=0,o1=1,a1=2,lo=0,c1=1,l1=2,u1=3,h1=4,f1=5,d1=6,p1=7;var Km=300,Ga=301,Wa=302,Qf=303,ed=304,Ou=306,dr=1e3,Tr=1001,Ho=1002,es=1003,td=1004;var Xa=1005;var Gi=1006,tl=1007;var js=1008;var mr=1009,jm=1010,Qm=1011,nl=1012,nd=1013,qo=1014,gr=1015,Yo=1016,id=1017,sd=1018,il=1020,eg=35902,tg=35899,ng=1021,ig=1022,ns=1023,Gc=1026,sl=1027,rd=1028,od=1029,sg=1030,ad=1031;var cd=1033,Bu=33776,Vu=33777,Hu=33778,Gu=33779,ld=35840,ud=35841,hd=35842,fd=35843,dd=36196,pd=37492,md=37496,gd=37808,xd=37809,vd=37810,yd=37811,_d=37812,Md=37813,bd=37814,wd=37815,Sd=37816,Td=37817,Ad=37818,Ed=37819,Cd=37820,Rd=37821,Id=36492,Pd=36494,Ld=36495,Dd=36283,Ud=36284,Nd=36285,Fd=36286;var La=2300,Wc=2301,bf=2302,Um=2400,Nm=2401,Fm=2402,m1=2500;var g1=3200,x1=3201;var rg=0,v1=1,zs="",Pn="srgb",Da="srgb-linear",lu="linear",Cn="srgb";var Ca=7680;var zm=519,y1=512,_1=513,M1=514,og=515,b1=516,w1=517,S1=518,T1=519,km=35044,qa=35048;var ag="300 es",fr=2e3,uu=2001;var jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ov=1234567,ru=Math.PI/180,Xc=180/Math.PI;function Zo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]+"-"+Ki[e&255]+Ki[e>>8&255]+"-"+Ki[e>>16&15|64]+Ki[e>>24&255]+"-"+Ki[t&63|128]+Ki[t>>8&255]+"-"+Ki[t>>16&255]+Ki[t>>24&255]+Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]).toLowerCase()}function nn(n,e,t){return Math.max(e,Math.min(t,n))}function cg(n,e){return(n%e+e)%e}function aw(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cw(n,e,t){return n!==e?(t-n)/(e-n):0}function ou(n,e,t){return(1-t)*n+t*e}function lw(n,e,t,i){return ou(n,e,1-Math.exp(-t*i))}function uw(n,e=1){return e-Math.abs(cg(n,e*2)-e)}function hw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pw(n,e){return n+Math.random()*(e-n)}function mw(n){return n*(.5-Math.random())}function gw(n){n!==void 0&&(ov=n);let e=ov+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xw(n){return n*ru}function vw(n){return n*Xc}function yw(n){return(n&n-1)===0&&n!==0}function _w(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bw(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ya={DEG2RAD:ru,RAD2DEG:Xc,generateUUID:Zo,clamp:nn,euclideanModulo:cg,mapLinear:aw,inverseLerp:cw,lerp:ou,damp:lw,pingpong:uw,smoothstep:hw,smootherstep:fw,randInt:dw,randFloat:pw,randFloatSpread:mw,seededRandom:gw,degToRad:xw,radToDeg:vw,isPowerOfTwo:yw,ceilPowerOfTwo:_w,floorPowerOfTwo:Mw,setQuaternionFromProperEuler:bw,normalize:cs,denormalize:Vc},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,p*_);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let y=a*_;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(av.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(av.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cm.copy(this).projectOnVector(e),this.sub(cm)}reflect(e){return this.sub(cm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cm=new F,av=new Fn,qt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],M=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*m+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*M,r[4]=l*m+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+g*M,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lm.makeScale(e,t)),this}rotate(e){return this.premultiply(lm.makeRotation(-e)),this}translate(e,t){return this.premultiply(lm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lm=new qt;function lg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A1(){let n=hu("canvas");return n.style.display="block",n}var cv={};function qc(n){n in cv||(cv[n]=!0,console.warn(n))}function E1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lv=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uv=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ww(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Hc(s.r),s.g=Hc(s.g),s.b=Hc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?lu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:lu,toXYZ:lv,fromXYZ:uv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Cn,toXYZ:lv,fromXYZ:uv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var mn=ww();function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cc,Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cc===void 0&&(Cc=hu("canvas")),Cc.width=e.width,Cc.height=e.height;let s=Cc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kr(t[i]/255)*255):t[i]=Kr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sw=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sw++}),this.uuid=Zo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(um(s[o].image)):r.push(um(s[o]))}else r=um(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function um(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tw=0,hm=new F,zn=class n extends jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tr,s=Tr,r=Gi,o=js,a=ns,c=mr,l=n.DEFAULT_ANISOTROPY,u=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=Zo(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hm).x}get height(){return this.source.getSize(hm).y}get depth(){return this.source.getSize(hm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Km)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Km;zn.DEFAULT_ANISOTROPY=1;var Zt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,M=(p+1)/2,T=(u+f)/4,S=(h+x)/4,A=(g+m)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=A/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=S/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tf=class extends jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new zn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class extends Tf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fu=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=es,this.minFilter=es,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Af=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=es,this.minFilter=es,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,lr):lr.fromBufferAttribute(r,o),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kh.copy(i.boundingBox)),Kh.applyMatrix4(e.matrixWorld),this.union(Kh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kl),jh.subVectors(this.max,Kl),Rc.subVectors(e.a,Kl),Ic.subVectors(e.b,Kl),Pc.subVectors(e.c,Kl),Uo.subVectors(Ic,Rc),No.subVectors(Pc,Ic),Sa.subVectors(Rc,Pc);let t=[0,-Uo.z,Uo.y,0,-No.z,No.y,0,-Sa.z,Sa.y,Uo.z,0,-Uo.x,No.z,0,-No.x,Sa.z,0,-Sa.x,-Uo.y,Uo.x,0,-No.y,No.x,0,-Sa.y,Sa.x,0];return!fm(t,Rc,Ic,Pc,jh)||(t=[1,0,0,0,1,0,0,0,1],!fm(t,Rc,Ic,Pc,jh))?!1:(Qh.crossVectors(Uo,No),t=[Qh.x,Qh.y,Qh.z],fm(t,Rc,Ic,Pc,jh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qr=[new F,new F,new F,new F,new F,new F,new F,new F],lr=new F,Kh=new Ms,Rc=new F,Ic=new F,Pc=new F,Uo=new F,No=new F,Sa=new F,Kl=new F,jh=new F,Qh=new F,Ta=new F;function fm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ta.fromArray(n,r);let a=s.x*Math.abs(Ta.x)+s.y*Math.abs(Ta.y)+s.z*Math.abs(Ta.z),c=e.dot(Ta),l=t.dot(Ta),u=i.dot(Ta);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Aw=new Ms,jl=new F,dm=new F,pr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Aw.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jl.subVectors(e,this.center);let t=jl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jl.copy(e.center).add(dm)),this.expandByPoint(jl.copy(e.center).sub(dm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yr=new F,pm=new F,ef=new F,Fo=new F,mm=new F,tf=new F,gm=new F,Wo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pm.copy(e).add(t).multiplyScalar(.5),ef.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(pm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ef),a=Fo.dot(this.direction),c=-Fo.dot(ef),l=Fo.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pm).addScaledVector(ef,f),d}intersectSphere(e,t){Yr.subVectors(e.center,this.origin);let i=Yr.dot(this.direction),s=Yr.dot(Yr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,i,s,r){mm.subVectors(t,e),tf.subVectors(i,e),gm.crossVectors(mm,tf);let o=this.direction.dot(gm),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fo.subVectors(this.origin,e);let c=a*this.direction.dot(tf.crossVectors(Fo,tf));if(c<0)return null;let l=a*this.direction.dot(mm.cross(Fo));if(l<0||c+l>o)return null;let u=-a*Fo.dot(gm);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Lc.setFromMatrixColumn(e,0).length(),r=1/Lc.setFromMatrixColumn(e,1).length(),o=1/Lc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ew,e,Cw)}lookAt(e,t,i){let s=this.elements;return Ds.subVectors(e,t),Ds.lengthSq()===0&&(Ds.z=1),Ds.normalize(),zo.crossVectors(i,Ds),zo.lengthSq()===0&&(Math.abs(i.z)===1?Ds.x+=1e-4:Ds.z+=1e-4,Ds.normalize(),zo.crossVectors(i,Ds)),zo.normalize(),nf.crossVectors(Ds,zo),s[0]=zo.x,s[4]=nf.x,s[8]=Ds.x,s[1]=zo.y,s[5]=nf.y,s[9]=Ds.y,s[2]=zo.z,s[6]=nf.z,s[10]=Ds.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],M=i[15],T=s[0],S=s[4],A=s[8],w=s[12],b=s[1],C=s[5],I=s[9],D=s[13],k=s[2],U=s[6],H=s[10],ne=s[14],Y=s[3],de=s[7],ve=s[11],te=s[15];return r[0]=o*T+a*b+c*k+l*Y,r[4]=o*S+a*C+c*U+l*de,r[8]=o*A+a*I+c*H+l*ve,r[12]=o*w+a*D+c*ne+l*te,r[1]=u*T+h*b+f*k+d*Y,r[5]=u*S+h*C+f*U+d*de,r[9]=u*A+h*I+f*H+d*ve,r[13]=u*w+h*D+f*ne+d*te,r[2]=g*T+x*b+m*k+p*Y,r[6]=g*S+x*C+m*U+p*de,r[10]=g*A+x*I+m*H+p*ve,r[14]=g*w+x*D+m*ne+p*te,r[3]=_*T+v*b+y*k+M*Y,r[7]=_*S+v*C+y*U+M*de,r[11]=_*A+v*I+y*H+M*ve,r[15]=_*w+v*D+y*ne+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,M=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=t*_+i*v+s*y+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*S,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(g*h*r-u*x*r-g*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=M*S,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,_=c*l,v=c*u,y=c*h,M=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+v)*S,s[9]=(m-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Lc.set(s[0],s[1],s[2]).length(),o=Lc.set(s[4],s[5],s[6]).length(),a=Lc.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ur.copy(this);let l=1/r,u=1/o,h=1/a;return ur.elements[0]*=l,ur.elements[1]*=l,ur.elements[2]*=l,ur.elements[4]*=u,ur.elements[5]*=u,ur.elements[6]*=u,ur.elements[8]*=h,ur.elements[9]*=h,ur.elements[10]*=h,t.setFromRotationMatrix(ur),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=fr,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===fr)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===uu)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=fr,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===fr)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===uu)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Lc=new F,ur=new Et,Ew=new F(0,0,0),Cw=new F(1,1,1),zo=new F,nf=new F,Ds=new F,hv=new Et,fv=new Fn,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fv.setFromEuler(this),this.setFromQuaternion(fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Zc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rw=0,dv=new F,Dc=new Fn,Zr=new Et,sf=new F,Ql=new F,Iw=new F,Pw=new Fn,pv=new F(1,0,0),mv=new F(0,1,0),gv=new F(0,0,1),xv={type:"added"},Lw={type:"removed"},Uc={type:"childadded",child:null},xm={type:"childremoved",child:null},Ei=class n extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ts,i=new Fn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new qt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dc.setFromAxisAngle(e,t),this.quaternion.multiply(Dc),this}rotateOnWorldAxis(e,t){return Dc.setFromAxisAngle(e,t),this.quaternion.premultiply(Dc),this}rotateX(e){return this.rotateOnAxis(pv,e)}rotateY(e){return this.rotateOnAxis(mv,e)}rotateZ(e){return this.rotateOnAxis(gv,e)}translateOnAxis(e,t){return dv.copy(e).applyQuaternion(this.quaternion),this.position.add(dv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pv,e)}translateY(e){return this.translateOnAxis(mv,e)}translateZ(e){return this.translateOnAxis(gv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sf.copy(e):sf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ql.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(Ql,sf,this.up):Zr.lookAt(sf,Ql,this.up),this.quaternion.setFromRotationMatrix(Zr),s&&(Zr.extractRotation(s.matrixWorld),Dc.setFromRotationMatrix(Zr),this.quaternion.premultiply(Dc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xv),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lw),xm.child=e,this.dispatchEvent(xm),xm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xv),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ql,e,Iw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ql,Pw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ei.DEFAULT_UP=new F(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=new F,$r=new F,vm=new F,Jr=new F,Nc=new F,Fc=new F,vv=new F,ym=new F,_m=new F,Mm=new F,bm=new Zt,wm=new Zt,Sm=new Zt,Bo=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hr.subVectors(e,t),s.cross(hr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hr.subVectors(s,t),$r.subVectors(i,t),vm.subVectors(e,t);let o=hr.dot(hr),a=hr.dot($r),c=hr.dot(vm),l=$r.dot($r),u=$r.dot(vm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jr)===null?!1:Jr.x>=0&&Jr.y>=0&&Jr.x+Jr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jr.x),c.addScaledVector(o,Jr.y),c.addScaledVector(a,Jr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return bm.setScalar(0),wm.setScalar(0),Sm.setScalar(0),bm.fromBufferAttribute(e,t),wm.fromBufferAttribute(e,i),Sm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bm,r.x),o.addScaledVector(wm,r.y),o.addScaledVector(Sm,r.z),o}static isFrontFacing(e,t,i,s){return hr.subVectors(i,t),$r.subVectors(e,t),hr.cross($r).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hr.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),hr.cross($r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Nc.subVectors(s,i),Fc.subVectors(r,i),ym.subVectors(e,i);let c=Nc.dot(ym),l=Fc.dot(ym);if(c<=0&&l<=0)return t.copy(i);_m.subVectors(e,s);let u=Nc.dot(_m),h=Fc.dot(_m);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Nc,o);Mm.subVectors(e,r);let d=Nc.dot(Mm),g=Fc.dot(Mm);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Fc,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return vv.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(vv,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Nc,o).addScaledVector(Fc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},C1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ko={h:0,s:0,l:0},rf={h:0,s:0,l:0};function Tm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mn.workingColorSpace){return this.r=e,this.g=t,this.b=i,mn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mn.workingColorSpace){if(e=cg(e,1),t=nn(t,0,1),i=nn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Tm(o,r,e+1/3),this.g=Tm(o,r,e),this.b=Tm(o,r,e-1/3)}return mn.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=C1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}copyLinearToSRGB(e){return this.r=Hc(e.r),this.g=Hc(e.g),this.b=Hc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return mn.workingToColorSpace(ji.copy(this),e),Math.round(nn(ji.r*255,0,255))*65536+Math.round(nn(ji.g*255,0,255))*256+Math.round(nn(ji.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(ji.copy(this),t);let i=ji.r,s=ji.g,r=ji.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(ji.copy(this),t),e.r=ji.r,e.g=ji.g,e.b=ji.b,e}getStyle(e=Pn){mn.workingToColorSpace(ji.copy(this),e);let t=ji.r,i=ji.g,s=ji.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ko),this.setHSL(ko.h+e,ko.s+t,ko.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ko),e.getHSL(rf);let i=ou(ko.h,rf.h,t),s=ou(ko.s,rf.s,t),r=ou(ko.l,rf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ji=new ot;ot.NAMES=C1;var Dw=0,Qr=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dw++}),this.uuid=Zo(),this.name="",this.type="Material",this.blending=Ia,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=Sf,this.blendEquation=Vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(i.blending=this.blending),this.side!==ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wf&&(i.blendSrc=this.blendSrc),this.blendDst!==Sf&&(i.blendDst=this.blendDst),this.blendEquation!==Vo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ua=class extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Jm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mi=new F,of=new Ze,Uw=0,Yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=km,this.updateRanges=[],this.gpuType=gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)of.fromBufferAttribute(this,t),of.applyMatrix3(e),this.setXY(t,of.x,of.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix3(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cs(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vc(t,this.array)),t}setX(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vc(t,this.array)),t}setY(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vc(t,this.array)),t}setW(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array),r=cs(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==km&&(e.usage=this.usage),e}};var du=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var pu=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var sn=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nw=0,Ks=new Et,Am=new Ei,zc=new F,Us=new Ms,eu=new Ms,Fi=new F,Tn=class n extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nw++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?pu:du)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ks.makeRotationFromQuaternion(e),this.applyMatrix4(Ks),this}rotateX(e){return Ks.makeRotationX(e),this.applyMatrix4(Ks),this}rotateY(e){return Ks.makeRotationY(e),this.applyMatrix4(Ks),this}rotateZ(e){return Ks.makeRotationZ(e),this.applyMatrix4(Ks),this}translate(e,t,i){return Ks.makeTranslation(e,t,i),this.applyMatrix4(Ks),this}scale(e,t,i){return Ks.makeScale(e,t,i),this.applyMatrix4(Ks),this}lookAt(e){return Am.lookAt(e),Am.updateMatrix(),this.applyMatrix4(Am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zc).negate(),this.translate(zc.x,zc.y,zc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Us.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,Us.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,Us.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(Us.min),this.boundingBox.expandByPoint(Us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Us.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eu.setFromBufferAttribute(a),this.morphTargetsRelative?(Fi.addVectors(Us.min,eu.min),Us.expandByPoint(Fi),Fi.addVectors(Us.max,eu.max),Us.expandByPoint(Fi)):(Us.expandByPoint(eu.min),Us.expandByPoint(eu.max))}Us.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fi.fromBufferAttribute(a,l),c&&(zc.fromBufferAttribute(e,l),Fi.add(zc)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new F,c[A]=new F;let l=new F,u=new F,h=new F,f=new Ze,d=new Ze,g=new Ze,x=new F,m=new F;function p(A,w,b){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[A].add(x),a[w].add(x),a[b].add(x),c[A].add(m),c[w].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,w=_.length;A<w;++A){let b=_[A],C=b.start,I=b.count;for(let D=C,k=C+I;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new F,y=new F,M=new F,T=new F;function S(A){M.fromBufferAttribute(s,A),T.copy(M);let w=a[A];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(T,w);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,w=_.length;A<w;++A){let b=_[A],C=b.start,I=b.count;for(let D=C,k=C+I;D<k;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yv=new Et,Aa=new Wo,af=new pr,_v=new F,cf=new F,lf=new F,uf=new F,Em=new F,hf=new F,Mv=new F,ff=new F,Ht=class extends Ei{constructor(e=new Tn,t=new Ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Em.fromBufferAttribute(h,e),o?hf.addScaledVector(Em,u):hf.addScaledVector(Em.sub(t),u))}t.add(hf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),af.copy(i.boundingSphere),af.applyMatrix4(r),Aa.copy(e.ray).recast(e.near),!(af.containsPoint(Aa.origin)===!1&&(Aa.intersectSphere(af,_v)===null||Aa.origin.distanceToSquared(_v)>(e.far-e.near)**2))&&(yv.copy(r).invert(),Aa.copy(e.ray).applyMatrix4(yv),!(i.boundingBox!==null&&Aa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Aa)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);s=df(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=df(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=y,S=y+1,A=y+2;s=df(this,p,e,i,l,u,h,T,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=df(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fw(n,e,t,i,s,r,o,a){let c;if(e.side===hi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;ff.copy(a),ff.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ff);return l<t.near||l>t.far?null:{distance:l,point:ff.clone(),object:n}}function df(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,cf),n.getVertexPosition(c,lf),n.getVertexPosition(l,uf);let u=Fw(n,e,t,i,cf,lf,uf,Mv);if(u){let h=new F;Bo.getBarycoord(Mv,cf,lf,uf,h),s&&(u.uv=Bo.getInterpolatedAttribute(s,a,c,l,h,new Ze)),r&&(u.uv1=Bo.getInterpolatedAttribute(r,a,c,l,h,new Ze)),o&&(u.normal=Bo.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};Bo.getNormal(cf,lf,uf,f.normal),u.face=f,u.barycoord=h}return u}var Ci=class n extends Tn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(h,2));function g(x,m,p,_,v,y,M,T,S,A,w){let b=y/S,C=M/A,I=y/2,D=M/2,k=T/2,U=S+1,H=A+1,ne=0,Y=0,de=new F;for(let ve=0;ve<H;ve++){let te=ve*C-D;for(let be=0;be<U;be++){let ee=be*b-I;de[x]=ee*_,de[m]=te*v,de[p]=k,l.push(de.x,de.y,de.z),de[x]=0,de[m]=0,de[p]=T>0?1:-1,u.push(de.x,de.y,de.z),h.push(be/S),h.push(1-ve/A),ne+=1}}for(let ve=0;ve<A;ve++)for(let te=0;te<S;te++){let be=f+te+U*ve,ee=f+te+U*(ve+1),le=f+(te+1)+U*(ve+1),B=f+(te+1)+U*ve;c.push(be,ee,B),c.push(ee,le,B),Y+=6}a.addGroup(d,Y,w),d+=Y,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Za(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function is(n){let e={};for(let t=0;t<n.length;t++){let i=Za(n[t]);for(let s in i)e[s]=i[s]}return e}function zw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ug(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mn.workingColorSpace}var zd={clone:Za,merge:is},kw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ow=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kw,this.fragmentShader=Ow,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Za(e.uniforms),this.uniformsGroups=zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},mu=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=fr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oo=new F,bv=new Ze,wv=new Ze,Qn=class extends mu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z)}getViewSize(e,t){return this.getViewBounds(e,bv,wv),t.subVectors(wv,bv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ru*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kc=-90,Oc=1,Ef=class extends Ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(kc,Oc,e,t);s.layers=this.layers,this.add(s);let r=new Qn(kc,Oc,e,t);r.layers=this.layers,this.add(r);let o=new Qn(kc,Oc,e,t);o.layers=this.layers,this.add(o);let a=new Qn(kc,Oc,e,t);a.layers=this.layers,this.add(a);let c=new Qn(kc,Oc,e,t);c.layers=this.layers,this.add(c);let l=new Qn(kc,Oc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===fr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},gu=class extends zn{constructor(e=[],t=Ga,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cf=class extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:co});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===js&&(t.minFilter=Gi),new Ef(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},yn=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bw={type:"move"},$c=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bw)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ls=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var eo=class extends zn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=es,u=es,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jc=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bc=new Et,Sv=new Et,pf=[],Tv=new Ms,Vw=new Et,tu=new Ht,nu=new pr,xu=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bc),Tv.copy(e.boundingBox).applyMatrix4(Bc),this.boundingBox.union(Tv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bc),nu.copy(e.boundingSphere).applyMatrix4(Bc),this.boundingSphere.union(nu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(tu.geometry=this.geometry,tu.material=this.material,tu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nu.copy(this.boundingSphere),nu.applyMatrix4(i),e.ray.intersectsSphere(nu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bc),Sv.multiplyMatrices(i,Bc),tu.matrixWorld=Sv,tu.raycast(e,pf);for(let o=0,a=pf.length;o<a;o++){let c=pf[o];c.instanceId=r,c.object=this,t.push(c)}pf.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(s*this.count),s,this.count,rd,gr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cm=new F,Hw=new F,Gw=new qt,Qi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cm.subVectors(i,t).cross(Hw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Cm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gw.getNormalMatrix(e),s=this.coplanarPoint(Cm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ea=new pr,Ww=new Ze(.5,.5),mf=new F,Kc=class{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fr,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,p-g,M-_).normalize(),s[1].setComponents(l+o,d+u,p+g,M+_).normalize(),s[2].setComponents(l+a,d+h,p+x,M+v).normalize(),s[3].setComponents(l-a,d-h,p-x,M-v).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,M-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-y).normalize(),t===fr)s[5].setComponents(l+c,d+f,p+m,M+y).normalize();else if(t===uu)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ea)}intersectsSprite(e){Ea.center.set(0,0,0);let t=Ww.distanceTo(e.center);return Ea.radius=.7071067811865476+t,Ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ea)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mf.x=s.normal.x>0?e.max.x:e.min.x,mf.y=s.normal.y>0?e.max.y:e.min.y,mf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jc=class extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rf=new F,If=new F,Av=new Et,iu=new Wo,gf=new pr,Rm=new F,Ev=new F,Pf=class extends Ei{constructor(e=new Tn,t=new jc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rf.fromBufferAttribute(t,s-1),If.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rf.distanceTo(If);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gf.copy(i.boundingSphere),gf.applyMatrix4(s),gf.radius+=r,e.ray.intersectsSphere(gf)===!1)return;Av.copy(s).invert(),iu.copy(e.ray).applyMatrix4(Av);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=u.getX(x),_=u.getX(x+1),v=xf(this,e,iu,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=xf(this,e,iu,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=xf(this,e,iu,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=xf(this,e,iu,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xf(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Rf.fromBufferAttribute(a,s),If.fromBufferAttribute(a,r),t.distanceSqToSegment(Rf,If,Rm,Ev)>i)return;Rm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Rm);if(!(l<e.near||l>e.far))return{distance:l,point:Ev.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cv=new F,Rv=new F,vu=class extends Pf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cv.fromBufferAttribute(t,s),Rv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cv.distanceTo(Rv);e.setAttribute("lineDistance",new sn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Na=class extends zn{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ns=class extends zn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends zn{constructor(e,t,i=qo,s,r,o,a=es,c=es,l,u=Gc,h=1){if(u!==Gc&&u!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yu=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _u=class n extends Tn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,u=new Ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new sn(o,3)),this.setAttribute("normal",new sn(a,3)),this.setAttribute("uv",new sn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},za=class n extends Tn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(f,3)),this.setAttribute("uv",new sn(d,2));function _(){let y=new F,M=new F,T=0,S=(t-e)/i;for(let A=0;A<=r;A++){let w=[],b=A/r,C=b*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,k=D*c+a,U=Math.sin(k),H=Math.cos(k);M.x=C*U,M.y=-b*i+m,M.z=C*H,h.push(M.x,M.y,M.z),y.set(U,S,H).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-b),w.push(g++)}x.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let b=x[w][A],C=x[w+1][A],I=x[w+1][A+1],D=x[w][A+1];(e>0||w!==0)&&(u.push(b,C,D),T+=3),(t>0||w!==r-1)&&(u.push(C,I,D),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let M=g,T=new Ze,S=new F,A=0,w=y===!0?e:t,b=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let k=I/s*c+a,U=Math.cos(k),H=Math.sin(k);S.x=w*H,S.y=m*b,S.z=w*U,h.push(S.x,S.y,S.z),f.push(0,b,0),T.x=U*.5+.5,T.y=H*.5*b+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let D=M+I,k=C+I;y===!0?u.push(k,k+1,D):u.push(k+1,k,D),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ze:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],o=[],a=new F,c=new Et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qc=class extends Fs{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ze){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lf=class extends Qc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var vf=new F,Im=new hg,Pm=new hg,Lm=new hg,us=class extends Fs{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),l=vf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Im.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),Pm.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Lm.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Im.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Pm.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Lm.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Im.calc(c),Pm.calc(c),Lm.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iv(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Xw(n,e){let t=1-n;return t*t*e}function qw(n,e){return 2*(1-n)*n*e}function Yw(n,e){return n*n*e}function au(n,e,t,i){return Xw(n,e)+qw(n,t)+Yw(n,i)}function Zw(n,e){let t=1-n;return t*t*t*e}function $w(n,e){let t=1-n;return 3*t*t*n*e}function Jw(n,e){return 3*(1-n)*n*n*e}function Kw(n,e){return n*n*n*e}function cu(n,e,t,i,s){return Zw(n,e)+$w(n,t)+Jw(n,i)+Kw(n,s)}var Mu=class extends Fs{constructor(e=new Ze,t=new Ze,i=new Ze,s=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ze){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cu(e,s.x,r.x,o.x,a.x),cu(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Df=class extends Fs{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cu(e,s.x,r.x,o.x,a.x),cu(e,s.y,r.y,o.y,a.y),cu(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends Fs{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uf=class extends Fs{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends Fs{constructor(e=new Ze,t=new Ze,i=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ze){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(au(e,s.x,r.x,o.x),au(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends Fs{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(au(e,s.x,r.x,o.x),au(e,s.y,r.y,o.y),au(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends Fs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Iv(a,c.x,l.x,u.x,h.x),Iv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ze().fromArray(s))}return this}},Nf=Object.freeze({__proto__:null,ArcCurve:Lf,CatmullRomCurve3:us,CubicBezierCurve:Mu,CubicBezierCurve3:Df,EllipseCurve:Qc,LineCurve:bu,LineCurve3:Uf,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Su,SplineCurve:Tu}),Ff=class extends Fs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nf[s.type]().fromJSON(s))}return this}},Au=class extends Ff{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bu(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new wu(this.currentPoint.clone(),new Ze(e,t),new Ze(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Mu(this.currentPoint.clone(),new Ze(e,t),new Ze(i,s),new Ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Tu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Qc(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xo=class extends Au{constructor(e){super(e),this.uuid=Zo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Au().fromJSON(s))}return this}};function jw(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=R1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=iS(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Eu(r,o,t,a,c,l,0),o}function R1(n,e,t,i,s){let r;if(s===pS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Pv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Pv(o/i|0,n[o],n[o+1],r);return r&&el(r,r.next)&&(Ru(r),r=r.next),r}function ka(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(el(t,t.next)||Kn(t.prev,t,t.next)===0)){if(Ru(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Eu(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?eS(n,i,s,r):Qw(n)){e.push(c.i,n.i,l.i),Ru(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=tS(ka(n),e),Eu(n,e,t,i,s,r,2)):o===2&&nS(n,e,t,i,s,r):Eu(ka(n),e,t,i,s,r,1);break}}}function Qw(n){let e=n.prev,t=n,i=n.next;if(Kn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&su(s,a,r,c,o,l,g.x,g.y)&&Kn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function eS(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Kn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Om(d,g,e,t,i),_=Om(x,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&su(a,u,c,h,l,f,v.x,v.y)&&Kn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&su(a,u,c,h,l,f,y.x,y.y)&&Kn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&su(a,u,c,h,l,f,v.x,v.y)&&Kn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&su(a,u,c,h,l,f,y.x,y.y)&&Kn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tS(n,e){let t=n;do{let i=t.prev,s=t.next.next;!el(i,s)&&P1(i,t,t.next,s)&&Cu(i,s)&&Cu(s,i)&&(e.push(i.i,t.i,s.i),Ru(t),Ru(t.next),t=n=s),t=t.next}while(t!==n);return ka(t)}function nS(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hS(o,a)){let c=L1(o,a);o=ka(o,o.next),c=ka(c,c.next),Eu(o,e,t,i,s,r,0),Eu(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function iS(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=R1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(uS(l))}s.sort(sS);for(let r=0;r<s.length;r++)t=rS(s[r],t);return t}function sS(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function rS(n,e){let t=oS(n,e);if(!t)return e;let i=L1(t,n);return ka(i,i.next),ka(t,t.next)}function oS(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(el(n,t))return t;do{if(el(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&I1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Cu(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&aS(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function aS(n,e){return Kn(n.prev,n,e.prev)<0&&Kn(e.next,n,n.next)<0}function cS(n,e,t,i){let s=n;do s.z===0&&(s.z=Om(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lS(s)}function lS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Om(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function uS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function I1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function su(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&I1(n,e,t,i,s,r,o,a)}function hS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fS(n,e)&&(Cu(n,e)&&Cu(e,n)&&dS(n,e)&&(Kn(n.prev,n,e.prev)||Kn(n,e.prev,e))||el(n,e)&&Kn(n.prev,n,n.next)>0&&Kn(e.prev,e,e.next)>0)}function Kn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function el(n,e){return n.x===e.x&&n.y===e.y}function P1(n,e,t,i){let s=_f(Kn(n,e,t)),r=_f(Kn(n,e,i)),o=_f(Kn(t,i,n)),a=_f(Kn(t,i,e));return!!(s!==r&&o!==a||s===0&&yf(n,t,e)||r===0&&yf(n,i,e)||o===0&&yf(t,n,i)||a===0&&yf(t,e,i))}function yf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _f(n){return n>0?1:n<0?-1:0}function fS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&P1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Cu(n,e){return Kn(n.prev,n,n.next)<0?Kn(n,e,n.next)>=0&&Kn(n,n.prev,e)>=0:Kn(n,e,n.prev)<0||Kn(n,n.next,e)<0}function dS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function L1(n,e){let t=Bm(n.i,n.x,n.y),i=Bm(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pv(n,e,t,i){let s=Bm(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ru(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vm=class{static triangulate(e,t,i=2){return jw(e,t,i)}},Ra=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Lv(e),Dv(i,e);let o=e.length;t.forEach(Lv);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Dv(i,t[c]);let a=Vm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Oa=class n extends Tn{constructor(e=new Xo([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new sn(s,3)),this.setAttribute("uv",new sn(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:mS,v,y=!1,M,T,S,A;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,M=p.computeFrenetFrames(u,!1),T=new F,S=new F,A=new F),f||(m=0,d=0,g=0,x=0);let w=a.extractPoints(l),b=w.shape,C=w.holes;if(!Ra.isClockWise(b)){b=b.reverse();for(let _e=0,Me=C.length;_e<Me;_e++){let ge=C[_e];Ra.isClockWise(ge)&&(C[_e]=ge.reverse())}}function D(_e){let ge=10000000000000001e-36,se=_e[0];for(let Fe=1;Fe<=_e.length;Fe++){let Te=Fe%_e.length,Be=_e[Te],yt=Be.x-se.x,xt=Be.y-se.y,P=yt*yt+xt*xt,R=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(se.x),Math.abs(se.y)),j=ge*R*R;if(P<=j){_e.splice(Te,1),Fe--;continue}se=Be}}D(b),C.forEach(D);let k=C.length,U=b;for(let _e=0;_e<k;_e++){let Me=C[_e];b=b.concat(Me)}function H(_e,Me,ge){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Me,ge)}let ne=b.length;function Y(_e,Me,ge){let se,Fe,Te,Be=_e.x-Me.x,yt=_e.y-Me.y,xt=ge.x-_e.x,P=ge.y-_e.y,R=Be*Be+yt*yt,j=Be*P-yt*xt;if(Math.abs(j)>Number.EPSILON){let oe=Math.sqrt(R),Re=Math.sqrt(xt*xt+P*P),fe=Me.x-yt/oe,lt=Me.y+Be/oe,qe=ge.x-P/Re,ct=ge.y+xt/Re,et=((qe-fe)*P-(ct-lt)*xt)/(Be*P-yt*xt);se=fe+Be*et-_e.x,Fe=lt+yt*et-_e.y;let Ue=se*se+Fe*Fe;if(Ue<=2)return new Ze(se,Fe);Te=Math.sqrt(Ue/2)}else{let oe=!1;Be>Number.EPSILON?xt>Number.EPSILON&&(oe=!0):Be<-Number.EPSILON?xt<-Number.EPSILON&&(oe=!0):Math.sign(yt)===Math.sign(P)&&(oe=!0),oe?(se=-yt,Fe=Be,Te=Math.sqrt(R)):(se=Be,Fe=yt,Te=Math.sqrt(R/2))}return new Ze(se/Te,Fe/Te)}let de=[];for(let _e=0,Me=U.length,ge=Me-1,se=_e+1;_e<Me;_e++,ge++,se++)ge===Me&&(ge=0),se===Me&&(se=0),de[_e]=Y(U[_e],U[ge],U[se]);let ve=[],te,be=de.concat();for(let _e=0,Me=k;_e<Me;_e++){let ge=C[_e];te=[];for(let se=0,Fe=ge.length,Te=Fe-1,Be=se+1;se<Fe;se++,Te++,Be++)Te===Fe&&(Te=0),Be===Fe&&(Be=0),te[se]=Y(ge[se],ge[Te],ge[Be]);ve.push(te),be=be.concat(te)}let ee;if(m===0)ee=Ra.triangulateShape(U,C);else{let _e=[],Me=[];for(let ge=0;ge<m;ge++){let se=ge/m,Fe=d*Math.cos(se*Math.PI/2),Te=g*Math.sin(se*Math.PI/2)+x;for(let Be=0,yt=U.length;Be<yt;Be++){let xt=H(U[Be],de[Be],Te);ce(xt.x,xt.y,-Fe),se===0&&_e.push(xt)}for(let Be=0,yt=k;Be<yt;Be++){let xt=C[Be];te=ve[Be];let P=[];for(let R=0,j=xt.length;R<j;R++){let oe=H(xt[R],te[R],Te);ce(oe.x,oe.y,-Fe),se===0&&P.push(oe)}se===0&&Me.push(P)}}ee=Ra.triangulateShape(_e,Me)}let le=ee.length,B=g+x;for(let _e=0;_e<ne;_e++){let Me=f?H(b[_e],be[_e],B):b[_e];y?(S.copy(M.normals[0]).multiplyScalar(Me.x),T.copy(M.binormals[0]).multiplyScalar(Me.y),A.copy(v[0]).add(S).add(T),ce(A.x,A.y,A.z)):ce(Me.x,Me.y,0)}for(let _e=1;_e<=u;_e++)for(let Me=0;Me<ne;Me++){let ge=f?H(b[Me],be[Me],B):b[Me];y?(S.copy(M.normals[_e]).multiplyScalar(ge.x),T.copy(M.binormals[_e]).multiplyScalar(ge.y),A.copy(v[_e]).add(S).add(T),ce(A.x,A.y,A.z)):ce(ge.x,ge.y,h/u*_e)}for(let _e=m-1;_e>=0;_e--){let Me=_e/m,ge=d*Math.cos(Me*Math.PI/2),se=g*Math.sin(Me*Math.PI/2)+x;for(let Fe=0,Te=U.length;Fe<Te;Fe++){let Be=H(U[Fe],de[Fe],se);ce(Be.x,Be.y,h+ge)}for(let Fe=0,Te=C.length;Fe<Te;Fe++){let Be=C[Fe];te=ve[Fe];for(let yt=0,xt=Be.length;yt<xt;yt++){let P=H(Be[yt],te[yt],se);y?ce(P.x,P.y+v[u-1].y,v[u-1].x+ge):ce(P.x,P.y,h+ge)}}}z(),O();function z(){let _e=s.length/3;if(f){let Me=0,ge=ne*Me;for(let se=0;se<le;se++){let Fe=ee[se];ye(Fe[2]+ge,Fe[1]+ge,Fe[0]+ge)}Me=u+m*2,ge=ne*Me;for(let se=0;se<le;se++){let Fe=ee[se];ye(Fe[0]+ge,Fe[1]+ge,Fe[2]+ge)}}else{for(let Me=0;Me<le;Me++){let ge=ee[Me];ye(ge[2],ge[1],ge[0])}for(let Me=0;Me<le;Me++){let ge=ee[Me];ye(ge[0]+ne*u,ge[1]+ne*u,ge[2]+ne*u)}}i.addGroup(_e,s.length/3-_e,0)}function O(){let _e=s.length/3,Me=0;Z(U,Me),Me+=U.length;for(let ge=0,se=C.length;ge<se;ge++){let Fe=C[ge];Z(Fe,Me),Me+=Fe.length}i.addGroup(_e,s.length/3-_e,1)}function Z(_e,Me){let ge=_e.length;for(;--ge>=0;){let se=ge,Fe=ge-1;Fe<0&&(Fe=_e.length-1);for(let Te=0,Be=u+m*2;Te<Be;Te++){let yt=ne*Te,xt=ne*(Te+1),P=Me+se+yt,R=Me+Fe+yt,j=Me+Fe+xt,oe=Me+se+xt;De(P,R,j,oe)}}}function ce(_e,Me,ge){c.push(_e),c.push(Me),c.push(ge)}function ye(_e,Me,ge){Ke(_e),Ke(Me),Ke(ge);let se=s.length/3,Fe=_.generateTopUV(i,s,se-3,se-2,se-1);L(Fe[0]),L(Fe[1]),L(Fe[2])}function De(_e,Me,ge,se){Ke(_e),Ke(Me),Ke(se),Ke(Me),Ke(ge),Ke(se);let Fe=s.length/3,Te=_.generateSideWallUV(i,s,Fe-6,Fe-3,Fe-2,Fe-1);L(Te[0]),L(Te[1]),L(Te[3]),L(Te[1]),L(Te[2]),L(Te[3])}function Ke(_e){s.push(c[_e*3+0]),s.push(c[_e*3+1]),s.push(c[_e*3+2])}function L(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nf[s.type]().fromJSON(s)),new n(i,e.options)}},mS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Ze(r,o),new Ze(a,c),new Ze(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ze(o,1-c),new Ze(l,1-h),new Ze(f,1-g),new Ze(x,1-p)]:[new Ze(a,1-c),new Ze(u,1-h),new Ze(d,1-g),new Ze(m,1-p)]}};function gS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mn=class n extends Tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),M=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Iu=class n extends Tn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new F,g=new Ze;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,M=_+i+2,T=_+1;a.push(v,y,T),a.push(y,M,T)}}this.setIndex(a),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(l,3)),this.setAttribute("uv",new sn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pu=class n extends Tn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new F,f=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let T=M/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],M=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lu=class n extends Tn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new F,h=new F,f=new F;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var to=class n extends Tn{constructor(e=new Su(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Ze,u=new F,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(f,3)),this.setAttribute("uv",new sn(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),p()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],M=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,A=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+A*M.x,c.y=w*y.y+A*M.y,c.z=w*y.z+A*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,A=(s+1)*(v-1)+y;g.push(M,T,A),g.push(T,S,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Nf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dn=class extends Qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rg,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Du=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zf=class extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kf=class extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mf(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Uv(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function D1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ba=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Of=class extends Ba{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Um,endingEnd:Um}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nm:r=e,a=2*t-i;break;case Fm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nm:o=e,c=2*i-t;break;case Fm:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+_*o[l+M]+v*o[c+M]+y*o[h+M];return r}},Bf=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Vf=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bs=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mf(t,this.TimeBufferType),this.values=Mf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mf(e.times,Array),values:Mf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Of(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case Wc:t=this.InterpolantFactoryMethodLinear;break;case bf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return bf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bs.prototype.ValueTypeName="";bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=Wc;var no=class extends bs{constructor(e,t,i){super(e,t,i)}};no.prototype.ValueTypeName="bool";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=La;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};Uu.prototype.ValueTypeName="color";var io=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};io.prototype.ValueTypeName="number";var Hf=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},so=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hf(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends bs{constructor(e,t,i){super(e,t,i)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=La;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};oo.prototype.ValueTypeName="vector";var Nu=class{constructor(e="",t=-1,i=[],s=m1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Zo(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(_S(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(bs.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=vS(c);c=Uv(c,1,u),l=Uv(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new io(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];D1(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new io(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(oo,d+".position",f,"pos",s),i(so,d+".quaternion",f,"rot",s),i(oo,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return io;case"vector":case"vector2":case"vector3":case"vector4":return oo;case"color":return Uu;case"quaternion":return so;case"bool":case"boolean":return no;case"string":return ro}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _S(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=yS(n.type);if(n.times===void 0){let t=[],i=[];D1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Gf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},U1=new Gf,Wf=class{constructor(e){this.manager=e!==void 0?e:U1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fu=class extends Ei{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Va=class extends Fu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dm=new Et,Nv=new F,Fv=new F,Hm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=mr,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nv),Fv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fv),t.updateMatrixWorld(),Dm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dm,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ha=class extends mu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gm=class extends Hm{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Fu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xf=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fg="\\[\\]\\.:\\/",MS=new RegExp("["+fg+"]","g"),dg="[^"+fg+"]",bS="[^"+fg.replace("\\.","")+"]",wS=/((?:WC+[\/:])*)/.source.replace("WC",dg),SS=/(WCOD+)?/.source.replace("WCOD",bS),TS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dg),AS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dg),ES=new RegExp("^"+wS+SS+TS+AS+"$"),CS=["material","materials","bones","map"],Wm=class{constructor(e,t,i){let s=i||Sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Sn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(MS,"")}static parseTrackName(e){let t=ES.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);CS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=Wm;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vI=new Float32Array(1);var zv=new Et,zu=class{constructor(e,t,i=0,s=1/0){this.ray=new Wo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zv),this}intersectObject(e,t=!0,i=[]){return Xm(e,this,i,t),i.sort(kv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Xm(e[s],this,i,t);return i.sort(kv),i}};function kv(n,e){return n.distance-e.distance}function Xm(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xm(r[o],e,t,!0)}}function pg(n,e,t,i){let s=RS(i);switch(t){case ng:return n*e;case rd:return n*e/s.components*s.byteLength;case od:return n*e/s.components*s.byteLength;case sg:return n*e*2/s.components*s.byteLength;case ad:return n*e*2/s.components*s.byteLength;case ig:return n*e*3/s.components*s.byteLength;case ns:return n*e*4/s.components*s.byteLength;case cd:return n*e*4/s.components*s.byteLength;case Bu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:case fd:return Math.max(n,16)*Math.max(e,8)/4;case ld:case hd:return Math.max(n,8)*Math.max(e,8)/2;case dd:case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Id:case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nd:case Fd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RS(n){switch(n){case mr:case jm:return{byteLength:1,components:1};case nl:case Qm:case Yo:return{byteLength:2,components:1};case id:case sd:return{byteLength:2,components:4};case qo:case nd:case gr:return{byteLength:4,components:1};case eg:case tg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sy(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function NS(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var FS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zS=`#ifdef USE_ALPHAHASH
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
#endif`,kS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HS=`#ifdef USE_AOMAP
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
#endif`,GS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WS=`#ifdef USE_BATCHING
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
#endif`,XS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$S=`#ifdef USE_IRIDESCENCE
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
#endif`,JS=`#ifdef USE_BUMPMAP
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
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r2=`#define PI 3.141592653589793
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
} // validated`,o2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a2=`vec3 transformedNormal = objectNormal;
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
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f2="gl_FragColor = linearToOutputTexel( gl_FragColor );",d2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g2=`#ifdef USE_ENVMAP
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
#endif`,x2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w2=`#ifdef USE_GRADIENTMAP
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
}`,S2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E2=`uniform bool receiveShadow;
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
#endif`,C2=`#ifdef USE_ENVMAP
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
#endif`,R2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D2=`PhysicalMaterial material;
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
#endif`,U2=`struct PhysicalMaterial {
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
}`,N2=`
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
#endif`,F2=`#if defined( RE_IndirectDiffuse )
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
#endif`,z2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X2=`#if defined( USE_POINTS_UV )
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
#endif`,q2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K2=`#ifdef USE_MORPHTARGETS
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
#endif`,j2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sT=`#ifdef USE_NORMALMAP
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
#endif`,rT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_T=`float getShadowMask() {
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
}`,MT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bT=`#ifdef USE_SKINNING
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
#endif`,wT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ST=`#ifdef USE_SKINNING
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
#endif`,TT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ET=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RT=`#ifdef USE_TRANSMISSION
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
#endif`,IT=`#ifdef USE_TRANSMISSION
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
#endif`,PT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,NT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FT=`uniform sampler2D t2D;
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
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VT=`#include <common>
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
}`,HT=`#if DEPTH_PACKING == 3200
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
}`,GT=`#define DISTANCE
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
}`,WT=`#define DISTANCE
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
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YT=`uniform float scale;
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
}`,ZT=`uniform vec3 diffuse;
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
}`,$T=`#include <common>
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
}`,JT=`uniform vec3 diffuse;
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
}`,KT=`#define LAMBERT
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
}`,jT=`#define LAMBERT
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
}`,QT=`#define MATCAP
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
}`,eA=`#define MATCAP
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
}`,tA=`#define NORMAL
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
}`,nA=`#define NORMAL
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
}`,iA=`#define PHONG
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
}`,sA=`#define PHONG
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
}`,rA=`#define STANDARD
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
}`,oA=`#define STANDARD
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
}`,aA=`#define TOON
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
}`,cA=`#define TOON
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
}`,lA=`uniform float size;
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
}`,uA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,fA=`uniform vec3 color;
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
}`,dA=`uniform float rotation;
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
}`,pA=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:FS,alphahash_pars_fragment:zS,alphamap_fragment:kS,alphamap_pars_fragment:OS,alphatest_fragment:BS,alphatest_pars_fragment:VS,aomap_fragment:HS,aomap_pars_fragment:GS,batching_pars_vertex:WS,batching_vertex:XS,begin_vertex:qS,beginnormal_vertex:YS,bsdfs:ZS,iridescence_fragment:$S,bumpmap_pars_fragment:JS,clipping_planes_fragment:KS,clipping_planes_pars_fragment:jS,clipping_planes_pars_vertex:QS,clipping_planes_vertex:e2,color_fragment:t2,color_pars_fragment:n2,color_pars_vertex:i2,color_vertex:s2,common:r2,cube_uv_reflection_fragment:o2,defaultnormal_vertex:a2,displacementmap_pars_vertex:c2,displacementmap_vertex:l2,emissivemap_fragment:u2,emissivemap_pars_fragment:h2,colorspace_fragment:f2,colorspace_pars_fragment:d2,envmap_fragment:p2,envmap_common_pars_fragment:m2,envmap_pars_fragment:g2,envmap_pars_vertex:x2,envmap_physical_pars_fragment:C2,envmap_vertex:v2,fog_vertex:y2,fog_pars_vertex:_2,fog_fragment:M2,fog_pars_fragment:b2,gradientmap_pars_fragment:w2,lightmap_pars_fragment:S2,lights_lambert_fragment:T2,lights_lambert_pars_fragment:A2,lights_pars_begin:E2,lights_toon_fragment:R2,lights_toon_pars_fragment:I2,lights_phong_fragment:P2,lights_phong_pars_fragment:L2,lights_physical_fragment:D2,lights_physical_pars_fragment:U2,lights_fragment_begin:N2,lights_fragment_maps:F2,lights_fragment_end:z2,logdepthbuf_fragment:k2,logdepthbuf_pars_fragment:O2,logdepthbuf_pars_vertex:B2,logdepthbuf_vertex:V2,map_fragment:H2,map_pars_fragment:G2,map_particle_fragment:W2,map_particle_pars_fragment:X2,metalnessmap_fragment:q2,metalnessmap_pars_fragment:Y2,morphinstance_vertex:Z2,morphcolor_vertex:$2,morphnormal_vertex:J2,morphtarget_pars_vertex:K2,morphtarget_vertex:j2,normal_fragment_begin:Q2,normal_fragment_maps:eT,normal_pars_fragment:tT,normal_pars_vertex:nT,normal_vertex:iT,normalmap_pars_fragment:sT,clearcoat_normal_fragment_begin:rT,clearcoat_normal_fragment_maps:oT,clearcoat_pars_fragment:aT,iridescence_pars_fragment:cT,opaque_fragment:lT,packing:uT,premultiplied_alpha_fragment:hT,project_vertex:fT,dithering_fragment:dT,dithering_pars_fragment:pT,roughnessmap_fragment:mT,roughnessmap_pars_fragment:gT,shadowmap_pars_fragment:xT,shadowmap_pars_vertex:vT,shadowmap_vertex:yT,shadowmask_pars_fragment:_T,skinbase_vertex:MT,skinning_pars_vertex:bT,skinning_vertex:wT,skinnormal_vertex:ST,specularmap_fragment:TT,specularmap_pars_fragment:AT,tonemapping_fragment:ET,tonemapping_pars_fragment:CT,transmission_fragment:RT,transmission_pars_fragment:IT,uv_pars_fragment:PT,uv_pars_vertex:LT,uv_vertex:DT,worldpos_vertex:UT,background_vert:NT,background_frag:FT,backgroundCube_vert:zT,backgroundCube_frag:kT,cube_vert:OT,cube_frag:BT,depth_vert:VT,depth_frag:HT,distanceRGBA_vert:GT,distanceRGBA_frag:WT,equirect_vert:XT,equirect_frag:qT,linedashed_vert:YT,linedashed_frag:ZT,meshbasic_vert:$T,meshbasic_frag:JT,meshlambert_vert:KT,meshlambert_frag:jT,meshmatcap_vert:QT,meshmatcap_frag:eA,meshnormal_vert:tA,meshnormal_frag:nA,meshphong_vert:iA,meshphong_frag:sA,meshphysical_vert:rA,meshphysical_frag:oA,meshtoon_vert:aA,meshtoon_frag:cA,points_vert:lA,points_frag:uA,shadow_vert:hA,shadow_frag:fA,sprite_vert:dA,sprite_frag:pA},ft={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Er={basic:{uniforms:is([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:is([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ot(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:is([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:is([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:is([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ot(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:is([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:is([ft.points,ft.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:is([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:is([ft.common,ft.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:is([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:is([ft.sprite,ft.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:is([ft.common,ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:is([ft.lights,ft.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Er.physical={uniforms:is([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var kd={r:0,b:0,g:0},$a=new ts,mA=new Et;function gA(n,e,t,i,s,r,o){let a=new ot(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Ou)?(u===void 0&&(u=new Ht(new Ci(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Za(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$a.copy(y.backgroundRotation),$a.x*=-1,$a.y*=-1,$a.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($a.y*=-1,$a.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mA.makeRotationFromEuler($a)),u.material.toneMapped=mn.getTransfer(M.colorSpace)!==Cn,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ht(new Mn(2,2),new jn({name:"BackgroundMaterial",uniforms:Za(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mn.getTransfer(M.colorSpace)!==Cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(kd,ug(n)),i.buffers.color.setClear(kd.r,kd.g,kd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:_}}function xA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,C,I,D,k){let U=!1,H=h(D,I,C);r!==H&&(r=H,l(r.object)),U=d(b,D,I,k),U&&g(b,D,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(b,C,I,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,C,I){let D=I.wireframe===!0,k=i[b.id];k===void 0&&(k={},i[b.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let H=U[D];return H===void 0&&(H=f(c()),U[D]=H),H}function f(b){let C=[],I=[],D=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,C,I,D){let k=r.attributes,U=C.attributes,H=0,ne=I.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let ve=k[Y],te=U[Y];if(te===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),ve===void 0||ve.attribute!==te||te&&ve.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(b,C,I,D){let k={},U=C.attributes,H=0,ne=I.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let ve=U[Y];ve===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor));let te={};te.attribute=ve,ve&&ve.data&&(te.data=ve.data),k[Y]=te,H++}r.attributes=k,r.attributesNum=H,r.index=D}function x(){let b=r.newAttributes;for(let C=0,I=b.length;C<I;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let I=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;I[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),k[b]!==C&&(n.vertexAttribDivisor(b,C),k[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==b[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(b,C,I,D,k,U,H){H===!0?n.vertexAttribIPointer(b,C,I,k,U):n.vertexAttribPointer(b,C,I,D,k,U)}function y(b,C,I,D){x();let k=D.attributes,U=I.getAttributes(),H=C.defaultAttributeValues;for(let ne in U){let Y=U[ne];if(Y.location>=0){let de=k[ne];if(de===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){let ve=de.normalized,te=de.itemSize,be=e.get(de);if(be===void 0)continue;let ee=be.buffer,le=be.type,B=be.bytesPerElement,z=le===n.INT||le===n.UNSIGNED_INT||de.gpuType===nd;if(de.isInterleavedBufferAttribute){let O=de.data,Z=O.stride,ce=de.offset;if(O.isInstancedInterleavedBuffer){for(let ye=0;ye<Y.locationSize;ye++)p(Y.location+ye,O.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ye=0;ye<Y.locationSize;ye++)m(Y.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ye=0;ye<Y.locationSize;ye++)v(Y.location+ye,te/Y.locationSize,le,ve,Z*B,(ce+te/Y.locationSize*ye)*B,z)}else{if(de.isInstancedBufferAttribute){for(let O=0;O<Y.locationSize;O++)p(Y.location+O,de.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let O=0;O<Y.locationSize;O++)m(Y.location+O);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let O=0;O<Y.locationSize;O++)v(Y.location+O,te/Y.locationSize,le,ve,te*B,te/Y.locationSize*O*B,z)}}else if(H!==void 0){let ve=H[ne];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(Y.location,ve);break;case 3:n.vertexAttrib3fv(Y.location,ve);break;case 4:n.vertexAttrib4fv(Y.location,ve);break;default:n.vertexAttrib1fv(Y.location,ve)}}}}_()}function M(){A();for(let b in i){let C=i[b];for(let I in C){let D=C[I];for(let k in D)u(D[k].object),delete D[k];delete C[I]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let I in C){let D=C[I];for(let k in D)u(D[k].object),delete D[k];delete C[I]}delete i[b.id]}function S(b){for(let C in i){let I=i[C];if(I[b.id]===void 0)continue;let D=I[b.id];for(let k in D)u(D[k].object),delete D[k];delete I[b.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function vA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function yA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ns&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==gr&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:T}}function _A(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(g,f,v,d);for(let M=0;M!==v;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function MA(n){let e=new WeakMap;function t(o,a){return a===Qf?o.mapping=Ga:a===ed&&(o.mapping=Wa),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qf||a===ed)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Cf(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ol=4,N1=[.125,.215,.35,.446,.526,.582],ja=20,mg=new Ha,F1=new ot,gg=null,xg=0,vg=0,yg=!1,Ka=(1+Math.sqrt(5))/2,rl=1/Ka,z1=[new F(-Ka,rl,0),new F(Ka,rl,0),new F(-rl,0,Ka),new F(rl,0,Ka),new F(0,Ka,-rl),new F(0,Ka,rl),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],bA=new F,Vd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=bA}=r;gg=this._renderer.getRenderTarget(),xg=this._renderer.getActiveCubeFace(),vg=this._renderer.getActiveMipmapLevel(),yg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gg,xg,vg),this._renderer.xr.enabled=yg,e.scissorTest=!1,Od(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ga||e.mapping===Wa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gg=this._renderer.getRenderTarget(),xg=this._renderer.getActiveCubeFace(),vg=this._renderer.getActiveMipmapLevel(),yg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gi,minFilter:Gi,generateMipmaps:!1,type:Yo,format:ns,colorSpace:Da,depthBuffer:!1},s=k1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wA(r)),this._blurMaterial=SA(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,mg)}_sceneToCubeUV(e,t,i,s,r){let c=new Qn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(F1),h.toneMapping=lo,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ua({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),m=new Ht(new Ci,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(F1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let M=this._cubeSize;Od(s,y*M,v>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ga||e.mapping===Wa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=B1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Od(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,mg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=z1[(s-r-1)%z1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ja-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ja;m>ja&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ja}`);let p=[],_=0;for(let S=0;S<ja;++S){let A=S/x,w=Math.exp(-A*A/2);p.push(w),S===0?_+=w:S<m&&(_+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],M=3*y*(s>v-ol?s-v+ol:0),T=4*(this._cubeSize-y);Od(t,M,T,3*y,2*y),c.setRenderTarget(t),c.render(h,mg)}};function wA(n){let e=[],t=[],i=[],s=n,r=n-ol+1+N1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ol?c=N1[o-n+ol-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,w=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(w,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];y.set(b,p*g*T)}let M=new Tn;M.setAttribute("position",new Yt(_,x)),M.setAttribute("uv",new Yt(v,m)),M.setAttribute("faceIndex",new Yt(y,p)),e.push(M),s>ol&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function k1(n,e,t){let i=new _s(n,e,t);return i.texture.mapping=Ou,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Od(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function SA(n,e,t){let i=new Float32Array(ja),s=new F(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:ja,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ig(),fragmentShader:`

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
		`,blending:co,depthTest:!1,depthWrite:!1})}function O1(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ig(),fragmentShader:`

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
		`,blending:co,depthTest:!1,depthWrite:!1})}function B1(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ig(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:co,depthTest:!1,depthWrite:!1})}function Ig(){return`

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
	`}function TA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qf||c===ed,u=c===Ga||c===Wa;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Vd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function AA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function EA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],T=_[v+1],S=_[v+2];f.push(M,T,T,S,S,M)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,T=v+1,S=v+2;f.push(M,T,T,S,S,M)}}else return;let m=new(lg(f)?pu:du)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function CA(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function RA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function IA(n,e,t){let i=new WeakMap,s=new Zt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*M*4*h),S=new fu(T,y,M,h);S.type=gr,S.needsUpdate=!0;let A=v*4;for(let b=0;b<h;b++){let C=m[b],I=p[b],D=_[b],k=y*M*4*b;for(let U=0;U<C.count;U++){let H=U*A;d===!0&&(s.fromBufferAttribute(C,U),T[k+H+0]=s.x,T[k+H+1]=s.y,T[k+H+2]=s.z,T[k+H+3]=0),g===!0&&(s.fromBufferAttribute(I,U),T[k+H+4]=s.x,T[k+H+5]=s.y,T[k+H+6]=s.z,T[k+H+7]=0),x===!0&&(s.fromBufferAttribute(D,U),T[k+H+8]=s.x,T[k+H+9]=s.y,T[k+H+10]=s.z,T[k+H+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new Ze(y,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function PA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ry=new zn,V1=new Fa(1,1),oy=new fu,ay=new Af,cy=new gu,H1=[],G1=[],W1=new Float32Array(16),X1=new Float32Array(9),q1=new Float32Array(4);function ll(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=H1[s];if(r===void 0&&(r=new Float32Array(s),H1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ri(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ii(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hd(n,e){let t=G1[e];t===void 0&&(t=new Int32Array(e),G1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function LA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function DA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2fv(this.addr,e),Ii(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ri(t,e))return;n.uniform3fv(this.addr,e),Ii(t,e)}}function NA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4fv(this.addr,e),Ii(t,e)}}function FA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;q1.set(i),n.uniformMatrix2fv(this.addr,!1,q1),Ii(t,i)}}function zA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;X1.set(i),n.uniformMatrix3fv(this.addr,!1,X1),Ii(t,i)}}function kA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;W1.set(i),n.uniformMatrix4fv(this.addr,!1,W1),Ii(t,i)}}function OA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function BA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2iv(this.addr,e),Ii(t,e)}}function VA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3iv(this.addr,e),Ii(t,e)}}function HA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4iv(this.addr,e),Ii(t,e)}}function GA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2uiv(this.addr,e),Ii(t,e)}}function XA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3uiv(this.addr,e),Ii(t,e)}}function qA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4uiv(this.addr,e),Ii(t,e)}}function YA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(V1.compareFunction=og,r=V1):r=ry,t.setTexture2D(e||r,s)}function ZA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ay,s)}function $A(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cy,s)}function JA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||oy,s)}function KA(n){switch(n){case 5126:return LA;case 35664:return DA;case 35665:return UA;case 35666:return NA;case 35674:return FA;case 35675:return zA;case 35676:return kA;case 5124:case 35670:return OA;case 35667:case 35671:return BA;case 35668:case 35672:return VA;case 35669:case 35673:return HA;case 5125:return GA;case 36294:return WA;case 36295:return XA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return $A;case 36289:case 36303:case 36311:case 36292:return JA}}function jA(n,e){n.uniform1fv(this.addr,e)}function QA(n,e){let t=ll(e,this.size,2);n.uniform2fv(this.addr,t)}function eE(n,e){let t=ll(e,this.size,3);n.uniform3fv(this.addr,t)}function tE(n,e){let t=ll(e,this.size,4);n.uniform4fv(this.addr,t)}function nE(n,e){let t=ll(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iE(n,e){let t=ll(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sE(n,e){let t=ll(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rE(n,e){n.uniform1iv(this.addr,e)}function oE(n,e){n.uniform2iv(this.addr,e)}function aE(n,e){n.uniform3iv(this.addr,e)}function cE(n,e){n.uniform4iv(this.addr,e)}function lE(n,e){n.uniform1uiv(this.addr,e)}function uE(n,e){n.uniform2uiv(this.addr,e)}function hE(n,e){n.uniform3uiv(this.addr,e)}function fE(n,e){n.uniform4uiv(this.addr,e)}function dE(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ry,r[o])}function pE(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ay,r[o])}function mE(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cy,r[o])}function gE(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||oy,r[o])}function xE(n){switch(n){case 5126:return jA;case 35664:return QA;case 35665:return eE;case 35666:return tE;case 35674:return nE;case 35675:return iE;case 35676:return sE;case 5124:case 35670:return rE;case 35667:case 35671:return oE;case 35668:case 35672:return aE;case 35669:case 35673:return cE;case 5125:return lE;case 36294:return uE;case 36295:return hE;case 36296:return fE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return pE;case 35680:case 36300:case 36308:case 36293:return mE;case 36289:case 36303:case 36311:case 36292:return gE}}var Mg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=KA(t.type)}},bg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xE(t.type)}},wg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_g=/(\w+)(\])?(\[|\.)?/g;function Y1(n,e){n.seq.push(e),n.map[e.id]=e}function vE(n,e,t){let i=n.name,s=i.length;for(_g.lastIndex=0;;){let r=_g.exec(i),o=_g.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Y1(t,l===void 0?new Mg(a,n,e):new bg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new wg(a),Y1(t,h)),t=h}}}var al=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Z1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yE=37297,_E=0;function ME(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $1=new qt;function bE(n){mn._getMatrix($1,mn.workingColorSpace,n);let e=`mat3( ${$1.elements.map(t=>t.toFixed(4))} )`;switch(mn.getTransfer(n)){case lu:return[e,"LinearTransferOETF"];case Cn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function J1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ME(n.getShaderSource(e),a)}else return r}function wE(n,e){let t=bE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function SE(n,e){let t;switch(e){case c1:t="Linear";break;case l1:t="Reinhard";break;case u1:t="Cineon";break;case h1:t="ACESFilmic";break;case d1:t="AgX";break;case p1:t="Neutral";break;case f1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bd=new F;function TE(){mn.getLuminanceCoefficients(Bd);let n=Bd.x.toFixed(4),e=Bd.y.toFixed(4),t=Bd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wu).join(`
`)}function EE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wu(n){return n!==""}function K1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sg(n){return n.replace(RE,PE)}var IE=new Map;function PE(n,e){let t=jt[e];if(t===void 0){let i=IE.get(e);if(i!==void 0)t=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sg(t)}var LE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q1(n){return n.replace(LE,DE)}function DE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ey(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function UE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ar&&(e="SHADOWMAP_TYPE_VSM"),e}function NE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ga:case Wa:e="ENVMAP_TYPE_CUBE";break;case Ou:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Wa&&(e="ENVMAP_MODE_REFRACTION"),e}function zE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jm:e="ENVMAP_BLENDING_MULTIPLY";break;case o1:e="ENVMAP_BLENDING_MIX";break;case a1:e="ENVMAP_BLENDING_ADD";break}return e}function kE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function OE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=UE(t),l=NE(t),u=FE(t),h=zE(t),f=kE(t),d=AE(t),g=EE(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wu).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wu).join(`
`),p.length>0&&(p+=`
`)):(m=[ey(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wu).join(`
`),p=[ey(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lo?"#define TONE_MAPPING":"",t.toneMapping!==lo?jt.tonemapping_pars_fragment:"",t.toneMapping!==lo?SE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,wE("linearToOutputTexel",t.outputColorSpace),TE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wu).join(`
`)),o=Sg(o),o=K1(o,t),o=j1(o,t),a=Sg(a),a=K1(a,t),a=j1(a,t),o=Q1(o),a=Q1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ag?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ag?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,M=Z1(s,s.VERTEX_SHADER,v),T=Z1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(T)||"",U=I.trim(),H=D.trim(),ne=k.trim(),Y=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,T);else{let ve=J1(s,M,"vertex"),te=J1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ve+`
`+te)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||ne==="")&&(de=!1);de&&(C.diagnostics={runnable:Y,programLog:U,vertexShader:{log:H,prefix:m},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(M),s.deleteShader(T),A=new al(s,x),w=CE(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,yE)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_E++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var BE=0,Tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ag(e),t.set(e,i)),i}},Ag=class{constructor(e){this.id=BE++,this.code=e,this.usedTimes=0}};function VE(n,e,t,i,s,r,o){let a=new Zc,c=new Tg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,C,I,D){let k=I.fog,U=D.geometry,H=w.isMeshStandardMaterial?I.environment:null,ne=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),Y=ne&&ne.mapping===Ou?ne.image.height:null,de=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ve=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,te=ve!==void 0?ve.length:0,be=0;U.morphAttributes.position!==void 0&&(be=1),U.morphAttributes.normal!==void 0&&(be=2),U.morphAttributes.color!==void 0&&(be=3);let ee,le,B,z;if(de){let bt=Er[de];ee=bt.vertexShader,le=bt.fragmentShader}else ee=w.vertexShader,le=w.fragmentShader,c.update(w),B=c.getVertexShaderID(w),z=c.getFragmentShaderID(w);let O=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ce=D.isInstancedMesh===!0,ye=D.isBatchedMesh===!0,De=!!w.map,Ke=!!w.matcap,L=!!ne,_e=!!w.aoMap,Me=!!w.lightMap,ge=!!w.bumpMap,se=!!w.normalMap,Fe=!!w.displacementMap,Te=!!w.emissiveMap,Be=!!w.metalnessMap,yt=!!w.roughnessMap,xt=w.anisotropy>0,P=w.clearcoat>0,R=w.dispersion>0,j=w.iridescence>0,oe=w.sheen>0,Re=w.transmission>0,fe=xt&&!!w.anisotropyMap,lt=P&&!!w.clearcoatMap,qe=P&&!!w.clearcoatNormalMap,ct=P&&!!w.clearcoatRoughnessMap,et=j&&!!w.iridescenceMap,Ue=j&&!!w.iridescenceThicknessMap,We=oe&&!!w.sheenColorMap,rt=oe&&!!w.sheenRoughnessMap,it=!!w.specularMap,Xe=!!w.specularColorMap,dt=!!w.specularIntensityMap,G=Re&&!!w.transmissionMap,ze=Re&&!!w.thicknessMap,Ae=!!w.gradientMap,mt=!!w.alphaMap,Ee=w.alphaTest>0,we=!!w.alphaHash,Q=!!w.extensions,Pe=lo;w.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Pe=n.toneMapping);let tt={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:le,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ye,batchingColor:ye&&D._colorsTexture!==null,instancing:ce,instancingColor:ce&&D.instanceColor!==null,instancingMorph:ce&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Da,alphaToCoverage:!!w.alphaToCoverage,map:De,matcap:Ke,envMap:L,envMapMode:L&&ne.mapping,envMapCubeUVHeight:Y,aoMap:_e,lightMap:Me,bumpMap:ge,normalMap:se,displacementMap:f&&Fe,emissiveMap:Te,normalMapObjectSpace:se&&w.normalMapType===v1,normalMapTangentSpace:se&&w.normalMapType===rg,metalnessMap:Be,roughnessMap:yt,anisotropy:xt,anisotropyMap:fe,clearcoat:P,clearcoatMap:lt,clearcoatNormalMap:qe,clearcoatRoughnessMap:ct,dispersion:R,iridescence:j,iridescenceMap:et,iridescenceThicknessMap:Ue,sheen:oe,sheenColorMap:We,sheenRoughnessMap:rt,specularMap:it,specularColorMap:Xe,specularIntensityMap:dt,transmission:Re,transmissionMap:G,thicknessMap:ze,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===Ia&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:Ee,alphaHash:we,combine:w.combine,mapUv:De&&x(w.map.channel),aoMapUv:_e&&x(w.aoMap.channel),lightMapUv:Me&&x(w.lightMap.channel),bumpMapUv:ge&&x(w.bumpMap.channel),normalMapUv:se&&x(w.normalMap.channel),displacementMapUv:Fe&&x(w.displacementMap.channel),emissiveMapUv:Te&&x(w.emissiveMap.channel),metalnessMapUv:Be&&x(w.metalnessMap.channel),roughnessMapUv:yt&&x(w.roughnessMap.channel),anisotropyMapUv:fe&&x(w.anisotropyMap.channel),clearcoatMapUv:lt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:rt&&x(w.sheenRoughnessMap.channel),specularMapUv:it&&x(w.specularMap.channel),specularColorMapUv:Xe&&x(w.specularColorMap.channel),specularIntensityMapUv:dt&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:ze&&x(w.thicknessMap.channel),alphaMapUv:mt&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||xt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(De||mt),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:De&&w.map.isVideoTexture===!0&&mn.getTransfer(w.map.colorSpace)===Cn,decodeVideoTextureEmissive:Te&&w.emissiveMap.isVideoTexture===!0&&mn.getTransfer(w.emissiveMap.colorSpace)===Cn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fn,flipSided:w.side===hi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Q&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&w.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=g[w.type],C;if(b){let I=Er[b];C=zd.clone(I.uniforms)}else C=w.uniforms;return C}function M(w,b){let C;for(let I=0,D=u.length;I<D;I++){let k=u[I];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new OE(n,b,w,r),u.push(C)),C}function T(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:A}}function HE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function GE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ny(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||GE),i.length>1&&i.sort(f||ty),s.length>1&&s.sort(f||ty)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function WE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ny,n.set(i,[o])):s>=r.length?(o=new ny,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function XE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ot};break;case"SpotLight":t={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function qE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var YE=0;function ZE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $E(n){let e=new XE,t=qE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new Et,o=new Et;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,M=0,T=0,S=0;l.sort(ZE);for(let w=0,b=l.length;w<b;w++){let C=l[w],I=C.color,D=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*D,h+=I.g*D,f+=I.b*D;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],D);S++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=H,d++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(I).multiplyScalar(D),H.distance=k,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;let ne=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,ne.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=ne.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=U,y++}x++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(I).multiplyScalar(D),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=H,m++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let ne=C.shadow,Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,Y.shadowCameraNear=ne.camera.near,Y.shadowCameraFar=ne.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=H,g++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(D),H.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==M||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=M,A.numLightProbes=S,i.version=YE++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function iy(n){let e=new $E(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function JE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new iy(n),e.set(s,[a])):r>=o.length?(a=new iy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var KE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jE=`uniform sampler2D shadow_pass;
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
}`;function QE(n,e,t){let i=new Kc,s=new Ze,r=new Ze,o=new Zt,a=new zf({depthPacking:x1}),c=new kf,l={},u=t.maxTextureSize,h={[ys]:hi,[hi]:ys,[fn]:fn},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:KE,fragmentShader:jE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Tn;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(T,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(co),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Ar&&this.type===Ar,k=p===Ar&&this.type!==Ar;for(let U=0,H=T.length;U<H;U++){let ne=T[U],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let de=Y.getFrameExtents();if(s.multiply(de),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,Y.mapSize.y=r.y)),Y.map===null||D===!0||k===!0){let te=this.type!==Ar?{minFilter:es,magFilter:es}:{};Y.map!==null&&Y.map.dispose(),Y.map=new _s(s.x,s.y,te),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let ve=Y.getViewportCount();for(let te=0;te<ve;te++){let be=Y.getViewport(te);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),I.viewport(o),Y.updateMatrices(ne,te),i=Y.getFrustum(),y(S,A,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===Ar&&_(Y,A),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,C)};function _(T,S){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _s(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,A,d,x,null)}function v(T,S,A,w){let b=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=b.uuid,D=S.uuid,k=l[I];k===void 0&&(k={},l[I]=k);let U=k[D];U===void 0&&(U=b.clone(),k[D]=U,S.addEventListener("dispose",M)),b=U}if(b.visible=S.visible,b.wireframe=S.wireframe,w===Ar?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:h[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=A}return b}function y(T,S,A,w,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ar)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let D=e.update(T),k=T.material;if(Array.isArray(k)){let U=D.groups;for(let H=0,ne=U.length;H<ne;H++){let Y=U[H],de=k[Y.materialIndex];if(de&&de.visible){let ve=v(T,de,w,b);T.onBeforeShadow(n,T,S,A,D,ve,Y),n.renderBufferDirect(A,null,D,ve,T,Y),T.onAfterShadow(n,T,S,A,D,ve,Y)}}}else if(k.visible){let U=v(T,k,w,b);T.onBeforeShadow(n,T,S,A,D,U,null),n.renderBufferDirect(A,null,D,U,T,null),T.onAfterShadow(n,T,S,A,D,U,null)}}let I=T.children;for(let D=0,k=I.length;D<k;D++)y(I[D],S,A,w,b)}function M(T){T.target.removeEventListener("dispose",M);for(let A in l){let w=l[A],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var e3={[qf]:Yf,[Zf]:Kf,[$f]:jf,[Pa]:Jf,[Yf]:qf,[Kf]:Zf,[jf]:$f,[Jf]:Pa};function t3(n,e){function t(){let G=!1,ze=new Zt,Ae=null,mt=new Zt(0,0,0,0);return{setMask:function(Ee){Ae!==Ee&&!G&&(n.colorMask(Ee,Ee,Ee,Ee),Ae=Ee)},setLocked:function(Ee){G=Ee},setClear:function(Ee,we,Q,Pe,tt){tt===!0&&(Ee*=Pe,we*=Pe,Q*=Pe),ze.set(Ee,we,Q,Pe),mt.equals(ze)===!1&&(n.clearColor(Ee,we,Q,Pe),mt.copy(ze))},reset:function(){G=!1,Ae=null,mt.set(-1,0,0,0)}}}function i(){let G=!1,ze=!1,Ae=null,mt=null,Ee=null;return{setReversed:function(we){if(ze!==we){let Q=e.get("EXT_clip_control");we?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ze=we;let Pe=Ee;Ee=null,this.setClear(Pe)}},getReversed:function(){return ze},setTest:function(we){we?O(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(we){Ae!==we&&!G&&(n.depthMask(we),Ae=we)},setFunc:function(we){if(ze&&(we=e3[we]),mt!==we){switch(we){case qf:n.depthFunc(n.NEVER);break;case Yf:n.depthFunc(n.ALWAYS);break;case Zf:n.depthFunc(n.LESS);break;case Pa:n.depthFunc(n.LEQUAL);break;case $f:n.depthFunc(n.EQUAL);break;case Jf:n.depthFunc(n.GEQUAL);break;case Kf:n.depthFunc(n.GREATER);break;case jf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=we}},setLocked:function(we){G=we},setClear:function(we){Ee!==we&&(ze&&(we=1-we),n.clearDepth(we),Ee=we)},reset:function(){G=!1,Ae=null,mt=null,Ee=null,ze=!1}}}function s(){let G=!1,ze=null,Ae=null,mt=null,Ee=null,we=null,Q=null,Pe=null,tt=null;return{setTest:function(bt){G||(bt?O(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(bt){ze!==bt&&!G&&(n.stencilMask(bt),ze=bt)},setFunc:function(bt,At,Bt){(Ae!==bt||mt!==At||Ee!==Bt)&&(n.stencilFunc(bt,At,Bt),Ae=bt,mt=At,Ee=Bt)},setOp:function(bt,At,Bt){(we!==bt||Q!==At||Pe!==Bt)&&(n.stencilOp(bt,At,Bt),we=bt,Q=At,Pe=Bt)},setLocked:function(bt){G=bt},setClear:function(bt){tt!==bt&&(n.clearStencil(bt),tt=bt)},reset:function(){G=!1,ze=null,Ae=null,mt=null,Ee=null,we=null,Q=null,Pe=null,tt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new ot(0,0,0),A=0,w=!1,b=null,C=null,I=null,D=null,k=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ne>=2);let de=null,ve={},te=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ee=new Zt().fromArray(te),le=new Zt().fromArray(be);function B(G,ze,Ae,mt){let Ee=new Uint8Array(4),we=n.createTexture();n.bindTexture(G,we),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<Ae;Q++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ze,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ze+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return we}let z={};z[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(Pa),ge(!1),se(qm),O(n.CULL_FACE),_e(co);function O(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function Z(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function ce(G,ze){return h[G]!==ze?(n.bindFramebuffer(G,ze),h[G]=ze,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ze),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ze),!0):!1}function ye(G,ze){let Ae=d,mt=!1;if(G){Ae=f.get(ze),Ae===void 0&&(Ae=[],f.set(ze,Ae));let Ee=G.textures;if(Ae.length!==Ee.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Q=Ee.length;we<Q;we++)Ae[we]=n.COLOR_ATTACHMENT0+we;Ae.length=Ee.length,mt=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,mt=!0);mt&&n.drawBuffers(Ae)}function De(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let Ke={[Vo]:n.FUNC_ADD,[Gv]:n.FUNC_SUBTRACT,[Wv]:n.FUNC_REVERSE_SUBTRACT};Ke[Xv]=n.MIN,Ke[qv]=n.MAX;let L={[Yv]:n.ZERO,[Zv]:n.ONE,[$v]:n.SRC_COLOR,[wf]:n.SRC_ALPHA,[t1]:n.SRC_ALPHA_SATURATE,[Qv]:n.DST_COLOR,[Kv]:n.DST_ALPHA,[Jv]:n.ONE_MINUS_SRC_COLOR,[Sf]:n.ONE_MINUS_SRC_ALPHA,[e1]:n.ONE_MINUS_DST_COLOR,[jv]:n.ONE_MINUS_DST_ALPHA,[n1]:n.CONSTANT_COLOR,[i1]:n.ONE_MINUS_CONSTANT_COLOR,[s1]:n.CONSTANT_ALPHA,[r1]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(G,ze,Ae,mt,Ee,we,Q,Pe,tt,bt){if(G===co){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),G!==Hv){if(G!==m||bt!==w){if((p!==Vo||y!==Vo)&&(n.blendEquation(n.FUNC_ADD),p=Vo,y=Vo),bt)switch(G){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ym:n.blendFunc(n.ONE,n.ONE);break;case Zm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $m:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ym:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $m:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,v=null,M=null,T=null,S.set(0,0,0),A=0,m=G,w=bt}return}Ee=Ee||ze,we=we||Ae,Q=Q||mt,(ze!==p||Ee!==y)&&(n.blendEquationSeparate(Ke[ze],Ke[Ee]),p=ze,y=Ee),(Ae!==_||mt!==v||we!==M||Q!==T)&&(n.blendFuncSeparate(L[Ae],L[mt],L[we],L[Q]),_=Ae,v=mt,M=we,T=Q),(Pe.equals(S)===!1||tt!==A)&&(n.blendColor(Pe.r,Pe.g,Pe.b,tt),S.copy(Pe),A=tt),m=G,w=!1}function Me(G,ze){G.side===fn?Z(n.CULL_FACE):O(n.CULL_FACE);let Ae=G.side===hi;ze&&(Ae=!Ae),ge(Ae),G.blending===Ia&&G.transparent===!1?_e(co):_e(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let mt=G.stencilWrite;a.setTest(mt),mt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Te(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function se(G){G!==Ov?(O(n.CULL_FACE),G!==C&&(G===qm?n.cullFace(n.BACK):G===Bv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),C=G}function Fe(G){G!==I&&(H&&n.lineWidth(G),I=G)}function Te(G,ze,Ae){G?(O(n.POLYGON_OFFSET_FILL),(D!==ze||k!==Ae)&&(n.polygonOffset(ze,Ae),D=ze,k=Ae)):Z(n.POLYGON_OFFSET_FILL)}function Be(G){G?O(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function yt(G){G===void 0&&(G=n.TEXTURE0+U-1),de!==G&&(n.activeTexture(G),de=G)}function xt(G,ze,Ae){Ae===void 0&&(de===null?Ae=n.TEXTURE0+U-1:Ae=de);let mt=ve[Ae];mt===void 0&&(mt={type:void 0,texture:void 0},ve[Ae]=mt),(mt.type!==G||mt.texture!==ze)&&(de!==Ae&&(n.activeTexture(Ae),de=Ae),n.bindTexture(G,ze||z[G]),mt.type=G,mt.texture=ze)}function P(){let G=ve[de];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(G){ee.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ee.copy(G))}function rt(G){le.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),le.copy(G))}function it(G,ze){let Ae=l.get(ze);Ae===void 0&&(Ae=new WeakMap,l.set(ze,Ae));let mt=Ae.get(G);mt===void 0&&(mt=n.getUniformBlockIndex(ze,G.name),Ae.set(G,mt))}function Xe(G,ze){let mt=l.get(ze).get(G);c.get(ze)!==mt&&(n.uniformBlockBinding(ze,mt,G.__bindingPointIndex),c.set(ze,mt))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,ve={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new ot(0,0,0),A=0,w=!1,b=null,C=null,I=null,D=null,k=null,ee.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:Z,bindFramebuffer:ce,drawBuffers:ye,useProgram:De,setBlending:_e,setMaterial:Me,setFlipSided:ge,setCullFace:se,setLineWidth:Fe,setPolygonOffset:Te,setScissorTest:Be,activeTexture:yt,bindTexture:xt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:et,texImage3D:Ue,updateUBOMapping:it,uniformBlockBinding:Xe,texStorage2D:qe,texStorage3D:ct,texSubImage2D:oe,texSubImage3D:Re,compressedTexSubImage2D:fe,compressedTexSubImage3D:lt,scissor:We,viewport:rt,reset:dt}}function n3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):hu("canvas")}function x(P,R,j){let oe=1,Re=xt(P);if((Re.width>j||Re.height>j)&&(oe=j/Math.max(Re.width,Re.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let fe=Math.floor(oe*Re.width),lt=Math.floor(oe*Re.height);h===void 0&&(h=g(fe,lt));let qe=R?g(fe,lt):h;return qe.width=fe,qe.height=lt,qe.getContext("2d").drawImage(P,0,0,fe,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+fe+"x"+lt+")."),qe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,j,oe,Re=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe=R;if(R===n.RED&&(j===n.FLOAT&&(fe=n.R32F),j===n.HALF_FLOAT&&(fe=n.R16F),j===n.UNSIGNED_BYTE&&(fe=n.R8)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.R8UI),j===n.UNSIGNED_SHORT&&(fe=n.R16UI),j===n.UNSIGNED_INT&&(fe=n.R32UI),j===n.BYTE&&(fe=n.R8I),j===n.SHORT&&(fe=n.R16I),j===n.INT&&(fe=n.R32I)),R===n.RG&&(j===n.FLOAT&&(fe=n.RG32F),j===n.HALF_FLOAT&&(fe=n.RG16F),j===n.UNSIGNED_BYTE&&(fe=n.RG8)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RG8UI),j===n.UNSIGNED_SHORT&&(fe=n.RG16UI),j===n.UNSIGNED_INT&&(fe=n.RG32UI),j===n.BYTE&&(fe=n.RG8I),j===n.SHORT&&(fe=n.RG16I),j===n.INT&&(fe=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),j===n.UNSIGNED_INT&&(fe=n.RGB32UI),j===n.BYTE&&(fe=n.RGB8I),j===n.SHORT&&(fe=n.RGB16I),j===n.INT&&(fe=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),j===n.UNSIGNED_INT&&(fe=n.RGBA32UI),j===n.BYTE&&(fe=n.RGBA8I),j===n.SHORT&&(fe=n.RGBA16I),j===n.INT&&(fe=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),R===n.RGBA){let lt=Re?lu:mn.getTransfer(oe);j===n.FLOAT&&(fe=n.RGBA32F),j===n.HALF_FLOAT&&(fe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(fe=lt===Cn?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(P,R){let j;return P?R===null||R===qo||R===il?j=n.DEPTH24_STENCIL8:R===gr?j=n.DEPTH32F_STENCIL8:R===nl&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===qo||R===il?j=n.DEPTH_COMPONENT24:R===gr?j=n.DEPTH_COMPONENT32F:R===nl&&(j=n.DEPTH_COMPONENT16),j}function M(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==es&&P.minFilter!==Gi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function T(P){let R=P.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&u.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),b(R)}function A(P){let R=i.get(P);if(R.__webglInit===void 0)return;let j=P.source,oe=f.get(j);if(oe){let Re=oe[R.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&w(P),Object.keys(oe).length===0&&f.delete(j)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let j=P.source,oe=f.get(j);delete oe[R.__cacheKey],o.memory.textures--}function b(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(R.__webglFramebuffer[oe]))for(let Re=0;Re<R.__webglFramebuffer[oe].length;Re++)n.deleteFramebuffer(R.__webglFramebuffer[oe][Re]);else n.deleteFramebuffer(R.__webglFramebuffer[oe]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[oe])}else{if(Array.isArray(R.__webglFramebuffer))for(let oe=0;oe<R.__webglFramebuffer.length;oe++)n.deleteFramebuffer(R.__webglFramebuffer[oe]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let oe=0;oe<R.__webglColorRenderbuffer.length;oe++)R.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[oe]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=P.textures;for(let oe=0,Re=j.length;oe<Re;oe++){let fe=i.get(j[oe]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(j[oe])}i.remove(P)}let C=0;function I(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function k(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function U(P,R){let j=i.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let oe=P.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(j,P,R);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function H(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){z(j,P,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function ne(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){z(j,P,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function Y(P,R){let j=i.get(P);if(P.version>0&&j.__version!==P.version){O(j,P,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let de={[dr]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},ve={[es]:n.NEAREST,[td]:n.NEAREST_MIPMAP_NEAREST,[Xa]:n.NEAREST_MIPMAP_LINEAR,[Gi]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},te={[y1]:n.NEVER,[T1]:n.ALWAYS,[_1]:n.LESS,[og]:n.LEQUAL,[M1]:n.EQUAL,[S1]:n.GEQUAL,[b1]:n.GREATER,[w1]:n.NOTEQUAL};function be(P,R){if(R.type===gr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Gi||R.magFilter===tl||R.magFilter===Xa||R.magFilter===js||R.minFilter===Gi||R.minFilter===tl||R.minFilter===Xa||R.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,de[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,de[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,de[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ve[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ve[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,te[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===es||R.minFilter!==Xa&&R.minFilter!==js||R.type===gr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(P,R){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T));let oe=R.source,Re=f.get(oe);Re===void 0&&(Re={},f.set(oe,Re));let fe=k(R);if(fe!==P.__cacheKey){Re[fe]===void 0&&(Re[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Re[fe].usedTimes++;let lt=Re[P.__cacheKey];lt!==void 0&&(Re[P.__cacheKey].usedTimes--,lt.usedTimes===0&&w(R)),P.__cacheKey=fe,P.__webglTexture=Re[fe].texture}return j}function le(P,R,j){return Math.floor(Math.floor(P/j)/R)}function B(P,R,j,oe){let fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,oe,R.data);else{fe.sort((Ue,We)=>Ue.start-We.start);let lt=0;for(let Ue=1;Ue<fe.length;Ue++){let We=fe[lt],rt=fe[Ue],it=We.start+We.count,Xe=le(rt.start,R.width,4),dt=le(We.start,R.width,4);rt.start<=it+1&&Xe===dt&&le(rt.start+rt.count-1,R.width,4)===Xe?We.count=Math.max(We.count,rt.start+rt.count-We.start):(++lt,fe[lt]=rt)}fe.length=lt+1;let qe=n.getParameter(n.UNPACK_ROW_LENGTH),ct=n.getParameter(n.UNPACK_SKIP_PIXELS),et=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Ue=0,We=fe.length;Ue<We;Ue++){let rt=fe[Ue],it=Math.floor(rt.start/4),Xe=Math.ceil(rt.count/4),dt=it%R.width,G=Math.floor(it/R.width),ze=Xe,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,dt,G,ze,Ae,j,oe,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,qe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,et)}}function z(P,R,j){let oe=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=n.TEXTURE_3D);let Re=ee(P,R),fe=R.source;t.bindTexture(oe,P.__webglTexture,n.TEXTURE0+j);let lt=i.get(fe);if(fe.version!==lt.__version||Re===!0){t.activeTexture(n.TEXTURE0+j);let qe=mn.getPrimaries(mn.workingColorSpace),ct=R.colorSpace===zs?null:mn.getPrimaries(R.colorSpace),et=R.colorSpace===zs||qe===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Ue=x(R.image,!1,s.maxTextureSize);Ue=yt(R,Ue);let We=r.convert(R.format,R.colorSpace),rt=r.convert(R.type),it=v(R.internalFormat,We,rt,R.colorSpace,R.isVideoTexture);be(oe,R);let Xe,dt=R.mipmaps,G=R.isVideoTexture!==!0,ze=lt.__version===void 0||Re===!0,Ae=fe.dataReady,mt=M(R,Ue);if(R.isDepthTexture)it=y(R.format===sl,R.type),ze&&(G?t.texStorage2D(n.TEXTURE_2D,1,it,Ue.width,Ue.height):t.texImage2D(n.TEXTURE_2D,0,it,Ue.width,Ue.height,0,We,rt,null));else if(R.isDataTexture)if(dt.length>0){G&&ze&&t.texStorage2D(n.TEXTURE_2D,mt,it,dt[0].width,dt[0].height);for(let Ee=0,we=dt.length;Ee<we;Ee++)Xe=dt[Ee],G?Ae&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Xe.width,Xe.height,We,rt,Xe.data):t.texImage2D(n.TEXTURE_2D,Ee,it,Xe.width,Xe.height,0,We,rt,Xe.data);R.generateMipmaps=!1}else G?(ze&&t.texStorage2D(n.TEXTURE_2D,mt,it,Ue.width,Ue.height),Ae&&B(R,Ue,We,rt)):t.texImage2D(n.TEXTURE_2D,0,it,Ue.width,Ue.height,0,We,rt,Ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){G&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,it,dt[0].width,dt[0].height,Ue.depth);for(let Ee=0,we=dt.length;Ee<we;Ee++)if(Xe=dt[Ee],R.format!==ns)if(We!==null)if(G){if(Ae)if(R.layerUpdates.size>0){let Q=pg(Xe.width,Xe.height,R.format,R.type);for(let Pe of R.layerUpdates){let tt=Xe.data.subarray(Pe*Q/Xe.data.BYTES_PER_ELEMENT,(Pe+1)*Q/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,Pe,Xe.width,Xe.height,1,We,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Xe.width,Xe.height,Ue.depth,We,Xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,it,Xe.width,Xe.height,Ue.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,Xe.width,Xe.height,Ue.depth,We,rt,Xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,it,Xe.width,Xe.height,Ue.depth,0,We,rt,Xe.data)}else{G&&ze&&t.texStorage2D(n.TEXTURE_2D,mt,it,dt[0].width,dt[0].height);for(let Ee=0,we=dt.length;Ee<we;Ee++)Xe=dt[Ee],R.format!==ns?We!==null?G?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,Xe.width,Xe.height,We,Xe.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,it,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ae&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,Xe.width,Xe.height,We,rt,Xe.data):t.texImage2D(n.TEXTURE_2D,Ee,it,Xe.width,Xe.height,0,We,rt,Xe.data)}else if(R.isDataArrayTexture)if(G){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,it,Ue.width,Ue.height,Ue.depth),Ae)if(R.layerUpdates.size>0){let Ee=pg(Ue.width,Ue.height,R.format,R.type);for(let we of R.layerUpdates){let Q=Ue.data.subarray(we*Ee/Ue.data.BYTES_PER_ELEMENT,(we+1)*Ee/Ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,Ue.width,Ue.height,1,We,rt,Q)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,We,rt,Ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Ue.width,Ue.height,Ue.depth,0,We,rt,Ue.data);else if(R.isData3DTexture)G?(ze&&t.texStorage3D(n.TEXTURE_3D,mt,it,Ue.width,Ue.height,Ue.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,We,rt,Ue.data)):t.texImage3D(n.TEXTURE_3D,0,it,Ue.width,Ue.height,Ue.depth,0,We,rt,Ue.data);else if(R.isFramebufferTexture){if(ze)if(G)t.texStorage2D(n.TEXTURE_2D,mt,it,Ue.width,Ue.height);else{let Ee=Ue.width,we=Ue.height;for(let Q=0;Q<mt;Q++)t.texImage2D(n.TEXTURE_2D,Q,it,Ee,we,0,We,rt,null),Ee>>=1,we>>=1}}else if(dt.length>0){if(G&&ze){let Ee=xt(dt[0]);t.texStorage2D(n.TEXTURE_2D,mt,it,Ee.width,Ee.height)}for(let Ee=0,we=dt.length;Ee<we;Ee++)Xe=dt[Ee],G?Ae&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,We,rt,Xe):t.texImage2D(n.TEXTURE_2D,Ee,it,We,rt,Xe);R.generateMipmaps=!1}else if(G){if(ze){let Ee=xt(Ue);t.texStorage2D(n.TEXTURE_2D,mt,it,Ee.width,Ee.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,rt,Ue)}else t.texImage2D(n.TEXTURE_2D,0,it,We,rt,Ue);m(R)&&p(oe),lt.__version=fe.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function O(P,R,j){if(R.image.length!==6)return;let oe=ee(P,R),Re=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let fe=i.get(Re);if(Re.version!==fe.__version||oe===!0){t.activeTexture(n.TEXTURE0+j);let lt=mn.getPrimaries(mn.workingColorSpace),qe=R.colorSpace===zs?null:mn.getPrimaries(R.colorSpace),ct=R.colorSpace===zs||lt===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let et=R.isCompressedTexture||R.image[0].isCompressedTexture,Ue=R.image[0]&&R.image[0].isDataTexture,We=[];for(let we=0;we<6;we++)!et&&!Ue?We[we]=x(R.image[we],!0,s.maxCubemapSize):We[we]=Ue?R.image[we].image:R.image[we],We[we]=yt(R,We[we]);let rt=We[0],it=r.convert(R.format,R.colorSpace),Xe=r.convert(R.type),dt=v(R.internalFormat,it,Xe,R.colorSpace),G=R.isVideoTexture!==!0,ze=fe.__version===void 0||oe===!0,Ae=Re.dataReady,mt=M(R,rt);be(n.TEXTURE_CUBE_MAP,R);let Ee;if(et){G&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,dt,rt.width,rt.height);for(let we=0;we<6;we++){Ee=We[we].mipmaps;for(let Q=0;Q<Ee.length;Q++){let Pe=Ee[Q];R.format!==ns?it!==null?G?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q,0,0,Pe.width,Pe.height,it,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q,0,0,Pe.width,Pe.height,it,Xe,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q,dt,Pe.width,Pe.height,0,it,Xe,Pe.data)}}}else{if(Ee=R.mipmaps,G&&ze){Ee.length>0&&mt++;let we=xt(We[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,dt,we.width,we.height)}for(let we=0;we<6;we++)if(Ue){G?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,We[we].width,We[we].height,it,Xe,We[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,dt,We[we].width,We[we].height,0,it,Xe,We[we].data);for(let Q=0;Q<Ee.length;Q++){let tt=Ee[Q].image[we].image;G?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q+1,0,0,tt.width,tt.height,it,Xe,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q+1,dt,tt.width,tt.height,0,it,Xe,tt.data)}}else{G?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,it,Xe,We[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,dt,it,Xe,We[we]);for(let Q=0;Q<Ee.length;Q++){let Pe=Ee[Q];G?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q+1,0,0,it,Xe,Pe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Q+1,dt,it,Xe,Pe.image[we])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),fe.__version=Re.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Z(P,R,j,oe,Re,fe){let lt=r.convert(j.format,j.colorSpace),qe=r.convert(j.type),ct=v(j.internalFormat,lt,qe,j.colorSpace),et=i.get(R),Ue=i.get(j);if(Ue.__renderTarget=R,!et.__hasExternalTextures){let We=Math.max(1,R.width>>fe),rt=Math.max(1,R.height>>fe);Re===n.TEXTURE_3D||Re===n.TEXTURE_2D_ARRAY?t.texImage3D(Re,fe,ct,We,rt,R.depth,0,lt,qe,null):t.texImage2D(Re,fe,ct,We,rt,0,lt,qe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Re,Ue.__webglTexture,0,Fe(R)):(Re===n.TEXTURE_2D||Re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,Re,Ue.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let oe=R.depthTexture,Re=oe&&oe.isDepthTexture?oe.type:null,fe=y(R.stencilBuffer,Re),lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=Fe(R);Te(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,fe,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,fe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,fe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,P)}else{let oe=R.textures;for(let Re=0;Re<oe.length;Re++){let fe=oe[Re],lt=r.convert(fe.format,fe.colorSpace),qe=r.convert(fe.type),ct=v(fe.internalFormat,lt,qe,fe.colorSpace),et=Fe(R);j&&Te(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,ct,R.width,R.height):Te(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,ct,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ct,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=i.get(R.depthTexture);oe.__renderTarget=R,(!oe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let Re=oe.__webglTexture,fe=Fe(R);if(R.depthTexture.format===Gc)Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Re,0);else if(R.depthTexture.format===sl)Te(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Re,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function De(P){let R=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),oe){let Re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,oe.removeEventListener("dispose",Re)};oe.addEventListener("dispose",Re),R.__depthDisposeCallback=Re}R.__boundDepthTexture=oe}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let oe=P.texture.mipmaps;oe&&oe.length>0?ye(R.__webglFramebuffer[0],P):ye(R.__webglFramebuffer,P)}else if(j){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]===void 0)R.__webglDepthbuffer[oe]=n.createRenderbuffer(),ce(R.__webglDepthbuffer[oe],P,!1);else{let Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,fe)}}else{let oe=P.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ce(R.__webglDepthbuffer,P,!1);else{let Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,fe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(P,R,j){let oe=i.get(P);R!==void 0&&Z(oe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&De(P)}function L(P){let R=P.texture,j=i.get(P),oe=i.get(R);P.addEventListener("dispose",S);let Re=P.textures,fe=P.isWebGLCubeRenderTarget===!0,lt=Re.length>1;if(lt||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=R.version,o.memory.textures++),fe){j.__webglFramebuffer=[];for(let qe=0;qe<6;qe++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[qe]=[];for(let ct=0;ct<R.mipmaps.length;ct++)j.__webglFramebuffer[qe][ct]=n.createFramebuffer()}else j.__webglFramebuffer[qe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let qe=0;qe<R.mipmaps.length;qe++)j.__webglFramebuffer[qe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(lt)for(let qe=0,ct=Re.length;qe<ct;qe++){let et=i.get(Re[qe]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let qe=0;qe<Re.length;qe++){let ct=Re[qe];j.__webglColorRenderbuffer[qe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[qe]);let et=r.convert(ct.format,ct.colorSpace),Ue=r.convert(ct.type),We=v(ct.internalFormat,et,Ue,ct.colorSpace,P.isXRRenderTarget===!0),rt=Fe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,We,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.RENDERBUFFER,j.__webglColorRenderbuffer[qe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let qe=0;qe<6;qe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)Z(j.__webglFramebuffer[qe][ct],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+qe,ct);else Z(j.__webglFramebuffer[qe],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(lt){for(let qe=0,ct=Re.length;qe<ct;qe++){let et=Re[qe],Ue=i.get(et),We=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(We=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(We,Ue.__webglTexture),be(We,et),Z(j.__webglFramebuffer,P,et,n.COLOR_ATTACHMENT0+qe,We,0),m(et)&&p(We)}t.unbindTexture()}else{let qe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(qe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(qe,oe.__webglTexture),be(qe,R),R.mipmaps&&R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)Z(j.__webglFramebuffer[ct],P,R,n.COLOR_ATTACHMENT0,qe,ct);else Z(j.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,qe,0);m(R)&&p(qe),t.unbindTexture()}P.depthBuffer&&De(P)}function _e(P){let R=P.textures;for(let j=0,oe=R.length;j<oe;j++){let Re=R[j];if(m(Re)){let fe=_(P),lt=i.get(Re).__webglTexture;t.bindTexture(fe,lt),p(fe),t.unbindTexture()}}}let Me=[],ge=[];function se(P){if(P.samples>0){if(Te(P)===!1){let R=P.textures,j=P.width,oe=P.height,Re=n.COLOR_BUFFER_BIT,fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(P),qe=R.length>1;if(qe)for(let et=0;et<R.length;et++)t.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let ct=P.texture.mipmaps;ct&&ct.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let et=0;et<R.length;et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Re|=n.STENCIL_BUFFER_BIT)),qe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[et]);let Ue=i.get(R[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,j,oe,0,0,j,oe,Re,n.NEAREST),c===!0&&(Me.length=0,ge.length=0,Me.push(n.COLOR_ATTACHMENT0+et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Me.push(fe),ge.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),qe)for(let et=0;et<R.length;et++){t.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,lt.__webglColorRenderbuffer[et]);let Ue=i.get(R[et]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Fe(P){return Math.min(s.maxSamples,P.samples)}function Te(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Be(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function yt(P,R){let j=P.colorSpace,oe=P.format,Re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Da&&j!==zs&&(mn.getTransfer(j)===Cn?(oe!==ns||Re!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=ne,this.setTextureCube=Y,this.rebindTextures=Ke,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Te}function i3(n,e){function t(i,s=zs){let r,o=mn.getTransfer(s);if(i===mr)return n.UNSIGNED_BYTE;if(i===id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jm)return n.BYTE;if(i===Qm)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===nd)return n.INT;if(i===qo)return n.UNSIGNED_INT;if(i===gr)return n.FLOAT;if(i===Yo)return n.HALF_FLOAT;if(i===ng)return n.ALPHA;if(i===ig)return n.RGB;if(i===ns)return n.RGBA;if(i===Gc)return n.DEPTH_COMPONENT;if(i===sl)return n.DEPTH_STENCIL;if(i===rd)return n.RED;if(i===od)return n.RED_INTEGER;if(i===sg)return n.RG;if(i===ad)return n.RG_INTEGER;if(i===cd)return n.RGBA_INTEGER;if(i===Bu||i===Vu||i===Hu||i===Gu)if(o===Cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ld||i===ud||i===hd||i===fd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ld)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dd||i===pd||i===md)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dd||i===pd)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===md)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gd||i===xd||i===vd||i===yd||i===_d||i===Md||i===bd||i===wd||i===Sd||i===Td||i===Ad||i===Ed||i===Cd||i===Rd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_d)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Md)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Td)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ad)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rd)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Id||i===Pd||i===Ld)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Id)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ld)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dd||i===Ud||i===Nd||i===Fd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ud)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===il?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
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

}`,Eg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jn({vertexShader:s3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cg=class extends jr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Eg,p={},_=t.getContextAttributes(),v=null,y=null,M=[],T=[],S=new Ze,A=null,w=new Qn;w.viewport=new Zt;let b=new Qn;b.viewport=new Zt;let C=[w,b],I=new Xf,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let O=M[z];return O===void 0&&(O=new $c,M[z]=O),O.getTargetRaySpace()},this.getControllerGrip=function(z){let O=M[z];return O===void 0&&(O=new $c,M[z]=O),O.getGripSpace()},this.getHand=function(z){let O=M[z];return O===void 0&&(O=new $c,M[z]=O),O.getHandSpace()};function U(z){let O=T.indexOf(z.inputSource);if(O===-1)return;let Z=M[O];Z!==void 0&&(Z.update(z.inputSource,z.frame,l||o),Z.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let z=0;z<M.length;z++){let O=T[z];O!==null&&(T[z]=null,M[z].disconnect(O))}D=null,k=null,m.reset();for(let z in p)delete p[z];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,B.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ce=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?sl:Gc,ce=_.stencil?il:qo);let De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new _s(f.textureWidth,f.textureHeight,{format:ns,type:mr,depthTexture:new Fa(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _s(d.framebufferWidth,d.framebufferHeight,{format:ns,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(z){for(let O=0;O<z.removed.length;O++){let Z=z.removed[O],ce=T.indexOf(Z);ce>=0&&(T[ce]=null,M[ce].disconnect(Z))}for(let O=0;O<z.added.length;O++){let Z=z.added[O],ce=T.indexOf(Z);if(ce===-1){for(let De=0;De<M.length;De++)if(De>=T.length){T.push(Z),ce=De;break}else if(T[De]===null){T[De]=Z,ce=De;break}if(ce===-1)break}let ye=M[ce];ye&&ye.connect(Z)}}let Y=new F,de=new F;function ve(z,O,Z){Y.setFromMatrixPosition(O.matrixWorld),de.setFromMatrixPosition(Z.matrixWorld);let ce=Y.distanceTo(de),ye=O.projectionMatrix.elements,De=Z.projectionMatrix.elements,Ke=ye[14]/(ye[10]-1),L=ye[14]/(ye[10]+1),_e=(ye[9]+1)/ye[5],Me=(ye[9]-1)/ye[5],ge=(ye[8]-1)/ye[0],se=(De[8]+1)/De[0],Fe=Ke*ge,Te=Ke*se,Be=ce/(-ge+se),yt=Be*-ge;if(O.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(yt),z.translateZ(Be),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ye[10]===-1)z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let xt=Ke+Be,P=L+Be,R=Fe-yt,j=Te+(ce-yt),oe=_e*L/P*xt,Re=Me*L/P*xt;z.projectionMatrix.makePerspective(R,j,oe,Re,xt,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function te(z,O){O===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(O.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let O=z.near,Z=z.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),I.near=b.near=w.near=O,I.far=b.far=w.far=Z,(D!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,k=I.far),I.layers.mask=z.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let ce=z.parent,ye=I.cameras;te(I,ce);for(let De=0;De<ye.length;De++)te(ye[De],ce);ye.length===2?ve(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),be(z,I,ce)};function be(z,O,Z){Z===null?z.matrix.copy(O.matrixWorld):(z.matrix.copy(Z.matrixWorld),z.matrix.invert(),z.matrix.multiply(O.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Xc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(z){return p[z]};let ee=null;function le(z,O){if(u=O.getViewerPose(l||o),g=O,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ce=!1;Z.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let L=0;L<Z.length;L++){let _e=Z[L],Me=null;if(d!==null)Me=d.getViewport(_e);else{let se=h.getViewSubImage(f,_e);Me=se.viewport,L===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ge=C[L];ge===void 0&&(ge=new Qn,ge.layers.enable(L),ge.viewport=new Zt,C[L]=ge),ge.matrix.fromArray(_e.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(_e.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Me.x,Me.y,Me.width,Me.height),L===0&&(I.matrix.copy(ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(ge)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<Z.length;L++){let _e=Z[L].camera;if(_e){let Me=p[_e];Me||(Me=new yu,p[_e]=Me);let ge=h.getCameraImage(_e);Me.sourceTexture=ge}}}}for(let Z=0;Z<M.length;Z++){let ce=T[Z],ye=M[Z];ce!==null&&ye!==void 0&&ye.update(ce,O,l||o)}ee&&ee(z,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),g=null}let B=new sy;B.setAnimationLoop(le),this.setAnimationLoop=function(z){ee=z},this.dispose=function(){}}},Ja=new ts,o3=new Et;function a3(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ug(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Ja.copy(y),Ja.x*=-1,Ja.y*=-1,Ja.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ja.y*=-1,Ja.z*=-1),m.envMapRotation.value.setFromMatrix4(o3.makeRotationFromEuler(Ja)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(_,M);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,b=A.length;w<b;w++){let C=A[w];if(d(C,T,w,M)===!0){let I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<D.length;U++){let H=D[U],ne=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,I+k,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,M){let T=_.value,S=v+"_"+y;if(M[S]===void 0)return typeof T=="number"||typeof T=="boolean"?M[S]=T:M[S]=T.clone(),!0;{let A=M[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return M[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(_){let v=_.uniforms,y=0,M=16;for(let S=0,A=v.length;S<A;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,C=w.length;b<C;b++){let I=w[b],D=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=D.length;k<U;k++){let H=D[k],ne=x(H),Y=y%M,de=Y%ne.boundary,ve=Y+de;y+=de,ve!==0&&M-ve<ne.storage&&(y+=M-ve),I.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=ne.storage}}}let T=y%M;return T>0&&(y+=M-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var cl=class{constructor(e={}){let{canvas:t=A1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Pn;let T=0,S=0,A=null,w=-1,b=null,C=new Zt,I=new Zt,D=null,k=new ot(0),U=0,H=t.width,ne=t.height,Y=1,de=null,ve=null,te=new Zt(0,0,H,ne),be=new Zt(0,0,H,ne),ee=!1,le=new Kc,B=!1,z=!1,O=new Et,Z=new F,ce=new Zt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ke(){return A===null?Y:1}let L=i;function _e(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),L===null){let N="webgl2";if(L=_e(N,E),L===null)throw _e(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Me,ge,se,Fe,Te,Be,yt,xt,P,R,j,oe,Re,fe,lt,qe,ct,et,Ue,We,rt,it,Xe,dt;function G(){Me=new AA(L),Me.init(),it=new i3(L,Me),ge=new yA(L,Me,e,it),se=new t3(L,Me),ge.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),Fe=new RA(L),Te=new HE,Be=new n3(L,Me,se,Te,ge,it,Fe),yt=new MA(y),xt=new TA(y),P=new NS(L),Xe=new xA(L,P),R=new EA(L,P,Fe,Xe),j=new PA(L,R,P,Fe),Ue=new IA(L,ge,Be),qe=new _A(Te),oe=new VE(y,yt,xt,Me,ge,Xe,qe),Re=new a3(y,Te),fe=new WE,lt=new JE(Me),et=new gA(y,yt,xt,se,j,d,c),ct=new QE(y,j,ge),dt=new c3(L,Fe,ge,se),We=new vA(L,Me,Fe),rt=new CA(L,Me,Fe),Fe.programs=oe.programs,y.capabilities=ge,y.extensions=Me,y.properties=Te,y.renderLists=fe,y.shadowMap=ct,y.state=se,y.info=Fe}G();let ze=new Cg(y,L);this.xr=ze,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(H,ne,!1))},this.getSize=function(E){return E.set(H,ne)},this.setSize=function(E,N,J=!0){if(ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,ne=N,t.width=Math.floor(E*Y),t.height=Math.floor(N*Y),J===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*Y,ne*Y).floor()},this.setDrawingBufferSize=function(E,N,J){H=E,ne=N,Y=J,t.width=Math.floor(E*J),t.height=Math.floor(N*J),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,N,J,K){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,N,J,K),se.viewport(C.copy(te).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(be)},this.setScissor=function(E,N,J,K){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,N,J,K),se.scissor(I.copy(be).multiplyScalar(Y).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){se.setScissorTest(ee=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,J=!0){let K=0;if(E){let q=!1;if(A!==null){let ue=A.texture.format;q=ue===cd||ue===ad||ue===od}if(q){let ue=A.texture.type,Ce=ue===mr||ue===qo||ue===nl||ue===il||ue===id||ue===sd,Ie=et.getClearColor(),xe=et.getClearAlpha(),Ne=Ie.r,Ye=Ie.g,Oe=Ie.b;Ce?(g[0]=Ne,g[1]=Ye,g[2]=Oe,g[3]=xe,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ne,x[1]=Ye,x[2]=Oe,x[3]=xe,L.clearBufferiv(L.COLOR,0,x))}else K|=L.COLOR_BUFFER_BIT}N&&(K|=L.DEPTH_BUFFER_BIT),J&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),et.dispose(),fe.dispose(),lt.dispose(),Te.dispose(),yt.dispose(),xt.dispose(),j.dispose(),Xe.dispose(),dt.dispose(),oe.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Bt),ze.removeEventListener("sessionend",Pt),Nt.stop()};function Ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Fe.autoReset,N=ct.enabled,J=ct.autoUpdate,K=ct.needsUpdate,q=ct.type;G(),Fe.autoReset=E,ct.enabled=N,ct.autoUpdate=J,ct.needsUpdate=K,ct.type=q}function Ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function we(E){let N=E.target;N.removeEventListener("dispose",we),Q(N)}function Q(E){Pe(E),Te.remove(E)}function Pe(E){let N=Te.get(E).programs;N!==void 0&&(N.forEach(function(J){oe.releaseProgram(J)}),E.isShaderMaterial&&oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,J,K,q,ue){N===null&&(N=ye);let Ce=q.isMesh&&q.matrixWorld.determinant()<0,Ie=Ge(E,N,J,K,q);se.setMaterial(K,Ce);let xe=J.index,Ne=1;if(K.wireframe===!0){if(xe=R.getWireframeAttribute(J),xe===void 0)return;Ne=2}let Ye=J.drawRange,Oe=J.attributes.position,nt=Ye.start*Ne,wt=(Ye.start+Ye.count)*Ne;ue!==null&&(nt=Math.max(nt,ue.start*Ne),wt=Math.min(wt,(ue.start+ue.count)*Ne)),xe!==null?(nt=Math.max(nt,0),wt=Math.min(wt,xe.count)):Oe!=null&&(nt=Math.max(nt,0),wt=Math.min(wt,Oe.count));let Ft=wt-nt;if(Ft<0||Ft===1/0)return;Xe.setup(q,K,Ie,J,xe);let zt,kt=We;if(xe!==null&&(zt=P.get(xe),kt=rt,kt.setIndex(zt)),q.isMesh)K.wireframe===!0?(se.setLineWidth(K.wireframeLinewidth*Ke()),kt.setMode(L.LINES)):kt.setMode(L.TRIANGLES);else if(q.isLine){let ht=K.linewidth;ht===void 0&&(ht=1),se.setLineWidth(ht*Ke()),q.isLineSegments?kt.setMode(L.LINES):q.isLineLoop?kt.setMode(L.LINE_LOOP):kt.setMode(L.LINE_STRIP)}else q.isPoints?kt.setMode(L.POINTS):q.isSprite&&kt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)qc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))kt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ht=q._multiDrawStarts,Vt=q._multiDrawCounts,Rt=q._multiDrawCount,Jt=xe?P.get(xe).bytesPerElement:1,Ti=Te.get(K).currentProgram.getUniforms();for(let ai=0;ai<Rt;ai++)Ti.setValue(L,"_gl_DrawID",ai),kt.render(ht[ai]/Jt,Vt[ai])}else if(q.isInstancedMesh)kt.renderInstances(nt,Ft,q.count);else if(J.isInstancedBufferGeometry){let ht=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,ht);kt.renderInstances(nt,Ft,Vt)}else kt.render(nt,Ft)};function tt(E,N,J){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=hi,E.needsUpdate=!0,st(E,N,J),E.side=ys,E.needsUpdate=!0,st(E,N,J),E.side=fn):st(E,N,J)}this.compile=function(E,N,J=null){J===null&&(J=E),p=lt.get(J),p.init(N),v.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),E!==J&&E.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let K=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ue=q.material;if(ue)if(Array.isArray(ue))for(let Ce=0;Ce<ue.length;Ce++){let Ie=ue[Ce];tt(Ie,J,q),K.add(Ie)}else tt(ue,J,q),K.add(ue)}),p=v.pop(),K},this.compileAsync=function(E,N,J=null){let K=this.compile(E,N,J);return new Promise(q=>{function ue(){if(K.forEach(function(Ce){Te.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){q(E);return}setTimeout(ue,10)}Me.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let bt=null;function At(E){bt&&bt(E)}function Bt(){Nt.stop()}function Pt(){Nt.start()}let Nt=new sy;Nt.setAnimationLoop(At),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(E){bt=E,ze.setAnimationLoop(E),E===null?Nt.stop():Nt.start()},ze.addEventListener("sessionstart",Bt),ze.addEventListener("sessionend",Pt),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(N),N=ze.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,N,A),p=lt.get(E,v.length),p.init(N),v.push(p),O.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),le.setFromProjectionMatrix(O,fr,N.reversedDepth),z=this.localClippingEnabled,B=qe.init(this.clippingPlanes,z),m=fe.get(E,_.length),m.init(),_.push(m),ze.enabled===!0&&ze.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&X(ue,N,-1/0,y.sortObjects)}X(E,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(de,ve),De=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,De&&et.addToRenderList(m,E),this.info.render.frame++,B===!0&&qe.beginShadows();let J=p.state.shadowsArray;ct.render(J,E,N),B===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,q=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ue=N.cameras;if(q.length>0)for(let Ce=0,Ie=ue.length;Ce<Ie;Ce++){let xe=ue[Ce];pe(K,q,E,xe)}De&&et.render(E);for(let Ce=0,Ie=ue.length;Ce<Ie;Ce++){let xe=ue[Ce];ae(m,E,xe,xe.viewport)}}else q.length>0&&pe(K,q,E,N),De&&et.render(E),ae(m,E,N);A!==null&&S===0&&(Be.updateMultisampleRenderTarget(A),Be.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,N),Xe.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],B===!0&&qe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function X(E,N,J,K){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){K&&ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(O);let Ce=j.update(E),Ie=E.material;Ie.visible&&m.push(E,Ce,Ie,J,ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let Ce=j.update(E),Ie=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ce.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ce.copy(Ce.boundingSphere.center)),ce.applyMatrix4(E.matrixWorld).applyMatrix4(O)),Array.isArray(Ie)){let xe=Ce.groups;for(let Ne=0,Ye=xe.length;Ne<Ye;Ne++){let Oe=xe[Ne],nt=Ie[Oe.materialIndex];nt&&nt.visible&&m.push(E,Ce,nt,J,ce.z,Oe)}}else Ie.visible&&m.push(E,Ce,Ie,J,ce.z,null)}}let ue=E.children;for(let Ce=0,Ie=ue.length;Ce<Ie;Ce++)X(ue[Ce],N,J,K)}function ae(E,N,J,K){let q=E.opaque,ue=E.transmissive,Ce=E.transparent;p.setupLightsView(J),B===!0&&qe.setGlobalState(y.clippingPlanes,J),K&&se.viewport(C.copy(K)),q.length>0&&Se(q,N,J),ue.length>0&&Se(ue,N,J),Ce.length>0&&Se(Ce,N,J),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function pe(E,N,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new _s(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Yo:mr,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mn.workingColorSpace}));let ue=p.state.transmissionRenderTarget[K.id],Ce=K.viewport||C;ue.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),xe=y.getActiveCubeFace(),Ne=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(k),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),De&&et.render(J);let Ye=y.toneMapping;y.toneMapping=lo;let Oe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),B===!0&&qe.setGlobalState(y.clippingPlanes,K),Se(E,J,K),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),Me.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let wt=0,Ft=N.length;wt<Ft;wt++){let zt=N[wt],kt=zt.object,ht=zt.geometry,Vt=zt.material,Rt=zt.group;if(Vt.side===fn&&kt.layers.test(K.layers)){let Jt=Vt.side;Vt.side=hi,Vt.needsUpdate=!0,Le(kt,J,K,ht,Vt,Rt),Vt.side=Jt,Vt.needsUpdate=!0,nt=!0}}nt===!0&&(Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue))}y.setRenderTarget(Ie,xe,Ne),y.setClearColor(k,U),Oe!==void 0&&(K.viewport=Oe),y.toneMapping=Ye}function Se(E,N,J){let K=N.isScene===!0?N.overrideMaterial:null;for(let q=0,ue=E.length;q<ue;q++){let Ce=E[q],Ie=Ce.object,xe=Ce.geometry,Ne=Ce.group,Ye=Ce.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Ie.layers.test(J.layers)&&Le(Ie,N,J,xe,Ye,Ne)}}function Le(E,N,J,K,q,ue){E.onBeforeRender(y,N,J,K,q,ue),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,N,J,K,E,ue),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=hi,q.needsUpdate=!0,y.renderBufferDirect(J,N,K,q,E,ue),q.side=ys,q.needsUpdate=!0,y.renderBufferDirect(J,N,K,q,E,ue),q.side=fn):y.renderBufferDirect(J,N,K,q,E,ue),E.onAfterRender(y,N,J,K,q,ue)}function st(E,N,J){N.isScene!==!0&&(N=ye);let K=Te.get(E),q=p.state.lights,ue=p.state.shadowsArray,Ce=q.state.version,Ie=oe.getParameters(E,q.state,ue,N,J),xe=oe.getProgramCacheKey(Ie),Ne=K.programs;K.environment=E.isMeshStandardMaterial?N.environment:null,K.fog=N.fog,K.envMap=(E.isMeshStandardMaterial?xt:yt).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",we),Ne=new Map,K.programs=Ne);let Ye=Ne.get(xe);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Ce)return je(E,Ie),Ye}else Ie.uniforms=oe.getUniforms(E),E.onBeforeCompile(Ie,y),Ye=oe.acquireProgram(Ie,xe),Ne.set(xe,Ye),K.uniforms=Ie.uniforms;let Oe=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=qe.uniform),je(E,Ie),K.needsLights=V(E),K.lightsStateVersion=Ce,K.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.directionalShadowMap.value=q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotShadowMap.value=q.state.spotShadowMap,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMap.value=q.state.pointShadowMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function Je(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=al.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function je(E,N){let J=Te.get(E);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Ge(E,N,J,K,q){N.isScene!==!0&&(N=ye),Be.resetTextureUnits();let ue=N.fog,Ce=K.isMeshStandardMaterial?N.environment:null,Ie=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Da,xe=(K.isMeshStandardMaterial?xt:yt).get(K.envMap||Ce),Ne=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!J.morphAttributes.position,nt=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,Ft=lo;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,kt=zt!==void 0?zt.length:0,ht=Te.get(K),Vt=p.state.lights;if(B===!0&&(z===!0||E!==b)){let Bn=E===b&&K.id===w;qe.setState(K,E,Bn)}let Rt=!1;K.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Vt.state.version||ht.outputColorSpace!==Ie||q.isBatchedMesh&&ht.batching===!1||!q.isBatchedMesh&&ht.batching===!0||q.isBatchedMesh&&ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ht.instancing===!1||!q.isInstancedMesh&&ht.instancing===!0||q.isSkinnedMesh&&ht.skinning===!1||!q.isSkinnedMesh&&ht.skinning===!0||q.isInstancedMesh&&ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ht.instancingMorph===!1&&q.morphTexture!==null||ht.envMap!==xe||K.fog===!0&&ht.fog!==ue||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==qe.numPlanes||ht.numIntersection!==qe.numIntersection)||ht.vertexAlphas!==Ne||ht.vertexTangents!==Ye||ht.morphTargets!==Oe||ht.morphNormals!==nt||ht.morphColors!==wt||ht.toneMapping!==Ft||ht.morphTargetsCount!==kt)&&(Rt=!0):(Rt=!0,ht.__version=K.version);let Jt=ht.currentProgram;Rt===!0&&(Jt=st(K,N,q));let Ti=!1,ai=!1,vs=!1,Ot=Jt.getUniforms(),ci=ht.uniforms;if(se.useProgram(Jt.program)&&(Ti=!0,ai=!0,vs=!0),K.id!==w&&(w=K.id,ai=!0),Ti||b!==E){se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ot.setValue(L,"projectionMatrix",E.projectionMatrix),Ot.setValue(L,"viewMatrix",E.matrixWorldInverse);let Wn=Ot.map.cameraPosition;Wn!==void 0&&Wn.setValue(L,Z.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&Ot.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ot.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ai=!0,vs=!0)}if(q.isSkinnedMesh){Ot.setOptional(L,q,"bindMatrix"),Ot.setOptional(L,q,"bindMatrixInverse");let Bn=q.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Ot.setValue(L,"boneTexture",Bn.boneTexture,Be))}q.isBatchedMesh&&(Ot.setOptional(L,q,"batchingTexture"),Ot.setValue(L,"batchingTexture",q._matricesTexture,Be),Ot.setOptional(L,q,"batchingIdTexture"),Ot.setValue(L,"batchingIdTexture",q._indirectTexture,Be),Ot.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&Ot.setValue(L,"batchingColorTexture",q._colorsTexture,Be));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Ue.update(q,J,Jt),(ai||ht.receiveShadow!==q.receiveShadow)&&(ht.receiveShadow=q.receiveShadow,Ot.setValue(L,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ci.envMap.value=xe,ci.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&N.environment!==null&&(ci.envMapIntensity.value=N.environmentIntensity),ai&&(Ot.setValue(L,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&Qe(ci,vs),ue&&K.fog===!0&&Re.refreshFogUniforms(ci,ue),Re.refreshMaterialUniforms(ci,K,Y,ne,p.state.transmissionRenderTarget[E.id]),al.upload(L,Je(ht),ci,Be)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(al.upload(L,Je(ht),ci,Be),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ot.setValue(L,"center",q.center),Ot.setValue(L,"modelViewMatrix",q.modelViewMatrix),Ot.setValue(L,"normalMatrix",q.normalMatrix),Ot.setValue(L,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Bn=K.uniformsGroups;for(let Wn=0,Ps=Bn.length;Wn<Ps;Wn++){let di=Bn[Wn];dt.update(di,Jt),dt.bind(di,Jt)}}return Jt}function Qe(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function V(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,N,J){let K=Te.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=N,Te.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let J=Te.get(E);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0};let he=L.createFramebuffer();this.setRenderTarget=function(E,N=0,J=0){A=E,T=N,S=J;let K=!0,q=null,ue=!1,Ce=!1;if(E){let xe=Te.get(E);if(xe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(L.FRAMEBUFFER,null),K=!1;else if(xe.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(xe.__hasExternalTextures)Be.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(xe.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ce=!0);let Ye=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?q=Ye[N][J]:q=Ye[N],ue=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?q=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[J]:q=Ye,C.copy(E.viewport),I.copy(E.scissor),D=E.scissorTest}else C.copy(te).multiplyScalar(Y).floor(),I.copy(be).multiplyScalar(Y).floor(),D=ee;if(J!==0&&(q=he),se.bindFramebuffer(L.FRAMEBUFFER,q)&&K&&se.drawBuffers(E,q),se.viewport(C),se.scissor(I),se.setScissorTest(D),ue){let xe=Te.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,J)}else if(Ce){let xe=N;for(let Ne=0;Ne<E.textures.length;Ne++){let Ye=Te.get(E.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,Ye.__webglTexture,J,xe)}}else if(E!==null&&J!==0){let xe=Te.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(E,N,J,K,q,ue,Ce,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(xe=xe[Ce]),xe){se.bindFramebuffer(L.FRAMEBUFFER,xe);try{let Ne=E.textures[Ie],Ye=Ne.format,Oe=Ne.type;if(!ge.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-K&&J>=0&&J<=E.height-q&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(N,J,K,q,it.convert(Ye),it.convert(Oe),ue))}finally{let Ne=A!==null?Te.get(A).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,N,J,K,q,ue,Ce,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(xe=xe[Ce]),xe)if(N>=0&&N<=E.width-K&&J>=0&&J<=E.height-q){se.bindFramebuffer(L.FRAMEBUFFER,xe);let Ne=E.textures[Ie],Ye=Ne.format,Oe=Ne.type;if(!ge.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(N,J,K,q,it.convert(Ye),it.convert(Oe),0);let wt=A!==null?Te.get(A).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,wt);let Ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await E1(L,Ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(nt),L.deleteSync(Ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,J=0){let K=Math.pow(2,-J),q=Math.floor(E.image.width*K),ue=Math.floor(E.image.height*K),Ce=N!==null?N.x:0,Ie=N!==null?N.y:0;Be.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Ce,Ie,q,ue),se.unbindTexture()};let re=L.createFramebuffer(),me=L.createFramebuffer();this.copyTextureToTexture=function(E,N,J=null,K=null,q=0,ue=null){ue===null&&(q!==0?(qc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=q,q=0):ue=0);let Ce,Ie,xe,Ne,Ye,Oe,nt,wt,Ft,zt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(J!==null)Ce=J.max.x-J.min.x,Ie=J.max.y-J.min.y,xe=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Ye=J.min.y,Oe=J.isBox3?J.min.z:0;else{let Dn=Math.pow(2,-q);Ce=Math.floor(zt.width*Dn),Ie=Math.floor(zt.height*Dn),E.isDataArrayTexture?xe=zt.depth:E.isData3DTexture?xe=Math.floor(zt.depth*Dn):xe=1,Ne=0,Ye=0,Oe=0}K!==null?(nt=K.x,wt=K.y,Ft=K.z):(nt=0,wt=0,Ft=0);let kt=it.convert(N.format),ht=it.convert(N.type),Vt;N.isData3DTexture?(Be.setTexture3D(N,0),Vt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Be.setTexture2DArray(N,0),Vt=L.TEXTURE_2D_ARRAY):(Be.setTexture2D(N,0),Vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Rt=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ti=L.getParameter(L.UNPACK_SKIP_PIXELS),ai=L.getParameter(L.UNPACK_SKIP_ROWS),vs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,zt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,zt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let Ot=E.isDataArrayTexture||E.isData3DTexture,ci=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Dn=Te.get(E),Bn=Te.get(N),Wn=Te.get(Dn.__renderTarget),Ps=Te.get(Bn.__renderTarget);se.bindFramebuffer(L.READ_FRAMEBUFFER,Wn.__webglFramebuffer),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let di=0;di<xe;di++)Ot&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,q,Oe+di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,ue,Ft+di)),L.blitFramebuffer(Ne,Ye,Ce,Ie,nt,wt,Ce,Ie,L.DEPTH_BUFFER_BIT,L.NEAREST);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Te.has(E)){let Dn=Te.get(E),Bn=Te.get(N);se.bindFramebuffer(L.READ_FRAMEBUFFER,re),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,me);for(let Wn=0;Wn<xe;Wn++)Ot?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,q,Oe+Wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,q),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,ue,Ft+Wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,ue),q!==0?L.blitFramebuffer(Ne,Ye,Ce,Ie,nt,wt,Ce,Ie,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(Vt,ue,nt,wt,Ft+Wn,Ne,Ye,Ce,Ie):L.copyTexSubImage2D(Vt,ue,nt,wt,Ne,Ye,Ce,Ie);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Vt,ue,nt,wt,Ft,Ce,Ie,xe,kt,ht,zt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Vt,ue,nt,wt,Ft,Ce,Ie,xe,kt,zt.data):L.texSubImage3D(Vt,ue,nt,wt,Ft,Ce,Ie,xe,kt,ht,zt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,nt,wt,Ce,Ie,kt,ht,zt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,nt,wt,zt.width,zt.height,kt,zt.data):L.texSubImage2D(L.TEXTURE_2D,ue,nt,wt,Ce,Ie,kt,ht,zt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ti),L.pixelStorei(L.UNPACK_SKIP_ROWS,ai),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vs),ue===0&&N.generateMipmaps&&L.generateMipmap(Vt),se.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),se.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,se.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}};var ly={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},uo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Ug(e)}),this.register(function(e){return new Ng(e)}),this.register(function(e){return new Og(e)}),this.register(function(e){return new Bg(e)}),this.register(function(e){return new Vg(e)}),this.register(function(e){return new Hg(e)}),this.register(function(e){return new Fg(e)}),this.register(function(e){return new zg(e)}),this.register(function(e){return new kg(e)}),this.register(function(e){return new Gg(e)}),this.register(function(e){return new Wg(e)}),this.register(function(e){return new Xg(e)}),this.register(function(e){return new qg(e)}),this.register(function(e){return new Yg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Dg,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},on={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Pg="KHR_mesh_quantization",ks={};ks[es]=on.NEAREST;ks[td]=on.NEAREST_MIPMAP_NEAREST;ks[Xa]=on.NEAREST_MIPMAP_LINEAR;ks[Gi]=on.LINEAR;ks[tl]=on.LINEAR_MIPMAP_NEAREST;ks[js]=on.LINEAR_MIPMAP_LINEAR;ks[Tr]=on.CLAMP_TO_EDGE;ks[dr]=on.REPEAT;ks[Ho]=on.MIRRORED_REPEAT;var uy={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},l3=new ot,hy=12,u3=1179937895,h3=2,fy=8,f3=1313821514,d3=5130562;function Xu(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function p3(n){return new TextEncoder().encode(n).buffer}function m3(n){return Xu(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function g3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Ya.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function py(n){return Math.ceil(n/4)*4}function Lg(n,e=0){let t=py(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function dy(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function x3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Dg=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Lg(f.result),g=new DataView(new ArrayBuffer(fy));g.setUint32(0,d.byteLength,!0),g.setUint32(4,d3,!0);let x=Lg(p3(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(fy));m.setUint32(0,x.byteLength,!0),m.setUint32(4,f3,!0);let p=new ArrayBuffer(hy),_=new DataView(p);_.setUint32(0,u3,!0),_.setUint32(4,h3,!0);let v=hy+m.byteLength+x.byteLength+g.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,m,x,g,d],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(y),M.onloadend=function(){t(M.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new F;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new F;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===Pn?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Na&&(e=await this.decompressTextureAsync(e)),t instanceof Na&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=dy();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),g=l.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),g=l.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Go(c),f.colorSpace=zs,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case on.BYTE:case on.UNSIGNED_BYTE:a=1;break;case on.SHORT:case on.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===on.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=py(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let g=i;g<i+s;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=Ya.normalize(m,e.array))),t===on.FLOAT?u.setFloat32(h,m,!0):t===on.INT?u.setInt32(h,m,!0):t===on.UNSIGNED_INT?u.setUint32(h,m,!0):t===on.SHORT?u.setInt16(h,m,!0):t===on.UNSIGNED_SHORT?u.setUint16(h,m,!0):t===on.BYTE?u.setInt8(h,m):t===on.UNSIGNED_BYTE&&u.setUint8(h,m),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===on.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Lg(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=on.FLOAT;else if(e.array.constructor===Int32Array)a=on.INT;else if(e.array.constructor===Uint32Array)a=on.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=on.SHORT;else if(e.array.constructor===Uint16Array)a=on.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=on.BYTE;else if(e.array.constructor===Uint8Array)a=on.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=g3(e,i,s),l;t!==void 0&&(l=e===t.index?on.ELEMENT_ARRAY_BUFFER:on.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=dy();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let g=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,d.height),g.scale(1,-1)),e.data!==void 0){t!==ns&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=e.data[p+0],m[p+1]=e.data[p+1],m[p+2]=e.data[p+2],m[p+3]=e.data[p+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(x3(d,s).then(m=>r.processBufferViewImage(m)).then(m=>{f.bufferView=m})):f.uri=Yc.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:ks[e.magFilter],minFilter:ks[e.minFilter],wrapS:ks[e.wrapS],wrapT:ks[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Na&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Xu(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===fn&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,M=e.material.length;y<M;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=on.LINES:e.isLineLoop?a=on.LINE_LOOP:e.isLine?a=on.LINE_STRIP:e.isPoints?a=on.POINTS:a=e.material.wireframe?on.LINES:on.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let M=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(M))){l[y]=t.attributes.get(this.getUID(M));continue}g=null;let S=M.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Yt(new Uint16Array(S),M.itemSize,M.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=uo.Utils.toFloat32BufferAttribute(M));let A=this.processAccessor(g||M,o);A!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,M),l[y]=A,t.attributes.set(this.getUID(M),A))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],M=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let A={},w=!1;for(let b in o.morphAttributes){if(b!=="position"&&b!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[b][S],I=b.toUpperCase(),D=o.attributes[b];if(t.attributes.has(this.getUID(C,!0))){A[I]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let U=0,H=C.count;U<H;U++)for(let ne=0;ne<C.itemSize;ne++)ne===0&&k.setX(U,C.getX(U)-D.getX(U)),ne===1&&k.setY(U,C.getY(U)-D.getY(U)),ne===2&&k.setZ(U,C.getZ(U)-D.getZ(U)),ne===3&&k.setW(U,C.getW(U)-D.getW(U));A[I]=this.processAccessor(k,o),t.attributes.set(this.getUID(D,!0),A[I])}h.push(A),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&M.push(T[S])}c.weights=y,M.length>0&&(c.extras={},c.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let y=[];for(let M=0,T=o.attributes.position.count;M<T;M++)y[M]=M;o.setIndex(y),m=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,M=_.length;y<M;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let A=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(A+=":"+_[y].start+":"+_[y].count),t.attributes.has(A)?T.indices=t.attributes.get(A):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(A,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}m===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Pg])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];ly[s]&&ly[s].includes(i)&&(this.extensionsUsed[Pg]=!0,this.extensionsRequired[Pg]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Ya.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=uo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=Sn.parseTrackName(u.name),f=Sn.findNode(t,h.nodeName),d=uy[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,x=u.values.length/u.times.length;d===uy.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):u.getInterpolation()===La?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new Yt(u.times,g)),output:this.processAccessor(new Yt(u.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Et;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Yt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Xu(a,[0,0,0,1])||(r.rotation=a),Xu(c,[0,0,0])||(r.translation=c),Xu(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),m3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ls;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof ls?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Ug=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Ng=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Fg=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},zg=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},kg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Og=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bg=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Vg=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Hg=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(l3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Gg=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Wg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Xg=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},qg=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Yg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new Et,l=new F,u=new Fn,h=new F;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new Yt(r,3)),ROTATION:i.processAccessor(new Yt(o,4)),SCALE:i.processAccessor(new Yt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};uo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Sn.parseTrackName(o.name),c=Sn.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Wc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let g=0;g<h.times.length;g++)d[g*l+u]=h.values[g];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let g=this.insertKeyframe(h,o.times[d]);h.values[g*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new Yt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var Xi=Uint8Array,Os=Uint16Array,Qg=Int32Array,e0=new Xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),t0=new Xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),my=new Xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),My=function(n,e){for(var t=new Os(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Qg(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},by=My(e0,2),v3=by.b,$g=by.r;v3[28]=258,$g[258]=28;var wy=My(t0,0),hL=wy.b,gy=wy.r,Jg=new Os(32768);for(bn=0;bn<32768;++bn)ho=(bn&43690)>>1|(bn&21845)<<1,ho=(ho&52428)>>2|(ho&13107)<<2,ho=(ho&61680)>>4|(ho&3855)<<4,Jg[bn]=((ho&65280)>>8|(ho&255)<<8)>>1;var ho,bn,Zu=(function(n,e,t){for(var i=n.length,s=0,r=new Os(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new Os(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Os(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Jg[h]>>c]=l}else for(a=new Os(i),s=0;s<i;++s)n[s]&&(a[s]=Jg[o[n[s]-1]++]>>15-n[s]);return a}),Qa=new Xi(288);for(bn=0;bn<144;++bn)Qa[bn]=8;var bn;for(bn=144;bn<256;++bn)Qa[bn]=9;var bn;for(bn=256;bn<280;++bn)Qa[bn]=7;var bn;for(bn=280;bn<288;++bn)Qa[bn]=8;var bn,Gd=new Xi(32);for(bn=0;bn<32;++bn)Gd[bn]=5;var bn,y3=Zu(Qa,9,0);var _3=Zu(Gd,5,0);var Sy=function(n){return(n+7)/8|0},Ty=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Xi(n.subarray(e,t))};var M3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Wd=function(n,e,t){var i=new Error(e||M3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Wd),!t)throw i;return i};var fo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},qu=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Zg=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:Ey,l:0};if(s==1){var o=new Xi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(M,T){return M.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new Os(f+1),g=Kg(t[u-1],d,0);if(g>e){var i=0,x=0,m=g-e,p=1<<m;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<g-d[_]),d[_]=e;else break}for(x>>=m;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}g=e}return{t:new Xi(d),l:g}},Kg=function(n,e,t){return n.s==-1?Math.max(Kg(n.l,e,t+1),Kg(n.r,e,t+1)):e[n.s]=t},xy=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Os(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Yu=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Ay=function(n,e,t){var i=t.length,s=Sy(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},vy=function(n,e,t,i,s,r,o,a,c,l,u){fo(e,u++,t),++s[256];for(var h=Zg(s,15),f=h.t,d=h.l,g=Zg(r,15),x=g.t,m=g.l,p=xy(f),_=p.c,v=p.n,y=xy(x),M=y.c,T=y.n,S=new Os(19),A=0;A<_.length;++A)++S[_[A]&31];for(var A=0;A<M.length;++A)++S[M[A]&31];for(var w=Zg(S,7),b=w.t,C=w.l,I=19;I>4&&!b[my[I-1]];--I);var D=l+5<<3,k=Yu(s,Qa)+Yu(r,Gd)+o,U=Yu(s,f)+Yu(r,x)+o+14+3*I+Yu(S,b)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&D<=k&&D<=U)return Ay(e,u,n.subarray(c,c+l));var H,ne,Y,de;if(fo(e,u,1+(U<k)),u+=2,U<k){H=Zu(f,d,0),ne=f,Y=Zu(x,m,0),de=x;var ve=Zu(b,C,0);fo(e,u,v-257),fo(e,u+5,T-1),fo(e,u+10,I-4),u+=14;for(var A=0;A<I;++A)fo(e,u+3*A,b[my[A]]);u+=3*I;for(var te=[_,M],be=0;be<2;++be)for(var ee=te[be],A=0;A<ee.length;++A){var le=ee[A]&31;fo(e,u,ve[le]),u+=b[le],le>15&&(fo(e,u,ee[A]>>5&127),u+=ee[A]>>12)}}else H=y3,ne=Qa,Y=_3,de=Gd;for(var A=0;A<a;++A){var B=i[A];if(B>255){var le=B>>18&31;qu(e,u,H[le+257]),u+=ne[le+257],le>7&&(fo(e,u,B>>23&31),u+=e0[le]);var z=B&31;qu(e,u,Y[z]),u+=de[z],z>3&&(qu(e,u,B>>5&8191),u+=t0[z])}else qu(e,u,H[B]),u+=ne[B]}return qu(e,u,H[256]),u+ne[256]},b3=new Qg([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ey=new Xi(0),w3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new Xi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=b3[e-1],f=h>>13,d=h&8191,g=(1<<t)-1,x=r.p||new Os(32768),m=r.h||new Os(g+1),p=Math.ceil(t/3),_=2*p,v=function(_e){return(n[_e]^n[_e+1]<<p^n[_e+2]<<_)&g},y=new Qg(25e3),M=new Os(288),T=new Os(32),S=0,A=0,w=r.i||0,b=0,C=r.w||0,I=0;w+2<o;++w){var D=v(w),k=w&32767,U=m[D];if(x[k]=U,m[D]=k,C<=w){var H=o-w;if((S>7e3||b>24576)&&(H>423||!l)){u=vy(n,c,0,y,M,T,A,b,I,w-I,u),b=S=A=0,I=w;for(var ne=0;ne<286;++ne)M[ne]=0;for(var ne=0;ne<30;++ne)T[ne]=0}var Y=2,de=0,ve=d,te=k-U&32767;if(H>2&&D==v(w-te))for(var be=Math.min(f,H)-1,ee=Math.min(32767,w),le=Math.min(258,H);te<=ee&&--ve&&k!=U;){if(n[w+Y]==n[w+Y-te]){for(var B=0;B<le&&n[w+B]==n[w+B-te];++B);if(B>Y){if(Y=B,de=te,B>be)break;for(var z=Math.min(te,B-2),O=0,ne=0;ne<z;++ne){var Z=w-te+ne&32767,ce=x[Z],ye=Z-ce&32767;ye>O&&(O=ye,U=Z)}}}k=U,U=x[k],te+=k-U&32767}if(de){y[b++]=268435456|$g[Y]<<18|gy[de];var De=$g[Y]&31,Ke=gy[de]&31;A+=e0[De]+t0[Ke],++M[257+De],++T[Ke],C=w+Y,++S}else y[b++]=n[w],++M[n[w]]}}for(w=Math.max(w,C);w<o;++w)y[b++]=n[w],++M[n[w]];u=vy(n,c,l,y,M,T,A,b,I,w-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=m,r.p=x,r.i=w,r.w=C)}else{for(var w=r.w||0;w<o+l;w+=65535){var L=w+65535;L>=o&&(c[u/8|0]=l,L=o),u=Ay(c,u+1,n.subarray(w,L))}r.i=o}return Ty(a,0,i+Sy(u)+s)},S3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),T3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=S3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var A3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new Xi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return w3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},Cy=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Wi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function E3(n,e){return A3(n,e||{},0,0)}var Ry=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=Cy(i,r[1]),r=r[0]),r instanceof Xi?t[o]=[r,a]:(t[o+="/"]=[new Xi(0),a],Ry(r,o,t,i))}},yy=typeof TextEncoder<"u"&&new TextEncoder,C3=typeof TextDecoder<"u"&&new TextDecoder,R3=0;try{C3.decode(Ey,{stream:!0}),R3=1}catch{}function $u(n,e){if(e){for(var t=new Xi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(yy)return yy.encode(n);for(var s=n.length,r=new Xi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new Xi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Ty(r,0,o)}var jg=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Wd(9),e+=i+4}return e},_y=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=jg(l);Wi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Wd(10),Wi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Wi(n,e,t.crc),Wi(n,e+4,r<0?-r-2:r),Wi(n,e+8,t.size)),Wi(n,e+12,c),Wi(n,e+14,h),e+=16,o!=null&&(Wi(n,e,u),Wi(n,e+6,t.attrs),Wi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var g in l){var x=l[g],m=x.length;Wi(n,e,+g),Wi(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},I3=function(n,e,t,i,s){Wi(n,e,101010256),Wi(n,e+8,t),Wi(n,e+10,t),Wi(n,e+12,i),Wi(n,e+16,s)};function Iy(n,e){e||(e={});var t={},i=[];Ry(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=$u(o),f=h.length,d=l.comment,g=d&&$u(d),x=g&&g.length,m=jg(l.extra);f>65535&&Wd(11);var p=u?E3(c,l):c,_=p.length,v=T3();v.p(c),i.push(Cy(l,{size:c.length,crc:v.d(),c:p,f:h,m:g,u:f!=o.length||g&&d.length!=x,o:s,compression:u})),s+=30+f+m+_,r+=76+2*(f+m)+(x||0)+_}for(var y=new Xi(r+22),M=s,T=r-s,S=0;S<i.length;++S){var h=i[S];_y(y,h.o,h,h.f,h.u,h.c.length);var A=30+h.f.length+jg(h.extra);y.set(h.c,h.o+A),_y(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+A+(h.m?h.m.length:0)}return I3(y,s,i.length,T,M),y}var hs=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(g=>{d.push(`${t}		${g}`)}),d.push(`${t}	}`),d.join(`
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
${t}}`}},qd=class{constructor(){this.textureUtils=null}setTextureUtils(e){this.textureUtils=e}parse(e,t,i,s){this.parseAsync(e,s).then(t).catch(i)}async parseAsync(e,t={}){t=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},t);let i=new Set,s={},r="model.usda";s[r]=null;let o=new hs("Root","Xform"),a=new hs("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let c="Scene",l=new hs(c,"Xform");l.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${c}"`]),l.addMetadata("sceneName",`"${c}"`),t.includeAnchoringProperties&&(l.addProperty(`token preliminary:anchoring:type = "${t.ar.anchoring.type}"`),l.addProperty(`token preliminary:planeAnchoring:alignment = "${t.ar.planeAnchoring.alignment}"`)),a.addChild(l);let u,h={},f={};Ny(e,l,h,i,s,t);let d=k3(h,f,t.quickLookCompatible);u=Uy()+`
`+o.toString()+`

`+d.toString(),s[r]=$u(u),u=null;for(let x in f){let m=f[x];if(m.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");m=await this.textureUtils.decompress(m)}let p=P3(m.image,m.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let g=0;for(let x in s){let m=s[x],p=34+x.length;g+=p;let _=g&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[m,{extra:{12345:y}}]}g=m.length}return Iy(s,{level:0})}};function Dy(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function P3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var ws=7;function Uy(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Ny(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=D3(u);s[f]=$u(Uy()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=L3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=V3(c,i):l=Fy(c,i);l&&(e.addChild(l),Ny(c,l,t,i,s,r))}}function Fy(n,e){let t=Dy(n,e),i=zy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function L3(n,e,t,i){let s=Fy(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function zy(n){let e=n.elements;return`( ${Xd(e,0)}, ${Xd(e,4)}, ${Xd(e,8)}, ${Xd(e,12)} )`}function Xd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function D3(n){let e=new hs("Geometry"),t=U3(n);return e.addChild(t),e}function U3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new hs(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${N3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${F3(n)}]`),s.addProperty(`normal3f[] normals = [${n0(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${n0(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${z3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${n0(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function N3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function F3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function n0(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(ws)}, ${r.toPrecision(ws)}, ${o.toPrecision(ws)})`)}return t.join(", ")}function z3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(ws)}, ${1-s.toPrecision(ws)})`)}return e.join(", ")}function k3(n,e,t=!1){let i=new hs("Materials");for(let s in n){let r=n[s];i.addChild(O3(r,e,t))}return i}function O3(n,e,t=!1){let i=new hs(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),g=o.rotation,x=Math.sin(g),m=Math.cos(g);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=m-1):(d.x+=x*f.x,d.y+=(1-m)*f.y);let p=new hs(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new hs(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(g*(180/Math.PI)).toFixed(ws)}`),_.addProperty(`float2 inputs:scale = ${Ly(f)}`),_.addProperty(`float2 inputs:translation = ${Ly(d)}`),_.addProperty("float2 outputs:result");let v=new hs(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${B3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===zs?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===fn&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new hs("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${Py(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new ot(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${Py(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new ot(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new ot(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new ot(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new ot(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new ot(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function Py(n){return`(${n.r}, ${n.g}, ${n.b})`}function B3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Ly(n){return`(${n.x}, ${n.y})`}function V3(n,e){let t=Dy(n,e),i=zy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(ws)}, ${n.far.toPrecision(ws)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(ws):a=n.getFilmWidth().toPrecision(ws),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(ws):c=n.getFilmHeight().toPrecision(ws),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(ws);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(ws);s.addProperty(`float focusDistance = ${u}`)}return s}function Ju(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Tn,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=ky(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=ky(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ky(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Yt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var po=Object.freeze({width:210,height:297,caliper:.175}),Oy=po.width/po.height,By=2.8,ec=By*Oy,gn=2/Oy,Vy=po.caliper*By/po.height,$o=po.caliper*2/po.width,Cr=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function Hy(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let m=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+m*l;i[x]=i[x-1]+Math.sqrt(m*m*c*c+p*p)}let g=ec/i[n];o[h]=f;for(let x=1,m=1;x<=n;x++){let p=x*i[n]/n;for(;m<n&&i[m]<p;)m++;let _=(p-i[m-1])/(i[m]-i[m-1]);o[h+x]=f+g*(r(h+m-1)*(1-_)+r(h+m)*_-f),a[h+x]=d+g*(s[m-1]*(1-_)+s[m]*_-d)}}}}function H3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(gn*.5))**4}function tc(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+H3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/gn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function nc(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var Gy=new WeakMap;function G3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=Gy.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];Gy.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function Wy(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new Ht(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new pr,c=[],l=gn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let g=e[d];if(!g.visible)continue;let{matrixWorld:x,scale:m,material:p}=g,_=p.uniforms,v=_.cloth.value,y=p.transparent?g.renderOrder:0;if(f&&y<f.order)continue;let M=_.flexure?.value,T=(M?Math.abs(M.x)+Math.max(Math.abs(M.y),Math.abs(M.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(m.x,l*m.y,(T+.002)*m.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){tc(g.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),nc(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||G3(t[d],S.uv)&&(f={object:g,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function W3(n){let e=n.map(({pts:i,r:s})=>{let r=new us(i.map(o=>new F(...o)),!1,"catmullrom",.5);return new to(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=Ju(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function X3(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new Tn;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new Yt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,M)=>v.copyAt(M,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,g]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(g[1]-f[1])<(d[1]-f[1])*(g[0]-f[0]),m=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?m.push(v,y,v+1,y,y+1,v+1):m.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(m),l}function Xy(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function q3(n){let e=n.attributes.normal,t=new F;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function Y3(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Ns(t);return r.colorSpace=Pn,r.userData.poseOnly=!0,r}function Yd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?W3(l):c?X3(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let M=u.index.array;u.setIndex(Array.from(t?M.slice(y.start,y.start+y.count):M.slice(0,y.start)))}tc(h,h,f,v,t),u.computeVertexNormals()}r.side===hi&&Xy(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,g=t?Y3(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new ot(a?e.thread:16777215),m=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);m&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new dn({color:x,side:r.side===fn&&!l?fn:ys,roughness:r.roughness??.79,metalness:m&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&g?.image&&!g.isDataTexture&&g.image.width>1&&g.image.height>1&&(p.map=g);let _=new Ht(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&nc(h,d.cloth?.value)&&u.computeVertexNormals(),q3(u),_}function qy(n,e,t){let i=new yn;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=Yd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(Yd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new Ms().setFromObject(i,!0),o=r.getCenter(new F);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function Yy(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function Zy(n,e){let t=new ls;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==fn)continue;let a=o.geometry,c=Xy(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=Ju([a,c]),o.material.side=ys,a.dispose(),c.dispose()}let r=await new qd().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new uo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{Yy(n)}}var Ku;function i0(){Ku?.()}function $y(n,e){i0();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,Ku===o&&(Ku=null),window.removeEventListener("pagehide",o),s.remove(),Yy(n))};Ku=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(Ku=null,s.remove(),c=new cl({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let g=new ls,x=new Qn(60,1,.01,25),m=new yn;m.add(n),m.visible=!1,m.matrixAutoUpdate=!1,u=new Ht(new Iu(.055,.067,46).rotateX(-Math.PI/2),new Ua({color:16733490,side:fn})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new ao(16776180,2.1);p.position.set(1,2,-1),g.add(m,u,p,new Va(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(m.matrix.copy(u.matrix),m.matrixWorldNeedsUpdate=!0,m.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(g,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var Ky=(n,e,t)=>n+(e-n)*t,Jy=(n,e,t)=>"#"+new ot(n).lerp(new ot(e),t).getHexString();function jy(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?Jy(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?Jy(c,e.tint,e.environment):s.color},u=e.scatter>=0?Ky(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function Qy(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=_i[n.paper],h=_i[e?.paper]||u,f=e?.material||0,d=(m,p)=>Ky(m,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new ot(h.color),f);for(let m of o)m.map?.userData.leaf?.paper||(m.color.copy(s.value),m.userData.sheetStock.value.copy(r.value),m.bumpScale=16e-5*r.value.z);for(let m of a)m.color.copy(s.value).multiplyScalar(.978);for(let m of c)m.color.set(n.binding);let g=e?.finish&&e.finish!==l.finish,x=g&&f>=.5?e.finish:l.finish;i.value.x=Object.keys(Gh).indexOf(x),i.value.y=l.strength/100*(g?Math.abs(1-2*f):1)}function e_(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,Ve((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new F(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new F(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function Z3(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((m,[,p])=>m+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(m,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(m=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,M=Math.sin(v)*m,T=e*(o-t)+y*t,S=m*(a-t)+M*t;return{x:T,y:S,nx:y,ny:M,d:y*T+M*S}})),f=n.index?.array||u.map((m,p)=>p),d=[];for(let m=0;m<f.length;m+=3){let p=[u[f[m]],u[f[m+1]],u[f[m+2]]];for(let _ of h)for(let{nx:v,ny:y,d:M}of _){if(!p.length)break;let T=A=>v*A[0]+y*A[1]-M;if(p.every(A=>T(A)<1e-7))continue;let S=[];for(let A=0;A<p.length;A++){let w=p[A],b=p[(A+1)%p.length],C=T(w),I=T(b);C<=0&&S.push(w),C>0!=I>0&&S.push(w.map((D,k)=>D+(b[k]-D)*C/(C-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let m=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(m(v,s.z),m(y,s.z),m(v,r.z),m(v,r.z),m(y,s.z),m(y,r.z))}}if(!d.length||d[0].length!==l)return n;let g=new Tn,x=0;for(let[m,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];g.setAttribute(m,new Yt(_,p.itemSize)),x+=p.itemSize}return g.normalizeNormals(),g}function t_(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?Z3(o,r.userData.board||1,c,a):o,s.r=c)}}}function Zd(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function $d(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=Zd(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var ju=class n extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Qn;let i=this,s=t.color!==void 0?new ot(t.color):new ot(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Qi,h=new F,f=new F,d=new F,g=new Et,x=new F(0,0,-1),m=new Zt,p=new F,_=new F,v=new Zt,y=new Et,M=this.camera,T=new _s(r,o,{samples:l,type:Yo}),S=new jn({name:c.name!==void 0?c.name:"unspecified",uniforms:zd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(A,w,b){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(h),M.lookAt(_),M.far=b.far,M.updateMatrixWorld(),M.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=M.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,i.visible=!1;let D=A.getRenderTarget(),k=A.xr.enabled,U=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,M),A.xr.enabled=k,A.shadowMap.autoUpdate=U,A.setRenderTarget(D);let H=b.viewport;H!==void 0&&A.state.viewport(H),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};ju.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Qu=new F;function Qs(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Qu.copy(e),Qu[i]=0,Qu.normalize();let l=.5*o/(o+a),u=1-Qu.angleTo(n)/c;return Math.sign(Qu[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Rr=class n extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,u=new F(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new F,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=Qs(x,l,"z","y",r,i),d[_+1]=1-Qs(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Qs(x,l,"z","y",r,i),d[_+1]=1-Qs(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Qs(x,l,"x","z",r,e),d[_+1]=Qs(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Qs(x,l,"x","z",r,e),d[_+1]=1-Qs(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Qs(x,l,"x","y",r,e),d[_+1]=1-Qs(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Qs(x,l,"x","y",r,e),d[_+1]=1-Qs(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var n_=`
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
`,i_=n_+`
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
`,s_=`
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
`,r_=`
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
`;function o_(){return{skyInfo:{value:new Zt(0,1,1,1)},skyTop:{value:new ot},skyFoot:{value:new ot},skyPhoto:{value:null},roomLight:{value:new Zt},edgeA:{value:new ot},edgeB:{value:new ot},edgeArt:{value:null},edgeStyle:{value:0}}}function $3(n){let e=new ju(new Mn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function J3(n){let e=new dn({roughness:.65}),t=new dn({roughness:.8}),i=new dn({roughness:.63}),s=new dn({roughness:.79}),r=[[new Rr(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Rr(1.991,2.81,.131,2,.009),t,.043,0,.09],[new Mn(2.026,2.853),i,.008,0,.1805],[new Mn(.171,2.827),s,-1.035,0,.0895]],o=new Ei,a=r.map(([c,l,u,h,f],d)=>{let g=new xu(c,l,84);g.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],g.frustumCulled=!1,g.castShadow=d===0,g.receiveShadow=!0,n.add(g);let x=new Et().compose(new F(u,h,f),new Fn().setFromEuler(new ts(0,d===3?-Math.PI/2:0,0)),new F(1,1,1));return{mesh:g,local:x}});return(c,l,u,h,f,d,g,x)=>{let m=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let M=0;M<y;M++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,g+d*M),o.rotation.set(0,0,.046*Math.sin(M*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:A,local:w}of a)A.setMatrixAt(m,new Et().multiplyMatrices(o.matrix,w));m++}}for(let{mesh:p}of a)p.visible=!!m,p.count=m,p.instanceMatrix.needsUpdate=!0}}function a_(n,e,t,i,s){let r=new Ht(new Mn(2,2),new jn({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:n_+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new yn;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new yn;o.add(a);let c=J3(a),l=new dn({roughness:.64}),u=new Ht(new za(1,1,1,96),l),h=new Ht(new Rr(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let m of[u,h])m.castShadow=!0,m.receiveShadow=!0,o.add(m);let f,d=0,g="",x;return{step(m,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,m)*.001,!0)},prepare(m,p,_,v,y,M,T,S,A){let w=m.design,b=w.stage,C=w.build,I=p("backdrop"),D=I?.image,k=A??d,{width:U,height:H}=s.domElement,ne=b.sky==="photo"&&!I?"color":b.sky,Y=Object.keys(Wh).indexOf(b.ground),de=ne!=="stock"||Y>0||b.mount!=="none"||b.copies>1||b.stack>1||!!b.float||b.window!=="none";r.visible=!S&&(ne!=="stock"||b.ground==="white"),i.skyTop.value.set(ne==="stock"?"#ffffff":b.color),i.skyFoot.value.set(b.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(im).indexOf(ne),D?U*D.height/H/D.width:1,U,H);let ve=b.float*.011,te=v*(b.stack-1),be=b.mount==="none"?0:b.height*.01,ee=ve*(1+.166*Math.sin(k*1.41)),le=te+be;i.roomLight.value.set(["none","panes","blinds"].indexOf(b.window),k*b.drift*.013,Y,Math.min(1,le*4+ee*3)),i.edgeA.value.set(C.ink),i.edgeB.value.set(C.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=C.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(C.edge);let B=y?1.06:2.08,z=(B+Math.ceil((b.copies-1)/2)*2.35)*t.x,O=[y,b.copies,b.stack,v,m.binding,C.ink,C.edge,w.media.spine,!!p("spine")].join("|");(g!==O||_!==x)&&(c(m,w,t,_,p,v,-te,B),g=O,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-le,o.visible=!M,h.visible=b.mount==="block"||b.mount==="plate",u.visible=b.mount==="disc",h.scale.set(z+.49,t.y*1.88,be);let Z=Math.hypot(z,t.y*1.62)+.27;u.scale.set(Z,be,Z),h.position.z=u.position.z=-te-be*.5-.003,l.color.set(b.standColor),l.transparent!==(b.mount==="plate")&&(l.transparent=b.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let ce=!S&&!M&&b.ground!=="none"&&(!T||de),ye=ce&&["glass","steel","mirror"].includes(b.ground)&&b.reflection>0;return ye&&!f&&(f=$3(n)),f&&(f.visible=ye,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=b.reflection*.01*(b.ground==="mirror"?1:b.ground==="glass"?.52:.29)),{visible:ce,custom:de,lifted:ee,shift:le,at:k,pitch:ve*.073*Math.cos(k*1.23),yaw:ve*.08*Math.sin(k*.92),scale:b.copies>1?Math.max(1,z/B*.92):1+Math.min(.6,(le+ve)*.215)}},orient(m){f&&(f.visible=f.visible&&m)}}}function c_(n){let e=new ls,t=new Ha(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new Ze},px:{value:new Ze},invertPV:{value:new Et},oldPV:{value:new Et}},a=new jn({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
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
 }`});e.add(new Ht(new Mn(2,2),a));let c=new Et;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:g,height:x}=n.domElement;(!i||i.width!==g||i.height!==x)&&(i?.dispose(),s=-1,i=new _s(g,x,{depthTexture:new Fa(g,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/g,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let m=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&m>0&&m<.24?d.blur/100*Math.min(2,1/(24*m)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:sc,max:mo,sin:Ss,cos:Jd,exp:s0,abs:l_,sqrt:ul,PI:ic}=Math;function K3(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=ul(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function u_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=l_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function h_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*ic/180,a=Jd(o)*n.wind/100,c=Ss(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*ic/180,f=n.depth/100,d=s*n.x/100,g=r*n.y/100,x=n.tether/100,m=l_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,M,T,S=1)=>{let A=1/ul(S),w=mo(0,i-.18*(S-1)*(1-s0(-i*2))),b=y*2.39996,C=w*1.63+b,I=A*(.68+.21*Ss(C)+.09*Ss(C*2.27))*(1-s0(-2*T)),D=l*s0(-2.41*T)*Ss(T*ic*3.6)*Ss(T*ic),k=v.x*(1+D)+a*s*.61*I+u*s*.12*(Ss(w*1.56+b)+.36*Jd(w*3.35+y)),U=v.y*(1+D)+c*r*.68*I+u*r*.16*(Jd(w*1.79+b)+.31*Ss(w*4.12-y)),H=v.z*f+u*2*Ss(w*2.1+y*1.1)+(f-1)*3.2*Ss(b),ne=U-p*K3(mo(0,r*.84+p*U),m*ul(S),.08+.78*l,mo(0,w-M*.45)),Y=x*(1+.08*l*Ss(3*w+b))*(.91+.09*T),de=n.paper&&n.collisions?mo(0,Y-.48):0,ve=1-Y+de*de/(de+.25);return _.dx=T*(k*ve+d*Y-v.x),_.dy=T*(ne*ve+g*Y-v.y),_.dz=T*(sc(30,H*ve+n.z*Y+.008*M*x)-v.z),_.angle=T*h*w,_.curl=T*((.16*u+.001*n.wind)*Jd(3.41*w+b)+l*.14*Ss(C))*sc(1.2,.72+.63*l),_}}function f_(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=sc(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?mo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function d_(n,e=1){let t=sc(2.5,mo(.42,n/140));return{mass:t,flex:sc(1.95,mo(.22,(t*e)**-1.42))}}function p_(n,e,t,i){let s=.23+.17*i+.08/ul(t),r=sc(1,.79+.09*i+.076/ul(t)),o=sc(1,mo(0,(n/e-s)/(r-s))),a=Ve(o/.8),c=mo(0,(o-.73)/.27),l=.125*Ss(c*ic)*(1-c)/ul(t);return{slide:a,hop:l,rest:Ve(o),impact:Ss(o*ic)*Ss(o*ic)}}var hl=`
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
`;function r0(n,e=!1){let t=hl.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),i=hl.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",t);if(t<0||i<0)return hl;let s=n?10:14,r=n?16:28;return hl.slice(0,t)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+hl.slice(i)}var m_=`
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
`;function g_(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Ns(e);return i.anisotropy=4,i}var x_=`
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
`,v_=`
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
`,y_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,__=`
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
`,M_=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function b_(n,e,t){let i=new yn;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new yn,r=new yn;i.add(s,r);let o=new dn({roughness:.82}),a=new dn({color:14276817,metalness:.38,roughness:.23}),c=new dn({roughness:.73,side:fn});function l(I,D,k,U,H,ne,Y){let de=new Ht(k,U);return de.name=D,de.castShadow=de.receiveShadow=!0,de.position.set(H,ne,Y),I.add(de),de}function u(I,D,k,U,H,ne,Y,de,ve){return l(I,D,new Rr(k,U,H,2,Math.min(.01,H*.41,k*.41,U*.41)),ne,Y,de,ve)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new us([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new F(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new to(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new dn({roughness:.43,alphaTest:.32}),g=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new _u(.253,72),d,-.514,-.86,.203);g.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new Mn(.58,.58),new dn({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let m=new Du({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:fn});m.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,m,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new Xo;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new Oa(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let M=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,D,k)=>{I.material.color.set(D?16777215:k),I.material.map!==D&&(I.material.map=D||null,I.material.needsUpdate=!0)},A=0,w=0,b;function C(){r.position.set(-2.44*A,.14*A,.115*Math.sin(Math.PI*A)),r.rotation.z=.052*A}return{assign(I){let D=I.build;s.visible=D.elastic,o.color.set(D.accent),f.visible=T.visible=D.clip,p.visible=D.plastic;let k=t(I.media.sticker);if(g.visible=D.seal&&!k,x.visible=D.seal&&!!k,d.color.set(D.accent),S(x,k,D.accent),k){let H=k.image.width/k.image.height;x.scale.set(Math.min(1,H),Math.min(1,1/H),1)}let U=I.media.jacket?.203:.18;g.position.z=x.position.z=U+.003,f.position.z=U,r.visible=D.box,c.color.set(D.boxColor),S(M,t(I.media.caseArt),D.boxColor),b!==D.slide&&(b=D.slide,w=A=b/100),C()},update(I){if(!T.visible)return;let D=I.geometry.attributes.position,k=D.count-1;T.position.set(D.getX(k)-.31,D.getY(k)+.012,D.getZ(k)+.006)},get open(){return w>.5},get extension(){return r.visible?A:0},toggle(){return w=w>.5?0:1,w},step(I){return A===w?!1:(A=Math.abs(A-w)<.002?w:w+(A-w)*Math.exp(-I*.006),C(),!0)}}}function o0(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of qp(e,s.page,t))i.set(r,s);return i}function Kd(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,g=r*e.height/100,x=Math.max(1,Math.min(d,g)*e.size/200),m=x*s/d,p=x*r/g;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=m*2*i.width/v,M=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-M/2,y,M),a.restore()}return o}let _=(v,y)=>{a.beginPath();let M=m+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,M,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-M,f-S,M*2,S*2,Math.min(S,M*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function w_(n,e,t,i,s){let r=new yn;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new eo(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function g(B,z,O){let Z=new Ht(z,new dn({roughness:.72,side:fn,...O}));return Z.castShadow=Z.receiveShadow=!0,Z.visible=!1,B.add(Z),Z}function x(B,z,O,Z,ce,ye,De=0){let Ke=g(B,new Mn(z,O),{});return Ke.position.set(Z,ce,ye),Ke.rotation.y=De,Ke}let m=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(B=>B.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&B.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new yn;r.add(y);let M=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=g(y,new Ci(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let A=g(y,new Ci(.26,2.878,.005),{color:16051938});A.position.set(.916,0,.182);let w=g(y,new Ci(.012,2.882,.021),{color:16051938});w.position.set(1.043,0,.187);let b=g(n,new Mn(1,1,6,80),{roughness:.41}),C=g(r,new Mn(1,1,6,28),{roughness:.41}),I=[-1,1].map(B=>({side:B,sheet:n.children.find(z=>z.name===(B<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:g(n,new Mn(1,1,40,36),{}),amount:0,goal:0}));function D(B,z){B.visible=!!z,B.material.map!==z&&(B.material.map=z||null,B.material.needsUpdate=!0)}let k={side:1,sheet:n.children.find(B=>B.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:g(n,new Mn(1,1,40,36),{}),amount:0,goal:0};for(let B of I)B.obj.userData.board=B.side;let U=B=>o.get(B)?.texture,H=b_(r,n,U);function ne(){H.assign(c.design);let B=c.design.media;D(m,U(B.back)),D(_,U(B.back)),D(v,U(B.spine));let z=!!U(B.jacket);D(M,U(B.jacket)),D(T,U(B.back)||U(B.jacket)),y.visible=z&&h<.997,S.visible=A.visible=w.visible=z,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function Y(B){if(o.has(B))return o.get(B).promise;let z={};o.set(B,z);let O=new Image;return O.src=i(B),z.promise=O.decode().then(()=>{if(o.get(B)!==z)return;let Z=Math.min(1,2304/Math.max(O.naturalWidth,O.naturalHeight)),ce=document.createElement("canvas");ce.width=Math.max(1,Math.round(O.naturalWidth*Z)),ce.height=Math.max(1,Math.round(O.naturalHeight*Z));let ye=ce.getContext("2d");B!==c.design.media.sticker&&!c.design.leaves.some(Ke=>Ke.stencil===B)&&(ye.fillStyle="#fff",ye.fillRect(0,0,ce.width,ce.height)),ye.drawImage(O,0,0,ce.width,ce.height);let De=z.texture=new Ns(ce);De.colorSpace=Pn,De.anisotropy=4,ne()}).catch(()=>{o.get(B)===z&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),z.promise}function de(B){let z=B.design;c?.design.media.jacket!==z.media.jacket&&(f=h=0),c=B;let O=new Set(Object.keys(z.media).filter(Z=>Z!=="music").map(Z=>z.media[Z]).filter(Boolean));for(let Z of z.leaves)Z.wing&&Z.art&&O.add(Z.art),Z.stencil&&O.add(Z.stencil);for(let[Z,ce]of o)O.has(Z)||(ce.texture?.dispose(),o.delete(Z));u=Promise.all([...O].map(Y)),b.material.color.set(z.ribbonColor),C.material.color.copy(b.material.color),ne()}function ve(B){let z=B.sheet.geometry.attributes,O=1;for(;O<z.uv.count&&z.uv.getY(O)===z.uv.getY(0);)O++;return{pos:z.position,w:O,h:z.uv.count/O-1}}function te(B,z){let{side:O,obj:Z}=B,ce=B.leaf,ye=B===k;if(Z.visible=!!ce?.wing&&(!ye||z.turning),!Z.visible)return;D(Z,U(ce.art)||d),Z.material.color.set(ce.art?16777215:16118505);let De=Z.geometry.attributes.position,Ke=Z.geometry.attributes.uv,{pos:L,w:_e,h:Me}=ve(B),ge=(1-B.amount)*Math.PI,se=ce.wing*.0196*ce.width/100;for(let Fe=0;Fe<De.count;Fe++){let Te=Ke.getY(Fe)*Me,Be=Math.floor(Te),yt=Te-Be,xt=(Be+1)*_e-1,P=Math.min(L.count-1,xt+_e),R=O===1?Ke.getX(Fe):1-Ke.getX(Fe),j=L.getX(xt)*(1-yt)+L.getX(P)*yt,oe=L.getZ(xt)*(1-yt)+L.getZ(P)*yt,Re=L.getY(xt)*(1-yt)+L.getY(P)*yt,fe=Math.atan2(L.getZ(xt)-L.getZ(xt-1),O*(L.getX(xt)-L.getX(xt-1))),lt=ge+fe,qe=.006+.017*Math.sin(R*Math.PI)*Math.sin(ge),ct=se*R,et=j+O*(ct*Math.cos(lt)-qe*Math.sin(fe)),Ue=oe+ct*Math.sin(lt)+qe*Math.cos(fe);if(ce.fold==="poster"){let We=se*.72;et=j,Ue=oe+.011;for(let rt=0;rt<4;rt++){let it=Math.min(1,Math.max(0,4*R-rt))*We,Xe=Math.max(0,Math.min(1,B.amount*1.48-.16*rt)),dt=fe+(rt%2===0?Math.PI-.016:.014)*(1-Xe);et+=O*it*Math.cos(dt),Ue+=it*Math.sin(dt)}}else if(ce.fold==="photo"||ce.fold==="card"){let We=B.amount,rt=Math.sin(Math.PI*We),it=se*(ce.fold==="photo"?.8:.91),Xe=it*(ce.fold==="photo"?1.14:.614),dt=O*(.14+.52*We+.24*rt),G=(Ke.getX(Fe)-.5)*it,ze=(Ke.getY(Fe)-.5)*Xe;et=O*(.84+We*1.57)+G*Math.cos(dt)-ze*Math.sin(dt),Re=.33-1.64*We+G*Math.sin(dt)+ze*Math.cos(dt),Ue=(.046+Math.max(.16,oe))*(1-We)+.021+rt*(.49+G*.17+ze*.21)}else if(ce.fold==="concertina"){let We=se/1.6,rt=(1-B.amount)*Math.PI*.975+.025;et=j,Ue=oe+.007;for(let it=0;it<3;it++){let Xe=Math.min(1,Math.max(0,3*R-it))*We,dt=fe+(it%2===0?rt:.015);et+=O*Xe*Math.cos(dt),Ue+=Xe*Math.sin(dt)}}else if(ce.fold==="pocket"){let We=Math.abs(R-.5)*2,rt=Math.max(0,(Te/Me-.58)/.42),it=(.58+.29*We)*Math.min(1,Te/Me/.58),Xe=rt*(.36-.29*We);Re=L.getY(0)+(L.getY(Me*_e)-L.getY(0))*(it+Xe*(1-2*B.amount)),et=j-O*ct*Math.cos(fe),Ue=oe-O*(j-et)*Math.sin(fe)+.035+.05*Math.sin(R*Math.PI)+Xe*.9*Math.sin(B.amount*Math.PI)+.02*rt}else if(B.amount<.5){let We=(_e-1)*R*ce.wing/100,rt=xt-Math.floor(We),it=We%1,Xe=Math.min(L.count-1,rt+_e),dt=Ae=>(Ae(rt)*(1-it)+Ae(rt-1)*it)*(1-yt)+(Ae(Xe)*(1-it)+Ae(Xe-1)*it)*yt,G=(1-2*B.amount)**3,ze=Math.atan2(L.getZ(rt)-L.getZ(rt-1),O*(L.getX(rt)-L.getX(rt-1)));et+=(dt(Ae=>L.getX(Ae))-O*qe*Math.sin(ze)-et)*G,Ue+=(dt(Ae=>L.getZ(Ae))+qe*Math.cos(ze)-Ue)*G}De.setXYZ(Fe,et,Re,Ue)}De.needsUpdate=!0,Z.geometry.computeVertexNormals(),Z.geometry.boundingSphere=null}function be(B,z,O){let Z=B.geometry.attributes.position,ce=B.geometry.attributes.uv,ye=c.design.ribbon,De=O.ribbonHere;if(B.visible=!!ye,!B.visible)return;let Ke=O.ribbonSide??(ye<O.page?-1:1);B.userData.board=Ke;let{pos:L,w:_e,h:Me}=ve(I[Ke===1?1:0]);for(let ge=0;ge<Z.count;ge++){let se=ce.getX(ge)-.5,Fe=1-ce.getY(ge),Be=1-(.11+.89*(z?0:O.ribbonExposure??(De?1:0)))*(1-Fe),yt=1.392-Be*3.1+(Fe>.98?se*.04:0),xt=.145+.326*Be+.066*Math.sin(5.1*Be),P=Math.round(Math.max(0,Math.min(1,.5+yt/2.8))*Me)*_e+Math.round(xt/1.98*(_e-1)),R=yt<-1.4?Math.max(.007,.04-(Math.abs(yt)-1.4)*.13):De||O.ribbonExposure>0?L.getZ(P)+.011:.041;Z.setXYZ(ge,(z?-.956+xt:Ke*xt)+se*.063,yt,(z?.105:R)+.002*Math.cos(se*6)+.012*Math.sin(21*Be)*Math.max(0,Be-.9)*4)}Z.needsUpdate=!0,B.geometry.computeVertexNormals(),B.geometry.boundingSphere=null}function ee(B){l=B,H.update(I[1].sheet);for(let z of I){let O=z.side<0?B.leftLeaf:B.rightLeaf,Z=O?.page;z.leaf?.page!==Z&&(z.amount=a.get(Z)??0),z.leaf=O,z.goal=a.get(Z)??0,te(z,B)}k.leaf=B.turnLeaf,k.amount=a.get(k.leaf?.page)??0,te(k,B),be(b,!1,B),be(C,!0,B)}function le(B){let z=H.step(B),O=(Z,ce)=>Z===ce||(z=!0,Math.abs(Z-ce)<.002)?ce:Z+(ce-Z)*(1-Math.exp(-B*.007));if(h=O(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!M.material.map&&h<.997,l)for(let Z of I)Z.amount!==Z.goal&&(Z.amount=O(Z.amount,Z.goal),te(Z,l));return z}return{finish:de,update:ee,step:le,get ready(){return u},file:U,art:B=>U(c?.design.media[B]),get front(){return U(c.design.media.front)},get mask(){return U(c.design.media.mask)},get caseOpen(){return H.open},get caseExtension(){return H.extension},toggleCase(){let B=H.toggle();return t(),B},get center(){return I.reduce((B,z)=>B+z.side*z.amount*(z.leaf?.wing||0)*.0098*(z.leaf?.fold==="poster"?2.88:z.leaf?.fold==="concertina"?1.87:["card","photo"].includes(z.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,k].map(B=>B.amount*(B.leaf?.wing||0)/100*(B.leaf?.fold==="poster"?3.26:B.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(B){let z=I.find(O=>O.leaf?.page===B);z&&(z.goal=1-z.goal,a.set(B,z.goal),t())}}}var{PI:eh,cos:j3,sin:Q3}=Math;function S_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new za(h,h,f,32);d.rotateX(eh/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,g=u?.119:.139,x=u?.132:.119,m=(_,v)=>[f+g*j3(_),v,d+x*Q3(_)],p=(_,v,y,M=0,T=34)=>Array.from({length:T+1},(S,A)=>m(_+(v-_)*A/T,y+M*A/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,A=u?.73:.19,w=o?p(A-eh,A+eh,S-c/2,c):p(A,A+eh*1.89,S);if(i(h,l,w,o?.0095:.0068,44),!o&&T<0){let b=A+eh*1.89;i(h,l,[m(b,S),m(b+.06,S+.012),m(b+.06,S+.03),m(b,S+.042)],.0068,12)}}let M=u?[-.903]:[-.134,.134];for(let T of M){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ci(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new F((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function T_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",g=["case5","case9","case8"].includes(f);for(let ee of a)l.includes(ee.name)&&(ee.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(ee.name)&&o.push([ee.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===e&&(ee.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===n&&(ee.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,m=d?0:(x+.001)/1.979;for(let[ee,le]of c){for(let B=0;B<ee.count;B++)ee.setXY(B,(le[2*B]-m)/(1-m),.5+(le[2*B+1]-.5)/(1-m));ee.needsUpdate=!0}if(d)return;let p=new Map;function _(ee,le,B){if(B.index){let O=B.toNonIndexed();B.dispose(),B=O}let z=ee+"/"+le;p.has(z)||p.set(z,{where:ee,kind:le,list:[]}),p.get(z).list.push(B)}function v(ee,le,B,z,O,Z,ce,ye,De=.0018){let Ke=new Rr(Z,ce,ye,3,Math.min(Z/2,ce/2,ye/2,De));Ke.translate(B,z,O),_(ee,le,Ke)}function y(ee,le,B,z,O,Z,ce,ye,De){v("shut",le,B,z,O,Z,ce,ye,De),v(ee?"front":"back",le,(ee?-1:1)*(B+1.0695),z,ee?.1746-O:O,Z,ce,ye,De)}function M(ee,le,B,z,O=28){let Z=new us(B.map(([ce,ye,De])=>new F(ce,ye,De)));_(ee,le,new to(Z,O,z,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",A=f==="flap",w=f==="wire",b=f==="coil",C=w||b,I=f==="screws",D=f==="japanese",k=f==="coptic",U=f==="swiss",H=g&&f!=="case8"||U?"linen":"paper",ne=g?2.858:2.847,Y=S?-1.078:U?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,de=f==="case8"?.039:g?.018:.009,ve=f==="case9"?"ivory":H;function te(ee,le,B){let z=new Xo(ee.map(([Z,ce])=>new Ze(Z,ce))),O=new Oa(z,{steps:1,depth:B,bevelEnabled:!1});O.rotateX(Math.PI/2),O.translate(0,B/2,0),_("shut",le,O)}if(T||S||f==="case5"||U){let le=[],B=T?.037:U?.005:S?.045:.032,z=T?.087:S?.084:.086;for(let Z=0;Z<=36;Z++){let ce=Z/36*Math.PI;le.push([Y-de*.5+B*(1-Math.sin(ce)),.0875-z*Math.cos(ce)])}let O=le.map(([Z,ce])=>[Z+de*.73,.0875+(ce-.0875)*(1-de*4)]);te([[-.941,.0875-z],...le,[-.941,.0875+z],[-.941,O.at(-1)[1]],...O.reverse(),[-.941,O.at(-1)[1]]],H,ne)}else!C&&!I&&!k&&!D&&v("shut",H,Y,0,.0875,de,f==="case9"?2.805:ne,f==="case9"?.126:.171,.008);!C&&!I&&!k&&!D&&v("open",H,U?.04:0,0,.008,S?.36:U?.39:.24,ne,.013,.005);for(let ee of[!0,!1]){let le=ee?.164:.011,B=f==="case8"?-.959:-.948;!T&&!S&&!U&&!C&&!I&&!k&&!D&&f!=="case5"&&v("shut",H,(Y+B)/2,0,f==="case9"?ee?.147:.028:le,B-Y+.008,ne,f==="case9"?.006:.019,.005);let z=ee?.1757:4e-4;if(x>.001&&(y(ee,ve,-.962+x/2,0,z,x,ne,.0036,.0014),!T&&!C&&y(ee,"score",-.963+x,0,z,.0036,ne-.004,.0039,.0015)),f==="glue"||S){let O=S?[-.917,-.879]:[-.9];for(let Z of O)y(ee,"score",Z,0,z,.0036,ne-.004,.0028,.001),y(ee,"ivory",Z+.0029,0,z,.0013,ne-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let O=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let Z of[-1,1])y(ee,O,.031,Z*1.426,le,1.987,.009,.023,.003),f==="case8"&&y(ee,"paper",.031,Z*1.43,z,1.99,.016,.009,.003);y(ee,O,1.021,0,le,.009,2.851,.023,.003),f==="case8"&&(y(ee,"paper",-.951,0,le,.02,2.861,.033,.005),v("shut","score",-.978,0,le,.011,2.845,.023,.004)),f==="case9"&&y(ee,"ivory",-.964,0,le,.017,2.855,.029,.003)}}if(U&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(C||I||D||k)&&S_(f,{add:_,box:v,tube:M,trim:i}),S){for(let ee=0;ee<8;ee++){let le=.038+ee*.01435;M("shut","ivory",[[-.986,-1.401,le-.006],[-.999,-1.401,le],[-.986,-1.401,le+.006]],.00145,12),M("shut","ivory",[[-.986,1.401,le-.006],[-.999,1.401,le],[-.986,1.401,le+.006]],.00145,12)}for(let ee of[-1,1])v("open","ivory",ee*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let ee of[-1,1]){v("shut","ivory",-.991,ee*1.405,.088,.018,.012,.114);for(let le=0;le<16;le++){let B=.034+le*.0071;M("shut",le%2?"gold":"linen",[[-.99,ee*1.397,B],[-.997,ee*1.413,B+.002],[-.984,ee*1.407,B+.003]],.0033,10)}}for(let ee=0;ee<3;ee++){let le=["ruby","gold","blue"][ee],B=.055+ee*.032,z=(O,Z,ce,ye)=>{let De=new Mn(.056,.22,6,24),Ke=De.attributes.position;for(let L=0;L<Ke.count;L++){let _e=Ke.getX(L),Me=Ke.getY(L)/.22+.5;Ke.setXYZ(L,Z+_e+(.018+ee*.059)*Me*Me,ce+(.222+ee*.033)*Me+_e*.36*Me,ye+.021*Math.sin(Me*5+ee*.6)+.002*Math.cos(_e*115))}De.computeVertexNormals(),_(O,le,De)};z("shut",-.915,1.377,B),z("open",.118+ee*.039,1.373,.047+ee*.008)}}if(A){for(let ee of[-1,1])M("shut","ivory",[[.275,ee*1.424,.033],[.91,ee*1.424,.033],[1.028,ee*1.424,.029],[1.026,ee*1.424,.009],[.956,ee*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let ee of[-1,1])y(!1,"ivory",.65,ee*1.421,.026,.732,.004,.004);for(let ee=0;ee<8;ee++)v("shut","thread",-.985,1.401,.037+ee*.01435,.019,.004,.003)}if(T){let ee=f==="staples",le=f==="knot",B=ee?"wire":"thread";for(let z of[!0,!1]){let O=z?"shut":"open",Z=(ye,De=0,Ke=0)=>z?[Y-de/2-De,ye,.088+Ke]:[Ke,ye,.057+De],ce=ye=>{let De=new Pu(le?.013:.0062,12,8);De.scale(...z?[.34,1,1]:[1,1,.34]),De.translate(...Z(ye,8e-4)),_(O,"hole",De)};if(ee)for(let ye of[-.68,.68]){let De=ye-.077,Ke=ye+.077;if(ce(De),ce(Ke),z)M(O,B,[Z(De,-.01),Z(De,.003),Z(De+.009,.005),Z(Ke-.009,.005),Z(Ke,.003),Z(Ke,-.01)],.0037,36);else for(let L of[-1,1])M(O,B,[Z(ye+L*.077,-.009),Z(ye+L*.077,.004),Z(ye+L*.064,.006),Z(ye+L*.022,.003)],.0034,18)}else if(le){let ye=(De,Ke)=>{let L=new us(De.map(ge=>new F(...Z(...ge)))),_e=Math.max(24,Math.ceil(L.getLength()*222)),Me=L.computeFrenetFrames(_e,!1);for(let ge=0;ge<3;ge++){let se=[];for(let Fe=0;Fe<=_e;Fe++){let Te=Fe*.89+ge*2*Math.PI/3;se.push(L.getPointAt(Fe/_e).addScaledVector(Me.normals[Fe],Ke*.49*Math.cos(Te)).addScaledVector(Me.binormals[Fe],Ke*.49*Math.sin(Te)).toArray())}M(O,ge===1?"ply":"thread",se,Ke*.59,_e)}};for(let De of[-1.12,0,1.12])ce(De);for(let De of[-1,1])ye([[0,-.004],[De*.022,.01],[De*.53,.009],[De*1.102,.009],[De*1.12,-.004]],.0083),z&&(ye([[De*.005,.008],[De*.019,.021,.009],[De*.013,.043,.013],[-De*.013,.041,.002],[-De*.017,.026,-.003],[0,.018,.011]],.009),De<0?ye([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):ye([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let ye=0;ye<43;ye++){let De=-1.333+ye*.062,Ke=8e-4*Math.sin(ye*12.23);ce(De),M(O,B,[Z(De,-.003,Ke),Z(De+.006,.003,Ke),Z(De+.031,.004,Ke),Z(De+.056,.003,Ke),Z(De+.062,-.003,Ke)],.003,16)}ce(1.333),z&&M(O,B,[Z(1.333),Z(1.384,.008),Z(1.421,.012,.008),Z(1.457,.028,.018)],.0024)}}}let be={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:ee,kind:le,list:B}of p.values()){let z=Ju(B);B.forEach(Ke=>Ke.dispose());let O=le==="wire"||le==="brass",Z=le==="linen",ce=new dn({color:be[le]??16777215,side:fn,roughness:O?.23:Z?.86:["ruby","blue","gold"].includes(le)?.34:.66,metalness:O?.57:0});Object.hasOwn(be,le)||o.push([ce,["thread","ply"].includes(le)?"thread":"binding",le==="score"?.39:le==="ply"?.7:1]);let ye=new Ht(z,ce);ee==="shut"&&T&&["thread","ply","wire","hole"].includes(le)&&(ye.userData.atFold=!0),ye.name=Z?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+le,le==="enamel"&&(ce.roughness=.24,ce.metalness=.14),(le==="thread"||le==="ply"||le==="wire")&&(ce.roughness=O?.18:.82),ye.castShadow=!0,ye.receiveShadow=!0,(ee==="shut"?e:ee==="open"?n:n.children.find(Ke=>Ke.userData.board===(ee==="front"?-1:1)&&Ke.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(ye),r.push(ye),t(ye)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let g=Hr(f);for(let x of a)l.includes(x.name)&&(x.visible=g&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=g);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,m,p]of o)x.color.set(f[m]).multiplyScalar(p)}}function A_(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function E_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,g,x,m,p,_){let v=d[g],y=d[g+x],M=m===0?2*v-y:d[g-x],T=m+2>p?2*y-v:d[g+x*2];return v+.5*_*(y-M+_*(2*M-5*v+4*y-T+_*(3*(v-y)+T-M)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,g]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=o;m++){let p=Math.min(s-1,Math.floor(m/2));for(let _=0;_<3;_++)l[(x*(o+1)+m)*3+_]=u(g,(x*(s+1)+p)*3+_,3,p,s,m/2-p)}for(let x=0;x<=a;x++){let m=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(m*(o+1)+p)*3+v,(o+1)*3,m,r,x/i-m);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:ei,sin:rn,cos:Pi,exp:Bs,max:Ko,min:go,sqrt:C_}=Math,er=n=>Ko(0,go(1,+n||0)),jd=16776956;function eC(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=go(255,Ko(0,u)),i[l+3]=255}let o=new eo(i,n,e,ns);return o.wrapS=o.wrapT=dr,o.generateMipmaps=!0,o.magFilter=Gi,o.minFilter=js,o.anisotropy=4,o.needsUpdate=!0,o}function Jo(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function th(n,e){let t=new Tn;return t.setAttribute("position",new sn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function fl(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],g=s[u+1]-s[l+1],x=s[u+2]-s[l+2],m=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=g*_-x*p,y=x*m-d*_,M=d*p-g*m,T=i/C_(Ko(1e-22,v*v+y*y+M*M));r[c]=v*T,r[c+1]=y*T,r[c+2]=M*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function rc(n,e,t,i,s=!0){let r=new Ht(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var tC={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function R_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?A_(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let g of u.p)f.p.push(g);for(let g of u.i)f.i.push(g+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new us(u.pts.map(_=>new F(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,g=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(g,!1),m=h.getSpacedPoints(g),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(m[0],m[g]);for(let _=2;_<g-1;_+=5){let v=m[_],y=rn(v.y*1317+v.z*728)*ei,M=x.normals[_],T=x.binormals[_],S=x.tangents[_],A=M.clone().multiplyScalar(Pi(y)).addScaledVector(T,rn(y)),w=v.clone().addScaledVector(A,u.r*.88),b=w.clone().addScaledVector(A,u.r*(.64+.31*rn(v.y*2574))),C=b.clone().lerp(w,.34).addScaledVector(S,.0013);b.addScaledVector(S,.0031+.0017*Pi(y)),a.push(...w.toArray(),...C.toArray(),...C.toArray(),...b.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=g;y++){let M=y*f/g,T=M*ei*2/.0164+2*ei*_/d+.082*rn(M*136),S=u.r*(1+.036*rn(M*184)+.017*rn(M*563)),A=.962+.045*Pi(4.1*_+.7)+.026*rn(M*97+_),w=.47*S,b=.58*S,C=m[y],I=x.normals[y],D=x.binormals[y];for(let k=0;k<p;k++){let U=k*2*ei/p+T,H=w*Pi(T)+b*Pi(U),ne=w*rn(T)+b*rn(U);o.p.push(C.x+H*I.x+ne*D.x,C.y+H*I.y+ne*D.y,C.z+H*I.z+ne*D.z);let de=(.76+.24*Pi(U-T))*A;if(o.shading.push(de,de*(1+.07*rn(_*2)),de),y){let ve=v+y*p+k,te=v+y*p+(k+1)%p;o.i.push(ve-p,te-p,ve,te-p,te,ve)}}}}}if(a.length){let u=new Tn;u.setAttribute("position",new sn(a,3));let h=new vu(u,new jc({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:g,print:x}of i.values()){let m=new dn({color:tC[h]||jd,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:fn});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let M of c){let T=(f[v+1]-M.y)*102,S=(f[v+2]-M.z)*131;y=go(y,T*T+S*S)}f[v]+=.00106*Bs(-y)*go(1,(-.99-f[v])*170)}let p=th(f,d);if(g&&(p.setAttribute("color",new sn(g,3)),m.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let M=0;M<y.length;M+=3)v.push((y[M]-.031)/1.979+.5,y[M+1]/2.846+.5);p.setAttribute("uv",new sn(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new sn(v,2))}let _=rc(t,h,p,m,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function I_(n){let e=new yn;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=R_(n,"closed",e);return{group:e,cover:i=>i&&Jo(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function P_(n,e=!1){let t=new yn;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:c,ry:l}=E_(n,e),u=(s+1)*(i+1),{boards:h,title:f}=R_(n,"bindings",t),d=[-1,1].map(X=>{let pe=new Mn(1,1,12,1),Se=rc(t,"\u0428\u0430\u0440\u043D\u0438\u0440",pe,new dn({color:13220516,side:fn,roughness:.9}));return Se.userData.board=X,()=>{let Le=pe.attributes.position;for(let st=0;st<=12;st++){let Je=st/12,je=se.layFlat?.004*(1-Je)+(.017*ee+.004*le)*Je:.084*(1-Je)+(.119*ee+.004*le)*Je,Ge=.046*(1-Je)+(g+Be(X)+.119*le-.004*ee)*Je+.003*rn(Je*ei);Le.setXYZ(st,X*je,1.398,Ge),Le.setXYZ(st+12+1,X*je,-1.398,Ge)}Le.needsUpdate=!0,pe.computeVertexNormals(),pe.boundingSphere=null}}),g=n.base,x=n.pulp;function m(X){return new dn({color:jd,roughness:.84,side:X,shadowSide:fn,vertexColors:!0})}function p(X,ae,pe){let Se=X<0?r:o,Le=th(Se.p,Se.i);Le.attributes.position.setUsage(qa);let st=new Float32Array(2*u),Je=new Float32Array(2*u),je=new Float32Array(3*u);for(let V=0;V<u;V++){let he=V%(i+1)/i,re=Math.floor(V/(i+1))/s;st[2*V]=X<0?1-he:he,Je[2*V]=1-st[2*V],st[2*V+1]=Je[2*V+1]=re;let me=1-.32*Bs(-60*he)-.045*Bs(-15*he)-.018*Math.pow(he,15);je[3*V]=je[3*V+1]=je[3*V+2]=me}Le.setAttribute("color",new Yt(je,3)),Le.setAttribute("uv",new Yt(st,2));let Ge=rc(t,ae,Le,m(ys));Ge.userData.grid=[i,s];let Qe={s:X,geo:Le,face:Ge};if(Ge.material.userData.paper=!0,Ge.userData.board=X,pe){let V=new Tn;V.setIndex(Le.getIndex());for(let he of["position","normal","color"])V.setAttribute(he,Le.attributes[he]);V.setAttribute("uv",new Yt(Je,2)),Qe.verso=rc(t,ae+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",V,m(hi),!1),Qe.verso.userData.board=X,Qe.verso.userData.grid=[i,s],Ge.material.userData.back={value:null},Qe.verso.material.userData.back={value:null},Qe.verso.material.userData.paper=!0}return Qe}let _=p(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),v=p(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=p(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),M=p(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),S=Array.from({length:3},(X,ae)=>p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(ae+2),!0));function A(X,ae,pe){Jo(X.face,ae),Jo(X.verso,pe),X.face.material.userData.back.value=pe||null,X.verso.material.userData.back.value=ae||null}let w;function b(X){w||(w=new eo(new Uint8Array([249,250,247,90]),1,1),w.colorSpace=Pn);let ae=X.userData.transmission;return w.userData.transmission!==ae&&(w.userData.transmission=ae,w.image.data[3]=Math.round(255*(1-ae)),w.needsUpdate=!0),w}let C=[_.face,v.face,_.verso,v.verso],I=[];for(let X=0;X<i;X++)I.push(X);for(let X=0;X<s;X++)I.push(X*(i+1)+i);for(let X=i;X>=0;X--)I.push(s*(i+1)+X);let D=I.length,k=I.filter(X=>X%(i+1)%c===0&&Math.floor(X/(i+1))%l===0),U=k.length,H=189,ne=eC(256,512,(X,ae,pe)=>{let Se=ae>>3;return[187,215,237,245,249,241,231,199][ae%8]+8*(pe()-.5)+5*rn(Se*2.455)+2*Pi(.5*X+Se)});function Y(X){let ae=new Float32Array(3*U*(H+1)),pe=new Float32Array(2*U*(H+1)),Se=[],Le=new Float32Array(ae.length);for(let je=0;je<=H;je++)for(let Ge=0;Ge<U;Ge++){let Qe=je*U+Ge;pe[2*Qe]=Ge/(U-1)*7,pe[2*Qe+1]=je/192;let V=Math.floor(je/3),he=[.64,1,.94][je%3]*(.977+.023*Pi(1.32*V))*(V%8===0&&je%3===0?.81:1);Le[3*Qe]=he,Le[3*Qe+1]=he*.996,Le[3*Qe+2]=he*.984,je<H&&Ge<U-1&&(X>0?Se.push(Qe,Qe+1,Qe+1+U,Qe,Qe+1+U,Qe+U):Se.push(Qe,Qe+1+U,Qe+1,Qe,Qe+U,Qe+1+U))}let st=th(ae,Se);st.setAttribute("uv",new Yt(pe,2)),st.setAttribute("color",new Yt(Le,3));let Je=new dn({map:ne,color:16776696,roughness:.8,vertexColors:!0,side:fn});return rc(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",st,Je).userData.board=X,{g:st,s:X}}let de=[Y(-1),Y(1)];function ve(X){let ae=[],pe=new Float32Array(D*6);for(let je=1;je<D;je++){let Ge=je*2;ae.push(Ge-2,Ge-1,Ge,Ge,Ge-1,Ge+1)}let Se=th(pe,ae),Le=new dn({color:jd,roughness:.78,side:fn}),st=rc(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",Se,Le,!1);st.userData.board=X.s,st.userData.moving=X===T||S.includes(X);let Je=X.verso.geometry;Je.setAttribute("position",X.geo.attributes.position.clone().setUsage(qa)),X.rim=st,X.thicken=()=>{let je=X.geo.attributes.position.array,Ge=X.geo.attributes.normal.array,Qe=Je.attributes.position.array,V=Se.attributes.position.array;for(let he=0;he<je.length;he++)Qe[he]=je[he]-Vy*(X.gauge||se.caliper||1)*Ge[he];for(let he=0;he<D;he++){let re=3*I[he];for(let me=0;me<3;me++)V[he*6+me]=je[re+me],V[he*6+3+me]=Qe[re+me]}Se.attributes.position.needsUpdate=Je.attributes.position.needsUpdate=!0,Se.computeVertexNormals(),Se.boundingSphere=Je.boundingSphere=null}}[_,v,T,...S].forEach(ve);let te,be,ee,le,B,z=new Float32Array(u),O=new Float32Array(u),Z=new Float32Array(u),ce=new Float32Array(u),ye=Hy(i,s,o.p),De=new Float32Array(u),Ke=new Float32Array(u),L=de.flatMap(({s:X})=>[0,.47].map(ae=>{let pe=X<0?r:o,Se=th(pe.p,pe.i),Le=new dn({color:ae?jd:16382196,roughness:.82,side:fn}),st=rc(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Se,Le);return st.userData.grid=[i,s],st.userData.board=X,st.userData.wind=ae?.69:.36,{g:Se,s:X,lift:ae,slip:st}}));function _e(X,ae){if(!se.corner)return;let pe=ec*(ae?.width||100)/100,Se=2.8*(ae?.height||100)/100,Le=se.corner*.0032,st=Math.max(0,Math.floor(i*(1-Le/pe)));for(let Je=0;Je<=s;Je++){let je=Math.min(Je,s-Je)*Se/s;if(!(je>=Le))for(let Ge=i;Ge>=st;Ge--){let Qe=(i-Ge)*pe/i,V=Zd(Qe,je,Le);if(!V)continue;let he=(Je*(i+1)+Ge)*3,re=Ge-(Le-Qe)*V*i/pe,me=Math.floor(re),E=re-me,N=(Je*(i+1)+me)*3;for(let J=0;J<3;J++)X[he+J]=X[N+J]*(1-E)+X[N+J+3]*E;X[he+1]+=(Je<s*.5?1:-1)*(Le-je)*V}}}function Me({g:X,s:ae,lift:pe,slip:Se}){let Le=ae>0?z:O,st=ae>0?De:Ke,Je=ae<0?te:1-te;if(Se.visible=Je>.024&&B>0,!Se.visible)return;let je=X.attributes.position.array;for(let Ge=0;Ge<u;Ge++){let Qe=Ge%(i+1)/i,V=(ae>0?Z:ce)[Ge],he=o.p[Ge*3+1],re=st[Ge],me=re*(pe?.11:.23),E=me*Qe;je[Ge*3]=ae*(V+E)*ee,je[Ge*3+1]=he*(1+me*.33),je[Ge*3+2]=Le[Ge]+le*(V+E)-.0036-(1-pe)*re}_e(je),fl(X,i+1,s+1,ae)}function ge(X,ae,pe){let Se=ae/1.4,Le=(1-pe*Se)*.5,st=2.3*pe+te*7,Je=.014*X**4*(.81+.19*rn(3*ae+st))+(.031*Le**5+.017*(1-Le)**6)*X**3+.006*Se**8*(1-Bs(-4*X)),je=go(1,(pe>0?1-te:te)*18)*go(1,B*3.9)*(1+.34*B);return Je*je}let se={pile:1,ridge:1,flexibility:1,open:0},Fe=!1,Te=()=>g+Math.max(.074,x*se.pile)+.004;function Be(X){if(!se.layFlat)return 0;let ae=X<0?te:1-te;return Te()-g-Ko(.004,x*ae*se.pile)}function yt(X){if(!!X.layFlat!=!!se.layFlat)for(let ae of[_,v,y,M,T,...S]){let pe=ae.geo.attributes.color;for(let Se=0;Se<=i;Se++){let Le=Se/i,st=1-.018*Math.pow(Le,15)-(X.layFlat?0:.32*Bs(-60*Le)+.045*Bs(-15*Le));for(let Je=Se;Je<u;Je+=i+1)pe.setXYZ(Je,st,st,st)}pe.needsUpdate=!0}se=X,Fe=!0}function xt(){let X=i+1;if(se.layFlat){let ae=Te();for(let pe=0;pe<=i;pe++){let Se=pe/i,Le=ec*Se,st=B*.12*rn(ei*Se);for(let Je=pe;Je<u;Je+=X)ce[Je]=Z[Je]=Le,O[Je]=z[Je]=ae+st,Ke[Je]=De[Je]=0}return}for(let ae=0;ae<=i;ae++){let pe=ae/i,Se=(te-a)*x*(1-Bs(-10*pe))*se.pile,Le=B*.115*rn(ei*pe)*(1.25-.65*pe),st=ee+(1-ee)*Bs(-12*pe);for(let Je=ae;Je<u;Je+=X){let je=o.p[Je*3+1],Ge=ei*te*10,V=(.65*B+.23*Math.abs(te-a))*pe*pe*(.012*rn(3.2*je+2*pe+Ge)+.003*Pi(6*je-pe*3));De[Je]=ge(pe,je,1),Ke[Je]=ge(pe,je,-1);let he=o.p[Je*3+2]-g,re=(he-x*(1-a))*(se.ridge-1)*(1-Bs(-30*pe))*Bs(-6*pe),me=(he+re)*se.pile;z[Je]=g+Ko(.003,(me-Se+Le+V+De[Je])*st),O[Je]=g+Ko(.003,(me+Se+Le-.86*V+Ke[Je])*st)}}ye(Z,z,ee,le),ye(ce,O,ee,le)}function P({g:X,s:ae}){let pe=X.attributes.position.array,Se=ae<0?O:z,Le=ae<0?Ke:De,st=ae<0?te:1-te,Je=3*Ko(1,Math.round(st*63)),je=g+Be(ae);X.setDrawRange(0,6*(U-1)*Je);for(let Ge=0;Ge<=Je;Ge++){let Qe=Math.floor(Ge/3),V=Ge%3,he=(Qe+[0,.19,.82][V])/(Je/3),re=he+.0017*rn(Qe*.785398)*rn(he*ei),me=(1-re)*(.004+.008*st),E=.0015*rn(Qe*.77)+64e-5*Pi(Qe*2.71)+.00125*rn(re*11)+29e-5*(Qe%8-3.5),N=Ge===Je?0:V===0?-49e-5:24e-5,J=(se.layFlat?.014:.116)*(1-re),K=E*(1-re*re*re*re);for(let q=0;q<U;q++){let ue=k[q],Ce=3*(Ge*U+q),Ie=(ae>0?Z:ce)[ue],xe=o.p[ue*3+1],Ne=ue%(i+1)/i,Ye=re*Le[ue]*.23,Oe=J*Bs(-8*Ne)+Ne*(me+K+N+Ye);pe[Ce]=ae*(Ie+Oe)*ee,pe[Ce+1]=xe*(1+Ye*.33+.58*N+5e-4*(1-re)+.53*K+46e-5*rn(Qe*1.2+3*Ie)*(1-re));let nt=go(.55*(Se[ue]-je),.004*(1-Bs(-4*Ie))+.014*Ne**4);if(pe[Ce+2]=je+le*(Ie+Oe)+re*(Se[ue]-je-Le[ue]-.0036*go(1,Le[ue]*1e3))+(re**5-re)*nt,se.corner){let wt=se.corner*.0032,Ft=ec*(1-Ne),zt=1.4-Math.abs(xe),kt=Zd(Ft,zt,wt);pe[Ce]-=ae*ee*(wt-Ft)*kt,pe[Ce+1]-=Math.sign(xe)*(wt-zt)*kt,pe[Ce+2]-=le*(wt-Ft)*kt}}}fl(X,U,Je+1,ae)}let R=new Float32Array(153),j=!1,oe=0,Re=1,fe=.18;function lt(X){if(!n.elastic)return;let ae=Math.acos(1-2*(j?1-X:X))*48/ei,pe=Math.min(47,Math.floor(ae)),Se=ae-pe,Le=n.elastic[pe],st=n.elastic[pe+1],Je=j?-1:1;for(let je=0;je<153;je++)R[je]=Je*(Le[je]+Se*(st[je]-Le[je]))}function qe(X,ae){let pe=X*16,Se=ae*8,Le=Math.min(15,pe|0),st=Math.min(7,Se|0),Je=pe-Le,je=Se-st,Ge=st*17+Le,Qe=R;return(Qe[Ge]*(1-Je)+Qe[Ge+1]*Je)*(1-je)+(Qe[Ge+17]*(1-Je)+Qe[Ge+18]*Je)*je}function ct({s:X,geo:ae,verso:pe,thicken:Se},Le,st,Je,je,Ge){let Qe=ae.attributes.position.array,V=rn(ei*Le),he=ei*Le,re=Je?1:-1;je&&(st*=Math.abs(Pi(he)),lt(Le));let me=.66*C_(st),E=.052,N=ei*.952*Math.pow(st,.53);for(let K=0;K<=s;K++){let q=K/s,ue=0,Ce=0,Ie=0,xe=(je?Le>.5:X<0)?ce:Z,Ne=xe[K*(i+1)+i]+1.4;for(let Ye=0;Ye<=i;Ye++){let Oe=Ye+K*(i+1),nt=Oe*3,wt=Ye/i,Ft=xe[Oe],zt=o.p[nt+1],kt=0,ht=(Ft+re*zt-Ne+me)*Math.SQRT1_2;if(st>0&&ht>0){let Vt=go(N,ht/E),Rt=Ko(0,ht-E*Vt),Jt=(E*rn(Vt)+Rt*Pi(Vt)-ht)*Math.SQRT1_2;Ft+=Jt,zt+=re*Jt,kt=E*(1-Pi(Vt))+Rt*rn(Vt)}if(je){if(!Ye)ue=Ft*ee*(1-2*Le),Ce=z[Oe]*(1-Le)+O[Oe]*Le+Ft*le,Ie=be;else{let Jt=wt-.5/i,Ti=(z[Oe]-z[Oe-1])/(Z[Oe]-Z[Oe-1])+le,ai=(O[Oe]-O[Oe-1])/(ce[Oe]-ce[Oe-1])+le,vs=Math.atan2(Ti,ee),Ot=ei-Math.atan2(ai,ee),ci=V*((1.67*Pi(he)+.94)*(Jt-.44)+.37*rn(ei*(1.45*Jt-.48*Le))-.17),Dn=(fe-.5)*2*(q-.5),Bn=j?1-Le:Le,Wn=V*((.24+.49*Jt)*Dn+.086*rn(3*he+1.4*Jt)),Ps=.088*V*Jt**2*rn(12*Bn-3.5*Jt-2*Dn)*Math.exp(-3.2*(Bn-.73)**2),di=.027*V*Jt**3*rn(4*he+3*q+2*Jt);Ie=vs*(1-Le)+Ot*Le+Re*(.87*ci+(j?-1:1)*(.87*Wn+Ps)+di+qe(Jt,q)*(.24+.76*Jt))*(1-Bs(-8*Jt))*(1-.48*be),Ie=Math.max(vs,Math.min(Ot,Ie));let ir=ec/i;ue+=ir*Pi(Ie),Ce+=ir*rn(Ie)}let Vt=be+(ei-2*be)*Le,Rt=Ft-xe[Oe];Le>.5&&(kt=-kt),Qe[nt]=ue+Rt*Pi(Vt)-kt*rn(Vt),Qe[nt+1]=zt+Re*((.5-fe)*.082*V*wt**1.65*(.68+.18*Pi(ei*q))+.008*rn(2*he)*wt*wt),Qe[nt+2]=Ce+Rt*rn(Vt)+kt*Pi(Vt)+Ge}else{if(!Ge&&X===(j?-1:1)&&oe){let Vt=1-Math.abs(q-fe);kt+=oe*(.078*wt**4*Vt**3+.015*wt**3*Vt),Ft-=oe*.0031*wt**4*Vt**4}Qe[nt]=X*(Ft*ee-kt*le),Qe[nt+1]=zt,Qe[nt+2]=(X<0?O[Oe]:z[Oe])+Ft*le+kt*ee+Ge}}}let J=ae.userData.leaf;if(J&&(J.width!==100||J.height!==100)){let K=ae.userData.copy||(ae.userData.copy=new Float32Array(Qe.length));K.set(Qe);for(let q=0;q<=s;q++)for(let ue=0;ue<=i;ue++){let Ce=ue*J.width/100,Ie=Math.max(0,Math.min(s,s/2+(q-s/2)*J.height/100)),xe=Math.floor(Ce),Ne=Math.floor(Ie),Ye=Ce-xe,Oe=Ie-Ne,nt=(q*(i+1)+ue)*3,wt=(Ne*(i+1)+xe)*3,Ft=xe<i?wt+3:wt,zt=Ne<s?wt+(i+1)*3:wt,kt=zt+Ft-wt;for(let ht=0;ht<3;ht++)Qe[nt+ht]=((1-Ye)*K[wt+ht]+Ye*K[Ft+ht])*(1-Oe)+((1-Ye)*K[zt+ht]+Ye*K[kt+ht])*Oe;Qe[nt+2]+=.002}}_e(Qe,J),fl(ae,i+1,s+1,X),pe&&Se()}let et={};function Ue(X){Ae(),we&&tt(0),X.cover&&Jo(f,X.cover);let ae=er(X.fraction),pe=er(X.open),Se=er(X.curve),Le=_.geo.userData.leaf!==X.leftLeaf||v.geo.userData.leaf!==X.rightLeaf;for(let[me,E]of[[_,X.leftLeaf],[v,X.rightLeaf],[T,X.turnLeaf]])me.geo.userData.leaf=E,me.gauge=E?.weight?E.weight/140:se.caliper;let st=Le||Fe||te!==ae||et.open!==pe||B!==Se,Je=er(Math.max(X.foldL,(X.leftLeaf?.crease||0)/100)),je=er(Math.max(X.foldR,(X.rightLeaf?.crease||0)/100)),Ge=X.turn!=null;Fe=!1,te=ae,B=Se,be=se.layFlat?.47*pe:se.open+(.47-se.open)*pe,ee=Pi(be),le=rn(be);let Qe=j?-1:1,V=fe;fe=er(X.grip??.18),j=X.direction===-1,Re=(.36+er(X.flexLeaf??Cr.flexLeaf/100))*se.flexibility*(X.turnLeaf?.weight?Math.pow((se.weight||140)/X.turnLeaf.weight,.65):1),Re*=1.6-.012*(X.turnLeaf?.flex??50);let he=Ge?j?1-X.turn:X.turn:0,re=oe;if(oe=Ge?Re*(Math.min(1,he*17)*Math.exp(-((he-.105)**2)/.0067)+.15*Math.exp(-((he-.29)**2)/.0012)):0,oe<1e-4&&(oe=0),st){for(let{obj:me,side:E}of h){me.rotation.y=-E*be;let N=se.layFlat?.102:0;me.position.set(E*(g*le-N*ee),0,g*(1-ee)+Be(E)-N*le)}d.forEach(me=>me()),xt(),de.forEach(P),L.forEach(Me)}for(let[me,E,N,J,K,q,ue,Ce,Ie,xe]of[[_,y,Je,!!X.upperL,et.l,et.ul,X.left,X.leftBack,X.leftUnder,1],[v,M,je,!!X.upperR,et.r,et.ur,X.right,X.rightBack,X.rightUnder,0]]){if(N>0&&ue?.userData.raw&&Ie){let Ft=ue.userData.raw;A(me,Ft,Ce?.userData.raw||b(Ft))}else A(me,ue,Ce);let Ne=me.s===(j?-1:1)?oe:0,Ye=me.s===Qe?re:0;(st||Ne!==Ye||Ne&&fe!==V||N!==K||J!==q)&&ct(me,xe,N,J,!1,0);let Oe=me.geo.userData.leaf,nt=!!(Oe&&(Oe.shape!=="none"||Oe.width<100||Oe.height<100))||N>0||!!Ne;E.source=Ie;let wt=E.face.visible;E.face.visible=nt,nt&&(Jo(E.face,Ie),(st||!wt)&&ct(E,xe,0,!1,!1,-.00315))}if(T.rim.visible=T.face.visible=T.verso.visible=Ge,Ge){let me=X.front?.userData.raw||X.front,E=X.back?.userData.raw||X.back;A(T,me,E),!E&&me?.userData.transmission&&Jo(T.verso,b(me)),!me&&E?.userData.transmission&&Jo(T.face,b(E)),ct(T,er(X.turn+(X.batch?.length||0)*.042*rn(ei*X.turn)),er(X.turnFold),!!X.turnUpper,!0,.00195)}for(let me=0;me<S.length;me++){let E=S[me],N=X.batch?.[me];if(E.rim.visible=E.face.visible=E.verso.visible=!!N,!N)continue;E.geo.userData.leaf=N.spec,E.gauge=N.spec?.weight?N.spec.weight/140:se.caliper,A(E,N.front,N.back);let J=X.turn+(X.batch.length-2*(me+1))*.042*rn(ei*X.turn);Re=(.36+er(X.flexLeaf??.6))*se.flexibility*(1.6-.012*(N.spec?.flex??50))*Math.pow((se.weight||140)/(N.spec?.weight||se.weight||140),.65),ct(E,er(J),(N.spec?.crease||0)/100,!1,!0,.00195+(2*X.turn-1)*.0019*(me+1))}et={open:pe,l:Je,r:je,ul:!!X.upperL,ur:!!X.upperR}}function We(X){t.updateWorldMatrix(!0,!0);let ae=X.intersectObjects(C,!1)[0];if(!ae)return null;if(X.ray.direction.z>0){let Le=X.intersectObjects(h.map(st=>st.obj),!1)[0];if(Le&&Le.distance<ae.distance)return null}let pe=ae.object===_.face||ae.object===_.verso?-1:1,Se=pe<0?1-ae.uv.x:ae.uv.x;return(ae.object===_.verso||ae.object===v.verso)&&(Se=1-Se),{side:pe,u:Se,v:ae.uv.y,point:ae.point}}function rt(X){let ae=T.geo.attributes.position.array;for(let pe=0;pe<3;pe++)for(let Se=0;Se<7;Se++){let Le=3*(Math.round(pe*s/2)*(i+1)+Math.round(Se*i/6));X[7*pe+Se].set(ae[Le],ae[Le+2])}}function it(X){let ae=Math.round(s/2)*(i+1)+i;X.set(O[ae]-Ke[ae],z[ae]-De[ae])}let Xe=new Map,dt=[new Float32Array(3*u),new Float32Array(3*u)],G=new F,ze=new Et;function Ae(X){for(let[ae,{page:pe,under:Se,visible:Le,saved:st}]of Xe)X&&X!==ae||(pe.geo.attributes.position.array.set(st),fl(pe.geo,i+1,s+1,pe.s),pe.thicken(),Se.face.visible=Le,Xe.delete(ae))}function mt(X){if(!X){Ae();return}let ae=Array.isArray(X)?X:[X];for(let pe of Xe.keys())ae.some(Se=>Se.side===pe)||Ae(pe);for(let pe of ae)Ee(pe)}function Ee(X){if(X.progress<=.078||X.progress>=.53){Ae(X.side);return}let{side:ae,reversed:pe,matrix:Se,twist:Le,curl:st,progress:Je}=X,je=ae<0?_:v,Ge=ae<0?y:M,Qe=je.geo.attributes.position.array,V=je.geo.attributes.uv.array,he=dt[ae<0?0:1];Xe.has(ae)||(he.set(Qe),Xe.set(ae,{page:je,under:Ge,visible:Ge.face.visible,saved:he}),Ge.face.visible||(Jo(Ge.face,Ge.source),ct(Ge,0,0,!1,!1,-.0035)),Ge.face.visible=!0),t.updateWorldMatrix(!0,!1),ze.copy(t.matrixWorld).invert().multiply(Se);let re=pe?-1:1;for(let me=0;me<u;me++){let E=re*(2*V[me*2]-1),N=gn*(V[me*2+1]-.5),J=st+Le*N,K=E*J,q=Math.abs(J)<1e-4?E:rn(K)/J,ue=Math.abs(J)<1e-4?0:2*rn(K*.5)**2/J;G.set(q,N,ue+re*$o/2).applyMatrix4(ze);let Ce=me%(i+1)/i,Ie=.078+.055*(1-Ce),xe=Ve((Je-Ie)/(.35-Ie)),Ne=3*me;Qe[Ne]=he[Ne]+(G.x-he[Ne])*xe,Qe[Ne+1]=he[Ne+1]+(G.y-he[Ne+1])*xe,Qe[Ne+2]=he[Ne+2]+(G.z-he[Ne+2])*xe+.075*Ce*Ce*rn(ei*xe)}fl(je.geo,i+1,s+1,ae),je.thicken()}let we=0,Q=[];function Pe(){let X=(ae,pe,Se=0,Le=!1,st=null)=>{let Je=ae.attributes.position.array,je=Le?ae.drawRange.count/(6*(U-1))+1:s+1,Ge=Le?U:i+1,Qe=Je.slice(0,je*Ge*3),V=new Float32Array(Qe.length),he=.005+.095*(pe<0?te:1-te);for(let re=0;re<je*Ge;re++){let me=re*3,E=Le?k[re%U]*3:me,N=Le?Math.floor(re/Ge)/(je-1):1,J=(he-Se)*N,K=ec*(E/3%(i+1))/i+.082+(Le?.0015*rn(5.2*N*je)*(1-N):0);V[me]=pe*(K*ee-J*le),V[me+1]=o.p[E+1],V[me+2]=g+K*le+J*ee}Q.push({g:ae,s:pe,original:Qe,target:V,width:Ge,rows:je,page:st})};for(let{g:ae,s:pe}of de)X(ae,pe,0,!0);for(let{g:ae,s:pe,slip:Se,lift:Le}of L)Se.visible&&X(ae,pe,.0027-.001*Le);for(let ae of[_,v,y,M])ae.face.visible&&X(ae.geo,ae.s,ae.verso?0:.0035,!1,ae)}function tt(X){if(we!==X){we||Pe(),we=X;for(let{g:ae,s:pe,original:Se,target:Le,width:st,rows:Je,page:je}of Q){let Ge=ae.attributes.position.array;if(!X)Ge.set(Se);else for(let Qe=0;Qe<Se.length;Qe++)Ge[Qe]=Se[Qe]+(Le[Qe]-Se[Qe])*X;fl(ae,st,Je,pe),je?.verso&&je.thicken()}X||(Q.length=0)}}let bt=[new Et,new Et],At=new Et,Bt=new Et,Pt=!1;function Nt(X){if(X&&Ae(),!X&&!Pt)return;Pt=X>0;let ae=.0873,pe=er((X-.05)/.78);tt(pe*pe*(3-2*pe)),Bt.makeTranslation(-.987*X,0,.068+.0204*X),Bt.multiply(At.makeRotationY(ei*X*.5)),Bt.multiply(At.makeScale(1-(1-.01435/.027)*we,1,1-.42*we)),Bt.multiply(At.makeTranslation(0,0,-.068));for(let Se=0;Se<2;Se++){let Le=bt[Se].makeTranslation(-1.0695*X,0,ae);Le.multiply(At.makeRotationY(Se?0:ei*X)),Le.multiply(At.makeTranslation(0,0,g-ae)),Le.multiply(At.makeRotationY((Se?1:-1)*be*X)),Le.multiply(At.makeTranslation(0,0,-g))}for(let Se of t.children)if(Se.updateMatrix(),Se.matrixAutoUpdate=!Pt,Pt){let Le=Se.userData.board;Le?Se.matrix.premultiply(bt[Le>0?1:0]):Se.matrix.premultiply(Bt)}}return{group:t,update:Ue,hit:We,sampleLeaf:rt,sampleBlock:it,shut:Nt,land:mt,setProfile:yt}}var Qd=[po.width/32,po.height/32],ep=`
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
`,L_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24+stock.y,.48,.97);
`,D_=`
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
`;var{abs:ss,min:U_,max:dl,sin:N_,cos:F_,sqrt:nC}=Math,Ts=F,z_=gn*.5,a0=new Ts,nh=new Ts,c0=new Ts,tp=new Ts,iC=new Ts(1,0,0),k_=new Ts(0,1,0),sC=new Ts(0,0,1);function rC(n,e){return{sheet:n,index:e,center:new Ts,axes:[new Ts,new Ts,new Ts],r:[0,0,0],extent:new Ts,body:null}}function oc(n,e){let{r:t,axes:i}=n;return t[0]*ss(i[0].dot(e))+t[1]*ss(i[1].dot(e))+t[2]*ss(i[2].dot(e))}function oC(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=ss(l.twist.value)*z_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(F_(d),0,N_(d)).applyQuaternion(c),i[1].copy(k_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let g=$o*.55+.002+.27*ss(h)+.51*f+dl(ss(u.y),ss(u.z));r[0]=a.x*F_(d)+a.z*ss(N_(d))*(g+.635*ss(u.x)),r[1]=z_*a.y,r[2]=a.z*(g+.135*ss(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(oc(n,iC),oc(n,k_),oc(n,sC)),n.body=e}function aC(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let g=d.center.dot(t)-u,x=oc(d,t);o=U_(o,g-x),a=dl(a,g+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let g=d.center.dot(t)-u,x=oc(d,t);c=U_(c,g-x),l=dl(l,g+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function cC(n,e,t){if(nh.subVectors(e.center,n.center),ss(nh.x)>=n.extent.x+e.extent.x||ss(nh.y)>=n.extent.y+e.extent.y||ss(nh.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{c0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=c0.lengthSq();if(h<1e-10)continue;r=c0.multiplyScalar(1/nC(h))}let o=nh.dot(r),a=oc(n,r),c=oc(e,r),l=a+c-ss(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?aC(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;ss(u)<i&&(i=ss(u),tp.copy(r).multiplyScalar(Math.sign(u)))}return tp.multiplyScalar(i+2e-5),!0}function O_(n,e){n.offset.addScaledVector(tp,e);for(let t of n.slabs)t.center.addScaledVector(tp,e)}function l0(n){return n.center.x-n.extent.x}function lC(n,e){return l0(n)-l0(e)||n.index-e.index}function B_(n,e){let t=n.map(rC),i=g=>g.map((x,m)=>({slabs:x.map(p=>t[p-1]),index:m,offset:new Ts,mass:1})),s=i(e),r=i(n.map((g,x)=>[x+1])),o=[];function a(g,x,m){let p=g?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(oC(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(lC);let v=!1;for(let y=0;y<o.length;y++){let M=o[y],T=M.body,S=M.center.x+M.extent.x;for(let A=y+1;A<o.length;A++){let w=o[A],b=w.body;if(l0(w)>S)break;if(T===b||!cC(M,w,_>=3))continue;v=!0;let C=T.mass/(T.mass+b.mass);O_(T,C-1),O_(b,C)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,m);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new Ts;function d(g,x,m){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(m);let p=g?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,M){M>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=M,c[v]=y):M>h[v]&&(h[v]=M,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let M=v+1;M<n.length;M++){let T=n[M];if(!T.visible||t[v].body===t[M].body)continue;let S=dl(y.scale.x,y.scale.y)+dl(T.scale.x,T.scale.y);a0.subVectors(T.position,y.position);let A=a0.lengthSq()/(S*S);if(A>10)continue;let w=a0.dot(f)/S,b=dl(0,A-.78*w*w),C=(1-A*.1)/(1+b);_(v,M,C*(w>0?1:.48)),_(M,v,C*(w<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:gt,cos:Ct,PI:Li,max:Ln,min:It,sqrt:Di,ceil:As,round:qi,exp:uC,abs:u0,hypot:np}=Math,fs=2*Li,ih=n=>n-Math.floor(n),Ir=(n,e=0)=>ih(gt(63.164*n+71.19*e+1.539)*43758.5453),sh=(n,e)=>e<2?.5:n/(e-1),ip=(n,e,t)=>n+fs*(qi((e-n)/fs)-qi(t/fs)),h0=(n,e,t)=>e>=1?n:n*Ve(t/(1-e));function hC({count:n,w:e,h:t,t:i,gap:s},r){let o=As(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*It(1,.72+n*.08),u=It(3.75,Ln(.44,o/12)),h=It(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Li*u*f/(o-1),g=2*l*It(u0(gt(d)),u0(Ct(d)));h=It(h,np(c*f/(o-1),g)/4.94)}return(f,d)=>{let g=sh(f>>1,o),x=g*fs*u+Li*(f%2)+i*.75,m=l*gt(x),p=l*Ct(x),_=(g-.5)*c;d(r,a?_:p,a?-p:_,m,h,-.22,.7*Ct(x),a?-.36:1.16,.11)}}function fC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(Ln(e,t)*.338,It(e,t)*.44)*(.76+.26*r),l=Ln(1,qi(Di(n/8))),u=As(n/l),h=It(1.25,2*c*gt(Li/Ln(3,u))*.236/o.x,c*.84/(gn*l*o.y)),f=e<t,d=-.88+.12*gt(i*.4);return(g,x)=>{let m=fs*Math.floor(g/l)/u,p=m+i*.21,_=(g%l-(l-1)*.5)*h*2.83*o.y,v=.5*(m+.48*i)+.26-fs*qi((.5*(m+.48*s)+.26)/fs),y=Ct(p),M=gt(p),T=Ct(d),S=gt(d),A=(c-_*Ct(v))*y,w=(c-_*Ct(v))*M,b=_*gt(v),C=Math.atan2(-S*M,T)+v,I=Math.asin(-S*y),D=ip(Math.atan2(T*y,-M),p+Li/2,m+s*.21+Li/2),k=w*T-b*S;x(a,f?-k:A,f?A:k,w*S+b*T,h,C,I,D+(f?Li/2:0),0)}}function V_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=qi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function dC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Ln(1,qi(Di(n/4.5))),c=It(e,t)*(.4+.092*s),l=V_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:g}=l(u),x=(d+1)/a,m=Ai(fs*(u-f)/g+d*2.39996)+.25*gt(i*.4+.54*x),p=.5+.5*Ct(i*1.03+x*1.35),_=Ct(7*m+.23*i),v=.085+.69*p+.18*(1-x),y=c*It(.68,(.25+.19*x)*1.75*(.93+.07*_)/Di(a)),M=n===1?0:c*(.2/a+.55*d/Ln(1,a-1)+.1),T=It(1.47,y/(4*Ln(r.x,.91*r.y)),c*(.12+x)*2.46/Ln(4,g)/r.y),S=n===1?0:M+2*T*r.x*Ct(v),A=c*.67*(1-x)+2*T*r.x*gt(v);h(o,S*Ct(m),S*gt(m),A,T,.4+.16*p,-v,m,0)}}function pC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=It(7,Ln(1,qi(Di((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=It(e*.46,t*.76)*u,d=It(t*.46,e*.76)*u,g=It(f,d),x=V_(n-1,l,.5),m=np(a*o.x,gn*.5*o.y),p=It(It(g*.225,1.22)/Ln(o.x,o.y*.84),g*(.21+.42/l)/m);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*gt(i*.58),-.13,.1);return}let{first:y,index:M,count:T}=x(_-1),S=(M+1)/l,A=.21+.77*(1-S),w=fs*(_-1-y)/T+M*2.17,b=w+i*A,C=.23+.77*S,I=C*f*Ct(b),D=C*d*gt(b),k=g*C*.68*(h?gt(b):Ct(b)),U=1-k/36,H=.1*gt(.12*i+M*.87),ne=g*.77/l,Y=2*g*C*gt(Li/Ln(3,T)),de=It(1.06,ne*.31/o.y,Y/(4.56*o.x)),ve=ip(Math.atan2(d*Ct(b),-f*gt(b)),b+Li/2,w+Li/2+s*A);v(c,U*(I*Ct(H)-D*gt(H)),U*(I*gt(H)+D*Ct(H)),k,de*(.84+.16*S)*(.9+.15*Ct(2*b+M)),-.27+.26*gt(b),.27*Ct(b),ve+H,.048)}}function mC({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=It(n,Ln(1,qi(Di(n*e/(t*2.15))))),c=As(n/a),l=e*(.59+.24*s)/a,u=It(e*.134,t*.156,Di(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),g=h%a-(It(a,n-d*a)-1)*.5,x=n===1?.5+.33*gt(i*.63):ih(Ir(h)+i*(.058+.062*Ir(h,1))),m=It(x,1-x)/.09,p=Ve(m),_=i*(1.15+Ir(h,4))+h,v=(g+(Ir(d,2)-.5)*.81)*l+gt(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*Ct(_))*u;f(h0(o,r,m),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*gt(_*.86),.64*Ct(_),.28*gt(_*.53),.08*gt(_*1.3))}}function gC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(e,t)*(.12+.14*s),a=Ln(1,qi(Di(n*.84))),c=As(n/a),l=It(o*(n===1?.72:.36),Di(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*gt(h*.84)+o*.5*Ct(f*7+h),.22*t*gt(h*1.3+.32)+.04*t*Ct(h*3)];return(h,f)=>{let d=Math.floor(h/a),g=It(a,n-d*a),x=sh(d,c),m=.79*i-2.85*x,p=d*2.4+m+fs*(h%a)/g,[_,v]=u(m,x),y=u(m+.02,x),M=gt(4.2*i+x*9+Ir(h)*.6),T=g<2?0:o*(.53+.53*x)*(.93+.14*Ir(h,1)),S=g<2?l:It(l,o*(.53+.53*x)*.368*gt(Li/g)),A=(d-(c-1)*.5)*5.5*l+1.6*Ct(.72*i);f(r,_+T*Ct(p),v+T*gt(p),A,S*(.73+.33*Ir(h,3)),-.48+.19*M,.26*Ct(p),Math.atan2(y[1]-v,u0(y[0]-_)+.015)*.6,.48*M)}}function xC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(n,Ln(2,qi(Di(n*e/t*2.35)))),a=As(n/o),c=It(e*.72/o,t*.45/a)*(.69+.31*s),l=It(c*.57,t*.134),u=(.5-.5*Ct(i*.74))*(n+3)-1,h=-.32,f=.46,d=gt(h),g=Ct(h),x=gt(f),m=Ct(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,M=v%2?-1:1,T=Ve((u-p)/2.75)*1.17,S=(y-(It(o,n-v*o)-1)*.5)*c*M+M*1.414*l*gt(T),A=1.414*l*(Ct(T)-.43),w=(v-(a-1)*.5)*l*4.38,b=S*g+w*d,C=w*g-S*d,I=d*M*gt(T);_(r,b,A*m-C*x,A*x+C*m,l,Math.atan2(x*Ct(T)-m*I,-x*M*gt(T)-m*d*Ct(T)),Math.asin(g*m),Math.atan2(g*x,-d),.01)}}function vC({count:n,w:e,h:t,t:i,gap:s},r){let o=As(Di(n*.36)),a=As(n/(o*o)),c=It(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*gt(i*.42);return(h,f)=>{let d=h%o,g=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),m=(g+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(g-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*gt(u)+_*Ct(u),M=u+(m?Li/2:0),T=.51;f(r,p*Ct(u)-_*gt(u),v*Ct(T)+y*gt(T),y*Ct(T)-v*gt(T),c,Math.atan2(-Ct(T)*Ct(M),gt(T)),Math.asin(-Ct(T)*gt(M)),Math.atan2(gt(T)*gt(M),Ct(M)),0)}}function yC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=It(6,Ln(.66,n/17)),u=It(e*.339,t*.375)*(.73+.28*r),h=It(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=gt(f),g=Ct(f);return(x,m)=>{let p=D=>n<5?sh(x,n):(x+.5-D*It(3,n*.085))/n,_=D=>{let k=p(D);return(k*l+(n<5?0:Math.floor(k)*(qi(l)-l)))*fs+D*.49},v=n<5?p(i):ih(p(i)),y=_(i),M=_(s)+Li/2,T=y+Li/2,S=gt(T),A=Ct(T),w=u*Ct(y),b=(v-.5)*t*(.53+.09*r),C=n<5?1:It(v,1-v)*It(n,24),I=.01+.99*Ve(C);m(h0(c,a,C),u*gt(y),b*g-w*d,b*d+w*g,h*I,Math.atan2(d,g*A)-Li/2,Math.asin(g*S),ip(Math.atan2(d*S,A),T,M),.008)}}function _C({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(e,t)*(.41+.16*r),l=Ln(1,qi(Di(As(n/6)*.71))),u=As(As(n/6)/l),h=It(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*gt(i*.5);return(g,x)=>{let m=g%6,p=Math.floor(g/6),_=m>=4,v=m===4?1:-1,y=_?0:Ai(m*Li/2),M=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,A=_?v*c*.5:S,w=_?-v*S:c*.5,b=T*Ct(M)+w*gt(M),C=-T*gt(M)+w*Ct(M),I=gt(d),D=Ct(d);x(a,b,A*D-C*I,A*I+C*D,h,Math.atan2(I,D*Ct(M))-(_?v*Li/2:0),Math.asin(D*gt(M)),ip(Math.atan2(I*gt(M),Ct(M)),-M,-(.67+.36*s+y)),0)}}function MC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=It(e,t)*(.275+.15*r),l=It(c*.31,c*.91/Di(n));return(u,h)=>{let f=v=>n===1?.58+.31*Ct(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*fs+v*.58,g=ih(f(i)),x=d(i),m=.054+.946*Di(g),p=It(g,1-g)*15,_=d(s)+1.24;h(h0(a,o,p),c*m*Ct(x),c*m*gt(x),-9*(1-g)**2+1.3*g,l*(.012+m*Ve(p)),-.19+.75*(1-g),.09+.52*(1-g),x+1.24-fs*qi(_/fs),.15*(1-Ve((n-100)/120)))}}function bC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ln(1,qi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=It(n,Ln(1,qi(Di(n*e/(o*t))))),l=As(n/(o*c)),u=As(n/(c*l)),h=e*a/c,f=t*a/l,d=It(e*.145,t*.18,.24*Di(e*t/n),h/6.92,f/6.92,3.5/u),g=.24*gt(i*.4),x=Ct(g),m=gt(g);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,M=i*(.22+.24*Ir(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*gt(i*.72+v*2.4))+.54*d*Ct(M),S=f*(y-(l-1)*.5+.37*Ct(i*.62+v*1.75))+.54*d*gt(M*1.1),A=d*(6.85*(v-(u-1)*.5)+.46*gt(M*.74));_(r,T*x+A*m,S,A*x-T*m+1.5*gt(i*.33),d*(.76+.41*Ir(p)),gt(M*.5)*.8,Ct(M*.77)*.95,(Ir(p,1)-.5)*1.16+.63*gt(M*.4),.09*gt(M))}}function wC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ln(1,qi(Di(n*1.2))),a=As(n/o),c=.64+.35*s,l=It(e,t)*.4*c,u=It(e*.14,t*.157,Di(e*t/n)*.19,3.65/a,l*.358*gt(Li/Ln(o,2))),h=ih((i+1.6)/7.6),f=(1-uC(-h*6.4))*(1-Ve((h-.775)/.225)),d=Ve((f-.48)/.42);return(g,x)=>{let m=Math.floor(g/o),p=It(o,n-m*o),_=sh(m,a),v=Ai(m*2.39996+.5+fs*(g%o)/p),y=.49+.47*Di(_),M=f*c*y,T=It(u,l*y*.39*gt(Li/Ln(p,2))),S=u*((m-(a-1)*.5)*5.1*f+.024*(g-(n-1)*.5));x(r,e*.4*M*Ct(v),t*(.41*M*gt(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*Ct(g)*1.34,d*gt(g*.71)*1.01,f*v,.16*d*(1-f))}}function SC({count:n,w:e,h:t,gap:i,trim:s},r){let o=It(n,Ln(1,qi(Di(n*e/t*.71*s.y/s.x)))),a=As(n/o),c=It(e/(o*4*s.x),t/(a*gn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),gn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var TC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function AC(n,e,t){let s=(n?.length>1?n:TC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+np(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Ln(0,It(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Ln(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function EC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=AC(r,e*c,t*c),h=Ln(1,n-1),f=It(.065,.75/h),d=Ln(.7,o.x,o.y*.82),g=It(1.34,e*.14,t*.16,Ln(.048,u*(.59-.23*s)/(h*d))),x=It(.85*g,9/h),m=x/(.85*g);return(p,_)=>{let v=sh(p,n),[y,M]=l(v),T=l(v-f),S=l(v+f),A=S[0]-T[0],w=S[1]-T[1];np(A,w)<1e-5&&(A=y-T[0],w=M-T[1]);let b=Math.atan2(w,A),C=x*h*(v-.5+.017*gt(i*.94+v*8))+.3*gt(i*.71),I=1-C/36;_(a,y*I,M*I,C,g*I,.069*m*gt(i+v*9),.076*m,b,.018*m)}}var H_={dna:hC,mobius:fC,petals:dC,solar:pC,rain:mC,flock:gC,domino:xC,rooms:vC,stairs:yC,cube:_C,drain:MC,float:bC,burst:wC,fabric:SC,path:EC};var{sin:Es,cos:xo,PI:d0,min:bi,max:pl,sqrt:ac}=Math,f0=2*d0,G_=Object.fromEntries(ui.map((n,e)=>[n,e]));function CC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*Es(i*.71),f=bi(l*.198,c*.32),d=4*f*r.x,g=bi(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*Es(i*.4)),m=pl(1.25,g/d*.38),p=T=>Math.tanh((T-x)/m),_=p(0),v=1/(p(n)-_),y=bi(.43,(.994*d/g-1/n)/pl(1e-5,v/m-1/n)),M=T=>g*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let A=M(T),w=M(T+1),b=Math.acos(bi(.996,(w-A)/d)),C=(A+w)*.5,I=d*(.23-.5*Es(b)),D=-I*Es(h);S(o,C*xo(u)-D*Es(u),C*Es(u)+D*xo(u),I*xo(h),f,h,0,u,b)}}function RC({count:n,w:e,h:t,spin:i,gap:s},r){let o=bi(e,t)*(.31+.145*s)*bi(1,ac(n/7)),a=bi(bi(e,t)*bi(.159,.321/ac(n))*(1.09-.18*s),o*.814/ac(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=Ai(h*ac(d0*1.41*n))+i,d=o*xo(h)*Es(f),g=o*Es(h);u(r,d*xo(c)-g*Es(c),d*Es(c)+g*xo(c),o*xo(h)*xo(f),a,-h,f,c,-.09)}}function IC({count:n,w:e,h:t,t:i,gap:s},r){let o=bi(n,pl(1,Math.round(ac(n*e/t*.37)))),a=Math.ceil(n/o),c=bi(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*bi(1,(a-1)*.52,.72+a*.04),u=bi(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),g=bi(o,n-d*o),x=a===1?0:d/(a-1)-.5,m=(h%o-(g-1)*.5)*(d%2?-1:1),p=Es(i*1.17-x*6.4-m*.51),_=x*13+.46*p,v=1-_/36,y=m*c/o+x*e*.25,M=-x*l+u*(.5*p-.2*m);f(r,y*v,M*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function PC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=bi(5,pl(1,ac(n)*.36)),c=bi(e*bi(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=bi(1.34,t/a*.19,e*.15,c*.65/ac(n));return(h,f)=>{let d=n===1?.5:h/(n-1),g=Ai(f0*a*d)+i,x=c*(.175+.825*d),m=x*xo(g),p=x*Es(g)+c*.12*Es(d*5+i),_=(d-.55)*l-m*.225,v=x*Es(d0*bi(.5,a/pl(1,n-1)))*.444/r.x;f(o,p,_,m,bi(u*(.28+.72*d),v),-.34,g,.26,.1)}}var W_={accordion:CC,sphere:RC,cascade:IC,vortex:PC,...H_},LC=Object.keys(W_);function X_(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of LC){let m=e.weights[G_[x]]||0;if(!m){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||m===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/f0)*f0,M=m*e.expanded;a.push(W_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:M,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},m)),l+=m,u=pl(u,m)}let h=x=>e.weights[G_[x]]||0,f=h("fabric"),d=h("accordion"),g=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:g,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var rh=`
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
`,q_=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,Y_=`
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
`,Z_=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function DC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function $_(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Ns(n);s.generateMipmaps=!1,s.minFilter=Gi;let r={value:new Zt(0,0,0,0)},o={value:0},a={value:new Ze},c={value:s},l={value:0},u=new Zt(0,0,0,0),h={value:new Ze},f=0,d=[],g=!1,x=!1;function m(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let M of _){if(M?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,$h(M,v/y).size*4.8)),S=b=>(1-M[b].x)*v,A=b=>M[b].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let w=(b,C,I=!1)=>{i.lineWidth=C*T,i.beginPath();for(let D of b)i.lineTo(S(D),A(D));I&&(i.closePath(),i.fill()),i.stroke()};w([0,1,2,5,9,13,17],21,!0);for(let b of[1,5,9,13,17])w([b,b+1,b+2],b===1?15:12),w([b+2,b+3],b===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),A(0)),i.lineTo(S(0)+(S(0)-S(9))*4,A(0)+(A(0)-A(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:m,hands(_){return!d.length&&!_.length?!1:(d=_,d.length&&p(d),l.value=d.length?1:0,!0)},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([DC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,g=!0):g&&(g=!1,p(d),l.value=d.length?1:0)}}}var sp=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/gn,n*(s?.88:.84)/(t?4:2));function J_(n,e,t,i,s,r,o){let a=t*sp(e/t,o?.96:Yh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*gn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function K_(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),p0(u,s,l+1,r,o,a,c),h&&f.scale){let d=Ve(h.phase);for(let g in u)u[g]=f[g]+(u[g]-f[g])*d}return u}}function p0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=Ve(u/(l+u||1)),f=e.spread,d=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,M=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*m-.075*x+.018*Math.tanh(g*3),S=1-Ve(x),A=_*(1-.32*Math.abs(p)),w=i/2,b=om(t-e.ringAt,i),I=1.48*(Math.tanh(.276*b)/Math.tanh(.276*w))+(Math.PI-1.48)*b/w,D=Math.sin(I),k=Math.cos(I),U=(1-k)/2,H=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(b)*.19)),ne=D*a*(.37+.03*d),Y=c*(-.14+U*(.26+.26*d)),de=6.4-U*21-(o?3.5*Math.tanh(Math.abs(b)*.55):0)+D*(1-U)**3,ve=1-Ve((Math.abs(b)-.2)/2.8),te=(z,O)=>z+(O-z)*h,be=te(Math.exp(-x*1.1),ve),ee=e.marks.get(o?.first||t)?.lift||0,le=Math.max(0,ee-.19);n.z=te(T,de)+le*1.45;let B=1-n.z/36;return n.x=te(y,ne)*B,n.y=(te(M,Y)+le*c*.073)*B,n.scale=te(A,H)/gn*B,n.fold=te(S,1-Ve(Math.abs(b))),n.paper=te(S,1-U),n.rx=te(.055*S,(.04+U*(.09+.38*d))*(1-U)),n.ry=te(-p*(.65+.37*f)*S,.5*I-.77*D),n.rz=te(-p*(.49+.54*f),-.14*D),n.curl=.047+.124*(1-be),n.focus=be,n.shade=te(.51+.49*Math.exp(-x*.34),.39+.34*(1-U)+.27*ve)+le*.27,n}var{sin:an,cos:ki,PI:Hn,max:ds,min:ti,abs:jo}=Math,Qt=(n,e,t)=>n+(e-n)*t,Oi=F,UC=`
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
   float t=at.y/${gn/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/gn}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${gn/2});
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
   paperUV=position.xy/vec2(2.,${gn})+.5;face=normal.z;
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
 }`,NC=`
 ${rh}
 ${ep}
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
   #ifdef DIE_CUT
    if(recto.a<.46)discard;
   #endif
   vec3 front=recto.rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?uv:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,uv,1.55*defocus).rgb;
   vec3 transmitted=back?front:behind;
   vec2 surface=paperUV*vec2(${Qd.join(",")});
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
 }`;function FC(n,e,t){let s=ds(24,n*6),r=Array.from({length:ds(2,n)},()=>new Oi),o=new us(r,!1,"catmullrom",.42),a=new Tn,c=[],l=new Yt(new Float32Array((s+1)*9*3),3).setUsage(qa),u=new Yt(new Float32Array(l.array.length),3).setUsage(qa),h=new Yt(new Float32Array(l.array.length),3),f=[],d=[];for(let M=0;M<9;M++)f.push(ki(2*Hn*M/9)),d.push(an(2*Hn*M/9));for(let M=0;M<=s;M++)for(let T=0;T<9;T++){let S=M*9+T,A=M*9+(T+1)%9,w=.9+.1*ki(T*6*Hn/9+M*.89);h.setXYZ(S,w,w,w),M&&c.push(S-9,A-9,S,A-9,A,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let g=new Ht(a,new jn({side:fn,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new ot}},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new Oi,m=new Oi,p=new Oi,_=new Oi,v=new Oi;function y(M,T=n){if(g.visible=M>1e-4&&T>1,!!g.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(ti(1,(S+1)/s),m),S<s&&p.subVectors(m,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let A=0;A<9;A++){let w=f[A],b=d[A],C=w*_.x+b*v.x,I=w*_.y+b*v.y,D=w*_.z+b*v.z;u.setXYZ(S*9+A,C,I,D),l.setXYZ(S*9+A,x.x+M*C,x.y+M*I,x.z+M*D)}x.copy(m)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:g,points:r,update:y}}function j_(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Cr.translucency/100}}={}){let c=new yn;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ci(2,gn,$o,32,16,1),u=new Mn(4,4.8);function h(){return new jn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${gn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new Ze},d={value:0},g={value:0},x={value:0},m={value:new Oi},p={value:new ot},_={value:1},v={value:0},y=e.map(Q=>{let Pe=new zn(Q);return Pe.colorSpace=Pn,Pe.anisotropy=4,Pe.needsUpdate=!0,Pe}),M=n.flat().map(Q=>{let Pe=y[Q-1],tt=y[r[Q]-1],bt=new jn({vertexShader:UC,fragmentShader:NC,uniforms:{flexure:{value:new Zt(0,0,0,0)},neighbourA:{value:new Zt(0,0,0,0)},neighbourB:{value:new Zt(0,0,0,0)},beforeLeaf:{value:new Et},afterLeaf:{value:new Et},bendPair:{value:new Zt},proximity:{value:new Ze},...i,cloth:f,onTable:d,glass:g,transmission:a,browseLight:x,printScale:{value:Pe.repeat.y},verso:{value:tt||Pe},otherHalf:{value:Pe},hasBack:{value:+!!tt},fibres:{value:s},picked:{value:0},ink:{value:Pe},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:m,tint:p,gain:_,mist:v}}),At=new Ht(l,bt);return At.name="\u041B\u0438\u0441\u0442 "+Q,At.userData.page=Q,c.add(At),At}),T=new Set(n.filter(Q=>Q.length>1).map(Q=>Q[0])),S=0,A=[];function w(Q,Pe){if(S!==Q){for(let tt of A)tt.dispose();S=Q,A=S?[-1,1].map(tt=>$d(l,tt,S*.0032,gn)):[]}for(let tt of M){let bt=tt.userData.page,At=y[bt-1],Bt=T.has(bt),Pt=o(bt);tt.geometry=S?A[Bt?0:1]:l;let Nt=Pt?.shape==="svg"&&Pt.stencil?Pe(Pt.stencil)?.image:null,X=At.userData;if(!Pt&&!X.leaf||X.leaf===Pt&&X.stencil===Nt)continue;let ae=e[bt-1];At.image!==ae&&(At.image.width=At.image.height=1),At.image=Kd(ae,Pt,Bt,Nt),At.needsUpdate=!0,X.leaf=Pt,X.stencil=Nt,X.cut=!!Pt&&Pt.shape!=="none",!!tt.material.defines.DIE_CUT!==X.cut&&(X.cut?tt.material.defines.DIE_CUT=1:delete tt.material.defines.DIE_CUT,tt.material.needsUpdate=!0);let pe=tt.material.uniforms;i.paperTint&&(pe.paperTint=Pt?.paper?{value:new ot(_i[Pt.paper].color)}:i.paperTint),tt.material.uniformsNeedUpdate=!0}}let b=M.map(()=>{let Q=new Ht(u,h());return Q.visible=!1,c.add(Q),Q}),C=M.length,I=FC(C,m,v);c.add(I.mesh);let D=B_(M,n),k=new Float32Array(C),U=new Float32Array(C),H=new Fn,ne=new Fn,Y=new Oi,de=new Oi,ve=new Fn,te=new ts(0,0,0,"ZYX"),be=new ts(0,0,0,"YXZ"),ee=new Fn,le=new Fn,B=new Oi(0,0,1),z=M.map(()=>new Et),O=new ot,Z={},ce=new Fn,ye=new Oi,De=new Fn,Ke=new Fn,L=K_(n.length),_e=new Oi,Me=new Oi(1,0,0),ge=new Oi(0,1,0),se=new Fn;function Fe(Q,Pe,tt,bt,At,Bt,Pt){Pe.multiply(se.setFromAxisAngle(ge,-tt*bt));let Nt=jo(Bt)<1e-4?1:an(Bt)/Bt,X=jo(Bt)<1e-4?0:(1-ki(Bt))/Bt;Q.add(_e.set(tt*(Nt+Pt),0,-X).applyQuaternion(Pe).multiplyScalar(At))}let Te,Be,yt,xt,P,R=new Float32Array(C).fill(NaN),j=new Float32Array(C),oe=Array.from({length:C},(Q,Pe)=>Pe),Re=n.map(Q=>Q[0]-1);function fe(Q){let Pe=Q.marks,tt=P?Re:oe,bt=P?Be:Te;tt.sort((At,Bt)=>(Pe.get(At+1)?.order||0)-(Pe.get(Bt+1)?.order||0)||At-Bt);for(let At=0;At<tt.length;At++){let Bt=tt[At],Pt=bt[Bt],Nt=Pe.get(Bt+1),X=0;if(Nt?.order)for(let ae=0;ae<At;ae++){let pe=tt[ae],Se=Pe.get(pe+1),Le=P?Pt.span+bt[pe].span+.02:2.02,st=jo((Pt.x-bt[pe].x)/Pt.scale+Nt.x-(Se?.x||0));if(st>=Le)continue;let Je=jo((Pt.y-bt[pe].y)/Pt.scale+Nt.y-(Se?.y||0));if(Je>=gn+.02)continue;let je=Ve(ti(Le-st,gn+.02-Je)/.08);X=ds(X,je*(j[pe]+.035+.19*(Se?.lift||0)))}j[Bt]=X+.56*(Nt?.lift||0)+1.2*an(Hn*Ve(Nt?.turn||0))}}let lt=new yn;c.add(lt);let qe=new Ci(2.07*t.x,2.93*t.y,.084),ct=new dn({roughness:.65}),et=new dn({roughness:.86}),Ue=new Lu(.24,.016,8,56);for(let Q of[-1,1]){let Pe=new Ht(qe,ct);Pe.position.set(Q*3.42,Q*3.75,Q*2.7),Pe.rotation.set(-.88,-.14,-.24),Pe.scale.setScalar(1.46),lt.add(Pe)}let We=Array.from({length:Math.ceil(n.length/5)},()=>{let Q=new Ht(Ue,et);return Q.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",Q.visible=!1,c.add(Q),Q}),rt=new Map,it=X_();function Xe(Q,Pe,tt,bt,At){let Bt=null,{expanded:Pt,clock:Nt,travel:X=0,weights:[ae,pe,Se],page:Le,rx:st,ry:Je,flex:je=Cr.flexLeaf/100}=Q,Ge=Ve(Pt),[Qe=0,V=0,he=0,re=0,me=0]=Q.weights.slice(3),E=Q.options,N=E?.design,J=Hr(E);J&&I.mesh.material.uniforms.dye.value.set(E.thread);let K=.45+.011*(N?.scatter??50),q=ti(1,Pe*1.22,tt*1.38);lt.visible=V*Ge>.001,lt.visible&&(ct.color.set(E?.binding||"#142544"),J&&et.color.set(E.thread),lt.scale.setScalar(V*Ge*q*K));let ue=Q.desk,Ce=(ue?.level||0)*ae;P=ue?.sequence;let Ie=P?n.length:C,xe=it(Q,Ie,Pe,tt,t,(N?.scatter??50)/100);f.value.set(xe.cloth*Ge,Nt);let Ne=N?.forces,Ye=h_(Ne,Pe,tt,Nt),nt=!!Ne?.paper&&!Q.anchor&&Ce<.999?Ve((Pt-.22)/.68)*(1-Ce):0;if(nt)for(let Tt=0;Tt<C;Tt++){let ke=y[Tt].userData.leaf,pn=d_(ke?.weight||N.weight||140,_i[ke?.paper||E.paper]?.bulk);if(U[Tt]=pn.flex,P){let ut=P.pages[Tt+1],Un=ut.number-1;ut.side<=0?k[Un]=pn.mass:k[Un]=(k[Un]+pn.mass)*.5}else k[Tt]=pn.mass}let wt=Q.age??ds(0,Nt-(Q.branchTime||0)),Ft=xe.pleat+xe.cloth+xe.band,zt=xe.rigid+re+V+Se+xe.steps,kt=1-Ft-(xe.rigid-Ft)*.975-.9*xe.steps-.55*xe.cascade-re*(1-ti(1,1.02*K/Ie))-V*(1-ti(1,1.12*K/Ie))-Se*(1-ti(1,3.2/Ie)),ht=zt>.99999&&ds(xe.strongest,Se,re,V)>.99999&&Pt===1,Vt=nt&&Ne.settle?wt/Ne.drop:0,Rt=Ve((Vt-.4)/.6)*nt,Jt=nt&&Ne.collisions?Ve((Vt-.1)/.215)*nt:0,Ti=Ve((Ie-30)/135);Jt&&xe.cloth&&(f.value.x*=1-Jt),Rt&&(lt.scale.multiplyScalar(1-Rt),lt.visible=lt.visible&&Rt<.999,f.value.x*=1-Rt);let ai=Qe+V+he+re+me+xe.total,vs=!!P;for(let Tt of We)Tt.visible=!1;let Ot=Ve((ue?.fan||0)+(ue?.ring||0));x.value=Ot*Ce*Ge,nt&&(x.value=ds(x.value,nt)),d.value=Ce*Ge*(1-Ot),g.value=(ue?.glass||0)*d.value,(Pe!==yt||tt!==xt)&&(yt=Pe,xt=tt,Te=Hx(n,Pe,tt),Be=n.flatMap(Tt=>{let ke=Te[Tt[0]-1],pn=Te[Tt.at(-1)-1],ut={...ke,x:(ke.x+pn.x)*.5,span:Tt.length};return Tt.map(()=>ut)})),m.value.fromArray(bt.loc).normalize(),p.value.set(bt.key).lerp(O.set(bt.edge),.11),_.value=At,v.value=.91*pe,c.rotation.set(st*Ge,Je*Ge,0,"YXZ");let ci=nt&&Ne.collisions?zt*nt:0;if(c.position.set(0,0,0),Ye&&ci>0){let Tt=Ye(c.position,0,.5,ci*(1-Rt),N.weight/140);c.position.set(Tt.dx,Tt.dy,Tt.dz),Tt.angle&&c.rotateOnAxis(Ne.axis==="z"?B:Ne.axis==="y"?ge:Me,Tt.angle)}let Dn=Pe<.88,Bn=Dn?ti(tt*.695,Pe*.88):ti(1.28,tt*1.32,Pe*.536),Wn=Ve((Ie-32)/100),Ps=(P?1.02:1.27)*(1-Wn*(Dn?.18:.07)),di=ti(1,Pe/.95),ir=Ve((ti(pe,Pt)-.45)/.55),Co=Ve((Ie-1)/14),Vi=ds(0,Ie-(P?16:28))*.5*(1-ki(X*.236))*ir,ha=1-(1-pe)**2,Fp=4*pe*(1-pe),Mc=1-.19*an(Hn*Pt)**2,Ul=ue?.held||ue?.hover,fa=(P?Be:Te)[Ul-1],da=ue?.marks.get(Ul),pa=0;if(Ce>0){fe(ue);for(let Tt of ue.marks.values())pa=ds(pa,Ve(Tt.focus))}for(let Tt=0;Tt<C;Tt++){let ke=M[Tt],pn=Tt+1,ut=ke.material.uniforms,Un=P?.pages[pn],Dt=Un?Be[Tt]:Te[Tt],Vn=Un?.first||pn,wn=Un?.side||0,Gt=(Un?.number||pn)-1,os=Gt/ds(1,Ie-1),Ro=ue?.marks.get(Vn),zp=ue?.selected===Vn,En=Ve(Ro?.focus||0),kp=Ro?.lift||0,Op=wn&&zp&&ue.crease||0;ut.joinSide.value=wn;let Y0=Dt.x+(Ro?.x||0)*Dt.scale,Z0=Dt.y+(Ro?.y||0)*Dt.scale,Fl=fa&&!ue.close?Math.exp(-((fa.x+(da?.x||0)*Dt.scale-Y0)**2+(fa.y+(da?.y||0)*Dt.scale-Z0)**2)/(Dt.scale**2*9)):0,Io=r[pn],gi=b[Tt],Bp=zp||En||Pt<.68&&(pn===Le||pn===Le+1);ut.ink.value=Bp&&Q.hd?.(pn)||y[Tt],ut.otherHalf.value=Bp&&wn&&Q.hd?.(pn-wn)||y[Tt-wn],ut.verso.value=Bp&&Io&&Q.hd?.(Io)||y[Io-1]||y[Tt],ut.focal.value=d.value*En,ut.defocus.value=Ce*Ge*pa*(1-En)*Ve((Pt-.58)/.42),ut.picked.value=Q.pointed===Vn?1:zp&&Q.t==null?d.value*(1-En)*Ve((Pt-.7)/.3):0,ut.opacity.value=1,ke.material.polygonOffset=!1,ut.proximity.value.set(0,0),ut.flexure.value.set(0,0,0,0),ke.material.transparent=g.value>.001,ke.material.depthWrite=!ke.material.transparent;let bc=Q.anchor===Vn,ma=jo(Vn-Le)/C,Fh=Q.anchor&&!bc,[$0,J0]=Fh?[.32+.27*ma,.635-.25*ma]:u_(Ne?.lag||0,os,ma,xe.vortex),zl=nt?k[Gt]:1,lb=nt*(Math.sqrt(zl)-1)*.52,Kt=Ve((Pt-$0)/J0-lb*an(Hn*Ve((Pt-$0)/J0))*.32);ke.visible=Kt>2e-4;let zh=!!(!Un&&Ro?.back&&Io),kl=bc?wn||((zh?Io:pn)===Le?-1:1):Vn<=Le?-1:1,ga=wn?Vn<Le?-1:1:kl,kh=wn?0:kl,Or=an(Hn*Kt),xa=os*Hn*2.35-Nt*.66-.91,Ol=ki(xa),K0=.35*an(Nt*.71+Dt.x*.22+Dt.row*.63),Vp=Gt*.604+X*.19,j0=(1-ir)*(1-Ve((Gt-Vi)/18)),Q0=Qt(ti(3,Ie*.48),4.72,Co)+.38*an(Gt*.158+Nt*.55)+j0*3.1,ub=Qt(13-Gt*2,36-(12.4+(Gt-Vi)*(P?1.19:.765))*di,Co),ex=Vp-Hn/2;if(Q.t!=null){let vt=Q.branchTime!=null||Q.t<26.9?0:7.643999999999999;R[Tt]=Math.round((Gt*.604+vt*.19-Hn/2)/(2*Hn))}else(pe===0||pe===1&&Kt===1||Number.isNaN(R[Tt]))&&(R[Tt]=Math.round(ex/(2*Hn)));let tx=Dn?17.1:20.1,nx=(os-.5)*tx+.55*an(xa),ix=3.1*an(xa)+.41*an(2*xa+.34),hb=4.05*Ol*Bn*Mc,fb=(Dn?-ix:nx)*Bn*Mc,db=(Dn?nx:ix)*Bn*Mc,pb=Dt.x,mb=Dt.y+K0*.21;Y.set((pb*ae+fb*Se)*(1-pe)+Q0*ki(Vp)*di*ha,(mb*ae+db*Se)*(1-pe)+Q0*an(Vp)*di*ha,(K0-Dt.x**2*.008)*ae+(ub-16*j0)*pe+hb*Se);let sx=(ae*Dt.scale+pe*di*(P?1.035:1.29)+Se*Bn*Mc*Ps)*(1-.44*Fp),rx=.07*an(Nt+Dt.row)*ae-.46*pe,ox=-Dt.x*.015*ae+.2*pe,ax=.012*an(Nt+Dt.x*.21)*ae,cx=0;if(ai){let vt=(_t,Xn,xi,li,$n,br=0,Nn=0,vi=0,Br=0)=>{Y.x+=_t*Xn,Y.y+=_t*xi,Y.z+=_t*li,sx+=_t*$n,rx+=br*_t,ox+=Nn*_t,ax+=vi*_t,cx+=_t*Br};for(let _t of xe.active)_t(Gt,vt);if(Qe){let _t=Dt.scale,Xn=ti(K,1.74*_t),xi=Dt.x*1.03+an(Nt*.72+Gt*3.8)*.72*Xn,li=Dt.y+ki(Nt*.81+Gt*1.19)*.64*Xn,$n=(Math.round(2*Dt.x/(4.58*_t))&2)+(Dt.row&1),br=Ie<3?1.6*an(Gt*.45+Nt*.46):_t*(($n-1.5)*2.8+.32*an(Gt*.45+Nt*.46)),Nn=rt.get(Vn);if(Q.t!=null?Nn=null:!Nn&&Q.cursor&&(Nn={x:0,y:0,dx:0,dy:0,t:Nt},rt.set(Vn,Nn)),Nn){let vi=ti(.05,ds(0,Nt-Nn.t));Nn.t=Nt;let Br=xi-(Q.cursor?.x??0)*Pe,Po=li-(Q.cursor?.y??0),ya=Q.cursor?K*65/(1+Br*Br+Po*Po)**1.62:0;for(let as of["x","y"])Nn["d"+as]=(Nn["d"+as]+vi*(ya*(as==="x"?Br:Po)-Nn[as]*14))*Math.exp(-vi*3.8),Nn[as]+=Nn["d"+as]*vi}vt(Qe,xi+(Nn?.x||0),li+(Nn?.y||0),br,_t*.87,.3*ki(Gt+Nt),.29*an(Nt+Gt*.86),.14*ki(Nt*.62+Gt)+(Nn?.x||0)*.13)}let en=q*K;if(V){let _t=Math.floor(Gt/5),Xn=(_t*1.3+Gt*.27)/ds(1,Math.floor((Ie-1)/5)*1.3+(Ie-1)*.27)-.5;vt(V,Xn*4.85*en,Xn*7.5*en,Xn*5.7*en,q*1.42,-.92,.1,-.28)}if(re){let _t=os-.5;vt(re,_t*9*en,_t*5*en,_t*14*en,1.72*q,-.42,-.65,.08)}if(he){let _t=Pe<tt*1.14,Xn=Math.floor(Gt/3),xi=Math.ceil(Ie/3),li=ti(3,Ie-Xn*3),$n=Gt%3-(li-1)/2,Nn=18+((xi-1)*(.5-.5*ki(Nt*ti(.18,5/ds(1,xi-1))))-Xn)*7.9,vi=(_t?3.2:4.48)*(.91+.21*K),Br=7.98*(_t?tt:Pe),Po=7.98*(_t?Pe:tt),ya=ti(1.14,Po/(_t?4.6:3.26),Br/((li-1)*vi+(_t?3.08:4.24))),as=$n*vi*ya,Bl=Ve((Nn-18)/13)*(Po*.64+ya*2.7)*(Xn%2?-1:1);vt(he,_t?Bl:as,_t?as:Bl,Nn,ya,_t?.32*$n:0,_t?0:-.42*$n)}if(me){let _t=Q.placements?.get(Vn);_t?vt(me,_t.x*ti(1,Pe),_t.y,_t.z,_t.scale,0,_t.tilt*Hn/180,_t.angle*Hn/180):vt(me,Dt.x,Dt.y,-.35+an(Gt*.47)*.3,Dt.scale*.94)}}if(ve.setFromEuler(te.set(rx*Kt,ox*Kt,(ax+(ex-2*Hn*R[Tt])*pe)*Kt)),Se){let vt=tx/(2.35*Hn)+.55*Ol,en=3.1*Ol+.82*ki(2*xa+.34),_t=-4.05*an(xa);ee.setFromEuler(be.set(Math.atan2(en,Math.hypot(vt,_t))*Se*Kt,Math.atan2(-vt,-_t)*Se*Kt,(.54*Ol+.19*an(xa+.73))*Se*Kt)),Dn&&ee.premultiply(le.setFromAxisAngle(B,Hn/2*Se*Kt)),ve.premultiply(ee)}let Oh=an(Gt*.145+4.4*Kt);ke.position.set(Qt(kh,Y.x,Kt)+Or*(ga*(Dn?.31:.92)+.24*Oh),Y.y*Kt+Or*.69*an(Gt*.112+Kt*2),Qt(.084+.025*(1-ma),Y.z,Kt)+Or*(.93+.49*Oh)),ke.scale.setScalar(Qt(.984,sx,Kt)*(1-(Dn?.21:.07)*Or)),ke.quaternion.setFromEuler(te.set(0,-kh*(Q.hinge||0)*(1-Kt),0)).multiply(ve),Or&&ke.rotateY(Or*(-ga*.62+.17*Oh));let Js=Qt(Q.hinge||0,.04*ae+.11*pe+.07*Se*(1-Wn)+cx,Kt)+Or*.15*je;ut.curl.value=(.13*ae+.33*pe+.21*Se+.082*an(Gt*.17+1.45*Nt))*Kt+Or*ga*.56*je,wn&&(ut.curl.value*=.45),ut.curl.value*=1-.88*ai,ut.twist.value=0,ut.twist.value=(.057+.035*Se)*an(Nt*1.18+Gt*.122)*Kt+Or*.13*Oh*je,Se&&P&&!wn&&(ut.curl.value*=1-.55*Se,ut.twist.value*=1-Se),ut.shade.value=Qt(.59,1,Kt)*(.97-.21*Se*(1-Ol)-.035*ki(Gt*.84)),Q.pointed===Vn&&(ut.shade.value+=.22);let Ls=Ce*Kt,va=0,lx=(Q.anchor?Ve((Pt-.94)/.06):Ve((Ls-.84)/.16))*(1-Ot);if(gi.visible=lx>.001&&En<.56,ke.renderOrder=Ls>.8?2+(Ro?.order||0)+(En>.05?1e6:0):0,Ls>0){let vt=kp*.56+Fl*.047,en=Ve(Ro?.turn||0),_t=an(en*Hn),Xn=.012+Dt.scale*(j[Vn-1]+.047*Fl),xi=11.4*En;Y.set(Qt(Y0,0,En),Qt(Z0,0,En),Xn+xi),ke.position.lerp(Y,Ls);let li=Qt(Dt.scale,15.96*sp(Pe,tt,wn,Op,!1)*(1-xi/36),En);if(Js=Qt(Js,.018+.04*En+.48*Op,Ls),ke.scale.setScalar(Qt(ke.scale.x,li,Ls)),va=Hn*en*Ve(Ls),ve.setFromEuler(te.set((-.12*vt-.023*Fl)*(1-En),.08*kp*(1-En),.016*an(Gt*3.1)*(kp+Fl)*(1-En))),ke.quaternion.slerp(ve,Ls),ut.curl.value=Qt(ut.curl.value,(.013+.006*ki(Gt*7)+vt*.24+_t*.34)*(1-.68*En),Ls),ut.twist.value=Qt(ut.twist.value,(.009+.028*Fl)*an(Tt*.28)*(1-En),Ls),gi.visible){let $n=ti(1,Xn/Dt.scale+En*4),br=gi.material.uniforms;br.width.value=ds(.07,jo(ki(Hn*en))),br.penumbra.value=.067+.54*$n,br.opacity.value=(.39-.23*$n)*lx*(1-Ve(En/.56))*(1-.65*_t),gi.scale.set(Dt.scale,Dt.scale,1),gi.position.set(ke.position.x+Dt.scale*(.029+.22*$n),ke.position.y-Dt.scale*(.041+.31*$n),-.04),gi.renderOrder=1}if(Fh){let $n=an(Hn*Kt);ke.position.set(Qt(kh,Y.x,Kt)+ga*$n*((wn?2.1:1.17)+.46*ma),Y.y*Kt+$n*(.28*an(Dt.row*1.17)+.29*ga),Qt(.078+.042*(1-ma),ti(Y.z,1.65),Kt)+$n*(.55+.48*ma)),ke.scale.setScalar(Qt(.984,Dt.scale,Kt)),ke.quaternion.setFromEuler(te.set(0,-kh*(Q.hinge||0),0)).slerp(ve,Kt),va=Hn*en*Kt,ke.rotateY(-ga*$n*.62),gi.visible&&(gi.position.x=ke.position.x+Dt.scale*.03,gi.position.y=ke.position.y-Dt.scale*.04),ut.curl.value=Qt(.04,ut.curl.value,Kt)+$n*.28*ga*je,ut.twist.value*=Kt}}if(Ot>0&&Ls>0){let vt=Un?L(ue,Ie,Pe,tt,Un):p0(Z,ue,Gt+1,Ie,Pe,tt),en=Ot*(Fh?Ve((Kt-.33)/.67):Ls),_t=Un?0:Math.sin(Ve(Ro?.turn||0)*Hn);Un&&(va*=1-en),ye.set(vt.x*(1-En),vt.y*(1-En),Qt(vt.z+_t*3.25,11.4,En));let Xn=15.96*sp(Pe,tt,wn,Op,!0)*(1-11.4/36),xi=Qt(vt.scale,Xn,En),li=Qt((wn?.048:vt.curl)*vt.paper+.16*_t,.011,En);ce.setFromEuler(te.set(vt.rx*(1-En),vt.ry*(1-En),vt.rz*(1-En))),Js=Qt(Js,.06*vt.paper+.48*ue.crease*vt.fold,en),ke.position.lerp(ye,en),ke.scale.setScalar(Qt(ke.scale.x,xi,en)),en===1?ke.quaternion.copy(ce):(De.copy(ve).invert().multiply(ce),ke.quaternion.multiply(Ke.identity().slerp(De,en))),Ot>.5&&(ke.renderOrder=En>.05?1e6:2),ut.curl.value=Qt(ut.curl.value,li,en),ut.twist.value=Qt(ut.twist.value,.03*an(pn*.48)*(1-En)*vt.paper,en),ut.shade.value=Qt(ut.shade.value,Qt(vt.shade,1,En),en)}let ux=xe.rigid+re+V+Se*Wn*.88;if(ux){let vt=1-ux*Kt;ut.twist.value*=vt,ut.curl.value*=vt}if(xe.cloth){let vt=xe.cloth*Kt;!wn&&Ie>1&&ke.translateX((Gt===0?1:-1)*ke.scale.x*t.x*vt)}if(Ye&&!bc&&!Fh&&Kt>0&&ci<1){let vt=Ye(ke.position,Gt,os,Kt*(1-Ls*.96)*(1-ci),zl);ke.position.x+=vt.dx,ke.position.y+=vt.dy,ke.position.z+=vt.dz,vt.angle&&(Ne.axis==="x"?ke.rotateX(vt.angle):Ne.axis==="z"?ke.rotateZ(vt.angle):ke.rotateY(vt.angle)),ut.curl.value+=vt.curl,Js+=vt.curl*.45}let wc=0;if(nt&&Kt>0){let vt=nt*Kt,en=Ne.collisions?ds(0,kt):1,_t=Nt*2.35+Gt*2.39996-.29*zl,Xn=en*(.026+Ne.wind*76e-5+Ne.noise*55e-5)*vt/Math.sqrt(zl);if(ke.rotateX(Xn*an(_t)),ke.rotateZ(.43*Xn*ki(_t*.83)),Ne.settle){let Nn=p_(wt,Ne.drop,zl,os),vi=vt*Nn.slide;wc=vt*Nn.rest;let Br=Dt.scale*(.022+Nn.hop+1.25*Nn.impact);if(ke.position.lerp(Y.set(Dt.x,Dt.y,Br),vi),xe.pleat&&Jt){let as=Jt*(1-vi)*xe.pleat*Dt.scale,Bl=Ie>110?10:Ie>40?7:4;ke.position.z+=as*(Gt*3%Bl-(Bl-1)*.5)*2.32}let Po=Qt(ke.scale.x,ti(ke.scale.x,Dt.scale*(.73-.17*Ti-.15*xe.pleat)),Jt),ya=Qt(vi,Ve((vi-.78)/.22),Jt);if(ke.scale.setScalar(Qt(Po,Dt.scale,ya)),ke.quaternion.slerp(ne,vi),Js=Qt(Js,.004,vi),ut.curl.value=Qt(ut.curl.value,.008+Nn.hop*.24,vi),ut.twist.value*=1-vi,ut.shade.value=Qt(ut.shade.value,1,vi),vi>.6){let as=gi.material.uniforms;gi.visible=!0,as.width.value=1,as.opacity.value=Ve((vi-.6)/.4)*(.16+.22*wc),as.penumbra.value=.07+.53*(1-wc),gi.position.set(ke.position.x+.028*Dt.scale,ke.position.y-.035*Dt.scale,-.04),gi.scale.set(Dt.scale,Dt.scale,1)}}let xi=wn||(Gt===0?1:-1),li=en*U[Tt]*vt*(1-wc)*Ne.sag*.01,br=-.174*(1-2*(ke.quaternion.x**2+ke.quaternion.y**2))+.048*an(_t)+(.04+Ne.wind*.0013)*an(_t*1.6);ut.flexure.value.set(li*br,li*(.092+.101*ki(_t+xi)),li*(.063-.124*an(_t*.81-xi)),xi)}if(bc){let vt=Ve((1-Pt)/.29),en=Ve((Pt-.145)/.47),_t=Q.hinge||0,Xn=zh?Hn:0,xi=Qt(.984,wn?ti(1.38,Pe*2.15):ti(1.86,Pe*3.1),en);Y.set(0,0,.14+_t+4.9*en),wn?(ve.setFromEuler(te.set(-.12*en,0,0)),Js=Qt(Js,_t+.13*en,vt)):(Y.x=kl*(1-.59*en),ve.setFromEuler(te.set(-.12*en,-kl*(_t+.13*en),0))),ke.position.lerp(Y,vt),ke.scale.setScalar(Qt(ke.scale.x,xi,vt)),ke.quaternion.slerp(ve,vt),va=Qt(va,Xn,vt),ke.renderOrder=1000001,ut.curl.value=Qt(ut.curl.value,.086*en,vt),ut.twist.value*=1-vt,ut.shade.value=Qt(ut.shade.value,1,vt),ke.visible=Pt>.136,zh&&Io!==pn&&(ut.verso.value=Q.hd?.(Io)||y[Io-1])}va&&ke.rotateY(va);let Bh=y[Tt].userData.leaf,hx=t.x*(Bh?Bh.width*.01:1),fx=t.y*(Bh?Bh.height*.01:1);if(ke.scale.x*=hx,ke.scale.y*=fx,ke.scale.z*=t.x,xe.pleat&&!wn&&Ie>1&&!bc){let vt=Gt===0?1:-1;ke.rotateY(-vt*Js*xe.pleat*(1-wc)),ke.translateX(vt*ke.scale.x*xe.pleat*Kt*(1-wc))}if(gi.visible&&(gi.scale.x*=hx,gi.scale.y*=fx),J&&vs&&wn<=0){let vt=-gn/2+.009,en=wn?0:Gt===0?-1:1,_t=ut.curl.value+ut.twist.value*vt,Xn=jo(_t)<1e-4?en:an(_t*en)/_t,xi=jo(_t)<1e-4?0:(1-ki(_t*en))/_t;if(de.set(Xn,vt,xi).multiply(ke.scale).applyQuaternion(ke.quaternion).add(ke.position),V*Ge>.001&&Gt%5===0){let li=We[Gt/5],$n=ke.scale.y*V*Ge;li.visible=!0,li.quaternion.copy(ke.quaternion),li.rotateX(Hn/2),li.scale.set($n*.64,$n*.33,$n),li.position.set(0,.24*ke.scale.y,0).applyQuaternion(ke.quaternion).add(de)}I.points[Gt].set(0,-.55+1.1*os,.108).lerp(de,Ge)}if(wn&&(ut.twist.value=0,Fe(ke.position,ke.quaternion,wn,Js,ke.scale.x,ut.curl.value,6e-4*(1-xe.rigid*Kt)),gi.visible&&(gi.position.x+=_e.x,gi.position.y+=_e.y,gi.material.uniforms.width.value=ki(Js))),bc&&Pt<.53&&Pt>.078){ke.updateWorldMatrix(!0,!1);let vt={sheet:ke,side:kl,reversed:zh,progress:Pt,matrix:ke.matrixWorld,curl:ut.curl.value,twist:ut.twist.value};Bt=Bt?[Bt,vt]:vt}}let Nl=Ne?.settle&&wt>Ne.drop*.26;if(nt&&Ne.collisions&&Rt<.999&&(!ht||Nl)){let Tt=D.resolve(P,k,nt);if(J&&vs)for(let{index:ke,offset:pn}of Tt)I.points[ke].addScaledVector(pn,nt*Ge),ke%5===0&&We[ke/5]?.visible&&We[ke/5].position.addScaledVector(pn,nt)}let sr=(.36*Se+.44*pe+.57*x.value+.46*xe.total)*Ve((Pt-.44)/.43),hn=nt?Qt(sr,Ne.shadows*.0061,nt):sr;if(hn>.001){let Tt=nt?D.neighbours(P,m.value,H.copy(c.quaternion).invert()):null;for(let ke=0;ke<C;ke++)M[ke].updateMatrix(),z[ke].copy(M[ke].matrix).invert();for(let ke=0;ke<C;ke++){let pn=M[ke],ut=pn.material.uniforms;if(!pn.visible)continue;let Un=P?.pages[ke+1],Dt=Un?.side>0?-1:0,Vn=Ie>2?Ve(ue?.ring||0)*x.value:0,wn=Tt?Tt.first[ke]:Un?(n[Un.number-2]||(Vn?n.at(-1):null))?.at(Dt)-1:ke-1,Gt=Tt?Tt.second[ke]:Un?(n[Un.number]||(Vn?n[0]:null))?.at(Dt)-1:ke+1;if(M[wn]?.visible){let os=M[wn].material.uniforms;ut.beforeLeaf.value.multiplyMatrices(z[wn],pn.matrix),ut.bendPair.value.x=os.curl.value,ut.bendPair.value.y=os.twist.value,ut.neighbourA.value.copy(os.flexure.value),ut.proximity.value.x=hn*(!Tt&&Un?.number===1?Vn:1)}if(M[Gt]?.visible){let os=M[Gt].material.uniforms;ut.afterLeaf.value.multiplyMatrices(z[Gt],pn.matrix),ut.bendPair.value.z=os.curl.value,ut.bendPair.value.w=os.twist.value,ut.neighbourB.value.copy(os.flexure.value),ut.proximity.value.y=hn*(!Tt&&Un?.number===Ie?Vn:1)}}}let pi=Ve((ds(ae,pe,Se,V,re,xe.strongest)-.81)/.19),mi=.019*Se+.015*pe+.017*ae+.023*V+.014*re+.016*xe.total*q;return I.update(+J*mi*(1-Rt)*Ve((Pt-.8)/.18)*(1-Ce)*pi,vs?Ie:0),Bt}let dt=new Oi;function G(Q){Q.getWorldDirection(dt).applyQuaternion(ve.copy(c.quaternion).invert());for(let Pe of M)Pe.visible&&!Pe.material.transparent&&!Pe.renderOrder&&(Pe.renderOrder=dt.dot(Pe.position))}let ze=Wy(l,M,y);function Ae(Q){if(!Te)return null;let Pe=ze.pick(Q);if(!Pe)return null;let tt=Pe.object.userData.page,bt=P?tt-P.pages[tt].side:r[tt]||tt,At=Pe.back?bt:tt;return{page:tt,facing:At,scale:Te[0].scale,center:Pe.object.getWorldPosition(new Oi)}}function mt(){for(let Q of y)Q.dispose(),Q.image?.tagName==="CANVAS"&&(Q.image.width=Q.image.height=1);for(let Q of e)Q?.tagName==="CANVAS"&&(Q.width=Q.height=1);for(let Q of A)Q.dispose();for(let Q of M)Q.material.dispose();ze.dispose(),u.dispose();for(let Q of b)Q.material.dispose();qe.dispose(),ct.dispose(),et.dispose(),Ue.dispose(),rt.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function Ee(Q){let Pe=M[Q-1];if(!Pe?.visible)return null;let tt=Pe.getWorldPosition(new Oi),bt=P?.pages[Q];if(bt?.side){let At=M[Q-bt.side-1];At?.visible&&tt.lerp(At.getWorldPosition(new Oi),.5)}return tt}function we(Q,Pe){if(!P||!Be)return[];let tt=Math.min(1,Q.aspect);return n.map(bt=>{let At=bt[0],Bt=Be[At-1],Pt=Pe.get(At)||{page:At,x:Bt.x/tt,y:Bt.y,z:-.35+an((P.pages[At].number-1)*.47)*.3,angle:0,tilt:0,scale:Bt.scale*.94},Nt=Ee(At);if(!Nt)return null;let X=Nt.project(Q);return{page:At,x:(X.x+1)*.5,y:(1-X.y)*.5,p:Pt}}).filter(Boolean)}return{group:c,update:Xe,pick:Ae,locate:Ee,anchors:we,finish:w,dispose:mt,frontToBack:G,prints:n.map(Q=>Q.map(Pe=>M[Pe-1]))}}var Q_=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],ml=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function eM(n,e,t=()=>{},i={x:1,y:1},s=125,r,o){let a=new cl({antialias:!0,powerPreference:"high-performance",alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=ku,a.outputColorSpace=Pn;let c=c_(a),l=new ls,u=new Qn(25,1,.24,120),h=$_(),f={value:new F},d=new Ht(new Mn(460,460),new jn({depthWrite:!1,uniforms:{...h.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${rh}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));d.position.z=-.42,d.visible=!1,d.renderOrder=-2,l.add(d);let g=P_(e,innerWidth<700),x=new yn,m=new yn;x.scale.set(i.x,i.y,i.x),m.scale.copy(x.scale),x.add(g.group),l.add(x,m);let p=new Va(16777215,11575956,1);p.position.set(0,0,10);let _=new ao,v=new ao;_.castShadow=!0,_.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(_.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-43e-6,_.shadow.normalBias=.00175;let y=r0(innerWidth<760),M=r0(innerWidth<760,!0),T={value:0},S={value:g_(e)},A={value:Array.from({length:21},()=>new Ze)},w={value:new Ze(.14,.14)},b={value:0},C={value:0},I={value:Cr.translucency/100},D={value:0},k={value:0};a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,v.position.set(1.3,3.9,1.58);let U=new ao(16774889,0);U.position.set(-1.8,1.1,-3.8),l.add(p,_,v,U);let H=document.createElement("canvas");H.width=H.height=512;let ne=H.getContext("2d");ne.fillStyle="#eee",ne.fillRect(0,0,512,512);let Y=445,de=()=>(Y=Math.imul(Y,1664525)+1013904223>>>0)/4294967296;for(let V of[8,28,100,512]){let he=document.createElement("canvas");he.width=he.height=V;let re=he.getContext("2d"),me=re.createImageData(V,V);for(let E=0;E<V*V;E++){let N=255*de();me.data.set([N,N,N,255],4*E)}re.putImageData(me,0,0),ne.globalAlpha=V===512?.145:.058,ne.drawImage(he,0,0,512,512)}let ve=new Ns(H);ve.wrapS=ve.wrapT=Ho,ve.repeat.set(54,54),ve.anisotropy=4;let te=new Ht(new Mn(110,110),new dn({roughness:.92,map:ve,bumpMap:ve,bumpScale:.0035}));te.position.z=-.003,te.receiveShadow=!0,l.add(te);let be=o_(),ee=a_(l,te,i,be,a),le=new ot,B=I_(e),z=t_(g.group,B.group),O=B.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");B.group.visible=!1,m.add(B.group);let Z=[],ce={value:new F(1,1,1)},ye={value:0},De={value:0},Ke={value:new Ze},L={value:1},_e={value:null},Me={value:null},ge={value:new ot},se={value:0},Fe=Array.from({length:4},()=>[]);for(let V of["surface","flux"])for(let he=0;he<4;he++){let re=new Image,me=new zn(re);re.src=e.maps[V][he],me.colorSpace=Pn,me.anisotropy=4,Fe[he].push(re.decode().then(()=>{me.needsUpdate=!0,t()}).catch(()=>{})),Z[he]||(Z[he]={}),Z[he][V]=me}let Te={},Be={value:0},yt=[];for(let V of["linen","pulp"]){let he=new Image,re=new zn(he);re.wrapS=re.wrapT=dr,re.anisotropy=6,he.src=e.surface3[V],yt.push(he.decode().then(()=>{re.needsUpdate=!0,t()}).catch(()=>{})),Te[V]=re}let xt=new zn(Te.pulp.image),P=new zn(Te.linen.image),R=new zn(Te.pulp.image);for(let V of[xt,R,P])V.wrapS=V.wrapT=dr,V.anisotropy=6,yt.push(V.image.decode().then(()=>{V.needsUpdate=!0,t()}).catch(()=>{}));R.repeat.set(4.18,5.852),xt.repeat.set(...Qd);let j={value:new F(1,0,1)},oe={value:new ot(16776956)},Re={value:new Zt},fe={value:null},lt={value:new F(i.x,i.y,i.x)},qe={value:new F(.4,.45,0)},ct=[],et=[],Ue=[],We=[],rt=(V,he=!1)=>{let re=V.material,me=!!re.userData.paper,E=!!re.userData.back,N=V.name==="\u041D\u0438\u0442\u044C",J=V.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||V.name==="\u0422\u043A\u0430\u043D\u044C",K=V.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||V.name==="\u041F\u0435\u0447\u0430\u0442\u044C",q=V.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||V.userData.moving===!0,ue=V.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",Ce=V.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Ie=V.name==="\u0421\u0433\u0438\u0431\u044B"||V.name==="\u041A\u0440\u0430\u0439",xe=me&&!q;N&&(re.roughness=.89),me&&(re.userData.sheetStock={value:j.value.clone()},Ue.push(re),re.roughness=.685,re.bumpMap=xt,re.bumpScale=16e-5),(ue||Ce||V.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&We.push(re),K&&(ct.push(re),re.bumpMap=R,re.bumpScale=.032),J&&(V.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&et.push(re),re.bumpMap=P,re.bumpScale=.024,re.roughness=.81);let Ne=he?"ground":N?"cotton":J?"case":me?E?q?"turn":"leaf":"under":K?"cover":Ie?"fold":ue?"edges":Ce?"slip":"board";re.customProgramCacheKey=()=>V.name==="\u0421\u0440\u0435\u0437"?"book-trim":V.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?q?"turnEdge":"pageEdge":Ne,E&&(re.userData.show={value:0},re.userData.vellum={value:0},re.userData.turning=q),re.onBeforeCompile=Ye=>{Object.assign(Ye.uniforms,be,h.uniforms,{stock:re.userData.sheetStock||j,foil:Re,plateMap:fe,air:f,objectScale:lt,closingAngle:b,layFlat:C,flatTurn:k,windWeight:{value:Ce?V.userData.wind:1}}),(he||xe)&&(Ye.fragmentShader=Ye.fragmentShader.replace("#include <shadowmap_pars_fragment>",xe?M:y)),Object.assign(Ye.uniforms,{pileHeight:w,textureControls:qe,stitches:T,stitchMap:S,paperTrace:A,opacityPaper:I,turnPhase:D,floorTex:_e,lightTex:Me,surfaceTex:{value:he||J?Te.linen:Te.pulp},flax:Be,flatRef:ce,layerRise:ye,caseMode:De,raySlope:Ke,brightness:L,outerColor:ge,turnLight:se}),E&&(Ye.uniforms.veil=re.userData.vellum,Ye.uniforms.reversePrint=re.userData.back,Ye.uniforms.reverseAmount=re.userData.show),Ye.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying vec3 bookPoint;varying float paperSpan;
`+Ye.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;bookPoint=transformed;paperSpan=abs(position.x);`),!q&&(me||Ce||V.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(Ye.vertexShader=`uniform vec3 air;uniform float windWeight;
`+Ye.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),Ye.fragmentShader=["uniform float layFlat;uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",x_,rh,i_,me?ep:"",xe?m_:"",E?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+Ye.fragmentShader,(me||K)&&(Ye.fragmentShader=Ye.fragmentShader.replace("#include <roughnessmap_fragment>",me?L_:y_)),E&&(Ye.fragmentShader=Ye.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),Ye.fragmentShader=Ye.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...he?[v_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...me||K?[me?D_:__,q?`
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
      `:"",xe?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(mix(worldSheet,bookPoint,flatTurn))*smoothstep(0.,mix(.235,.85,flatTurn),turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!J&&!N&&!me&&!K?[M_]:[],...ue?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...Ce?["outgoingLight*=vec3(.83,.82,.8);"]:[],...Ie?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...N?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...J?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],q_,he?Z_:Y_,...xe||Ce?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...N?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...me||K?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...me?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...K?[`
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
    `]:[],...me||K?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...K?[`#ifdef USE_MAP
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
    `]:[],...ue||Ce||V.name==="\u0421\u0440\u0435\u0437"||V.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[r_]:[],"outgoingLight*=gobo(worldSheet);",he?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+s_+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":me?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};rt(te,!0);for(let V of[g.group,B.group])V.traverse(he=>{he.isMesh&&rt(he)});let it=T_(g.group,B.group,rt,i),Xe=!0,dt="open",G=Kp("open",s),ze=null,Ae=null,mt=new Map,Ee=w_(g.group,B.group,()=>{Q?.finish(Ae.design.build.corner,Ee.file),fe.value=Ee.mask||null,Re.value.w=Ee.mask?1:0,ze&&Qe.update(ze),a.shadowMap.needsUpdate=!0,t()},r,o),we=new zu,Q=null,Pe=ml[1],tt=0,bt=!1;n.appendChild(a.domElement);let At=new F,Bt=!1,Pt,Nt=1,X=!1,ae=0,pe=!1,Se=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,Le=1,st=0,Je=0,je=0;function Ge(V=1){let he=Ae?.design,re=Pe,{x:me,y:E,z:N}=he?.lamps?he.key:{x:re.loc[0],y:re.loc[1],z:re.loc[2]};_.position.set(me,E,N),he?.lamps?v.position.set(he.rim.x,he.rim.y,he.rim.z):v.position.set(1.3,3.9,1.58),_.intensity=re.power*(he?.lamps?he.key.gain:1),v.intensity=re.rim*(he?.lamps?he.rim.gain:1),Ke.value.set(me/N,E/N),L.value=Nt*V}let Qe={eye(){return Pt},lamps(V){Ae={...Ae,design:{...Ae.design,...V}},Ge(),a.shadowMap.needsUpdate=!0},anchors(){return Q?.group.visible?Q.anchors(u,mt):[]},lampPoint(V){let he=Ae.design[V],re=new F(he.x*.24,he.y*.24,.16).project(u);return{x:(1+re.x)*.5,y:(1-re.y)*.5}},planePoint(V,he,re,me=!1){we.setFromCamera(new Ze(V*2-1,1-he*2),u);let E=new Qi(new F(0,0,1),-re);me&&Q&&E.applyMatrix4(Q.group.matrixWorld);let N=we.ray.intersectPlane(E,new F);return N?(me&&Q?(Q.group.worldToLocal(N),N.x/=Math.min(1,u.aspect)):(N.x/=.24,N.y/=.24),N):null},canvas:a.domElement,capture(V=297){let he=[x,m,Q?.group].filter(re=>re?.visible);for(let re of he)re.updateWorldMatrix(!0,!0);return u.updateMatrixWorld(!0),{roots:he,camera:u,focusPoint:At,cover:B.group.visible||tt>.5,settings:Ae,mmPerUnit:V/(2.8*i.y),prints:Q?.group.visible?Q.prints:null}},model(V=297){return qy([x,m,Q?.group],Ae,V/(2.8*i.y))},adapt(V,he,re=!1){if(X)return;if(!re){Je=st=0,Le!==1&&(Le=1,Qe.resize());return}if(V<=0||V>200||he-je<1200||(st+=V,Je++,Je<36))return;let me=st/Je,E=me>34?Math.max(Se?.625:.75,Le-.125):me<19?Math.min(1,Le+.125):Le;E!==Le&&(Le=E,je=he,Qe.resize(),t()),Je=st=0},output(V,he,re=!1){if(pe=!!V&&re,X=!!V,!V){Qe.resize();return}a.setPixelRatio(1),a.setSize(V,he,!1),h.resize(a),u.aspect=V/he,u.updateProjectionMatrix()},finish(V,he){let re=he.binding;dt=he.bindingType,Xe=dt==="open"&&Hr(he),T.value=+Xe,Ae=he;let me=he.design;mt=new Map(me.placed.map(N=>[N.page,N]));let E=["paper","cloth","vinyl","metal","plastic","board"].indexOf(me.skin);qe.value.set(me.fiber/100,me.diffusion/100,E);for(let N of ct)N.bumpMap=E===1?P:R,N.bumpScale=[.032,.04,.004,.006,.003,.075][E],N.metalness=E===3?.34:0;Ge(),G=Lx(Kp(dt,s),me.weight,V),G.weight=me.weight,G.corner=me.build.corner,z(me.build),Re.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(me.finish),me.strength/100,me.wear/100,0),m.scale.z=i.x*G.depth,m.position.z=ae=i.x*(dt==="wire"||dt==="coil"?.046:dt==="japanese"?.012:0),G.layFlat=dt==="open",C.value=G.layFlat?1:0,g.setProfile(G),it(he,G.depth),a.shadowMap.needsUpdate=!0,j.value.set(V.shimmer,V.roughness,V.tooth),oe.value.setHex(V.color);for(let N of et)N.color.set(re);for(let N of Ue)N.color.copy(oe.value),N.bumpScale=16e-5*V.tooth;for(let N of We)N.color.copy(oe.value).multiplyScalar(.978);Ee.finish(he),t()},extras:Ee,ready:V=>Promise.all([Ee.ready,...yt,...Fe[V]||Fe[1]]),mount(V,he,re,me){Q?.dispose(),Q=j_(V,he,{trim:i,reverse:re,leafAt:me,uniforms:{...h.uniforms,stock:j,paperTint:oe},fibres:Te.pulp,transmission:I}),Q.finish(Ae.design.build.corner,Ee.file),Q.group.visible=!1,l.add(Q.group)},hands:h.hands,step:V=>{let he=Ee.step(V),re=ee.step(V,Ae?.design.stage);return(he||re&&Ae?.design.stage.float)&&(a.shadowMap.needsUpdate=!0),h.step(V)||he||re},leafAt(V,he){we.setFromCamera(new Ze(2*V/innerWidth-1,1-2*he/innerHeight),u);let re=Q?.pick(we);if(!re)return null;let me=re.center.project(u);return{page:re.page,facing:re.facing,scale:re.scale,x:(1+me.x)*innerWidth/2,y:(1-me.y)*innerHeight/2}},unmount(){Q?.dispose(),Q=null},maxAnisotropy:a.capabilities.getMaxAnisotropy(),resize(){X||(a.setPixelRatio(Le*Math.min(devicePixelRatio||1,2,Math.sqrt(6e6/innerWidth/innerHeight))),a.setSize(innerWidth,innerHeight,!1),h.resize(a),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix())},update(V){ze=V,Ee.front&&(V={...V,cover:Ee.front}),(Ee.art("frontEnd")||Ee.art("rearEnd"))&&(V={...V},V.firstSpread&&Ee.art("frontEnd")&&(V.left=Ee.art("frontEnd")),V.lastSpread&&Ee.art("rearEnd")&&(V.right=Ee.art("rearEnd"))),g.update(V),Ee.update(V),g.sampleBlock(w.value),B.cover(V.cover),ye.value=V.binding?0:V.open,a.shadowMap.needsUpdate=!0,I.value=V.translucency??Cr.translucency/100,D.value=V.turn==null?0:1,k.value=+(G.layFlat&&V.turn!=null&&!V.open&&!V.curve&&!V.foldL&&!V.foldR&&!V.turnFold&&!V.batch?.length&&!V.leftLeaf&&!V.rightLeaf&&!V.turnLeaf&&!Ae.design.ribbon&&!Ae.design.stage.float),D.value&&g.sampleLeaf(A.value),se.value=V.turn==null?0:Math.sin(Math.PI*V.turn);for(let re of g.group.children){let me=re.material?.userData;if(me?.sheetStock){me.turning&&(re.receiveShadow=!k.value);let E=re.material.map?.userData.leaf,N=_i[E?.paper]||_i[Ae.paper];me.sheetStock.value.set(N.shimmer,N.roughness,N.tooth),re.material.color.setHex(N.color),re.material.bumpScale=16e-5*N.tooth}me?.show&&(me.show.value=me.back.value&&!me.vellum.value&&!re.material.map?.userData.raw?I.value*(me.turning?.062+.245*se.value:.06):0)}},light(V,he){h.light(V),V>=4&&(V=1);let re=ml[V];Pe=re,Nt=he,L.value=he,Be.value=V===1?1:0;let me=te.material;me.bumpMap=V===1?Te.linen:ve,V===1&&me.bumpMap.repeat.set(124.3,124.3),me.bumpScale=V===1?.09:.047,me.needsUpdate=!0,_e.value=Z[V].surface,Me.value=Z[V].flux,Ke.value.set(re.loc[0]/re.loc[2],re.loc[1]/re.loc[2]),ge.value.set(re.bg),_.shadow.radius=[1.42,3.55,2.65,2.94][V],a.shadowMap.needsUpdate=!0,p.color.set(re.sky),p.groundColor.set(re.base).lerp(new ot(14931660),.45),p.intensity=re.fill,_.color.set(re.key),_.position.set(...re.loc),_.intensity=re.power,v.color.set(re.edge),v.intensity=re.rim;let E=new ot(re.key).multiplyScalar(re.power*_.position.z/_.position.length());E.add(new ot(re.sky).multiplyScalar(re.fill)),E.add(new ot(re.edge).multiplyScalar(re.rim*v.position.z/v.position.length())),ce.value.set(E.r/Math.PI,E.g/Math.PI,E.b/Math.PI),te.material.color.set(16777215),l.background=new ot(re.bg),Ge()},hit(V,he,re=!1,me=0){let E=(Ie,xe)=>(we.setFromCamera(new Ze(2*Ie/innerWidth-1,1-2*xe/innerHeight),u),re?B.hit(we):g.hit(we)),N=E(V,he);if(!N&&me&&(N=E(V+me,he)||E(V-me,he)||E(V,he+me)||E(V,he-me)),!N)return null;let J=new F(-1.97*i.x,N.point.y,N.point.z).project(u),K=new F(1.97*i.x,N.point.y,N.point.z).project(u),q=(K.x-J.x)*innerWidth*.5,ue=(J.y-K.y)*innerHeight*.5,Ce=Math.hypot(q,ue);return{...N,axis:Ce>1?{x:q/Ce,y:ue/Ce,span:Ce}:{x:1,y:0,span:innerWidth}}},render(V){let{orbit:he,open:re,view:me}=V,E=f_(V.show,Ae?.design.forces),N=jy(Ae,V.grade,V.background);if(dt!==N.bindingType){let hn=Ae;Qe.finish(_i[hn.paper],N),Ae=hn,ze&&Qe.update(ze)}(V.grade||Bt)&&(Qy(N,V.grade,{foil:Re,paperTint:oe,stock:j,paperMaterials:Ue,trimMaterials:We,clothMaterials:et}),it(N,G.depth),Bt=!!V.grade),h.demo(E,V.sceneTime),Ge(V.lightGain??1),f.value.set(...V.wind||[0,0,0]);let J=E?.macro||0,{yaw:K,tilt:q,zoom:ue,panX:Ce,panY:Ie}=V,xe=E?.expanded||0,Ne=Ve(xe),Ye=V.bindingTravel,Oe=Ye?.shut??E?.shut??0;b.value=Oe,Oe>0&&f.value.multiplyScalar(1-Ve(Oe*3));let nt=!Ye&&V.spine||Oe>=.999,wt=1-Ve((xe-.115)/.45),Ft=!nt&&wt>.044;(g.group.visible!==Ft||tt!==Oe||wt!==g.group.scale.x)&&(a.shadowMap.needsUpdate=!0),g.shut(Oe),tt=Oe,x.scale.z=i.x*(1+(G.depth-1)*Ve((Oe-.67)/.33)),g.group.scale.setScalar(wt),g.group.position.z=-5*(1-wt),U.intensity=he?2.38:0,l.background=pe?null:le.set(V.background??(he?0:ge.value));let zt=ee.prepare(N,Ee.art,Ee.front||ze?.cover,i.x*G.depth*.184,nt,xe>.08,he,pe,V.sceneTime??V.time);x.position.z=zt.lifted,m.position.z=ae+zt.lifted,x.rotation.set(zt.pitch,zt.yaw,0),m.rotation.copy(x.rotation),pe&&a.setClearColor(0,0),g.group.visible=Ft,B.group.visible=!!nt,De.value=nt?1:0;let kt=V.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||E?.t!=null||!!V.background,ht=kt?.93:Yh(innerWidth,innerHeight,he),Vt=(E?.desk?.level||0)*Ve(xe)*E?.weights[0]*(1-Ve((E?.desk?.fan||0)+(E?.desk?.ring||0)))||0;d.visible=!pe&&Vt>.005,d.material.uniforms.lit.value=E?.desk?.glass||0,d.material.uniforms.visibleGlass.value=Vt;let Rt=null;if(Q&&(Q.group.visible=xe>0,xe&&(Rt=Q.update({...E,options:N,placements:mt},u.aspect,kt?.96:ht,Ae?.design.lamps?{...Pe,loc:_.position.toArray()}:Pe,L.value*(Ae?.design.lamps?.35+.5*Ae.design.key.gain+.15*Ae.design.rim.gain:1)))),g.land(Ft?Rt:null),bt&&(a.shadowMap.needsUpdate=!0),bt=!!Rt&&Ft,Rt&&Ft)for(let hn of Array.isArray(Rt)?Rt:[Rt]){let pi=hn.sheet,mi=pi.material;mi.uniforms.opacity.value=Ve((xe-.35)/.09),xe<.44&&(pi.visible=xe>.35,mi.transparent=!0,mi.depthWrite=!1,mi.polygonOffset=!0,mi.polygonOffsetFactor=-2,mi.polygonOffsetUnits=-4),a.shadowMap.needsUpdate=!0}let Jt=Ye?Oe:+!!V.spine,Ti=Ye?.seam??(V.spine?me.seam:0),ai=Ye?0:V.spine?me.top:0,vs=Math.max((2.29+.76*ai)/ht,(3.98-1.62*ai)/u.aspect),Ot=Ya.lerp,ci=Ot(he?Math.max(3.52/ht,3.93/u.aspect):vs,Math.max(.76/ht,1.34/u.aspect),Ti),Dn=he?Ox(u.aspect,ht):Math.max(3.71/ht,(u.aspect<1?5.22:4.69)/u.aspect),Bn=Ot(Dn,ci,Jt),Wn=Ot(Bn,Math.max(3.56/ht,3.93/u.aspect),Ye?0:Oe)/(2*Math.tan(u.fov*Math.PI/360));if(!Ye&&(Ne||Oe)){if(xe>0){let pi=Bx(ue,xe);ue=pi.zoom,Ce*=pi.pan,Ie*=pi.pan}let hn=(pi,mi)=>pi+Ai(mi-pi)*(Ne||Oe);K=hn(K,Oe?-.61:0),q=hn(q,Oe?.67:0),ue=Ot(ue,Oe?1.05:E.zoom,Ne||Oe),Ce=Ot(Ce,Oe?0:E.panX,Ne||Oe),Ie=Ot(Ie,Oe?0:E.panY,Ne||Oe)}if(J>0){let hn=Ve(E.t/7);K=Ot(K,-1.29+.29*hn,J),q=Ot(q,1.351-.125*hn,J)}if(Oe>0){let hn=Math.sin(Math.PI*Oe);ue*=1-.23*hn,Ie+=innerHeight*.085*hn*Math.min(1,u.aspect)}E?.anchor&&(q=Ai(q)*(1-Ve((xe-.065)/.31)),K=Ai(K)*(1-Ve((xe-.08)/.41)));let Ps=Math.sin(K),di=Math.cos(K),ir=Math.cos(q),Co=Math.sin(q),Vi=new F(0,-.061,.12+.47*re),ha=me.head||0,Fp=dt==="knot"||dt==="screws"?0:dt==="staples"?-.68:dt==="japanese"?-.428:-.535;Vi.lerp(new F(-.039-.923*Ti+.158*ha,-.048*(1-Ti)+Fp*(Ti-ha)+1.342*ha,.087),Jt),Ye||Vi.lerp(new F(-.061,-.048,.087),Oe).multiplyScalar(1-Ne),J>0&&Vi.lerp(new F(-.992,-.82+1.09*Ve(E.t/7.9),.087),J);let Mc=.81+.18*Ve((E?.t||0)/7.9),Ul=nt?m.scale:x.scale;lt.value.copy(Ul),Vi.multiply(Ul),nt&&(Vi.z+=ae,Vi.x-=Ee.caseExtension*1.15*i.x,dt==="knot"&&(Vi.z+=.041*i.x*(Ti-ha)));let fa=Wn;if(Math.min(i.x,i.y)<.99){let hn=Ot(2.12,1.08,Jt)*i.x,pi=1.46*i.y,mi=0;for(let pn of[-hn,hn])for(let ut of[-pi,pi])for(let Un of[-.11*i.x,.12*i.x]){let Dt=Math.abs(pn*di+ut*Ps),Vn=Math.abs((-pn*Ps+ut*di)*ir+Co*Un);mi=Math.max(mi,(Ps*pn-di*ut)*Co+ir*Un+Math.max(Dt/(u.aspect*.89),Vn/Math.min(.86,ht))/Math.tan(u.fov*Math.PI/360))}let Tt=Math.max(2.55,mi),ke=Ve((1-Math.min(i.x,i.y))/.38);fa=Ot(Wn,Ot(Tt,Wn*Math.max(.47,i.x),Ti),ke)}nt||(Vi.x+=Ee.center*i.x*(1-Ne)),Vi.z+=(zt.lifted*.72-zt.shift*.39)*(1-Ne)*(1-Ti),fa*=Ot(zt.scale*(nt?1+.7*Ee.caseExtension:1),1,Ti);let da=Ot(Ot(fa,36,Ne),Math.max(Mc,.49/u.aspect)*Math.max(.47,i.x),J);O&&(O.visible=Xe&&da/ue<2.8),u.up.set(-Ps*ir,di*ir,Co),u.position.set(Ps*Co*da,-di*Co*da,ir*da).add(Vi),u.lookAt(Vi),u.zoom=ue/(1+Ee.extension*.52*(1-Jt)*(1-Ne));let pa=X?a.domElement.width:innerWidth,Nl=X?a.domElement.height:innerHeight;if(u.setViewOffset(pa,Nl,-Ce*pa/innerWidth,-Ie*Nl/innerHeight-(he&&!kt?18:0),pa,Nl),V.rig){let hn=V.rig;u.clearViewOffset(),u.position.fromArray(hn.p),u.up.fromArray(em(hn).up),u.lookAt(...hn.t),u.near=.035,u.zoom=Cx(hn,u.fov,u.aspect),Pt=hn}else if(u.near=.24,V.measure){let hn=u.position.toArray(),pi=Vi.toArray(),mi=new F(1,0,0).applyQuaternion(u.quaternion),Tt=em({p:hn,t:pi,r:0}),ke=Math.atan2(mi.dot(new F(...Tt.up)),mi.dot(new F(...Tt.right)))*180/Math.PI;Pt=Yl({p:hn,t:pi,r:ke,aspect:u.aspect,f:12*u.zoom/Math.tan(u.fov*Math.PI/360)})}let sr=V.rig?new F(...V.rig.t):Vi;if(V.optics?.lock){let{fx:hn,fy:pi}=V.optics;if(sr=new F((hn/100-.5)*(nt?2:4)*i.x,(.5-pi/100)*2.8*i.y,(nt?.18:.12)*i.x),!nt&&!xe){let mi=g.group.getObjectByName(hn<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:Tt,position:ke}=mi.geometry.attributes,pn=1/0,ut=0,Un=hn<50?hn/50:hn/50-1,Dt=1-pi/100;for(let Vn=0;Vn<Tt.count;Vn++){let wn=(Tt.getX(Vn)-Un)**2+(Tt.getY(Vn)-Dt)**2;wn<pn&&(pn=wn,ut=Vn)}sr.fromBufferAttribute(ke,ut),mi.localToWorld(sr)}u.clearViewOffset(),u.lookAt(sr)}sr=e_(u,sr,Q,{...V,target:Vi}),Q&&xe>0&&xe<1&&!E.anchor&&!Vt&&Q.frontToBack(u),At.copy(sr),u.updateProjectionMatrix(),te.visible=zt.visible&&u.position.z>te.position.z,ee.orient(te.visible),V.sampleOnly||c(l,u,sr,V)}};return Qe.resize(),Qe}function tM(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),p=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(u,d),m.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(f*c,d+_),g.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(m).connect(g).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function zC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,g=n[4*h+2]/255,x=n[4*h+3]/255,m=1-x+x*(.2126*f+.7152*d+.0722*g);t+=m,i+=m*m,s+=x*(Math.max(f,d,g)-Math.min(f,d,g));let p=h%e;p&&Math.abs(m-o[p-1])>.13&&r++,h>=e&&Math.abs(m-o[p])>.13&&r++,o[p]=m}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function nM(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(zC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function kC(n,e=Vr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Hh(o,e);a*c>i?r=o-1:s=o}return s}function rp(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var OC=()=>new Promise(n=>setTimeout(n,0));async function iM({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=Vr}){let c=cr(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=kC(n,a,u),f=0,d=0,g=performance.now(),x,m=()=>!x&&r();async function p(){performance.now()-g>20&&(g=performance.now(),await OC())}async function _(){for(;m()&&d<c.length;){let y=c[d++],M=new Map;for(let T of y){let S=Ma(t,T);M.has(S.ix)||M.set(S.ix,[]),M.get(S.ix).push({...S,p:T})}await Promise.all([...M].map(async([T,S])=>{let A;try{if({canvas:A}=await e.render(T,S[0].pair?h*2:h),!m())return;for(let{p:w,pair:b,right:C}of S)l[w-1]=i(A,b,C,h)}catch(w){x=w}finally{rp(A)}})),m()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!m())return;if(s?.vellum?.length){let y=l.slice();try{for(let M of s.vellum){if(!m())return;let T=await Gl(M,h,{split:t,total:n},s,y);try{l[M-1]=Sc(y[M-1],T,s)}finally{Object.values(T).forEach(rp)}await p()}}finally{for(let M of s.vellum)l[M-1]!==y[M-1]&&rp(y[M-1])}}return m()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(rp)}}function sM(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var op=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var rM=[12,24,25,30,60],m0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function oM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function ap(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function aM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function g0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var oh=n=>["fan","ring","table","archive"].includes(n),xr=n=>!!n&&(oh(n.kind)||ui.includes(n.kind)),BC=n=>["cover","spine","end","back"].includes(n),VC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},Qo=(n,e,t)=>n+(e-n)*t;function cM(n,e){let[t,i,s]=VC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=Ve(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function lM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=ar(n.reverse?1-o:o),c=wr(n.tracks?.book,a),l=wr(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,g=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:g,age:a*u}}function HC(n,e,t,i){let{index:s,scene:r,progress:o}=Xh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=lM(r,t[s],o),g=wr(r.tracks?.light,a,!1)*(1+f*.19),x=wr(r.tracks?.sound,o,!1),m=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:m,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),M=cM(r,u),T=r.join==="morph"&&xr(p)&&xr(r),S=T?Ve(c/.67):Ve(c*d/Math.min(d*.42,1.45)),A=r.still||(m&&(T||r.join==="glide")?lM(m,t[s-1],1):null),w=r.still?r.still.pose:A?cM(m,A.camera):null;if((r.join==="glide"||T)&&w){let te=w;for(let be of Object.keys(M)){let ee=M[be]-te[be];M[be]=te[be]+(be==="yaw"||be==="tilt"?Ai(ee):ee)*S}}M.zoom*=1+f*.036;let b=r.join==="fade"&&!r.loop&&!r.still?Ve(o*r.seconds/y):1,C=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?Ve((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},D=v==="open"?1-Ve((l-.11)/.78):v==="close"?Ve((l-.11)/.78):0,k=null,U=n.pages[r.page],H=U.first,ne=H,Y=null;if(v==="turn"&&n.rows.length>1){let te=p?n.pages[p.page].number>U.number:!1,be=U.number===1?-1:U.number===n.rows.length?1:te?-1:1;ne=n.rows[U.number-1-be][0];let ee=Math.min(.97,2.4/(r.speed/100)/d);Y=Ve((l-.5)/ee+.5)}if(xr(r)){let te=T?p.kind:v,be=O=>Qo(+(te===O),+(v===O),S),ee=n.pages[T?p.page:r.page].number,le={sequence:n,paired:!0,level:Qo(+oh(te),+oh(v),S),glass:0,fan:be("fan"),ring:be("ring"),spread:.59,crease:.08,pitch:.23,fanAt:Qo(ee,U.number,S),ringAt:Qo(ee,U.number,S),marks:new Map,hover:0,selected:H},B=ui.map(O=>Qo(+(O===(oh(te)?"archive":te)),+(O===(oh(v)?"archive":v)),S)),z=T?Qo(A?.age??0,a*d,Ve(c/.4)):a*d;k={t:h,age:z,branchTime:r.still?.start??t[s],clock:T?Qo(A?.clock??h,h,S):h,expanded:1,weights:B,travel:(T?Qo(A?.book??l,l,S):l)*7.8,zoom:M.zoom,panX:0,panY:0,rx:M.tilt,ry:M.yaw,desk:le,pointed:0,page:H,anchor:0}}let de=Ex(r.keys,u),ve={...r.grade,material:wr(r.tracks?.stock,a),cover:wr(r.tracks?.binding,a),environment:wr(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:g,volume:x,rig:de,pose:M,view:I,phase:a,lensTime:u,clock:h,grade:ve,closed:BC(v),binding:v==="open"||v==="close"?{shut:D,seam:0}:null,frame:k,opacity:Math.min(b,C),target:H,source:ne,turn:Y}}function ah(n,e){let t=Ux(n);return{times:t,duration:t.at(-1),evaluate:i=>HC(e,n,t,i)}}var ch=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function GC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=ch(t+f/48e3,n.duration,s),{scene:g,index:x,progress:m}=Xh(e.scenes,n.times,d),p=wr(g.tracks.sound,m,!1),_=g.kind==="turn",v=xr(g);for(let y=f;y<Math.min(o,f+240);y++){let M=ch(t+y/48e3,n.duration,s),T=M-n.times[x]-(_?.5*g.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let A=u/2147483648-1;h+=.44*(A-h);let w=S*((A-h)*(_?.16:.07)+(g.kind==="close"?.12*Math.sin(T*410):0)),b=c?Math.floor(M*i.sampleRate)%i.length:0;for(let C=0;C<2;C++)l[C][y]=Math.min(1,Math.max(-1,p*(w+(c?c[C][b]*e.volume/100:0))))}}return a}async function uM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:g,BufferTarget:x,CanvasSource:m,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!op.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,M]=e.split("x").map(Number),T=24,S=y*M>3e6?3e7:85e5,A=i==="webm",w=o.duration*(s?2:1),b=A?"vp9":"avc",C=A?"opus":"aac";if(!window.VideoEncoder||!await _(b,{width:y,height:M,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(A?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*w*(A?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(C,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+C.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let D;if(I&&a.media.music){let de=await fetch(c(a.media.music));if(!de.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");D=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await de.arrayBuffer())}h();let k=document.createElement("canvas");k.width=y,k.height=M;let U=k.getContext("2d",{alpha:A}),H=new f({format:A?new g:new d,target:new x}),ne=new m(k,{codec:b,bitrate:S,alpha:A?"keep":"discard",keyFrameInterval:2}),Y=I?new p({codec:C,bitrate:128e3}):null;H.addVideoTrack(ne,{frameRate:T}),Y&&H.addAudioTrack(Y),await H.start();try{let de=ap(w,T);for(let ve=0;ve<de;ve++)h(),Y&&ve%T===0&&await Y.add(GC(o,a,ve/T,D,s)),await l(ch(ve/T,o.duration,s),y,M,te=>{U.globalAlpha=1,A?U.clearRect(0,0,y,M):(U.fillStyle="#000",U.fillRect(0,0,y,M)),U.globalAlpha=te,U.drawImage(r,0,0,y,M)}),await ne.add(ve/T,1/T),ve%4===0&&(u({progress:Math.floor(ve*100/de)}),await new Promise(te=>setTimeout(te,0)));return h(),await H.finalize(),new Blob([H.target.buffer],{type:A?"video/webm":"video/mp4"})}catch(de){try{await H.cancel()}catch{}throw de}finally{k.width=k.height=1}}var WC=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],hM=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],cp=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function fM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!WC.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),cp(i.canvas);let h={};for(let[f,[d,g,x,m,p,_=0,v=0,y=0]]of hM.entries()){a(),i.render({open:s,spine:g,yaw:x,tilt:m,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let M=await cp(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await M.arrayBuffer()),o({progress:Math.round((f+1)*99/hM.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function XC(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((g,x)=>{if(g){o=g;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(aM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function dM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!rM.includes(a)||!op.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),g=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-g,m=ap(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=XC(o);try{for(let y=0;y<m;y++){r();let M=Math.min(x-1e-6,ch(y/a,x,l));await i(g+M,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await cp(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/m),step:"PNG \xB7 "+(y+1)+" / "+m})}return r(),v.finish()}finally{p.width=p.height=1}}var up=5,M0=2,lp=up+1,_0=new Mn(2,gn,up,M0),xM=_0.attributes.position,lh=new Yt(new Float64Array(xM.array.length),3),vM=[],b0=[];for(let n=0;n<_0.index.count;n+=3)vM.push(Array.from(_0.index.array.subarray(n,n+3)));for(let n=0;n<up;n++)for(let e of[0,M0*lp])b0.push([e+n,e+n+1]);for(let n=0;n<M0*lp;n+=lp)for(let e of[0,up])b0.push([e+n,e+n+lp]);function qC(n,e){let t=n.material.uniforms;tc(xM,lh,null,t),lh.applyMatrix4(n.matrixWorld),nc(lh,t.cloth.value);let i=Array.from({length:lh.count},(u,h)=>new F().fromBufferAttribute(lh,h)),s=new Ms().setFromPoints(i),r=new F(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var x0=new Wo,YC=new F,v0=new Qi;function pM(n,e){for(let[t,i]of b0){let s=n.points[t],r=n.points[i];x0.origin.copy(s),x0.direction.subVectors(r,s).normalize();for(let[o,a,c]of vM){let l=e.points[o],u=e.points[a],h=e.points[c];v0.setFromCoplanarPoints(l,u,h);let f=v0.distanceToPoint(s),d=v0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&x0.intersectTriangle(l,u,h,!1,YC))return!0}}return!1}function ZC(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>qC(i,t)))}function $C(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(pM(s,o)||pM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function mM(n,e){let t=63,i=0;for(let s of n){let r=JC.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var JC=new Zt,uh=new F,y0=new Et,gM=new Et;function*KC(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield uh.fromBufferAttribute(e,s),yield uh.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield uh.fromBufferAttribute(e,s*(t+1)),yield uh.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield uh.fromBufferAttribute(e,i)}}function yM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),y0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=ZC(e);for(let l of c)o(mM(l.points,y0),l.page);a=$C(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===hi||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(gM.multiplyMatrices(y0,l.matrixWorld),o(mM(KC(l),gM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function jC(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function w0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,g=f?m0:m0.filter(T=>T.ratio===oM(l));if(!g.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,m=h<0?0:h,p=t?g0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=m;T<(h<0?d:h+1);T++)for(let S of g0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],M=0;for(let{index:T,t:S,preview:A}of _){r();for(let{ratio:w,width:b,height:C}of g){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:w};await i(S,b,C,D=>{A&&y.push({...I,url:jC(e.canvas,D)});let k=yM(e.capture());(k.crop.length||k.out.length||k.collisions.length)&&v.push({...I,...k})},!A)}M++,s({progress:Math.floor(M*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+M+" / "+_.length}),M%2===0&&await new Promise(w=>setTimeout(w,0))}return{frames:y,issues:v,samples:M*g.length}}var cc=new F,vo=new Fn,S0=new F,QC=new Et,_M=()=>new Promise(n=>setTimeout(n,0)),eR=new F(1,1,1);function MM(n){let e=[],t=[],i=[],s=[],r=new Fn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,m)=>Math.abs(x-h[m%f])>1e-6)&&!(l&&u==="position"))continue;let g=f===4?so:oo;c.push(new g(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function tR(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(g){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let m=s.clone();if(l){let v=e.material.uniforms;tc(t.attributes.position,m,null,v),v.cloth.value.x>.001&&(m.applyMatrix4(e.matrixWorld),nc(m,v.cloth.value),m.applyMatrix4(QC.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>m.copyAt(y,x,v));else if(x.count===m.count)m.copyArray(x.array);else return;let p=(v,y)=>v.array.some((M,T)=>Math.abs(M-y.array[T])>1e-5);if(r.push(g),!p(m,s)){o.push(-1);return}if(c.length&&!p(m,c.at(-1))){o.push(c.length-1);return}let _=new Tn;_.setIndex(i.index),_.setAttribute("position",m),_.computeVertexNormals(),o.push(c.length),c.push(m),a.push(_.attributes.normal),_.dispose()}function d(g){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(m=>c.map((p,_)=>+(_===m)));g.push(new io(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function nR(n,e,t){let i=n.material.uniforms?.ink,s=new yn;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=MM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=Yd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(tR(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function iR(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(cc,vo,S0),vo.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,cc,vo,T0),o.sample(c,cc,vo,T0)),o.sample(e,cc,vo,S0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,cc,vo,S0),o.sample(e,cc,vo,T0));n.active=t}var T0=new F;function sR(n,e,t,i,s,r){let o=cc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new F(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),vo.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,vo,eR)}async function bM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new ls,g=new yn,x=new Qn(25,c/l,.001,100);g.name=f,g.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(g,x);let m=MM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ci(2,gn,$o,12,8,1),M=new Map,T=1536;try{for(let w=0;w<=v;w++){o();let b=h*w/v;await s(u+Math.min(b,h-1e-5),c,l,()=>{let{roots:C,mmPerUnit:I,camera:D,focusPoint:k,settings:U,prints:H}=t.capture(a);H&&(T=768);let ne=I*.001;g.scale.setScalar(ne),sR(m,D,k,ne,g.quaternion,b);let Y=new Set,de=H?8:16,ve=w===0||Math.floor(w*de/v)!==Math.floor((w-1)*de/v);for(let te of C)te.traverseVisible(be=>{if(!be.isMesh||be.isInstancedMesh||!be.geometry||!be.material.visible||be.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let ee=be.material.uniforms?.ink;if(be.material.isShaderMaterial&&!ee&&be.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let le=be.uuid+"-"+(be.material.map?.uuid||""),B=_.get(le);if(!B){let z;if(ee){let O=be.material.uniforms.joinSide.value||1,Z=U.design.build.corner*.0032;M.has(O)||M.set(O,Z?$d(y,O,Z,gn):y),z=M.get(O)}if(B=nR(be,U,z),!B)return;_.set(le,B),g.add(B.node)}Y.add(B)});for(let te of _.values())iR(te,b,Y.has(te),ve,h/v)},!0),w%3===0&&(r({progress:Math.floor(78*w/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(w+1)+" / "+(v+1)}),await _M())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");m.addTracks(p,!0);for(let{keys:w,bends:b}of _.values()){w.addTracks(p);for(let C of b)C.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await _M(),o();let S=new Nu(f,h,p),A=await new uo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!A.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([A],{type:"model/gltf-binary"})}finally{g.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...M.values()]))S.dispose();d.clear()}}var hh=(...n)=>Uint8Array.of(...n),A0=n=>[n&255,n>>>8&255],wM=n=>new TextEncoder().encode(n);function rR(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let g=0;g<3;g++)s[g][d]+=n[f+g];r[h]=d}let a=h=>{let f=0,d=[31,31,31],g=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>g[_]&&(g[_]=v)}}let x=g.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),m=Math.max(...x);return{values:h,count:f,shift:x.indexOf(m)*5,score:m*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:g,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>g&31)-(v>>g&31));let m=0,p=0;for(;p<f.length-1&&m<d*.5;)m+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let g of f)i[g]=h;for(let g=0;g<3;g++)l[h*3+g]=Math.round(f.reduce((x,m)=>x+s[g][m],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function oR(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,g=a.get(d);if(g!==void 0){c=g;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function aR(n,e){let t=[...A0(n),...A0(e)],i=[wM("GIF89a"),hh(...t,112,0,0,33,255,11),wM("NETSCAPE2.0"),hh(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=rR(r),l=oR(c);if(i.push(hh(33,249,4,4,...A0(o),0,0,44,0,0,0,0,...t,135),a,hh(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,hh(59)],{type:"image/gif"})}}}async function SM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let g=aR(a,c);try{for(let x=0;x<d;x++){o();let m=x/l;await s(m>i.duration?f-m:m,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),g.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),g.finish()}finally{u.width=u.height=1}}var wl=Vr,Ui=new Map,Gs=0,W=n=>document.getElementById(n),Si=n=>Array.from(document.querySelectorAll(n)),Lt=(n,e)=>W(n).onclick=e,cR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Eh(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+cR[n]+'"/></svg>'}Si("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Eh(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var fp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function lR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await fp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var He,tr=1,bp=()=>{},ii=(n,e,t)=>Math.min(t,Math.max(e,n)),xh=(n,e,t)=>n+(e-n)*t,uR=()=>innerWidth<680&&innerHeight>innerWidth,$e=null,Mt="studio",Wt=1,yh=null,An=!1,$t=1,at=1,wo=uR(),Xt=1,si=0,ri=0,ni=.31,oi=.54,St=!0,ms=!1,_h=!1,dp=0,Ut=null,oa="RB",_o=!0,Ws=0,ln=!1,TM,AM,Mh=new Map,kn=new Map,_l=n=>Mh.get(n)||{amount:0,upper:!1},_n=()=>Mt==="studio"||Mt==="orbit"||Mt==="spine",pp=()=>Mt==="read"&&wo,cn=n=>Do(An,n),xn=n=>Sr(An,n),Gn=n=>n>=1&&n<=$t,Rs=n=>Gn(n)?pp()?[n]:[xn(cn(n)),xn(cn(n)+1)]:[],P0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},nr=!1,Xs=!1,aa="spread",mh=null,Zi=()=>Mt==="orbit"&&(aa==="case"||aa==="seam");function mc(n){_o=!!n,mh=n?{yaw:ni,tilt:oi,ms:0}:null,W("circle").classList.toggle("on",_o),W("circle").setAttribute("aria-pressed",String(_o)),W("circle").title=_o?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function ua(n,e=!1){let t=Zi(),i=Yn?.binding||{shut:+t,seam:t?yr.seam:0,panX:si,panY:ri,yaw:ni,tilt:oi,zoom:Xt};aa=n,mc(!1),Yn=null,Xs=!1,Dl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...P0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(_c("[data-flight]","flight",n),e&&!_r&&i.shut!==+Zi()){let o={...r,shut:+Zi(),seam:s.seam||0};Yn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!_r?Yn={ms:0,duration:660,from:{...yr,panX:si,panY:ri,yaw:r.yaw-Ai(r.yaw-ni),tilt:r.tilt-Ai(r.tilt-oi),zoom:Xt},to:r}:(Zi()&&(yr={...s}),{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Xt}=r,W("zoom").textContent=Math.round(100*Xt)+"%");St=!0}var _r=matchMedia("(prefers-reduced-motion: reduce)").matches,pt=Vx(_r),$=Yx(_r),Zn=tM(),ie=null,Vs=null,ta=null,xl=0,ca=null,Cs=[0,0,0],gc={rx:0,ry:0,panX:0,panY:0,zoom:1},vn={...gc},na=null,qs=null,lc=0;function Ch(n){qs={from:{...vn},to:n,ms:0},UM(_r?380:0)}function UM(n){if(!qs)return;let{from:e,to:t}=qs,i=Ve((qs.ms+=n)/380);for(let s in vn)vn[s]=xh(e[s],t[s],i);i===1&&(qs=null),W("zoom").textContent=Math.round(100*vn.zoom)+"%",St=!0}var Rn=pt.tick(0),rs=null,$i=null,Sl=null,bh=0,yo=null;function Cl(){bh&&(St=!0),yo=null,bh=0}var gs=()=>!!$i||pt.active,zr=()=>gs()||pt.finale;function wp(){qs=null,Object.assign(vn,gc),W("zoom").textContent="100%",St=!0}function hR(){if(!$.active||!$.close||qs)return;let n=$.sequence.pages[$.close].side;J_(vn,innerWidth,innerHeight,n,n?$.crease:0,$.browsing,document.body.classList.contains("clean"))}function NM(n,e=innerWidth/2,t=innerHeight/2){qs=null;let i=ii(n,.42,7),s=i/vn.zoom;vn.panX=vn.panX*s+(e-innerWidth/2)*(1-s),vn.panY=vn.panY*s+(t-innerHeight/2)*(1-s),vn.zoom=i,W("zoom").textContent=Math.round(100*i)+"%",St=!0}function Dr(){let n=gs(),e=pt.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),W("formations").hidden=!n,W("showplay").hidden=!n||$.active||!!ca,Rl(),W("motion").disabled=!!$i||pt.goal!=="out",$i?W("motion").textContent=(rs?.count||0)+" / "+(rs?.length||cr($t,!1,An).length):W("motion").innerHTML=Eh(pt.moving?"pause":"play")+(pt.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=$i||($.active?$.layout:pt.target),i=t==="glass"?"table":t;W("spatial").value=mp.matches||Object.hasOwn(rr,i)?i:"",_c("[data-form]","form",i),n||(W("zoom").textContent=Math.round(100*Xt)+"%"),W("stage").style.opacity=Rn.dark?String(1-Rn.dark):"",St=!0}function L0(n=!1){Sl=null,Cl(),ie&&vc(),na=qs=null,xc(),$.reset(),Vs=null,xl=0,ta=null,ca=null,Pl(!1),$i=null,pt.reset(),Rn=pt.tick(0),n&&(rs=null,$e?.unmount()),Dr()}function Rh(){if(rs)return rs.ready;let n=rs={count:0,length:cr($t,!1,An).length};return n.ready=iM({total:$t,source:yh,split:An,fit:xp,ratio:wl,settings:He.settings,current:()=>rs===n,progress:(e,t)=>{n.count=e,$i&&(W("motion").textContent=e+" / "+t),ie?.loading&&(W("time40").textContent=e+" / "+t)}}).then(e=>!e||rs!==n?!1:(n.sequence=Ec(e.rows),He.preview&&(n.proofs=e.images),$e.mount(e.rows,e.images,Array.from({length:$t+1},(t,i)=>qx(i,$t,An)),t=>Ui.get(t)),!0)).catch(e=>(rs===n&&(rs=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function D0(n=!1){return!$e||!_n()||ln||Ut||Ni.active()?!1:(ms&&Lr.resume(),Mr(!1),q0(),$s("tweak"),$s("help"),Mt!=="orbit"&&Uh("orbit"),Pp(),mc(!1),Zi()&&ua("spread",n),Mo(""),Xs=!1,Dl(),!0)}async function kr(n=pt.target,e=null){if(ie||$.active&&n===$.layout||!$.active&&!$i&&pt.goal==="out"&&n===pt.target||(xc(),!D0(!0)))return;Sl=null,Cl();let t=ia();$.leave(),Vs=null,ca=na=null,$i=n,pt.active?Ch(e?.view||gc):wp(),Dr();let i=await Rh();$i!==n||Mt!=="orbit"||($i=null,i?($.sequence=rs.sequence,$l(n)?($.enter(n,t,$t),Il($.selected),Mo(Zh(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),pt.show("archive")):(pt.show(n,e),Mo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Yn?.binding?Yn.release=!0:Zn.play("sweep",-.18)):Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Rn=pt.tick(0),Dr(),On(!0))}function So(n=!1,e=!1){ie||!zr()&&!n||(xc(),D0()&&(Cl(),Sl=null,$.active&&($.selected===Eo(at)&&(ca={...$,marks:new Map([...$.marks].map(([t,i])=>[t,{...i}]))}),$.leave(),Vs=null,na=null),(vn.zoom!==1||vn.panX||vn.panY||qs)&&Ch({...gc,rx:vn.rx,ry:vn.ry}),$i=null,pt.gather(n,e),pt.active||(ca=null,$.reset()),Zn.play(pt.active?"sweep":"seam",.24),Rn=pt.tick(0),Dr(),On(!0)))}function Sp(n=!1,e=!1){$.active||$.selected&&pt.goal==="out"&&!$i?Ap(n,e):So(n,e)}function U0(){Sp(pt.goal!=="closed")}function fR(){$i||pt.goal==="out"?Sp():kr()}function N0(n){let e=ui.indexOf($i||pt.target);kr(ui[(e+n+ui.length)%ui.length])}function dR(n){if(UM(n),hR(),Yn?.binding)return;if(yo&&pt.goal==="out"&&!$.active&&!Yi&&Rn.expanded===1&&(yo.ms+=n,yo.ms>=42)){yo.ms=0;let s=Eo($e.leafAt(yo.x,yo.y)?.page||0);bh!==s&&(bh=s,St=!0),wi.style.cursor=s?"pointer":"grab"}if($.step(n)&&(St=!0),Yi?.seeking||$.active&&Rn.expanded===1&&Rn.weights[0]===1||!pt.running)return;let e=pt.active,t=pt.finale,i=Rn.shut;Rn=pt.tick(n),!pt.active&&e&&(ca=null,$.reset()),i<.96&&Rn.shut>=.96&&Zn.play("shut"),W("stage").style.opacity=Rn.dark?String(1-Rn.dark):"",(e!==pt.active||t!==pt.finale)&&Dr(),St=!0}function EM(n){if(gh()){if(pt.goal==="closed"){So();return}vr(n)}}function gh(){return!ie&&!Bi&&W("thumbs").hidden&&!W("linkSheet").open&&!document.hidden}Lt("scatter",()=>kr());Lt("gather",()=>Sp());Lt("backForm",()=>N0(-1));Lt("nextForm",()=>N0(1));Lt("curtain",U0);Lt("motion",()=>{ms&&Lr.resume(),pt.pause(),Dr()});var F0;addEventListener("pointermove",n=>{F0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>F0=null);var mp=matchMedia("(max-width: 620px)");function FM(){let n=W("spatial");if(n.length=1,W("formations").classList.toggle("compact",mp.matches),mp.matches)for(let e of Si("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(rr))n.add(new Option(t,e))}FM();mp.addEventListener("change",()=>{FM(),Dr()});W("spatial").onchange=n=>kr(n.target.value);Si("[data-form]").forEach(n=>n.onclick=()=>kr(n.dataset.form));var Eo=n=>$.sequence?.pages[n]?.first??n,ia=()=>$.selected&&($.active||pt.goal==="out"&&!ie)?$.selected:at,Tp=()=>$.active&&Rn.expanded===1&&Rn.weights[0]===1&&$.level>.96;function xc(){lc&&lc===Ws&&(Ws++,ln=!1),lc=0}function Rl(){let n=$.active,e=$.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",$.browsing),document.body.classList.toggle("glassDesk",n&&$.lit),W("shapeTune").hidden=W("browseScrub").hidden=!$.browsing,W("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=$.sequence.pages[e];if($.browsing){let a=$.layout==="ring";W("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",Zs("shapeAmount",Math.round((a?$.incline:$.aperture)*100)),W("browseScrub").max=$.count,Zs("browseScrub",t),W("browseScrub").disabled=$.count===1,W("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+$.count)}W("tidy").title=$.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",W("lightBox").classList.toggle("on",$.lit),W("lightBox").setAttribute("aria-pressed",String($.lit)),W("examine").textContent=($.close?"\u2212 ":"+ ")+i,W("examine").title=($.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,W("leafPrev").disabled=$.count<2||t<=1&&$.layout!=="ring",W("leafNext").disabled=$.count<2||t>=$.count&&$.layout!=="ring";let r=W("turnLeaf"),o=!!s&&$.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),W("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])W(a).setAttribute("aria-label",W(a).title);St=!0}var CM;function Il(n){!Gn(n)||!$.active||(n=Eo(n),n!==$.selected&&xc(),$.select(n),Rl(),On(!0),clearTimeout(CM),$.browsing?CM=setTimeout(()=>{$.active&&$.selected===n&&!ln&&RM(n)},85):RM(n))}function RM(n){let e=i=>$.sequence.rows[$.sequence.pages[i].number-1],t=new Set([1,...e(n),...Rs(at),...Rs(Nr(1)),...Rs(Nr(-1))]);for(let[i,s]of $.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of kn.keys())t.has(i)||pc(i);Promise.all(e(n).map(i=>Is(i))).then(()=>{St=!0}).catch(()=>{$.active&&$.selected===n&&Ji("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Pr(n=$.selected){if(!$.active)return;Mo(""),n=Eo(n),xc();let e=$.close===n;if(e&&Sl){let t=Sl;kr(t.key,t);return}!e&&n!==$.selected&&Il(n),$.close||(na={...vn}),$.close=e?0:n,$.held=$.hover=0,Ch(e&&na?na:gc),e&&(na=null),Rl(),Zn.play(e?"land":"lift")}function zM(){!$.active||!$.sequence.pages[$.selected].side||(xc(),$.flip(),Rl(),On(!0),Zn.play("fold",.22))}async function Ap(n=!1,e=!1){if(!$.selected||ln||pt.goal!=="out")return;if(ia()<tr)return qn({mode:"spine",page:tr,focus:"case",look:Wt});let t=ia(),i=lc=++Ws;ln=!0,ra++;try{let s=new Set(Rs(t).filter(Gn)),r=cn(t);for(let o of[r,r+1])if(_l(xn(o)).amount)for(let a of[1,2])s.add(xn(o+(o===r?-a:a)));if(await Promise.all([...s].map(Is)),i!==Ws||ia()!==t||pt.goal!=="out")return;(t!==at||Math.cos(oi)<0)&&ua("spread"),at=t,lc=0,ln=!1,Lh(),So(n,e)}catch{i===Ws&&Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{lc===i&&(lc=0),i===Ws&&(ln=!1)}}function kM(n,e){if(!Tp()||$.close||ln||qs)return null;let t=$e.leafAt(n,e);if(!t)return null;if($.browsing)return BM(n,e,t.page);Il(t.page);let i=Eo(t.page),s=$.leaf(i);return $.held=i,Zn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*vn.zoom/15.96,cx:t.x,cy:t.y}}function OM(n,e,t){if(n.browse){pR(n,e,t);return}let i=$.leaf(n.p),s=ii(e-n.x,12-n.cx,innerWidth-12-n.cx),r=ii(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,St=!0}function wh(){$.held&&Zn.play("land",0,.52),Vs=null,$.preview=null,$.held=$.scrubbing=0,St=!0}function BM(n,e,t=0){return $.hover=0,t=Eo(t),{browse:!0,x:n,y:e,p:t||$.selected,hit:t,origin:$.index,pitch:ii(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function pR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=$.count;$.scrubbing=$.layout==="ring"?((r-1)%o+o)%o+1:ii(r,1,o),Ur(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,wi.style.cursor="grabbing",St=!0}else if(n.axis==="y"){!$.close&&n.hit&&$.selected!==n.hit&&Il(n.hit);let r=ii(innerHeight*.155,72,148);$.preview=ii(($.close?1:0)-s/r,0,1),$.held=s<-8&&!$.close?$.selected:0,St=!0}}function mR(n,e,t){let i=n.leaf;if($.preview=null,$.scrubbing=$.hover=$.held=0,t){Ur(i.origin);return}if(!n.moved)$.close||i.hit===$.selected?Pr():i.hit&&Il(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?ii(s*76/i.pitch,-3,3):0;Ur(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;($.close?s>32:s<-32)&&Pr()}St=!0}async function gR(n){if(!Gn(n)||$.active||pt.goal!=="out"||ie)return;let e={key:pt.target,clock:Rn.clock,age:Rn.age,travel:Rn.travel,moving:pt.moving,view:{...vn}};$.select(n),await kr("fan"),$.active&&$.layout==="fan"&&$.selected===Eo(n)&&!$.close&&(Sl=e,Pr(n))}function Ur(n){if(!$.active)return;let e=Gx(n,$.count,$.layout==="ring");e!==$.index&&Il($.sequence.rows[e-1][0])}Lt("leafNext",()=>Ur($.index+1));Lt("leafPrev",()=>Ur($.index-1));W("browseScrub").oninput=()=>Ur(yc("browseScrub"));W("shapeAmount").oninput=()=>{let n=fi("shapeAmount");$.layout==="ring"?$.incline=n:$.aperture=n,Zs("shapeAmount"),St=!0};Lt("lightBox",()=>{$.lit=!$.lit,Rl(),On(!0)});Lt("examine",()=>Pr());Lt("turnLeaf",zM);Lt("toSpread",()=>Ap());Lt("tidy",()=>{xc(),na=null,Ch(gc),$.browsing?($.close=$.hover=$.held=0,$.folded=!1,$.layout==="ring"?$.incline=.6:$.aperture=.68):$.clear(),Rl(),On(!0)});Lt("fpTable",()=>qn({mode:"orbit",page:Ni.page,angle:"table",look:Wt}));function Pl(n){W("lightMenu").hidden=!n,W("rigs").setAttribute("aria-expanded",String(n))}Lt("rigs",()=>Pl(W("lightMenu").hidden));Si("[data-set]").forEach(n=>n.onclick=()=>{la(+n.dataset.set,!1),Pl(!1),On()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Pl(!1)});function VM(){for(let n of Si(".sound"))n.innerHTML=Eh(Zn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(Zn.active)),n.title=(Zn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await Zn.toggle(),VM(),fc(!0)}catch{Ji("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}VM();var ps;async function xR(n={}){if(!He.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ps){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}i0();let t=ps={cancel:!1},i=He.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Gs,d=at,g=new Set(kn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function m(){if(t.cancel||c&&ie!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!$e)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;Bi||ln||c?.loading||$i;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!_n()||!$e||Ni.active()||Ut)&&await qn({mode:"studio",page:at,look:Wt},!0),await Np(),m(),c=ie,c&&(h=!c.paused,c.paused=!0,fc(!1)),await p(),m(),d=at,f=Gs,!a){if(await $e.ready(c?.shot?.s.light??Wt),m(),["glb","usdz","ar"].includes(s)){uc();let I=$e.model(He.trim?.h||297);if(s==="ar"){$y(I,Ji),e({done:!0});return}let D=await Zy(I,s);m(),e({blob:D,format:s});return}if(r){let D=await w0(n,$e,null,async(k,U,H,ne)=>{m(),l=!0,$e.output(U,H),uc(),ne(c?.shot?.opacity??1)},e,m);m(),e({report:D,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await fp("viewer/zip.js");let I=at===1&&$t>1?2:at;await Promise.all(sa({source:I,target:I}).map(Is)),m(),u=at,at=I,In(null)}l=!0;let C=await fM(n,$e,fi("open"),uc,e,m,window.fflate?.zipSync);m(),e({blob:C,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await fp("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await fp("viewer/zip.js"),i.scenes.some(xr)&&!await Rh())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");m(),++ra;let _=ah(i.scenes,Ec(cr($t,!1,An))),v=-1,y=0,M=0,T=0,S=C=>e({...C,progress:T+Math.floor(C.progress*(100-T)/100)}),A=s==="webm"||s==="sequence"&&n.alpha;async function w(C,I,D,k,U=!1){m();let H=_.evaluate(C);if(v!==H.index){let ne=sa(H);for(let Y of kn.keys())!g.has(Y)&&!ne.includes(Y)&&pc(Y);$e.light(H.s.light,1.05),await Promise.all([$e.ready(H.s.light),...ne.map(Is)]),m(),v=H.index}(y!==I||M!==D)&&($e.output(I,D,A),l=!0,y=I,M=D);try{U||$e.step(1e3/(s==="gif"?12:n.fps||24)),Sh(H),z0(H,C,null,U),k(H.opacity,H)}finally{at=d,Gs=f}}if(r||o&&n.check){let C=await w0(n,$e,_,w,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),m);if(m(),r){e({report:C,done:!0});return}T=10,e({report:C,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let C=await dM(n,$e.canvas,_,w,S,m,window.fflate);m(),e({parts:C,format:s});return}let b=s==="animated"?await bM(n,$e,_,w,S,m,He.trim?.h||297):s==="gif"?await SM(n,$e.canvas,_,w,S,m):await uM(window.SdvigCodec,n,$e.canvas,_,i,He.artwork,w,S,m);m(),e({blob:b,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&$e?.output(),ps=null,$e){if((u||a)&&(!t.cancel||t.userCancel)){at=u||d,Gs=f,$e.light(ie?.shot?.s.light??Wt,ie?.shot?1.05:fi("exposure")),ie?.shot?Sh(ie.shot):In();for(let _ of kn.keys())!g.has(_)&&!Rs(at).includes(_)&&_!==1&&pc(_)}h&&ie===c&&(c.paused=!1,fc(!0))}St=!0}}function HM(){if(ps||!He?.preview)return;let n=ie?.shot?.index||0,e=ie?.shot&&ie.paused&&!ie.loading&&!ie.editing?ii((ie.t-ie.custom.times[n])/ie.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!ie,paused:!!ie?.paused,ended:!!ie&&ie.t>=ie.duration,index:n,at:e}},location.origin)}function fc(n=!1){let e=ie;if(!e?.custom)return;let t=He.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!Zn.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{ie===e&&Zn.active&&!e.paused&&Ji("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>fc(!0));async function IM(n,e=0){if(n==="stop"){ie&&Tl();return}if(n==="pause"){ie&&W("pause40").click();return}ie&&vc(),(Mt!=="orbit"||!$e||Ni.active())&&await qn({mode:"orbit",page:at,look:Wt,angle:"spread"},!0),$e&&await Ep(e,n==="cue")}function sa(n){let e=new Set([1,...Xr(n.source,$t,An),...Xr(n.target,$t,An)]);for(let t of[...e]){if(!Ui.get(t))continue;let s=cn(t),r=xn(s)===t,o=xn(s+(r?-2:3));Gn(o)&&e.add(o)}return[...e]}function Sh({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(cn(n),cn(e)),s=Math.max(cn(n),cn(e)),r=e>n?1:-1;t<=0?(at=n,In()):t>=1?(at=e,In()):(at=n,In({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else at=e,In(null)}function Th(n,e=!1){let t=ie;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?sa(i):[];if(s&&o.some(u=>!kn.get(u)?.map)){let u=++t.request;t.loading=!0,bo(),Promise.all(o.map(Is)).then(()=>{ie!==t||u!==t.request||(t.loading=!1,Th(n,!1),bo())}).catch(()=>{ie===t&&(Tl(),Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*He.settings.design.volume/100)),s){$e.light(a.light,1.05),at=c;let u=t.custom.times[i.index+1],h=new Set([...o,...sa({source:t.before.page,target:t.before.page})]),f=u<t.duration?sa(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of kn.keys())h.has(d)||pc(d);for(let d of f)Is(d).catch(()=>{});e&&He.settings.design.fx&&Zn.play(xr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),In(),bp(c)}l!=null&&(Sh(i),e&&He.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&Zn.play("lift",Math.sign(c-i.source)*.48,i.volume)),W("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?bo():Zs("clock40",n),(!e||s)&&fc(!0),t.music&&He.preview&&!ps&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),St=!0}function z0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;$e.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:fi("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:bl,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:fi("flexLeaf")}:null})}function GM(){let n=ie.editing,{index:e,s:t}=ie.shot;if(z0(ie.shot,ie.t,n),n&&(!n.reply||!ie.paused||n.report)){let i=(ie.t-ie.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:$e.eye(),paused:ie.paused},location.origin),n.reply=!0,n.report=!1}}async function WM(n){if(!He.preview||!Number.isInteger(n?.index)||!He.settings.design.scenes[n.index])return;if(n.action==="start"){ie&&vc(),(Mt!=="orbit"||!$e||Ni.active())&&await qn({mode:"orbit",page:at,look:Wt,angle:"spread"},!0),$e&&await Ep(n.index,!0,{index:n.index,at:n.at||0});return}let e=ie?.editing;if(!e||e.index!==n.index||ie.loading)return;if(n.action==="hand"){ie.paused||(ie.paused=!0,bo()),e.manual=Yl(n.pose),St=!0;return}e.manual=null,e.report=!0;let{times:t}=ie.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(ie.t>=s-1e-4&&Th(i),ie.paused=!ie.paused,bo(),St=!0):(ie.paused=!0,Th(i+ii(n.at,0,1)*(s-i)))}function bo(){W("clock40").max=ie.duration,ie.editing&&(ie.editing.report=!0,W("direct").hidden=!0),HM(),fc(),W("pause40").innerHTML=Eh(ie.paused?"play":"pause"),W("pause40").title=ie.t===ie.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":ie.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",W("pause40").setAttribute("aria-label",W("pause40").title),W("direct").classList.toggle("retain",ie.paused||ie.loading);let n=e=>ie.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");W("time40").textContent=(ie.loading?"\u2026":n(ie.t))+" / "+n(ie.duration),Zs("clock40",ie.t)}var R0;function XM(){ie&&(W("direct").classList.add("awake"),clearTimeout(R0),R0=setTimeout(()=>W("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",XM);window.addEventListener("pointerdown",XM);function vc(){clearTimeout(R0),W("direct").classList.remove("awake");let n=ie.before;ie.music&&(ie.music.pause(),ie.music.removeAttribute("src"),ie.music.load()),ie.custom&&(at=n.page,In(),Cp()),ie=null,Rp(),HM(),W("direct").hidden=!0,document.body.classList.remove("screening"),n&&Mt==="orbit"&&(ua(n.angleKey),{yaw:ni,tilt:oi,zoom:Xt,panX:si,panY:ri,view:yr,rotateMode:Xs}=n,mc(n.flight),Dl(),W("zoom").textContent=Math.round(100*Xt)+"%"),W("stage").style.opacity="",$e?.light(Wt,fi("exposure")),St=!0}async function Ep(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:at,angleKey:aa,yaw:ni,tilt:oi,zoom:Xt,panX:si,panY:ri,view:{...yr},flight:_o,rotateMode:Xs};if(ie||!D0())return;document.body.classList.contains("clean")&&Ao(),L0(),ua("spread"),wp();let s=He.settings.design,r=s.scenes.length?ah(s.scenes,Ec(cr($t,!1,An))):null;++ra;let o=ie={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(He.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{ie===o&&fc(!0)}}document.body.classList.add("screening"),W("direct").hidden=!1,bo(),W("stage").style.opacity="0",On(!0);let a=r&&!(t?xr(s.scenes[n]):s.scenes.some(xr))||await Rh();if(ie===o){if(!a){vc(),On(!0),Ji("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;dc(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}$e.light(5,1.08),dc(0),Zn.play("seam",-.5)}}function dc(n,e=!1){if(!ie)return;if(ie.custom)return Th(ii(n,0,ie.duration),e);let t=ie.t,i=ie.t=ii(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&Zn.play(r,o);ie.frame=$x(i,at,rs.sequence),W("stage").style.opacity=String(1-ie.frame.dark),i===40&&(ie.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?bo():Zs("clock40",i),St=!0}function gp(n){if(!ie||ie.loading)return;let e=ie.custom?.times||Zx;dc(n<0?e.filter(t=>t<ie.t-.2).at(-1)||0:e.find(t=>t>ie.t+.01)??ie.duration)}function Tl(){ie&&(vc(),Dr(),On(!0),W("play40").focus())}Lt("play40",Ep);Lt("exit40",Tl);Lt("pause40",()=>{!ie||ie.loading||(ie.t>=ie.duration&&dc(0),ie.paused=!ie.paused,bo())});Lt("prevCue",()=>gp(-1));Lt("nextCue",()=>gp(1));W("clock40").oninput=()=>{ie&&!ie.loading&&dc(yc("clock40"))};var yr={...P0.case},xs="case",Yn=null;function k0(n,e=!0){xs=n,Ph();let t={head:0,...P0[n]};if(n==="seam"&&["knot","singer","staples"].includes(He.settings.bindingType)&&(t.zoom=He.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),_c("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-ni),Math.cos(t.yaw-ni));Yn={ms:0,from:{head:0,...yr,yaw:t.yaw-i,tilt:oi,panX:si,panY:ri,zoom:Xt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Yn=null,yr={...t},ni=t.yaw,oi=t.tilt,Xt=t.zoom||1,si=ri=0,W("zoom").textContent=Math.round(Xt*100)+"%";St=!0}var Nr=n=>{let e=pp()?at+n:Xp(An,at,n);return e>=tr?e:0},yc=n=>Number(W(n).value),fi=n=>yc(n)/100;function Ji(n,e=3100){clearTimeout(TM),W("notice").textContent=n,W("notice").hidden=!1,TM=setTimeout(()=>W("notice").hidden=!0,e)}function Mo(n){clearTimeout(AM),W("caption").textContent=n,AM=setTimeout(()=>W("caption").textContent="",6200)}function Zs(n,e){let t=W(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function _c(n,e,t){Si(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function qM(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function xp(n,e,t,i=1400){let{w:s,h:r}=Hh(i,wl),o=qM(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function vp(n,e){let t=Ui.get(e),i=cn(e),s=xn(i)===e,r=t?.shape==="svg"&&t.stencil?$e?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>$e?.extras.ready).then(()=>{kn.get(e)===n&&Ui.get(e)?.stencil===t.stencil&&$e?.extras.file(t.stencil)&&(vp(n,e),_n()&&In(),St=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=Kd(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function YM(n,e){let t=s=>{let r=new zn(s);return r.userData.page=e,r.colorSpace=Pn,r.anisotropy=Math.min(16,$e.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=He.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),vp(n,e)}function Is(n){if(!Gn(n))return Promise.resolve();if(kn.has(n))return kn.get(n).load;let e={};return kn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=Ma(An,n),r=navigator.deviceMemory<=4||innerWidth<=760&&$t>50,{canvas:o}=await yh.render(t,r?i?2048:1440:i?3024:2048);try{if(kn.get(n)!==e)return;e.image=He.demo&&!i&&(!r||o.width<=1200)?o:xp(o,i,s,r?He.demo?1200:960:1400)}finally{e.image!==o&&(o.width=o.height=1)}let a=He.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await Gl(n,e.print.width,{source:yh,fit:xp,total:$t,split:An},a),kn.get(n)!==e)return;e.film=qM(e.print.width,e.print.height),e.image=Sc(e.print,e.proofs,He.settings,void 0,e.film)}return $e&&!e.map&&YM(e,n),e})().catch(t=>{throw kn.get(n)===e&&kn.delete(n),t}),e.load}function pc(n){let e=kn.get(n);kn.delete(n),e&&O0(e)}function O0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function vR(){B0();let n=An?.rows?at:cn(at);for(let e of kn.keys())e!==1&&(e<n-3||e>n+4)&&pc(e)}var ra=0;async function Cp(){let n=cn(at),e=++ra;for(let t of[n+2,n+3,n-1,n-2].map(xn)){if(e!==ra||ln||Ut)return;try{await Is(t),e===ra&&!Ut&&_n()&&In()}catch{}}}var Ml=new Map;function yR(n){let e=kn.get(n);kn.delete(n),e?.map&&(Ml.has(n)&&O0(Ml.get(n)),Ml.set(n,e))}function B0(){for(let n of Ml.values())O0(n);Ml.clear()}function bl(n){return kn.get(n)?.map||Ml.get(n)?.map||null}function In(n=Ut){if(!$e)return;n?.held&&n.progress===0&&(n=null),(n||ie||Gs&&cn(at)!==cn(Gs))&&(Gs=0);let e=cn(at),t=n?n.left:e,i=n?n.right:e+1,s=y=>bl(xn(y)),r=_l(xn(t)),o=_l(xn(i)),a=_l(xn(n&&(n.pos<.5?n.front:n.back))),c=n?Ve((1-n.pos)/.28):1,l=n?Ve(n.pos/.28):1,u=y=>ii((cn(y)-(An===!0?1:0))/(An?.slots?.length||2*Math.ceil($t/2)),0,1),h=He.settings.design,f=Ui.get(xn(t)),d=Ui.get(xn(i)),g=n&&(Ui.get(xn(n.front))||Ui.get(xn(n.back))),x=h.ribbon?cn(h.ribbon):-10,m=x===e,p=n&&x===cn(n.target),_=n?m?1-Ve(n.progress/.5):p?Ve((n.progress-.5)/.5):0:+m,v=[];if(n&&n.back-n.front>1)for(let y=n.front+2;y<n.back&&v.length<3;y+=2)v.push({front:s(y),back:s(y+1),spec:Ui.get(xn(y))||Ui.get(xn(y+1))});$e.update({batch:v,leftLeaf:f,rightLeaf:d,turnLeaf:g,turning:!!n,page:at,firstSpread:!n&&cn(at)===cn(1)&&(!xn(t)||Gs===1),lastSpread:!n&&cn(at)===cn($t)&&(!xn(i)||Gs===$t),ribbonHere:m,ribbonExposure:_,ribbonSide:m||p?xn(x)===h.ribbon?-1:1:x<e?-1:1,cover:bl(1)?.userData.cover||bl(1),binding:Mt==="spine"||Zi(),left:s(t),right:s(i),front:s(n?.front),back:s(v.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*c,foldR:o.amount*l,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:fi("translucency"),open:fi("open"),curve:fi("curve"),flexLeaf:fi("flexLeaf"),fraction:n?xh(u(at),u(n.target),He.demo&&n.back-n.front===1?Math.round(n.progress):n.progress):u(at)}),St=!0}function ZM(){let n=W("flat").firstElementChild;n.replaceChildren();let e=Rs(at).filter(Gn),t=e.length===1;W("flat").classList.toggle("one",t);for(let i of e){let s=kn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}He.contents?.(n,e,wo),St=!0}function uc(){if(_n()&&ie?.shot)return GM();if(_n()){let n=Mt==="orbit"&&(ie||zr())?{...Rn,...vn,cursor:F0,desk:ca||$,anchor:ca?.selected,hd:bl,...ie?.frame,pointed:ie?0:bh,page:xn(cn(at))||at-1,flex:fi("flexLeaf"),hinge:.47*fi("open")}:null;$e.render({yaw:ni,tilt:oi,zoom:Xt,panX:si,panY:ri,wind:Cs,open:fi("open"),orbit:Mt==="orbit",spine:Mt==="spine"||Zi(),bindingTravel:Mt==="orbit"&&!ie?Yn?.binding:null,view:yr,show:n}),El?.update();return}if(Mt==="read"){let n=W("flat").firstElementChild,e=wl*(Rs(at).filter(Gn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+si+"px,"+ri+"px) scale("+Xt+")"}}function Ih(){return xn(cn(at)+(oa[0]==="R"?1:0))}function Ll(){let n=Ih(),e=_l(n);Zs("fold",e.upper===(oa[1]==="T")?Math.round(e.amount*100):0),W("fold").disabled=!Gn(n),_c("[data-corner]","corner",oa)}function Ph(){if(!He)return;let n=He.settings.design,e=Mt==="spine"||Zi();W("rear").hidden=Mt!=="spine"||!n.media.back,W("rear").textContent=xs==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",W("inside").hidden=e||!_n()||!(n.media.frontEnd&&cn(at)===cn(1)||n.media.rearEnd&&cn(at)===cn($t)),W("inside").textContent=Gs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",W("sleeve").hidden=!e||!n.build.box,W("sleeve").textContent=$e?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",W("unwrap").hidden=!e||!n.media.jacket,W("unwrap").textContent=$e?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",W("bookmark").hidden=!n.ribbon||!_n();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=xn(cn(at)+t),r=Ui.get(s),o=W(i);o.hidden=e||!_n()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}W("bookDetails").hidden=zr()||ie||![...W("bookDetails").children].some(t=>!t.hidden)}Lt("rear",()=>{k0(xs==="back"?"case":"back"),On()});Lt("inside",()=>{Gs=Gs?0:cn(at)===cn(1)&&He.settings.design.media.frontEnd?1:$t,In(),Ph()});Lt("sleeve",()=>{W("sleeve").textContent=$e.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Lt("unwrap",()=>{W("unwrap").textContent=$e.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Lt("bookmark",()=>qn({mode:"studio",page:He.settings.design.ribbon,one:!1,look:Wt},!0));for(let n of["panelLeft","panelRight"])Lt(n,()=>$e.extras.wing(Ui.get(+W(n).dataset.page)?.page));function Rp(){Ph();let n=Rs(at).filter(Gn);W("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+$t+"</small>",W("prev").disabled=!Gn(Nr(-1)),W("next").disabled=!Gn(Nr(1)),W("play").disabled=W("prev").disabled&&W("next").disabled,W("scrub").min=W("goto").min=tr,W("scrub").max=W("goto").max=$t,Zs("scrub",at),W("layout").hidden=Mt!=="read",W("physical").hidden=!_n(),W("zoom").textContent=Math.round(100*Xt)+"%",_c("[data-view]","view",wo?"one":"pair"),Gn(Ih())||(oa=Gn(xn(cn(at)))?"LB":"RB"),Ll()}function Lh(){Ut=null,dp=0,vR(),Rp(),Mt==="read"?ZM():_n()&&(In(),bl(1)||Is(1).then(()=>In()).catch(()=>Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),St=!0,Cp(),On(_h)}function Mr(n){_h=n,dp=0,W("play").innerHTML=Eh(n?"pause":"play"),W("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",W("play").setAttribute("aria-label",W("play").title)}function Dl(){for(let[n,e]of[["topView",nr],["rotateView",Xs]])W(n).classList.toggle("on",e),W(n).setAttribute("aria-pressed",e)}function Dh(){if(gs()){wp();return}if(Yn=null,Xs=!1,Dl(),Mt==="spine"){k0(xs,!1);return}if(Mt==="orbit"){ua(aa);return}si=ri=0,Xt=1;let n=ml[Wt]||ml[1];oi=nr?0:n.tilt,ni=nr?0:n.yaw,W("zoom").textContent="100%",_o=!0,St=!0}function $M(){if(Mt!=="studio"||ln||Ut)return;let n={yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Xt};if(nr=!nr,Dh(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=ni-n.yaw;n.yaw=ni-Math.atan2(Math.sin(e),Math.cos(e)),Yn={ms:0,duration:460,from:n,to:{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Xt}}}On()}function Ip(){Uh("studio",!1,xs==="top")}function Pp(){Yn&&((Mt==="studio"||Mt==="orbit"||Mt==="spine"&&xs==="top")&&((Mt==="spine"||Zi())&&(yr={...Yn.to}),{yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Xt}=Yn.to,W("zoom").textContent=Math.round(Xt*100)+"%",Yn=null,uc()),Yn=null)}function To(n,e=innerWidth/2,t=innerHeight/2){if(gs()){NM(vn.zoom*n/Xt,e,t);return}if(Yn){let r=n/Xt;Pp(),n=Xt*r}Mt==="orbit"&&mc(!1);let i=ii(n,.55,Mt==="orbit"||Mt==="spine"?12:6),s=i/Xt;si=si*s+(e-innerWidth/2)*(1-s),ri=ri*s+(t-innerHeight/2)*(1-s),i<=1&&(si=0,ri=0),Xt=i,W("zoom").textContent=Math.round(100*Xt)+"%",St=!0}function la(n,e=!0){Wt=(n+8)%8;let i=ml[Wt]||{name:Q_[Wt-4]};W("lit").textContent=i.name,_c("[data-set]","set",Wt),W("rigs").classList.toggle("on",Wt>=4),document.body.classList.toggle("galleryLight",Wt===4),Si("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Wt),s.setAttribute("aria-pressed",+s.dataset.light===Wt),s.setAttribute("aria-label",s.title)}),$e?.light(Wt,fi("exposure")),e&&Dh(),St=!0}function JM(n,e=!1){let t=cn(at),i=cn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return Zn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+He.settings.design.inertia*6,grip:.18,held:e}}function KM(n,e){n.progress<.43&&e>=.43&&Zn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,In()}var jM=n=>Rs(n).every(e=>!Gn(e)||!!kn.get(e)?.map);function V0(n){n.pending=!1,!(ln||!Gn(n.target)||!jM(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Ut||(Ut=JM(n.target,!0),Ut.grip=n.hit.v),Ut.held&&KM(Ut,nv(n.distance,n.span)))}async function Al(n,e=!0,t=!1){if(!Gn(n)||Ut||ln||zr())return;n=Math.max(tr,n),Zi()&&ua("spread");let i=cn(at),s=cn(n),r=++Ws;ln=!0,ra++;try{let o=new Set([xn(s),xn(s+1),...Rs(at)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add(xn(a));for(let a of[s,s+1])if(_l(xn(a)).amount||Ui.has(xn(a)))for(let c of[1,2])o.add(xn(a+(a===s?-c:c)));for(let a of o)if(await Is(a),r!==Ws)return;e&&_n()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Ut=JM(n),t&&(Ut.duration=168),In()):(at=n,Lh())}catch(o){r===Ws&&(console.error(o),Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),Mr(!1),Rp())}finally{r===Ws&&(ln=!1,Ut||Cp())}}function vr(n,e=!0){if(!ms){if($.active){Ur($.index+n);return}if(pt.goal==="closed"){So();return}if(gs()){N0(n);return}if(!pt.finale){if(Mt==="spine"){Ip();return}if(Zi()){ua("spread",!0),On();return}if(e&&Mr(!1),Gn(Nr(n))){let t=Nr(n);if(_n())for(let i=1;i<He.settings.design.fanCount;i++){let s=Xp(An,t,n);if(!Gn(s)||s<tr||s===t)break;t=s}Al(t)}else e||Mr(!1)}}}function Uh(n,e=!1,t=!1){L0(),n==="orbit"&&!e&&(aa="spread"),Yi=null,Ys.clear(),Hs=null,Yn=null,!$e&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Ut&&(!Ut.held&&Ut.finish!==0&&(at=Ut.target),Ut=null),ln&&(Ws++,ln=!1),Mt=n,nr=n==="studio"&&t,Xs=!1,wi.style.cursor="",document.body.dataset.mode=n,Si("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),W("stage").hidden=!_n(),W("flat").hidden=n!=="read",n==="spine"?(Mr(!1),$s("tweak"),Mo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):Mo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),la(Wt),Lh()}function Ah(n){ta=null;let e=Ih();Gn(e)&&(n>0?Mh.set(e,{amount:ii(n,0,1),upper:oa[1]==="T"}):Mh.delete(e),Ll(),In())}function PM(n){ms=n,W("freeze").hidden=!n}var E0=0;function I0(n){if(ps){E0=n,requestAnimationFrame(I0);return}let e=n-E0,t=Math.min(66,e);if(E0=n,!Bi&&!ms&&W("thumbs").hidden&&!document.hidden){if(_n()&&!ie?.paused&&$e?.step(t)&&(St=!0),ie){if(!ie.loading&&!ie.paused){let i=ie.t+Math.min(500,e)/1e3;i>=ie.duration&&!ie.editing&&ie.custom&&He.settings.design.repeat?dc(i%ie.duration,!1):dc(i,!0)}}else Mt==="orbit"&&dR(pt.active&&pt.goal!=="out"?Math.min(120,e):t);if(_n()&&!ie){if(xl&&!Ut&&!ln&&!zr()){let i=Math.sign(xl);Gn(Nr(i))?(xl-=i,Al(Nr(i),!0,!0)):xl=0}if(ta){let i=ta;if(i.p!==Ih()||Ut)ta=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Ah(xh(i.from,i.to,1-(1-s)**3)),s<1&&(ta=i)}}if(Cs[0]+Cs[1]>1e-4){Cs[2]+=t*.011;for(let i=0;i<2;i++)Cs[i]*=Math.exp(-t/141);Cs[0]+Cs[1]<=1e-4&&Cs.fill(0),St=!0}if(Ut&&!_r){let i=Ut.dir>0?1:0;Cs[i]=Math.max(Cs[i],(.018+.042*fi("flexLeaf"))*Math.sin(Math.PI*Ut.progress)**2)}}if(Yi?.pending&&V0(Yi),Yn){let i=Yn;i.ms+=t;let s=ii(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?Xx(i.from,i.to,s):Mt==="spine"||Zi()?yr:{};if(i.binding)i.binding=o,yr={...o,top:0};else for(let a of Object.keys(i.to))o[a]=xh(i.from[a],i.to[a],r);({yaw:ni,tilt:oi,panX:si,panY:ri,zoom:Xt}=o),W("zoom").textContent=Math.round(100*Xt)+"%",St=!0,s===1&&(i.release&&Zn.play("sweep",-.18),Yn=null)}if(Ut){let i=Ut;if(!i.held){i.ms+=t;let s=ii(i.ms/i.duration,0,1);if(s>=1){i.finish&&(at=i.target);let r=i.dir*(i.finish?-1:1);_r||(Cs[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*fi("flexLeaf"))),Zn.play("land",r*.51,i.duration<200?.7:1),Lh()}else KM(i,xh(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else _h&&!ln&&(dp+=t)>=yc("interval")*1e3&&(dp=0,vr(1,!1));if(Mt==="orbit"&&_o&&mh&&!Ut?.held){let i=(mh.ms+=t)*22e-5;ni=mh.yaw+.37*Math.sin(i)+.5*i,oi=mh.tilt+i,St=!0}}if(St&&!Bi&&W("thumbs").hidden){St=!1;try{$e?.adapt(e,n,Mt==="orbit"&&gs()),uc()}catch(i){console.error(i),_n()&&H0()}}requestAnimationFrame(I0)}function H0(){$e=null,vh=!0,Si("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Uh("read"),Ji("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var hc={tweak:"gear",handpanel:"gesture",help:"info"},Fr=matchMedia("(max-width:860px), (max-height:590px) and (orientation:landscape), (pointer:coarse) and (max-width:1180px)");function Lp(n){W("helpHands").setAttribute("aria-pressed",String(n)),W("helpBook").setAttribute("aria-pressed",String(!n)),W("bookGuide").hidden=n,W("handGuide").hidden=Fr.matches&&!n,W("panels").scrollTop=0}function Dp(){let n=Fr.matches&&document.body.classList.contains("camera-live"),e=W("gesture"),t=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043A\u0430\u043C\u0438";e.title=t,e.setAttribute("aria-label",t);let i=!W("help").hidden||!W("tweak").hidden;e.setAttribute("aria-expanded",String(!n&&!W("handpanel").hidden&&!(Fr.matches&&i))),W("info").setAttribute("aria-expanded",String(!W("help").hidden)),W("handpanel").classList.toggle("suspended",i)}function QM(){let n=Fr.matches,e=W("cam"),t=W("video");document.body.classList.toggle("compact-hands",n);let i=W(n?"gesture":"handpanel");if(e.parentNode!==i){let s=n?null:W("handstatus");i.moveBefore?i.moveBefore(e,s):i.insertBefore(e,s),t.srcObject&&t.paused&&t.play().catch(()=>{})}n?W("help").append(W("handGuide")):W("handpanel").insertBefore(W("handGuide"),W("startcam")),Dp(),Lp(n&&!W("handpanel").hidden)}Fr.addEventListener("change",QM);QM();Lt("helpBook",()=>Lp(!1));Lt("helpHands",()=>Lp(!0));function $s(n){let e=W(n);e.hidden||(e.hidden=!0,hc[n]&&W(hc[n]).classList.remove("on"),n==="handpanel"&&(ea=null,Lr.stop()),Dp())}function G0(n,e=W(n).hidden){if(Object.keys(hc).forEach(t=>{t!==n&&t!=="handpanel"&&$s(t)}),!e){$s(n);return}W(n).hidden=!1,hc[n]&&W(hc[n]).classList.add("on"),n==="help"&&Lp(Fr.matches&&!W("handpanel").hidden),Dp(),W("panels").scrollTop=n==="handpanel"?W("panels").scrollHeight:0}Si(".close").forEach(n=>n.onclick=()=>$s(n.closest("section").id));Lt("gesture",()=>{let n=Fr.matches&&!Lr.active&&W("handpanel").classList.contains("suspended");G0("handpanel",n||W("handpanel").hidden)});Lt("gear",()=>G0("tweak"));Lt("info",()=>G0("help"));Si("[data-closeup]").forEach(n=>n.onclick=()=>{k0(n.dataset.closeup),On()});Lt("openbook",Ip);Si("[data-flight]").forEach(n=>n.onclick=()=>{ln||Ut||(Mr(!1),ua(n.dataset.flight,!0),On())});Lt("circle",()=>{Pp(),mc(!_o)});Lt("topView",$M);Lt("rotateView",()=>{Mt==="orbit"&&mc(!1),Xs=!Xs,Dl(),wi.style.cursor=Xs?"grab":"",Mo(Xs?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Si("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Nh();return}if(t===Mt&&!Bi){$.active?Ap():zr()&&So();return}if($.active){qn({mode:t,page:ia(),one:wo,look:Wt,focus:xs});return}!$e&&["studio","orbit","spine"].includes(t)||ln||Bi?qn({mode:t,page:at,one:wo,look:Wt,focus:xs}):Uh(t,!1,Mt==="spine"&&xs==="top")});Si("[data-light]").forEach(n=>n.onclick=()=>{Pl(!1),la(+n.dataset.light,Mt!=="spine"&&Mt!=="orbit"),On()});Si("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{oa=n.dataset.corner,Ll()}});Si("[data-view]").forEach(n=>n.onclick=()=>{wo=n.dataset.view==="one",Dh(),Lh()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])Zs(n),W(n).oninput=()=>{Zs(n),n==="fold"?Ah(fi(n)):n==="exposure"?la(Wt,!1):n==="interval"?W("seconds").textContent=yc(n)+" \u0441":In()};Lt("unfold",()=>{ta=null,Mh.delete(xn(cn(at))),Mh.delete(xn(cn(at)+1)),Ll(),In()});Lt("reset",()=>{for(let[n,e]of Object.entries(Cr))Zs(n,n==="curve"&&He.settings.bindingType==="open"?0:e);la(Wr(He.settings).look),In()});Lt("zoom",()=>{Dh()});Lt("plus",()=>To(Xt*1.24));Lt("minus",()=>To(Xt/1.24));Lt("prev",()=>vr(-1));Lt("next",()=>vr(1));Lt("play",()=>{ms&&Lr.resume(),Mr(!_h),_h&&!Gn(Nr(1))&&Al(1,!1)});function Ao(){document.body.classList.toggle("clean"),St=!0}Lt("hide",Ao);Lt("restore",Ao);Lt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Ao()}catch{Ao()}});W("scrub").oninput=()=>{Zs("scrub"),W("number").textContent=yc("scrub")+" / "+$t};W("scrub").onchange=()=>{if(Mr(!1),Ut||ln){Rp();return}Al(yc("scrub"),!1)};var Bi=!1,hp=0,vl=!1,yp=null,W0=!1;function Up(){return Ni.active()?{mode:"plan",page:Ni.page,individual:Ni.individual}:{mode:Mt,page:ia(),look:Wt,one:wo,angle:ie?"show":$i||($.active?$.lit?"glass":$.layout:pt.goal==="out"?pt.target:aa),focus:xs,top:nr}}function X0(n){return Jh(n,$t,An,Wr(He.settings).look)}function _R(){let n=ia();for(let e of Si("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:nr||Mt==="spine"&&xs==="top",look:Wt,one:wo,focus:xs};e.href=X0(i),Mt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Si(".share"))e.hidden=He.preview}function _p(){let n=Up(),e=Xr(n.page,$t,An),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(pp()?n.page:e.join("\u2013"));if(document.title=He.title+" \xB7 "+Qx[n.mode]+t,He.preview&&window.parent!==window){let i=n.mode==="spine"||Zi()?[1]:pp()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return bp(n.mode==="plan"?0:e[0]),_R(),X0(n)}function On(n=!1){if(!vl||Bi)return;let e=_p();e!==location.hash&&(n||He.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function eb(){Ni.hide(),W0=!1}function tb(){if(Ni.active()){if(W0){history.back();return}eb(),yp?(yp=null,On(!0)):qn({mode:"read",page:Ni.page,one:!1,look:Wr(He.settings).look},!0)}}function Nh(n=!1,e=!1,t=ia(),i=!1,s=!0){Ni.active()||(yp=e?null:Up()),q0(),Ut&&(Ut=null,In()),Mr(!1),ln&&(Ws++,ln=!1),Object.keys(hc).forEach($s),document.body.classList.contains("clean")&&Ao(),Ni.show({sourceLayer:Ma,total:$t,pdf:yh,settings:He.settings,split:An,firstPage:tr,page:Math.max(t,tr),individual:i,center:s},n),e||(W0=!He.preview&&window.parent===window,On())}var Ni=rv({fit:xp,close:tb,changed:()=>On(!0),open:n=>qn(n)});Lt("gallerybtn",()=>Nh());Lt("number",()=>Nh(!0));async function MR(){if(He.preview)return;let n=new URL(location.href);n.search="",He.demo?He.standalone||n.searchParams.set("demo",He.demo):n.searchParams.set("id",He.id),Hr(He.settings)||n.searchParams.set("thread","0"),n.hash=X0(Up());try{await navigator.clipboard.writeText(n.href),Ji("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{W("address").value=n.href,W("linkSheet").showModal(),W("address").select()}}Si(".share").forEach(n=>n.onclick=MR);Lt("closeLink",()=>W("linkSheet").close());var C0,vh=!1;async function Np(){$e||vh||(C0||(C0=(async()=>{try{$e=eM(W("stage"),await lR(),()=>{St=!0},bx(wl),$t,He.artwork,Ji),$e.finish(_i[He.settings.paper],He.settings);for(let[n,e]of kn)e.image&&!e.map&&(!e.print||e.proofs)&&YM(e,n);W("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),vh=!0,H0()})}catch(n){console.warn(n),$e=null,vh=!0}})()),await C0)}async function qn(n,e=!1,t=!1){let i=tr>1&&(n.page||1)<tr;i&&(n={...n,page:tr}),L0();let s=++hp,r=n.mode==="plan"?0:n.page||1;if(Bi=!0,Mr(!1),Ws++,ra++,ln=!1,Ut=null,Yn=null,Yi=null,Ys.clear(),Hs=null,W("linkSheet").open&&W("linkSheet").close(),$s("tweak"),$s("help"),n.mode==="plan"){vl||(Wt=Wr(He.settings).look),Nh(!1,t,n.page,n.individual,n.page>1),vl=!0,Bi=!1,W("loading").hidden=!0,!t||i?On(e||i):_p();return}let o=["spine","studio","orbit"].includes(n.mode);o&&!$e&&!vh&&!Ni.active()&&(W("loading").hidden=!1),ln=!0;try{let a=[];o&&a.push(Np().then(()=>$e?.ready(n.look??Wt)));let c=Xr(r,$t,An),l=o&&c.some(u=>Ui.has(u))?sa({source:r,target:r}):c;for(let u of l)a.push(Is(u));if(o&&a.push(Is(1)),await Promise.all(a),s!==hp)return;eb(),yp=null,at=r,n.one!==void 0&&(wo=n.one),n.focus&&(xs=n.focus),n.mode==="orbit"&&(aa=ui.includes(n.angle)||Wx(n.angle)?"spread":n.angle||"spread"),Wt=n.look??Wt,ln=!1,o&&!$e?H0():(Uh(n.mode,!0,n.top),B0(),n.mode==="orbit"&&(ui.includes(n.angle)||$l(n.angle))&&kr(n.angle),n.mode==="orbit"&&n.angle==="show"&&Ep())}catch(a){if(s!==hp)return;if(ln=!1,console.error(a),!vl||!$e&&_n()&&!Ni.active()){ob("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{s===hp&&(vl=!0,Bi=!1,ln=!1,W("loading").hidden=!0,W("error").hidden&&(!t||i&&location.hash?On(e||i):_p()))}}function nb(){if(!He)return;let n=Wr(He.settings);return qn(location.hash?ev(location.hash,$t,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",nb);function Mp(n){let e=document.activeElement===W("startcam");W("cam").hidden=!n,W("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443",document.body.classList.toggle("camera-live",n),Dp(),n&&Fr.matches&&e&&W("gesture").focus({preventScroll:!0})}var Lr=window.SdvigHands.create({video:W("video"),canvas:W("pose"),landmarks(n,e,t){if($e?.hands(n)&&(St=!0),n.length!==1||ie||!gh()||!_n()||ms)return Vs&&wh(),$.active&&($.hover=0),!!ie;if(pt.active&&pt.goal!=="out")return!0;let i=n[0],s=$h(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if($.active){if(Vs)return s.pinch>.57?(Vs.closed&&Pr(),wh(),!0):(!$.close&&s.size>Vs.size*1.36&&Pr(Vs.p),$.close||OM(Vs,r,o),!0);if($.hover=Tp()&&!$.close?Eo($e.leafAt(r,o)?.page||0):0,s.pinch<.3){if($.close)return Vs={p:$.close,size:s.size,closed:!0},!0;let a=kM(r,o);return a&&(Vs={...a,size:s.size}),!0}return!1}if(!Ut&&!zr()&&!Zi()&&Mt!=="spine"&&!_r){let a=$e.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Cs[a.side>0?1:0]=.085*a.u)}return!1},next:()=>EM(1),prev:()=>EM(-1),spread:n=>{gh()&&(n?kr():Sp(!1,!0))},finish:()=>{gh()&&pt.goal!=="closed"&&U0()},zoom:n=>{gh()&&!ms&&!pt.finale&&To(Xt*n)},paused:PM,status:(n,e)=>{W("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",W("handstatus").dataset.state=e,(e==="off"||e==="error")&&(Mp(!1),PM(!1)),(e==="ready"||e==="tracking")&&Lr.active&&W("cam").hidden&&Mp(!0)}}),ea=null;Lt("startcam",async()=>{if(ea||Lr.active){ea=null,Lr.stop();return}let n=ea={};W("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let e=await Lr.start();ea===n&&e&&W("cam").hidden&&Mp(!0)}catch(e){if(ea!==n)return;console.error(e),Mp(!1),W("handstatus").dataset.state="error",W("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{ea===n&&(ea=null)}});Lt("freeze",()=>Lr.resume());Lt("stopmini",()=>$s("handpanel"));Lt("rehearse",async()=>{Fr.matches&&$s("help"),Mt!=="orbit"&&await qn({mode:"orbit",page:at,look:Wt}),Mt==="orbit"&&!document.body.classList.contains("clean")&&Ao()});var wi=W("touch"),Ys=new Map,bR=sv(),Yi=null,Hs=null,yl=0;function ib(){let[n,e]=Array.from(Ys.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function q0(){Cl(),($.held||$.scrubbing||$.preview!=null)&&wh(),Ut?.held&&(Ut=null,In()),Yi=null,Hs=null,Ys.clear(),wi.style.cursor=""}function wR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?am(i,s,n.hit.axis):{across:i,down:s}}wi.oncontextmenu=n=>n.preventDefault();wi.onpointerdown=n=>{if(ie)return;if(pt.finale){pt.goal==="closed"&&So();return}if(ms||ln||Bi||Ut&&!Ut.held)return;let e=n.clientX,t=n.clientY;if(Pp(),wi.setPointerCapture(n.pointerId),Ys.set(n.pointerId,{x:e,y:t}),Ys.size===2){($.held||$.scrubbing||$.preview!=null)&&wh(),Ut?.held&&(Ut=null,In()),Hs=ib(),Yi=null,yl=0;return}if(Ys.size!==1)return;let i=Mt==="spine"&&xs==="top"||Zi(),s=_n()&&!gs()&&(Mt!=="spine"||i)?$e.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=$.active&&!!$.close&&vn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=_n()&&(n.altKey||Xs),c="orbit";o||!_n()?c="pan":!a&&s?c=i?Zi()?"orbit":"cover":"paper":!a&&Xt>=1.55&&Mt!=="orbit"&&(c="pan"),Mt==="orbit"&&mc(!1);let l=performance.now();Yi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},$.browsing&&!o&&Tp()?Yi.leaf=BM(e,t,$.close||$e.leafAt(e,t)?.page):$.active&&!o?Yi.leaf=kM(e,t):gs()&&!o&&Rn.expanded===1&&pt.goal==="out"&&(Yi.print=$e.leafAt(e,t)?.facing,Cl()),(c==="paper"||c==="cover")&&Mr(!1)};function sb(n){if(ms||ie)return;let e=n.clientX,t=n.clientY;if(!Ys.has(n.pointerId)){if(Tp()&&!$.close&&!Vs){$.hover=Eo($e.leafAt(e,t)?.page||0),wi.style.cursor=$.hover?"pointer":"grab",St=!0;return}if(!$.active&&gs()&&Rn.expanded===1&&pt.goal==="out"&&n.pointerType!=="touch"){yo={x:e,y:t,ms:yo?.ms??42};return}if(_n()&&!Ut&&n.pointerType==="mouse"){let c=Mt==="spine"&&xs==="top"||Zi(),l=!zr()&&!Xs&&!n.altKey&&(Mt!=="spine"||c)?$e.hit(e,t,c):null;wi.style.cursor=n.shiftKey?"move":l?!c&&Jl(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(Ys.set(n.pointerId,{x:e,y:t}),Ys.size===2&&Hs){let c=ib();To(Xt*c.d/Math.max(1,Hs.d),c.x,c.y),gs()?(vn.panX+=c.x-Hs.x,vn.panY+=c.y-Hs.y):(si+=c.x-Hs.x,ri+=c.y-Hs.y),Hs=c,St=!0;return}let i=Yi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=wR(i,e,t);if(!i.moved){if(yl=0,i.print&&pt.goal==="out"&&!$.active&&!n.altKey){let c=pt.target==="wave"&&Rn.weights[2]===1,l=pt.target==="tunnel"&&Rn.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?Rn.clock:Rn.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=tv(i.hit,s,r),i.type==="fold"?(Zn.play("fold",i.hit.side*.7),oa=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Ll(),i.start=fi("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Nr(i.dir),Gn(i.target)&&!jM(i.target)&&Promise.all(Rs(i.target).filter(Gn).map(Is)).then(()=>{Yi===i&&!ln&&V0(i)}).catch(()=>{}))):i.type==="orbit"&&nr&&(nr=!1,Dl(),On(!0))}if(i.moved=!0,gs()){if(i.seeking){let c=i.seeking;pt.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),Rn=pt.tick(0),wi.style.cursor="grabbing"}else i.leaf?OM(i.leaf,e,t):i.pan||$.active?(qs=null,vn.panX+=e-i.lastX,vn.panY+=t-i.lastY):(vn.ry+=(e-i.lastX)*.004,vn.rx+=(t-i.lastY)*.004);St=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),_r||(Cs[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Ah(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,wi.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Xt>1.01)&&(si+=e-i.lastX,ri+=t-i.lastY,St=!0);else if(i.type==="orbit"){if(!_r){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Cs[e>i.lastX?0:1]=c}_o=!1,ni-=(e-i.lastX)*.007,oi=Mt==="orbit"?oi+(t-i.lastY)*.006:ii(oi+(t-i.lastY)*.006,0,1.374),St=!0}i.lastX=e,i.lastY=t}wi.onpointermove=sb;wi.onpointerleave=()=>{Cl(),!$.held&&$.hover&&($.hover=0,wi.style.cursor="",St=!0)};function rb(n,e=!1){if(!Ys.has(n.pointerId))return;let t=Yi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&sb(n),Ys.delete(n.pointerId),Ys.size<2&&(Hs=null),!t||n.pointerId!==t.id)return;if(Yi=null,wi.style.cursor="",t.seeking){e&&(pt.seek(t.seeking.start),Rn=pt.tick(0),St=!0);return}if($.active){if(t.detail&&!t.moved&&!e){Ch(gc);return}if(t.leaf?.browse){mR(t,n,e);return}if(e&&t.leaf){let a=$.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&wh(),!t.moved&&!e&&!t.pan&&($.close||t.leaf)&&Pr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&gs()){gR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(xl=t.steps*t.hit.side,Zn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=fi("fold"),c=e?t.start:a<.34?0:a*.82;_r?Ah(c):ta={p:Ih(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ms&&Gn(t.target)&&iv(t.distance,t.span,a);if(!e&&t.pending&&!ms&&V0(t),Ut?.held){let l=Ut;if(e||ms||!c&&l.progress===0){Ut=null,In();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&vr(t.dir);return}if(e||ms)return;if(t.type==="cover"&&(!t.moved||r)){Ip();return}if(t.type==="paper"){if(Jl(t.hit)){Zn.play("fold",t.hit.side*.65),oa=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Ll(),Ah(fi("fold")>.4?0:.77);return}if(t.hit.u>.75){vr(t.hit.side);return}}if(!_n()&&Xt<=1&&r){si=ri=0,St=!0,vr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(yl&&o-yl<340){yl=0,gs()?vn.zoom>1.01?wp():NM(2.1,n.clientX,n.clientY):Xt>1.01?To(1):To(2.05,n.clientX,n.clientY);return}yl=o,!_n()&&Xt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&vr(t.x<innerWidth/2?-1:1)}wi.onpointerup=n=>rb(n);wi.onpointercancel=wi.onlostpointercapture=n=>rb(n,!0);window.addEventListener("blur",q0);var fh=0,LM=0;wi.addEventListener("wheel",n=>{if(n.preventDefault(),ie||ms||Yi||Hs||Bi||pt.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if($.active&&$.close&&vn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){qs=null,vn.panX-=n.deltaX*e,vn.panY-=n.deltaY*e,St=!0;return}if($.browsing&&!$.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-LM>180||i*fh<0)&&(fh=0),LM=t,fh+=ii(i,-104,104);let s=Math.trunc(fh/64);s&&(fh-=64*s,Ur($.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=bR(n.deltaX*e,performance.now());t&&vr(t);return}Ut||To(Xt*Math.exp(ii(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{$e?.resize(),St=!0});window.addEventListener("keydown",n=>{if(W("linkSheet").open||Bi||!vl)return;if(ie){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Tl():n.key===" "?W("pause40").click():n.key==="ArrowRight"?gp(1):n.key==="ArrowLeft"&&gp(-1);return}if(n.key==="Escape"){W("thumbs").hidden?Fr.matches&&!W("help").hidden?$s("help"):W("lightMenu").hidden?$.close?Pr():pt.goal==="closed"||gs()?So():document.body.classList.contains("clean")?Ao():Object.keys(hc).forEach($s):Pl(!1):tb();return}let e=n.key.toLowerCase(),t=$.active&&["f","\u0430","enter"," "].includes(e),i=$.browsing&&(n.target===W("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===W("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!zr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!W("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Ap():e===" "?Pr():zM();return}if(_n()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?U0():fR());return}if(pt.finale){pt.goal==="closed"&&!n.repeat&&So();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Mt==="spine"&&(e===" "||e==="enter")){Ip();return}e==="arrowright"||e==="pagedown"?vr(1):e==="arrowleft"||e==="pageup"?vr(-1):e==="home"?$.active?Ur(1):Al(1,!1):e==="end"?$.active?Ur($.count):Al($t,!1):e===" "?W(gs()?"motion":"play").click():e==="0"?(nr=!1,Dh(),Mt==="studio"&&On(!0)):e==="t"||e==="\u0435"?$M():e==="="||e==="+"?To(Xt*1.23):e==="-"?To(Xt/1.23):e==="h"||e==="\u0440"?Ao():e==="g"||e==="\u043F"?Nh():/^[1-8]$/.test(e)&&_n()&&(la(+e-1,!1),On())}});function ob(n){bp(0),W("loading").hidden=!0,W("error").querySelector("p").textContent=n,W("error").hidden=!1,W("retry").onclick=()=>location.reload()}function ab(){let{title:n,author:e,settings:t}=He;W("bookTitle").textContent=W("edition").textContent=n,W("brand").title=[n,e].filter(Boolean).join(" \xB7 "),W("byline").textContent=e,W("byline").hidden=!e,W("stockName").textContent=_i[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=Dx(t.design.scenes)||40,s=sM(i,!0),r=W("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),W("linkHint").hidden=He.preview,W("loading").firstElementChild.textContent=n}var DM=0,gl=new Map;async function SR(n){let e=++DM;if(!n?.token||ps||!He?.preview)return;let t=()=>e!==DM||ps||ie&&!ie.paused||!!ie?.editing,i=He.settings.design;if(!i.scenes.length||(await Np(),!$e||t()))return;let s=ah(i.scenes,Ec(cr($t,!1,An))),r=JSON.stringify({...He.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!gl.has(c)){if(xr(a.s)&&!await Rh())continue;let l=sa(a),u=l.filter(f=>!kn.has(f));if(await Promise.all([$e.ready(a.s.light),...l.map(Is)]),t()||!$e)return;let h=at;try{$e.light(a.s.light,1.05),$e.output(352,198),Sh(a),z0(a,s.times[o]+a.s.seconds*.5,null),gl.set(c,$e.canvas.toDataURL("image/webp",.84)),gl.size>64&&gl.delete(gl.keys().next().value)}finally{at=h,$e.output(),ie?.shot?($e.light(ie.shot.s.light,1.05),Sh(ie.shot),GM()):($e.light(Wt,fi("exposure")),In(),_n()&&uc());let f=new Set([1,...Xr(at,$t,An),...ie?.shot?sa(ie.shot):[]]);if(!ln&&!Ut)for(let d of u)!f.has(d)&&Math.abs(d-at)>4&&pc(d);St=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:gl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var dh=0,El,ph;function cb(n){if(!(!He.preview||!$e)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{$e.output(Math.round(e*i),Math.round(t*i)),uc(),parent.postMessage({type:"sdvig-reference",url:$e.canvas.toDataURL("image/webp",.94)},location.origin)}finally{$e.output(),document.body.classList.remove("studio-clean"),St=!0}return}["lights","select",""].includes(n)&&(El??(El=gx(()=>$e,()=>He.settings,(e,t)=>{t?($e.lamps(e),St=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),El.show(n))}}async function TR(n){let e=performance.now();try{for(;Bi||ln||$i||ie?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!_n()||!$e)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ps)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await $e.ready(ie?.shot?.s.light??Wt),cb(n)}catch(t){Ji(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function AR(n){let e=[];try{if(await Np(),$e&&await Rh()){let t=rs;t?.proofs&&(t.analysis??(t.analysis=nM(t.proofs,()=>t===rs)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function ER(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(ph&&n.data?.cmd!=="cancel-export"&&await ph,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&He?.preview)return ph=TR(n.data.data).finally(()=>{ph=null}),ph;if(n.data?.type==="sdvig-guides"&&He?.preview)return cb(n.data.data);if(n.data?.type==="sdvig-analyse"&&He?.preview)return AR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&He?.preview)return SR(n.data.data);if(n.data?.type==="sdvig-clean"&&He?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),St=!0;return}if(n.data?.type==="sdvig-move"&&He?.preview)return WM(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ps&&n.data.cmd==="cancel-export"){ps.userCancel=!0,ps.cancel=!0;return}if(ps&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let g=Ac({...He.settings,...n.data.settings},An,$t);if(JSON.stringify(g)===JSON.stringify(He.settings))return}ps.cancel=!0,ps.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;El?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&El.show("");let r=He.settings;typeof e=="string"&&(He.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(He.author=t.trim());let o=He.settings=Ac({...r,...i},An,$t);ab();let a=o.design;ie&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(ie.editing&&a.scenes[ie.editing.index]?(ie.custom=ah(a.scenes,Ec(cr($t,!1,An))),ie.duration=ie.custom.duration,!ie.loading&&ie.shot&&(ie.shot=ie.custom.evaluate(ie.t))):vc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let g=Ui;Ui=o0(a,An,$t);for(let[x,m]of kn)m.map&&(g.has(x)||Ui.has(x))&&vp(m,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&pt.active&&!$.active&&!ie&&(pt.relaunch(),Rn=pt.tick(0),Dr());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(g=>JSON.stringify(a[g])!==JSON.stringify(r.design[g]));(c||l||["paper","binding","bindingType","thread"].some(g=>o[g]!==r[g]))&&($e?.finish(_i[o.paper],o),_n()&&$e&&In()),Ph(),o.light!==r.light&&la(Wr(o).look,!1);let h=s===-3?!["studio","spine"].includes(Mt)||Ni.active()||ln||Ut:Number.isInteger(s)&&s>=-2&&s<=$t&&(s<=0||!["studio","read"].includes(Mt)||Bi||Ni.active()||ln||Ut||!Rs(at).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){rs&&(rs=null,$e?.unmount());for(let[g,x]of kn)f&&(o.vellum.includes(g)||r.vellum.includes(g))?g===1||Rs(at).includes(g)?yR(g):pc(g):d&&x.film&&x.proofs&&(Sc(x.print,x.proofs,o,x.image,x.film),x.map&&(vp(x,g),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return dh++,qn(s===-2?{mode:"studio",page:at===1&&$t>1?2:at,one:!1,look:Wt}:s>0?{mode:Mt==="read"?"read":"studio",page:s,one:!1,look:Wt}:{mode:"spine",page:at,look:Wt,focus:s===-1?"head":"seam"},!0);if(f||d){if(Ni.active()||zr()||Bi||ln||Ut){if(o.view===r.view&&o.start===r.start)return qn(Up(),!0)}else if(f){let g=++dh,x=[...new Set([...Xr(at,$t,An),1])];try{await Promise.all(x.map(Is))}catch{Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(g!==dh)return;Mt==="read"?ZM():In(),B0(),Cp()}else _n()&&In();St=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let g=++dh;if(await qn(Wr(o),!0),g!==dh)return;o.light!==He.settings.light&&la(Wr(He.settings).look,!1)}if(n.data.cmd){await CR(n.data.cmd,n.data.data);return}Bi||_p()}async function CR(n,e){if(n==="export")return xR(e);if(n==="grab"){if(!ie?.custom||!ie.shot||ie.loading||!He.preview)return;ie.paused=!0,bo();let{s:i,index:s}=ie.shot,r=ii((ie.t-ie.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!He.settings.design.scenes[e.index])return;(!ie?.custom||ie.editing||ie.shot?.index!==e.index)&&await IM("cue",e.index),ie?.custom&&(ie.paused=!0,Th(ie.custom.times[e.index]+ii(e.at,0,.999999)*He.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!pt.active||ie||$.active)&&await qn({mode:"orbit",page:at,look:Wt,angle:"wave"},!0),pt.relaunch(),Rn=pt.tick(0),Dr(),St=!0;return}if(n==="layout"){if(e!=="book"&&!ui.includes(e)&&!$l(e))return;if(El?.show(""),ie&&vc(),Mt!=="orbit"||Ni.active()||ln||Bi||Ut)return qn({mode:"orbit",page:at,look:Wt,angle:e==="book"?"spread":e},!0);if(e==="book"){So(),On(!0);return}return kr(e)}if(n==="macro"){if(ie&&Tl(),e==="thread")return qn({mode:"spine",page:at,look:Wt,focus:"macro"},!0);await qn({mode:"studio",page:at===1&&$t>1?2:at,look:Wt,one:!1},!0),$e&&(nr=!0,oi=.25,ni=0,Xt=8,si=-1.05*innerHeight*Xt/5.4,ri=0,St=!0,W("zoom").textContent="800%");return}if(n==="rig")return WM(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return IM(n,e);if(ie&&Tl(),n==="capture"){if(Mt!=="studio"){Ji("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:ni,tilt:oi,zoom:Xt,x:si/innerWidth,y:ri/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(Mt!=="studio"||!Rs(at).includes(e)||n==="frame")&&await qn({mode:"studio",page:e,one:!1,look:Wt},!0),n==="wing"&&$e?.extras.wing(Ui.get(e)?.page);return}if(n==="edge"){await qn({mode:"spine",page:at,look:Wt,focus:"case"},!0),Yn=null,ni=1.28,oi=1.22,Xt=1.13,St=!0;return}if(n==="endpaper"){await qn({mode:"studio",page:e,one:!1,look:Wt},!0),Gs=e,In(),Ph();return}if(n==="jacket"&&Mt==="spine"){W("unwrap").click();return}await qn({mode:"spine",page:at,look:Wt,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&W("unwrap").click()}function RR(){if(He.preview||!Hr(He.settings))return;W("stitchChoice").hidden=!1;function n(e){He.settings.design.threadVisible=e,_c("[data-sewing]","sewing",+e),$e&&($e.finish(_i[He.settings.paper],He.settings),_n()&&In()),St=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Si("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function IR(){try{He=await Fx(new URLSearchParams(location.search)),He.settings.bindingType==="open"&&Zs("curve",0),{total:$t,source:yh,split:An,firstPage:tr=1}=He,RR(),document.body.classList.toggle("editing",!!He.preview);let n=!He.preview&&mx(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new F(...new ot(n.accent).toArray()).dot(new F(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Ui=o0(He.settings.design,An,$t),He.trim=await zx(He),wl=He.trim.w/He.trim.h,document.documentElement.style.setProperty("--trim",String(wl)),W("pageSize").textContent=Mx(He.trim),bp=kx(He),ab(),await nb(),(He.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!W("error").hidden)return;requestAnimationFrame(I0),He.preview&&window.parent!==window&&(window.addEventListener("message",ER),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:He.trim},location.origin))}catch(n){console.warn(n),ob(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}IR();})();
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
