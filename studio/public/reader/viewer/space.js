"use strict";(()=>{var Bx=Object.defineProperty;var zx=(n,e,t)=>e in n?Bx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var gp=(n,e,t)=>zx(n,typeof e!="symbol"?e+"":e,t);function xp(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],l=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let c of a)t.push({ix:s,pair:r,right:c!==o,slot:l})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function pr(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function mr(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function ys(n,e){return n?.slots?n.slots[e]||0:e}function Jh(n,e,t){let i=mr(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function $h(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=mr(n,e),s=ys(n,i)!==e,r=ys(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function vp(n,e,t){return[...new Set(e.flatMap(i=>$h(n,i,t)))].sort((i,s)=>i-s)}function kx(n,e,t,i){let s=mr(n,e),r=ys(n,s)!==e,o=s+Number(r),a=r?1:-1,l=u=>{let h=ys(n,o+u*a);return h>0&&h<=t?h:0},c=l(2);return{reverse:l(1),below:c,deep:c&&i.includes(c)?l(4):0}}function za(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function Vx(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=pr(t,n),{canvas:l}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(l,o,a,e)}finally{l.width=l.height=1}}async function ka(n,e,t,i,s){let{split:r,total:o}=t,a=kx(r,n,o,i.vellum),l={nextIsFilm:i.vellum.includes(a.below)};for(let[c,u]of Object.entries(a)){if(!u)continue;let h=Math.min(c==="deep"?228:c==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await Vx(u,h,t),d=za(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),m=d.getContext("2d");c==="reverse"&&(m.translate(h,0),m.scale(-1,1)),m.imageSmoothingQuality="high",m.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),l[c]=d}return l}function Hx(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let l=0;l<3;l++)n[s+l]=255-(255-n[s+l])/o}}return n}function Kh(n,e){let t=za(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Hx(s.data,e),i.putImageData(s,0,0),t}function Lo(n,e,t,i=za(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),l=t.translucency/100,c=t.vellumInk;(!e.ink||e.mode!==c)&&(e.ink=Kh(n,c),e.verso=e.reverse&&Kh(e.reverse,c),e.mode=c);let u=s||za(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-l,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=l*(c==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let m=(t.design?.diffusion??45)/100;if(!m)return d;let x=za(Math.max(32,Math.round(d.width/(1+m**2*11))),Math.max(32,Math.round(d.height/(1+m**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-l*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==c)&&(e.nextInk=Kh(e.below,c),e.nextMode=c),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function yp(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await ka(n,e.width,t,i),r=Lo(e,s,i);return e.width=e.height=1,r}var Fs=.7070707070707071;function Va(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function _p(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),l=r*25.4/72;if(!Va({w:a,h:l}))return;let c=[Math.round(a),Math.round(l)].join(","),u=t.get(c)||{w:+a.toFixed(3),h:+l.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(c,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function Mp(n){if(!Va(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function mc(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/Fs))));return{w:t,h:Math.max(1,Math.round(t/e))}}function bp(n){let e=n/Fs;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var wp=Object.freeze({version:"fd2fe91",total:125,columns:4,thumb:300,height:424});function Gx(){let{version:n,total:e,columns:t,thumb:i,height:s}=wp,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="/reader/demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function l(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function c(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return c(u),{width:1400,height:1980}},async render(u,h){c(u);let f=h<=640,d=await(f?l(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),m=document.createElement("canvas"),x=m.width=f?i:d.naturalWidth,g=m.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*g:0;return m.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,g,0,0,x,g),{canvas:m}},releaseThumbs(){o.clear()},close(){o.clear()}}}function Sp(n){let{version:e,total:t}=wp;return{preview:!1,id:null,contents:Xx,demo:"sdvig",versionId:e,title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"",settings:n({view:"orbit",start:98,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:Gx(),total:t,split:!1,trim:{w:210,h:297},sheets:Array(t).fill(!1),estimated:!1}}var Wx=[[1,"\u0422\u0438\u0442\u0443\u043B"],[2,"\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435"],[3,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435"],[5,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430"],[7,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"],[9,"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u044B"],[11,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D"],[13,"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C"],[21,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430"],[30,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B"],[41,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"],[49,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"],[59,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435"],[60,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435"],[61,"\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C"],[67,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432"],[77,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0442\u0435\u043A\u0441\u0442"],[89,"\u0423\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"],[99,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0437\u043D\u0430\u043A\u0438"],[110,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435"],[111,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B"],[114,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433"],[117,"\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],[121,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439"]];function Xx(n,e,t){let i=e.indexOf(2);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,[o,a]]of Wx.slice(2).entries()){let[l,c,u]=r<4?[72,51,0]:r<11?[137,149,4]:r<18?[197,310,11]:[59,479,18],h=c+(r-u)*21.6,f=document.createElement("a");f.href=t?"#reading/"+o:"#reading/"+(o-o%2)+"-"+(o-o%2+1),f.title=a+" \xB7 "+o,f.setAttribute("aria-label",f.title),f.draggable=!1,f.style.left=100*(i+l/432)/e.length+"%",f.style.top=100*(10+1960*h/605)/1980+"%",f.style.width=100*(408-l)/(432*e.length)+"%",f.style.height=100*21.5*1960/605/1980+"%",s.append(f)}n.append(s)}var qx={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Yx=new Set(["open","singer","knot","flap","japanese","coptic"]),Zx=n=>Yx.has(n),Ns=n=>!!n&&Zx(n.bindingType)&&n.design?.threadVisible!==!1;var Jx={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},jh={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function Tp(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(qx,n.bindingType)?n.bindingType:jh.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:jh.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Jx,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):jh.translucency}}function Qh(n,e){let t=["staples","singer","knot"].includes(n),i=Math.min(1,Math.max(0,e/160)),s=["otabind","swiss","coptic","wire","coil"].includes(n),r=["japanese","screws"].includes(n);return{depth:t?.16+.16*i:{glue:.45+.4*i,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,pile:t?.28:s?.78:n==="glue"?.87:1,ridge:s?.19:t?.35:r?1.67:n==="glue"?1.66:1,open:r?.31:n==="glue"?.165:s?0:t?.08:n==="case5"?.09:.03,flexibility:s?1.07:r?.67:t?1.18:1,soft:t,pinned:r,flat:s}}var _s={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F"},$x={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},Kx=[0,0,1,1],_n=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,jx=n=>_n(n,0,1,0);function gc(n={},e=!0){let t=Kx.map((s,r)=>_n(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=jx(s.at);i.set(r,{at:r,v:_n(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function Qx(n){return{camera:gc(n?.camera),book:gc(n?.book),light:gc(n?.light,!1),sound:gc(n?.sound,!1)}}function ev(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(l,c,u)=>l*(3*(1-l)*((1-l)*c+l*u)+l*l),o=0,a=1;for(let l=0;l<17;l++){let c=(o+a)*.5;r(c,e,i)<n?o=c:a=c}return r((o+a)*.5,t,s)}function Hr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*ev((e-i.at)/(s.at-i.at),n.curve)}function Ap(n={}){return{x:_n(n?.x,-8,8,-3),y:_n(n?.y,-8,8,2),z:_n(n?.z,.5,8,5),gain:_n(n?.gain,0,2,1)}}function tv(n={}){return{page:_n(Math.round(n.page),1,600,1),x:_n(n.x,-10,10,0),y:_n(n.y,-7,7,0),z:_n(n.z,-14,12,0),scale:_n(n.scale,.15,3,1),angle:_n(n.angle,-180,180,0),tilt:_n(n.tilt,-85,85,0)}}function Ep(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,tv(i));return{threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn($x,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:Ap(n.key),rim:Ap(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:_n(n.scatter,0,100,50),inertia:_n(n.inertia,0,100,48),fanCount:_n(Math.round(n.fanCount),1,4,1),diffusion:_n(n.diffusion,0,100,45),fiber:_n(n.fiber,0,100,40)}}function Cp(n){return{tracks:Qx(n.tracks),dof:_n(n.dof,0,100,0),blur:_n(n.blur,0,100,0),lock:n.lock===!0,fx:_n(n.fx,0,100,50),fy:_n(n.fy,0,100,50)}}var nv={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},iv=20,Ha=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,tf=(n,e)=>n.map((t,i)=>t+e[i]),Gr=(n,e)=>n.map((t,i)=>t-e[i]),Os=(n,e)=>n.map(t=>t*e),Ga=n=>Os(n,1/(Math.hypot(...n)||1)),ef=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],sv=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),Rp=(n,e)=>e.map((t,i)=>Ha(n?.[i],-68,68,t));function Wa(n={}){let e=Rp(n.t,[0,0,0]),t=Rp(n.p,[0,0,8]);return Math.hypot(...Gr(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Ha(n.at,0,1),p:t,t:e,r:Ha(n.r,-1080,1080),f:Ha(n.f,9,450,45),aspect:Ha(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(nv,n.curve)?n.curve:"smooth"}}function Pp(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,iv)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=Wa(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function Ip(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function rv(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Ga(n),o=Ga(e),a=Math.min(1,Math.max(-1,sv(r,o))),l=Math.acos(a),c=Gr(o,Os(r,a));return Math.hypot(...c)<1e-7&&(c=ef(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Os(tf(Os(r,Math.cos(t*l)),Os(Ga(c),Math.sin(t*l))),i+(s-i)*t)}function Dp(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,l=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let c=l*l*(3-2*l),u=i.curve==="linear"?l:i.curve==="in"?l*l:i.curve==="out"?1-(1-l)**2:c,h=(x,g,p,_)=>{let y=g+(p-g)*u;if(i.curve!=="smooth")return y;let v=r.curve==="smooth"?Ip(x,g,p,i.at-r.at,a):0,T=s.curve==="smooth"?Ip(g,p,_,a,o.at-s.at):0;return y+a*(v*l*(l-1)**2+T*l*l*(l-1))},f=x=>i[x].map((g,p)=>h(r[x][p],g,s[x][p],o[x][p])),d=f("t"),m=f("p");return(i.curve==="arc"||Math.hypot(...Gr(m,d))<.08)&&(m=tf(d,rv(Gr(i.p,i.t),Gr(s.p,s.t),u))),{at:e,t:d,p:m,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function Lp(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function nf(n){let e=Ga(Gr(n.t,n.p)),t=Ga(ef(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=ef(t,e),s=n.r*Math.PI/180;return{direction:e,right:tf(Os(t,Math.cos(s)),Os(i,Math.sin(s))),up:Gr(Os(i,Math.cos(s)),Os(t,Math.sin(s)))}}var Yi={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},ov={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},av={none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},lv={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",..._s,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},cv={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435"},uv={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B"};var hv=["front","back","spine","jacket","mask","music"],Wr=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,Nn=(n,e,t,i)=>Math.round(Wr(n,e,t,i)),Xr=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,Fp=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",Np=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,Up=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function fv(n={},e=600){let t=n.camera;return{...Cp(n),keys:Pp(n.keys),kind:Xr(lv,n.kind,"spread"),page:Nn(n.page,1,e,1),seconds:Nn(n.seconds,1,45,5),light:Nn(n.light,0,7,5),background:Np(n.background,"#000000"),move:Xr(cv,n.move,"in"),join:Xr(uv,n.join,"fade"),zoom:Nn(n.zoom,55,300,100),speed:Nn(n.speed,40,220,100),camera:t&&typeof t=="object"?{yaw:Wr(t.yaw,-30,30,0),tilt:Wr(t.tilt,-7,7,.6),zoom:Wr(t.zoom,.4,10,1),x:Wr(t.x,-3,3,0),y:Wr(t.y,-3,3,0)}:null}}function dv(n={},e=600){return{fold:Xr({wing:1,concertina:1,pocket:1},n.fold,"wing"),flex:Nn(n.flex,0,100,50),crease:Nn(n.crease,0,100,0),page:Nn(n.page,1,e,1),shape:Xr(av,n.shape,"none"),x:Nn(n.x,5,95,58),y:Nn(n.y,5,95,48),size:Nn(n.size,5,84,38),width:Nn(n.width,35,100,100),height:Nn(n.height,35,100,100),wing:Nn(n.wing,0,95,0),art:Fp(n.art),paper:Xr(Yi,n.paper,""),weight:n.weight?Nn(n.weight,60,350,140):0}}function Op(n={},e=600){return n=n||{},{...Ep(n,e),weight:Nn(n.weight,60,350,140),finish:Xr(ov,n.finish,"plain"),strength:Nn(n.strength,0,100,80),wear:Nn(n.wear,0,100,0),ribbon:Nn(n.ribbon,0,e,0),ribbonColor:Np(n.ribbonColor,"#da3524"),media:Object.fromEntries(hv.map(t=>[t,Fp(n.media?.[t])])),leaves:Up(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>dv(t,e)),scenes:Up(n.scenes,32).map(t=>fv(t,e)),volume:Nn(n.volume,0,100,50),fx:n.fx!==!1}}function Bp(n,e=140,t=Yi.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:n.depth*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function zp(n){return n.reduce((e,t)=>e+t.seconds,0)}function kp(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function xc(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:Wr((t-e[i])/n[i].seconds,0,1,0)}}var Xa=class extends Error{constructor(){super(...arguments);gp(this,"name","PublicationError")}};var Vp={studio:1,soft:4,contrast:0},sf=[...Object.keys(_s),"show","fan","ring","wave","tunnel","table","archive"],pv=["case","studio","read","orbit",...sf];function mv(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Op(n.design,e),paper:typeof t=="string"&&Object.hasOwn(Yi,t)?t:"silk",light:Object.hasOwn(Vp,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:pv.includes(o)?o:"case",...Tp(n,e)}}function yc(n,e,t){let i=mv(n,t);return i.vellum=vp(e,i.vellum,t),i}function Bs({view:n,start:e,light:t}){return{mode:n==="case"?"spine":sf.includes(n)?"orbit":n,page:e,look:Vp[t],one:!1,focus:"case",angle:sf.includes(n)?n:"spread"}}function gv({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Xa("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=xp(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function xv(n,e,t){let i=new Map,s=new Map;function r(o,a){let l=a==="hd"?s:i;if(l.has(o))return l.get(o);let c=new Image;c.decoding="async",c.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=c.decode().then(()=>c).catch(h=>{throw l.get(o)===u&&l.delete(o),h});return l.set(o,u),l.size>(a==="hd"?2:16)&&l.delete(l.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=await r(o+1,a<=640?"mini":"hd"),c=document.createElement("canvas");return c.width=l.naturalWidth,c.height=l.naturalHeight,c.getContext("2d",{alpha:!1}).drawImage(l,0,0),{canvas:c}}}}var vc;function vv(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(vc||(vc=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{vc=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),vc)}function yv(n,e,t){let i=new Map,s=!1;function r(){for(let[a,l]of i){if(!s&&i.size<=3)break;l.users===0&&(i.delete(a),l.loading.then(c=>c.close()).catch(()=>{}))}}async function o(a){let l="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[c,u]=await Promise.all([vv(),fetch(l).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return c.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,l){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=Math.floor(a/6),u=i.get(c)||{loading:o(c),users:0};i.delete(c),i.set(c,u),u.users++;try{let h=await u.loading;return l?await h.render(a%6,l,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(c)===u&&i.delete(c),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function _v(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(l=>{t.onsubmit=async c=>{if(c.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,l(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Hp(n){let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return Sp(yc);if(!e&&!t)throw new Xa("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await _v(t,s)),!r.ok)throw new Xa(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:l}=gv(o);if(!e&&o.download&&typeof document<"u"){let c=document.getElementById("downloadPdf");c.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),c.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:c=>"/api?"+new URLSearchParams({op:"art",...i,file:c}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:yc(o.settings,l,a),source:o.format==="sheets"?yv(i,o.versionId,o.count):xv(i,o.versionId,o.count),total:a,split:l,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function Gp(n){if(Va(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=_p(s.map(o=>o||{}),i.map(o=>t[o]));return Va(r)?{...r,estimated:n.estimated}:{w:Fs,h:1,estimated:!0}}function Wp({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,l=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function c(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&l("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,l("open")),i!==t&&(l("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():c()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():c()}).observe(document.documentElement)),setInterval(()=>{c(),u()},3e4),f=>{f!==t&&(c(),t=f,u())}}var ei=["archive","tunnel","wave",...Object.keys(_s)],Mv=2350,bv=2380,zs=n=>Math.min(1,Math.max(0,n)),Zi=n=>Math.atan2(Math.sin(n),Math.cos(n)),Xp=(n,e)=>Math.max(3.99/e,5.68/n);function _c(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function ct(n){let e=zs(n);return e*e*(3-2*e)}function qp(n,e){let t=1-ct(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Yp(n=!1){let e="wave",t=0,i=0,s=0,r=0,o="book",a=!n,l=1,c=ei.map(f=>+(f===e)),u=c,h=!1;return{get target(){return e},get goal(){return o},get moving(){return a},get active(){return o==="out"||s>0},get finale(){return o==="closed"||r>0},get running(){return h?!1:o==="closed"?r<1:o==="out"?r>0||s<1||l<1||a:s>0||r>0},pause(){a=!a,h=!a&&o==="out"},show(f,d=null){ei.indexOf(f)!==-1&&(h=!1,f!==e&&(u=c.slice(),l=s>0&&!n?0:1,e=f,l===1&&(c=ei.map(x=>+(x===f)))),o!=="out"&&(a=!n),o="out",d&&(t=d.clock,i=f==="tunnel"?d.travel:0,a=d.moving),n&&(s=1,r=0))},seek(f){o!=="out"||s<1||l<1||!Number.isFinite(f)||(e==="wave"&&(t=f),e==="tunnel"&&(i=f))},gather(f=!1){h=!1,o=f?"closed":"book",n&&(s=0,r=f?1:0)},reset(){s=r=t=i=0,o="book",l=1,h=!1,c=ei.map(f=>+(f===e))},tick(f){if(h&&(f=0),o!=="closed"&&r>0?r=zs(r-f/1380):o!=="out"&&s>0?s=zs(s-f/1760):o==="closed"?r=zs(r+f/bv):o==="out"&&(s=zs(s+f/Mv)),l<1){l=zs(l+f/1450);let d=ct(l);c=u.map((m,x)=>m+(+(ei[x]===e)-m)*d)}return a&&s>0&&(t+=f/1e3,i+=f/1e3*ct((c[1]-.7)/.3)*ct((s-.7)/.3)),(!s||!c[1]&&e!=="tunnel")&&(i=0),!s&&o!=="out"&&(t=0,l=1,c=ei.map(d=>+(d===e))),{expanded:s,clock:t,travel:i,weights:c,shut:ct(r/.52),dark:ct((r-.67)/.33)}}}}function Zp(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let l=Math.floor(a/i),c=a%i,u=Math.min(i,n.length-l*i),h=(c+(l%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let m=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+m*1.012)*r,y:((s-1)/2-l)*3.55*r,row:l,scale:r})}}return o}var rf=["table","glass","fan","ring"],Mc=n=>n==="fan"||n==="ring",qa=n=>rf.includes(n),Jp=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),of=(n,e)=>n-e*Math.round(n/e);function bc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,l)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:l===0?-1:1})}),{rows:n,pages:e}}var $p=n=>qa(n)||n==="show";function Kp(n,e,t){let i=zs(t),s=n.seam*.38,r=1-e.seam*.38,o=ct((i-s)/(r-s)),a=n.seam>0?1-ct(i/Math.max(.001,s)):ct((i-r)/Math.max(.001,1-r)),l=n.seam>0?n.seam*a:e.seam*a,c={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:l};for(let h in c){let f=n.seam?c[h]:n[h],d=e.seam?c[h]:e[h],m=h==="yaw"||h==="tilt",x=f+(m?Zi(d-f):d-f)*o,g=(n.seam?n:e)[h]-x;u[h]=x+(m?Zi(g):g)*a}return i===0?{...n}:i===1?{...e}:u}function jp(n,e,t){if(n<1||n>e)return 0;let i=mr(t,n),s=ys(t,ys(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Qp(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&Mc(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,l=0,c=null){r.layout=Mc(o)?o:"table",r.active=!0,r.lit=o==="glass",c&&(r.sequence=c),r.count=r.paired?r.sequence.rows.length:l,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let l=Math.max(0,a<0?e.length-1:a);l<e.length;l++)i(e[l]).order=l+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,l=(h,f,d,m,x=1/0)=>{let g=d-h[f];if(g===0)return;let p=n?1:1-Math.exp(-o/m),_=n?g:Math.max(-x,Math.min(x,g*p));h[f]=Math.abs(g)<6e-4?d:h[f]+_,a=!0};if(l(r,"level",+r.active,r.active?135:210),l(r,"glass",+r.lit,120),l(r,"fan",+(r.active&&r.layout==="fan"),153),l(r,"ring",+(r.active&&r.layout==="ring"),153),l(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),m=f?of(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?m:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=m,a=!0):(r.fan?l(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?l(r,"ringAt",r.ringAt+m,r.scrubbing?36:122,d*.88):r.ringAt+=m),l(r,"spread",r.aperture,90),l(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let c=r.close||(r.preview!=null?r.selected:0),u=c&&[...t].some(([h,f])=>h!==c&&f.focus>.012);for(let[h,f]of t){l(f,"x",f.dx,h===r.held?23:110),l(f,"y",f.dy,h===r.held?23:110),l(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,m=u?0:d?r.preview:+(r.close===h);l(f,"focus",m,d?32:c!==h&&c?49:108),l(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var em=[0,5,10,15,22,28,34,40];function tm(n,e,t=null){t&&(e=t.pages[e].first),n=zs(n/40)*40;let i=(c,u)=>ct((n-c)/(u-c)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),l={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:l,anchor:n>=34?e:0}}function wc(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var im=["case","seam","reverse",...rf,"show",...ei],sm={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},rm={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},nm={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(sm).map(([n,e])=>[e,n]))};function ks(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function Vs(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:ks(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Sc({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},l=600,c=!1,u=1){let h="#"+sm[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&im.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let m=ks(e,l,c);return m.length===1?e===1?h:h+"/spread/"+e:h+"/"+m.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function om(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,l]=s.split("/"),c=Object.hasOwn(nm,o)?nm[o]:"studio",u=new URLSearchParams(r),h=l||a||u.get("page")||"",f=(y,v,T)=>/^\d+$/.test(y)?Math.min(v,Math.max(1,Number(y))):Math.min(T,v);if(o==="frames"){let y=f(a,7,2)-1,v=y===4?"seam":"case";return{mode:y<4?"studio":y===6?"orbit":"spine",angle:y===6?"reverse":"spread",top:!1,page:1,one:!1,look:y,focus:v,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),m=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=c==="read"?!m&&(!!h||o==="page"||t):t,g=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=c==="orbit"&&im.includes(u.get("view"))?u.get("view"):"spread";return{mode:c,angle:_,top:c==="studio"&&u.get("view")==="top",page:c==="spine"?f(u.get("page")||"",e,1):d,one:x,look:g,focus:p,individual:u.get("view")==="pages"}}function af(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var Ya=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function am(n,e,t){let{across:i,down:s}=af(e,t,n.axis);return Ya(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!Ya(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function lm(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function cm(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function um(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Mn=n=>document.getElementById(n),qr=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function hm({fit:n,open:e,changed:t,close:i}){let s=Mn("thumbs"),r=Mn("gallery"),o=Mn("goto"),a=0,l,c,u=!1,h=0,f=1,d,m=()=>!s.hidden;function x(A,P,w){let M=qr("a",w);return M.href=Sc(A,c.total,c.split),M.setAttribute("aria-label",P),M.title=P,M.onclick=R=>{R.ctrlKey||R.metaKey||R.shiftKey||R.altKey||(R.preventDefault(),f=A.page,t(f,u),e(A))},M}function g(){let A=innerWidth<610,P=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),w=A?u?4:2:Math.max(2,Math.floor((P+14)/(u?121:195))),M=Math.max(u?2:1,Math.min(u?20:12,Math.floor(P/(u?72:112)))),R=Math.min(M,Math.max(u?2:1,w-h*(u?2:1)));r.style.setProperty("--cols",R),Mn("fpMinus").disabled=h<=-2||R>=M,Mn("fpPlus").disabled=R<=(u?2:1)}function p(A,P=!0){f=Math.max(1,Math.min(c.total,Math.round(A)||1)),o.value=f;for(let M of r.querySelectorAll(".current"))M.classList.remove("current");let w=Mn("leaf-"+f)?.closest(".fp-tile");if(w&&(w.classList.add("current"),P)){let M=w.getBoundingClientRect(),R=Mn("fpHead").getBoundingClientRect().height;s.scrollTop+=M.top-(s.clientHeight+R-M.height)/2}}function _(){let A=qr("img","");return A.src="icon.svg",A.alt="",A.loading="lazy",A.decoding="async",A}function y(){for(let A of r.querySelectorAll("canvas"))A.width=A.height=1}function v(A){l?.disconnect();let P=++a,{total:w,pdf:M,split:R}=c,N=Vs(w,u,R),G=new Set,$=new Set,W=new Set,ie=new Map,ge=innerWidth<=760?2:4,ne=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/w)));async function Ce(){for(;P===a&&W.size<ge&&G.size;){let ye=G.values().next().value;if(G.delete(ye),!ye.isConnected||!$.has(ye)||W.has(ye))continue;let Ze=Number(ye.dataset.p),{ix:te,pair:z,right:re}=c.sourceLayer(R,Ze);W.add(ye);let D;try{let F=ie.get(te)||{users:0,ready:M.render(te,z?620:440)};F.users++,ie.set(te,F);let j;try{if({canvas:j}=await F.ready,P!==a||!$.has(ye))continue;D=n(j,z,re,ne)}finally{--F.users===0&&(ie.delete(te),j&&(j.width=j.height=1))}let we=await yp(Ze,D,{source:M,fit:n,split:R,total:w},c.settings);P===a&&$.has(ye)?ye.replaceChildren(we):we.width=we.height=1}catch{D&&(D.width=D.height=1),P===a&&$.has(ye)&&(ye.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+Ze)}finally{W.delete(ye)}}}l=new IntersectionObserver(ye=>{if(P===a){for(let{target:Ze,isIntersecting:te}of ye)if(te)$.add(Ze),!W.has(Ze)&&!Ze.querySelector("canvas")&&G.add(Ze);else{$.delete(Ze),G.delete(Ze);let z=Ze.querySelector("canvas");z&&(z.width=z.height=1,Ze.replaceChildren(_()))}for(let Ze=W.size;Ze<ge&&G.size;Ze++)Ce()}},{root:s,rootMargin:"240px"}),y(),r.replaceChildren(),r.classList.toggle("leaves",u),Mn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Mn("fpCount").textContent=w+" \u0441\u0442\u0440.";for(let ye of[Mn("fpPages"),Mn("fpPairs")]){let Ze=u===(ye.id==="fpPages");ye.classList.toggle("on",Ze),ye.setAttribute("aria-pressed",Ze)}let Oe=document.createDocumentFragment();for(let ye of N){let Ze=ye[0],te=ye.length===1,z=Ze===1||!!R?.rows,re=qr("article","fp-tile"),D=x({mode:"read",page:Ze,one:u},te?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+Ze:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ye.join("\u2013"),"fp-image"),F=qr("div","fp-line");!u&&te&&z&&D.append(qr("span","fp-empty"));for(let we of ye){let pe=qr("span","fp-leaf");pe.id="leaf-"+we,pe.dataset.p=we,pe.append(_()),D.append(pe),l.observe(pe);let _e=x({mode:"read",page:we,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+we,"fp-page");_e.textContent=we,F.append(_e)}!u&&te&&!z&&D.append(qr("span","fp-empty"));let j=x({mode:"studio",page:Ze},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ye.join("\u2013"),"fp-3d");j.textContent="3D",F.insertBefore(j,F.children[1]||null),te&&!u&&z&&F.prepend(j),re.append(D,F),Oe.append(re)}r.append(Oe),g(),s.scrollTop=0,p(f,A)}function T(A){p(A),t(f,u)}function E(A){A!==u&&(u=A,h=0,v(!0),t(f,u))}return Mn("fpPairs").onclick=()=>E(!1),Mn("fpPages").onclick=()=>E(!0),Mn("fpMinus").onclick=()=>{h--,g(),p(f)},Mn("fpPlus").onclick=()=>{h++,g(),p(f)},Mn("jump").onclick=()=>e({mode:"read",page:Math.min(c.total,Math.max(1,Math.round(+o.value)||1)),one:!0}),o.onkeydown=A=>{A.key==="Enter"&&(A.preventDefault(),Mn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=c.total){let A=o.value;T(+A),o.value=A}},Mn("closethumbs").onclick=i,window.addEventListener("resize",()=>{m()&&g()}),{active:m,show(A,P=!1){m()||(d=document.activeElement),c=A,f=A.page,u=A.individual,h=0,o.max=A.total,s.hidden=!1,Mn("hud").inert=!0,Mn("scene").inert=!0,v(A.center),P?(o.focus(),o.select()):Mn("closethumbs").focus({preventScroll:!0})},hide(){m()&&(a++,l?.disconnect(),l=null,y(),s.hidden=!0,r.replaceChildren(),Mn("hud").inert=!1,Mn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Hm=0,qf=1,Gm=2;var Ul=1,Wm=2,bs=3,ls=0,si=1,wn=2,Ks=0,Qr=1,Yf=2,Zf=3,Jf=4,Xm=5,Sr=100,qm=101,Ym=102,Zm=103,Jm=104,$m=200,Km=201,jm=202,Qm=203,Jc=204,$c=205,eg=206,tg=207,ng=208,ig=209,sg=210,rg=211,og=212,ag=213,lg=214,wu=0,Su=1,Tu=2,eo=3,Au=4,Eu=5,Cu=6,Ru=7,$f=0,cg=1,ug=2,js=0,hg=1,fg=2,dg=3,pg=4,mg=5,gg=6,xg=7;var Kf=300,co=301,uo=302,Iu=303,Pu=304,Fl=306,Zs=1e3,wr=1001,Zo=1002,Si=1003,vg=1004;var Nl=1005;var mi=1006,Du=1007;var ws=1008;var hs=1009,jf=1010,Qf=1011,aa=1012,Lu=1013,Rr=1014,Ss=1015,la=1016,Uu=1017,Fu=1018,ca=1020,ed=35902,td=35899,nd=1021,id=1022,Ai=1023,Jo=1026,ua=1027,sd=1028,Nu=1029,rd=1030,Ou=1031;var Bu=1033,Ol=33776,Bl=33777,zl=33778,kl=33779,zu=35840,ku=35841,Vu=35842,Hu=35843,Gu=36196,Wu=37492,Xu=37496,qu=37808,Yu=37809,Zu=37810,Ju=37811,$u=37812,Ku=37813,ju=37814,Qu=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,lh=36495,ch=36283,uh=36284,hh=36285,fh=36286;var sl=2300,Kc=2301,Zc=2302,Uf=2400,Ff=2401,Nf=2402;var yg=3200,_g=3201;var od=0,Mg=1,Qs="",gn="srgb",to="srgb-linear",rl="linear",tn="srgb";var Kr=7680;var Of=519,bg=512,wg=513,Sg=514,ad=515,Tg=516,Ag=517,Eg=518,Cg=519,Bf=35044,ho=35048;var ld="300 es",as=2e3,ol=2001;var Js=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fm=1234567,el=Math.PI/180,$o=180/Math.PI;function fo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function Nt(n,e,t){return Math.max(e,Math.min(t,n))}function cd(n,e){return(n%e+e)%e}function wv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Sv(n,e,t){return n!==e?(t-n)/(e-n):0}function tl(n,e,t){return(1-t)*n+t*e}function Tv(n,e,t,i){return tl(n,e,1-Math.exp(-t*i))}function Av(n,e=1){return e-Math.abs(cd(n,e*2)-e)}function Ev(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Rv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Iv(n,e){return n+Math.random()*(e-n)}function Pv(n){return n*(.5-Math.random())}function Dv(n){n!==void 0&&(fm=n);let e=fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lv(n){return n*el}function Uv(n){return n*$o}function Fv(n){return(n&n-1)===0&&n!==0}function Nv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ov(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ud={DEG2RAD:el,RAD2DEG:$o,generateUUID:fo,clamp:Nt,euclideanModulo:cd,mapLinear:wv,inverseLerp:Sv,lerp:tl,damp:Tv,pingpong:Av,smoothstep:Ev,smootherstep:Cv,randInt:Rv,randFloat:Iv,randFloatSpread:Pv,seededRandom:Dv,degToRad:Lv,radToDeg:Uv,isPowerOfTwo:Fv,ceilPowerOfTwo:Nv,floorPowerOfTwo:Ov,setQuaternionFromProperEuler:Bv,normalize:pi,denormalize:qo},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==m){let g=1-a,p=l*f+c*d+u*m+h*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,p*_);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let v=a*_;if(l=l*g+f*v,c=c*g+d*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lf.copy(this).projectOnVector(e),this.sub(lf)}reflect(e){return this.sub(lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new U,dm=new ti,It=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],T=s[2],E=s[5],A=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*g+a*y+l*E,r[6]=o*p+a*v+l*A,r[1]=c*x+u*_+h*T,r[4]=c*g+u*y+h*E,r[7]=c*p+u*v+h*A,r[2]=f*x+d*_+m*T,r[5]=f*g+d*y+m*E,r[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cf.makeScale(e,t)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cf=new It;function hd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rg(){let n=al("canvas");return n.style.display="block",n}var pm={};function Ko(n){n in pm||(pm[n]=!0,console.warn(n))}function Ig(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var mm=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gm=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zv(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qs?rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:rl,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:tn,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var Wt=zv();function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Uo,jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Uo===void 0&&(Uo=al("canvas")),Uo.width=e.width,Uo.height=e.height;let s=Uo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Uo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=al("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ys(t[i]/255)*255):t[i]=Ys(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kv=0,jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uf(s[o].image)):r.push(uf(s[o]))}else r=uf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vv=0,hf=new U,dn=class n extends Js{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wr,s=wr,r=mi,o=ws,a=Ai,l=hs,c=n.DEFAULT_ANISOTROPY,u=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=fo(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Kf;dn.DEFAULT_ANISOTROPY=1;var Kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,T=(p+1)/2,E=(u+f)/4,A=(h+x)/4,P=(m+g)/4;return y>v&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=P/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends Js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new dn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ll=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eu=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),Ac.subVectors(this.max,Za),Fo.subVectors(e.a,Za),No.subVectors(e.b,Za),Oo.subVectors(e.c,Za),gr.subVectors(No,Fo),xr.subVectors(Oo,No),Yr.subVectors(Fo,Oo);let t=[0,-gr.z,gr.y,0,-xr.z,xr.y,0,-Yr.z,Yr.y,gr.z,0,-gr.x,xr.z,0,-xr.x,Yr.z,0,-Yr.x,-gr.y,gr.x,0,-xr.y,xr.x,0,-Yr.y,Yr.x,0];return!ff(t,Fo,No,Oo,Ac)||(t=[1,0,0,0,1,0,0,0,1],!ff(t,Fo,No,Oo,Ac))?!1:(Ec.crossVectors(gr,xr),t=[Ec.x,Ec.y,Ec.z],ff(t,Fo,No,Oo,Ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hs=[new U,new U,new U,new U,new U,new U,new U,new U],ss=new U,Tc=new Tr,Fo=new U,No=new U,Oo=new U,gr=new U,xr=new U,Yr=new U,Za=new U,Ac=new U,Ec=new U,Zr=new U;function ff(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zr.fromArray(n,r);let a=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),u=i.dot(Zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Hv=new Tr,Ja=new U,df=new U,no=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);let t=Ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(df.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(df)),this.expandByPoint(Ja.copy(e.center).sub(df))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gs=new U,pf=new U,Cc=new U,vr=new U,mf=new U,Rc=new U,gf=new U,Qo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pf.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(pf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),a=vr.dot(this.direction),l=-vr.dot(Cc),c=vr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pf).addScaledVector(Cc,f),d}intersectSphere(e,t){Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){mf.subVectors(t,e),Rc.subVectors(i,e),gf.crossVectors(mf,Rc);let o=this.direction.dot(gf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vr.subVectors(this.origin,e);let l=a*this.direction.dot(Rc.crossVectors(vr,Rc));if(l<0)return null;let c=a*this.direction.dot(mf.cross(vr));if(c<0||l+c>o)return null;let u=-a*vr.dot(gf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bo.setFromMatrixColumn(e,0).length(),r=1/Bo.setFromMatrixColumn(e,1).length(),o=1/Bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gv,e,Wv)}lookAt(e,t,i){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),yr.crossVectors(i,Ui),yr.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),yr.crossVectors(i,Ui)),yr.normalize(),Ic.crossVectors(Ui,yr),s[0]=yr.x,s[4]=Ic.x,s[8]=Ui.x,s[1]=yr.y,s[5]=Ic.y,s[9]=Ui.y,s[2]=yr.z,s[6]=Ic.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],T=i[15],E=s[0],A=s[4],P=s[8],w=s[12],M=s[1],R=s[5],N=s[9],G=s[13],$=s[2],W=s[6],ie=s[10],ge=s[14],ne=s[3],Ce=s[7],Oe=s[11],ye=s[15];return r[0]=o*E+a*M+l*$+c*ne,r[4]=o*A+a*R+l*W+c*Ce,r[8]=o*P+a*N+l*ie+c*Oe,r[12]=o*w+a*G+l*ge+c*ye,r[1]=u*E+h*M+f*$+d*ne,r[5]=u*A+h*R+f*W+d*Ce,r[9]=u*P+h*N+f*ie+d*Oe,r[13]=u*w+h*G+f*ge+d*ye,r[2]=m*E+x*M+g*$+p*ne,r[6]=m*A+x*R+g*W+p*Ce,r[10]=m*P+x*N+g*ie+p*Oe,r[14]=m*w+x*G+g*ge+p*ye,r[3]=_*E+y*M+v*$+T*ne,r[7]=_*A+y*R+v*W+T*Ce,r[11]=_*P+y*N+v*ie+T*Oe,r[15]=_*w+y*G+v*ge+T*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=h*g*c-x*f*c+x*l*d-a*g*d-h*l*p+a*f*p,y=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,v=u*x*c-m*h*c+m*a*d-o*x*d-u*a*p+o*h*p,T=m*h*l-u*x*l-m*a*f+o*x*f+u*a*g-o*h*g,E=t*_+i*y+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*A,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*A,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*A,e[4]=y*A,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*A,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*A,e[12]=T*A,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*A,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*A,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,_=l*c,y=l*u,v=l*h,T=i.x,E=i.y,A=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+y)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bo.set(s[0],s[1],s[2]).length(),o=Bo.set(s[4],s[5],s[6]).length(),a=Bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rs.copy(this);let c=1/r,u=1/o,h=1/a;return rs.elements[0]*=c,rs.elements[1]*=c,rs.elements[2]*=c,rs.elements[4]*=u,rs.elements[5]*=u,rs.elements[6]*=u,rs.elements[8]*=h,rs.elements[9]*=h,rs.elements[10]*=h,t.setFromRotationMatrix(rs),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=as,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===as)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ol)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=as,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===as)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ol)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bo=new U,rs=new Ot,Gv=new U(0,0,0),Wv=new U(1,1,1),yr=new U,Ic=new U,Ui=new U,xm=new Ot,vm=new ti,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vm.setFromEuler(this),this.setFromQuaternion(vm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xv=0,ym=new U,zo=new ti,Ws=new Ot,Pc=new U,$a=new U,qv=new U,Yv=new ti,_m=new U(1,0,0),Mm=new U(0,1,0),bm=new U(0,0,1),wm={type:"added"},Zv={type:"removed"},ko={type:"childadded",child:null},xf={type:"childremoved",child:null},ni=class n extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Ti,i=new ti,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new It}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.multiply(zo),this}rotateOnWorldAxis(e,t){return zo.setFromAxisAngle(e,t),this.quaternion.premultiply(zo),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(bm,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt($a,Pc,this.up):Ws.lookAt(Pc,$a,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),zo.setFromRotationMatrix(Ws),this.quaternion.premultiply(zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wm),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zv),xf.child=e,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wm),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ni.DEFAULT_UP=new U(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var os=new U,Xs=new U,vf=new U,qs=new U,Vo=new U,Ho=new U,Sm=new U,yf=new U,_f=new U,Mf=new U,bf=new Kt,wf=new Kt,Sf=new Kt,br=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),os.subVectors(e,t),s.cross(os);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){os.subVectors(s,t),Xs.subVectors(i,t),vf.subVectors(e,t);let o=os.dot(os),a=os.dot(Xs),l=os.dot(vf),c=Xs.dot(Xs),u=Xs.dot(vf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qs.x),l.addScaledVector(o,qs.y),l.addScaledVector(a,qs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return bf.setScalar(0),wf.setScalar(0),Sf.setScalar(0),bf.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bf,r.x),o.addScaledVector(wf,r.y),o.addScaledVector(Sf,r.z),o}static isFrontFacing(e,t,i,s){return os.subVectors(i,t),Xs.subVectors(e,t),os.cross(Xs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),os.cross(Xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vo.subVectors(s,i),Ho.subVectors(r,i),yf.subVectors(e,i);let l=Vo.dot(yf),c=Ho.dot(yf);if(l<=0&&c<=0)return t.copy(i);_f.subVectors(e,s);let u=Vo.dot(_f),h=Ho.dot(_f);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Vo,o);Mf.subVectors(e,r);let d=Vo.dot(Mf),m=Ho.dot(Mf);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ho,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Sm.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Sm,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Vo,o).addScaledVector(Ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function Tf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Wt.workingColorSpace){if(e=cd(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Tf(o,r,e+1/3),this.g=Tf(o,r,e),this.b=Tf(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=Pg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Wt.workingToColorSpace(ui.copy(this),e),Math.round(Nt(ui.r*255,0,255))*65536+Math.round(Nt(ui.g*255,0,255))*256+Math.round(Nt(ui.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(ui.copy(this),t);let i=ui.r,s=ui.g,r=ui.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=gn){Wt.workingToColorSpace(ui.copy(this),e);let t=ui.r,i=ui.g,s=ui.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Dc);let i=tl(_r.h,Dc.h,t),s=tl(_r.s,Dc.s,t),r=tl(_r.l,Dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new wt;wt.NAMES=Pg;var Jv=0,$s=class extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=Qr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==Sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cl=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var On=new U,Lc=new Ye,$v=0,fn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$v++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=Ss,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qo(t,this.array)),t}setX(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qo(t,this.array)),t}setY(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qo(t,this.array)),t}setW(e,t){return this.normalized&&(t=pi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array),s=pi(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pi(t,this.array),i=pi(i,this.array),s=pi(s,this.array),r=pi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bf&&(e.usage=this.usage),e}};var ul=class extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hl=class extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xt=class extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kv=0,Ji=new Ot,Af=new ni,Go=new U,Fi=new Tr,Ka=new Tr,$n=new U,An=class n extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?hl:ul)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new It().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Fi.min,Ka.min),Fi.expandByPoint($n),$n.addVectors(Fi.max,Ka.max),Fi.expandByPoint($n)):(Fi.expandByPoint(Ka.min),Fi.expandByPoint(Ka.max))}Fi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$n.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(e,c),$n.add(Go)),s=Math.max(s,i.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,f=new Ye,d=new Ye,m=new Ye,x=new U,g=new U;function p(P,w,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),a[P].add(x),a[w].add(x),a[M].add(x),l[P].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){let M=_[P],R=M.start,N=M.count;for(let G=R,$=R+N;G<$;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new U,v=new U,T=new U,E=new U;function A(P){T.fromBufferAttribute(s,P),E.copy(T);let w=a[P];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(E,w);let R=v.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,w=_.length;P<w;++P){let M=_[P],R=M.start,N=M.count;for(let G=R,$=R+N;G<$;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new fn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tm=new Ot,Jr=new Qo,Uc=new no,Am=new U,Fc=new U,Nc=new U,Oc=new U,Ef=new U,Bc=new U,Em=new U,zc=new U,nn=class extends ni{constructor(e=new An,t=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ef.fromBufferAttribute(h,e),o?Bc.addScaledVector(Ef,u):Bc.addScaledVector(Ef.sub(t),u))}t.add(Bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),Jr.copy(e.ray).recast(e.near),!(Uc.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Uc,Am)===null||Jr.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(Tm.copy(r).invert(),Jr.copy(e.ray).applyMatrix4(Tm),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let E=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);s=kc(this,p,e,i,c,u,h,E,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=kc(this,o,e,i,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let E=v,A=v+1,P=v+2;s=kc(this,p,e,i,c,u,h,E,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=kc(this,o,e,i,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jv(n,e,t,i,s,r,o,a){let l;if(e.side===si?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;zc.copy(a),zc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:n}}function kc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Fc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Oc);let u=jv(n,e,t,i,Fc,Nc,Oc,Em);if(u){let h=new U;br.getBarycoord(Em,Fc,Nc,Oc,h),s&&(u.uv=br.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(u.uv1=br.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(u.normal=br.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};br.getNormal(Fc,Nc,Oc,f.normal),u.face=f,u.barycoord=h}return u}var ii=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function m(x,g,p,_,y,v,T,E,A,P,w){let M=v/A,R=T/P,N=v/2,G=T/2,$=E/2,W=A+1,ie=P+1,ge=0,ne=0,Ce=new U;for(let Oe=0;Oe<ie;Oe++){let ye=Oe*R-G;for(let Ze=0;Ze<W;Ze++){let te=Ze*M-N;Ce[x]=te*_,Ce[g]=ye*y,Ce[p]=$,c.push(Ce.x,Ce.y,Ce.z),Ce[x]=0,Ce[g]=0,Ce[p]=E>0?1:-1,u.push(Ce.x,Ce.y,Ce.z),h.push(Ze/A),h.push(1-Oe/P),ge+=1}}for(let Oe=0;Oe<P;Oe++)for(let ye=0;ye<A;ye++){let Ze=f+ye+W*Oe,te=f+ye+W*(Oe+1),z=f+(ye+1)+W*(Oe+1),re=f+(ye+1)+W*Oe;l.push(Ze,te,re),l.push(te,z,re),ne+=6}a.addGroup(d,ne,w),d+=ne,f+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function po(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fi(n){let e={};for(let t=0;t<n.length;t++){let i=po(n[t]);for(let s in i)e[s]=i[s]}return e}function Qv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var Dg={clone:po,merge:fi},ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ey,this.fragmentShader=ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=Qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fl=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=as,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mr=new U,Cm=new Ye,Rm=new Ye,hi=class extends fl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Rm),t.subVectors(Rm,Cm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wo=-90,Xo=1,tu=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(Wo,Xo,e,t);s.layers=this.layers,this.add(s);let r=new hi(Wo,Xo,e,t);r.layers=this.layers,this.add(r);let o=new hi(Wo,Xo,e,t);o.layers=this.layers,this.add(o);let a=new hi(Wo,Xo,e,t);a.layers=this.layers,this.add(a);let l=new hi(Wo,Xo,e,t);l.layers=this.layers,this.add(l);let c=new hi(Wo,Xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},dl=class extends dn{constructor(e=[],t=co,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new dl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Ks});r.uniforms.tEquirect.value=t;let o=new nn(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=mi),new tu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Vn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var io=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ar=class extends dn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Si,u=Si,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cf=new U,iy=new U,sy=new It,Ms=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cf.subVectors(i,t).cross(iy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Cf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sy.getNormalMatrix(e),s=this.coplanarPoint(Cf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new no,ry=new Ye(.5,.5),Vc=new U,na=class{constructor(e=new Ms,t=new Ms,i=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=as,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,p-m,T-_).normalize(),s[1].setComponents(c+o,d+u,p+m,T+_).normalize(),s[2].setComponents(c+a,d+h,p+x,T+y).normalize(),s[3].setComponents(c-a,d-h,p-x,T-y).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,T-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-v).normalize(),t===as)s[5].setComponents(c+l,d+f,p+g,T+v).normalize();else if(t===ol)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let t=ry.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Vc.x=s.normal.x>0?e.max.x:e.min.x,Vc.y=s.normal.y>0?e.max.y:e.min.y,Vc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ia=class extends $s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},iu=new U,su=new U,Im=new Ot,ja=new Qo,Hc=new no,Rf=new U,Pm=new U,ru=class extends ni{constructor(e=new An,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)iu.fromBufferAttribute(t,s-1),su.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=iu.distanceTo(su);e.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;Im.copy(s).invert(),ja.copy(e.ray).applyMatrix4(Im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=u.getX(x),_=u.getX(x+1),y=Gc(this,e,ja,l,p,_,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=Gc(this,e,ja,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Gc(this,e,ja,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Gc(this,e,ja,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(iu.fromBufferAttribute(a,s),su.fromBufferAttribute(a,r),t.distanceSqToSegment(iu,su,Rf,Pm)>i)return;Rf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rf);if(!(c<e.near||c>e.far))return{distance:c,point:Pm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Dm=new U,Lm=new U,pl=class extends ru{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dm.fromBufferAttribute(t,s),Lm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dm.distanceTo(Lm);e.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cs=class extends dn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends dn{constructor(e,t,i=Rr,s,r,o,a=Si,l=Si,c,u=Jo,h=1){if(u!==Jo&&u!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ml=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gl=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){let v=new U,T=new U,E=0,A=(t-e)/i;for(let P=0;P<=r;P++){let w=[],M=P/r,R=M*(t-e)+e;for(let N=0;N<=s;N++){let G=N/s,$=G*l+a,W=Math.sin($),ie=Math.cos($);T.x=R*W,T.y=-M*i+g,T.z=R*ie,h.push(T.x,T.y,T.z),v.set(W,A,ie).normalize(),f.push(v.x,v.y,v.z),d.push(G,1-M),w.push(m++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=x[w][P],R=x[w+1][P],N=x[w+1][P+1],G=x[w][P+1];(e>0||w!==0)&&(u.push(M,R,G),E+=3),(t>0||w!==r-1)&&(u.push(R,N,G),E+=3)}c.addGroup(p,E,0),p+=E}function y(v){let T=m,E=new Ye,A=new U,P=0,w=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let R=m;for(let N=0;N<=s;N++){let $=N/s*l+a,W=Math.cos($),ie=Math.sin($);A.x=w*ie,A.y=g*M,A.z=w*W,h.push(A.x,A.y,A.z),f.push(0,M,0),E.x=W*.5+.5,E.y=ie*.5*M+.5,d.push(E.x,E.y),m++}for(let N=0;N<s;N++){let G=T+N,$=R+N;v===!0?u.push($,$+1,G):u.push($+1,$,G),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new Ot;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sa=class extends Ni{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ou=class extends sa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Wc=new U,If=new dd,Pf=new dd,Df=new dd,us=class extends Ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),c=Wc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),If.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),Pf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),Df.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(If.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Pf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Df.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(If.calc(l),Pf.calc(l),Df.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Um(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function oy(n,e){let t=1-n;return t*t*e}function ay(n,e){return 2*(1-n)*n*e}function ly(n,e){return n*n*e}function nl(n,e,t,i){return oy(n,e)+ay(n,t)+ly(n,i)}function cy(n,e){let t=1-n;return t*t*t*e}function uy(n,e){let t=1-n;return 3*t*t*n*e}function hy(n,e){return 3*(1-n)*n*n*e}function fy(n,e){return n*n*n*e}function il(n,e,t,i,s){return cy(n,e)+uy(n,t)+hy(n,i)+fy(n,s)}var xl=class extends Ni{constructor(e=new Ye,t=new Ye,i=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(il(e,s.x,r.x,o.x,a.x),il(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends Ni{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(il(e,s.x,r.x,o.x,a.x),il(e,s.y,r.y,o.y,a.y),il(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Ni{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends Ni{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Ni{constructor(e=new Ye,t=new Ye,i=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(nl(e,s.x,r.x,o.x),nl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Ni{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(nl(e,s.x,r.x,o.x),nl(e,s.y,r.y,o.y),nl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Um(a,l.x,c.x,u.x,h.x),Um(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:ou,CatmullRomCurve3:us,CubicBezierCurve:xl,CubicBezierCurve3:au,EllipseCurve:sa,LineCurve:vl,LineCurve3:lu,QuadraticBezierCurve:yl,QuadraticBezierCurve3:_l,SplineCurve:Ml}),uu=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new cu[s.type]().fromJSON(s))}return this}},bl=class extends uu{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vl(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new yl(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new xl(this.currentPoint.clone(),new Ye(e,t),new Ye(i,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new sa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ra=class extends bl{constructor(e){super(e),this.uuid=fo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new bl().fromJSON(s))}return this}};function dy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=vy(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return wl(r,o,t,a,l,c,0),o}function Lg(n,e,t,i,s){let r;if(s===Ry(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Fm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Fm(o/i|0,n[o],n[o+1],r);return r&&oa(r,r.next)&&(Tl(r),r=r.next),r}function ro(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oa(t,t.next)||bn(t.prev,t,t.next)===0)){if(Tl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&wy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?my(n,i,s,r):py(n)){e.push(l.i,n.i,c.i),Tl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gy(ro(n),e),wl(n,e,t,i,s,r,2)):o===2&&xy(n,e,t,i,s,r):wl(ro(n),e,t,i,s,r,1);break}}}function py(n){let e=n.prev,t=n,i=n.next;if(bn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Qa(s,a,r,l,o,c,m.x,m.y)&&bn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function my(n,e,t,i){let s=n.prev,r=n,o=n.next;if(bn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),x=Math.max(a,l,c),g=Math.max(u,h,f),p=zf(d,m,e,t,i),_=zf(x,g,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qa(a,u,l,h,c,f,y.x,y.y)&&bn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qa(a,u,l,h,c,f,v.x,v.y)&&bn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qa(a,u,l,h,c,f,y.x,y.y)&&bn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qa(a,u,l,h,c,f,v.x,v.y)&&bn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!oa(i,s)&&Fg(i,t,t.next,s)&&Sl(i,s)&&Sl(s,i)&&(e.push(i.i,t.i,s.i),Tl(t),Tl(t.next),t=n=s),t=t.next}while(t!==n);return ro(t)}function xy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ay(o,a)){let l=Ng(o,a);o=ro(o,o.next),l=ro(l,l.next),wl(o,e,t,i,s,r,0),wl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vy(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Lg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ty(c))}s.sort(yy);for(let r=0;r<s.length;r++)t=_y(s[r],t);return t}function yy(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _y(n,e){let t=My(n,e);if(!t)return e;let i=Ng(t,n);return ro(i,i.next),ro(t,t.next)}function My(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(oa(n,t))return t;do{if(oa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ug(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Sl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&by(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function by(n,e){return bn(n.prev,n,e.prev)<0&&bn(e.next,n,n.next)<0}function wy(n,e,t,i){let s=n;do s.z===0&&(s.z=zf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sy(s)}function Sy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function zf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ty(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ug(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Qa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Ug(n,e,t,i,s,r,o,a)}function Ay(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ey(n,e)&&(Sl(n,e)&&Sl(e,n)&&Cy(n,e)&&(bn(n.prev,n,e.prev)||bn(n,e.prev,e))||oa(n,e)&&bn(n.prev,n,n.next)>0&&bn(e.prev,e,e.next)>0)}function bn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oa(n,e){return n.x===e.x&&n.y===e.y}function Fg(n,e,t,i){let s=qc(bn(n,e,t)),r=qc(bn(n,e,i)),o=qc(bn(t,i,n)),a=qc(bn(t,i,e));return!!(s!==r&&o!==a||s===0&&Xc(n,t,e)||r===0&&Xc(n,i,e)||o===0&&Xc(t,n,i)||a===0&&Xc(t,e,i))}function Xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qc(n){return n>0?1:n<0?-1:0}function Ey(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Fg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Sl(n,e){return bn(n.prev,n,n.next)<0?bn(n,e,n.next)>=0&&bn(n,n.prev,e)>=0:bn(n,e,n.prev)<0||bn(n,n.next,e)<0}function Cy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ng(n,e){let t=kf(n.i,n.x,n.y),i=kf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Fm(n,e,t,i){let s=kf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ry(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vf=class{static triangulate(e,t,i=2){return dy(e,t,i)}},jr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Nm(e),Om(i,e);let o=e.length;t.forEach(Nm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Om(i,t[l]);let a=Vf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Om(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Al=class n extends An{constructor(e=new ra([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Iy,y,v=!1,T,E,A,P;p&&(y=p.getSpacedPoints(u),v=!0,f=!1,T=p.computeFrenetFrames(u,!1),E=new U,A=new U,P=new U),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(c),M=w.shape,R=w.holes;if(!jr.isClockWise(M)){M=M.reverse();for(let xe=0,ue=R.length;xe<ue;xe++){let oe=R[xe];jr.isClockWise(oe)&&(R[xe]=oe.reverse())}}function G(xe){let oe=10000000000000001e-36,le=xe[0];for(let Ne=1;Ne<=xe.length;Ne++){let Ee=Ne%xe.length,Le=xe[Ee],ht=Le.x-le.x,ft=Le.y-le.y,C=ht*ht+ft*ft,b=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(le.x),Math.abs(le.y)),Y=oe*b*b;if(C<=Y){xe.splice(Ee,1),Ne--;continue}le=Le}}G(M),R.forEach(G);let $=R.length,W=M;for(let xe=0;xe<$;xe++){let ue=R[xe];M=M.concat(ue)}function ie(xe,ue,oe){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(ue,oe)}let ge=M.length;function ne(xe,ue,oe){let le,Ne,Ee,Le=xe.x-ue.x,ht=xe.y-ue.y,ft=oe.x-xe.x,C=oe.y-xe.y,b=Le*Le+ht*ht,Y=Le*C-ht*ft;if(Math.abs(Y)>Number.EPSILON){let ae=Math.sqrt(b),Z=Math.sqrt(ft*ft+C*C),q=ue.x-ht/ae,ke=ue.y+Le/ae,Re=oe.x-C/Z,ze=oe.y+ft/Z,We=((Re-q)*C-(ze-ke)*ft)/(Le*C-ht*ft);le=q+Le*We-xe.x,Ne=ke+ht*We-xe.y;let he=le*le+Ne*Ne;if(he<=2)return new Ye(le,Ne);Ee=Math.sqrt(he/2)}else{let ae=!1;Le>Number.EPSILON?ft>Number.EPSILON&&(ae=!0):Le<-Number.EPSILON?ft<-Number.EPSILON&&(ae=!0):Math.sign(ht)===Math.sign(C)&&(ae=!0),ae?(le=-ht,Ne=Le,Ee=Math.sqrt(b)):(le=Le,Ne=ht,Ee=Math.sqrt(b/2))}return new Ye(le/Ee,Ne/Ee)}let Ce=[];for(let xe=0,ue=W.length,oe=ue-1,le=xe+1;xe<ue;xe++,oe++,le++)oe===ue&&(oe=0),le===ue&&(le=0),Ce[xe]=ne(W[xe],W[oe],W[le]);let Oe=[],ye,Ze=Ce.concat();for(let xe=0,ue=$;xe<ue;xe++){let oe=R[xe];ye=[];for(let le=0,Ne=oe.length,Ee=Ne-1,Le=le+1;le<Ne;le++,Ee++,Le++)Ee===Ne&&(Ee=0),Le===Ne&&(Le=0),ye[le]=ne(oe[le],oe[Ee],oe[Le]);Oe.push(ye),Ze=Ze.concat(ye)}let te;if(g===0)te=jr.triangulateShape(W,R);else{let xe=[],ue=[];for(let oe=0;oe<g;oe++){let le=oe/g,Ne=d*Math.cos(le*Math.PI/2),Ee=m*Math.sin(le*Math.PI/2)+x;for(let Le=0,ht=W.length;Le<ht;Le++){let ft=ie(W[Le],Ce[Le],Ee);we(ft.x,ft.y,-Ne),le===0&&xe.push(ft)}for(let Le=0,ht=$;Le<ht;Le++){let ft=R[Le];ye=Oe[Le];let C=[];for(let b=0,Y=ft.length;b<Y;b++){let ae=ie(ft[b],ye[b],Ee);we(ae.x,ae.y,-Ne),le===0&&C.push(ae)}le===0&&ue.push(C)}}te=jr.triangulateShape(xe,ue)}let z=te.length,re=m+x;for(let xe=0;xe<ge;xe++){let ue=f?ie(M[xe],Ze[xe],re):M[xe];v?(A.copy(T.normals[0]).multiplyScalar(ue.x),E.copy(T.binormals[0]).multiplyScalar(ue.y),P.copy(y[0]).add(A).add(E),we(P.x,P.y,P.z)):we(ue.x,ue.y,0)}for(let xe=1;xe<=u;xe++)for(let ue=0;ue<ge;ue++){let oe=f?ie(M[ue],Ze[ue],re):M[ue];v?(A.copy(T.normals[xe]).multiplyScalar(oe.x),E.copy(T.binormals[xe]).multiplyScalar(oe.y),P.copy(y[xe]).add(A).add(E),we(P.x,P.y,P.z)):we(oe.x,oe.y,h/u*xe)}for(let xe=g-1;xe>=0;xe--){let ue=xe/g,oe=d*Math.cos(ue*Math.PI/2),le=m*Math.sin(ue*Math.PI/2)+x;for(let Ne=0,Ee=W.length;Ne<Ee;Ne++){let Le=ie(W[Ne],Ce[Ne],le);we(Le.x,Le.y,h+oe)}for(let Ne=0,Ee=R.length;Ne<Ee;Ne++){let Le=R[Ne];ye=Oe[Ne];for(let ht=0,ft=Le.length;ht<ft;ht++){let C=ie(Le[ht],ye[ht],le);v?we(C.x,C.y+y[u-1].y,y[u-1].x+oe):we(C.x,C.y,h+oe)}}}D(),F();function D(){let xe=s.length/3;if(f){let ue=0,oe=ge*ue;for(let le=0;le<z;le++){let Ne=te[le];pe(Ne[2]+oe,Ne[1]+oe,Ne[0]+oe)}ue=u+g*2,oe=ge*ue;for(let le=0;le<z;le++){let Ne=te[le];pe(Ne[0]+oe,Ne[1]+oe,Ne[2]+oe)}}else{for(let ue=0;ue<z;ue++){let oe=te[ue];pe(oe[2],oe[1],oe[0])}for(let ue=0;ue<z;ue++){let oe=te[ue];pe(oe[0]+ge*u,oe[1]+ge*u,oe[2]+ge*u)}}i.addGroup(xe,s.length/3-xe,0)}function F(){let xe=s.length/3,ue=0;j(W,ue),ue+=W.length;for(let oe=0,le=R.length;oe<le;oe++){let Ne=R[oe];j(Ne,ue),ue+=Ne.length}i.addGroup(xe,s.length/3-xe,1)}function j(xe,ue){let oe=xe.length;for(;--oe>=0;){let le=oe,Ne=oe-1;Ne<0&&(Ne=xe.length-1);for(let Ee=0,Le=u+g*2;Ee<Le;Ee++){let ht=ge*Ee,ft=ge*(Ee+1),C=ue+le+ht,b=ue+Ne+ht,Y=ue+Ne+ft,ae=ue+le+ft;_e(C,b,Y,ae)}}}function we(xe,ue,oe){l.push(xe),l.push(ue),l.push(oe)}function pe(xe,ue,oe){Be(xe),Be(ue),Be(oe);let le=s.length/3,Ne=_.generateTopUV(i,s,le-3,le-2,le-1);I(Ne[0]),I(Ne[1]),I(Ne[2])}function _e(xe,ue,oe,le){Be(xe),Be(ue),Be(le),Be(ue),Be(oe),Be(le);let Ne=s.length/3,Ee=_.generateSideWallUV(i,s,Ne-6,Ne-3,Ne-2,Ne-1);I(Ee[0]),I(Ee[1]),I(Ee[3]),I(Ee[1]),I(Ee[2]),I(Ee[3])}function Be(xe){s.push(l[xe*3+0]),s.push(l[xe*3+1]),s.push(l[xe*3+2])}function I(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Py(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cu[s.type]().fromJSON(s)),new n(i,e.options)}},Iy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Ye(r,o),new Ye(a,l),new Ye(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ye(o,1-l),new Ye(c,1-h),new Ye(f,1-m),new Ye(x,1-p)]:[new Ye(a,1-l),new Ye(u,1-h),new Ye(d,1-m),new Ye(g,1-p)]}};function Py(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var En=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*f-o;for(let y=0;y<c;y++){let v=y*h-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),T=_+1+c*(p+1),E=_+1+c*p;d.push(y,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var El=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-y),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=u[p][_+1],v=u[p][_],T=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&d.push(y,v,E),(p!==i-1||l<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cl=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rl=class n extends An{constructor(e=new _l(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Ye,u=new U,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);let v=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,P=Math.sin(A),w=-Math.cos(A);l.x=w*v.x+P*T.x,l.y=w*v.y+P*T.y,l.z=w*v.z+P*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),A=(s+1)*y+v,P=(s+1)*(y-1)+v;m.push(T,E,P),m.push(E,A,P)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gn=class extends $s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hu=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var oo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends oo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ff:r=e,a=2*t-i;break;case Nf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ff:o=e,l=2*i-t;break;case Nf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+_*o[c+T]+y*o[l+T]+v*o[h+T];return r}},pu=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},mu=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yc(t,this.TimeBufferType),this.values=Yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yc(e.times,Array),values:Yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sl:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sl;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Dy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Kc;var Er=class extends Oi{constructor(e,t,i){super(e,t,i)}};Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=sl;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};gu.prototype.ValueTypeName="color";var xu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};xu.prototype.ValueTypeName="number";var vu=class extends oo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},Il=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}};Il.prototype.ValueTypeName="quaternion";Il.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Oi{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=sl;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends Oi{constructor(e,t,i,s){super(e,t,i,s)}};yu.prototype.ValueTypeName="vector";var _u=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Og=new _u,Mu=class{constructor(e){this.manager=e!==void 0?e:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pl=class extends ni{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dl=class extends Pl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lf=new Ot,Bm=new U,zm=new U,Hf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=hs,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zm),t.updateMatrixWorld(),Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ao=class extends fl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gf=class extends Hf{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends Pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bu=class extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pd="\\[\\]\\.:\\/",Ly=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",Uy="[^"+pd.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",md),Ny=/(WCOD+)?/.source.replace("WCOD",Uy),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),zy=new RegExp("^"+Fy+Ny+Oy+By+"$"),ky=["material","materials","bones","map"],Wf=class{constructor(e,t,i){let s=i||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},hn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ly,"")}static parseTrackName(e){let t=zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Wf;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OS=new Float32Array(1);var km=new Ot,Ll=class{constructor(e,t,i=0,s=1/0){this.ray=new Qo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(km),this}intersectObject(e,t=!0,i=[]){return Xf(e,this,i,t),i.sort(Vm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Xf(e[s],this,i,t);return i.sort(Vm),i}};function Vm(n,e){return n.distance-e.distance}function Xf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xf(r[o],e,t,!0)}}function gd(n,e,t,i){let s=Vy(i);switch(t){case nd:return n*e;case sd:return n*e/s.components*s.byteLength;case Nu:return n*e/s.components*s.byteLength;case rd:return n*e*2/s.components*s.byteLength;case Ou:return n*e*2/s.components*s.byteLength;case id:return n*e*3/s.components*s.byteLength;case Ai:return n*e*4/s.components*s.byteLength;case Bu:return n*e*4/s.components*s.byteLength;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zl:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:case Hu:return Math.max(n,16)*Math.max(e,8)/4;case zu:case Vu:return Math.max(n,8)*Math.max(e,8)/2;case Gu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ju:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ch:case uh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vy(n){switch(n){case hs:case jf:return{byteLength:1,components:1};case aa:case Qf:case la:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case Rr:case Lu:case Ss:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function a0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jy(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ky=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,Z1=`struct PhysicalMaterial {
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
}`,J1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,o_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,xM=`#define PHONG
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
}`,vM=`#define PHONG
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
}`,yM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,bM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,SM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:$y,alphahash_pars_fragment:Ky,alphamap_fragment:jy,alphamap_pars_fragment:Qy,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:u1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:v1,common:y1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:w1,emissivemap_fragment:S1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:E1,envmap_fragment:C1,envmap_common_pars_fragment:R1,envmap_pars_fragment:I1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:D1,fog_vertex:L1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:N1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:k1,lights_pars_begin:V1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:$1,lights_fragment_end:K1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:o_,metalnessmap_pars_fragment:a_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:u_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:M_,iridescence_pars_fragment:b_,opaque_fragment:w_,packing:S_,premultiplied_alpha_fragment:T_,project_vertex:A_,dithering_fragment:E_,dithering_pars_fragment:C_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:D_,shadowmap_vertex:L_,shadowmask_pars_fragment:U_,skinbase_vertex:F_,skinning_pars_vertex:N_,skinning_vertex:O_,skinnormal_vertex:B_,specularmap_fragment:z_,specularmap_pars_fragment:k_,tonemapping_fragment:V_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:q_,uv_vertex:Y_,worldpos_vertex:Z_,background_vert:J_,background_frag:$_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:Q_,cube_frag:eM,depth_vert:tM,depth_frag:nM,distanceRGBA_vert:iM,distanceRGBA_frag:sM,equirect_vert:rM,equirect_frag:oM,linedashed_vert:aM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:hM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:xM,meshphong_frag:vM,meshphysical_vert:yM,meshphysical_frag:_M,meshtoon_vert:MM,meshtoon_frag:bM,points_vert:wM,points_frag:SM,shadow_vert:TM,shadow_frag:AM,sprite_vert:EM,sprite_frag:CM},it={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Ts={basic:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new wt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:fi([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:fi([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new wt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:fi([it.points,it.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:fi([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:fi([it.common,it.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:fi([it.sprite,it.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:fi([it.common,it.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:fi([it.lights,it.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ts.physical={uniforms:fi([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var dh={r:0,b:0,g:0},mo=new Ti,RM=new Ot;function IM(n,e,t,i,s,r,o){let a=new wt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===Fl)?(u===void 0&&(u=new nn(new ii(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:po(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mo.copy(v.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(mo)),u.material.toneMapped=Wt.getTransfer(T.colorSpace)!==tn,(h!==T||f!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new nn(new En(2,2),new Hn({name:"BackgroundMaterial",uniforms:po(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(T.colorSpace)!==tn,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(dh,fd(n)),i.buffers.color.setClear(dh.r,dh.g,dh.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:_}}function PM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,R,N,G,$){let W=!1,ie=h(G,N,R);r!==ie&&(r=ie,c(r.object)),W=d(M,G,N,$),W&&m(M,G,N,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(M,R,N,G),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,R,N){let G=N.wireframe===!0,$=i[M.id];$===void 0&&($={},i[M.id]=$);let W=$[R.id];W===void 0&&(W={},$[R.id]=W);let ie=W[G];return ie===void 0&&(ie=f(l()),W[G]=ie),ie}function f(M){let R=[],N=[],G=[];for(let $=0;$<t;$++)R[$]=0,N[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:G,object:M,attributes:{},index:null}}function d(M,R,N,G){let $=r.attributes,W=R.attributes,ie=0,ge=N.getAttributes();for(let ne in ge)if(ge[ne].location>=0){let Oe=$[ne],ye=W[ne];if(ye===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),Oe===void 0||Oe.attribute!==ye||ye&&Oe.data!==ye.data)return!0;ie++}return r.attributesNum!==ie||r.index!==G}function m(M,R,N,G){let $={},W=R.attributes,ie=0,ge=N.getAttributes();for(let ne in ge)if(ge[ne].location>=0){let Oe=W[ne];Oe===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(Oe=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(Oe=M.instanceColor));let ye={};ye.attribute=Oe,Oe&&Oe.data&&(ye.data=Oe.data),$[ne]=ye,ie++}r.attributes=$,r.attributesNum=ie,r.index=G}function x(){let M=r.newAttributes;for(let R=0,N=M.length;R<N;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){let N=r.newAttributes,G=r.enabledAttributes,$=r.attributeDivisors;N[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),$[M]!==R&&(n.vertexAttribDivisor(M,R),$[M]=R)}function _(){let M=r.newAttributes,R=r.enabledAttributes;for(let N=0,G=R.length;N<G;N++)R[N]!==M[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function y(M,R,N,G,$,W,ie){ie===!0?n.vertexAttribIPointer(M,R,N,$,W):n.vertexAttribPointer(M,R,N,G,$,W)}function v(M,R,N,G){x();let $=G.attributes,W=N.getAttributes(),ie=R.defaultAttributeValues;for(let ge in W){let ne=W[ge];if(ne.location>=0){let Ce=$[ge];if(Ce===void 0&&(ge==="instanceMatrix"&&M.instanceMatrix&&(Ce=M.instanceMatrix),ge==="instanceColor"&&M.instanceColor&&(Ce=M.instanceColor)),Ce!==void 0){let Oe=Ce.normalized,ye=Ce.itemSize,Ze=e.get(Ce);if(Ze===void 0)continue;let te=Ze.buffer,z=Ze.type,re=Ze.bytesPerElement,D=z===n.INT||z===n.UNSIGNED_INT||Ce.gpuType===Lu;if(Ce.isInterleavedBufferAttribute){let F=Ce.data,j=F.stride,we=Ce.offset;if(F.isInstancedInterleavedBuffer){for(let pe=0;pe<ne.locationSize;pe++)p(ne.location+pe,F.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let pe=0;pe<ne.locationSize;pe++)g(ne.location+pe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let pe=0;pe<ne.locationSize;pe++)y(ne.location+pe,ye/ne.locationSize,z,Oe,j*re,(we+ye/ne.locationSize*pe)*re,D)}else{if(Ce.isInstancedBufferAttribute){for(let F=0;F<ne.locationSize;F++)p(ne.location+F,Ce.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let F=0;F<ne.locationSize;F++)g(ne.location+F);n.bindBuffer(n.ARRAY_BUFFER,te);for(let F=0;F<ne.locationSize;F++)y(ne.location+F,ye/ne.locationSize,z,Oe,ye*re,ye/ne.locationSize*F*re,D)}}else if(ie!==void 0){let Oe=ie[ge];if(Oe!==void 0)switch(Oe.length){case 2:n.vertexAttrib2fv(ne.location,Oe);break;case 3:n.vertexAttrib3fv(ne.location,Oe);break;case 4:n.vertexAttrib4fv(ne.location,Oe);break;default:n.vertexAttrib1fv(ne.location,Oe)}}}}_()}function T(){P();for(let M in i){let R=i[M];for(let N in R){let G=R[N];for(let $ in G)u(G[$].object),delete G[$];delete R[N]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let N in R){let G=R[N];for(let $ in G)u(G[$].object),delete G[$];delete R[N]}delete i[M.id]}function A(M){for(let R in i){let N=i[R];if(N[M.id]===void 0)continue;let G=N[M.id];for(let $ in G)u(G[$].object),delete G[$];delete N[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function DM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function LM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hs&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ss&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function UM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ms,a=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=u(m,f,y,d);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function FM(n){let e=new WeakMap;function t(o,a){return a===Iu?o.mapping=co:a===Pu&&(o.mapping=uo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Iu||a===Pu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var fa=4,Bg=[.125,.215,.35,.446,.526,.582],vo=20,xd=new ao,zg=new wt,vd=null,yd=0,_d=0,Md=!1,xo=(1+Math.sqrt(5))/2,ha=1/xo,kg=[new U(-xo,ha,0),new U(xo,ha,0),new U(-ha,0,xo),new U(ha,0,xo),new U(0,xo,-ha),new U(0,xo,ha),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],NM=new U,gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=NM}=r;vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vd,yd,_d),this._renderer.xr.enabled=Md,e.scissorTest=!1,ph(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:la,format:Ai,colorSpace:to,depthBuffer:!1},s=Vg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OM(r)),this._blurMaterial=BM(r,e,t)}return s}_compileMaterial(e){let t=new nn(this._lodPlanes[0],e);this._renderer.compile(t,xd)}_sceneToCubeUV(e,t,i,s,r){let l=new hi(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zg),h.toneMapping=js,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new cl({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),g=new nn(new ii,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(zg),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;ph(s,v*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===co||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ph(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kg[(s-r-1)%kg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new nn(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vo-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):vo;g>vo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vo}`);let p=[],_=0;for(let A=0;A<vo;++A){let P=A/x,w=Math.exp(-P*P/2);p.push(w),A===0?_+=w:A<g&&(_+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let v=this._sizeLods[s],T=3*v*(s>y-fa?s-y+fa:0),E=4*(this._cubeSize-v);ph(t,T,E,3*v,2*v),l.setRenderTarget(t),l.render(h,xd)}};function OM(n){let e=[],t=[],i=[],s=n,r=n-fa+1+Bg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-fa?l=Bg[o-n+fa-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,P=E>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(w,x*m*E),y.set(f,g*m*E);let M=[E,E,E,E,E,E];v.set(M,p*m*E)}let T=new An;T.setAttribute("position",new fn(_,x)),T.setAttribute("uv",new fn(y,g)),T.setAttribute("faceIndex",new fn(v,p)),e.push(T),s>fa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Vg(n,e,t){let i=new $i(n,e,t);return i.texture.mapping=Fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ph(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function BM(n,e,t){let i=new Float32Array(vo),s=new U(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function Hg(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function Gg(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function Pd(){return`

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
	`}function zM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Iu||l===Pu,u=l===co||l===uo;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new gh(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new gh(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function kM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function VM(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let T=_[y+0],E=_[y+1],A=_[y+2];f.push(T,E,E,A,A,T)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let T=y+0,E=y+1,A=y+2;f.push(T,E,E,A,A,T)}}else return;let g=new(hd(f)?hl:ul)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function HM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function GM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function WM(n,e,t){let i=new WeakMap,s=new Kt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*h),A=new ll(E,v,T,h);A.type=Ss,A.needsUpdate=!0;let P=y*4;for(let M=0;M<h;M++){let R=g[M],N=p[M],G=_[M],$=v*T*4*M;for(let W=0;W<R.count;W++){let ie=W*P;d===!0&&(s.fromBufferAttribute(R,W),E[$+ie+0]=s.x,E[$+ie+1]=s.y,E[$+ie+2]=s.z,E[$+ie+3]=0),m===!0&&(s.fromBufferAttribute(N,W),E[$+ie+4]=s.x,E[$+ie+5]=s.y,E[$+ie+6]=s.z,E[$+ie+7]=0),x===!0&&(s.fromBufferAttribute(G,W),E[$+ie+8]=s.x,E[$+ie+9]=s.y,E[$+ie+10]=s.z,E[$+ie+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Ye(v,T)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function XM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var l0=new dn,Wg=new so(1,1),c0=new ll,u0=new eu,h0=new dl,Xg=[],qg=[],Yg=new Float32Array(16),Zg=new Float32Array(9),Jg=new Float32Array(4);function pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xg[s];if(r===void 0&&(r=new Float32Array(s),Xg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vh(n,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2fv(this.addr,e),Xn(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wn(t,e))return;n.uniform3fv(this.addr,e),Xn(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4fv(this.addr,e),Xn(t,e)}}function $M(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xn(t,e)}else{if(Wn(t,i))return;Jg.set(i),n.uniformMatrix2fv(this.addr,!1,Jg),Xn(t,i)}}function KM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xn(t,e)}else{if(Wn(t,i))return;Zg.set(i),n.uniformMatrix3fv(this.addr,!1,Zg),Xn(t,i)}}function jM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xn(t,e)}else{if(Wn(t,i))return;Yg.set(i),n.uniformMatrix4fv(this.addr,!1,Yg),Xn(t,i)}}function QM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2iv(this.addr,e),Xn(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;n.uniform3iv(this.addr,e),Xn(t,e)}}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4iv(this.addr,e),Xn(t,e)}}function ib(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2uiv(this.addr,e),Xn(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;n.uniform3uiv(this.addr,e),Xn(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4uiv(this.addr,e),Xn(t,e)}}function ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wg.compareFunction=ad,r=Wg):r=l0,t.setTexture2D(e||r,s)}function lb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||u0,s)}function cb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||h0,s)}function ub(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||c0,s)}function hb(n){switch(n){case 5126:return qM;case 35664:return YM;case 35665:return ZM;case 35666:return JM;case 35674:return $M;case 35675:return KM;case 35676:return jM;case 5124:case 35670:return QM;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}function fb(n,e){n.uniform1fv(this.addr,e)}function db(n,e){let t=pa(e,this.size,2);n.uniform2fv(this.addr,t)}function pb(n,e){let t=pa(e,this.size,3);n.uniform3fv(this.addr,t)}function mb(n,e){let t=pa(e,this.size,4);n.uniform4fv(this.addr,t)}function gb(n,e){let t=pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xb(n,e){let t=pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vb(n,e){let t=pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yb(n,e){n.uniform1iv(this.addr,e)}function _b(n,e){n.uniform2iv(this.addr,e)}function Mb(n,e){n.uniform3iv(this.addr,e)}function bb(n,e){n.uniform4iv(this.addr,e)}function wb(n,e){n.uniform1uiv(this.addr,e)}function Sb(n,e){n.uniform2uiv(this.addr,e)}function Tb(n,e){n.uniform3uiv(this.addr,e)}function Ab(n,e){n.uniform4uiv(this.addr,e)}function Eb(n,e,t){let i=this.cache,s=e.length,r=vh(t,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||l0,r[o])}function Cb(n,e,t){let i=this.cache,s=e.length,r=vh(t,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||u0,r[o])}function Rb(n,e,t){let i=this.cache,s=e.length,r=vh(t,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||h0,r[o])}function Ib(n,e,t){let i=this.cache,s=e.length,r=vh(t,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||c0,r[o])}function Pb(n){switch(n){case 5126:return fb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return _b;case 35668:case 35672:return Mb;case 35669:case 35673:return bb;case 5125:return wb;case 36294:return Sb;case 36295:return Tb;case 36296:return Ab;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Ib}}var wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hb(t.type)}},Sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pb(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},bd=/(\w+)(\])?(\[|\.)?/g;function $g(n,e){n.seq.push(e),n.map[e.id]=e}function Db(n,e,t){let i=n.name,s=i.length;for(bd.lastIndex=0;;){let r=bd.exec(i),o=bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$g(t,c===void 0?new wd(a,n,e):new Sd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Td(a),$g(t,h)),t=h}}}var da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Db(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Kg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lb=37297,Ub=0;function Fb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var jg=new It;function Nb(n){Wt._getMatrix(jg,Wt.workingColorSpace,n);let e=`mat3( ${jg.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(n)){case rl:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fb(n.getShaderSource(e),a)}else return r}function Ob(n,e){let t=Nb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bb(n,e){let t;switch(e){case hg:t="Linear";break;case fg:t="Reinhard";break;case dg:t="Cineon";break;case pg:t="ACESFilmic";break;case gg:t="AgX";break;case xg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mh=new U;function zb(){Wt.getLuminanceCoefficients(mh);let n=mh.x.toFixed(4),e=mh.y.toFixed(4),t=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)}function Vb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vl(n){return n!==""}function e0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(n){return n.replace(Gb,Xb)}var Wb=new Map;function Xb(n,e){let t=Lt[e];if(t===void 0){let i=Wb.get(e);if(i!==void 0)t=Lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ad(t)}var qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(n){return n.replace(qb,Yb)}function Yb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Zb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bs&&(e="SHADOWMAP_TYPE_VSM"),e}function Jb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $b(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function Kb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $f:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function jb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zb(t),c=Jb(t),u=$b(t),h=Kb(t),f=jb(t),d=kb(t),m=Vb(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vl).join(`
`),p.length>0&&(p+=`
`)):(g=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),p=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?Lt.tonemapping_pars_fragment:"",t.toneMapping!==js?Bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Ob("linearToOutputTexel",t.outputColorSpace),zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vl).join(`
`)),o=Ad(o),o=e0(o,t),o=t0(o,t),a=Ad(a),a=e0(a,t),a=t0(a,t),o=n0(o),a=n0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,T=Kg(s,s.VERTEX_SHADER,y),E=Kg(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",$=s.getShaderInfoLog(E)||"",W=N.trim(),ie=G.trim(),ge=$.trim(),ne=!0,Ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,E);else{let Oe=Qg(s,T,"vertex"),ye=Qg(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+Oe+`
`+ye)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(ie===""||ge==="")&&(Ce=!1);Ce&&(R.diagnostics={runnable:ne,programLog:W,vertexShader:{log:ie,prefix:g},fragmentShader:{log:ge,prefix:p}})}s.deleteShader(T),s.deleteShader(E),P=new da(s,x),w=Hb(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Lb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ub++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var ew=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cd(e),t.set(e,i)),i}},Cd=class{constructor(e){this.id=ew++,this.code=e,this.usedTimes=0}};function tw(n,e,t,i,s,r,o){let a=new ea,l=new Ed,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,R,N,G){let $=N.fog,W=G.geometry,ie=w.isMeshStandardMaterial?N.environment:null,ge=(w.isMeshStandardMaterial?t:e).get(w.envMap||ie),ne=ge&&ge.mapping===Fl?ge.image.height:null,Ce=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=Oe!==void 0?Oe.length:0,Ze=0;W.morphAttributes.position!==void 0&&(Ze=1),W.morphAttributes.normal!==void 0&&(Ze=2),W.morphAttributes.color!==void 0&&(Ze=3);let te,z,re,D;if(Ce){let At=Ts[Ce];te=At.vertexShader,z=At.fragmentShader}else te=w.vertexShader,z=w.fragmentShader,l.update(w),re=l.getVertexShaderID(w),D=l.getFragmentShaderID(w);let F=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),we=G.isInstancedMesh===!0,pe=G.isBatchedMesh===!0,_e=!!w.map,Be=!!w.matcap,I=!!ge,xe=!!w.aoMap,ue=!!w.lightMap,oe=!!w.bumpMap,le=!!w.normalMap,Ne=!!w.displacementMap,Ee=!!w.emissiveMap,Le=!!w.metalnessMap,ht=!!w.roughnessMap,ft=w.anisotropy>0,C=w.clearcoat>0,b=w.dispersion>0,Y=w.iridescence>0,ae=w.sheen>0,Z=w.transmission>0,q=ft&&!!w.anisotropyMap,ke=C&&!!w.clearcoatMap,Re=C&&!!w.clearcoatNormalMap,ze=C&&!!w.clearcoatRoughnessMap,We=Y&&!!w.iridescenceMap,he=Y&&!!w.iridescenceThicknessMap,me=ae&&!!w.sheenColorMap,ot=ae&&!!w.sheenRoughnessMap,Ve=!!w.specularMap,Ie=!!w.specularColorMap,Ke=!!w.specularIntensityMap,O=Z&&!!w.transmissionMap,Pe=Z&&!!w.thicknessMap,Xe=!!w.gradientMap,et=!!w.alphaMap,De=w.alphaTest>0,be=!!w.alphaHash,st=!!w.extensions,pt=js;w.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Ct={shaderID:Ce,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:z,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:D,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:pe,batchingColor:pe&&G._colorsTexture!==null,instancing:we,instancingColor:we&&G.instanceColor!==null,instancingMorph:we&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:to,alphaToCoverage:!!w.alphaToCoverage,map:_e,matcap:Be,envMap:I,envMapMode:I&&ge.mapping,envMapCubeUVHeight:ne,aoMap:xe,lightMap:ue,bumpMap:oe,normalMap:le,displacementMap:f&&Ne,emissiveMap:Ee,normalMapObjectSpace:le&&w.normalMapType===Mg,normalMapTangentSpace:le&&w.normalMapType===od,metalnessMap:Le,roughnessMap:ht,anisotropy:ft,anisotropyMap:q,clearcoat:C,clearcoatMap:ke,clearcoatNormalMap:Re,clearcoatRoughnessMap:ze,dispersion:b,iridescence:Y,iridescenceMap:We,iridescenceThicknessMap:he,sheen:ae,sheenColorMap:me,sheenRoughnessMap:ot,specularMap:Ve,specularColorMap:Ie,specularIntensityMap:Ke,transmission:Z,transmissionMap:O,thicknessMap:Pe,gradientMap:Xe,opaque:w.transparent===!1&&w.blending===Qr&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:De,alphaHash:be,combine:w.combine,mapUv:_e&&x(w.map.channel),aoMapUv:xe&&x(w.aoMap.channel),lightMapUv:ue&&x(w.lightMap.channel),bumpMapUv:oe&&x(w.bumpMap.channel),normalMapUv:le&&x(w.normalMap.channel),displacementMapUv:Ne&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Le&&x(w.metalnessMap.channel),roughnessMapUv:ht&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:ke&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(w.sheenRoughnessMap.channel),specularMapUv:Ve&&x(w.specularMap.channel),specularColorMapUv:Ie&&x(w.specularColorMap.channel),specularIntensityMapUv:Ke&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:Pe&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(le||ft),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(_e||et),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:_e&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===tn,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===tn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wn,flipSided:w.side===si,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:st&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&w.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],R;if(M){let N=Ts[M];R=Dg.clone(N.uniforms)}else R=w.uniforms;return R}function T(w,M){let R;for(let N=0,G=u.length;N<G;N++){let $=u[N];if($.cacheKey===M){R=$,++R.usedTimes;break}}return R===void 0&&(R=new Qb(n,M,w,r),u.push(R)),R}function E(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:P}}function nw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function iw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function s0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function r0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||iw),i.length>1&&i.sort(f||s0),s.length>1&&s.sort(f||s0)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function sw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new r0,n.set(i,[o])):s>=r.length?(o=new r0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new wt};break;case"SpotLight":t={position:new U,direction:new U,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function ow(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var aw=0;function lw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cw(n){let e=new rw,t=ow(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Ot,o=new Ot;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,T=0,E=0,A=0;c.sort(lw);for(let w=0,M=c.length;w<M;w++){let R=c[w],N=R.color,G=R.intensity,$=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*G,h+=N.g*G,f+=N.b*G;else if(R.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(R.sh.coefficients[ie],G);A++}else if(R.isDirectionalLight){let ie=e.get(R);if(ie.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ge=R.shadow,ne=t.get(R);ne.shadowIntensity=ge.intensity,ne.shadowBias=ge.bias,ne.shadowNormalBias=ge.normalBias,ne.shadowRadius=ge.radius,ne.shadowMapSize=ge.mapSize,i.directionalShadow[d]=ne,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=ie,d++}else if(R.isSpotLight){let ie=e.get(R);ie.position.setFromMatrixPosition(R.matrixWorld),ie.color.copy(N).multiplyScalar(G),ie.distance=$,ie.coneCos=Math.cos(R.angle),ie.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ie.decay=R.decay,i.spot[x]=ie;let ge=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,ge.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=ge.matrix,R.castShadow){let ne=t.get(R);ne.shadowIntensity=ge.intensity,ne.shadowBias=ge.bias,ne.shadowNormalBias=ge.normalBias,ne.shadowRadius=ge.radius,ne.shadowMapSize=ge.mapSize,i.spotShadow[x]=ne,i.spotShadowMap[x]=W,v++}x++}else if(R.isRectAreaLight){let ie=e.get(R);ie.color.copy(N).multiplyScalar(G),ie.halfWidth.set(R.width*.5,0,0),ie.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=ie,g++}else if(R.isPointLight){let ie=e.get(R);if(ie.color.copy(R.color).multiplyScalar(R.intensity),ie.distance=R.distance,ie.decay=R.decay,R.castShadow){let ge=R.shadow,ne=t.get(R);ne.shadowIntensity=ge.intensity,ne.shadowBias=ge.bias,ne.shadowNormalBias=ge.normalBias,ne.shadowRadius=ge.radius,ne.shadowMapSize=ge.mapSize,ne.shadowCameraNear=ge.camera.near,ne.shadowCameraFar=ge.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=ie,m++}else if(R.isHemisphereLight){let ie=e.get(R);ie.skyColor.copy(R.color).multiplyScalar(G),ie.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[p]=ie,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==T||P.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=T,P.numLightProbes=A,i.version=aw++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function o0(n){let e=new cw(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new o0(n),e.set(s,[a])):r>=o.length?(a=new o0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fw=`uniform sampler2D shadow_pass;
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
}`;function dw(n,e,t){let i=new na,s=new Ye,r=new Ye,o=new Kt,a=new hu({depthPacking:_g}),l=new fu,c={},u=t.maxTextureSize,h={[ls]:si,[si]:ls,[wn]:wn},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:hw,fragmentShader:fw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new An;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let p=this.type;this.render=function(E,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ks),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==bs&&this.type===bs,$=p===bs&&this.type!==bs;for(let W=0,ie=E.length;W<ie;W++){let ge=E[W],ne=ge.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let Ce=ne.getFrameExtents();if(s.multiply(Ce),r.copy(ne.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ce.x),s.x=r.x*Ce.x,ne.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ce.y),s.y=r.y*Ce.y,ne.mapSize.y=r.y)),ne.map===null||G===!0||$===!0){let ye=this.type!==bs?{minFilter:Si,magFilter:Si}:{};ne.map!==null&&ne.map.dispose(),ne.map=new $i(s.x,s.y,ye),ne.map.texture.name=ge.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();let Oe=ne.getViewportCount();for(let ye=0;ye<Oe;ye++){let Ze=ne.getViewport(ye);o.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),N.viewport(o),ne.updateMatrices(ge,ye),i=ne.getFrustum(),v(A,P,ne.camera,ge,this.type)}ne.isPointLightShadow!==!0&&this.type===bs&&_(ne,P),ne.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,R)};function _(E,A){let P=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $i(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,P,d,x,null)}function y(E,A,P,w){let M=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=M.uuid,G=A.uuid,$=c[N];$===void 0&&($={},c[N]=$);let W=$[G];W===void 0&&(W=M.clone(),$[G]=W,A.addEventListener("dispose",T)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,w===bs?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=P}return M}function v(E,A,P,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===bs)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let G=e.update(E),$=E.material;if(Array.isArray($)){let W=G.groups;for(let ie=0,ge=W.length;ie<ge;ie++){let ne=W[ie],Ce=$[ne.materialIndex];if(Ce&&Ce.visible){let Oe=y(E,Ce,w,M);E.onBeforeShadow(n,E,A,P,G,Oe,ne),n.renderBufferDirect(P,null,G,Oe,E,ne),E.onAfterShadow(n,E,A,P,G,Oe,ne)}}}else if($.visible){let W=y(E,$,w,M);E.onBeforeShadow(n,E,A,P,G,W,null),n.renderBufferDirect(P,null,G,W,E,null),E.onAfterShadow(n,E,A,P,G,W,null)}}let N=E.children;for(let G=0,$=N.length;G<$;G++)v(N[G],A,P,w,M)}function T(E){E.target.removeEventListener("dispose",T);for(let P in c){let w=c[P],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var pw={[wu]:Su,[Tu]:Cu,[Au]:Ru,[eo]:Eu,[Su]:wu,[Cu]:Tu,[Ru]:Au,[Eu]:eo};function mw(n,e){function t(){let O=!1,Pe=new Kt,Xe=null,et=new Kt(0,0,0,0);return{setMask:function(De){Xe!==De&&!O&&(n.colorMask(De,De,De,De),Xe=De)},setLocked:function(De){O=De},setClear:function(De,be,st,pt,Ct){Ct===!0&&(De*=pt,be*=pt,st*=pt),Pe.set(De,be,st,pt),et.equals(Pe)===!1&&(n.clearColor(De,be,st,pt),et.copy(Pe))},reset:function(){O=!1,Xe=null,et.set(-1,0,0,0)}}}function i(){let O=!1,Pe=!1,Xe=null,et=null,De=null;return{setReversed:function(be){if(Pe!==be){let st=e.get("EXT_clip_control");be?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),Pe=be;let pt=De;De=null,this.setClear(pt)}},getReversed:function(){return Pe},setTest:function(be){be?F(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(be){Xe!==be&&!O&&(n.depthMask(be),Xe=be)},setFunc:function(be){if(Pe&&(be=pw[be]),et!==be){switch(be){case wu:n.depthFunc(n.NEVER);break;case Su:n.depthFunc(n.ALWAYS);break;case Tu:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Au:n.depthFunc(n.EQUAL);break;case Eu:n.depthFunc(n.GEQUAL);break;case Cu:n.depthFunc(n.GREATER);break;case Ru:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=be}},setLocked:function(be){O=be},setClear:function(be){De!==be&&(Pe&&(be=1-be),n.clearDepth(be),De=be)},reset:function(){O=!1,Xe=null,et=null,De=null,Pe=!1}}}function s(){let O=!1,Pe=null,Xe=null,et=null,De=null,be=null,st=null,pt=null,Ct=null;return{setTest:function(At){O||(At?F(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(At){Pe!==At&&!O&&(n.stencilMask(At),Pe=At)},setFunc:function(At,Qn,V){(Xe!==At||et!==Qn||De!==V)&&(n.stencilFunc(At,Qn,V),Xe=At,et=Qn,De=V)},setOp:function(At,Qn,V){(be!==At||st!==Qn||pt!==V)&&(n.stencilOp(At,Qn,V),be=At,st=Qn,pt=V)},setLocked:function(At){O=At},setClear:function(At){Ct!==At&&(n.clearStencil(At),Ct=At)},reset:function(){O=!1,Pe=null,Xe=null,et=null,De=null,be=null,st=null,pt=null,Ct=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,T=null,E=null,A=new wt(0,0,0),P=0,w=!1,M=null,R=null,N=null,G=null,$=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,ge=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ie=ge>=1):ne.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ie=ge>=2);let Ce=null,Oe={},ye=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),te=new Kt().fromArray(ye),z=new Kt().fromArray(Ze);function re(O,Pe,Xe,et){let De=new Uint8Array(4),be=n.createTexture();n.bindTexture(O,be),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<Xe;st++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Pe+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return be}let D={};D[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(eo),oe(!1),le(qf),F(n.CULL_FACE),xe(Ks);function F(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function j(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function we(O,Pe){return h[O]!==Pe?(n.bindFramebuffer(O,Pe),h[O]=Pe,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Pe),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function pe(O,Pe){let Xe=d,et=!1;if(O){Xe=f.get(Pe),Xe===void 0&&(Xe=[],f.set(Pe,Xe));let De=O.textures;if(Xe.length!==De.length||Xe[0]!==n.COLOR_ATTACHMENT0){for(let be=0,st=De.length;be<st;be++)Xe[be]=n.COLOR_ATTACHMENT0+be;Xe.length=De.length,et=!0}}else Xe[0]!==n.BACK&&(Xe[0]=n.BACK,et=!0);et&&n.drawBuffers(Xe)}function _e(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Be={[Sr]:n.FUNC_ADD,[qm]:n.FUNC_SUBTRACT,[Ym]:n.FUNC_REVERSE_SUBTRACT};Be[Zm]=n.MIN,Be[Jm]=n.MAX;let I={[$m]:n.ZERO,[Km]:n.ONE,[jm]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Qm]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[ag]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(O,Pe,Xe,et,De,be,st,pt,Ct,At){if(O===Ks){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(F(n.BLEND),x=!0),O!==Xm){if(O!==g||At!==w){if((p!==Sr||v!==Sr)&&(n.blendEquation(n.FUNC_ADD),p=Sr,v=Sr),At)switch(O){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yf:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,y=null,T=null,E=null,A.set(0,0,0),P=0,g=O,w=At}return}De=De||Pe,be=be||Xe,st=st||et,(Pe!==p||De!==v)&&(n.blendEquationSeparate(Be[Pe],Be[De]),p=Pe,v=De),(Xe!==_||et!==y||be!==T||st!==E)&&(n.blendFuncSeparate(I[Xe],I[et],I[be],I[st]),_=Xe,y=et,T=be,E=st),(pt.equals(A)===!1||Ct!==P)&&(n.blendColor(pt.r,pt.g,pt.b,Ct),A.copy(pt),P=Ct),g=O,w=!1}function ue(O,Pe){O.side===wn?j(n.CULL_FACE):F(n.CULL_FACE);let Xe=O.side===si;Pe&&(Xe=!Xe),oe(Xe),O.blending===Qr&&O.transparent===!1?xe(Ks):xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;a.setTest(et),et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function le(O){O!==Hm?(F(n.CULL_FACE),O!==R&&(O===qf?n.cullFace(n.BACK):O===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),R=O}function Ne(O){O!==N&&(ie&&n.lineWidth(O),N=O)}function Ee(O,Pe,Xe){O?(F(n.POLYGON_OFFSET_FILL),(G!==Pe||$!==Xe)&&(n.polygonOffset(Pe,Xe),G=Pe,$=Xe)):j(n.POLYGON_OFFSET_FILL)}function Le(O){O?F(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ht(O){O===void 0&&(O=n.TEXTURE0+W-1),Ce!==O&&(n.activeTexture(O),Ce=O)}function ft(O,Pe,Xe){Xe===void 0&&(Ce===null?Xe=n.TEXTURE0+W-1:Xe=Ce);let et=Oe[Xe];et===void 0&&(et={type:void 0,texture:void 0},Oe[Xe]=et),(et.type!==O||et.texture!==Pe)&&(Ce!==Xe&&(n.activeTexture(Xe),Ce=Xe),n.bindTexture(O,Pe||D[O]),et.type=O,et.texture=Pe)}function C(){let O=Oe[Ce];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ze(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(O){te.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function ot(O){z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),z.copy(O))}function Ve(O,Pe){let Xe=c.get(Pe);Xe===void 0&&(Xe=new WeakMap,c.set(Pe,Xe));let et=Xe.get(O);et===void 0&&(et=n.getUniformBlockIndex(Pe,O.name),Xe.set(O,et))}function Ie(O,Pe){let et=c.get(Pe).get(O);l.get(Pe)!==et&&(n.uniformBlockBinding(Pe,et,O.__bindingPointIndex),l.set(Pe,et))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Ce=null,Oe={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,T=null,E=null,A=new wt(0,0,0),P=0,w=!1,M=null,R=null,N=null,G=null,$=null,te.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:j,bindFramebuffer:we,drawBuffers:pe,useProgram:_e,setBlending:xe,setMaterial:ue,setFlipSided:oe,setCullFace:le,setLineWidth:Ne,setPolygonOffset:Ee,setScissorTest:Le,activeTexture:ht,bindTexture:ft,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:Y,texImage2D:We,texImage3D:he,updateUBOMapping:Ve,uniformBlockBinding:Ie,texStorage2D:Re,texStorage3D:ze,texSubImage2D:ae,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:ke,scissor:me,viewport:ot,reset:Ke}}function gw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):al("canvas")}function x(C,b,Y){let ae=1,Z=ft(C);if((Z.width>Y||Z.height>Y)&&(ae=Y/Math.max(Z.width,Z.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(ae*Z.width),ke=Math.floor(ae*Z.height);h===void 0&&(h=m(q,ke));let Re=b?m(q,ke):h;return Re.width=q,Re.height=ke,Re.getContext("2d").drawImage(C,0,0,q,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+ke+")."),Re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,b,Y,ae,Z=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=b;if(b===n.RED&&(Y===n.FLOAT&&(q=n.R32F),Y===n.HALF_FLOAT&&(q=n.R16F),Y===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(q=n.R8UI),Y===n.UNSIGNED_SHORT&&(q=n.R16UI),Y===n.UNSIGNED_INT&&(q=n.R32UI),Y===n.BYTE&&(q=n.R8I),Y===n.SHORT&&(q=n.R16I),Y===n.INT&&(q=n.R32I)),b===n.RG&&(Y===n.FLOAT&&(q=n.RG32F),Y===n.HALF_FLOAT&&(q=n.RG16F),Y===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(q=n.RG8UI),Y===n.UNSIGNED_SHORT&&(q=n.RG16UI),Y===n.UNSIGNED_INT&&(q=n.RG32UI),Y===n.BYTE&&(q=n.RG8I),Y===n.SHORT&&(q=n.RG16I),Y===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(q=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(q=n.RGB16UI),Y===n.UNSIGNED_INT&&(q=n.RGB32UI),Y===n.BYTE&&(q=n.RGB8I),Y===n.SHORT&&(q=n.RGB16I),Y===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),Y===n.UNSIGNED_INT&&(q=n.RGBA32UI),Y===n.BYTE&&(q=n.RGBA8I),Y===n.SHORT&&(q=n.RGBA16I),Y===n.INT&&(q=n.RGBA32I)),b===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),b===n.RGBA){let ke=Z?rl:Wt.getTransfer(ae);Y===n.FLOAT&&(q=n.RGBA32F),Y===n.HALF_FLOAT&&(q=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(q=ke===tn?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(C,b){let Y;return C?b===null||b===Rr||b===ca?Y=n.DEPTH24_STENCIL8:b===Ss?Y=n.DEPTH32F_STENCIL8:b===aa&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rr||b===ca?Y=n.DEPTH_COMPONENT24:b===Ss?Y=n.DEPTH_COMPONENT32F:b===aa&&(Y=n.DEPTH_COMPONENT16),Y}function T(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Si&&C.minFilter!==mi?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=C.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&u.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),M(b)}function P(C){let b=i.get(C);if(b.__webglInit===void 0)return;let Y=C.source,ae=f.get(Y);if(ae){let Z=ae[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(C),Object.keys(ae).length===0&&f.delete(Y)}i.remove(C)}function w(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let Y=C.source,ae=f.get(Y);delete ae[b.__cacheKey],o.memory.textures--}function M(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let Z=0;Z<b.__webglFramebuffer[ae].length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[ae][Z]);else n.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[ae]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=C.textures;for(let ae=0,Z=Y.length;ae<Z;ae++){let q=i.get(Y[ae]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(Y[ae])}i.remove(C)}let R=0;function N(){R=0}function G(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function $(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function W(C,b){let Y=i.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(Y,C,b);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+b)}function ie(C,b){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){D(Y,C,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+b)}function ge(C,b){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){D(Y,C,b);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+b)}function ne(C,b){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){F(Y,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+b)}let Ce={[Zs]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},Oe={[Si]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[Nl]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Du]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},ye={[bg]:n.NEVER,[Cg]:n.ALWAYS,[wg]:n.LESS,[ad]:n.LEQUAL,[Sg]:n.EQUAL,[Eg]:n.GEQUAL,[Tg]:n.GREATER,[Ag]:n.NOTEQUAL};function Ze(C,b){if(b.type===Ss&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mi||b.magFilter===Du||b.magFilter===Nl||b.magFilter===ws||b.minFilter===mi||b.minFilter===Du||b.minFilter===Nl||b.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ce[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ce[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ce[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Oe[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Oe[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Si||b.minFilter!==Nl&&b.minFilter!==ws||b.type===Ss&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(C,b){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));let ae=b.source,Z=f.get(ae);Z===void 0&&(Z={},f.set(ae,Z));let q=$(b);if(q!==C.__cacheKey){Z[q]===void 0&&(Z[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),Z[q].usedTimes++;let ke=Z[C.__cacheKey];ke!==void 0&&(Z[C.__cacheKey].usedTimes--,ke.usedTimes===0&&w(b)),C.__cacheKey=q,C.__webglTexture=Z[q].texture}return Y}function z(C,b,Y){return Math.floor(Math.floor(C/Y)/b)}function re(C,b,Y,ae){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Y,ae,b.data);else{q.sort((he,me)=>he.start-me.start);let ke=0;for(let he=1;he<q.length;he++){let me=q[ke],ot=q[he],Ve=me.start+me.count,Ie=z(ot.start,b.width,4),Ke=z(me.start,b.width,4);ot.start<=Ve+1&&Ie===Ke&&z(ot.start+ot.count-1,b.width,4)===Ie?me.count=Math.max(me.count,ot.start+ot.count-me.start):(++ke,q[ke]=ot)}q.length=ke+1;let Re=n.getParameter(n.UNPACK_ROW_LENGTH),ze=n.getParameter(n.UNPACK_SKIP_PIXELS),We=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let he=0,me=q.length;he<me;he++){let ot=q[he],Ve=Math.floor(ot.start/4),Ie=Math.ceil(ot.count/4),Ke=Ve%b.width,O=Math.floor(Ve/b.width),Pe=Ie,Xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ke,O,Pe,Xe,Y,ae,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function D(C,b,Y){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);let Z=te(C,b),q=b.source;t.bindTexture(ae,C.__webglTexture,n.TEXTURE0+Y);let ke=i.get(q);if(q.version!==ke.__version||Z===!0){t.activeTexture(n.TEXTURE0+Y);let Re=Wt.getPrimaries(Wt.workingColorSpace),ze=b.colorSpace===Qs?null:Wt.getPrimaries(b.colorSpace),We=b.colorSpace===Qs||Re===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let he=x(b.image,!1,s.maxTextureSize);he=ht(b,he);let me=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),Ve=y(b.internalFormat,me,ot,b.colorSpace,b.isVideoTexture);Ze(ae,b);let Ie,Ke=b.mipmaps,O=b.isVideoTexture!==!0,Pe=ke.__version===void 0||Z===!0,Xe=q.dataReady,et=T(b,he);if(b.isDepthTexture)Ve=v(b.format===ua,b.type),Pe&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ve,he.width,he.height,0,me,ot,null));else if(b.isDataTexture)if(Ke.length>0){O&&Pe&&t.texStorage2D(n.TEXTURE_2D,et,Ve,Ke[0].width,Ke[0].height);for(let De=0,be=Ke.length;De<be;De++)Ie=Ke[De],O?Xe&&t.texSubImage2D(n.TEXTURE_2D,De,0,0,Ie.width,Ie.height,me,ot,Ie.data):t.texImage2D(n.TEXTURE_2D,De,Ve,Ie.width,Ie.height,0,me,ot,Ie.data);b.generateMipmaps=!1}else O?(Pe&&t.texStorage2D(n.TEXTURE_2D,et,Ve,he.width,he.height),Xe&&re(b,he,me,ot)):t.texImage2D(n.TEXTURE_2D,0,Ve,he.width,he.height,0,me,ot,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,Ve,Ke[0].width,Ke[0].height,he.depth);for(let De=0,be=Ke.length;De<be;De++)if(Ie=Ke[De],b.format!==Ai)if(me!==null)if(O){if(Xe)if(b.layerUpdates.size>0){let st=gd(Ie.width,Ie.height,b.format,b.type);for(let pt of b.layerUpdates){let Ct=Ie.data.subarray(pt*st/Ie.data.BYTES_PER_ELEMENT,(pt+1)*st/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,De,0,0,pt,Ie.width,Ie.height,1,me,Ct)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,De,0,0,0,Ie.width,Ie.height,he.depth,me,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,De,Ve,Ie.width,Ie.height,he.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,De,0,0,0,Ie.width,Ie.height,he.depth,me,ot,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,De,Ve,Ie.width,Ie.height,he.depth,0,me,ot,Ie.data)}else{O&&Pe&&t.texStorage2D(n.TEXTURE_2D,et,Ve,Ke[0].width,Ke[0].height);for(let De=0,be=Ke.length;De<be;De++)Ie=Ke[De],b.format!==Ai?me!==null?O?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,De,0,0,Ie.width,Ie.height,me,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,De,Ve,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Xe&&t.texSubImage2D(n.TEXTURE_2D,De,0,0,Ie.width,Ie.height,me,ot,Ie.data):t.texImage2D(n.TEXTURE_2D,De,Ve,Ie.width,Ie.height,0,me,ot,Ie.data)}else if(b.isDataArrayTexture)if(O){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,Ve,he.width,he.height,he.depth),Xe)if(b.layerUpdates.size>0){let De=gd(he.width,he.height,b.format,b.type);for(let be of b.layerUpdates){let st=he.data.subarray(be*De/he.data.BYTES_PER_ELEMENT,(be+1)*De/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,he.width,he.height,1,me,ot,st)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,me,ot,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,me,ot,he.data);else if(b.isData3DTexture)O?(Pe&&t.texStorage3D(n.TEXTURE_3D,et,Ve,he.width,he.height,he.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,me,ot,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,me,ot,he.data);else if(b.isFramebufferTexture){if(Pe)if(O)t.texStorage2D(n.TEXTURE_2D,et,Ve,he.width,he.height);else{let De=he.width,be=he.height;for(let st=0;st<et;st++)t.texImage2D(n.TEXTURE_2D,st,Ve,De,be,0,me,ot,null),De>>=1,be>>=1}}else if(Ke.length>0){if(O&&Pe){let De=ft(Ke[0]);t.texStorage2D(n.TEXTURE_2D,et,Ve,De.width,De.height)}for(let De=0,be=Ke.length;De<be;De++)Ie=Ke[De],O?Xe&&t.texSubImage2D(n.TEXTURE_2D,De,0,0,me,ot,Ie):t.texImage2D(n.TEXTURE_2D,De,Ve,me,ot,Ie);b.generateMipmaps=!1}else if(O){if(Pe){let De=ft(he);t.texStorage2D(n.TEXTURE_2D,et,Ve,De.width,De.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,ot,he)}else t.texImage2D(n.TEXTURE_2D,0,Ve,me,ot,he);g(b)&&p(ae),ke.__version=q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function F(C,b,Y){if(b.image.length!==6)return;let ae=te(C,b),Z=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let q=i.get(Z);if(Z.version!==q.__version||ae===!0){t.activeTexture(n.TEXTURE0+Y);let ke=Wt.getPrimaries(Wt.workingColorSpace),Re=b.colorSpace===Qs?null:Wt.getPrimaries(b.colorSpace),ze=b.colorSpace===Qs||ke===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let We=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,me=[];for(let be=0;be<6;be++)!We&&!he?me[be]=x(b.image[be],!0,s.maxCubemapSize):me[be]=he?b.image[be].image:b.image[be],me[be]=ht(b,me[be]);let ot=me[0],Ve=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),Ke=y(b.internalFormat,Ve,Ie,b.colorSpace),O=b.isVideoTexture!==!0,Pe=q.__version===void 0||ae===!0,Xe=Z.dataReady,et=T(b,ot);Ze(n.TEXTURE_CUBE_MAP,b);let De;if(We){O&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Ke,ot.width,ot.height);for(let be=0;be<6;be++){De=me[be].mipmaps;for(let st=0;st<De.length;st++){let pt=De[st];b.format!==Ai?Ve!==null?O?Xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,pt.width,pt.height,Ve,pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,Ke,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,pt.width,pt.height,Ve,Ie,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,Ke,pt.width,pt.height,0,Ve,Ie,pt.data)}}}else{if(De=b.mipmaps,O&&Pe){De.length>0&&et++;let be=ft(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Ke,be.width,be.height)}for(let be=0;be<6;be++)if(he){O?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me[be].width,me[be].height,Ve,Ie,me[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ke,me[be].width,me[be].height,0,Ve,Ie,me[be].data);for(let st=0;st<De.length;st++){let Ct=De[st].image[be].image;O?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,Ct.width,Ct.height,Ve,Ie,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,Ke,Ct.width,Ct.height,0,Ve,Ie,Ct.data)}}else{O?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ve,Ie,me[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ke,Ve,Ie,me[be]);for(let st=0;st<De.length;st++){let pt=De[st];O?Xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,Ve,Ie,pt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,Ke,Ve,Ie,pt.image[be])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function j(C,b,Y,ae,Z,q){let ke=r.convert(Y.format,Y.colorSpace),Re=r.convert(Y.type),ze=y(Y.internalFormat,ke,Re,Y.colorSpace),We=i.get(b),he=i.get(Y);if(he.__renderTarget=b,!We.__hasExternalTextures){let me=Math.max(1,b.width>>q),ot=Math.max(1,b.height>>q);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,ze,me,ot,b.depth,0,ke,Re,null):t.texImage2D(Z,q,ze,me,ot,0,ke,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,Z,he.__webglTexture,0,Ne(b)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,Z,he.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(C,b,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let ae=b.depthTexture,Z=ae&&ae.isDepthTexture?ae.type:null,q=v(b.stencilBuffer,Z),ke=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=Ne(b);Ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,q,b.width,b.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,C)}else{let ae=b.textures;for(let Z=0;Z<ae.length;Z++){let q=ae[Z],ke=r.convert(q.format,q.colorSpace),Re=r.convert(q.type),ze=y(q.internalFormat,ke,Re,q.colorSpace),We=Ne(b);Y&&Ee(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,ze,b.width,b.height):Ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,ze,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ze,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(b.depthTexture);ae.__renderTarget=b,(!ae.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let Z=ae.__webglTexture,q=Ne(b);if(b.depthTexture.format===Jo)Ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(b.depthTexture.format===ua)Ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function _e(C){let b=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",Z)};ae.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=ae}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ae=C.texture.mipmaps;ae&&ae.length>0?pe(b.__webglFramebuffer[0],C):pe(b.__webglFramebuffer,C)}else if(Y){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=n.createRenderbuffer(),we(b.__webglDepthbuffer[ae],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,q)}}else{let ae=C.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),we(b.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(C,b,Y){let ae=i.get(C);b!==void 0&&j(ae.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&_e(C)}function I(C){let b=C.texture,Y=i.get(C),ae=i.get(b);C.addEventListener("dispose",A);let Z=C.textures,q=C.isWebGLCubeRenderTarget===!0,ke=Z.length>1;if(ke||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,o.memory.textures++),q){Y.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[Re]=[];for(let ze=0;ze<b.mipmaps.length;ze++)Y.__webglFramebuffer[Re][ze]=n.createFramebuffer()}else Y.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Re=0;Re<b.mipmaps.length;Re++)Y.__webglFramebuffer[Re]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ke)for(let Re=0,ze=Z.length;Re<ze;Re++){let We=i.get(Z[Re]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Ee(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Re=0;Re<Z.length;Re++){let ze=Z[Re];Y.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Re]);let We=r.convert(ze.format,ze.colorSpace),he=r.convert(ze.type),me=y(ze.internalFormat,We,he,ze.colorSpace,C.isXRRenderTarget===!0),ot=Ne(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),we(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,b);for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)j(Y.__webglFramebuffer[Re][ze],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze);else j(Y.__webglFramebuffer[Re],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Re=0,ze=Z.length;Re<ze;Re++){let We=Z[Re],he=i.get(We),me=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,he.__webglTexture),Ze(me,We),j(Y.__webglFramebuffer,C,We,n.COLOR_ATTACHMENT0+Re,me,0),g(We)&&p(me)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Re=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,ae.__webglTexture),Ze(Re,b),b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)j(Y.__webglFramebuffer[ze],C,b,n.COLOR_ATTACHMENT0,Re,ze);else j(Y.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,Re,0);g(b)&&p(Re),t.unbindTexture()}C.depthBuffer&&_e(C)}function xe(C){let b=C.textures;for(let Y=0,ae=b.length;Y<ae;Y++){let Z=b[Y];if(g(Z)){let q=_(C),ke=i.get(Z).__webglTexture;t.bindTexture(q,ke),p(q),t.unbindTexture()}}}let ue=[],oe=[];function le(C){if(C.samples>0){if(Ee(C)===!1){let b=C.textures,Y=C.width,ae=C.height,Z=n.COLOR_BUFFER_BIT,q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(C),Re=b.length>1;if(Re)for(let We=0;We<b.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let ze=C.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let We=0;We<b.length;We++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[We]);let he=i.get(b[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,Z,n.NEAREST),l===!0&&(ue.length=0,oe.length=0,ue.push(n.COLOR_ATTACHMENT0+We),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ue.push(q),oe.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let We=0;We<b.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,ke.__webglColorRenderbuffer[We]);let he=i.get(b[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function Ee(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ht(C,b){let Y=C.colorSpace,ae=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==to&&Y!==Qs&&(Wt.getTransfer(Y)===tn?(ae!==Ai||Z!==hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=ie,this.setTexture3D=ge,this.setTextureCube=ne,this.rebindTextures=Be,this.setupRenderTarget=I,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ee}function xw(n,e){function t(i,s=Qs){let r,o=Wt.getTransfer(s);if(i===hs)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===Ss)return n.FLOAT;if(i===la)return n.HALF_FLOAT;if(i===nd)return n.ALPHA;if(i===id)return n.RGB;if(i===Ai)return n.RGBA;if(i===Jo)return n.DEPTH_COMPONENT;if(i===ua)return n.DEPTH_STENCIL;if(i===sd)return n.RED;if(i===Nu)return n.RED_INTEGER;if(i===rd)return n.RG;if(i===Ou)return n.RG_INTEGER;if(i===Bu)return n.RGBA_INTEGER;if(i===Ol||i===Bl||i===zl||i===kl)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===ku||i===Vu||i===Hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gu||i===Wu||i===Xu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gu||i===Wu)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xu)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qu||i===Yu||i===Zu||i===Ju||i===$u||i===Ku||i===ju||i===Qu||i===eh||i===th||i===nh||i===ih||i===sh||i===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qu)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zu)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ju)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$u)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ku)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ju)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===ah||i===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oh)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===uh||i===hh||i===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:vw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends Js{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Rd,p={},_=t.getContextAttributes(),y=null,v=null,T=[],E=[],A=new Ye,P=null,w=new hi;w.viewport=new Kt;let M=new hi;M.viewport=new Kt;let R=[w,M],N=new bu,G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let F=T[D];return F===void 0&&(F=new ta,T[D]=F),F.getTargetRaySpace()},this.getControllerGrip=function(D){let F=T[D];return F===void 0&&(F=new ta,T[D]=F),F.getGripSpace()},this.getHand=function(D){let F=T[D];return F===void 0&&(F=new ta,T[D]=F),F.getHandSpace()};function W(D){let F=E.indexOf(D.inputSource);if(F===-1)return;let j=T[F];j!==void 0&&(j.update(D.inputSource,D.frame,c||o),j.dispatchEvent({type:D.type,data:D.inputSource}))}function ie(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",ge);for(let D=0;D<T.length;D++){let F=E[D];F!==null&&(E[D]=null,T[D].disconnect(F))}G=null,$=null,g.reset();for(let D in p)delete p[D];e.setRenderTarget(y),d=null,f=null,h=null,s=null,v=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",ge),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,we=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=_.stencil?ua:Jo,we=_.stencil?ca:Rr);let _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new $i(f.textureWidth,f.textureHeight,{format:Ai,type:hs,depthTexture:new so(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new $i(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:hs,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ge(D){for(let F=0;F<D.removed.length;F++){let j=D.removed[F],we=E.indexOf(j);we>=0&&(E[we]=null,T[we].disconnect(j))}for(let F=0;F<D.added.length;F++){let j=D.added[F],we=E.indexOf(j);if(we===-1){for(let _e=0;_e<T.length;_e++)if(_e>=E.length){E.push(j),we=_e;break}else if(E[_e]===null){E[_e]=j,we=_e;break}if(we===-1)break}let pe=T[we];pe&&pe.connect(j)}}let ne=new U,Ce=new U;function Oe(D,F,j){ne.setFromMatrixPosition(F.matrixWorld),Ce.setFromMatrixPosition(j.matrixWorld);let we=ne.distanceTo(Ce),pe=F.projectionMatrix.elements,_e=j.projectionMatrix.elements,Be=pe[14]/(pe[10]-1),I=pe[14]/(pe[10]+1),xe=(pe[9]+1)/pe[5],ue=(pe[9]-1)/pe[5],oe=(pe[8]-1)/pe[0],le=(_e[8]+1)/_e[0],Ne=Be*oe,Ee=Be*le,Le=we/(-oe+le),ht=Le*-oe;if(F.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(ht),D.translateZ(Le),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),pe[10]===-1)D.projectionMatrix.copy(F.projectionMatrix),D.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let ft=Be+Le,C=I+Le,b=Ne-ht,Y=Ee+(we-ht),ae=xe*I/C*ft,Z=ue*I/C*ft;D.projectionMatrix.makePerspective(b,Y,ae,Z,ft,C),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ye(D,F){F===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(F.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let F=D.near,j=D.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&(j=g.depthFar)),N.near=M.near=w.near=F,N.far=M.far=w.far=j,(G!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,$=N.far),N.layers.mask=D.layers.mask|6,w.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let we=D.parent,pe=N.cameras;ye(N,we);for(let _e=0;_e<pe.length;_e++)ye(pe[_e],we);pe.length===2?Oe(N,w,M):N.projectionMatrix.copy(w.projectionMatrix),Ze(D,N,we)};function Ze(D,F,j){j===null?D.matrix.copy(F.matrixWorld):(D.matrix.copy(j.matrixWorld),D.matrix.invert(),D.matrix.multiply(F.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(F.projectionMatrix),D.projectionMatrixInverse.copy(F.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=$o*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(D){return p[D]};let te=null;function z(D,F){if(u=F.getViewerPose(c||o),m=F,u!==null){let j=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let we=!1;j.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let I=0;I<j.length;I++){let xe=j[I],ue=null;if(d!==null)ue=d.getViewport(xe);else{let le=h.getViewSubImage(f,xe);ue=le.viewport,I===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let oe=R[I];oe===void 0&&(oe=new hi,oe.layers.enable(I),oe.viewport=new Kt,R[I]=oe),oe.matrix.fromArray(xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ue.x,ue.y,ue.width,ue.height),I===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(oe)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let I=h.getDepthInformation(j[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<j.length;I++){let xe=j[I].camera;if(xe){let ue=p[xe];ue||(ue=new ml,p[xe]=ue);let oe=h.getCameraImage(xe);ue.sourceTexture=oe}}}}for(let j=0;j<T.length;j++){let we=E[j],pe=T[j];we!==null&&pe!==void 0&&pe.update(we,F,c||o)}te&&te(D,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),m=null}let re=new a0;re.setAnimationLoop(z),this.setAnimationLoop=function(D){te=D},this.dispose=function(){}}},go=new Ti,_w=new Ot;function Mw(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,fd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===si&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===si&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,go.copy(v),go.x*=-1,go.y*=-1,go.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),g.envMapRotation.value.setFromMatrix4(_w.makeRotationFromEuler(go)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===si&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function u(_){let y=h();_.__bindingPointIndex=y;let v=n.createBuffer(),T=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=P.length;w<M;w++){let R=P[w];if(d(R,E,w,T)===!0){let N=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],$=0;for(let W=0;W<G.length;W++){let ie=G[W],ge=x(ie);typeof ie=="number"||typeof ie=="boolean"?(R.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,N+$,R.__data)):ie.isMatrix3?(R.__data[0]=ie.elements[0],R.__data[1]=ie.elements[1],R.__data[2]=ie.elements[2],R.__data[3]=0,R.__data[4]=ie.elements[3],R.__data[5]=ie.elements[4],R.__data[6]=ie.elements[5],R.__data[7]=0,R.__data[8]=ie.elements[6],R.__data[9]=ie.elements[7],R.__data[10]=ie.elements[8],R.__data[11]=0):(ie.toArray(R.__data,$),$+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,T){let E=_.value,A=y+"_"+v;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(_){let y=_.uniforms,v=0,T=16;for(let A=0,P=y.length;A<P;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,R=w.length;M<R;M++){let N=w[M],G=Array.isArray(N.value)?N.value:[N.value];for(let $=0,W=G.length;$<W;$++){let ie=G[$],ge=x(ie),ne=v%T,Ce=ne%ge.boundary,Oe=ne+Ce;v+=Ce,Oe!==0&&T-Oe<ge.storage&&(v+=T-Oe),N.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=ge.storage}}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xh=class{constructor(e={}){let{canvas:t=Rg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=gn;let E=0,A=0,P=null,w=-1,M=null,R=new Kt,N=new Kt,G=null,$=new wt(0),W=0,ie=t.width,ge=t.height,ne=1,Ce=null,Oe=null,ye=new Kt(0,0,ie,ge),Ze=new Kt(0,0,ie,ge),te=!1,z=new na,re=!1,D=!1,F=new Ot,j=new U,we=new Kt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Be(){return P===null?ne:1}let I=i;function xe(S,B){return t.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",De,!1),I===null){let B="webgl2";if(I=xe(B,S),I===null)throw xe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ue,oe,le,Ne,Ee,Le,ht,ft,C,b,Y,ae,Z,q,ke,Re,ze,We,he,me,ot,Ve,Ie,Ke;function O(){ue=new kM(I),ue.init(),Ve=new xw(I,ue),oe=new LM(I,ue,e,Ve),le=new mw(I,ue),oe.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Ne=new GM(I),Ee=new nw,Le=new gw(I,ue,le,Ee,oe,Ve,Ne),ht=new FM(v),ft=new zM(v),C=new Jy(I),Ie=new PM(I,C),b=new VM(I,C,Ne,Ie),Y=new XM(I,b,C,Ne),he=new WM(I,oe,Le),Re=new UM(Ee),ae=new tw(v,ht,ft,ue,oe,Ie,Re),Z=new Mw(v,Ee),q=new sw,ke=new uw(ue),We=new IM(v,ht,ft,le,Y,d,l),ze=new dw(v,Y,oe),Ke=new bw(I,Ne,oe,le),me=new DM(I,ue,Ne),ot=new HM(I,ue,Ne),Ne.programs=ae.programs,v.capabilities=oe,v.extensions=ue,v.properties=Ee,v.renderLists=q,v.shadowMap=ze,v.state=le,v.info=Ne}O();let Pe=new Id(v,I);this.xr=Pe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(S){S!==void 0&&(ne=S,this.setSize(ie,ge,!1))},this.getSize=function(S){return S.set(ie,ge)},this.setSize=function(S,B,Q=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=S,ge=B,t.width=Math.floor(S*ne),t.height=Math.floor(B*ne),Q===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(ie*ne,ge*ne).floor()},this.setDrawingBufferSize=function(S,B,Q){ie=S,ge=B,ne=Q,t.width=Math.floor(S*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ye)},this.setViewport=function(S,B,Q,ee){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,B,Q,ee),le.viewport(R.copy(ye).multiplyScalar(ne).round())},this.getScissor=function(S){return S.copy(Ze)},this.setScissor=function(S,B,Q,ee){S.isVector4?Ze.set(S.x,S.y,S.z,S.w):Ze.set(S,B,Q,ee),le.scissor(N.copy(Ze).multiplyScalar(ne).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){le.setScissorTest(te=S)},this.setOpaqueSort=function(S){Ce=S},this.setTransparentSort=function(S){Oe=S},this.getClearColor=function(S){return S.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,Q=!0){let ee=0;if(S){let k=!1;if(P!==null){let Te=P.texture.format;k=Te===Bu||Te===Ou||Te===Nu}if(k){let Te=P.texture.type,Fe=Te===hs||Te===Rr||Te===aa||Te===ca||Te===Uu||Te===Fu,Se=We.getClearColor(),se=We.getClearAlpha(),$e=Se.r,Ae=Se.g,qe=Se.b;Fe?(m[0]=$e,m[1]=Ae,m[2]=qe,m[3]=se,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=$e,x[1]=Ae,x[2]=qe,x[3]=se,I.clearBufferiv(I.COLOR,0,x))}else ee|=I.COLOR_BUFFER_BIT}B&&(ee|=I.DEPTH_BUFFER_BIT),Q&&(ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",De,!1),We.dispose(),q.dispose(),ke.dispose(),Ee.dispose(),ht.dispose(),ft.dispose(),Y.dispose(),Ie.dispose(),Ke.dispose(),ae.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",V),Pe.removeEventListener("sessionend",ve),L.stop()};function Xe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Ne.autoReset,B=ze.enabled,Q=ze.autoUpdate,ee=ze.needsUpdate,k=ze.type;O(),Ne.autoReset=S,ze.enabled=B,ze.autoUpdate=Q,ze.needsUpdate=ee,ze.type=k}function De(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function be(S){let B=S.target;B.removeEventListener("dispose",be),st(B)}function st(S){pt(S),Ee.remove(S)}function pt(S){let B=Ee.get(S).programs;B!==void 0&&(B.forEach(function(Q){ae.releaseProgram(Q)}),S.isShaderMaterial&&ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Q,ee,k,Te){B===null&&(B=pe);let Fe=k.isMesh&&k.matrixWorld.determinant()<0,Se=Ue(S,B,Q,ee,k);le.setMaterial(ee,Fe);let se=Q.index,$e=1;if(ee.wireframe===!0){if(se=b.getWireframeAttribute(Q),se===void 0)return;$e=2}let Ae=Q.drawRange,qe=Q.attributes.position,Je=Ae.start*$e,vt=(Ae.start+Ae.count)*$e;Te!==null&&(Je=Math.max(Je,Te.start*$e),vt=Math.min(vt,(Te.start+Te.count)*$e)),se!==null?(Je=Math.max(Je,0),vt=Math.min(vt,se.count)):qe!=null&&(Je=Math.max(Je,0),vt=Math.min(vt,qe.count));let gt=vt-Je;if(gt<0||gt===1/0)return;Ie.setup(k,ee,Se,Q,se);let Qe,Et=me;if(se!==null&&(Qe=C.get(se),Et=ot,Et.setIndex(Qe)),k.isMesh)ee.wireframe===!0?(le.setLineWidth(ee.wireframeLinewidth*Be()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(k.isLine){let je=ee.linewidth;je===void 0&&(je=1),le.setLineWidth(je*Be()),k.isLineSegments?Et.setMode(I.LINES):k.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else k.isPoints?Et.setMode(I.POINTS):k.isSprite&&Et.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let je=k._multiDrawStarts,Ut=k._multiDrawCounts,at=k._multiDrawCount,Zt=se?C.get(se).bytesPerElement:1,Jn=Ee.get(ee).currentProgram.getUniforms();for(let Fn=0;Fn<at;Fn++)Jn.setValue(I,"_gl_DrawID",Fn),Et.render(je[Fn]/Zt,Ut[Fn])}else if(k.isInstancedMesh)Et.renderInstances(Je,gt,k.count);else if(Q.isInstancedBufferGeometry){let je=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ut=Math.min(Q.instanceCount,je);Et.renderInstances(Je,gt,Ut)}else Et.render(Je,gt)};function Ct(S,B,Q){S.transparent===!0&&S.side===wn&&S.forceSinglePass===!1?(S.side=si,S.needsUpdate=!0,Ge(S,B,Q),S.side=ls,S.needsUpdate=!0,Ge(S,B,Q),S.side=wn):Ge(S,B,Q)}this.compile=function(S,B,Q=null){Q===null&&(Q=S),p=ke.get(Q),p.init(B),y.push(p),Q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==Q&&S.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let ee=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Te=k.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Se=Te[Fe];Ct(Se,Q,k),ee.add(Se)}else Ct(Te,Q,k),ee.add(Te)}),p=y.pop(),ee},this.compileAsync=function(S,B,Q=null){let ee=this.compile(S,B,Q);return new Promise(k=>{function Te(){if(ee.forEach(function(Fe){Ee.get(Fe).currentProgram.isReady()&&ee.delete(Fe)}),ee.size===0){k(S);return}setTimeout(Te,10)}ue.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let At=null;function Qn(S){At&&At(S)}function V(){L.stop()}function ve(){L.start()}let L=new a0;L.setAnimationLoop(Qn),typeof self<"u"&&L.setContext(self),this.setAnimationLoop=function(S){At=S,Pe.setAnimationLoop(S),S===null?L.stop():L.start()},Pe.addEventListener("sessionstart",V),Pe.addEventListener("sessionend",ve),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(B),B=Pe.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,B,P),p=ke.get(S,y.length),p.init(B),y.push(p),F.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z.setFromProjectionMatrix(F,as,B.reversedDepth),D=this.localClippingEnabled,re=Re.init(this.clippingPlanes,D),g=q.get(S,_.length),g.init(),_.push(g),Pe.enabled===!0&&Pe.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&K(Te,B,-1/0,v.sortObjects)}K(S,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Ce,Oe),_e=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,_e&&We.addToRenderList(g,S),this.info.render.frame++,re===!0&&Re.beginShadows();let Q=p.state.shadowsArray;ze.render(Q,S,B),re===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let Te=B.cameras;if(k.length>0)for(let Fe=0,Se=Te.length;Fe<Se;Fe++){let se=Te[Fe];ce(ee,k,S,se)}_e&&We.render(S);for(let Fe=0,Se=Te.length;Fe<Se;Fe++){let se=Te[Fe];X(g,S,se,se.viewport)}}else k.length>0&&ce(ee,k,S,B),_e&&We.render(S),X(g,S,B);P!==null&&A===0&&(Le.updateMultisampleRenderTarget(P),Le.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(v,S,B),Ie.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],re===!0&&Re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function K(S,B,Q,ee){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){ee&&we.setFromMatrixPosition(S.matrixWorld).applyMatrix4(F);let Fe=Y.update(S),Se=S.material;Se.visible&&g.push(S,Fe,Se,Q,we.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){let Fe=Y.update(S),Se=S.material;if(ee&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),we.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),we.copy(Fe.boundingSphere.center)),we.applyMatrix4(S.matrixWorld).applyMatrix4(F)),Array.isArray(Se)){let se=Fe.groups;for(let $e=0,Ae=se.length;$e<Ae;$e++){let qe=se[$e],Je=Se[qe.materialIndex];Je&&Je.visible&&g.push(S,Fe,Je,Q,we.z,qe)}}else Se.visible&&g.push(S,Fe,Se,Q,we.z,null)}}let Te=S.children;for(let Fe=0,Se=Te.length;Fe<Se;Fe++)K(Te[Fe],B,Q,ee)}function X(S,B,Q,ee){let k=S.opaque,Te=S.transmissive,Fe=S.transparent;p.setupLightsView(Q),re===!0&&Re.setGlobalState(v.clippingPlanes,Q),ee&&le.viewport(R.copy(ee)),k.length>0&&Me(k,B,Q),Te.length>0&&Me(Te,B,Q),Fe.length>0&&Me(Fe,B,Q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function ce(S,B,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new $i(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?la:hs,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||R;Te.setSize(Fe.z*v.transmissionResolutionScale,Fe.w*v.transmissionResolutionScale);let Se=v.getRenderTarget(),se=v.getActiveCubeFace(),$e=v.getActiveMipmapLevel();v.setRenderTarget(Te),v.getClearColor($),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),_e&&We.render(Q);let Ae=v.toneMapping;v.toneMapping=js;let qe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),re===!0&&Re.setGlobalState(v.clippingPlanes,ee),Me(S,Q,ee),Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let vt=0,gt=B.length;vt<gt;vt++){let Qe=B[vt],Et=Qe.object,je=Qe.geometry,Ut=Qe.material,at=Qe.group;if(Ut.side===wn&&Et.layers.test(ee.layers)){let Zt=Ut.side;Ut.side=si,Ut.needsUpdate=!0,fe(Et,Q,ee,je,Ut,at),Ut.side=Zt,Ut.needsUpdate=!0,Je=!0}}Je===!0&&(Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te))}v.setRenderTarget(Se,se,$e),v.setClearColor($,W),qe!==void 0&&(ee.viewport=qe),v.toneMapping=Ae}function Me(S,B,Q){let ee=B.isScene===!0?B.overrideMaterial:null;for(let k=0,Te=S.length;k<Te;k++){let Fe=S[k],Se=Fe.object,se=Fe.geometry,$e=Fe.group,Ae=Fe.material;Ae.allowOverride===!0&&ee!==null&&(Ae=ee),Se.layers.test(Q.layers)&&fe(Se,B,Q,se,Ae,$e)}}function fe(S,B,Q,ee,k,Te){S.onBeforeRender(v,B,Q,ee,k,Te),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(v,B,Q,ee,S,Te),k.transparent===!0&&k.side===wn&&k.forceSinglePass===!1?(k.side=si,k.needsUpdate=!0,v.renderBufferDirect(Q,B,ee,k,S,Te),k.side=ls,k.needsUpdate=!0,v.renderBufferDirect(Q,B,ee,k,S,Te),k.side=wn):v.renderBufferDirect(Q,B,ee,k,S,Te),S.onAfterRender(v,B,Q,ee,k,Te)}function Ge(S,B,Q){B.isScene!==!0&&(B=pe);let ee=Ee.get(S),k=p.state.lights,Te=p.state.shadowsArray,Fe=k.state.version,Se=ae.getParameters(S,k.state,Te,B,Q),se=ae.getProgramCacheKey(Se),$e=ee.programs;ee.environment=S.isMeshStandardMaterial?B.environment:null,ee.fog=B.fog,ee.envMap=(S.isMeshStandardMaterial?ft:ht).get(S.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,$e===void 0&&(S.addEventListener("dispose",be),$e=new Map,ee.programs=$e);let Ae=$e.get(se);if(Ae!==void 0){if(ee.currentProgram===Ae&&ee.lightsStateVersion===Fe)return tt(S,Se),Ae}else Se.uniforms=ae.getUniforms(S),S.onBeforeCompile(Se,v),Ae=ae.acquireProgram(Se,se),$e.set(se,Ae),ee.uniforms=Se.uniforms;let qe=ee.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qe.clippingPlanes=Re.uniform),tt(S,Se),ee.needsLights=lt(S),ee.lightsStateVersion=Fe,ee.needsLights&&(qe.ambientLightColor.value=k.state.ambient,qe.lightProbe.value=k.state.probe,qe.directionalLights.value=k.state.directional,qe.directionalLightShadows.value=k.state.directionalShadow,qe.spotLights.value=k.state.spot,qe.spotLightShadows.value=k.state.spotShadow,qe.rectAreaLights.value=k.state.rectArea,qe.ltc_1.value=k.state.rectAreaLTC1,qe.ltc_2.value=k.state.rectAreaLTC2,qe.pointLights.value=k.state.point,qe.pointLightShadows.value=k.state.pointShadow,qe.hemisphereLights.value=k.state.hemi,qe.directionalShadowMap.value=k.state.directionalShadowMap,qe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qe.spotShadowMap.value=k.state.spotShadowMap,qe.spotLightMatrix.value=k.state.spotLightMatrix,qe.spotLightMap.value=k.state.spotLightMap,qe.pointShadowMap.value=k.state.pointShadowMap,qe.pointShadowMatrix.value=k.state.pointShadowMatrix),ee.currentProgram=Ae,ee.uniformsList=null,Ae}function He(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=da.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function tt(S,B){let Q=Ee.get(S);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Ue(S,B,Q,ee,k){B.isScene!==!0&&(B=pe),Le.resetTextureUnits();let Te=B.fog,Fe=ee.isMeshStandardMaterial?B.environment:null,Se=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:to,se=(ee.isMeshStandardMaterial?ft:ht).get(ee.envMap||Fe),$e=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ae=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!Q.morphAttributes.position,Je=!!Q.morphAttributes.normal,vt=!!Q.morphAttributes.color,gt=js;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=v.toneMapping);let Qe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Et=Qe!==void 0?Qe.length:0,je=Ee.get(ee),Ut=p.state.lights;if(re===!0&&(D===!0||S!==M)){let ln=S===M&&ee.id===w;Re.setState(ee,S,ln)}let at=!1;ee.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ut.state.version||je.outputColorSpace!==Se||k.isBatchedMesh&&je.batching===!1||!k.isBatchedMesh&&je.batching===!0||k.isBatchedMesh&&je.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&je.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&je.instancing===!1||!k.isInstancedMesh&&je.instancing===!0||k.isSkinnedMesh&&je.skinning===!1||!k.isSkinnedMesh&&je.skinning===!0||k.isInstancedMesh&&je.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&je.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&je.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&je.instancingMorph===!1&&k.morphTexture!==null||je.envMap!==se||ee.fog===!0&&je.fog!==Te||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Re.numPlanes||je.numIntersection!==Re.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==Ae||je.morphTargets!==qe||je.morphNormals!==Je||je.morphColors!==vt||je.toneMapping!==gt||je.morphTargetsCount!==Et)&&(at=!0):(at=!0,je.__version=ee.version);let Zt=je.currentProgram;at===!0&&(Zt=Ge(ee,B,k));let Jn=!1,Fn=!1,Di=!1,Vt=Zt.getUniforms(),an=je.uniforms;if(le.useProgram(Zt.program)&&(Jn=!0,Fn=!0,Di=!0),ee.id!==w&&(w=ee.id,Fn=!0),Jn||M!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Vt.setValue(I,"projectionMatrix",S.projectionMatrix),Vt.setValue(I,"viewMatrix",S.matrixWorldInverse);let en=Vt.map.cameraPosition;en!==void 0&&en.setValue(I,j.setFromMatrixPosition(S.matrixWorld)),oe.logarithmicDepthBuffer&&Vt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Vt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Fn=!0,Di=!0)}if(k.isSkinnedMesh){Vt.setOptional(I,k,"bindMatrix"),Vt.setOptional(I,k,"bindMatrixInverse");let ln=k.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Vt.setValue(I,"boneTexture",ln.boneTexture,Le))}k.isBatchedMesh&&(Vt.setOptional(I,k,"batchingTexture"),Vt.setValue(I,"batchingTexture",k._matricesTexture,Le),Vt.setOptional(I,k,"batchingIdTexture"),Vt.setValue(I,"batchingIdTexture",k._indirectTexture,Le),Vt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Vt.setValue(I,"batchingColorTexture",k._colorsTexture,Le));let zt=Q.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&he.update(k,Q,Zt),(Fn||je.receiveShadow!==k.receiveShadow)&&(je.receiveShadow=k.receiveShadow,Vt.setValue(I,"receiveShadow",k.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(an.envMap.value=se,an.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&B.environment!==null&&(an.envMapIntensity.value=B.environmentIntensity),Fn&&(Vt.setValue(I,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&rt(an,Di),Te&&ee.fog===!0&&Z.refreshFogUniforms(an,Te),Z.refreshMaterialUniforms(an,ee,ne,ge,p.state.transmissionRenderTarget[S.id]),da.upload(I,He(je),an,Le)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(da.upload(I,He(je),an,Le),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Vt.setValue(I,"center",k.center),Vt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Vt.setValue(I,"normalMatrix",k.normalMatrix),Vt.setValue(I,"modelMatrix",k.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let ln=ee.uniformsGroups;for(let en=0,Mi=ln.length;en<Mi;en++){let Ft=ln[en];Ke.update(Ft,Zt),Ke.bind(Ft,Zt)}}return Zt}function rt(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function lt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,B,Q){let ee=Ee.get(S);ee.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ee.get(S.texture).__webglTexture=B,Ee.get(S.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let Q=Ee.get(S);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0};let Rt=I.createFramebuffer();this.setRenderTarget=function(S,B=0,Q=0){P=S,E=B,A=Q;let ee=!0,k=null,Te=!1,Fe=!1;if(S){let se=Ee.get(S);if(se.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),ee=!1;else if(se.__webglFramebuffer===void 0)Le.setupRenderTarget(S);else if(se.__hasExternalTextures)Le.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(se.__boundDepthTexture!==qe){if(qe!==null&&Ee.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(S)}}let $e=S.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Fe=!0);let Ae=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?k=Ae[B][Q]:k=Ae[B],Te=!0):S.samples>0&&Le.useMultisampledRTT(S)===!1?k=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Ae)?k=Ae[Q]:k=Ae,R.copy(S.viewport),N.copy(S.scissor),G=S.scissorTest}else R.copy(ye).multiplyScalar(ne).floor(),N.copy(Ze).multiplyScalar(ne).floor(),G=te;if(Q!==0&&(k=Rt),le.bindFramebuffer(I.FRAMEBUFFER,k)&&ee&&le.drawBuffers(S,k),le.viewport(R),le.scissor(N),le.setScissorTest(G),Te){let se=Ee.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,se.__webglTexture,Q)}else if(Fe){let se=B;for(let $e=0;$e<S.textures.length;$e++){let Ae=Ee.get(S.textures[$e]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+$e,Ae.__webglTexture,Q,se)}}else if(S!==null&&Q!==0){let se=Ee.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,se.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(S,B,Q,ee,k,Te,Fe,Se=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(se=se[Fe]),se){le.bindFramebuffer(I.FRAMEBUFFER,se);try{let $e=S.textures[Se],Ae=$e.format,qe=$e.type;if(!oe.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-ee&&Q>=0&&Q<=S.height-k&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(B,Q,ee,k,Ve.convert(Ae),Ve.convert(qe),Te))}finally{let $e=P!==null?Ee.get(P).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(S,B,Q,ee,k,Te,Fe,Se=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(se=se[Fe]),se)if(B>=0&&B<=S.width-ee&&Q>=0&&Q<=S.height-k){le.bindFramebuffer(I.FRAMEBUFFER,se);let $e=S.textures[Se],Ae=$e.format,qe=$e.type;if(!oe.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,Te.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(B,Q,ee,k,Ve.convert(Ae),Ve.convert(qe),0);let vt=P!==null?Ee.get(P).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,vt);let gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ig(I,gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Te),I.deleteBuffer(Je),I.deleteSync(gt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,Q=0){let ee=Math.pow(2,-Q),k=Math.floor(S.image.width*ee),Te=Math.floor(S.image.height*ee),Fe=B!==null?B.x:0,Se=B!==null?B.y:0;Le.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Fe,Se,k,Te),le.unbindTexture()};let Qt=I.createFramebuffer(),ut=I.createFramebuffer();this.copyTextureToTexture=function(S,B,Q=null,ee=null,k=0,Te=null){Te===null&&(k!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=k,k=0):Te=0);let Fe,Se,se,$e,Ae,qe,Je,vt,gt,Qe=S.isCompressedTexture?S.mipmaps[Te]:S.image;if(Q!==null)Fe=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,se=Q.isBox3?Q.max.z-Q.min.z:1,$e=Q.min.x,Ae=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{let zt=Math.pow(2,-k);Fe=Math.floor(Qe.width*zt),Se=Math.floor(Qe.height*zt),S.isDataArrayTexture?se=Qe.depth:S.isData3DTexture?se=Math.floor(Qe.depth*zt):se=1,$e=0,Ae=0,qe=0}ee!==null?(Je=ee.x,vt=ee.y,gt=ee.z):(Je=0,vt=0,gt=0);let Et=Ve.convert(B.format),je=Ve.convert(B.type),Ut;B.isData3DTexture?(Le.setTexture3D(B,0),Ut=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Le.setTexture2DArray(B,0),Ut=I.TEXTURE_2D_ARRAY):(Le.setTexture2D(B,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let at=I.getParameter(I.UNPACK_ROW_LENGTH),Zt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Jn=I.getParameter(I.UNPACK_SKIP_PIXELS),Fn=I.getParameter(I.UNPACK_SKIP_ROWS),Di=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Vt=S.isDataArrayTexture||S.isData3DTexture,an=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let zt=Ee.get(S),ln=Ee.get(B),en=Ee.get(zt.__renderTarget),Mi=Ee.get(ln.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Ft=0;Ft<se;Ft++)Vt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,k,qe+Ft),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,Te,gt+Ft)),I.blitFramebuffer($e,Ae,Fe,Se,Je,vt,Fe,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Ee.has(S)){let zt=Ee.get(S),ln=Ee.get(B);le.bindFramebuffer(I.READ_FRAMEBUFFER,Qt),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,ut);for(let en=0;en<se;en++)Vt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,k,qe+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,k),an?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,Te,gt+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,Te),k!==0?I.blitFramebuffer($e,Ae,Fe,Se,Je,vt,Fe,Se,I.COLOR_BUFFER_BIT,I.NEAREST):an?I.copyTexSubImage3D(Ut,Te,Je,vt,gt+en,$e,Ae,Fe,Se):I.copyTexSubImage2D(Ut,Te,Je,vt,$e,Ae,Fe,Se);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else an?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Ut,Te,Je,vt,gt,Fe,Se,se,Et,je,Qe.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,Te,Je,vt,gt,Fe,Se,se,Et,Qe.data):I.texSubImage3D(Ut,Te,Je,vt,gt,Fe,Se,se,Et,je,Qe):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Te,Je,vt,Fe,Se,Et,je,Qe.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Te,Je,vt,Qe.width,Qe.height,Et,Qe.data):I.texSubImage2D(I.TEXTURE_2D,Te,Je,vt,Fe,Se,Et,je,Qe);I.pixelStorei(I.UNPACK_ROW_LENGTH,at),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Jn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Di),Te===0&&B.generateMipmaps&&I.generateMipmap(Ut),le.unbindTexture()},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&Le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Le.setTextureCube(S,0):S.isData3DTexture?Le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Le.setTexture2DArray(S,0):Le.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,le.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function f0(n){let e=new io,t=new ao(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new Ye},px:{value:new Ye},invertPV:{value:new Ot},oldPV:{value:new Ot}},a=new Hn({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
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
 }`});e.add(new nn(new En(2,2),a));let l=new Ot;return(c,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(c,u);return}let{width:m,height:x}=n.domElement;(!i||i.width!==m||i.height!==x)&&(i?.dispose(),s=-1,i=new $i(m,x,{depthTexture:new so(m,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/m,1)),n.setRenderTarget(i);try{n.render(c,u)}finally{n.setRenderTarget(null)}let g=f.time-r;l.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(l).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&g>0&&g<.24?d.blur/100*Math.min(2,1/(24*g)):0,n.render(e,t),o.oldPV.value.copy(l),s=f.index,r=f.time}}var ma=`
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
`;function d0(n){let e=ma.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=ma.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return ma;let i=n?10:14,s=n?16:28;return ma.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+ma.slice(t)}var p0=`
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
`;function m0(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,l],c)=>t[c?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-l/.18)*e.height)),t.stroke();let i=new cs(e);return i.anisotropy=4,i}var g0=`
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
`,x0=`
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
`,v0=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,y0=`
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
`,_0=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function Dd(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of $h(e,s.page,t))i.set(r,s);return i}function M0(n,e,t){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:i,height:s}=n,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=Math.min(e.width,e.height),l=i*a/e.width,c=s*a/e.height;if((l<i||c<s)&&(o.fillStyle="#fff",o.fillRect(0,0,i,s)),o.drawImage(n,t?i-l:0,(s-c)*.5,l,c),e.shape==="none")return r;let u=i*(t?1-e.x/100:e.x/100),h=s*e.y/100,f=i*e.width/100,d=s*e.height/100,m=Math.max(1,Math.min(f,d)*e.size/200),x=m*i/f,g=m*s/d,p=(_,y)=>{o.beginPath();let v=x+_,T=g+_;if(e.shape==="circle"||e.shape==="oval")o.ellipse(u,h,v,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let E=e.shape==="slot"?T*.22:T;o.roundRect(u-v,h-E,v*2,E*2,Math.min(E,v*.06))}o.globalCompositeOperation=y?"destination-out":"source-over",o.fillStyle=y?"black":"rgba(57,41,20,.32)",o.fill()};return p(Math.max(1,i*.0018),!1),p(0,!0),r}function b0(n,e,t,i,s){let r=new Vn;e.add(r);let o=new Map,a=new Map,l,c,u=Promise.resolve(),h=0,f=0,d=new Ar(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function m(z,re,D){let F=new nn(re,new Gn({roughness:.72,side:wn,...D}));return F.castShadow=F.receiveShadow=!0,F.visible=!1,z.add(F),F}function x(z,re,D,F,j,we,pe=0){let _e=m(z,new En(re,D),{});return _e.position.set(F,j,we),_e.rotation.y=pe,_e}let g=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(z=>z.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&z.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),y=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),v=new Vn;r.add(v);let T=x(v,2.113,2.886,-.013,0,.195),E=x(v,2.113,2.886,-.013,0,-.014,Math.PI),A=m(v,new ii(.012,2.886,.216),{color:15131095});A.position.set(-1.073,0,.091);let P=m(v,new ii(.26,2.878,.005),{color:16051938});P.position.set(.916,0,.182);let w=m(v,new ii(.012,2.882,.021),{color:16051938});w.position.set(1.043,0,.187);let M=m(n,new En(1,1,6,80),{roughness:.41}),R=m(r,new En(1,1,6,28),{roughness:.41}),N=[-1,1].map(z=>({side:z,sheet:n.children.find(re=>re.name===(z<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:m(n,new En(1,1,40,36),{}),amount:0,goal:0}));function G(z,re){z.visible=!!re,z.material.map!==re&&(z.material.map=re||null,z.material.needsUpdate=!0)}let $={side:1,sheet:n.children.find(z=>z.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:m(n,new En(1,1,40,36),{}),amount:0,goal:0};for(let z of N)z.obj.userData.board=z.side;let W=z=>o.get(z)?.texture;function ie(){let z=l.design.media;G(g,W(z.back)),G(_,W(z.back)),G(y,W(z.spine));let re=!!W(z.jacket);G(T,W(z.jacket)),G(E,W(z.back)||W(z.jacket)),v.visible=re&&h<.997,A.visible=P.visible=w.visible=re,y.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[l.bindingType]||-1.026,y.scale.x=l.bindingType==="case9"?.74:1,t()}function ge(z){if(o.has(z))return o.get(z).promise;let re={};o.set(z,re);let D=new Image;return D.src=i(z),re.promise=D.decode().then(()=>{if(o.get(z)!==re)return;let F=Math.min(1,2304/Math.max(D.naturalWidth,D.naturalHeight)),j=document.createElement("canvas");j.width=Math.max(1,Math.round(D.naturalWidth*F)),j.height=Math.max(1,Math.round(D.naturalHeight*F));let we=j.getContext("2d");we.fillStyle="#fff",we.fillRect(0,0,j.width,j.height),we.drawImage(D,0,0,j.width,j.height);let pe=re.texture=new cs(j);pe.colorSpace=gn,pe.anisotropy=4,ie()}).catch(()=>{o.get(z)===re&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),re.promise}function ne(z){let re=z.design;l?.design.media.jacket!==re.media.jacket&&(f=h=0),l=z;let D=new Set(["front","back","spine","mask","jacket"].map(F=>re.media[F]).filter(Boolean));for(let F of re.leaves)F.wing&&F.art&&D.add(F.art);for(let[F,j]of o)D.has(F)||(j.texture?.dispose(),o.delete(F));u=Promise.all([...D].map(ge)),M.material.color.set(re.ribbonColor),R.material.color.copy(M.material.color),ie()}function Ce(z){let re=z.sheet.geometry.attributes,D=1;for(;D<re.uv.count&&re.uv.getY(D)===re.uv.getY(0);)D++;return{pos:re.position,w:D,h:re.uv.count/D-1}}function Oe(z,re){let{side:D,obj:F}=z,j=z.leaf,we=z===$;if(F.visible=!!j?.wing&&(!we||re.turning),!F.visible)return;G(F,W(j.art)||d),F.material.color.set(j.art?16777215:16118505);let pe=F.geometry.attributes.position,_e=F.geometry.attributes.uv,{pos:Be,w:I,h:xe}=Ce(z),ue=(1-z.amount)*Math.PI,oe=j.wing*.0196*j.width/100;for(let le=0;le<pe.count;le++){let Ne=_e.getY(le)*xe,Ee=Math.floor(Ne),Le=Ne-Ee,ht=(Ee+1)*I-1,ft=Math.min(Be.count-1,ht+I),C=D===1?_e.getX(le):1-_e.getX(le),b=Be.getX(ht)*(1-Le)+Be.getX(ft)*Le,Y=Be.getZ(ht)*(1-Le)+Be.getZ(ft)*Le,ae=Be.getY(ht)*(1-Le)+Be.getY(ft)*Le,Z=Math.atan2(Be.getZ(ht)-Be.getZ(ht-1),D*(Be.getX(ht)-Be.getX(ht-1))),q=ue+Z,ke=.006+.017*Math.sin(C*Math.PI)*Math.sin(ue),Re=oe*C,ze=b+D*(Re*Math.cos(q)-ke*Math.sin(Z)),We=Y+Re*Math.sin(q)+ke*Math.cos(Z);if(j.fold==="concertina"){let he=oe/1.6,me=(1-z.amount)*Math.PI*.975+.025;ze=b,We=Y+.007;for(let ot=0;ot<3;ot++){let Ve=Math.min(1,Math.max(0,3*C-ot))*he,Ie=Z+(ot%2===0?me:.015);ze+=D*Ve*Math.cos(Ie),We+=Ve*Math.sin(Ie)}}else if(j.fold==="pocket"){let he=Math.abs(C-.5)*2,me=Math.max(0,(Ne/xe-.58)/.42),ot=(.58+.29*he)*Math.min(1,Ne/xe/.58),Ve=me*(.36-.29*he);ae=Be.getY(0)+(Be.getY(xe*I)-Be.getY(0))*(ot+Ve*(1-2*z.amount)),ze=b-D*Re*Math.cos(Z),We=Y-D*(b-ze)*Math.sin(Z)+.035+.05*Math.sin(C*Math.PI)+Ve*.9*Math.sin(z.amount*Math.PI)+.02*me}else if(z.amount<.5){let he=(I-1)*C*j.wing/100,me=ht-Math.floor(he),ot=he%1,Ve=Math.min(Be.count-1,me+I),Ie=Pe=>(Pe(me)*(1-ot)+Pe(me-1)*ot)*(1-Le)+(Pe(Ve)*(1-ot)+Pe(Ve-1)*ot)*Le,Ke=(1-2*z.amount)**3,O=Math.atan2(Be.getZ(me)-Be.getZ(me-1),D*(Be.getX(me)-Be.getX(me-1)));ze+=(Ie(Pe=>Be.getX(Pe))-D*ke*Math.sin(O)-ze)*Ke,We+=(Ie(Pe=>Be.getZ(Pe))+ke*Math.cos(O)-We)*Ke}pe.setXYZ(le,ze,ae,We)}pe.needsUpdate=!0,F.geometry.computeVertexNormals(),F.geometry.boundingSphere=null}function ye(z,re,D){let F=z.geometry.attributes.position,j=z.geometry.attributes.uv,we=l.design.ribbon,pe=D.ribbonHere;if(z.visible=!!we,!z.visible)return;let _e=D.ribbonSide??(we<D.page?-1:1);z.userData.board=_e;let{pos:Be,w:I,h:xe}=Ce(N[_e===1?1:0]);for(let ue=0;ue<F.count;ue++){let oe=j.getX(ue)-.5,le=1-j.getY(ue),Ee=1-(.11+.89*(re?0:D.ribbonExposure??(pe?1:0)))*(1-le),Le=1.392-Ee*3.1+(le>.98?oe*.04:0),ht=.145+.326*Ee+.066*Math.sin(5.1*Ee),ft=Math.round(Math.max(0,Math.min(1,.5+Le/2.8))*xe)*I+Math.round(ht/1.98*(I-1)),C=Le<-1.4?Math.max(.007,.04-(Math.abs(Le)-1.4)*.13):pe||D.ribbonExposure>0?Be.getZ(ft)+.011:.041;F.setXYZ(ue,(re?-.956+ht:_e*ht)+oe*.063,Le,(re?.105:C)+.002*Math.cos(oe*6)+.012*Math.sin(21*Ee)*Math.max(0,Ee-.9)*4)}F.needsUpdate=!0,z.geometry.computeVertexNormals(),z.geometry.boundingSphere=null}function Ze(z){c=z;for(let re of N){let D=re.side<0?z.leftLeaf:z.rightLeaf,F=D?.page;re.leaf?.page!==F&&(re.amount=a.get(F)??0),re.leaf=D,re.goal=a.get(F)??0,Oe(re,z)}$.leaf=z.turnLeaf,$.amount=a.get($.leaf?.page)??0,Oe($,z),ye(M,!1,z),ye(R,!0,z)}function te(z){let re=!1,D=(F,j)=>F===j||(re=!0,Math.abs(F-j)<.002)?j:F+(j-F)*(1-Math.exp(-z*.007));if(h=D(h,f),v.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),v.rotation.z=.09*Math.sin(Math.PI*h),v.visible=!!T.material.map&&h<.997,c)for(let F of N)F.amount!==F.goal&&(F.amount=D(F.amount,F.goal),Oe(F,c));return re}return{finish:ne,update:Ze,step:te,get ready(){return u},get front(){return W(l.design.media.front)},get mask(){return W(l.design.media.mask)},get extension(){return Math.max(0,...[...N,$].map(z=>z.amount*(z.leaf?.wing||0)/100*(z.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(z){let re=N.find(D=>D.leaf?.page===z);re&&(re.goal=1-re.goal,a.set(z,re.goal),t())}}}var{PI:Hl,cos:ww,sin:Sw}=Math;function w0(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,l,c,u,h,f)=>{let d=new gl(h,h,f,32);d.rotateX(Hl/2),d.translate(l,c,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),l=2.67/a,c=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,m=u?.119:.139,x=u?.132:.119,g=(_,y)=>[f+m*ww(_),y,d+x*Sw(_)],p=(_,y,v,T=0,E=34)=>Array.from({length:E+1},(A,P)=>g(_+(y-_)*P/E,v+T*P/E));for(let _=0;_<a;_++){let y=-1.335+(_+.5)*l,v=o?[0]:[-.021,.021];for(let E of v){let A=y+E,P=u?.73:.19,w=o?p(P-Hl,P+Hl,A-l/2,l):p(P,P+Hl*1.89,A);if(i(h,c,w,o?.0095:.0068,44),!o&&E<0){let M=P+Hl*1.89;i(h,c,[g(M,A),g(M+.06,A+.012),g(M+.06,A+.03),g(M,A+.042)],.0068,12)}}let T=u?[-.903]:[-.134,.134];for(let E of T){let A=u?.175:.161;o?r(h,"hole",E,y,A,.017,.002):t(h,"hole",E,y,A,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let l=a?"shut":"open",c=a?.184:.161,u=a?-.919:0;r(l,"brass",u,o,c/2,.021,c),r(l,"hole",u,o,c+.001,.05,.004),r(l,"brass",u,o,c+.004,.046,.006),r(l,"gold",u,o,c+.009,.039,.005),r(l,"brass",u,o,c+.013,.033,.005);let h=new ii(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,c+.016),e(l,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let l=.032+a*.01435;for(let c of[-1,1])i("shut",c===1?"thread":"ply",[[-.991,o,l],[-1.002,o+c*.019,l+.003],[-1.006,o+c*.02,l+.01],[-1.002,o,l+.017]],.0048,16),i("open","thread",[new U((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+c*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let l=.087+a*.088;i("shut","thread",[[-.915,o,l-a*.016],[-.919,o,l+a*.007],[-.962,o,l+a*.004],[-1.005,o,l-a*.024],[-1.001,o,l-a*.036]],.0062,26)}}}var Gl=new U;function Ki(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Gl.copy(e),Gl[i]=0,Gl.normalize();let c=.5*o/(o+a),u=1-Gl.angleTo(n)/l;return Math.sign(Gl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var yh=class n extends ii{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new U,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=Ki(x,c,"z","y",r,i),d[_+1]=1-Ki(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ki(x,c,"z","y",r,i),d[_+1]=1-Ki(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ki(x,c,"x","z",r,e),d[_+1]=Ki(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Ki(x,c,"x","z",r,e),d[_+1]=1-Ki(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Ki(x,c,"x","y",r,e),d[_+1]=1-Ki(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ki(x,c,"x","y",r,e),d[_+1]=1-Ki(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function T0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new An,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=S0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=S0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function S0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new fn(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function A0(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],l=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),c=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",m=["case5","case9","case8"].includes(f);for(let te of a)c.includes(te.name)&&(te.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(te.name)&&o.push([te.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(te.name)&&te.parent===e&&(te.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(te.name)&&te.parent===n&&(te.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,g=d?0:(x+.001)/1.979;for(let[te,z]of l){for(let re=0;re<te.count;re++)te.setXY(re,(z[2*re]-g)/(1-g),.5+(z[2*re+1]-.5)/(1-g));te.needsUpdate=!0}if(d)return;let p=new Map;function _(te,z,re){if(re.index){let F=re.toNonIndexed();re.dispose(),re=F}let D=te+"/"+z;p.has(D)||p.set(D,{where:te,kind:z,list:[]}),p.get(D).list.push(re)}function y(te,z,re,D,F,j,we,pe,_e=.0018){let Be=new yh(j,we,pe,3,Math.min(j/2,we/2,pe/2,_e));Be.translate(re,D,F),_(te,z,Be)}function v(te,z,re,D,F,j,we,pe,_e){y("shut",z,re,D,F,j,we,pe,_e),y(te?"front":"back",z,(te?-1:1)*(re+1.0695),D,te?.1746-F:F,j,we,pe,_e)}function T(te,z,re,D,F=28){let j=new us(re.map(([we,pe,_e])=>new U(we,pe,_e)));_(te,z,new Rl(j,F,D,12,!1))}let E=["singer","staples","knot"].includes(f),A=f==="otabind",P=f==="flap",w=f==="wire",M=f==="coil",R=w||M,N=f==="screws",G=f==="japanese",$=f==="coptic",W=f==="swiss",ie=m&&f!=="case8"||W?"linen":"paper",ge=m?2.858:2.847,ne=A?-1.078:W?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:E?-1.018:-1.002,Ce=f==="case8"?.039:m?.018:.009,Oe=f==="case9"?"ivory":ie;function ye(te,z,re){let D=new ra(te.map(([j,we])=>new Ye(j,we))),F=new Al(D,{steps:1,depth:re,bevelEnabled:!1});F.rotateX(Math.PI/2),F.translate(0,re/2,0),_("shut",z,F)}if(E||A||f==="case5"||W){let z=[],re=E?.037:W?.005:A?.045:.032,D=E?.087:A?.084:.086;for(let j=0;j<=36;j++){let we=j/36*Math.PI;z.push([ne-Ce*.5+re*(1-Math.sin(we)),.0875-D*Math.cos(we)])}let F=z.map(([j,we])=>[j+Ce*.73,.0875+(we-.0875)*(1-Ce*4)]);ye([[-.941,.0875-D],...z,[-.941,.0875+D],[-.941,F.at(-1)[1]],...F.reverse(),[-.941,F.at(-1)[1]]],ie,ge)}else!R&&!N&&!$&&!G&&y("shut",ie,ne,0,.0875,Ce,f==="case9"?2.805:ge,f==="case9"?.126:.171,.008);!R&&!N&&!$&&!G&&y("open",ie,W?.04:0,0,.008,A?.36:W?.39:.24,ge,.013,.005);for(let te of[!0,!1]){let z=te?.164:.011,re=f==="case8"?-.959:-.948;!E&&!A&&!W&&!R&&!N&&!$&&!G&&f!=="case5"&&y("shut",ie,(ne+re)/2,0,f==="case9"?te?.147:.028:z,re-ne+.008,ge,f==="case9"?.006:.019,.005);let D=te?.1757:4e-4;if(x>.001&&(v(te,Oe,-.962+x/2,0,D,x,ge,.0036,.0014),!E&&!R&&v(te,"score",-.963+x,0,D,.0036,ge-.004,.0039,.0015)),f==="glue"||A){let F=A?[-.917,-.879]:[-.9];for(let j of F)v(te,"score",j,0,D,.0036,ge-.004,.0028,.001),v(te,"ivory",j+.0029,0,D,.0013,ge-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let F=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let j of[-1,1])v(te,F,.031,j*1.426,z,1.987,.009,.023,.003),f==="case8"&&v(te,"paper",.031,j*1.43,D,1.99,.016,.009,.003);v(te,F,1.021,0,z,.009,2.851,.023,.003),f==="case8"&&(v(te,"paper",-.951,0,z,.02,2.861,.033,.005),y("shut","score",-.978,0,z,.011,2.845,.023,.004)),f==="case9"&&v(te,"ivory",-.964,0,z,.017,2.855,.029,.003)}}if(W&&(y("shut","linen",-.98,0,.059,.046,2.798,.068,.008),y("open","linen",.066,0,.029,.104,2.8,.018),y("open","linen",-.17,0,.033,.118,2.844,.004),y("open","score",-.227,0,.034,.004,2.842,.004)),(R||N||G||$)&&w0(f,{add:_,box:y,tube:T,trim:i}),A){for(let te=0;te<8;te++){let z=.038+te*.01435;T("shut","ivory",[[-.986,-1.401,z-.006],[-.999,-1.401,z],[-.986,-1.401,z+.006]],.00145,12),T("shut","ivory",[[-.986,1.401,z-.006],[-.999,1.401,z],[-.986,1.401,z+.006]],.00145,12)}for(let te of[-1,1])y("open","ivory",te*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let te of[-1,1]){y("shut","ivory",-.991,te*1.405,.088,.018,.012,.114);for(let z=0;z<16;z++){let re=.034+z*.0071;T("shut",z%2?"gold":"linen",[[-.99,te*1.397,re],[-.997,te*1.413,re+.002],[-.984,te*1.407,re+.003]],.0033,10)}}for(let te=0;te<3;te++){let z=["ruby","gold","blue"][te],re=.055+te*.032,D=(F,j,we,pe)=>{let _e=new En(.056,.22,6,24),Be=_e.attributes.position;for(let I=0;I<Be.count;I++){let xe=Be.getX(I),ue=Be.getY(I)/.22+.5;Be.setXYZ(I,j+xe+(.018+te*.059)*ue*ue,we+(.222+te*.033)*ue+xe*.36*ue,pe+.021*Math.sin(ue*5+te*.6)+.002*Math.cos(xe*115))}_e.computeVertexNormals(),_(F,z,_e)};D("shut",-.915,1.377,re),D("open",.118+te*.039,1.373,.047+te*.008)}}if(P){for(let te of[-1,1])T("shut","ivory",[[.275,te*1.424,.033],[.91,te*1.424,.033],[1.028,te*1.424,.029],[1.026,te*1.424,.009],[.956,te*1.424,.006]],.0028,46);v(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),v(!0,"paper",.692,0,.144,.664,2.839,.005),v(!0,"score",.36,0,.144,.004,2.839,.005),v(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),v(!1,"paper",.658,0,.0305,.728,2.839,.005),v(!1,"score",.294,0,.0305,.004,2.839,.005);for(let te of[-1,1])v(!1,"ivory",.65,te*1.421,.026,.732,.004,.004);for(let te=0;te<8;te++)y("shut","thread",-.985,1.401,.037+te*.01435,.019,.004,.003)}if(E){let te=f==="staples",z=f==="knot",re=te?"wire":"thread";for(let D of[!0,!1]){let F=D?"shut":"open",j=(pe,_e=0,Be=0)=>D?[ne-Ce/2-_e,pe,.088+Be]:[Be,pe,.057+_e],we=pe=>{let _e=new El(z?.013:.0062,12,8);_e.scale(...D?[.34,1,1]:[1,1,.34]),_e.translate(...j(pe,8e-4)),_(F,"hole",_e)};if(te)for(let pe of[-.68,.68]){let _e=pe-.077,Be=pe+.077;if(we(_e),we(Be),D)T(F,re,[j(_e,-.01),j(_e,.003),j(_e+.009,.005),j(Be-.009,.005),j(Be,.003),j(Be,-.01)],.0037,36);else for(let I of[-1,1])T(F,re,[j(pe+I*.077,-.009),j(pe+I*.077,.004),j(pe+I*.064,.006),j(pe+I*.022,.003)],.0034,18)}else if(z){let pe=(_e,Be)=>{let I=new us(_e.map(oe=>new U(...j(...oe)))),xe=Math.max(24,Math.ceil(I.getLength()*222)),ue=I.computeFrenetFrames(xe,!1);for(let oe=0;oe<3;oe++){let le=[];for(let Ne=0;Ne<=xe;Ne++){let Ee=Ne*.89+oe*2*Math.PI/3;le.push(I.getPointAt(Ne/xe).addScaledVector(ue.normals[Ne],Be*.49*Math.cos(Ee)).addScaledVector(ue.binormals[Ne],Be*.49*Math.sin(Ee)).toArray())}T(F,oe===1?"ply":"thread",le,Be*.59,xe)}};for(let _e of[-1.12,0,1.12])we(_e);for(let _e of[-1,1])pe([[0,-.004],[_e*.022,.01],[_e*.53,.009],[_e*1.102,.009],[_e*1.12,-.004]],.0083),D&&(pe([[_e*.005,.008],[_e*.019,.021,.009],[_e*.013,.043,.013],[-_e*.013,.041,.002],[-_e*.017,.026,-.003],[0,.018,.011]],.009),_e<0?pe([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):pe([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let pe=0;pe<43;pe++){let _e=-1.333+pe*.062,Be=8e-4*Math.sin(pe*12.23);we(_e),T(F,re,[j(_e,-.003,Be),j(_e+.006,.003,Be),j(_e+.031,.004,Be),j(_e+.056,.003,Be),j(_e+.062,-.003,Be)],.003,16)}we(1.333),D&&T(F,re,[j(1.333),j(1.384,.008),j(1.421,.012,.008),j(1.457,.028,.018)],.0024)}}}let Ze={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:te,kind:z,list:re}of p.values()){let D=T0(re);re.forEach(Be=>Be.dispose());let F=z==="wire"||z==="brass",j=z==="linen",we=new Gn({color:Ze[z]??16777215,side:wn,roughness:F?.23:j?.86:["ruby","blue","gold"].includes(z)?.34:.66,metalness:F?.57:0});Object.hasOwn(Ze,z)||o.push([we,["thread","ply"].includes(z)?"thread":"binding",z==="score"?.39:z==="ply"?.7:1]);let pe=new nn(D,we);te==="shut"&&E&&["thread","ply","wire","hole"].includes(z)&&(pe.userData.atFold=!0),pe.name=j?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+z,z==="enamel"&&(we.roughness=.24,we.metalness=.14),(z==="thread"||z==="ply"||z==="wire")&&(we.roughness=F?.18:.82),pe.castShadow=!0,pe.receiveShadow=!0,(te==="shut"?e:te==="open"?n:n.children.find(Be=>Be.userData.board===(te==="front"?-1:1)&&Be.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(pe),r.push(pe),t(pe)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let m=Ns(f);for(let x of a)c.includes(x.name)&&(x.visible=m&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=m);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,g,p]of o)x.color.set(f[g]).multiplyScalar(p)}}function E0(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,l=a?-1:1,c=o.p.map((u,h)=>h%3===0?l*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:c,side:l,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function C0(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,l=n.right.p,c=new Float32Array((o+1)*(r+1)*3);function u(d,m,x,g,p,_){let y=d[m],v=d[m+x],T=g===0?2*y-v:d[m-x],E=g+2>p?2*v-y:d[m+x*2];return y+.5*_*(v-T+_*(2*T-5*y+4*v-E+_*(3*(y-v)+E-T)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,m]of[[h,l],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let g=0;g<=o;g++){let p=Math.min(s-1,Math.floor(g/2));for(let _=0;_<3;_++)c[(x*(o+1)+g)*3+_]=u(m,(x*(s+1)+p)*3+_,3,p,s,g/2-p)}for(let x=0;x<=a;x++){let g=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let y=0;y<3;y++)d.p[3*_+y]=u(c,(g*(o+1)+p)*3+y,(o+1)*3,g,r,x/i-g);if(p<o&&x<a){let y=_+o+1;d===h?d.i.push(_,_+1,y+1,_,y+1,y):d.i.push(_,y+1,_+1,_,y,y+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var tr=Object.freeze({width:210,height:297,caliper:.175}),R0=tr.width/tr.height,I0=2.8,_h=I0*R0,Ei=2/R0,P0=tr.caliper*I0/tr.height,Mh=tr.caliper*2/tr.width,As=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function D0(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,l,c)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let g=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+g*c;i[x]=i[x-1]+Math.sqrt(g*g*l*l+p*p)}let m=_h/i[n];o[h]=f;for(let x=1,g=1;x<=n;x++){let p=x*i[n]/n;for(;g<n&&i[g]<p;)g++;let _=(p-i[g-1])/(i[g]-i[g-1]);o[h+x]=f+m*(r(h+g-1)*(1-_)+r(h+g)*_-f),a[h+x]=d+m*(s[g-1]*(1-_)+s[g]*_-d)}}}}var{PI:Pn,sin:Bt,cos:qn,exp:fs,max:_o,min:nr,sqrt:L0}=Math,ji=n=>_o(0,nr(1,+n||0)),bh=16776956;function Tw(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let l=0;l<n;l++){let c=(l+a*n)*4,u=t(l,a,r);i[c]=i[c+1]=i[c+2]=nr(255,_o(0,u)),i[c+3]=255}let o=new Ar(i,n,e,Ai);return o.wrapS=o.wrapT=Zs,o.generateMipmaps=!0,o.magFilter=mi,o.minFilter=ws,o.anisotropy=4,o.needsUpdate=!0,o}function Ir(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function Wl(n,e){let t=new An;return t.setAttribute("position",new Xt(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function ga(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=(o*e+a)*3,c=a?l-3:l,u=a===e-1?l:l+3,h=o?l-3*e:l,f=o===t-1?l:l+3*e,d=s[u]-s[c],m=s[u+1]-s[c+1],x=s[u+2]-s[c+2],g=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],y=m*_-x*p,v=x*g-d*_,T=d*p-m*g,E=i/L0(_o(1e-22,y*y+v*v+T*T));r[l]=y*E,r[l+1]=v*E,r[l+2]=T*E}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function yo(n,e,t,i,s=!0){let r=new nn(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Aw={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function U0(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?E0(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let m of u.p)f.p.push(m);for(let m of u.i)f.i.push(m+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],l=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new us(u.pts.map(_=>new U(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,m=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(m,!1),g=h.getSpacedPoints(m),p=e==="closed"?12:9;if(e==="closed"){f<.1&&l.push(g[0],g[m]);for(let _=2;_<m-1;_+=5){let y=g[_],v=Bt(y.y*1317+y.z*728)*Pn,T=x.normals[_],E=x.binormals[_],A=x.tangents[_],P=T.clone().multiplyScalar(qn(v)).addScaledVector(E,Bt(v)),w=y.clone().addScaledVector(P,u.r*.88),M=w.clone().addScaledVector(P,u.r*(.64+.31*Bt(y.y*2574))),R=M.clone().lerp(w,.34).addScaledVector(A,.0013);M.addScaledVector(A,.0031+.0017*qn(v)),a.push(...w.toArray(),...R.toArray(),...R.toArray(),...M.toArray())}}for(let _=0;_<d;_++){let y=o.p.length/3;for(let v=0;v<=m;v++){let T=v*f/m,E=T*Pn*2/.0164+2*Pn*_/d+.082*Bt(T*136),A=u.r*(1+.036*Bt(T*184)+.017*Bt(T*563)),P=.962+.045*qn(4.1*_+.7)+.026*Bt(T*97+_),w=.47*A,M=.58*A,R=g[v],N=x.normals[v],G=x.binormals[v];for(let $=0;$<p;$++){let W=$*2*Pn/p+E,ie=w*qn(E)+M*qn(W),ge=w*Bt(E)+M*Bt(W);o.p.push(R.x+ie*N.x+ge*G.x,R.y+ie*N.y+ge*G.y,R.z+ie*N.z+ge*G.z);let Ce=(.76+.24*qn(W-E))*P;if(o.shading.push(Ce,Ce*(1+.07*Bt(_*2)),Ce),v){let Oe=y+v*p+$,ye=y+v*p+($+1)%p;o.i.push(Oe-p,ye-p,Oe,ye-p,ye,Oe)}}}}}if(a.length){let u=new An;u.setAttribute("position",new Xt(a,3));let h=new pl(u,new ia({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let c;for(let{side:u,key:h,p:f,i:d,shading:m,print:x}of i.values()){let g=new Gn({color:Aw[h]||bh,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:wn});if(h==="\u0421\u0433\u0438\u0431\u044B"&&l.length)for(let y=0;y<f.length;y+=3){if(f[y]>-.99)continue;let v=16;for(let T of l){let E=(f[y+1]-T.y)*102,A=(f[y+2]-T.z)*131;v=nr(v,E*E+A*A)}f[y]+=.00106*fs(-v)*nr(1,(-.99-f[y])*170)}let p=Wl(f,d);if(m&&(p.setAttribute("color",new Xt(m,3)),g.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let y=[],v=x||f;for(let T=0;T<v.length;T+=3)y.push((v[T]-.031)/1.979+.5,v[T+1]/2.846+.5);p.setAttribute("uv",new Xt(y,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let y=[];for(let v=0;v<f.length;v+=3)y.push((u||1)*f[v]*2.85+f[v+2],f[v+1]*2.85+f[v+2]);p.setAttribute("uv",new Xt(y,2))}let _=yo(t,h,p,g,!0);_.userData.board=u,h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(c=_),u&&s.push({obj:_,side:u})}return{boards:s,title:c}}function F0(n){let e=new Vn;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=U0(n,"closed",e);return{group:e,cover:i=>i&&Ir(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function N0(n,e=!1){let t=new Vn;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:l,ry:c}=C0(n,e),u=(s+1)*(i+1),{boards:h,title:f}=U0(n,"bindings",t),d=[-1,1].map(V=>{let L=new En(1,1,12,1),K=yo(t,"\u0428\u0430\u0440\u043D\u0438\u0440",L,new Gn({color:13220516,side:wn,roughness:.9}));return K.userData.board=V,()=>{let X=L.attributes.position;for(let ce=0;ce<=12;ce++){let Me=ce/12,fe=.084*(1-Me)+(.119*te+.004*z)*Me,Ge=.046*(1-Me)+(m+.119*z-.004*te)*Me+.003*Bt(Me*Pn);X.setXYZ(ce,V*fe,1.398,Ge),X.setXYZ(ce+12+1,V*fe,-1.398,Ge)}X.needsUpdate=!0,L.computeVertexNormals(),L.boundingSphere=null}}),m=n.base,x=n.pulp;function g(V){return new Gn({color:bh,roughness:.84,side:V,shadowSide:wn,vertexColors:!0})}function p(V,ve,L){let K=V<0?r:o,X=Wl(K.p,K.i);X.attributes.position.setUsage(ho);let ce=new Float32Array(2*u),Me=new Float32Array(2*u),fe=new Float32Array(3*u);for(let tt=0;tt<u;tt++){let Ue=tt%(i+1)/i,rt=Math.floor(tt/(i+1))/s;ce[2*tt]=V<0?1-Ue:Ue,Me[2*tt]=1-ce[2*tt],ce[2*tt+1]=Me[2*tt+1]=rt;let lt=1-.32*fs(-60*Ue)-.045*fs(-15*Ue)-.018*Math.pow(Ue,15);fe[3*tt]=fe[3*tt+1]=fe[3*tt+2]=lt}X.setAttribute("color",new fn(fe,3)),X.setAttribute("uv",new fn(ce,2));let Ge=yo(t,ve,X,g(ls)),He={s:V,geo:X,face:Ge};if(Ge.material.userData.paper=!0,Ge.userData.board=V,L){let tt=new An;tt.setIndex(X.getIndex());for(let Ue of["position","normal","color"])tt.setAttribute(Ue,X.attributes[Ue]);tt.setAttribute("uv",new fn(Me,2)),He.verso=yo(t,ve+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",tt,g(si),!1),He.verso.userData.board=V,Ge.material.userData.back={value:null},He.verso.material.userData.back={value:null},He.verso.material.userData.paper=!0}return He}let _=p(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=p(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),v=p(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=p(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),E=p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),A=Array.from({length:3},(V,ve)=>p(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(ve+2),!0));function P(V,ve,L){Ir(V.face,ve),Ir(V.verso,L),V.face.material.userData.back.value=L||null,V.verso.material.userData.back.value=ve||null}let w;function M(V){w||(w=new Ar(new Uint8Array([249,250,247,90]),1,1),w.colorSpace=gn);let ve=V.userData.transmission;return w.userData.transmission!==ve&&(w.userData.transmission=ve,w.image.data[3]=Math.round(255*(1-ve)),w.needsUpdate=!0),w}let R=[_.face,y.face,_.verso,y.verso],N=[];for(let V=0;V<i;V++)N.push(V);for(let V=0;V<s;V++)N.push(V*(i+1)+i);for(let V=i;V>=0;V--)N.push(s*(i+1)+V);let G=N.length,$=N.filter(V=>V%(i+1)%l===0&&Math.floor(V/(i+1))%c===0),W=$.length,ie=189,ge=Tw(256,512,(V,ve,L)=>{let K=ve>>3;return[187,215,237,245,249,241,231,199][ve%8]+8*(L()-.5)+5*Bt(K*2.455)+2*qn(.5*V+K)});function ne(V){let ve=new Float32Array(3*W*(ie+1)),L=new Float32Array(2*W*(ie+1)),K=[],X=new Float32Array(ve.length);for(let fe=0;fe<=ie;fe++)for(let Ge=0;Ge<W;Ge++){let He=fe*W+Ge;L[2*He]=Ge/(W-1)*7,L[2*He+1]=fe/192;let tt=Math.floor(fe/3),Ue=[.64,1,.94][fe%3]*(.977+.023*qn(1.32*tt))*(tt%8===0&&fe%3===0?.81:1);X[3*He]=Ue,X[3*He+1]=Ue*.996,X[3*He+2]=Ue*.984,fe<ie&&Ge<W-1&&(V>0?K.push(He,He+1,He+1+W,He,He+1+W,He+W):K.push(He,He+1+W,He+1,He,He+W,He+1+W))}let ce=Wl(ve,K);ce.setAttribute("uv",new fn(L,2)),ce.setAttribute("color",new fn(X,3));let Me=new Gn({map:ge,color:16776696,roughness:.8,vertexColors:!0,side:wn});return yo(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",ce,Me).userData.board=V,{g:ce,s:V}}let Ce=[ne(-1),ne(1)];function Oe(V){let ve=[],L=new Float32Array(G*6);for(let fe=1;fe<G;fe++){let Ge=fe*2;ve.push(Ge-2,Ge-1,Ge,Ge,Ge-1,Ge+1)}let K=Wl(L,ve),X=new Gn({color:bh,roughness:.78,side:wn}),ce=yo(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",K,X,!1);ce.userData.board=V.s,ce.userData.moving=V===E||A.includes(V);let Me=V.verso.geometry;Me.setAttribute("position",V.geo.attributes.position.clone().setUsage(ho)),V.rim=ce,V.thicken=()=>{let fe=V.geo.attributes.position.array,Ge=V.geo.attributes.normal.array,He=Me.attributes.position.array,tt=K.attributes.position.array;for(let Ue=0;Ue<fe.length;Ue++)He[Ue]=fe[Ue]-P0*(V.gauge||oe.caliper||1)*Ge[Ue];for(let Ue=0;Ue<G;Ue++){let rt=3*N[Ue];for(let lt=0;lt<3;lt++)tt[Ue*6+lt]=fe[rt+lt],tt[Ue*6+3+lt]=He[rt+lt]}K.attributes.position.needsUpdate=Me.attributes.position.needsUpdate=!0,K.computeVertexNormals(),K.boundingSphere=Me.boundingSphere=null}}[_,y,E,...A].forEach(Oe);let ye,Ze,te,z,re,D=new Float32Array(u),F=new Float32Array(u),j=new Float32Array(u),we=new Float32Array(u),pe=D0(i,s,o.p),_e=new Float32Array(u),Be=new Float32Array(u),I=Ce.flatMap(({s:V})=>[0,.47].map(ve=>{let L=V<0?r:o,K=Wl(L.p,L.i),X=new Gn({color:ve?bh:16382196,roughness:.82,side:wn}),ce=yo(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",K,X);return ce.userData.board=V,ce.userData.wind=ve?.69:.36,{g:K,s:V,lift:ve,slip:ce}}));function xe({g:V,s:ve,lift:L,slip:K}){let X=ve>0?D:F,ce=ve>0?_e:Be,Me=ve<0?ye:1-ye;if(K.visible=Me>.024&&re>0,!K.visible)return;let fe=V.attributes.position.array;for(let Ge=0;Ge<u;Ge++){let He=Ge%(i+1)/i,tt=(ve>0?j:we)[Ge],Ue=o.p[Ge*3+1],rt=ce[Ge],lt=rt*(L?.11:.23),Rt=lt*He;fe[Ge*3]=ve*(tt+Rt)*te,fe[Ge*3+1]=Ue*(1+lt*.33),fe[Ge*3+2]=X[Ge]+z*(tt+Rt)-.0036-(1-L)*rt}ga(V,i+1,s+1,ve)}function ue(V,ve,L){let K=ve/1.4,X=(1-L*K)*.5,ce=2.3*L+ye*7,Me=.014*V**4*(.81+.19*Bt(3*ve+ce))+(.031*X**5+.017*(1-X)**6)*V**3+.006*K**8*(1-fs(-4*V)),fe=nr(1,(L>0?1-ye:ye)*18)*nr(1,re*3.9)*(1+.34*re);return Me*fe}let oe={pile:1,ridge:1,flexibility:1,open:0},le=!1;function Ne(V){oe=V,le=!0}function Ee(){let V=i+1;for(let ve=0;ve<=i;ve++){let L=ve/i,K=(ye-a)*x*(1-fs(-10*L))*oe.pile,X=re*.115*Bt(Pn*L)*(1.25-.65*L),ce=te+(1-te)*fs(-12*L);for(let Me=ve;Me<u;Me+=V){let fe=o.p[Me*3+1],Ge=Pn*ye*10,tt=(.65*re+.23*Math.abs(ye-a))*L*L*(.012*Bt(3.2*fe+2*L+Ge)+.003*qn(6*fe-L*3));_e[Me]=ue(L,fe,1),Be[Me]=ue(L,fe,-1);let Ue=o.p[Me*3+2]-m,rt=(Ue-x*(1-a))*(oe.ridge-1)*(1-fs(-30*L))*fs(-6*L),lt=(Ue+rt)*oe.pile;D[Me]=m+_o(.003,(lt-K+X+tt+_e[Me])*ce),F[Me]=m+_o(.003,(lt+K+X-.86*tt+Be[Me])*ce)}}pe(j,D,te,z),pe(we,F,te,z)}function Le({g:V,s:ve}){let L=V.attributes.position.array,K=ve<0?F:D,X=ve<0?Be:_e,ce=ve<0?ye:1-ye,Me=3*_o(1,Math.round(ce*63));V.setDrawRange(0,6*(W-1)*Me);for(let fe=0;fe<=Me;fe++){let Ge=Math.floor(fe/3),He=fe%3,tt=(Ge+[0,.19,.82][He])/(Me/3),Ue=tt+.0017*Bt(Ge*.785398)*Bt(tt*Pn),rt=(1-Ue)*(.004+.008*ce),lt=.0015*Bt(Ge*.77)+64e-5*qn(Ge*2.71)+.00125*Bt(Ue*11)+29e-5*(Ge%8-3.5),Rt=fe===Me?0:He===0?-49e-5:24e-5,Qt=.116*(1-Ue),ut=lt*(1-Ue*Ue*Ue*Ue);for(let S=0;S<W;S++){let B=$[S],Q=3*(fe*W+S),ee=(ve>0?j:we)[B],k=o.p[B*3+1],Te=B%(i+1)/i,Fe=Ue*X[B]*.23,Se=Qt*fs(-8*Te)+Te*(rt+ut+Rt+Fe);L[Q]=ve*(ee+Se)*te,L[Q+1]=k*(1+Fe*.33+.58*Rt+5e-4*(1-Ue)+.53*ut+46e-5*Bt(Ge*1.2+3*ee)*(1-Ue));let se=nr(.55*(K[B]-m),.004*(1-fs(-4*ee))+.014*Te**4);L[Q+2]=m+z*(ee+Se)+Ue*(K[B]-m-X[B]-.0036*nr(1,X[B]*1e3))+(Ue**5-Ue)*se}}ga(V,W,Me+1,ve)}let ht=new Float32Array(153),ft=!1,C=0,b=1,Y=.18;function ae(V){if(!n.elastic)return;let ve=Math.acos(1-2*(ft?1-V:V))*48/Pn,L=Math.min(47,Math.floor(ve)),K=ve-L,X=n.elastic[L],ce=n.elastic[L+1],Me=ft?-1:1;for(let fe=0;fe<153;fe++)ht[fe]=Me*(X[fe]+K*(ce[fe]-X[fe]))}function Z(V,ve){let L=V*16,K=ve*8,X=Math.min(15,L|0),ce=Math.min(7,K|0),Me=L-X,fe=K-ce,Ge=ce*17+X,He=ht;return(He[Ge]*(1-Me)+He[Ge+1]*Me)*(1-fe)+(He[Ge+17]*(1-Me)+He[Ge+18]*Me)*fe}function q({s:V,geo:ve,verso:L,thicken:K},X,ce,Me,fe,Ge){let He=ve.attributes.position.array,tt=Bt(Pn*X),Ue=Pn*X,rt=Me?1:-1;fe&&(ce*=Math.abs(qn(Ue)),ae(X));let lt=.66*L0(ce),Rt=.052,Qt=Pn*.952*Math.pow(ce,.53);for(let S=0;S<=s;S++){let B=S/s,Q=0,ee=0,k=0,Te=(fe?X>.5:V<0)?we:j,Fe=Te[S*(i+1)+i]+1.4;for(let Se=0;Se<=i;Se++){let se=Se+S*(i+1),$e=se*3,Ae=Se/i,qe=Te[se],Je=o.p[$e+1],vt=0,gt=(qe+rt*Je-Fe+lt)*Math.SQRT1_2;if(ce>0&&gt>0){let Qe=nr(Qt,gt/Rt),Et=_o(0,gt-Rt*Qe),je=(Rt*Bt(Qe)+Et*qn(Qe)-gt)*Math.SQRT1_2;qe+=je,Je+=rt*je,vt=Rt*(1-qn(Qe))+Et*Bt(Qe)}if(fe){if(!Se)Q=qe*te*(1-2*X),ee=D[se]*(1-X)+F[se]*X+qe*z,k=Ze;else{let je=Ae-.5/i,Ut=(D[se]-D[se-1])/(j[se]-j[se-1])+z,at=(F[se]-F[se-1])/(we[se]-we[se-1])+z,Zt=Math.atan2(Ut,te),Jn=Pn-Math.atan2(at,te),Fn=tt*((1.67*qn(Ue)+.94)*(je-.44)+.37*Bt(Pn*(1.45*je-.48*X))-.17),Di=(Y-.5)*2*(B-.5),Vt=ft?1-X:X,an=tt*((.24+.49*je)*Di+.086*Bt(3*Ue+1.4*je)),zt=.088*tt*je**2*Bt(12*Vt-3.5*je-2*Di)*Math.exp(-3.2*(Vt-.73)**2),ln=.027*tt*je**3*Bt(4*Ue+3*B+2*je);k=Zt*(1-X)+Jn*X+b*(.87*Fn+(ft?-1:1)*(.87*an+zt)+ln+Z(je,B)*(.24+.76*je))*(1-fs(-8*je))*(1-.48*Ze),k=Math.max(Zt,Math.min(Jn,k));let en=_h/i;Q+=en*qn(k),ee+=en*Bt(k)}let Qe=Ze+(Pn-2*Ze)*X,Et=qe-Te[se];X>.5&&(vt=-vt),He[$e]=Q+Et*qn(Qe)-vt*Bt(Qe),He[$e+1]=Je+b*((.5-Y)*.082*tt*Ae**1.65*(.68+.18*qn(Pn*B))+.008*Bt(2*Ue)*Ae*Ae),He[$e+2]=ee+Et*Bt(Qe)+vt*qn(Qe)+Ge}else{if(!Ge&&V===(ft?-1:1)&&C){let Qe=1-Math.abs(B-Y);vt+=C*(.078*Ae**4*Qe**3+.015*Ae**3*Qe),qe-=C*.0031*Ae**4*Qe**4}He[$e]=V*(qe*te-vt*z),He[$e+1]=Je,He[$e+2]=(V<0?F[se]:D[se])+qe*z+vt*te+Ge}}}let ut=ve.userData.leaf;if(ut&&(ut.width!==100||ut.height!==100)){let S=ve.userData.copy||(ve.userData.copy=new Float32Array(He.length));S.set(He);for(let B=0;B<=s;B++)for(let Q=0;Q<=i;Q++){let ee=Q*ut.width/100,k=Math.max(0,Math.min(s,s/2+(B-s/2)*ut.height/100)),Te=Math.floor(ee),Fe=Math.floor(k),Se=ee-Te,se=k-Fe,$e=(B*(i+1)+Q)*3,Ae=(Fe*(i+1)+Te)*3,qe=Te<i?Ae+3:Ae,Je=Fe<s?Ae+(i+1)*3:Ae,vt=Je+qe-Ae;for(let gt=0;gt<3;gt++)He[$e+gt]=((1-Se)*S[Ae+gt]+Se*S[qe+gt])*(1-se)+((1-Se)*S[Je+gt]+Se*S[vt+gt])*se;He[$e+2]+=.002}}ga(ve,i+1,s+1,V),L&&K()}let ke={};function Re(V){Ke(),Xe&&be(0),V.cover&&Ir(f,V.cover);let ve=ji(V.fraction),L=ji(V.open),K=ji(V.curve),X=_.geo.userData.leaf!==V.leftLeaf||y.geo.userData.leaf!==V.rightLeaf;for(let[Ue,rt]of[[_,V.leftLeaf],[y,V.rightLeaf],[E,V.turnLeaf]])Ue.geo.userData.leaf=rt,Ue.gauge=rt?.weight?rt.weight/140:oe.caliper;let ce=X||le||ye!==ve||ke.open!==L||re!==K,Me=ji(Math.max(V.foldL,(V.leftLeaf?.crease||0)/100)),fe=ji(Math.max(V.foldR,(V.rightLeaf?.crease||0)/100)),Ge=V.turn!=null;le=!1,ye=ve,re=K,Ze=oe.open+(.47-oe.open)*L,te=qn(Ze),z=Bt(Ze),Y=ji(V.grip??.18),ft=V.direction===-1,b=(.36+ji(V.flexLeaf??As.flexLeaf/100))*oe.flexibility*(V.turnLeaf?.weight?Math.pow((oe.weight||140)/V.turnLeaf.weight,.65):1),b*=1.6-.012*(V.turnLeaf?.flex??50);let He=Ge?ft?1-V.turn:V.turn:0,tt=C;if(C=Ge?b*(Math.min(1,He*17)*Math.exp(-((He-.105)**2)/.0067)+.15*Math.exp(-((He-.29)**2)/.0012)):0,ce){for(let{obj:Ue,side:rt}of h)Ue.rotation.y=-rt*Ze,Ue.position.set(rt*m*z,0,m*(1-te));d.forEach(Ue=>Ue()),Ee(),Ce.forEach(Le),I.forEach(xe)}for(let[Ue,rt,lt,Rt,Qt,ut,S,B,Q,ee]of[[_,v,Me,!!V.upperL,ke.l,ke.ul,V.left,V.leftBack,V.leftUnder,1],[y,T,fe,!!V.upperR,ke.r,ke.ur,V.right,V.rightBack,V.rightUnder,0]]){if(lt>0&&S?.userData.raw&&Q){let Fe=S.userData.raw;P(Ue,Fe,B?.userData.raw||M(Fe))}else P(Ue,S,B);(ce||tt!==C||lt!==Qt||Rt!==ut)&&q(Ue,ee,lt,Rt,!1,0);let k=Ue.geo.userData.leaf,Te=!!(k&&(k.shape!=="none"||k.width<100||k.height<100))||lt>0||!!(C&&Ue.s===(ft?-1:1));rt.source=Q,rt.face.visible=Te,Te&&(Ir(rt.face,Q),(ce||!Qt||tt!==C)&&q(rt,ee,0,!1,!1,-.00315))}if(E.rim.visible=E.face.visible=E.verso.visible=Ge,Ge){let Ue=V.front?.userData.raw||V.front,rt=V.back?.userData.raw||V.back;P(E,Ue,rt),!rt&&Ue?.userData.transmission&&Ir(E.verso,M(Ue)),!Ue&&rt?.userData.transmission&&Ir(E.face,M(rt)),q(E,ji(V.turn+(V.batch?.length||0)*.042*Bt(Pn*V.turn)),ji(V.turnFold),!!V.turnUpper,!0,.00195)}for(let Ue=0;Ue<A.length;Ue++){let rt=A[Ue],lt=V.batch?.[Ue];if(rt.rim.visible=rt.face.visible=rt.verso.visible=!!lt,!lt)continue;rt.geo.userData.leaf=lt.spec,rt.gauge=lt.spec?.weight?lt.spec.weight/140:oe.caliper,P(rt,lt.front,lt.back);let Rt=V.turn+(V.batch.length-2*(Ue+1))*.042*Bt(Pn*V.turn);b=(.36+ji(V.flexLeaf??.6))*oe.flexibility*(1.6-.012*(lt.spec?.flex??50))*Math.pow((oe.weight||140)/(lt.spec?.weight||oe.weight||140),.65),q(rt,ji(Rt),(lt.spec?.crease||0)/100,!1,!0,.00195+(2*V.turn-1)*.0019*(Ue+1))}ke={open:L,l:Me,r:fe,ul:!!V.upperL,ur:!!V.upperR}}function ze(V){t.updateWorldMatrix(!0,!0);let ve=V.intersectObjects(R,!1)[0];if(!ve)return null;if(V.ray.direction.z>0){let X=V.intersectObjects(h.map(ce=>ce.obj),!1)[0];if(X&&X.distance<ve.distance)return null}let L=ve.object===_.face||ve.object===_.verso?-1:1,K=L<0?1-ve.uv.x:ve.uv.x;return(ve.object===_.verso||ve.object===y.verso)&&(K=1-K),{side:L,u:K,v:ve.uv.y,point:ve.point}}function We(V){let ve=E.geo.attributes.position.array;for(let L=0;L<3;L++)for(let K=0;K<7;K++){let X=3*(Math.round(L*s/2)*(i+1)+Math.round(K*i/6));V[7*L+K].set(ve[X],ve[X+2])}}function he(V){let ve=Math.round(s/2)*(i+1)+i;V.set(F[ve]-Be[ve],D[ve]-_e[ve])}let me=new Map,ot=[new Float32Array(3*u),new Float32Array(3*u)],Ve=new U,Ie=new Ot;function Ke(V){for(let[ve,{page:L,under:K,visible:X,saved:ce}]of me)V&&V!==ve||(L.geo.attributes.position.array.set(ce),ga(L.geo,i+1,s+1,L.s),L.thicken(),K.face.visible=X,me.delete(ve))}function O(V){if(!V){Ke();return}let ve=Array.isArray(V)?V:[V];for(let L of me.keys())ve.some(K=>K.side===L)||Ke(L);for(let L of ve)Pe(L)}function Pe(V){if(V.progress<=.078||V.progress>=.53){Ke(V.side);return}let{side:ve,reversed:L,matrix:K,twist:X,curl:ce,progress:Me}=V,fe=ve<0?_:y,Ge=ve<0?v:T,He=fe.geo.attributes.position.array,tt=fe.geo.attributes.uv.array,Ue=ot[ve<0?0:1];me.has(ve)||(Ue.set(He),me.set(ve,{page:fe,under:Ge,visible:Ge.face.visible,saved:Ue}),Ge.face.visible||(Ir(Ge.face,Ge.source),q(Ge,0,0,!1,!1,-.0035)),Ge.face.visible=!0),t.updateWorldMatrix(!0,!1),Ie.copy(t.matrixWorld).invert().multiply(K);let rt=L?-1:1;for(let lt=0;lt<u;lt++){let Rt=rt*(2*tt[lt*2]-1),Qt=Ei*(tt[lt*2+1]-.5),ut=ce+X*Qt,S=Rt*ut,B=Math.abs(ut)<1e-4?Rt:Bt(S)/ut,Q=Math.abs(ut)<1e-4?0:2*Bt(S*.5)**2/ut;Ve.set(B,Qt,Q+rt*Mh/2).applyMatrix4(Ie);let ee=lt%(i+1)/i,k=.078+.055*(1-ee),Te=ct((Me-k)/(.35-k)),Fe=3*lt;He[Fe]=Ue[Fe]+(Ve.x-Ue[Fe])*Te,He[Fe+1]=Ue[Fe+1]+(Ve.y-Ue[Fe+1])*Te,He[Fe+2]=Ue[Fe+2]+(Ve.z-Ue[Fe+2])*Te+.075*ee*ee*Bt(Pn*Te)}ga(fe.geo,i+1,s+1,ve),fe.thicken()}let Xe=0,et=[];function De(){let V=(ve,L,K=0,X=!1,ce=null)=>{let Me=ve.attributes.position.array,fe=X?ve.drawRange.count/(6*(W-1))+1:s+1,Ge=X?W:i+1,He=Me.slice(0,fe*Ge*3),tt=new Float32Array(He.length),Ue=.005+.095*(L<0?ye:1-ye);for(let rt=0;rt<fe*Ge;rt++){let lt=rt*3,Rt=X?$[rt%W]*3:lt,Qt=X?Math.floor(rt/Ge)/(fe-1):1,ut=(Ue-K)*Qt,S=_h*(Rt/3%(i+1))/i+.082+(X?.0015*Bt(5.2*Qt*fe)*(1-Qt):0);tt[lt]=L*(S*te-ut*z),tt[lt+1]=o.p[Rt+1],tt[lt+2]=m+S*z+ut*te}et.push({g:ve,s:L,original:He,target:tt,width:Ge,rows:fe,page:ce})};for(let{g:ve,s:L}of Ce)V(ve,L,0,!0);for(let{g:ve,s:L,slip:K,lift:X}of I)K.visible&&V(ve,L,.0027-.001*X);for(let ve of[_,y,v,T])ve.face.visible&&V(ve.geo,ve.s,ve.verso?0:.0035,!1,ve)}function be(V){if(Xe!==V){Xe||De(),Xe=V;for(let{g:ve,s:L,original:K,target:X,width:ce,rows:Me,page:fe}of et){let Ge=ve.attributes.position.array;if(!V)Ge.set(K);else for(let He=0;He<K.length;He++)Ge[He]=K[He]+(X[He]-K[He])*V;ga(ve,ce,Me,L),fe?.verso&&fe.thicken()}V||(et.length=0)}}let st=[new Ot,new Ot],pt=new Ot,Ct=new Ot,At=!1;function Qn(V){if(V&&Ke(),!V&&!At)return;At=V>0;let ve=.0873,L=ji((V-.05)/.78);be(L*L*(3-2*L)),Ct.makeTranslation(-.987*V,0,.068+.0204*V),Ct.multiply(pt.makeRotationY(Pn*V*.5)),Ct.multiply(pt.makeScale(1-(1-.01435/.027)*Xe,1,1-.42*Xe)),Ct.multiply(pt.makeTranslation(0,0,-.068));for(let K=0;K<2;K++){let X=st[K].makeTranslation(-1.0695*V,0,ve);X.multiply(pt.makeRotationY(K?0:Pn*V)),X.multiply(pt.makeTranslation(0,0,m-ve)),X.multiply(pt.makeRotationY((K?1:-1)*Ze*V)),X.multiply(pt.makeTranslation(0,0,-m))}for(let K of t.children)if(K.updateMatrix(),K.matrixAutoUpdate=!At,At){let X=K.userData.board;X?K.matrix.premultiply(st[X>0?1:0]):K.matrix.premultiply(Ct)}}return{group:t,update:Re,hit:ze,sampleLeaf:We,sampleBlock:he,shut:Qn,land:O,setProfile:Ne}}var wh=[tr.width/32,tr.height/32],Sh=`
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
`,O0=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24+stock.y,.48,.97);
`,B0=`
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
`;var Xl=`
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
`,z0=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,k0=`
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
`,V0=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function Ew(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let l=r+.027*Math.sin(a*.45+n*3),c=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(l*Math.cos(t)-c*Math.sin(t))/e,y:.61+.55*(c*Math.cos(t)+l*Math.sin(t))}})}function H0(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new cs(n);s.generateMipmaps=!1,s.minFilter=mi;let r={value:new Kt(0,0,0,0)},o={value:0},a={value:new Ye},l={value:s},c={value:0},u=new Kt(0,0,0,0),h={value:new Ye},f=0,d=[],m=!1,x=!1;function g(_){_.getDrawingBufferSize(a.value),n.width=e.width=Math.max(112,Math.round(270*innerWidth/innerHeight)),n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let y=n.width,v=n.height;t.fillStyle="black",t.fillRect(0,0,y,v);for(let T of _){if(T?.length!==21)continue;let E=Math.max(.4,Math.min(1.65,wc(T,y/v).size*4.8)),A=M=>(1-T[M].x)*y,P=M=>T[M].y*v;i.clearRect(0,0,y,v),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let w=(M,R,N=!1)=>{i.lineWidth=R*E,i.beginPath();for(let G of M)i.lineTo(A(G),P(G));N&&(i.closePath(),i.fill()),i.stroke()};w([0,1,2,5,9,13,17],21,!0);for(let M of[1,5,9,13,17])w([M,M+1,M+2],M===1?15:12),w([M+2,M+3],M===17?8:10);i.lineWidth=35*E,i.beginPath(),i.moveTo(A(0),P(0)),i.lineTo(A(0)+(A(0)-A(9))*4,P(0)+(P(0)-P(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-E)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:l,handAmount:c,seamLight:h},resize:g,hands(_){d=_,p(_),c.value=_.length?1:0},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let y=r.value.clone().sub(u).length();return y>0&&r.value.lerp(u,y<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),y>0||r.value.z>0},demo(_){let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([Ew(_.t,innerWidth/innerHeight)]),c.value=_.shadow,m=!0):m&&(m=!1,p(d),c.value=d.length?1:0)}}}var Th=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/Ei,n*(s?.88:.84)/(t?4:2));function G0(n,e,t,i,s,r,o){let a=t*Th(e/t,o?.96:_c(e,t,!0),i,s,r),l=Math.max(0,n.zoom-1)*a,c=l*(i?2:1),u=l*Ei/2;n.panX=Math.min(c,Math.max(-c,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function W0(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,l)=>{let c=l.number-1,u=e[c];if(l.side>0)return u;let h=s.seek,f=t[c];if(i[c]!==h&&(h&&Object.assign(f,u),i[c]=h),Ld(u,s,c+1,r,o,a,l),h&&f.scale){let d=ct(h.phase);for(let m in u)u[m]=f[m]+(u[m]-f[m])*d}return u}}function Ld(n,e,t,i,s,r,o=null){let a=15.96*s*.91,l=15.96*r,c=e.fan,u=e.ring,h=ct(u/(c+u||1)),f=e.spread,d=e.pitch,m=t-e.fanAt,x=Math.abs(m),g=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(m)*(.74*g+.26*x/Math.max(1,i-1)),_=Math.min(l*(o?.68:.74),a*(o?.491:.78)),y=(a*.5-_*(o?.53:.38))*(.58+.42*f),v=p*y,T=_*(.096-(.19+.16*f)*p*p),E=6.4-(o?8.2:5.3)*g-.071*x,A=_*(1-.32*Math.abs(p)),P=i/2,w=of(t-e.ringAt,i),R=1.48*(Math.tanh(.276*w)/Math.tanh(.276*P))+(Math.PI-1.48)*w/P,N=Math.sin(R),G=Math.cos(R),$=(1-G)/2,W=Math.min(l*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(w)*.19)),ie=N*a*(.37+.03*d),ge=l*(-.14+$*(.26+.26*d)),ne=6.4-$*21-(o?3.5*Math.tanh(Math.abs(w)*.55):0),Ce=1-ct((Math.abs(w)-.2)/2.8),Oe=(re,D)=>re+(D-re)*h,ye=Oe(Math.exp(-x*1.1),Ce),Ze=e.marks.get(o?.first||t)?.lift||0,te=Math.max(0,Ze-.19);n.z=Oe(E,ne)+te*1.45;let z=1-n.z/36;return n.x=Oe(v,ie)*z,n.y=(Oe(T,ge)+te*l*.073)*z,n.scale=Oe(A,W)/Ei*z,n.rx=Oe(.055+.135*p*p,.04+$*(.09+.38*d)),n.ry=Oe(-p*(.65+.37*f),-1.16*N),n.rz=Oe(-p*(.49+.54*f),-.14*N),n.curl=.047+.124*(1-ye),n.focus=ye,n.shade=Oe(.51+.49*Math.exp(-x*.34),.39+.34*(1-$)+.27*Ce)+te*.27,n}var{sin:jt,cos:di,PI:xn,max:Es,min:Bi,abs:Pr}=Math,Jt=(n,e,t)=>n+(e-n)*t,Ci=U,Cw=`
 uniform float curl, twist;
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
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${Ei/2});
   vec2 xy=clamp(q.xy,-bounds,bounds);
   float k=bend.x+bend.y*xy.y;
   vec3 delta=vec3(xy,.5*k*xy.x*xy.x)-q;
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
   paperUV=position.xy/vec2(2.,${Ei})+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float halfSin=sin(a*.5);
   float dz=abs(k)<.0001?0.:2.*halfSin*halfSin/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   vec3 axis=cross(tangent,crossGrain);
   paperNormal=normalMatrix*axis;
   vec3 local=vec3(dx,y,dz+position.z);
   vec4 p=modelViewMatrix*vec4(local,1.);
   vec3 ray=vec3(0.,0.,1.);
   if(browseLight>.001)ray=(normalize(-p.xyz)+.14*lightDir)*normalMatrix;
   contactShade=1.;
   if(proximity.x>0.)contactShade-=proximity.x*shelter(local,axis*face,beforeLeaf,bendPair.xy,ray);
   if(proximity.y>0.)contactShade-=proximity.y*shelter(local,axis*face,afterLeaf,bendPair.zw,ray);
   contactShade=max(.34,contactShade);
   eyeRay=-p.xyz;
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`,Rw=`
 ${Xl}
 ${Sh}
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
   vec3 front=texture2D(ink,back?rev:uv,1.55*defocus).rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?uv:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,uv,1.55*defocus).rgb;
   vec3 transmitted=back?front:behind;
   vec2 surface=paperUV*vec2(${wh.join(",")});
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
 }`;function Iw(n,e,t){let s=Es(24,n*6),r=Array.from({length:Es(2,n)},()=>new Ci),o=new us(r,!1,"catmullrom",.42),a=new An,l=[],c=new fn(new Float32Array((s+1)*9*3),3).setUsage(ho),u=new fn(new Float32Array(c.array.length),3).setUsage(ho),h=new fn(new Float32Array(c.array.length),3),f=[],d=[];for(let T=0;T<9;T++)f.push(di(2*xn*T/9)),d.push(jt(2*xn*T/9));for(let T=0;T<=s;T++)for(let E=0;E<9;E++){let A=T*9+E,P=T*9+(E+1)%9,w=.9+.1*di(E*6*xn/9+T*.89);h.setXYZ(A,w,w,w),T&&l.push(A-9,P-9,A,P-9,P,A)}a.setAttribute("position",c),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(l);let m=new nn(a,new Hn({side:wn,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new wt}},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));m.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",m.frustumCulled=!1;let x=new Ci,g=new Ci,p=new Ci,_=new Ci,y=new Ci;function v(T,E=n){if(m.visible=T>1e-4&&E>1,!!m.visible){o.points.length!==E&&(o.points=r.slice(0,E)),o.getPoint(0,x),_.set(0,0,1);for(let A=0;A<=s;A++){o.getPoint(Bi(1,(A+1)/s),g),A<s&&p.subVectors(g,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),y.crossVectors(p,_).normalize(),_.crossVectors(y,p);for(let P=0;P<9;P++){let w=f[P],M=d[P],R=w*_.x+M*y.x,N=w*_.y+M*y.y,G=w*_.z+M*y.z;u.setXYZ(A*9+P,R,N,G),c.setXYZ(A*9+P,x.x+T*R,x.y+T*N,x.z+T*G)}x.copy(g)}c.needsUpdate=u.needsUpdate=!0}}return{mesh:m,points:r,update:v}}function X0(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],transmission:o={value:As.translucency/100}}={}){let a=new Vn;a.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new ii(2,Ei,Mh,32,16,1),c=new En(4,4.8);function u(){return new Hn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${Ei/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let h={value:0},f={value:0},d={value:0},m={value:new Ci},x={value:new wt},g={value:1},p={value:0},_=e.map(Z=>{let q=new dn(Z);return q.colorSpace=gn,q.anisotropy=4,q.needsUpdate=!0,q}),y=n.flat().map(Z=>{let q=_[Z-1],ke=_[r[Z]-1],Re=new Hn({vertexShader:Cw,fragmentShader:Rw,uniforms:{beforeLeaf:{value:new Ot},afterLeaf:{value:new Ot},bendPair:{value:new Kt},proximity:{value:new Ye},...i,onTable:h,glass:f,transmission:o,browseLight:d,printScale:{value:q.repeat.y},verso:{value:ke||q},otherHalf:{value:q},hasBack:{value:+!!ke},fibres:{value:s},picked:{value:0},ink:{value:q},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:m,tint:x,gain:g,mist:p}}),ze=new nn(l,Re);return ze.name="\u041B\u0438\u0441\u0442 "+Z,ze.userData.page=Z,a.add(ze),ze}),v=y.map(()=>{let Z=new nn(c,u());return Z.visible=!1,a.add(Z),Z}),T=y.length,E=Iw(T,m,p);a.add(E.mesh);let A=new Ci,P=new Ci,w=new ti,M=new Ti(0,0,0,"ZYX"),R=new Ti(0,0,0,"YXZ"),N=new ti,G=new ti,$=new Ci(0,0,1),W=y.map(()=>new Ot),ie=new wt,ge={},ne=new ti,Ce=new Ci,Oe=new ti,ye=new ti,Ze=W0(n.length),te=new Ci,z=new Ci(0,1,0),re=new ti;function D(Z,q,ke,Re,ze,We){q.multiply(re.setFromAxisAngle(z,-ke*Re));let he=Pr(We)<1e-4?1:jt(We)/We,me=Pr(We)<1e-4?0:(1-di(We))/We;Z.add(te.set(ke*(he+6e-4),0,-me).applyQuaternion(q).multiplyScalar(ze))}let F,j,we,pe,_e,Be=new Float32Array(T).fill(NaN),I=new Float32Array(T),xe=Array.from({length:T},(Z,q)=>q),ue=n.map(Z=>Z[0]-1);function oe(Z){let q=Z.marks,ke=_e?ue:xe,Re=_e?j:F;ke.sort((ze,We)=>(q.get(ze+1)?.order||0)-(q.get(We+1)?.order||0)||ze-We);for(let ze=0;ze<ke.length;ze++){let We=ke[ze],he=Re[We],me=q.get(We+1),ot=0;if(me?.order)for(let Ve=0;Ve<ze;Ve++){let Ie=ke[Ve],Ke=q.get(Ie+1),O=_e?he.span+Re[Ie].span+.02:2.02,Pe=Pr((he.x-Re[Ie].x)/he.scale+me.x-(Ke?.x||0));if(Pe>=O)continue;let Xe=Pr((he.y-Re[Ie].y)/he.scale+me.y-(Ke?.y||0));if(Xe>=Ei+.02)continue;let et=ct(Bi(O-Pe,Ei+.02-Xe)/.08);ot=Es(ot,et*(I[Ie]+.035+.19*(Ke?.lift||0)))}I[We]=ot+.56*(me?.lift||0)+1.2*jt(xn*ct(me?.turn||0))}}let le=new Vn;a.add(le);let Ne=new ii(2.07*t.x,2.93*t.y,.084),Ee=new Gn({roughness:.65}),Le=new Gn({roughness:.86}),ht=new Cl(.24,.016,8,56);for(let Z of[-1,1]){let q=new nn(Ne,Ee);q.position.set(Z*3.42,Z*3.75,Z*2.7),q.rotation.set(-.88,-.14,-.24),q.scale.setScalar(1.46),le.add(q)}let ft=Array.from({length:Math.ceil(n.length/5)},()=>{let Z=new nn(ht,Le);return Z.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",Z.visible=!1,a.add(Z),Z}),C=new Map;function b(Z,q,ke,Re,ze){let We=null,{expanded:he,clock:me,travel:ot=0,weights:[Ve,Ie,Ke],page:O,rx:Pe,ry:Xe,flex:et=As.flexLeaf/100}=Z,De=ct(he),[be=0,st=0,pt=0,Ct=0,At=0]=Z.weights.slice(3),Qn=be+st+pt+Ct+At,V=Z.options,ve=V?.design,L=Ns(V);L&&E.mesh.material.uniforms.dye.value.set(V.thread);let K=.45+.011*(ve?.scatter??50),X=Bi(1,q*1.22,ke*1.38);le.visible=st*De>.001,le.visible&&(Ee.color.set(V?.binding||"#142544"),L&&Le.color.set(V.thread),le.scale.setScalar(st*De*X*K));let ce=Z.desk,Me=(ce?.level||0)*Ve;_e=ce?.sequence;let fe=_e?n.length:T,Ge=!!_e;for(let Se of ft)Se.visible=!1;let He=ct((ce?.fan||0)+(ce?.ring||0));d.value=He*Me*De,h.value=Me*De*(1-He),f.value=(ce?.glass||0)*h.value,(q!==we||ke!==pe)&&(we=q,pe=ke,F=Zp(n,q,ke),j=n.flatMap(Se=>{let se=F[Se[0]-1],$e=F[Se.at(-1)-1],Ae={...se,x:(se.x+$e.x)*.5,span:Se.length};return Se.map(()=>Ae)})),m.value.fromArray(Re.loc).normalize(),x.value.set(Re.key).lerp(ie.set(Re.edge),.11),g.value=ze,p.value=.91*Ie,a.rotation.set(Pe*De,Xe*De,0,"YXZ");let tt=q<.88,Ue=tt?Bi(ke*.695,q*.88):Bi(1.28,ke*1.32,q*.536),rt=Bi(1,q/.95),lt=ct((Bi(Ie,he)-.45)/.55),Rt=Es(0,fe-(_e?16:28))*.5*(1-di(ot*.236))*lt,Qt=1-(1-Ie)**2,ut=4*Ie*(1-Ie),S=1-.19*jt(xn*he)**2,B=ce?.held||ce?.hover,Q=(_e?j:F)[B-1],ee=ce?.marks.get(B),k=0;if(Me>0){oe(ce);for(let Se of ce.marks.values())k=Es(k,ct(Se.focus))}for(let Se=0;Se<T;Se++){let se=y[Se],$e=Se+1,Ae=se.material.uniforms,qe=_e?.pages[$e],Je=qe?j[Se]:F[Se],vt=qe?.first||$e,gt=qe?.side||0,Qe=(qe?.number||$e)-1,Et=Qe/Es(1,fe-1),je=ce?.marks.get(vt),Ut=ce?.selected===vt,at=ct(je?.focus||0),Zt=je?.lift||0,Jn=gt&&Ut&&ce.crease||0;Ae.joinSide.value=gt;let Fn=Je.x+(je?.x||0)*Je.scale,Di=Je.y+(je?.y||0)*Je.scale,Vt=Q&&!ce.close?Math.exp(-((Q.x+(ee?.x||0)*Je.scale-Fn)**2+(Q.y+(ee?.y||0)*Je.scale-Di)**2)/(Je.scale**2*9)):0,an=r[$e],zt=v[Se];Ae.ink.value=(Ut||at)&&Z.hd?.($e)||_[Se],Ae.otherHalf.value=(Ut||at)&&gt&&Z.hd?.($e-gt)||_[Se-gt],Ae.verso.value=(Ut||at)&&an&&Z.hd?.(an)||_[an-1]||_[Se],Ae.focal.value=h.value*at,Ae.defocus.value=Me*De*k*(1-at)*ct((he-.58)/.42),Ae.picked.value=Z.pointed===vt?1:Ut&&Z.t==null?h.value*(1-at)*ct((he-.7)/.3):0,Ae.opacity.value=1,se.material.polygonOffset=!1,Ae.proximity.value.set(0,0),se.material.transparent=f.value>.001,se.material.depthWrite=!se.material.transparent;let ln=Z.anchor===vt,en=Pr(vt-O)/T,Mi=Z.anchor&&!ln,Ft=Mi?.32+.27*en:.035+.257*en,Mt=ct((he-Ft)/(Mi?.635-.25*en:.68));se.visible=Mt>2e-4;let yn=!!(!qe&&je?.back&&an),ts=ln?gt||((yn?an:$e)===O?-1:1):vt<=O?-1:1,bi=gt?vt<O?-1:1:ts,ns=gt?0:ts,wi=jt(xn*Mt),is=Et*xn*2.35-me*.66-.91,Li=di(is),Ba=.35*jt(me*.71+Je.x*.22+Je.row*.63),Yh=Qe*.604+ot*.19,rp=(1-lt)*(1-ct((Qe-Rt)/18)),op=4.72+.38*jt(Qe*.158+me*.55)+rp*3.1,Dx=36-(12.4+(Qe-Rt)*(_e?1.19:.765))*rt,ap=Yh-xn/2;if(Z.t!=null){let Dt=Z.t<26.9?0:7.643999999999999;Be[Se]=Math.round((Qe*.604+Dt*.19-xn/2)/(2*xn))}else(Ie===0||Ie===1&&Mt===1||Number.isNaN(Be[Se]))&&(Be[Se]=Math.round(ap/(2*xn)));let lp=tt?17.1:20.1,cp=(Et-.5)*lp+.55*jt(is),up=3.1*jt(is)+.41*jt(2*is+.34),Lx=4.05*Li,Ux=(tt?-up:cp)*Ue*S,Fx=(tt?cp:up)*Ue*S,Nx=Je.x,Ox=Je.y+Ba*.21;A.set((Nx*Ve+Ux*Ke)*(1-Ie)+op*di(Yh)*rt*Qt,(Ox*Ve+Fx*Ke)*(1-Ie)+op*jt(Yh)*rt*Qt,(Ba-Je.x**2*.008)*Ve+(Dx-16*rp)*Ie+Lx*Ke);let hp=(Ve*Je.scale+Ie*rt*(_e?1.035:1.29)+Ke*Ue*S*(_e?1.02:1.27))*(1-.44*ut),fp=.07*jt(me+Je.row)*Ve-.46*Ie,dp=-Je.x*.015*Ve+.2*Ie,pp=.012*jt(me+Je.x*.21)*Ve;if(Qn){let Dt=(St,kn,un,li,Tn,Us=0,Zh=0,dr=0)=>{A.x+=St*kn,A.y+=St*un,A.z+=St*li,hp+=St*Tn,fp+=Us*St,dp+=Zh*St,pp+=dr*St};if(be){let St=Je.x*1.03+jt(me*.72+Qe*3.8)*.72*K,kn=Je.y+di(me*.81+Qe*1.19)*.64*K,un=C.get(vt);un||(un={x:0,y:0,dx:0,dy:0,t:me},C.set(vt,un));let li=Bi(.05,Es(0,me-un.t));un.t=me;let Tn=St-(Z.cursor?.x??100)*q,Us=kn-(Z.cursor?.y??100),Zh=K*65/(1+Tn*Tn+Us*Us)**1.62;for(let dr of["x","y"])un["d"+dr]=(un["d"+dr]+li*(Zh*(dr==="x"?Tn:Us)-un[dr]*14))*Math.exp(-li*3.8),un[dr]+=un["d"+dr]*li;Dt(be,St+un.x,kn+un.y,2.1*jt(Qe*.45+me*.46),Je.scale*.87,.3*di(Qe+me),.29*jt(me+Qe*.86),.14*di(me*.62+Qe)+un.x*.13)}let kt=X*K;if(st){let St=Math.floor(Qe/5),kn=(St*1.3+Qe*.27)/Es(1,Math.floor((fe-1)/5)*1.3+(fe-1)*.27)-.5;Dt(st,kn*4.85*kt,kn*7.5*kt,kn*5.7*kt,X*1.42,-.92,.1,-.28)}if(Ct){let St=Et-.5;Dt(Ct,St*9*kt,St*5*kt,St*14*kt,1.72*X,-.42,-.65,.08)}if(pt){let St=Qe%3-1,kn=Math.floor(Qe/3),Tn=18+((Math.ceil(fe/3)-1)*(.5-.5*di(me*.18))-kn)*7.9;Dt(pt,St*5*K*X,0,Tn,X*1.06,0,-St*.48)}if(At){let St=Z.placements?.get(vt);St?Dt(At,St.x*Bi(1,q),St.y,St.z,St.scale,0,St.tilt*xn/180,St.angle*xn/180):Dt(At,Je.x,Je.y,-.35+jt(Qe*.47)*.3,Je.scale*.94)}}if(w.setFromEuler(M.set(fp*Mt,dp*Mt,(pp+(ap-2*xn*Be[Se])*Ie)*Mt)),Ke){let Dt=lp/(2.35*xn)+.55*Li,kt=3.1*Li+.82*di(2*is+.34),St=-4.05*jt(is);N.setFromEuler(R.set(Math.atan2(kt,Math.hypot(Dt,St))*Ke*Mt,Math.atan2(-Dt,-St)*Ke*Mt,(.54*Li+.19*jt(is+.73))*Ke*Mt)),tt&&N.premultiply(G.setFromAxisAngle($,xn/2*Ke*Mt)),w.premultiply(N)}let pc=jt(Qe*.145+4.4*Mt);se.position.set(Jt(ns,A.x,Mt)+wi*(bi*(tt?.31:.92)+.24*pc),A.y*Mt+wi*.69*jt(Qe*.112+Mt*2),Jt(.084+.025*(1-en),A.z,Mt)+wi*(.93+.49*pc)),se.scale.setScalar(Jt(.984,hp,Mt)*(1-(tt?.21:.07)*wi)),se.quaternion.setFromEuler(M.set(0,-ns*(Z.hinge||0)*(1-Mt),0)).multiply(w),wi&&se.rotateY(wi*(-bi*.62+.17*pc));let fr=Jt(Z.hinge||0,.04*Ve+.11*Ie+.07*Ke,Mt)+wi*.15*et;Ae.curl.value=(.13*Ve+.33*Ie+.21*Ke+.082*jt(Qe*.17+1.45*me))*Mt+wi*bi*.56*et,gt&&(Ae.curl.value*=.45),Ae.curl.value*=1-.88*Qn,Ae.twist.value=0,Ae.twist.value=(.057+.035*Ke)*jt(me*1.18+Qe*.122)*Mt+wi*.13*pc*et,Ae.shade.value=Jt(.59,1,Mt)*(.97-.21*Ke*(1-Li)-.035*di(Qe*.84)),Z.pointed===vt&&(Ae.shade.value+=.22);let qi=Me*Mt,Vr=0,mp=(Z.anchor?ct((he-.94)/.06):ct((qi-.84)/.16))*(1-He);if(zt.visible=mp>.001&&at<.56,se.renderOrder=qi>.8?2+(je?.order||0)+(at>.05?1e6:0):0,qi>0){let Dt=Zt*.56+Vt*.047,kt=ct(je?.turn||0),St=jt(kt*xn),kn=.012+Je.scale*(I[vt-1]+.047*Vt),un=11.4*at;A.set(Jt(Fn,0,at),Jt(Di,0,at),kn+un),se.position.lerp(A,qi);let li=Jt(Je.scale,15.96*Th(q,ke,gt,Jn,!1)*(1-un/36),at);if(fr=Jt(fr,.018+.04*at+.48*Jn,qi),se.scale.setScalar(Jt(se.scale.x,li,qi)),Vr=xn*kt*ct(qi),w.setFromEuler(M.set((-.12*Dt-.023*Vt)*(1-at),.08*Zt*(1-at),.016*jt(Qe*3.1)*(Zt+Vt)*(1-at))),se.quaternion.slerp(w,qi),Ae.curl.value=Jt(Ae.curl.value,(.013+.006*di(Qe*7)+Dt*.24+St*.34)*(1-.68*at),qi),Ae.twist.value=Jt(Ae.twist.value,(.009+.028*Vt)*jt(Se*.28)*(1-at),qi),zt.visible){let Tn=Bi(1,kn/Je.scale+at*4),Us=zt.material.uniforms;Us.width.value=Es(.07,Pr(di(xn*kt))),Us.penumbra.value=.067+.54*Tn,Us.opacity.value=(.39-.23*Tn)*mp*(1-ct(at/.56))*(1-.65*St),zt.scale.set(Je.scale,Je.scale,1),zt.position.set(se.position.x+Je.scale*(.029+.22*Tn),se.position.y-Je.scale*(.041+.31*Tn),-.04),zt.renderOrder=1}if(Mi){let Tn=jt(xn*Mt);se.position.set(Jt(ns,A.x,Mt)+bi*Tn*((gt?2.1:1.17)+.46*en),A.y*Mt+Tn*(.28*jt(Je.row*1.17)+.29*bi),Jt(.078+.042*(1-en),Bi(A.z,1.65),Mt)+Tn*(.55+.48*en)),se.scale.setScalar(Jt(.984,Je.scale,Mt)),se.quaternion.setFromEuler(M.set(0,-ns*(Z.hinge||0),0)).slerp(w,Mt),Vr=xn*kt*Mt,se.rotateY(-bi*Tn*.62),zt.visible&&(zt.position.x=se.position.x+Je.scale*.03,zt.position.y=se.position.y-Je.scale*.04),Ae.curl.value=Jt(.04,Ae.curl.value,Mt)+Tn*.28*bi*et,Ae.twist.value*=Mt}}if(He>0&&qi>0){let Dt=qe?Ze(ce,fe,q,ke,qe):Ld(ge,ce,Qe+1,fe,q,ke),kt=He*(Mi?ct((Mt-.33)/.67):qi),St=qe?0:Math.sin(ct(je?.turn||0)*xn);qe&&(Vr*=1-kt),Ce.set(Dt.x*(1-at),Dt.y*(1-at),Jt(Dt.z+St*3.25,11.4,at));let kn=15.96*Th(q,ke,gt,Jn,!0)*(1-11.4/36),un=Jt(Dt.scale,kn,at),li=Jt(gt?.048:Dt.curl+.16*St,.011,at);ne.setFromEuler(M.set(Dt.rx*(1-at),Dt.ry*(1-at),Dt.rz*(1-at))),fr=Jt(fr,.06+.48*ce.crease*Dt.focus,kt),se.position.lerp(Ce,kt),se.scale.setScalar(Jt(se.scale.x,un,kt)),kt===1?se.quaternion.copy(ne):(Oe.copy(w).invert().multiply(ne),se.quaternion.multiply(ye.identity().slerp(Oe,kt))),He>.5&&(se.renderOrder=at>.05?1e6:2),Ae.curl.value=Jt(Ae.curl.value,li,kt),Ae.twist.value=Jt(Ae.twist.value,.03*jt($e*.48)*(1-at),kt),Ae.shade.value=Jt(Ae.shade.value,Jt(Dt.shade,1,at),kt)}if(ln){let Dt=ct((1-he)/.29),kt=ct((he-.145)/.47),St=Z.hinge||0,kn=yn?xn:0,un=Jt(.984,gt?Bi(1.38,q*2.15):Bi(1.86,q*3.1),kt);A.set(0,0,.14+St+4.9*kt),gt?(w.setFromEuler(M.set(-.12*kt,0,0)),fr=Jt(fr,St+.13*kt,Dt)):(A.x=ts*(1-.59*kt),w.setFromEuler(M.set(-.12*kt,-ts*(St+.13*kt),0))),se.position.lerp(A,Dt),se.scale.setScalar(Jt(se.scale.x,un,Dt)),se.quaternion.slerp(w,Dt),Vr=Jt(Vr,kn,Dt),se.renderOrder=1000001,Ae.curl.value=Jt(Ae.curl.value,.086*kt,Dt),Ae.twist.value*=1-Dt,Ae.shade.value=Jt(Ae.shade.value,1,Dt),se.visible=he>.136,yn&&an!==$e&&(Ae.verso.value=Z.hd?.(an)||_[an-1])}if(Vr&&se.rotateY(Vr),se.scale.x*=t.x,se.scale.y*=t.y,se.scale.z*=t.x,zt.visible&&(zt.scale.x*=t.x,zt.scale.y*=t.y),L&&Ge&&gt<=0){let Dt=-Ei/2+.009,kt=gt?0:Qe===0?-1:1,St=Ae.curl.value+Ae.twist.value*Dt,kn=Pr(St)<1e-4?kt:jt(St*kt)/St,un=Pr(St)<1e-4?0:(1-di(St*kt))/St;if(P.set(kn,Dt,un).multiply(se.scale).applyQuaternion(se.quaternion).add(se.position),st*De>.001&&Qe%5===0){let li=ft[Qe/5],Tn=se.scale.y*st*De;li.visible=!0,li.quaternion.copy(se.quaternion),li.rotateX(xn/2),li.scale.set(Tn*.64,Tn*.33,Tn),li.position.set(0,.24*se.scale.y,0).applyQuaternion(se.quaternion).add(P)}E.points[Qe].set(0,-.55+1.1*Et,.108).lerp(P,De)}if(gt&&(Ae.twist.value=0,D(se.position,se.quaternion,gt,fr,se.scale.x,Ae.curl.value),zt.visible&&(zt.position.x+=te.x,zt.position.y+=te.y,zt.material.uniforms.width.value=di(fr))),ln&&he<.53&&he>.078){se.updateWorldMatrix(!0,!1);let Dt={sheet:se,side:ts,reversed:yn,progress:he,matrix:se.matrixWorld,curl:Ae.curl.value,twist:Ae.twist.value};We=We?[We,Dt]:Dt}}let Te=(.36*Ke+.44*Ie+.57*d.value)*ct((he-.44)/.43);if(Te>.001){for(let Se=0;Se<T;Se++)y[Se].updateMatrix(),W[Se].copy(y[Se].matrix).invert();for(let Se=0;Se<T;Se++){let se=y[Se],$e=se.material.uniforms;if(!se.visible)continue;let Ae=_e?.pages[Se+1],qe=Ae?.side>0?-1:0,Je=fe>2?ct(ce?.ring||0)*d.value:0,vt=Ae?(n[Ae.number-2]||(Je?n.at(-1):null))?.at(qe)-1:Se-1,gt=Ae?(n[Ae.number]||(Je?n[0]:null))?.at(qe)-1:Se+1;if(y[vt]?.visible){let Qe=y[vt].material.uniforms;$e.beforeLeaf.value.multiplyMatrices(W[vt],se.matrix),$e.bendPair.value.x=Qe.curl.value,$e.bendPair.value.y=Qe.twist.value,$e.proximity.value.x=Te*(Ae?.number===1?Je:1)}if(y[gt]?.visible){let Qe=y[gt].material.uniforms;$e.afterLeaf.value.multiplyMatrices(W[gt],se.matrix),$e.bendPair.value.z=Qe.curl.value,$e.bendPair.value.w=Qe.twist.value,$e.proximity.value.y=Te*(Ae?.number===fe?Je:1)}}}let Fe=ct((Es(Ve,Ie,Ke,st,Ct)-.81)/.19);return E.update(+L*(.019*Ke+.015*Ie+.017*Ve+.023*st+.014*Ct)*ct((he-.8)/.18)*(1-Me)*Fe,Ge?fe:0),We}function Y(Z){if(!F)return null;let ke=Z.intersectObjects(y,!1).filter(he=>he.object.visible).sort((he,me)=>me.object.renderOrder-he.object.renderOrder||he.distance-me.distance)[0];if(!ke)return null;let Re=ke.object.userData.page,ze=_e?Re-_e.pages[Re].side:r[Re]||Re,We=ke.face.normal.z<-.5?ze:Re;return{page:Re,facing:We,scale:F[0].scale,center:ke.object.getWorldPosition(new Ci)}}function ae(){for(let Z of _)Z.dispose(),Z.image?.tagName==="CANVAS"&&(Z.image.width=Z.image.height=1);for(let Z of y)Z.material.dispose();c.dispose();for(let Z of v)Z.material.dispose();Ne.dispose(),Ee.dispose(),Le.dispose(),ht.dispose(),C.clear(),l.dispose(),E.mesh.geometry.dispose(),E.mesh.material.dispose(),a.removeFromParent()}return{group:a,update:b,pick:Y,dispose:ae}}var q0=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],xa=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Y0(n,e,t=()=>{},i={x:1,y:1},s=125,r,o){let a=new xh({antialias:!0,powerPreference:"high-performance",alpha:!1});a.shadowMap.enabled=!0,a.shadowMap.type=Ul,a.outputColorSpace=gn;let l=f0(a),c=new io,u=new hi(25,1,.24,120),h=H0(),f={value:new U},d=new nn(new En(460,460),new Hn({depthWrite:!1,uniforms:{...h.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Xl}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));d.position.z=-.42,d.visible=!1,d.renderOrder=-2,c.add(d);let m=N0(e,innerWidth<700),x=new Vn,g=new Vn;x.scale.set(i.x,i.y,i.x),g.scale.copy(x.scale),x.add(m.group),c.add(x,g);let p=new Dl(16777215,11575956,1);p.position.set(0,0,10);let _=new lo,y=new lo;_.castShadow=!0,_.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(_.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),_.shadow.camera.updateProjectionMatrix(),_.shadow.bias=-43e-6,_.shadow.normalBias=.00175;let v=d0(innerWidth<760),T={value:0},E={value:m0(e)},A={value:Array.from({length:21},()=>new Ye)},P={value:new Ye(.14,.14)},w={value:0},M={value:As.translucency/100},R={value:0};a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0,y.position.set(1.3,3.9,1.58);let N=new lo(16774889,0);N.position.set(-1.8,1.1,-3.8),c.add(p,_,y,N);let G=document.createElement("canvas");G.width=G.height=512;let $=G.getContext("2d");$.fillStyle="#eee",$.fillRect(0,0,512,512);let W=445,ie=()=>(W=Math.imul(W,1664525)+1013904223>>>0)/4294967296;for(let L of[8,28,100,512]){let K=document.createElement("canvas");K.width=K.height=L;let X=K.getContext("2d"),ce=X.createImageData(L,L);for(let Me=0;Me<L*L;Me++){let fe=255*ie();ce.data.set([fe,fe,fe,255],4*Me)}X.putImageData(ce,0,0),$.globalAlpha=L===512?.145:.058,$.drawImage(K,0,0,512,512)}let ge=new cs(G);ge.wrapS=ge.wrapT=Zo,ge.repeat.set(54,54),ge.anisotropy=4;let ne=new nn(new En(110,110),new Gn({roughness:.92,map:ge,bumpMap:ge,bumpScale:.0035}));ne.position.z=-.003,ne.receiveShadow=!0,c.add(ne);let Ce=F0(e),Oe=Ce.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");Ce.group.visible=!1,g.add(Ce.group);let ye=[],Ze={value:new U(1,1,1)},te={value:0},z={value:0},re={value:new Ye},D={value:1},F={value:null},j={value:null},we={value:new wt},pe={value:0},_e=Array.from({length:4},()=>[]);for(let L of["surface","flux"])for(let K=0;K<4;K++){let X=new Image,ce=new dn(X);X.src=e.maps[L][K],ce.colorSpace=gn,ce.anisotropy=4,_e[K].push(X.decode().then(()=>{ce.needsUpdate=!0,t()}).catch(()=>{})),ye[K]||(ye[K]={}),ye[K][L]=ce}let Be={},I={value:0},xe=[];for(let L of["linen","pulp"]){let K=new Image,X=new dn(K);X.wrapS=X.wrapT=Zs,X.anisotropy=6,K.src=e.surface3[L],xe.push(K.decode().then(()=>{X.needsUpdate=!0,t()}).catch(()=>{})),Be[L]=X}let ue=new dn(Be.pulp.image),oe=new dn(Be.linen.image),le=new dn(Be.pulp.image);for(let L of[ue,le,oe])L.wrapS=L.wrapT=Zs,L.anisotropy=6,xe.push(L.image.decode().then(()=>{L.needsUpdate=!0,t()}).catch(()=>{}));le.repeat.set(4.18,5.852),ue.repeat.set(...wh);let Ne={value:new U(1,0,1)},Ee={value:new wt(16776956)},Le={value:new Kt},ht={value:null},ft={value:new U(i.x,i.y,i.x)},C={value:new U(.4,.45,0)},b=[],Y=[],ae=[],Z=[],q=(L,K=!1)=>{let X=L.material,ce=!!X.userData.paper,Me=!!X.userData.back,fe=L.name==="\u041D\u0438\u0442\u044C",Ge=L.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||L.name==="\u0422\u043A\u0430\u043D\u044C",He=L.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||L.name==="\u041F\u0435\u0447\u0430\u0442\u044C",tt=L.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||L.userData.moving===!0,Ue=L.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",rt=L.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",lt=L.name==="\u0421\u0433\u0438\u0431\u044B"||L.name==="\u041A\u0440\u0430\u0439",Rt=ce&&!tt;fe&&(X.roughness=.89),ce&&(X.userData.sheetStock={value:Ne.value.clone()},ae.push(X),X.roughness=.685,X.bumpMap=ue,X.bumpScale=16e-5),(Ue||rt||L.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&Z.push(X),He&&(b.push(X),X.bumpMap=le,X.bumpScale=.032),Ge&&(L.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&Y.push(X),X.bumpMap=oe,X.bumpScale=.024,X.roughness=.81);let Qt=K?"ground":fe?"cotton":Ge?"case":ce?Me?tt?"turn":"leaf":"under":He?"cover":lt?"fold":Ue?"edges":rt?"slip":"board";X.customProgramCacheKey=()=>L.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?tt?"turnEdge":"pageEdge":Qt,Me&&(X.userData.show={value:0},X.userData.vellum={value:0}),X.onBeforeCompile=ut=>{Object.assign(ut.uniforms,h.uniforms,{stock:X.userData.sheetStock||Ne,foil:Le,plateMap:ht,air:f,objectScale:ft,closingAngle:w,windWeight:{value:rt?L.userData.wind:1}}),(K||Rt)&&(ut.fragmentShader=ut.fragmentShader.replace("#include <shadowmap_pars_fragment>",v)),Object.assign(ut.uniforms,{pileHeight:P,textureControls:C,stitches:T,stitchMap:E,paperTrace:A,opacityPaper:M,turnPhase:R,floorTex:F,lightTex:j,surfaceTex:{value:K||Ge?Be.linen:Be.pulp},flax:I,flatRef:Ze,layerRise:te,caseMode:z,raySlope:re,brightness:D,outerColor:we,turnLight:pe}),Me&&(ut.uniforms.veil=X.userData.vellum,ut.uniforms.reversePrint=X.userData.back,ut.uniforms.reverseAmount=X.userData.show),ut.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying float paperSpan;
`+ut.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;paperSpan=abs(position.x);`),!tt&&(ce||rt||L.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(ut.vertexShader=`uniform vec3 air;uniform float windWeight;
`+ut.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),ut.fragmentShader=["uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",g0,Xl,ce?Sh:"",Rt?p0:"",Me?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+ut.fragmentShader,(ce||He)&&(ut.fragmentShader=ut.fragmentShader.replace("#include <roughnessmap_fragment>",ce?O0:v0)),Me&&(ut.fragmentShader=ut.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),ut.fragmentShader=ut.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...K?[x0]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...ce||He?[ce?B0:y0,tt?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",Rt?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!Ge&&!fe&&!ce&&!He?[_0]:[],...Ue?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...rt?["outgoingLight*=vec3(.83,.82,.8);"]:[],...lt?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...fe?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...Ge?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],z0,K?V0:k0,...Rt||rt?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...fe?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...ce||He?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...ce?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...He?[`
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
    `]:[],...ce||He?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...He?[`#ifdef USE_MAP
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
    `]:[],ce?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};q(ne,!0);for(let L of[m.group,Ce.group])L.traverse(K=>{K.isMesh&&q(K)});let ke=A0(m.group,Ce.group,q,i),Re=!0,ze="open",We=Qh("open",s),he=null,me=null,ot=new Map,Ve=b0(m.group,Ce.group,()=>{ht.value=Ve.mask||null,Le.value.w=Ve.mask?1:0,he&&ve.update(he),a.shadowMap.needsUpdate=!0,t()},r,o),Ie=new Ll,Ke=null,O=xa[1],Pe=0,Xe=!1;n.appendChild(a.domElement);let et,De=1,be=!1,pt=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4?.75:1,Ct=0,At=0,Qn=0;function V(L=1){let K=me?.design,X=O,{x:ce,y:Me,z:fe}=K?.lamps?K.key:{x:X.loc[0],y:X.loc[1],z:X.loc[2]};_.position.set(ce,Me,fe),K?.lamps?y.position.set(K.rim.x,K.rim.y,K.rim.z):y.position.set(1.3,3.9,1.58),_.intensity=X.power*(K?.lamps?K.key.gain:1),y.intensity=X.rim*(K?.lamps?K.rim.gain:1),re.value.set(ce/fe,Me/fe),D.value=De*L}let ve={eye(){return et},canvas:a.domElement,adapt(L,K){if(be||L<=0||L>200||K-Qn<1200||(Ct+=L,At++,At<36))return;let X=Ct/At,ce=X>34?Math.max(.5,pt-.125):X<19?Math.min(1,pt+.125):pt;ce!==pt&&(pt=ce,Qn=K,ve.resize(),t()),At=Ct=0},output(L,K){if(be=!!L,!L){ve.resize();return}a.setPixelRatio(1),a.setSize(L,K,!1),h.resize(a),u.aspect=L/K,u.updateProjectionMatrix()},finish(L,K){let X=K.binding;ze=K.bindingType,Re=ze==="open"&&Ns(K),T.value=+Re,me=K;let ce=K.design;ot=new Map(ce.placed.map(fe=>[fe.page,fe]));let Me=["paper","cloth","vinyl","metal","plastic","board"].indexOf(ce.skin);C.value.set(ce.fiber/100,ce.diffusion/100,Me);for(let fe of b)fe.bumpMap=Me===1?oe:le,fe.bumpScale=[.032,.04,.004,.006,.003,.075][Me],fe.metalness=Me===3?.34:0;V(),We=Bp(Qh(ze,s),ce.weight,L),We.weight=ce.weight,Le.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(ce.finish),ce.strength/100,ce.wear/100,0),g.scale.z=i.x*We.depth,g.position.z=i.x*(ze==="wire"||ze==="coil"?.046:ze==="japanese"?.012:0),m.setProfile(We),ke(K,We.depth),a.shadowMap.needsUpdate=!0,Ne.value.set(L.shimmer,L.roughness,L.tooth),Ee.value.setHex(L.color);for(let fe of Y)fe.color.set(X);for(let fe of ae)fe.color.copy(Ee.value),fe.bumpScale=16e-5*L.tooth;for(let fe of Z)fe.color.copy(Ee.value).multiplyScalar(.978);Ve.finish(K),t()},extras:Ve,ready:L=>Promise.all([Ve.ready,...xe,..._e[L]||_e[1]]),mount(L,K,X){Ke?.dispose(),Ke=X0(L,K,{trim:i,reverse:X,uniforms:{...h.uniforms,stock:Ne,paperTint:Ee},fibres:Be.pulp,transmission:M}),Ke.group.visible=!1,c.add(Ke.group)},hands:h.hands,step:L=>{let K=Ve.step(L);return K&&(a.shadowMap.needsUpdate=!0),h.step(L)||K},leafAt(L,K){Ie.setFromCamera(new Ye(2*L/innerWidth-1,1-2*K/innerHeight),u);let X=Ke?.pick(Ie);if(!X)return null;let ce=X.center.project(u);return{page:X.page,facing:X.facing,scale:X.scale,x:(1+ce.x)*innerWidth/2,y:(1-ce.y)*innerHeight/2}},unmount(){Ke?.dispose(),Ke=null},maxAnisotropy:a.capabilities.getMaxAnisotropy(),resize(){be||(a.setPixelRatio(pt*Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),a.setSize(innerWidth,innerHeight,!1),h.resize(a),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix())},update(L){he=L,Ve.front&&(L={...L,cover:Ve.front}),m.update(L),Ve.update(L),m.sampleBlock(P.value),Ce.cover(L.cover),te.value=L.binding?0:L.open,a.shadowMap.needsUpdate=!0,M.value=L.translucency??As.translucency/100,R.value=L.turn==null?0:1,R.value&&m.sampleLeaf(A.value),pe.value=L.turn==null?0:Math.sin(Math.PI*L.turn);for(let K of m.group.children){let X=K.material?.userData;if(X?.sheetStock){let ce=K.material.map?.userData.leaf,Me=Yi[ce?.paper]||Yi[me.paper];X.sheetStock.value.set(Me.shimmer,Me.roughness,Me.tooth),K.material.color.setHex(Me.color),K.material.bumpScale=16e-5*Me.tooth}X?.show&&(X.show.value=X.back.value&&!X.vellum.value&&!K.material.map?.userData.raw?M.value*(K.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.062+.245*pe.value:.06):0)}},light(L,K){h.light(L),L>=4&&(L=1);let X=xa[L];O=X,De=K,D.value=K,I.value=L===1?1:0;let ce=ne.material;ce.bumpMap=L===1?Be.linen:ge,L===1&&ce.bumpMap.repeat.set(124.3,124.3),ce.bumpScale=L===1?.09:.047,ce.needsUpdate=!0,F.value=ye[L].surface,j.value=ye[L].flux,re.value.set(X.loc[0]/X.loc[2],X.loc[1]/X.loc[2]),we.value.set(X.bg),_.shadow.radius=[1.42,3.55,2.65,2.94][L],a.shadowMap.needsUpdate=!0,p.color.set(X.sky),p.groundColor.set(X.base).lerp(new wt(14931660),.45),p.intensity=X.fill,_.color.set(X.key),_.position.set(...X.loc),_.intensity=X.power,y.color.set(X.edge),y.intensity=X.rim;let Me=new wt(X.key).multiplyScalar(X.power*_.position.z/_.position.length());Me.add(new wt(X.sky).multiplyScalar(X.fill)),Me.add(new wt(X.edge).multiplyScalar(X.rim*y.position.z/y.position.length())),Ze.value.set(Me.r/Math.PI,Me.g/Math.PI,Me.b/Math.PI),ne.material.color.set(16777215),c.background=new wt(X.bg),V()},hit(L,K,X=!1,ce=0){let Me=(lt,Rt)=>(Ie.setFromCamera(new Ye(2*lt/innerWidth-1,1-2*Rt/innerHeight),u),X?Ce.hit(Ie):m.hit(Ie)),fe=Me(L,K);if(!fe&&ce&&(fe=Me(L+ce,K)||Me(L-ce,K)||Me(L,K+ce)||Me(L,K-ce)),!fe)return null;let Ge=new U(-1.97*i.x,fe.point.y,fe.point.z).project(u),He=new U(1.97*i.x,fe.point.y,fe.point.z).project(u),tt=(He.x-Ge.x)*innerWidth*.5,Ue=(Ge.y-He.y)*innerHeight*.5,rt=Math.hypot(tt,Ue);return{...fe,axis:rt>1?{x:tt/rt,y:Ue/rt,span:rt}:{x:1,y:0,span:innerWidth}}},render(L){let{orbit:K,open:X,view:ce,show:Me}=L;h.demo(Me),V(L.lightGain??1),f.value.set(...L.wind||[0,0,0]);let fe=Me?.macro||0,{yaw:Ge,tilt:He,zoom:tt,panX:Ue,panY:rt}=L,lt=Me?.expanded||0,Rt=ct(lt),Qt=L.bindingTravel,ut=Qt?.shut??Me?.shut??0;w.value=ut,ut>0&&f.value.multiplyScalar(1-ct(ut*3));let S=!Qt&&L.spine||ut>=.999,B=1-ct((lt-.115)/.45),Q=!S&&B>.044;(m.group.visible!==Q||Pe!==ut||B!==m.group.scale.x)&&(a.shadowMap.needsUpdate=!0),m.shut(ut),Pe=ut,x.scale.z=i.x*(1+(We.depth-1)*ct((ut-.67)/.33)),m.group.scale.setScalar(B),m.group.position.z=-5*(1-B),N.intensity=K?2.38:0,c.background.set(L.background??(K?0:we.value)),m.group.visible=Q,Ce.group.visible=!!S,z.value=S?1:0;let ee=document.body.classList.contains("clean")||Me?.t!=null||!!L.background,k=ee?.93:_c(innerWidth,innerHeight,K),Te=(Me?.desk?.level||0)*ct(lt)*Me?.weights[0]*(1-ct((Me?.desk?.fan||0)+(Me?.desk?.ring||0)))||0;d.visible=Te>.005,d.material.uniforms.lit.value=Me?.desk?.glass||0,d.material.uniforms.visibleGlass.value=Te;let Fe=null;if(Ke&&(Ke.group.visible=lt>0,lt&&(Fe=Ke.update({...Me,options:me,placements:ot},u.aspect,ee?.96:k,me?.design.lamps?{...O,loc:_.position.toArray()}:O,D.value*(me?.design.lamps?.35+.5*me.design.key.gain+.15*me.design.rim.gain:1)))),m.land(Q?Fe:null),Xe&&(a.shadowMap.needsUpdate=!0),Xe=!!Fe&&Q,Fe&&Q)for(let Ft of Array.isArray(Fe)?Fe:[Fe]){let Mt=Ft.sheet,yn=Mt.material;yn.uniforms.opacity.value=ct((lt-.35)/.09),lt<.44&&(Mt.visible=lt>.35,yn.transparent=!0,yn.depthWrite=!1,yn.polygonOffset=!0,yn.polygonOffsetFactor=-2,yn.polygonOffsetUnits=-4),a.shadowMap.needsUpdate=!0}let Se=Qt?ut:+!!L.spine,se=Qt?.seam??(L.spine?ce.seam:0),$e=Qt?0:L.spine?ce.top:0,Ae=Math.max((2.29+.76*$e)/k,(3.98-1.62*$e)/u.aspect),qe=ud.lerp,Je=qe(K?Math.max(3.52/k,3.93/u.aspect):Ae,Math.max(.76/k,1.34/u.aspect),se),vt=K?Xp(u.aspect,k):Math.max(3.71/k,(u.aspect<1?5.22:4.69)/u.aspect),gt=qe(vt,Je,Se),Qe=qe(gt,Math.max(3.56/k,3.93/u.aspect),Qt?0:ut)/(2*Math.tan(u.fov*Math.PI/360));if(!Qt&&(Rt||ut)){if(lt>0){let Mt=qp(tt,lt);tt=Mt.zoom,Ue*=Mt.pan,rt*=Mt.pan}let Ft=(Mt,yn)=>Mt+Zi(yn-Mt)*(Rt||ut);Ge=Ft(Ge,ut?-.61:0),He=Ft(He,ut?.67:0),tt=qe(tt,ut?1.05:Me.zoom,Rt||ut),Ue=qe(Ue,ut?0:Me.panX,Rt||ut),rt=qe(rt,ut?0:Me.panY,Rt||ut)}if(fe>0){let Ft=ct(Me.t/7);Ge=qe(Ge,-1.29+.29*Ft,fe),He=qe(He,1.351-.125*Ft,fe)}if(ut>0){let Ft=Math.sin(Math.PI*ut);tt*=1-.23*Ft,rt+=innerHeight*.085*Ft*Math.min(1,u.aspect)}Me?.anchor&&(He=Zi(He)*(1-ct((lt-.065)/.31)),Ge=Zi(Ge)*(1-ct((lt-.08)/.41)));let Et=Math.sin(Ge),je=Math.cos(Ge),Ut=Math.cos(He),at=Math.sin(He),Zt=new U(0,-.061,.12+.47*X),Jn=ce.head||0,Fn=ze==="knot"||ze==="screws"?0:ze==="staples"?-.68:ze==="japanese"?-.428:-.535;Zt.lerp(new U(-.039-.923*se+.158*Jn,-.048*(1-se)+Fn*(se-Jn)+1.342*Jn,.087),Se),Qt||Zt.lerp(new U(-.061,-.048,.087),ut).multiplyScalar(1-Rt),fe>0&&Zt.lerp(new U(-.992,-.82+1.09*ct(Me.t/7.9),.087),fe);let Di=.81+.18*ct((Me?.t||0)/7.9),Vt=S?g.scale:x.scale;ft.value.copy(Vt),Zt.multiply(Vt),S&&(Zt.z+=g.position.z,ze==="knot"&&(Zt.z+=.041*i.x*(se-Jn)));let an=Qe;if(Math.min(i.x,i.y)<.99){let Ft=qe(2.12,1.08,Se)*i.x,Mt=1.46*i.y,yn=0;for(let bi of[-Ft,Ft])for(let ns of[-Mt,Mt])for(let wi of[-.11*i.x,.12*i.x]){let is=Math.abs(bi*je+ns*Et),Li=Math.abs((-bi*Et+ns*je)*Ut+at*wi);yn=Math.max(yn,(Et*bi-je*ns)*at+Ut*wi+Math.max(is/(u.aspect*.89),Li/Math.min(.86,k))/Math.tan(u.fov*Math.PI/360))}let Ls=Math.max(2.55,yn),ts=ct((1-Math.min(i.x,i.y))/.38);an=qe(Qe,qe(Ls,Qe*Math.max(.47,i.x),se),ts)}let zt=qe(qe(an,36,Rt),Math.max(Di,.49/u.aspect)*Math.max(.47,i.x),fe);Oe&&(Oe.visible=Re&&zt/tt<2.8),u.up.set(-Et*Ut,je*Ut,at),u.position.set(Et*at*zt,-je*at*zt,Ut*zt).add(Zt),u.lookAt(Zt),u.zoom=tt/(1+Ve.extension*.52*(1-Se)*(1-Rt));let ln=be?a.domElement.width:innerWidth,en=be?a.domElement.height:innerHeight;if(u.setViewOffset(ln,en,-Ue*ln/innerWidth,-rt*en/innerHeight-(K&&!ee?18:0),ln,en),L.rig){let Ft=L.rig;u.clearViewOffset(),u.position.fromArray(Ft.p),u.up.fromArray(nf(Ft).up),u.lookAt(...Ft.t),u.near=.035,u.zoom=Lp(Ft,u.fov,u.aspect),et=Ft}else if(u.near=.24,L.measure){let Ft=u.position.toArray(),Mt=Zt.toArray(),yn=new U(1,0,0).applyQuaternion(u.quaternion),Ls=nf({p:Ft,t:Mt,r:0}),ts=Math.atan2(yn.dot(new U(...Ls.up)),yn.dot(new U(...Ls.right)))*180/Math.PI;et=Wa({p:Ft,t:Mt,r:ts,aspect:u.aspect,f:12*u.zoom/Math.tan(u.fov*Math.PI/360)})}let Mi=L.rig?new U(...L.rig.t):Zt;if(L.optics?.lock){let{fx:Ft,fy:Mt}=L.optics;if(Mi=new U((Ft/100-.5)*(S?2:4)*i.x,(.5-Mt/100)*2.8*i.y,(S?.18:.12)*i.x),!S&&!lt){let yn=m.group.getObjectByName(Ft<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:Ls,position:ts}=yn.geometry.attributes,bi=1/0,ns=0,wi=Ft<50?Ft/50:Ft/50-1,is=1-Mt/100;for(let Li=0;Li<Ls.count;Li++){let Ba=(Ls.getX(Li)-wi)**2+(Ls.getY(Li)-is)**2;Ba<bi&&(bi=Ba,ns=Li)}Mi.fromBufferAttribute(ts,ns),yn.localToWorld(Mi)}u.clearViewOffset(),u.lookAt(Mi)}u.updateProjectionMatrix(),ne.visible=!K&&Ut>=0,l(c,u,Mi,L)}};return ve.resize(),ve}function Z0(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,l=1){if(!i||!s[o]||n.state!=="running")return;let[c,u,h,f]=s[o],d=n.currentTime,m=n.createGain(),x=n.createStereoPanner(),g=n.createBiquadFilter(),p=n.createBufferSource();g.type="bandpass",g.Q.value=o==="seam"?2.9:.82,g.frequency.setValueAtTime(u,d),g.frequency.exponentialRampToValueAtTime(h,d+c),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(f*l,d+_),m.gain.exponentialRampToValueAtTime(1e-4,d+c),p.buffer=e,p.connect(g).connect(m).connect(x).connect(t),p.start(d,Math.random()*.73,c),o==="shut"||o==="land"){let y=n.createOscillator(),v=n.createGain();y.frequency.setValueAtTime(o==="shut"?123:272,d),y.frequency.exponentialRampToValueAtTime(65,d+.123),v.gain.setValueAtTime((o==="shut"?.14:.022)*l,d),v.gain.exponentialRampToValueAtTime(1e-4,d+.22),y.connect(v).connect(x),y.start(d),y.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function Pw(n,e=Fs,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:l}=mc(o,e);a*l>i?r=o-1:s=o}return s}function Ah(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var Dw=()=>new Promise(n=>setTimeout(n,0));async function J0({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=Fs}){let l=Vs(n,!1,t),c=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=Pw(n,a,u),f=0,d=0,m=performance.now(),x,g=()=>!x&&r();async function p(){performance.now()-m>20&&(m=performance.now(),await Dw())}async function _(){for(;g()&&d<l.length;){let v=l[d++],T=new Map;for(let E of v){let A=pr(t,E);T.has(A.ix)||T.set(A.ix,[]),T.get(A.ix).push({...A,p:E})}await Promise.all([...T].map(async([E,A])=>{let P;try{if({canvas:P}=await e.render(E,A[0].pair?h*2:h),!g())return;for(let{p:w,pair:M,right:R}of A)c[w-1]=i(P,M,R,h)}catch(w){x=w}finally{Ah(P)}})),g()&&o(++f,l.length),await p()}}let y=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,l.length)},_)),x)throw x;if(!g())return;if(s?.vellum?.length){let v=c.slice();try{for(let T of s.vellum){if(!g())return;let E=await ka(T,h,{split:t,total:n},s,v);try{c[T-1]=Lo(v[T-1],E,s)}finally{Object.values(E).forEach(Ah)}await p()}}finally{for(let T of s.vellum)c[T-1]!==v[T-1]&&Ah(v[T-1])}}return g()?(y=!0,{rows:l,images:c}):void 0}finally{e.releaseThumbs?.(),y||c.forEach(Ah)}}function Lw(n,e,t,i){let r=new AudioBuffer({sampleRate:48e3,length:48e3,numberOfChannels:2}),o=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],a=[r.getChannelData(0),r.getChannelData(1)],l=t+312,c=0;for(let u=0;u<48e3;u+=240){let h=t+u/48e3,{scene:f,index:d,progress:m}=xc(e.scenes,n.times,h),x=Hr(f.tracks.sound,m,!1),g=f.kind==="turn",p=["wave","archive","layers","gravity","fan","gallery","explode","tunnel","custom"].includes(f.kind);for(let _=u;_<u+240;_++){let y=t+_/48e3,v=y-n.times[d]-(g?.5*f.seconds-.1:0),T=e.fx&&v>=0?Math.exp(-v*(p?6:15))*Math.min(1,v*42):0;l=Math.imul(l,1664525)+1013904223>>>0;let E=l/2147483648-1;c+=.44*(E-c);let A=T*((E-c)*(g?.16:.07)+(f.kind==="close"?.12*Math.sin(v*410):0)),P=o?Math.floor(y*i.sampleRate)%i.length:0;for(let w=0;w<2;w++)a[w][_]=Math.min(1,Math.max(-1,x*(A+(o?o[w][P]*e.volume/100:0))))}}return r}async function $0(n,{size:e,sound:t},i,s,r,o,a,l,c){let{Output:u,Mp4OutputFormat:h,BufferTarget:f,CanvasSource:d,AudioBufferSource:m,canEncodeVideo:x,canEncodeAudio:g}=n;if(!["1280x720","1920x1080","1080x1920","3840x2160","2160x3840"].includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[p,_]=e.split("x").map(Number),y=24,v=p*_>3e6?3e7:85e5;if(!window.VideoEncoder||!await x("avc",{width:p,height:_,bitrate:v}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 H.264 \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(v*s.duration/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let T=t&&(r.media.music||r.fx);if(T&&(!window.AudioEncoder||!await g("aac",{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 AAC. \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let E;if(T&&r.media.music){let N=await fetch(o(r.media.music));if(!N.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");E=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await N.arrayBuffer())}c();let A=document.createElement("canvas");A.width=p,A.height=_;let P=A.getContext("2d",{alpha:!1}),w=new u({format:new h,target:new f}),M=new d(A,{codec:"avc",bitrate:v,keyFrameInterval:2}),R=T?new m({codec:"aac",bitrate:128e3}):null;w.addVideoTrack(M,{frameRate:y}),R&&w.addAudioTrack(R),await w.start();try{let N=s.duration*y;for(let G=0;G<N;G++)c(),R&&G%y===0&&await R.add(Lw(s,r,G/y,E)),await a(G/y,p,_,$=>{P.globalAlpha=1,P.fillStyle="#000",P.fillRect(0,0,p,_),P.globalAlpha=$,P.drawImage(i,0,0,p,_)}),await M.add(G/y,1/y),G%4===0&&(l({progress:Math.floor(G*100/N)}),await new Promise($=>setTimeout($,0)));return c(),await w.finalize(),new Blob([w.target.buffer],{type:"video/mp4"})}catch(N){try{await w.cancel()}catch{}throw N}finally{A.width=A.height=1}}var ql=n=>[...Object.keys(_s),"fan","archive","wave","tunnel"].includes(n.kind),Uw=n=>["cover","spine","end","back"].includes(n),Fw={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]};function K0(n,e){let[t,i,s]=Fw[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=ct(e),a=o-.5,l=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*l,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function Nw(n,e,t,i){let{index:s,scene:r,progress:o}=xc(e,t,i),a=Hr(r.tracks?.book,o),l=Hr(r.tracks?.camera,o),c=Hr(r.tracks?.light,o,!1),u=Hr(r.tracks?.sound,o,!1),h=e[s-1],f=e[s+1],d=r.kind,m=Math.min(.68,r.seconds*.24),x=K0(r,l);if(r.join==="glide"&&h){let M=K0(h,1),R=ct(o*r.seconds/Math.min(r.seconds*.42,1.45));for(let N of Object.keys(x)){let G=x[N]-M[N];x[N]=M[N]+(N==="yaw"||N==="tilt"?Zi(G):G)*R}}let g=r.join==="fade"?ct(o*r.seconds/m):1,p=f?.join==="fade"?ct((1-o)*r.seconds/m):1,_={seam:+(d==="end"||d==="spine"),head:+(d==="end"),top:+(d==="back")},y=d==="open"?1-ct((a-.11)/.78):d==="close"?ct((a-.11)/.78):0,v=null,T=n.pages[r.page],E=T.first,A=E,P=null;if(d==="turn"&&n.rows.length>1){let M=h?n.pages[h.page].number>T.number:!1,R=T.number===1?-1:T.number===n.rows.length?1:M?-1:1;A=n.rows[T.number-1-R][0];let N=Math.min(.97,2.4/(r.speed/100)/r.seconds);P=ct((a-.5)/N+.5)}if(ql(r)){let M=d==="fan",R=d==="archive"||M,N=d==="tunnel",G={sequence:n,paired:!0,level:+R,glass:0,fan:+M,ring:0,spread:.59,crease:.08,pitch:.23,fanAt:T.number,ringAt:T.number,marks:new Map,hover:0,selected:E},$=Object.hasOwn(_s,d);v={t:i,clock:i+(a-o)*r.seconds,expanded:1,weights:[+R,+N,+(!N&&!R&&!$),...Object.keys(_s).map(W=>+(W===d))],travel:a*7.8,zoom:x.zoom,panX:0,panY:0,rx:x.tilt,ry:x.yaw,desk:G,pointed:0,page:E,anchor:0}}let w=Dp(r.keys,l);return{index:s,s:r,lightGain:c,volume:u,rig:w,pose:x,view:_,closed:Uw(d),binding:d==="open"||d==="close"?{shut:y,seam:0}:null,frame:v,opacity:Math.min(g,p),target:E,source:A,turn:P}}function Ud(n,e){let t=kp(n);return{times:t,duration:t.at(-1),evaluate:i=>Nw(e,n,t,i)}}var Aa=Fs,ri=new Map,J=n=>document.getElementById(n),Zn=n=>Array.from(document.querySelectorAll(n)),bt=(n,e)=>J(n).onclick=e,Ow={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function oc(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ow[n]+'"/></svg>'}Zn("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",oc(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var sx=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function Bw(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await sx("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var nt,Fh=()=>{},zn=(n,e,t)=>Math.min(t,Math.max(e,n)),jl=(n,e,t)=>n+(e-n)*t,zw=()=>innerWidth<680&&innerHeight>innerWidth,xt=null,dt="studio",Ht=1,Ea=null,sn=!1,Gt=1,yt=1,ar=zw(),Pt=1,Rn=0,In=0,Ln=.31,Un=.54,_t=!0,gi=!1,ec=!1,Rh=0,Tt=null,Nr="RB",sr=!0,Vi=0,Yt=!1,j0,Q0,tc=new Map,Dn=new Map,ba=n=>tc.get(n)||{amount:0,upper:!1},on=()=>dt==="studio"||dt==="orbit"||dt==="spine",Ih=()=>dt==="read"&&ar,pn=n=>mr(sn,n),$t=n=>ys(sn,n),rn=n=>n>=1&&n<=Gt,Wi=n=>rn(n)?Ih()?[n]:[$t(pn(n)),$t(pn(n)+1)]:[],Hd={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},Qi=!1,Hi=!1,Or="spread",Jl=null,ai=()=>dt==="orbit"&&(Or==="case"||Or==="seam");function Eo(n){sr=!!n,Jl=n?{yaw:Ln,tilt:Un,ms:0}:null,J("circle").classList.toggle("on",sr),J("circle").setAttribute("aria-pressed",String(sr)),J("circle").title=sr?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function kr(n,e=!1){let t=ai(),i=Sn?.binding||{shut:+t,seam:t?ps.seam:0,panX:Rn,panY:In,yaw:Ln,tilt:Un,zoom:Pt};Or=n,Eo(!1),Sn=null,Hi=!1,Oa();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...Hd.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(Do("[data-flight]","flight",n),e&&!ms&&i.shut!==+ai()){let o={...r,shut:+ai(),seam:s.seam||0};Sn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!ms?Sn={ms:0,duration:660,from:{...ps,panX:Rn,panY:In,yaw:r.yaw-Zi(r.yaw-Ln),tilt:r.tilt-Zi(r.tilt-Un),zoom:Pt},to:r}:(ai()&&(ps={...s}),{yaw:Ln,tilt:Un,panX:Rn,panY:In,zoom:Pt}=r,J("zoom").textContent=Math.round(100*Pt)+"%");_t=!0}var ms=matchMedia("(prefers-reduced-motion: reduce)").matches,mt=Yp(ms),H=Qp(ms),vn=Z0(),de=null,zi=null,Dr=null,ya=0,Br=null,Ri=[0,0,0],Co={rx:0,ry:0,panX:0,panY:0,zoom:1},qt={...Co},Lr=null,Gi=null,Mo=0;function ac(n){Gi={from:{...qt},to:n,ms:0},rx(ms?380:0)}function rx(n){if(!Gi)return;let{from:e,to:t}=Gi,i=ct((Gi.ms+=n)/380);for(let s in qt)qt[s]=jl(e[s],t[s],i);i===1&&(Gi=null),J("zoom").textContent=Math.round(100*qt.zoom)+"%",_t=!0}var cn=mt.tick(0),Ii=null,xi=null,Ca=null,nc=0,ir=null;function Da(){nc&&(_t=!0),ir=null,nc=0}var Pi=()=>!!xi||mt.active,Ps=()=>Pi()||mt.finale;function Nh(){Gi=null,Object.assign(qt,Co),J("zoom").textContent="100%",_t=!0}function kw(){if(!H.active||!H.close||Gi)return;let n=H.sequence.pages[H.close].side;G0(qt,innerWidth,innerHeight,n,n?H.crease:0,H.browsing,document.body.classList.contains("clean"))}function ox(n,e=innerWidth/2,t=innerHeight/2){Gi=null;let i=zn(n,.42,7),s=i/qt.zoom;qt.panX=qt.panX*s+(e-innerWidth/2)*(1-s),qt.panY=qt.panY*s+(t-innerHeight/2)*(1-s),qt.zoom=i,J("zoom").textContent=Math.round(100*i)+"%",_t=!0}function To(){let n=Pi(),e=mt.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),J("formations").hidden=!n,J("showplay").hidden=!n||H.active||!!Br,La(),J("motion").disabled=!!xi||mt.goal!=="out",xi?J("motion").textContent=(Ii?.count||0)+" / "+(Ii?.length||Vs(Gt,!1,sn).length):J("motion").innerHTML=oc(mt.moving?"pause":"play")+(mt.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=xi||(H.active?H.layout:mt.target);J("spatial").value=ei.slice(3).includes(t)?t:"",Do("[data-form]","form",t==="glass"?"table":t),n||(J("zoom").textContent=Math.round(100*Pt)+"%"),J("stage").style.opacity=cn.dark?String(1-cn.dark):"",_t=!0}function Gd(n=!1){Ca=null,Da(),de&&Io(),Lr=Gi=null,Ro(),H.reset(),zi=null,ya=0,Dr=null,Br=null,Fa(!1),xi=null,mt.reset(),cn=mt.tick(0),n&&(Ii=null,xt?.unmount()),To()}function ax(){if(Ii)return Ii.ready;let n=Ii={count:0,length:Vs(Gt,!1,sn).length};return n.ready=J0({total:Gt,source:Ea,split:sn,fit:sc,ratio:Aa,settings:nt.settings,current:()=>Ii===n,progress:(e,t)=>{n.count=e,xi&&(J("motion").textContent=e+" / "+t),de?.loading&&(J("time40").textContent=e+" / "+t)}}).then(e=>!e||Ii!==n?!1:(n.sequence=bc(e.rows),xt.mount(e.rows,e.images,Array.from({length:Gt+1},(t,i)=>jp(i,Gt,sn))),!0)).catch(e=>(Ii===n&&(Ii=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function Wd(n=!1){return!xt||!on()||Yt||Tt||jn.active()?!1:(gi&&or.resume(),xs(!1),sp(),vs("tweak"),vs("help"),dt!=="orbit"&&fc("orbit"),Xh(),Eo(!1),ai()&&kr("spread",n),rr(""),Hi=!1,Oa(),!0)}async function Ds(n=mt.target,e=null){if(de||H.active&&n===H.layout||!H.active&&!xi&&mt.goal==="out"&&n===mt.target||(Ro(),!Wd(!0)))return;Ca=null,Da();let t=Ao();H.leave(),zi=null,Br=Lr=null,xi=n,mt.active?ac(e?.view||Co):Nh(),To();let i=await ax();xi!==n||dt!=="orbit"||(xi=null,i?(H.sequence=Ii.sequence,qa(n)?(H.enter(n,t,Gt),Ua(H.selected),rr(Mc(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),mt.show("archive")):(mt.show(n,e),rr((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Sn?.binding?Sn.release=!0:vn.play("sweep",-.18)):_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),cn=mt.tick(0),To(),mn(!0))}function lr(n=!1){de||!Ps()&&!n||(Ro(),Wd()&&(Da(),Ca=null,H.active&&(H.selected===hr(yt)&&(Br={...H,marks:new Map([...H.marks].map(([e,t])=>[e,{...t}]))}),H.leave(),zi=null,Lr=null),(qt.zoom!==1||qt.panX||qt.panY||Gi)&&ac({...Co,rx:qt.rx,ry:qt.ry}),xi=null,mt.gather(n),mt.active||(Br=null,H.reset()),vn.play(mt.active?"sweep":"seam",.24),cn=mt.tick(0),To(),mn(!0)))}function Oh(n=!1){H.active||H.selected&&mt.goal==="out"&&!xi?zh(n):lr(n)}function Xd(){Oh(mt.goal!=="closed")}function Vw(){xi||mt.goal==="out"?Oh():Ds()}function qd(n){let e=ei.indexOf(xi||mt.target);Ds(ei[(e+n+ei.length)%ei.length])}function Hw(n){if(rx(n),kw(),Sn?.binding)return;if(ir&&mt.goal==="out"&&!H.active&&!oi&&cn.expanded===1&&(ir.ms+=n,ir.ms>=42)){ir.ms=0;let s=hr(xt.leafAt(ir.x,ir.y)?.page||0);nc!==s&&(nc=s,_t=!0),Bn.style.cursor=s?"pointer":"grab"}if(H.step(n)&&(_t=!0),oi?.seeking||H.active&&cn.expanded===1&&cn.weights[0]===1||!mt.running)return;let e=mt.active,t=mt.finale,i=cn.shut;cn=mt.tick(n),!mt.active&&e&&(Br=null,H.reset()),i<.96&&cn.shut>=.96&&vn.play("shut"),J("stage").style.opacity=cn.dark?String(1-cn.dark):"",(e!==mt.active||t!==mt.finale)&&To(),_t=!0}function ex(n){if($l()){if(mt.goal==="closed"){lr();return}ds(n)}}function $l(){return!de&&!yi&&J("thumbs").hidden&&!J("linkSheet").open&&!document.hidden}bt("scatter",()=>Ds());bt("gather",()=>Oh());bt("backForm",()=>qd(-1));bt("nextForm",()=>qd(1));bt("curtain",Xd);bt("motion",()=>{gi&&or.resume(),mt.pause(),To()});var Yd;addEventListener("pointermove",n=>{Yd={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>Yd=null);J("spatial").onchange=n=>Ds(n.target.value);Zn("[data-form]").forEach(n=>n.onclick=()=>Ds(n.dataset.form));var hr=n=>H.sequence?.pages[n]?.first??n,Ao=()=>H.selected&&(H.active||mt.goal==="out"&&!de)?H.selected:yt,Bh=()=>H.active&&cn.expanded===1&&cn.weights[0]===1&&H.level>.96;function Ro(){Mo&&Mo===Vi&&(Vi++,Yt=!1),Mo=0}function La(){let n=H.active,e=H.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",H.browsing),document.body.classList.toggle("glassDesk",n&&H.lit),J("shapeTune").hidden=J("browseScrub").hidden=!H.browsing,J("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=H.sequence.pages[e];if(H.browsing){let a=H.layout==="ring";J("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",es("shapeAmount",Math.round((a?H.incline:H.aperture)*100)),J("browseScrub").max=H.count,es("browseScrub",t),J("browseScrub").disabled=H.count===1,J("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+H.count)}J("tidy").title=H.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",J("lightBox").classList.toggle("on",H.lit),J("lightBox").setAttribute("aria-pressed",String(H.lit)),J("examine").textContent=(H.close?"\u2212 ":"+ ")+i,J("examine").title=(H.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,J("leafPrev").disabled=H.count<2||t<=1&&H.layout!=="ring",J("leafNext").disabled=H.count<2||t>=H.count&&H.layout!=="ring";let r=J("turnLeaf"),o=!!s&&H.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),J("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])J(a).setAttribute("aria-label",J(a).title);_t=!0}var tx;function Ua(n){!rn(n)||!H.active||(n=hr(n),n!==H.selected&&Ro(),H.select(n),La(),mn(!0),clearTimeout(tx),H.browsing?tx=setTimeout(()=>{H.active&&H.selected===n&&!Yt&&nx(n)},85):nx(n))}function nx(n){let e=i=>H.sequence.rows[H.sequence.pages[i].number-1],t=new Set([1,...e(n),...Wi(yt),...Wi(Is(1)),...Wi(Is(-1))]);for(let[i,s]of H.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of Dn.keys())t.has(i)||Vh(i);Promise.all(e(n).map(i=>gs(i))).then(()=>{_t=!0}).catch(()=>{H.active&&H.selected===n&&_i("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Cs(n=H.selected){if(!H.active)return;rr(""),n=hr(n),Ro();let e=H.close===n;if(e&&Ca){let t=Ca;Ds(t.key,t);return}!e&&n!==H.selected&&Ua(n),H.close||(Lr={...qt}),H.close=e?0:n,H.held=H.hover=0,ac(e&&Lr?Lr:Co),e&&(Lr=null),La(),vn.play(e?"land":"lift")}function lx(){!H.active||!H.sequence.pages[H.selected].side||(Ro(),H.flip(),La(),mn(!0),vn.play("fold",.22))}async function zh(n=!1){if(!H.selected||Yt||mt.goal!=="out")return;let e=Ao(),t=Mo=++Vi;Yt=!0,wo++;try{let i=new Set(Wi(e).filter(rn)),s=pn(e);for(let r of[s,s+1])if(ba($t(r)).amount)for(let o of[1,2])i.add($t(r+(r===s?-o:o)));if(await Promise.all([...i].map(gs)),t!==Vi||Ao()!==e||mt.goal!=="out")return;(e!==yt||Math.cos(Un)<0)&&kr("spread"),yt=e,Mo=0,Yt=!1,uc(),lr(n)}catch{t===Vi&&_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{Mo===t&&(Mo=0),t===Vi&&(Yt=!1)}}function cx(n,e){if(!Bh()||H.close||Yt||Gi)return null;let t=xt.leafAt(n,e);if(!t)return null;if(H.browsing)return hx(n,e,t.page);Ua(t.page);let i=hr(t.page),s=H.leaf(i);return H.held=i,vn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*qt.zoom/15.96,cx:t.x,cy:t.y}}function ux(n,e,t){if(n.browse){Gw(n,e,t);return}let i=H.leaf(n.p),s=zn(e-n.x,12-n.cx,innerWidth-12-n.cx),r=zn(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,_t=!0}function ic(){H.held&&vn.play("land",0,.52),zi=null,H.preview=null,H.held=H.scrubbing=0,_t=!0}function hx(n,e,t=0){return H.hover=0,t=hr(t),{browse:!0,x:n,y:e,p:t||H.selected,hit:t,origin:H.index,pitch:zn(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function Gw(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=H.count;H.scrubbing=H.layout==="ring"?((r-1)%o+o)%o+1:zn(r,1,o),Rs(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,Bn.style.cursor="grabbing",_t=!0}else if(n.axis==="y"){!H.close&&n.hit&&H.selected!==n.hit&&Ua(n.hit);let r=zn(innerHeight*.155,72,148);H.preview=zn((H.close?1:0)-s/r,0,1),H.held=s<-8&&!H.close?H.selected:0,_t=!0}}function Ww(n,e,t){let i=n.leaf;if(H.preview=null,H.scrubbing=H.hover=H.held=0,t){Rs(i.origin);return}if(!n.moved)H.close||i.hit===H.selected?Cs():i.hit&&Ua(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?zn(s*76/i.pitch,-3,3):0;Rs(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(H.close?s>32:s<-32)&&Cs()}_t=!0}async function Xw(n){if(!rn(n)||H.active||mt.goal!=="out"||de)return;let e={key:mt.target,clock:cn.clock,travel:cn.travel,moving:mt.moving,view:{...qt}};H.select(n),await Ds("fan"),H.active&&H.layout==="fan"&&H.selected===hr(n)&&!H.close&&(Ca=e,Cs(n))}function Rs(n){if(!H.active)return;let e=Jp(n,H.count,H.layout==="ring");e!==H.index&&Ua(H.sequence.rows[e-1][0])}bt("leafNext",()=>Rs(H.index+1));bt("leafPrev",()=>Rs(H.index-1));J("browseScrub").oninput=()=>Rs(Po("browseScrub"));J("shapeAmount").oninput=()=>{let n=Kn("shapeAmount");H.layout==="ring"?H.incline=n:H.aperture=n,es("shapeAmount"),_t=!0};bt("lightBox",()=>{H.lit=!H.lit,La(),mn(!0)});bt("examine",()=>Cs());bt("turnLeaf",lx);bt("toSpread",()=>zh());bt("tidy",()=>{Ro(),Lr=null,ac(Co),H.browsing?(H.close=H.hover=H.held=0,H.folded=!1,H.layout==="ring"?H.incline=.6:H.aperture=.68):H.clear(),La(),mn(!0)});bt("fpTable",()=>Yn({mode:"orbit",page:jn.page,angle:"table",look:Ht}));function Fa(n){J("lightMenu").hidden=!n,J("rigs").setAttribute("aria-expanded",String(n))}bt("rigs",()=>Fa(J("lightMenu").hidden));Zn("[data-set]").forEach(n=>n.onclick=()=>{zr(+n.dataset.set,!1),Fa(!1),mn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Fa(!1)});function fx(){for(let n of Zn(".sound"))n.innerHTML=oc(vn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(vn.active)),n.title=(vn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await vn.toggle(),fx(),lc(!0)}catch{_i("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}fx();var Ur;async function qw(n){if(Ur||!nt.preview)return;let e=Ur={cancel:!1},t=s=>parent.postMessage({type:"sdvig-export",...s},location.origin),i=!1;try{if(!nt.settings.design.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");window.SdvigCodec||await sx("viewer/encoder.js"),await Bd("cue",0);let s=de;if(!xt||!s?.custom)throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E 3D-\u043F\u043E\u043A\u0430\u0437 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.");let r=()=>{if(e.cancel||de!==s)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!xt)throw Error("\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u043E\u0439 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E.")},o=async()=>{let l=performance.now();for(;s.loading;)if(await new Promise(c=>setTimeout(c,30)),r(),performance.now()-l>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.")};await o(),r(),await xt.ready(Ht);let a=await $0(window.SdvigCodec,n,xt.canvas,s.custom,nt.settings.design,nt.artwork,async(l,c,u,h)=>{r(),i||(xt.output(c,u),i=!0),s.paused=!0,Ra(l),await o(),r(),xt.step(1e3/24),px(),h(s.shot.opacity)},t,r);t({blob:a})}catch(s){t({error:s.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0432\u0438\u0434\u0435\u043E."})}finally{i&&xt?.output(),Ur=null,de&&Io(),_t=!0}}function dx(){nt?.preview&&window.parent.postMessage({type:"sdvig-take",live:{playing:!!de,paused:!!de?.paused,ended:!!de&&de.t>=de.duration,index:de?.shot?.index||0}},location.origin)}function lc(n=!1){let e=de;if(!e?.custom)return;let t=nt.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!vn.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{de===e&&vn.active&&!e.paused&&_i("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>lc(!0));async function Bd(n,e=0){if(n==="stop"){de&&bo();return}if(n==="pause"){de&&J("pause40").click();return}de&&Io(),(dt!=="orbit"||!xt||jn.active())&&await Yn({mode:"orbit",page:yt,look:Ht,angle:"spread"},!0),xt&&await kh(e,n==="cue")}function Ch(n){let e=new Set([1,...ks(n.source,Gt,sn),...ks(n.target,Gt,sn)]);for(let t of[...e]){if(!ri.get(t))continue;let s=pn(t),r=$t(s)===t,o=$t(s+(r?-2:3));rn(o)&&e.add(o)}return[...e]}function Ra(n,e=!1){let t=de;if(t.editing){let h=t.custom.times[t.editing.index+1]-1e-5;n>=h&&(t.paused=!0,n=h)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?Ch(i):[];if(s&&o.some(h=>!Dn.get(h)?.map)){let h=++t.request;t.loading=!0,Fr(),Promise.all(o.map(gs)).then(()=>{de!==t||h!==t.request||(t.loading=!1,Ra(n,!1),Fr())}).catch(()=>{de===t&&(bo(),_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,source:l,target:c,turn:u}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*nt.settings.design.volume/100)),s){xt.light(a.light,1.05),yt=c;let h=t.custom.times[i.index+1],f=new Set([...o,...Ch({source:t.before.page,target:t.before.page})]),d=h<t.duration?Ch(t.custom.evaluate(h)):[];for(let m of d)f.add(m);for(let m of Dn.keys())f.has(m)||Vh(m);for(let m of d)gs(m).catch(()=>{});e&&nt.settings.design.fx&&vn.play(ql(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),Cn(),Fh(c)}if(u!=null){let h=Math.min(pn(l),pn(c)),f=Math.max(pn(l),pn(c)),d=c>l?1:-1;u<=0?(yt=l,Cn()):u>=1?(yt=c,Cn()):(yt=l,Cn({front:h+1,back:f,left:h,right:f+1,dir:d,pos:d===1?u:1-u,progress:u,target:c,grip:.18})),e&&nt.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&vn.play("lift",d*.48,i.volume)}J("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?Fr():es("clock40",n),(!e||s)&&lc(!0),_t=!0}function px(){let{pose:n,frame:e,view:t,closed:i,binding:s,s:r,rig:o,index:a}=de.shot,l=de.editing;if(xt.render({optics:r,lightGain:de.shot.lightGain,time:de.t,index:a,rig:l?.manual??o,measure:!!l,background:r.background,yaw:n.yaw,tilt:n.tilt,panX:n.x*innerWidth,panY:n.y*innerHeight,zoom:n.zoom,wind:[0,0,0],open:Kn("open"),orbit:!0,spine:i,bindingTravel:s,view:t,show:e?{...e,hd:Sa,panX:n.x*innerWidth,panY:n.y*innerHeight,flex:Kn("flexLeaf")}:null}),l&&(!l.reply||!de.paused||l.report)){let c=(de.t-de.custom.times[a])/r.seconds;window.parent.postMessage({type:"sdvig-rig",index:a,at:c,pose:xt.eye(),paused:de.paused},location.origin),l.reply=!0,l.report=!1}}async function mx(n){if(!nt.preview||!Number.isInteger(n?.index)||!nt.settings.design.scenes[n.index])return;if(n.action==="start"){de&&Io(),(dt!=="orbit"||!xt||jn.active())&&await Yn({mode:"orbit",page:yt,look:Ht,angle:"spread"},!0),xt&&await kh(n.index,!0,{index:n.index,at:n.at||0});return}let e=de?.editing;if(!e||e.index!==n.index||de.loading)return;if(n.action==="hand"){de.paused||(de.paused=!0,Fr()),e.manual=Wa(n.pose),_t=!0;return}e.manual=null,e.report=!0;let{times:t}=de.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(de.t>=s-1e-4&&Ra(i),de.paused=!de.paused,Fr(),_t=!0):(de.paused=!0,Ra(i+zn(n.at,0,1)*(s-i)))}function Fr(){J("clock40").max=de.duration,de.editing&&(de.editing.report=!0,J("direct").hidden=!0),dx(),lc(),J("pause40").innerHTML=oc(de.paused?"play":"pause"),J("pause40").title=de.t===de.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":de.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",J("pause40").setAttribute("aria-label",J("pause40").title),J("direct").classList.toggle("retain",de.paused||de.loading);let n=e=>de.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");J("time40").textContent=(de.loading?"\u2026":n(de.t))+" / "+n(de.duration),es("clock40",de.t)}var zd;function gx(){de&&(J("direct").classList.add("awake"),clearTimeout(zd),zd=setTimeout(()=>J("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",gx);window.addEventListener("pointerdown",gx);function Io(){clearTimeout(zd),J("direct").classList.remove("awake");let n=de.before;de.music&&(de.music.pause(),de.music.removeAttribute("src"),de.music.load()),de.custom&&(yt=n.page,Cn(),Hh()),de=null,Gh(),dx(),J("direct").hidden=!0,document.body.classList.remove("screening"),n&&dt==="orbit"&&(kr(n.angleKey),{yaw:Ln,tilt:Un,zoom:Pt,panX:Rn,panY:In,view:ps,rotateMode:Hi}=n,Eo(n.flight),Oa(),J("zoom").textContent=Math.round(100*Pt)+"%"),J("stage").style.opacity="",xt?.light(Ht,Kn("exposure")),_t=!0}async function kh(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:yt,angleKey:Or,yaw:Ln,tilt:Un,zoom:Pt,panX:Rn,panY:In,view:{...ps},flight:sr,rotateMode:Hi};if(de||!Wd())return;document.body.classList.contains("clean")&&ur(),Gd(),kr("spread"),Nh();let s=nt.settings.design,r=s.scenes.length?Ud(s.scenes,bc(Vs(Gt,!1,sn))):null;++wo;let o=de={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let l=o.music=new Audio(nt.artwork(s.media.music));l.loop=!0,l.onloadedmetadata=()=>{de===o&&lc(!0)}}document.body.classList.add("screening"),J("direct").hidden=!1,Fr(),J("stage").style.opacity="0",mn(!0);let a=r&&!(t?ql(s.scenes[n]):s.scenes.some(ql))||await ax();if(de===o){if(!a){Io(),mn(!0),_i("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let l=r.times[n]||0;Ia(l+r.evaluate(l).s.seconds*(t?t.at:e?.5:0));return}xt.light(5,1.08),Ia(0),vn.play("seam",-.5)}}function Ia(n,e=!1){if(!de)return;if(de.custom)return Ra(zn(n,0,de.duration),e);let t=de.t,i=de.t=zn(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&vn.play(r,o);de.frame=tm(i,yt,Ii.sequence),J("stage").style.opacity=String(1-de.frame.dark),i===40&&(de.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?Fr():es("clock40",i),_t=!0}function Ph(n){if(!de||de.loading)return;let e=de.custom?.times||em;Ia(n<0?e.filter(t=>t<de.t-.2).at(-1)||0:e.find(t=>t>de.t+.01)??de.duration)}function bo(){de&&(Io(),To(),mn(!0),J("play40").focus())}bt("play40",kh);bt("exit40",bo);bt("pause40",()=>{!de||de.loading||(de.t>=de.duration&&Ia(0),de.paused=!de.paused,Fr())});bt("prevCue",()=>Ph(-1));bt("nextCue",()=>Ph(1));J("clock40").oninput=()=>{de&&!de.loading&&Ia(Po("clock40"))};var ps={...Hd.case},vi="case",Sn=null;function Zd(n,e=!0){vi=n,jd();let t={head:0,...Hd[n]};if(n==="seam"&&["knot","singer","staples"].includes(nt.settings.bindingType)&&(t.zoom=nt.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),Do("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-Ln),Math.cos(t.yaw-Ln));Sn={ms:0,from:{head:0,...ps,yaw:t.yaw-i,tilt:Un,panX:Rn,panY:In,zoom:Pt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Sn=null,ps={...t},Ln=t.yaw,Un=t.tilt,Pt=t.zoom||1,Rn=In=0,J("zoom").textContent=Math.round(Pt*100)+"%";_t=!0}var Is=n=>Ih()?yt+n:Jh(sn,yt,n),Po=n=>Number(J(n).value),Kn=n=>Po(n)/100;function _i(n,e=3100){clearTimeout(j0),J("notice").textContent=n,J("notice").hidden=!1,j0=setTimeout(()=>J("notice").hidden=!0,e)}function rr(n){clearTimeout(Q0),J("caption").textContent=n,Q0=setTimeout(()=>J("caption").textContent="",6200)}function es(n,e){let t=J(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function Do(n,e,t){Zn(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function Jd(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function sc(n,e,t,i=1400){let{w:s,h:r}=mc(i,Aa),o=Jd(s,r),a=o.getContext("2d"),l=n.width/(e?2:1),c=n.height,u=Math.min(s/l,o.height/c);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-l*u:(s-l*u)/2;return a.drawImage(n,e&&t?l:0,0,l,c,h,(o.height-c*u)/2,l*u,c*u),o}function kd(n,e){let t=ri.get(e),i=pn(e),s=$t(i)===e,r=(o,a)=>{o.userData.leaf=t,o.userData.cut=!!t&&t.shape!=="none";let l=o.image;o.image=M0(a,t,s),l!==a&&l!==o.image&&l!==n.print&&(l.width=l.height=1),o.needsUpdate=!0};r(n.map,n.image),n.film&&r(n.map.userData.raw,n.film)}function xx(n,e){let t=s=>{let r=new dn(s);return r.userData.page=e,r.colorSpace=gn,r.anisotropy=Math.min(8,xt.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=nt.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),kd(n,e)}function gs(n){if(!rn(n))return Promise.resolve();if(Dn.has(n))return Dn.get(n).load;let e={};return Dn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=pr(sn,n),r=navigator.deviceMemory<=4||innerWidth<=760&&Gt>50,{canvas:o}=await Ea.render(t,r?i?2048:1440:i?3024:2048);try{if(Dn.get(n)!==e)return;e.image=sc(o,i,s,r?960:1400)}finally{o.width=o.height=1}let a=nt.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await ka(n,e.print.width,{source:Ea,fit:sc,total:Gt,split:sn},a),Dn.get(n)!==e)return;e.film=Jd(e.print.width,e.print.height),e.image=Lo(e.print,e.proofs,nt.settings,void 0,e.film)}return xt&&!e.map&&xx(e,n),e})().catch(t=>{throw Dn.get(n)===e&&Dn.delete(n),t}),e.load}function Vh(n){let e=Dn.get(n);Dn.delete(n),e&&$d(e)}function $d(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function Yw(){Kd();let n=sn?.rows?yt:pn(yt);for(let e of Dn.keys())e!==1&&(e<n-3||e>n+4)&&Vh(e)}var wo=0;async function Hh(){let n=pn(yt),e=++wo;for(let t of[n+2,n+3,n-1,n-2].map($t)){if(e!==wo||Yt||Tt)return;try{await gs(t),e===wo&&!Tt&&on()&&Cn()}catch{}}}var wa=new Map;function Zw(n){let e=Dn.get(n);Dn.delete(n),e?.map&&(wa.has(n)&&$d(wa.get(n)),wa.set(n,e))}function Kd(){for(let n of wa.values())$d(n);wa.clear()}function Sa(n){return Dn.get(n)?.map||wa.get(n)?.map||null}function Cn(n=Tt){if(!xt)return;let e=pn(yt),t=n?n.left:e,i=n?n.right:e+1,s=v=>Sa($t(v)),r=ba($t(t)),o=ba($t(i)),a=ba($t(n&&(n.pos<.5?n.front:n.back))),l=n?ct((1-n.pos)/.28):1,c=n?ct(n.pos/.28):1,u=v=>zn((pn(v)-(sn===!0?1:0))/(sn?.slots?.length||2*Math.ceil(Gt/2)),0,1),h=nt.settings.design,f=ri.get($t(t)),d=ri.get($t(i)),m=n&&(ri.get($t(n.front))||ri.get($t(n.back))),x=h.ribbon?pn(h.ribbon):-10,g=x===e,p=n&&x===pn(n.target),_=n?g?1-ct(n.progress/.5):p?ct((n.progress-.5)/.5):0:+g,y=[];if(n&&n.back-n.front>1)for(let v=n.front+2;v<n.back&&y.length<3;v+=2)y.push({front:s(v),back:s(v+1),spec:ri.get($t(v))||ri.get($t(v+1))});xt.update({batch:y,leftLeaf:f,rightLeaf:d,turnLeaf:m,turning:!!n,page:yt,ribbonHere:g,ribbonExposure:_,ribbonSide:g||p?$t(x)===h.ribbon?-1:1:x<e?-1:1,cover:Sa(1)?.userData.cover||Sa(1),binding:dt==="spine"||ai(),left:s(t),right:s(i),front:s(n?.front),back:s(y.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*l,foldR:o.amount*c,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:Kn("translucency"),open:Kn("open"),curve:Kn("curve"),flexLeaf:Kn("flexLeaf"),fraction:n?jl(u(yt),u(n.target),n.progress):u(yt)}),_t=!0}function vx(){let n=J("flat").firstElementChild;n.replaceChildren();let e=Wi(yt).filter(rn),t=e.length===1;J("flat").classList.toggle("one",t);for(let i of e){let s=Dn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}nt.contents?.(n,e,ar),_t=!0}function yx(){if(on()&&de?.shot)return px();if(on()){let n=dt==="orbit"&&(de||Ps())?{...cn,...qt,cursor:Yd,desk:Br||H,anchor:Br?.selected,hd:Sa,...de?.frame,pointed:de?0:nc,page:$t(pn(yt))||yt-1,flex:Kn("flexLeaf"),hinge:.47*Kn("open")}:null;xt.render({yaw:Ln,tilt:Un,zoom:Pt,panX:Rn,panY:In,wind:Ri,open:Kn("open"),orbit:dt==="orbit",spine:dt==="spine"||ai(),bindingTravel:dt==="orbit"&&!de?Sn?.binding:null,view:ps,show:n});return}if(dt==="read"){let n=J("flat").firstElementChild,e=Aa*(Wi(yt).filter(rn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+Rn+"px,"+In+"px) scale("+Pt+")"}}function cc(){return $t(pn(yt)+(Nr[0]==="R"?1:0))}function Na(){let n=cc(),e=ba(n);es("fold",e.upper===(Nr[1]==="T")?Math.round(e.amount*100):0),J("fold").disabled=!rn(n),Do("[data-corner]","corner",Nr)}function jd(){if(!nt)return;let n=nt.settings.design,e=dt==="spine"||ai();J("rear").hidden=dt!=="spine"||!n.media.back,J("rear").textContent=vi==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",J("unwrap").hidden=!e||!n.media.jacket,J("unwrap").textContent=xt?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",J("bookmark").hidden=!n.ribbon||!on();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=$t(pn(yt)+t),r=ri.get(s),o=J(i);o.hidden=e||!on()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}J("bookDetails").hidden=Ps()||de||![...J("bookDetails").children].some(t=>!t.hidden)}bt("rear",()=>{Zd(vi==="back"?"case":"back"),mn()});bt("unwrap",()=>{J("unwrap").textContent=xt.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});bt("bookmark",()=>Yn({mode:"studio",page:nt.settings.design.ribbon,one:!1,look:Ht},!0));for(let n of["panelLeft","panelRight"])bt(n,()=>xt.extras.wing(ri.get(+J(n).dataset.page)?.page));function Gh(){jd();let n=Wi(yt).filter(rn);J("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Gt+"</small>",J("prev").disabled=!rn(Is(-1)),J("next").disabled=!rn(Is(1)),J("play").disabled=J("prev").disabled&&J("next").disabled,J("scrub").max=Gt,J("goto").max=Gt,es("scrub",yt),J("layout").hidden=dt!=="read",J("physical").hidden=!on(),J("zoom").textContent=Math.round(100*Pt)+"%",Do("[data-view]","view",ar?"one":"pair"),rn(cc())||(Nr=rn($t(pn(yt)))?"LB":"RB"),Na()}function uc(){Tt=null,Rh=0,Yw(),Gh(),dt==="read"?vx():on()&&(Cn(),Sa(1)||gs(1).then(()=>Cn()).catch(()=>_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),_t=!0,Hh(),mn(ec)}function xs(n){ec=n,Rh=0,J("play").innerHTML=oc(n?"pause":"play"),J("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",J("play").setAttribute("aria-label",J("play").title)}function Oa(){for(let[n,e]of[["topView",Qi],["rotateView",Hi]])J(n).classList.toggle("on",e),J(n).setAttribute("aria-pressed",e)}function hc(){if(Pi()){Nh();return}if(Sn=null,Hi=!1,Oa(),dt==="spine"){Zd(vi,!1);return}if(dt==="orbit"){kr(Or);return}Rn=In=0,Pt=1;let n=xa[Ht]||xa[1];Un=Qi?0:n.tilt,Ln=Qi?0:n.yaw,J("zoom").textContent="100%",sr=!0,_t=!0}function _x(){if(dt!=="studio"||Yt||Tt)return;let n={yaw:Ln,tilt:Un,panX:Rn,panY:In,zoom:Pt};if(Qi=!Qi,hc(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=Ln-n.yaw;n.yaw=Ln-Math.atan2(Math.sin(e),Math.cos(e)),Sn={ms:0,duration:460,from:n,to:{yaw:Ln,tilt:Un,panX:Rn,panY:In,zoom:Pt}}}mn()}function Wh(){fc("studio",!1,vi==="top")}function Xh(){Sn&&((dt==="studio"||dt==="orbit"||dt==="spine"&&vi==="top")&&((dt==="spine"||ai())&&(ps={...Sn.to}),{yaw:Ln,tilt:Un,panX:Rn,panY:In,zoom:Pt}=Sn.to,J("zoom").textContent=Math.round(Pt*100)+"%",Sn=null,yx()),Sn=null)}function cr(n,e=innerWidth/2,t=innerHeight/2){if(Pi()){ox(qt.zoom*n/Pt,e,t);return}if(Sn){let r=n/Pt;Xh(),n=Pt*r}dt==="orbit"&&Eo(!1);let i=zn(n,.55,dt==="orbit"||dt==="spine"?12:6),s=i/Pt;Rn=Rn*s+(e-innerWidth/2)*(1-s),In=In*s+(t-innerHeight/2)*(1-s),i<=1&&(Rn=0,In=0),Pt=i,J("zoom").textContent=Math.round(100*Pt)+"%",_t=!0}function zr(n,e=!0){Ht=(n+8)%8;let i=xa[Ht]||{name:q0[Ht-4]};J("lit").textContent=i.name,Do("[data-set]","set",Ht),J("rigs").classList.toggle("on",Ht>=4),document.body.classList.toggle("galleryLight",Ht===4),Zn("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Ht),s.setAttribute("aria-pressed",+s.dataset.light===Ht),s.setAttribute("aria-label",s.title)}),xt?.light(Ht,Kn("exposure")),e&&hc(),_t=!0}function Mx(n,e=!1){let t=pn(yt),i=pn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return vn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+nt.settings.design.inertia*6,grip:.18,held:e}}function bx(n,e){n.progress<.43&&e>=.43&&vn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,Cn()}var wx=n=>Wi(n).every(e=>!rn(e)||!!Dn.get(e)?.map);function Qd(n){n.pending=!1,!(Yt||!rn(n.target)||!wx(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Tt||(Tt=Mx(n.target,!0),Tt.grip=n.hit.v),Tt.held&&bx(Tt,lm(n.distance,n.span)))}async function Pa(n,e=!0,t=!1){if(!rn(n)||Tt||Yt||Ps())return;ai()&&kr("spread");let i=pn(yt),s=pn(n),r=++Vi;Yt=!0,wo++;try{let o=new Set([$t(s),$t(s+1),...Wi(yt)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add($t(a));for(let a of[s,s+1])if(ba($t(a)).amount||ri.has($t(a)))for(let l of[1,2])o.add($t(a+(a===s?-l:l)));for(let a of o)if(await gs(a),r!==Vi)return;e&&on()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Tt=Mx(n),t&&(Tt.duration=168),Cn()):(yt=n,uc())}catch(o){r===Vi&&(console.error(o),_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),xs(!1),Gh())}finally{r===Vi&&(Yt=!1,Tt||Hh())}}function ds(n,e=!0){if(!gi){if(H.active){Rs(H.index+n);return}if(mt.goal==="closed"){lr();return}if(Pi()){qd(n);return}if(!mt.finale){if(dt==="spine"){Wh();return}if(ai()){kr("spread",!0),mn();return}if(e&&xs(!1),rn(Is(n))){let t=Is(n);if(on())for(let i=1;i<nt.settings.design.fanCount;i++){let s=Jh(sn,t,n);if(!rn(s)||s===t)break;t=s}Pa(t)}else e||xs(!1)}}}function fc(n,e=!1,t=!1){Gd(),n==="orbit"&&!e&&(Or="spread"),oi=null,Xi.clear(),ki=null,Sn=null,!xt&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Tt&&(!Tt.held&&Tt.finish!==0&&(yt=Tt.target),Tt=null),Yt&&(Vi++,Yt=!1),dt=n,Qi=n==="studio"&&t,Hi=!1,Bn.style.cursor="",document.body.dataset.mode=n,Zn("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),J("stage").hidden=!on(),J("flat").hidden=n!=="read",n==="spine"?(xs(!1),vs("tweak"),rr("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):rr(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),zr(Ht),uc()}function rc(n){Dr=null;let e=cc();rn(e)&&(n>0?tc.set(e,{amount:zn(n,0,1),upper:Nr[1]==="T"}):tc.delete(e),Na(),Cn())}function Dh(n){gi=n,J("freeze").hidden=!n}var Fd=0;function Vd(n){if(Ur&&de?.custom){Fd=n,requestAnimationFrame(Vd);return}let e=n-Fd,t=Math.min(66,e);if(Fd=n,!yi&&!gi&&J("thumbs").hidden&&!document.hidden){if(on()&&!de?.paused&&xt?.step(t)&&(_t=!0),de?!de.loading&&!de.paused&&Ia(de.t+Math.min(500,e)/1e3,!0):dt==="orbit"&&Hw(t),on()&&!de){if(ya&&!Tt&&!Yt&&!Ps()){let i=Math.sign(ya);rn(Is(i))?(ya-=i,Pa(Is(i),!0,!0)):ya=0}if(Dr){let i=Dr;if(i.p!==cc()||Tt)Dr=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);rc(jl(i.from,i.to,1-(1-s)**3)),s<1&&(Dr=i)}}if(Ri[0]+Ri[1]>1e-4){Ri[2]+=t*.011;for(let i=0;i<2;i++)Ri[i]*=Math.exp(-t/141);Ri[0]+Ri[1]<=1e-4&&Ri.fill(0),_t=!0}if(Tt&&!ms){let i=Tt.dir>0?1:0;Ri[i]=Math.max(Ri[i],(.018+.042*Kn("flexLeaf"))*Math.sin(Math.PI*Tt.progress)**2)}}if(oi?.pending&&Qd(oi),Sn){let i=Sn;i.ms+=t;let s=zn(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?Kp(i.from,i.to,s):dt==="spine"||ai()?ps:{};if(i.binding)i.binding=o,ps={...o,top:0};else for(let a of Object.keys(i.to))o[a]=jl(i.from[a],i.to[a],r);({yaw:Ln,tilt:Un,panX:Rn,panY:In,zoom:Pt}=o),J("zoom").textContent=Math.round(100*Pt)+"%",_t=!0,s===1&&(i.release&&vn.play("sweep",-.18),Sn=null)}if(Tt){let i=Tt;if(!i.held){i.ms+=t;let s=zn(i.ms/i.duration,0,1);if(s>=1){i.finish&&(yt=i.target);let r=i.dir*(i.finish?-1:1);ms||(Ri[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*Kn("flexLeaf"))),vn.play("land",r*.51,i.duration<200?.7:1),uc()}else bx(i,jl(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else ec&&!Yt&&(Rh+=t)>=Po("interval")*1e3&&(Rh=0,ds(1,!1));if(dt==="orbit"&&sr&&Jl&&!Tt?.held){let i=(Jl.ms+=t)*22e-5;Ln=Jl.yaw+.37*Math.sin(i)+.5*i,Un=Jl.tilt+i,_t=!0}}if(_t&&!yi&&J("thumbs").hidden){_t=!1;try{xt?.adapt(e,n),yx()}catch(i){console.error(i),on()&&ep()}}requestAnimationFrame(Vd)}function ep(){xt=null,Ql=!0,Zn("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),fc("read"),_i("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var So={tweak:"gear",handpanel:"gesture",help:"info"};function vs(n){let e=J(n);e.hidden||(e.hidden=!0,So[n]&&J(So[n]).classList.remove("on"),n==="handpanel"&&(Kl=!1,or.stop(),Dh(!1),Ta(!1)))}function tp(n,e=J(n).hidden){if(Object.keys(So).forEach(t=>{t!==n&&t!=="handpanel"&&vs(t)}),!e){vs(n);return}J(n).hidden=!1,So[n]&&J(So[n]).classList.add("on"),J("panels").scrollTop=n==="handpanel"?J("panels").scrollHeight:0}Zn(".close").forEach(n=>n.onclick=()=>vs(n.closest("section").id));bt("gesture",()=>tp("handpanel"));bt("gear",()=>tp("tweak"));bt("info",()=>tp("help"));Zn("[data-closeup]").forEach(n=>n.onclick=()=>{Zd(n.dataset.closeup),mn()});bt("openbook",Wh);Zn("[data-flight]").forEach(n=>n.onclick=()=>{Yt||Tt||(xs(!1),kr(n.dataset.flight,!0),mn())});bt("circle",()=>{Xh(),Eo(!sr)});bt("topView",_x);bt("rotateView",()=>{dt==="orbit"&&Eo(!1),Hi=!Hi,Oa(),Bn.style.cursor=Hi?"grab":"",rr(Hi?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Zn("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){dc();return}if(t===dt&&!yi){H.active?zh():Ps()&&lr();return}if(H.active){Yn({mode:t,page:Ao(),one:ar,look:Ht,focus:vi});return}!xt&&["studio","orbit","spine"].includes(t)||Yt||yi?Yn({mode:t,page:yt,one:ar,look:Ht,focus:vi}):fc(t,!1,dt==="spine"&&vi==="top")});Zn("[data-light]").forEach(n=>n.onclick=()=>{Fa(!1),zr(+n.dataset.light,dt!=="spine"&&dt!=="orbit"),mn()});Zn("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{Nr=n.dataset.corner,Na()}});Zn("[data-view]").forEach(n=>n.onclick=()=>{ar=n.dataset.view==="one",hc(),uc()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])es(n),J(n).oninput=()=>{es(n),n==="fold"?rc(Kn(n)):n==="exposure"?zr(Ht,!1):n==="interval"?J("seconds").textContent=Po(n)+" \u0441":Cn()};bt("unfold",()=>{Dr=null,tc.delete($t(pn(yt))),tc.delete($t(pn(yt)+1)),Na(),Cn()});bt("reset",()=>{for(let[n,e]of Object.entries(As))es(n,e);zr(Bs(nt.settings).look),Cn()});bt("zoom",()=>{hc()});bt("plus",()=>cr(Pt*1.24));bt("minus",()=>cr(Pt/1.24));bt("prev",()=>ds(-1));bt("next",()=>ds(1));bt("play",()=>{gi&&or.resume(),xs(!ec),ec&&!rn(Is(1))&&Pa(1,!1)});function ur(){document.body.classList.toggle("clean"),_t=!0}bt("hide",ur);bt("restore",ur);bt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():ur()}catch{ur()}});J("scrub").oninput=()=>{es("scrub"),J("number").textContent=Po("scrub")+" / "+Gt};J("scrub").onchange=()=>{if(xs(!1),Tt||Yt){Gh();return}Pa(Po("scrub"),!1)};var yi=!1,Eh=0,_a=!1,Lh=null,np=!1;function qh(){return jn.active()?{mode:"plan",page:jn.page,individual:jn.individual}:{mode:dt,page:Ao(),look:Ht,one:ar,angle:de?"show":xi||(H.active?H.lit?"glass":H.layout:mt.goal==="out"?mt.target:Or),focus:vi,top:Qi}}function ip(n){return Sc(n,Gt,sn,Bs(nt.settings).look)}function Jw(){let n=Ao();for(let e of Zn("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:Qi||dt==="spine"&&vi==="top",look:Ht,one:ar,focus:vi};e.href=ip(i),dt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Zn(".share"))e.hidden=nt.preview}function Uh(){let n=qh(),e=ks(n.page,Gt,sn),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(Ih()?n.page:e.join("\u2013"));if(document.title=nt.title+" \xB7 "+rm[n.mode]+t,nt.preview&&window.parent!==window){let i=n.mode==="spine"||ai()?[1]:Ih()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}window.parent.postMessage({type:"sdvig-position",pages:i},location.origin)}return Fh(n.mode==="plan"?0:e[0]),Jw(),ip(n)}function mn(n=!1){if(!_a||yi)return;let e=Uh();e!==location.hash&&(n||nt.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function Sx(){jn.hide(),np=!1}function Tx(){if(jn.active()){if(np){history.back();return}Sx(),Lh?(Lh=null,mn(!0)):Yn({mode:"read",page:jn.page,one:!1,look:Bs(nt.settings).look},!0)}}function dc(n=!1,e=!1,t=Ao(),i=!1,s=!0){jn.active()||(Lh=e?null:qh()),sp(),Tt&&(Tt=null,Cn()),xs(!1),Yt&&(Vi++,Yt=!1),Object.keys(So).forEach(vs),document.body.classList.contains("clean")&&ur(),jn.show({sourceLayer:pr,total:Gt,pdf:Ea,settings:nt.settings,split:sn,page:t,individual:i,center:s},n),e||(np=!nt.preview&&window.parent===window,mn())}var jn=hm({fit:sc,close:Tx,changed:()=>mn(!0),open:n=>Yn(n)});bt("gallerybtn",()=>dc());bt("number",()=>dc(!0));async function $w(){if(nt.preview)return;let n=new URL(location.href);n.search="",nt.demo?n.searchParams.set("demo",nt.demo):n.searchParams.set("id",nt.id),Ns(nt.settings)||n.searchParams.set("thread","0"),n.hash=ip(qh());try{await navigator.clipboard.writeText(n.href),_i("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{J("address").value=n.href,J("linkSheet").showModal(),J("address").select()}}Zn(".share").forEach(n=>n.onclick=$w);bt("closeLink",()=>J("linkSheet").close());var Nd,Ql=!1;async function Kw(){xt||Ql||(Nd||(Nd=(async()=>{try{xt=Y0(J("stage"),await Bw(),()=>{_t=!0},bp(Aa),Gt,nt.artwork,_i),xt.finish(Yi[nt.settings.paper],nt.settings);for(let[n,e]of Dn)e.image&&!e.map&&(!e.print||e.proofs)&&xx(e,n);J("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ql=!0,ep()})}catch(n){console.warn(n),xt=null,Ql=!0}})()),await Nd)}async function Yn(n,e=!1,t=!1){Gd();let i=++Eh,s=n.mode==="plan"?0:n.page||1;if(yi=!0,xs(!1),Vi++,wo++,Yt=!1,Tt=null,Sn=null,oi=null,Xi.clear(),ki=null,J("linkSheet").open&&J("linkSheet").close(),vs("tweak"),vs("help"),n.mode==="plan"){_a||(Ht=Bs(nt.settings).look),dc(!1,t,n.page,n.individual,n.page>1),_a=!0,yi=!1,J("loading").hidden=!0,t?Uh():mn(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!xt&&!Ql&&!jn.active()&&(J("loading").hidden=!1),Yt=!0;try{let o=[];r&&o.push(Kw().then(()=>xt?.ready(n.look??Ht)));let a=ks(s,Gt,sn),l=r&&a.some(c=>ri.has(c))?Ch({source:s,target:s}):a;for(let c of l)o.push(gs(c));if(r&&o.push(gs(1)),await Promise.all(o),i!==Eh)return;Sx(),Lh=null,yt=s,n.one!==void 0&&(ar=n.one),n.focus&&(vi=n.focus),n.mode==="orbit"&&(Or=ei.includes(n.angle)||$p(n.angle)?"spread":n.angle||"spread"),Ht=n.look??Ht,Yt=!1,r&&!xt?ep():(fc(n.mode,!0,n.top),Kd(),n.mode==="orbit"&&(ei.includes(n.angle)||qa(n.angle))&&Ds(n.angle),n.mode==="orbit"&&n.angle==="show"&&kh())}catch(o){if(i!==Eh)return;if(Yt=!1,console.error(o),!_a||!xt&&on()&&!jn.active()){Ix("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===Eh&&(_a=!0,yi=!1,Yt=!1,J("loading").hidden=!0,J("error").hidden&&(t?Uh():mn(e)))}}function Ax(){if(!nt)return;let n=Bs(nt.settings);return Yn(location.hash?om(location.hash,Gt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",Ax);function Ta(n){J("cam").hidden=!n,J("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var or=window.SdvigHands.create({video:J("video"),canvas:J("pose"),landmarks(n,e,t){if(xt?.hands(n),_t=!0,n.length!==1||de||!$l()||!on()||gi)return zi&&ic(),H.active&&(H.hover=0),!!de;let i=n[0],s=wc(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(H.active){if(zi)return s.pinch>.57?(zi.closed&&Cs(),ic(),!0):(!H.close&&s.size>zi.size*1.36&&Cs(zi.p),H.close||ux(zi,r,o),!0);if(H.hover=Bh()&&!H.close?hr(xt.leafAt(r,o)?.page||0):0,s.pinch<.3){if(H.close)return zi={p:H.close,size:s.size,closed:!0},!0;let a=cx(r,o);return a&&(zi={...a,size:s.size}),!0}return!1}if(!Ps()&&!ai()&&dt!=="spine"&&!ms){let a=xt.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Ri[a.side>0?1:0]=.085*a.u)}return!1},next:()=>ex(1),prev:()=>ex(-1),spread:n=>{$l()&&(n?Ds():Oh())},finish:()=>{$l()&&mt.goal!=="closed"&&Xd()},zoom:n=>{$l()&&!gi&&!mt.finale&&cr(Pt*n)},paused:Dh,status:(n,e)=>{J("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(Ta(!1),Dh(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(Ta(!0),or.active&&document.body.classList.add("camera-live"))}}),Kl=!1;bt("startcam",async()=>{if(Kl||or.active){or.stop(),Kl=!1,Ta(!1),Dh(!1);return}Kl=!0,J("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await or.start();Ta(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),Ta(!1),J("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{Kl=!1}});bt("freeze",()=>or.resume());bt("stopmini",()=>vs("handpanel"));bt("rehearse",async()=>{dt!=="orbit"&&await Yn({mode:"orbit",page:yt,look:Ht}),dt==="orbit"&&!document.body.classList.contains("clean")&&ur()});var Bn=J("touch"),Xi=new Map,jw=um(),oi=null,ki=null,Ma=0;function Ex(){let[n,e]=Array.from(Xi.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function sp(){Da(),(H.held||H.scrubbing||H.preview!=null)&&ic(),Tt?.held&&(Tt=null,Cn()),oi=null,ki=null,Xi.clear(),Bn.style.cursor=""}function Qw(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?af(i,s,n.hit.axis):{across:i,down:s}}Bn.oncontextmenu=n=>n.preventDefault();Bn.onpointerdown=n=>{if(de)return;if(mt.finale){mt.goal==="closed"&&lr();return}if(gi||Yt||yi||Tt&&!Tt.held)return;let e=n.clientX,t=n.clientY;if(Xh(),Bn.setPointerCapture(n.pointerId),Xi.set(n.pointerId,{x:e,y:t}),Xi.size===2){(H.held||H.scrubbing||H.preview!=null)&&ic(),Tt?.held&&(Tt=null,Cn()),ki=Ex(),oi=null,Ma=0;return}if(Xi.size!==1)return;let i=dt==="spine"&&vi==="top"||ai(),s=on()&&!Pi()&&(dt!=="spine"||i)?xt.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=H.active&&!!H.close&&qt.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=on()&&(n.altKey||Hi),l="orbit";o||!on()?l="pan":!a&&s?l=i?ai()?"orbit":"cover":"paper":!a&&Pt>=1.55&&dt!=="orbit"&&(l="pan"),dt==="orbit"&&Eo(!1);let c=performance.now();oi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:c,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:l,hit:s,moved:!1},H.browsing&&!o&&Bh()?oi.leaf=hx(e,t,H.close||xt.leafAt(e,t)?.page):H.active&&!o?oi.leaf=cx(e,t):Pi()&&!o&&cn.expanded===1&&mt.goal==="out"&&(oi.print=xt.leafAt(e,t)?.facing,Da()),(l==="paper"||l==="cover")&&xs(!1)};function Cx(n){if(gi||de)return;let e=n.clientX,t=n.clientY;if(!Xi.has(n.pointerId)){if(Bh()&&!H.close&&!zi){H.hover=hr(xt.leafAt(e,t)?.page||0),Bn.style.cursor=H.hover?"pointer":"grab",_t=!0;return}if(!H.active&&Pi()&&cn.expanded===1&&mt.goal==="out"&&n.pointerType!=="touch"){ir={x:e,y:t,ms:ir?.ms??42};return}if(on()&&!Tt&&n.pointerType==="mouse"){let l=dt==="spine"&&vi==="top"||ai(),c=!Ps()&&!Hi&&!n.altKey&&(dt!=="spine"||l)?xt.hit(e,t,l):null;Bn.style.cursor=n.shiftKey?"move":c?!l&&Ya(c)?c.side*(c.v-.5)>0?"nesw-resize":"nwse-resize":l||c.u>.75?"pointer":"ew-resize":"grab"}return}if(Xi.set(n.pointerId,{x:e,y:t}),Xi.size===2&&ki){let l=Ex();cr(Pt*l.d/Math.max(1,ki.d),l.x,l.y),Pi()?(qt.panX+=l.x-ki.x,qt.panY+=l.y-ki.y):(Rn+=l.x-ki.x,In+=l.y-ki.y),ki=l,_t=!0;return}let i=oi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=Qw(i,e,t);if(!i.moved){if(Ma=0,i.print&&mt.goal==="out"&&!H.active&&!n.altKey){let l=mt.target==="wave"&&cn.weights[2]===1,c=mt.target==="tunnel"&&cn.weights[1]===1,u=c||innerWidth/innerHeight<.88;(l||c)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:l?cn.clock:cn.travel,vertical:u,span:l?9.52:Math.PI/.236})}i.type==="paper"?(i.type=am(i.hit,s,r),i.type==="fold"?(vn.play("fold",i.hit.side*.7),Nr=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Na(),i.start=Kn("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Is(i.dir),rn(i.target)&&!wx(i.target)&&Promise.all(Wi(i.target).filter(rn).map(gs)).then(()=>{oi===i&&!Yt&&Qd(i)}).catch(()=>{}))):i.type==="orbit"&&Qi&&(Qi=!1,Oa(),mn(!0))}if(i.moved=!0,Pi()){if(i.seeking){let l=i.seeking;mt.seek(l.start+l.span*(l.vertical?-r/innerHeight:s/innerWidth)),cn=mt.tick(0),Bn.style.cursor="grabbing"}else i.leaf?ux(i.leaf,e,t):i.pan||H.active?(Gi=null,qt.panX+=e-i.lastX,qt.panY+=t-i.lastY):(qt.ry+=(e-i.lastX)*.004,qt.rx+=(t-i.lastY)*.004);_t=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),ms||(Ri[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let l=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;rc(i.start+l/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let l=performance.now(),c=-o*i.dir;if(c!==i.distance){let u=Math.max(8,l-i.sample);i.speed=(c-i.distance)/u,i.sample=l,i.distance=c}i.pending=!0,Bn.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Pt>1.01)&&(Rn+=e-i.lastX,In+=t-i.lastY,_t=!0);else if(i.type==="orbit"){if(!ms){let l=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Ri[e>i.lastX?0:1]=l}sr=!1,Ln-=(e-i.lastX)*.007,Un=dt==="orbit"?Un+(t-i.lastY)*.006:zn(Un+(t-i.lastY)*.006,0,1.374),_t=!0}i.lastX=e,i.lastY=t}Bn.onpointermove=Cx;Bn.onpointerleave=()=>{Da(),!H.held&&H.hover&&(H.hover=0,Bn.style.cursor="",_t=!0)};function Rx(n,e=!1){if(!Xi.has(n.pointerId))return;let t=oi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&Cx(n),Xi.delete(n.pointerId),Xi.size<2&&(ki=null),!t||n.pointerId!==t.id)return;if(oi=null,Bn.style.cursor="",t.seeking){e&&(mt.seek(t.seeking.start),cn=mt.tick(0),_t=!0);return}if(H.active){if(t.detail&&!t.moved&&!e){ac(Co);return}if(t.leaf?.browse){Ww(t,n,e);return}if(e&&t.leaf){let a=H.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&ic(),!t.moved&&!e&&!t.pan&&(H.close||t.leaf)&&Cs(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&Pi()){Xw(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(ya=t.steps*t.hit.side,vn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=Kn("fold"),l=e?t.start:a<.34?0:a*.82;ms?rc(l):Dr={p:cc(),from:a,to:l,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,l=!e&&!gi&&rn(t.target)&&cm(t.distance,t.span,a);if(!e&&t.pending&&!gi&&Qd(t),Tt?.held){let c=Tt;if(e||gi){Tt=null,Cn();return}c.held=!1,c.start=c.progress,c.finish=l?1:0,c.duration=135+Math.abs(c.finish-c.progress)*(l?465:370)}else l&&ds(t.dir);return}if(e||gi)return;if(t.type==="cover"&&(!t.moved||r)){Wh();return}if(t.type==="paper"){if(Ya(t.hit)){vn.play("fold",t.hit.side*.65),Nr=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Na(),rc(Kn("fold")>.4?0:.77);return}if(t.hit.u>.75){ds(t.hit.side);return}}if(!on()&&Pt<=1&&r){Rn=In=0,_t=!0,ds(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(Ma&&o-Ma<340){Ma=0,Pi()?qt.zoom>1.01?Nh():ox(2.1,n.clientX,n.clientY):Pt>1.01?cr(1):cr(2.05,n.clientX,n.clientY);return}Ma=o,!on()&&Pt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&ds(t.x<innerWidth/2?-1:1)}Bn.onpointerup=n=>Rx(n);Bn.onpointercancel=Bn.onlostpointercapture=n=>Rx(n,!0);window.addEventListener("blur",sp);var Yl=0,ix=0;Bn.addEventListener("wheel",n=>{if(n.preventDefault(),de||gi||oi||ki||yi||mt.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(H.active&&H.close&&qt.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){Gi=null,qt.panX-=n.deltaX*e,qt.panY-=n.deltaY*e,_t=!0;return}if(H.browsing&&!H.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-ix>180||i*Yl<0)&&(Yl=0),ix=t,Yl+=zn(i,-104,104);let s=Math.trunc(Yl/64);s&&(Yl-=64*s,Rs(H.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=jw(n.deltaX*e,performance.now());t&&ds(t);return}Tt||cr(Pt*Math.exp(zn(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{xt?.resize(),_t=!0});window.addEventListener("keydown",n=>{if(J("linkSheet").open||yi||!_a)return;if(de){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?bo():n.key===" "?J("pause40").click():n.key==="ArrowRight"?Ph(1):n.key==="ArrowLeft"&&Ph(-1);return}if(n.key==="Escape"){J("thumbs").hidden?J("lightMenu").hidden?H.close?Cs():mt.goal==="closed"||Pi()?lr():document.body.classList.contains("clean")?ur():Object.keys(So).forEach(vs):Fa(!1):Tx();return}let e=n.key.toLowerCase(),t=H.active&&["f","\u0430","enter"," "].includes(e),i=H.browsing&&(n.target===J("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===J("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!Ps()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!J("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?zh():e===" "?Cs():lx();return}if(on()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?Xd():Vw());return}if(mt.finale){mt.goal==="closed"&&!n.repeat&&lr();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),dt==="spine"&&(e===" "||e==="enter")){Wh();return}e==="arrowright"||e==="pagedown"?ds(1):e==="arrowleft"||e==="pageup"?ds(-1):e==="home"?H.active?Rs(1):Pa(1,!1):e==="end"?H.active?Rs(H.count):Pa(Gt,!1):e===" "?J(Pi()?"motion":"play").click():e==="0"?(Qi=!1,hc(),dt==="studio"&&mn(!0)):e==="t"||e==="\u0435"?_x():e==="="||e==="+"?cr(Pt*1.23):e==="-"?cr(Pt/1.23):e==="h"||e==="\u0440"?ur():e==="g"||e==="\u043F"?dc():/^[1-8]$/.test(e)&&on()&&(zr(+e-1,!1),mn())}});function Ix(n){Fh(0),J("loading").hidden=!0,J("error").querySelector("p").textContent=n,J("error").hidden=!1,J("retry").onclick=()=>location.reload()}function Px(){let{title:n,author:e,settings:t}=nt;J("bookTitle").textContent=J("edition").textContent=n,J("brand").title=[n,e].filter(Boolean).join(" \xB7 "),J("byline").textContent=e,J("byline").hidden=!e,J("stockName").textContent=Yi[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=zp(t.design.scenes)||40,s=i<60?i+" \u0441":Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),r=J("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),J("linkHint").hidden=nt.preview,J("loading").firstElementChild.textContent=n}var Od=0,va=new Map;async function eS(n){if(!Array.isArray(n))return;let e=++Od;for(let t of new Set(n.slice(0,64))){if(e!==Od)return;if(!(!Number.isInteger(t)||!rn(t)))try{if(!va.has(t)){let i=ks(t,Gt,sn).filter(rn),s;for(let r of i){let{ix:o,pair:a,right:l}=pr(sn,r),{canvas:c}=await Ea.render(o,a?360:212);if(e!==Od){c.width=c.height=1;return}let u=sc(c,a,l,128);c.width=c.height=1,s??(s=Jd(u.width*i.length,u.height)),s.getContext("2d").drawImage(u,i.indexOf(r)*u.width,0),u.width=u.height=1}va.set(t,s.toDataURL("image/webp",.84)),s.width=s.height=1,va.size>64&&va.delete(va.keys().next().value)}parent.postMessage({type:"sdvig-thumb",page:t,url:va.get(t)},location.origin)}catch{}}}var Zl=0;async function tS(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(n.data?.type==="sdvig-thumbnails"&&nt?.preview)return eS(n.data.data);if(n.data?.type==="sdvig-clean"&&nt?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),_t=!0;return}if(n.data?.type==="sdvig-move"&&nt?.preview)return mx(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(Ur&&n.data.cmd==="cancel-export"){Ur.cancel=!0;return}if(Ur&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null&&JSON.stringify(n.data.settings?.design)===JSON.stringify(nt.settings.design))return;Ur.cancel=!0}let{title:e,author:t,settings:i,destination:s}=n.data,r=nt.settings;typeof e=="string"&&(nt.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(nt.author=t.trim());let o=nt.settings=yc({...r,...i},sn,Gt);Px();let a=o.design;de&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(de.editing&&a.scenes[de.editing.index]?(de.custom=Ud(a.scenes,bc(Vs(Gt,!1,sn))),de.duration=de.custom.duration,!de.loading&&de.shot&&(de.shot=de.custom.evaluate(de.t))):Io());let l=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(l){let m=ri;ri=Dd(a,sn,Gt);for(let[x,g]of Dn)g.map&&(m.has(x)||ri.has(x))&&kd(g,x)}let c=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible"].some(m=>JSON.stringify(a[m])!==JSON.stringify(r.design[m]));(l||c||["paper","binding","bindingType","thread"].some(m=>o[m]!==r[m]))&&(xt?.finish(Yi[o.paper],o),on()&&xt&&Cn()),jd(),o.light!==r.light&&zr(Bs(o).look,!1);let h=s===-3?!["studio","spine"].includes(dt)||jn.active()||Yt||Tt:Number.isInteger(s)&&s>=-2&&s<=Gt&&(s<=0||!["studio","read"].includes(dt)||yi||jn.active()||Yt||Tt||!Wi(yt).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){Ii&&(Ii=null,xt?.unmount());for(let[m,x]of Dn)f&&(o.vellum.includes(m)||r.vellum.includes(m))?m===1||Wi(yt).includes(m)?Zw(m):Vh(m):d&&x.film&&x.proofs&&(Lo(x.print,x.proofs,o,x.image,x.film),x.map&&(kd(x,m),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return Zl++,Yn(s===-2?{mode:"studio",page:yt===1&&Gt>1?2:yt,one:!1,look:Ht}:s>0?{mode:dt==="read"?"read":"studio",page:s,one:!1,look:Ht}:{mode:"spine",page:yt,look:Ht,focus:s===-1?"head":"seam"},!0);if(f||d){if(jn.active()||Ps()||yi||Yt||Tt){if(o.view===r.view&&o.start===r.start)return Yn(qh(),!0)}else if(f){let m=++Zl,x=[...new Set([...ks(yt,Gt,sn),1])];try{await Promise.all(x.map(gs))}catch{_i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(m!==Zl)return;dt==="read"?vx():Cn(),Kd(),Hh()}else on()&&Cn();_t=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let m=++Zl;if(await Yn(Bs(o),!0),m!==Zl)return;o.light!==nt.settings.light&&zr(Bs(nt.settings).look,!1)}if(n.data.cmd){await nS(n.data.cmd,n.data.data);return}yi||Uh()}async function nS(n,e){if(n==="export")return qw(e);if(n==="scrub"){if(!Number.isInteger(e?.index)||!nt.settings.design.scenes[e.index])return;(!de?.custom||de.editing||de.shot?.index!==e.index)&&await Bd("cue",e.index),de?.custom&&(de.paused=!0,Ra(de.custom.times[e.index]+zn(e.at,0,.999999)*nt.settings.design.scenes[e.index].seconds));return}if(n==="layout")return de&&bo(),(dt!=="orbit"||jn.active())&&await Yn({mode:"orbit",page:yt,look:Ht,angle:"spread"},!0),e==="book"?lr():ei.includes(e)||qa(e)?Ds(e):void 0;if(n==="macro"){if(de&&bo(),e==="thread")return Yn({mode:"spine",page:yt,look:Ht,focus:"macro"},!0);await Yn({mode:"studio",page:yt===1&&Gt>1?2:yt,look:Ht,one:!1},!0),xt&&(Qi=!0,Un=.25,Ln=0,Pt=8,Rn=-1.05*innerHeight*Pt/5.4,In=0,_t=!0,J("zoom").textContent="800%");return}if(n==="rig")return mx(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return Bd(n,e);if(de&&bo(),n==="capture"){if(dt!=="studio"){_i("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:Ln,tilt:Un,zoom:Pt,x:Rn/innerWidth,y:In/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(dt!=="studio"||!Wi(yt).includes(e)||n==="frame")&&await Yn({mode:"studio",page:e,one:!1,look:Ht},!0),n==="wing"&&xt?.extras.wing(ri.get(e)?.page);return}if(n==="jacket"&&dt==="spine"){J("unwrap").click();return}await Yn({mode:"spine",page:yt,look:Ht,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&J("unwrap").click()}function iS(){if(nt.preview||!Ns(nt.settings))return;J("stitchChoice").hidden=!1;function n(e){nt.settings.design.threadVisible=e,Do("[data-sewing]","sewing",+e),xt&&(xt.finish(Yi[nt.settings.paper],nt.settings),on()&&Cn()),_t=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Zn("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function sS(){try{if(nt=await Hp(new URLSearchParams(location.search)),{total:Gt,source:Ea,split:sn}=nt,iS(),ri=Dd(nt.settings.design,sn,Gt),nt.trim=await Gp(nt),Aa=nt.trim.w/nt.trim.h,document.documentElement.style.setProperty("--trim",String(Aa)),J("pageSize").textContent=Mp(nt.trim),Fh=Wp(nt),Px(),await Ax(),nt.hideMenu&&document.body.classList.add("clean"),!J("error").hidden)return;requestAnimationFrame(Vd),nt.preview&&window.parent!==window&&(window.addEventListener("message",tS),addEventListener("keydown",n=>{((n.metaKey||n.ctrlKey)&&["KeyK","KeyZ"].includes(n.code)||n.code==="Escape")&&(n.code!=="Escape"&&n.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:n.code,shift:n.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:nt.trim},location.origin))}catch(n){console.warn(n),Ix(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}sS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
