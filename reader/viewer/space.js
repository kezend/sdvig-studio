(()=>{function tg(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],l=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let c of a)t.push({ix:s,pair:r,right:c!==o,slot:l})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}async function vd(n,e=()=>!0){let t=[];for(let i=0;i<n.count;i++){if(!e())return null;let{width:s,height:r}=await n.size(i);t.push(s/r>1.13)}return tg(t)}function qo(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Yo(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Zo(n,e){return n?.slots?n.slots[e]||0:e}function _d(n,e,t){let i=Yo(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}var ei=["archive","tunnel","wave"];var as=n=>Math.min(1,Math.max(0,n)),Xi=n=>Math.atan2(Math.sin(n),Math.cos(n)),yd=(n,e)=>Math.max(3.99/e,5.68/n);function sl(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function je(n){let e=as(n);return e*e*(3-2*e)}function Md(n,e){let t=1-je(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function bd(n=!1){let e="wave",t=0,i=0,s=0,r=0,o="book",a=!n,l=1,c=[0,0,1],h=c,u=!1;return{get target(){return e},get goal(){return o},get moving(){return a},get active(){return o==="out"||s>0},get finale(){return o==="closed"||r>0},get running(){return u?!1:o==="closed"?r<1:o==="out"?r>0||s<1||l<1||a:s>0||r>0},pause(){a=!a,u=!a&&o==="out"},show(d,p=null){ei.indexOf(d)!==-1&&(u=!1,d!==e&&(h=c.slice(),l=s>0&&!n?0:1,e=d,l===1&&(c=ei.map(x=>+(x===d)))),o!=="out"&&(a=!n),o="out",p&&(t=p.clock,i=d==="tunnel"?p.travel:0,a=p.moving),n&&(s=1,r=0))},seek(d){o!=="out"||s<1||l<1||!Number.isFinite(d)||(e==="wave"&&(t=d),e==="tunnel"&&(i=d))},gather(d=!1){u=!1,o=d?"closed":"book",n&&(s=0,r=d?1:0)},reset(){s=r=t=i=0,o="book",l=1,u=!1,c=ei.map(d=>+(d===e))},tick(d){if(u&&(d=0),o!=="closed"&&r>0?r=as(r-d/1380):o!=="out"&&s>0?s=as(s-d/1760):o==="closed"?r=as(r+d/2380):o==="out"&&(s=as(s+d/2350)),l<1){l=as(l+d/1450);let p=je(l);c=h.map((g,x)=>g+(+(ei[x]===e)-g)*p)}return a&&s>0&&(t+=d/1e3,i+=d/1e3*je((c[1]-.7)/.3)*je((s-.7)/.3)),(!s||!c[1]&&e!=="tunnel")&&(i=0),!s&&o!=="out"&&(t=0,l=1,c=ei.map(p=>+(p===e))),{expanded:s,clock:t,travel:i,weights:c,shut:je(r/.52),dark:je((r-.67)/.33)}}}}function Sd(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let l=Math.floor(a/i),c=a%i,h=Math.min(i,n.length-l*i),u=(c+(l%2?i-h:0)-(i-1)/2)*4.58;for(let[d,p]of n[a].entries()){let g=n[a].length>1?d*2-1:p===1&&n.length>1?1:0;o.push({p,x:(u+g*1.012)*r,y:((s-1)/2-l)*3.55*r,row:l,scale:r})}}return o}var Sh=["table","glass","fan","ring"],rl=n=>n==="fan"||n==="ring",ol=n=>Sh.includes(n),wd=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),wh=(n,e)=>n-e*Math.round(n/e);function Td(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,l)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:l===0?-1:1})}),{rows:n,pages:e}}var Ed=n=>ol(n)||n==="show";function Ad(n,e,t){let i=as(t),s=n.seam*.38,r=1-e.seam*.38,o=je((i-s)/(r-s)),a=n.seam>0?1-je(i/Math.max(.001,s)):je((i-r)/Math.max(.001,1-r)),l=n.seam>0?n.seam*a:e.seam*a,c={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},h={shut:n.shut+(e.shut-n.shut)*o,seam:l};for(let u in c){let d=n.seam?c[u]:n[u],p=e.seam?c[u]:e[u],g=u==="yaw"||u==="tilt",x=d+(g?Xi(p-d):p-d)*o,m=(n.seam?n:e)[u]-x;h[u]=x+(g?Xi(m):m)*a}return i===0?{...n}:i===1?{...e}:h}function Cd(n,e,t){if(n<1||n>e)return 0;let i=Yo(t,n),s=Zo(t,Zo(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Rd(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&rl(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,l=0,c=null){r.layout=rl(o)?o:"table",r.active=!0,r.lit=o==="glass",c&&(r.sequence=c),r.count=r.paired?r.sequence.rows.length:l,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let l=Math.max(0,a<0?e.length-1:a);l<e.length;l++)i(e[l]).order=l+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,l=(u,d,p,g,x=1/0)=>{let m=p-u[d];if(m===0)return;let f=n?1:1-Math.exp(-o/g),w=n?m:Math.max(-x,Math.min(x,m*f));u[d]=Math.abs(m)<6e-4?p:u[d]+w,a=!0};if(l(r,"level",+r.active,r.active?135:210),l(r,"glass",+r.lit,120),l(r,"fan",+(r.active&&r.layout==="fan"),153),l(r,"ring",+(r.active&&r.layout==="ring"),153),l(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let u=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,d=r.sequence?.rows.length||r.count,p=Math.min(1,o/26),g=d?wh(u-r.ringAt,d):u-r.ringAt,x=r.layout==="ring"?g:u-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=u,r.ringAt+=g,a=!0):(r.fan?l(r,"fanAt",u,r.scrubbing?36:116,p*1.14):r.fanAt=u,r.ring?l(r,"ringAt",r.ringAt+g,r.scrubbing?36:122,p*.88):r.ringAt+=g),l(r,"spread",r.aperture,90),l(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let c=r.close||(r.preview!=null?r.selected:0),h=c&&[...t].some(([u,d])=>u!==c&&d.focus>.012);for(let[u,d]of t){l(d,"x",d.dx,u===r.held?23:110),l(d,"y",d.dy,u===r.held?23:110),l(d,"turn",+d.back,174);let p=r.browsing&&u===r.selected&&r.preview!=null,g=h?0:p?r.preview:+(r.close===u);l(d,"focus",g,p?32:c!==u&&c?49:108),l(d,"lift",u===r.held?1:u===(r.held||r.hover)&&!r.close?.68:u===r.selected?.19:0,96)}return a}};return r}var Th=[0,5,10,15,22,28,34,40];function Pd(n,e,t=null){t&&(e=t.pages[e].first),n=as(n/40)*40;let i=(c,h)=>je((n-c)/(h-c)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),l={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:l,anchor:n>=34?e:0}}function al(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var Ld=["case","seam","reverse",...Sh,"show",...ei],Dd={read:"reading",studio:"studio",spine:"binding",orbit:"flight",shot:"frames",plan:"flatplan"},Eh={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",shot:"\u041A\u0430\u0434\u0440\u044B",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Id={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",shot:"shot",gallery:"plan",plan:"plan",contents:"read",toc:"read",...Object.fromEntries(Object.entries(Dd).map(([n,e])=>[e,n]))},Jo=[[1,"\u0422\u0438\u0442\u0443\u043B"],[2,"\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435"],[3,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435"],[5,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430"],[7,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"],[9,"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u044B"],[11,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D"],[13,"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C"],[21,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430"],[30,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B"],[41,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"],[49,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"],[59,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435"],[60,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435"],[61,"\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C"],[67,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432"],[77,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0442\u0435\u043A\u0441\u0442"],[89,"\u0423\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"],[99,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0437\u043D\u0430\u043A\u0438"],[110,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435"],[111,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B"],[114,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433"],[117,"\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],[121,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439"]];function ll(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function pr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:ll(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function cl({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},l=125,c=!1){let h="#"+Dd[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");if(n==="shot")return h+"/"+(i+1);let u=i>=0&&i<8&&i!==1?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+u+(e===114?"":(u?"&":"?")+"page="+e);if(n==="orbit"&&Ld.includes(a))return h+"/"+e+u+(u?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let p=ll(e,l,c);return p.length===1?e===1?h:h+"/spread/"+e:h+"/"+p.join("-")}let d=n==="studio"&&o?(u?"&":"?")+"view=top":"";return h+"/"+e+u+d}function Ud(n,e=125,t=!1){let[i,s=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[r,o,a]=i.split("/"),l=Object.hasOwn(Id,r)?Id[r]:"studio",c=new URLSearchParams(s),h=a||o||c.get("page")||"",u=(w,T,M)=>/^\d+$/.test(w)?Math.min(T,Math.max(1,Number(w))):Math.min(M,T),d=r==="contents"||r==="toc"?Math.min(e,2):u(h.split(/[-–]/)[0],e,["plan","read"].includes(l)?1:114),p=r==="spread"||o==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||c.get("view")==="spread",g=l==="read"?!p&&(!!h||r==="page"||r==="toc"||r==="contents"||t):t,x=l==="shot"?u(o,7,2)-1:u(c.get("light"),8,2)-1,m=["case","seam","macro","top"].includes(o)?o:"case",f=l==="orbit"&&Ld.includes(c.get("view"))?c.get("view"):"spread";return{mode:l,angle:f,top:l==="studio"&&c.get("view")==="top",page:l==="spine"?u(c.get("page")||"",e,114):l==="shot"?Math.min(e,114):d,one:g,look:x,focus:m,individual:c.get("view")==="pages"}}function Ah(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var $o=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function Fd(n,e,t){let{across:i,down:s}=Ah(e,t,n.axis);return $o(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!$o(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function Nd(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Od(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function Bd(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Jt=n=>document.getElementById(n),Bs=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function zd({pages:n,fit:e,open:t,changed:i,close:s}){let r=Jt("thumbs"),o=Jt("gallery"),a=Jt("goto"),l=Jt("chapter"),c=0,h,u,d=!1,p=0,g=1,x,m=()=>!r.hidden;function f(R,D,b){let y=Bs("a",b);return y.href=cl(R,u.total,u.split),y.setAttribute("aria-label",D),y.title=D,u.pdf&&(y.removeAttribute("href"),y.tabIndex=0,y.setAttribute("role","button")),y.onclick=I=>{!u.pdf&&(I.ctrlKey||I.metaKey||I.shiftKey||I.altKey)||(I.preventDefault(),g=R.page,i(g,d),t(R))},u.pdf&&(y.onkeydown=I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),y.click())}),y}function w(){let R=innerWidth<610,D=innerWidth-2*parseFloat(getComputedStyle(r).paddingLeft),b=R?d?4:2:Math.max(2,Math.floor((D+14)/(d?121:195))),y=Math.max(d?2:1,Math.min(d?20:12,Math.floor(D/(d?72:112)))),I=Math.min(y,Math.max(d?2:1,b-p*(d?2:1)));o.style.setProperty("--cols",I),Jt("fpMinus").disabled=p<=-2||I>=y,Jt("fpPlus").disabled=I<=(d?2:1)}function T(R,D=!0){g=Math.max(1,Math.min(u.total,Math.round(R)||1)),a.value=g;for(let y of o.querySelectorAll(".current"))y.classList.remove("current");let b=Jt("leaf-"+g)?.closest(".fp-tile");if(b&&(b.classList.add("current"),D)){let y=b.getBoundingClientRect(),I=Jt("fpHead").getBoundingClientRect().height;r.scrollTop+=y.top-(r.clientHeight+I-y.height)/2}u.pdf||(l.value=String(Jo.filter(([y])=>y<=g).at(-1)[0]))}function M(R){h?.disconnect();let D=++c,{total:b,pdf:y,split:I}=u,k=pr(b,d,I),Z=[],J=!1;async function se(){if(!J){for(J=!0;D===c&&Z.length;){let oe=Z.shift(),G=Number(oe.dataset.p);if(oe.isConnected)try{let{ix:de,pair:ce,right:_e}=u.sourceLayer(I,G),{canvas:Xe}=await y.render(de,ce?620:440,{previewOnly:!0});D===c&&oe.replaceWith(e(Xe,ce,_e,304)),Xe.width=Xe.height=1}catch{oe.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+G}}J=!1}}y&&(h=new IntersectionObserver(oe=>{for(let G of oe)G.isIntersecting&&(h.unobserve(G.target),Z.push(G.target));se()},{root:r,rootMargin:"180px"})),o.replaceChildren(),o.classList.toggle("leaves",d),Jt("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Jt("fpCount").textContent=b+" \u0441\u0442\u0440.";for(let oe of[Jt("fpPages"),Jt("fpPairs")]){let G=d===(oe.id==="fpPages");oe.classList.toggle("on",G),oe.setAttribute("aria-pressed",G)}let Q=document.createDocumentFragment();for(let oe of k){let G=oe[0],de=oe.length===1,ce=G===1||!!I?.rows,_e=Bs("article","fp-tile"),Xe=f({mode:"read",page:G,one:d},de?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+G:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+oe.join("\u2013"),"fp-image"),it=Bs("div","fp-line");!d&&de&&ce&&Xe.append(Bs("span","fp-empty"));for(let Ke of oe){let j=Bs("span","fp-leaf");j.id="leaf-"+Ke;let re=Bs("img","");re.src=y?"icon.svg":n[Ke-1].replace("pages/","small/"),re.alt="",re.dataset.p=Ke,re.loading="lazy",re.decoding="async",j.append(re),Xe.append(j),y&&h.observe(re);let Le=f({mode:"read",page:Ke,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+Ke,"fp-page");Le.textContent=Ke,it.append(Le)}!d&&de&&!ce&&Xe.append(Bs("span","fp-empty"));let ot=f({mode:"studio",page:G},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+oe.join("\u2013"),"fp-3d");ot.textContent="3D",it.insertBefore(ot,it.children[1]||null),de&&!d&&ce&&it.prepend(ot),_e.append(Xe,it),Q.append(_e)}o.append(Q),w(),r.scrollTop=0,T(g,R)}function C(R){T(R),i(g,d)}function A(R){R!==d&&(d=R,p=0,M(!0),i(g,d))}Jt("fpPairs").onclick=()=>A(!1),Jt("fpPages").onclick=()=>A(!0),Jt("fpMinus").onclick=()=>{p--,w(),T(g)},Jt("fpPlus").onclick=()=>{p++,w(),T(g)},Jt("jump").onclick=()=>t({mode:"read",page:Math.min(u.total,Math.max(1,Math.round(+a.value)||1)),one:!0}),a.onkeydown=R=>{R.key==="Enter"&&(R.preventDefault(),Jt("jump").click())},a.oninput=()=>{if(+a.value>0&&+a.value<=u.total){let R=a.value;C(+R),a.value=R}},l.onchange=()=>C(+l.value),Jt("closethumbs").onclick=s;for(let[R,D]of Jo){let b=Bs("option","",R+"   \xB7   "+D);b.value=R,l.append(b)}return window.addEventListener("resize",()=>{m()&&w()}),{active:m,show(R,D=!1){m()||(x=document.activeElement),u=R,g=R.page,d=R.individual,p=0,l.hidden=!!R.pdf,a.max=R.total,r.hidden=!1,Jt("hud").inert=!0,Jt("scene").inert=!0,M(R.center),D?(a.focus(),a.select()):Jt("closethumbs").focus({preventScroll:!0})},hide(){m()&&(c++,h?.disconnect(),r.hidden=!0,o.replaceChildren(),Jt("hud").inert=!1,Jt("scene").inert=!1,x?.isConnected&&x.focus?.({preventScroll:!0}))},get page(){return g},get individual(){return d}}}var ff=0,cu=1,pf=2;var wa=1,mf=2,Zi=3,Oi=0,Nn=1,xn=2,vs=0,yr=1,hu=2,uu=3,du=4,gf=5,Ys=100,xf=101,vf=102,_f=103,yf=104,Mf=200,bf=201,Sf=202,wf=203,Ll=204,Dl=205,Tf=206,Ef=207,Af=208,Cf=209,Rf=210,Pf=211,If=212,Lf=213,Df=214,nc=0,ic=1,sc=2,Mr=3,rc=4,oc=5,ac=6,lc=7,fu=0,Uf=1,Ff=2,_s=0,Nf=1,Of=2,Bf=3,zf=4,kf=5,Vf=6,Hf=7;var pu=300,Ar=301,Cr=302,cc=303,hc=304,Ta=306,ps=1e3,qs=1001,lo=1002,ti=1003,Gf=1004;var Ea=1005;var qn=1006,uc=1007;var Ji=1008;var Bi=1009,mu=1010,gu=1011,_o=1012,dc=1013,js=1014,$i=1015,yo=1016,fc=1017,pc=1018,Mo=1020,xu=35902,vu=35899,_u=1021,yu=1022,ii=1023,co=1026,bo=1027,Mu=1028,mc=1029,bu=1030,gc=1031;var xc=1033,Aa=33776,Ca=33777,Ra=33778,Pa=33779,vc=35840,_c=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Uc=37817,Fc=37818,Nc=37819,Oc=37820,Bc=37821,zc=36492,kc=36494,Vc=36495,Hc=36283,Gc=36284,Wc=36285,Xc=36286;var sa=2300,Ul=2301,Il=2302,eu=2400,tu=2401,nu=2402;var Wf=3200,Xf=3201;var Su=0,qf=1,ys="",hn="srgb",br="srgb-linear",ra="linear",zt="srgb";var _r=7680;var iu=519,Yf=512,Zf=513,Jf=514,wu=515,$f=516,Kf=517,jf=518,Qf=519,su=35044,Rr=35048;var Tu="300 es",Ni=2e3,oa=2001;var ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,na=Math.PI/180,ho=180/Math.PI;function So(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Eu(n,e){return(n%e+e)%e}function ng(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ig(n,e,t){return n!==e?(t-n)/(e-n):0}function ia(n,e,t){return(1-t)*n+t*e}function sg(n,e,t,i){return ia(n,e,1-Math.exp(-t*i))}function rg(n,e=1){return e-Math.abs(Eu(n,e*2)-e)}function og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ag(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cg(n,e){return n+Math.random()*(e-n)}function hg(n){return n*(.5-Math.random())}function ug(n){n!==void 0&&(kd=n);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dg(n){return n*na}function fg(n){return n*ho}function pg(n){return(n&n-1)===0&&n!==0}function mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Au={DEG2RAD:na,RAD2DEG:ho,generateUUID:So,clamp:Mt,euclideanModulo:Eu,mapLinear:ng,inverseLerp:ig,lerp:ia,damp:sg,pingpong:rg,smoothstep:og,smootherstep:ag,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:dg,radToDeg:fg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:xg,normalize:Xn,denormalize:oo},dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,w=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let C=Math.sqrt(T),A=Math.atan2(C,f*w);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let M=a*w;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new H,Vd=new Dn,mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],w=s[1],T=s[4],M=s[7],C=s[2],A=s[5],R=s[8];return r[0]=o*x+a*w+l*C,r[3]=o*m+a*T+l*A,r[6]=o*f+a*M+l*R,r[1]=c*x+h*w+u*C,r[4]=c*m+h*T+u*A,r[7]=c*f+h*M+u*R,r[2]=d*x+p*w+g*C,r[5]=d*m+p*T+g*A,r[8]=d*f+p*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new mt;function Cu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=aa("canvas");return n.style.display="block",n}var Hd={};function uo(n){n in Hd||(Hd[n]=!0,console.warn(n))}function tp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Gd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:ra,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Dt=vg();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,Fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=aa("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_g=0,fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yg=0,Ih=new H,Yt=class n extends ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qs,s=qs,r=qn,o=Ji,a=ii,l=Bi,c=n.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=So(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=pu;Yt.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,C=(f+1)/2,A=(h+d)/4,R=(u+x)/4,D=(g+m)/4;return T>M&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=R/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=D/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=D/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Yt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends Nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},la=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),ul.subVectors(this.max,Ko),Jr.subVectors(e.a,Ko),$r.subVectors(e.b,Ko),Kr.subVectors(e.c,Ko),zs.subVectors($r,Jr),ks.subVectors(Kr,$r),mr.subVectors(Jr,Kr);let t=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-mr.z,mr.y,zs.z,0,-zs.x,ks.z,0,-ks.x,mr.z,0,-mr.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-mr.y,mr.x,0];return!Lh(t,Jr,$r,Kr,ul)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,Jr,$r,Kr,ul))?!1:(dl.crossVectors(zs,ks),t=[dl.x,dl.y,dl.z],Lh(t,Jr,$r,Kr,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new H,new H,new H,new H,new H,new H,new H,new H],Di=new H,hl=new Zs,Jr=new H,$r=new H,Kr=new H,zs=new H,ks=new H,mr=new H,Ko=new H,ul=new H,dl=new H,gr=new H;function Lh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gr.fromArray(n,r);let a=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=e.dot(gr),c=t.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mg=new Zs,jo=new H,Dh=new H,Sr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(Dh)),this.expandByPoint(jo.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cs=new H,Uh=new H,fl=new H,Vs=new H,Fh=new H,pl=new H,Nh=new H,po=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uh.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(Uh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fl),a=Vs.dot(this.direction),l=-Vs.dot(fl),c=Vs.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uh).addScaledVector(fl,d),p}intersectSphere(e,t){cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,s,r){Fh.subVectors(t,e),pl.subVectors(i,e),Nh.crossVectors(Fh,pl);let o=this.direction.dot(Nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let l=a*this.direction.dot(pl.crossVectors(Vs,pl));if(l<0)return null;let c=a*this.direction.dot(Fh.cross(Vs));if(c<0||l+c>o)return null;let h=-a*Vs.dot(Nh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),o=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,Sg)}lookAt(e,t,i){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Hs.crossVectors(i,ui),Hs.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Hs.crossVectors(i,ui)),Hs.normalize(),ml.crossVectors(ui,Hs),s[0]=Hs.x,s[4]=ml.x,s[8]=ui.x,s[1]=Hs.y,s[5]=ml.y,s[9]=ui.y,s[2]=Hs.z,s[6]=ml.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],w=i[3],T=i[7],M=i[11],C=i[15],A=s[0],R=s[4],D=s[8],b=s[12],y=s[1],I=s[5],k=s[9],Z=s[13],J=s[2],se=s[6],Q=s[10],oe=s[14],G=s[3],de=s[7],ce=s[11],_e=s[15];return r[0]=o*A+a*y+l*J+c*G,r[4]=o*R+a*I+l*se+c*de,r[8]=o*D+a*k+l*Q+c*ce,r[12]=o*b+a*Z+l*oe+c*_e,r[1]=h*A+u*y+d*J+p*G,r[5]=h*R+u*I+d*se+p*de,r[9]=h*D+u*k+d*Q+p*ce,r[13]=h*b+u*Z+d*oe+p*_e,r[2]=g*A+x*y+m*J+f*G,r[6]=g*R+x*I+m*se+f*de,r[10]=g*D+x*k+m*Q+f*ce,r[14]=g*b+x*Z+m*oe+f*_e,r[3]=w*A+T*y+M*J+C*G,r[7]=w*R+T*I+M*se+C*de,r[11]=w*D+T*k+M*Q+C*ce,r[15]=w*b+T*Z+M*oe+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,T=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,M=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=t*w+i*T+s*M+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=w*R,e[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*R,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*f+i*l*f)*R,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*R,e[4]=T*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=M*R,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*f-t*u*f)*R,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*f+t*a*f)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*R,e[12]=C*R,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*R,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=l*c,T=l*h,M=l*u,C=i.x,A=i.y,R=i.z;return s[0]=(1-(x+f))*C,s[1]=(p+M)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+T)*R,s[9]=(m-w)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),a=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ui.copy(this);let c=1/r,h=1/o,u=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===oa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new H,Ui=new Rt,bg=new H(0,0,0),Sg=new H(1,1,1),Hs=new H,ml=new H,ui=new H,Xd=new Rt,qd=new Dn,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,Yd=new H,Qr=new Dn,hs=new Rt,gl=new H,Qo=new H,Tg=new H,Eg=new Dn,Zd=new H(1,0,0),Jd=new H(0,1,0),$d=new H(0,0,1),Kd={type:"added"},Ag={type:"removed"},eo={type:"childadded",child:null},Oh={type:"childremoved",child:null},Un=class n extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new ni,i=new Dn,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new mt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gl.copy(e):gl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Qo,gl,this.up):hs.lookAt(gl,Qo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(hs),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new H(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new H,us=new H,Bh=new H,ds=new H,to=new H,no=new H,jd=new H,zh=new H,kh=new H,Vh=new H,Hh=new kt,Gh=new kt,Wh=new kt,Xs=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),us.subVectors(i,t),Bh.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(us),l=Fi.dot(Bh),c=us.dot(us),h=us.dot(Bh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Hh.setScalar(0),Gh.setScalar(0),Wh.setScalar(0),Hh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hh,r.x),o.addScaledVector(Gh,r.y),o.addScaledVector(Wh,r.z),o}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),us.subVectors(e,t),Fi.cross(us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Fi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,i),no.subVectors(r,i),zh.subVectors(e,i);let l=to.dot(zh),c=no.dot(zh);if(l<=0&&c<=0)return t.copy(i);kh.subVectors(e,s);let h=to.dot(kh),u=no.dot(kh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(to,o);Vh.subVectors(e,r);let p=to.dot(Vh),g=no.dot(Vh);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(no,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return jd.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(jd,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=Eu(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Dt.workingToColorSpace(zn.copy(this),e),Math.round(Mt(zn.r*255,0,255))*65536+Math.round(Mt(zn.g*255,0,255))*256+Math.round(Mt(zn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=hn){Dt.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(xl);let i=ia(Gs.h,xl.h,t),s=ia(Gs.s,xl.s,t),r=ia(Gs.l,xl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new at;at.NAMES=np;var Cg=0,gs=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=So(),this.name="",this.type="Material",this.blending=yr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ca=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new H,vl=new dt,Rg=0,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),s=Xn(s,this.array),r=Xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var ha=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ua=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Cn=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pg=0,Si=new Rt,qh=new Un,io=new H,di=new Zs,ea=new Zs,An=new H,Yn=class n extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Cn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(di.min,ea.min),di.expandByPoint(An),An.addVectors(di.max,ea.max),di.expandByPoint(An)):(di.expandByPoint(ea.min),di.expandByPoint(ea.max))}di.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)An.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),An.add(io)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new H,l[D]=new H;let c=new H,h=new H,u=new H,d=new dt,p=new dt,g=new dt,x=new H,m=new H;function f(D,b,y){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(x),a[b].add(x),a[y].add(x),l[D].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,b=w.length;D<b;++D){let y=w[D],I=y.start,k=y.count;for(let Z=I,J=I+k;Z<J;Z+=3)f(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let T=new H,M=new H,C=new H,A=new H;function R(D){C.fromBufferAttribute(s,D),A.copy(C);let b=a[D];T.copy(b),T.sub(C.multiplyScalar(C.dot(b))).normalize(),M.crossVectors(A,b);let I=M.dot(l[D])<0?-1:1;o.setXYZW(D,T.x,T.y,T.z,I)}for(let D=0,b=w.length;D<b;++D){let y=w[D],I=y.start,k=y.count;for(let Z=I,J=I+k;Z<J;Z+=3)R(e.getX(Z+0)),R(e.getX(Z+1)),R(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qd=new Rt,xr=new po,_l=new Sr,ef=new H,yl=new H,Ml=new H,bl=new H,Yh=new H,Sl=new H,tf=new H,wl=new H,sn=class extends Un{constructor(e=new Yn,t=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yh.fromBufferAttribute(u,e),o?Sl.addScaledVector(Yh,h):Sl.addScaledVector(Yh.sub(t),h))}t.add(Sl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),xr.copy(e.ray).recast(e.near),!(_l.containsPoint(xr.origin)===!1&&(xr.intersectSphere(_l,ef)===null||xr.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),xr.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,C=T;M<C;M+=3){let A=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);s=Tl(this,f,e,i,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=Tl(this,o,e,i,c,h,u,w,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,C=T;M<C;M+=3){let A=M,R=M+1,D=M+2;s=Tl(this,f,e,i,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,T=m+1,M=m+2;s=Tl(this,o,e,i,c,h,u,w,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ig(n,e,t,i,s,r,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:n}}function Tl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,yl),n.getVertexPosition(l,Ml),n.getVertexPosition(c,bl);let h=Ig(n,e,t,i,yl,Ml,bl,tf);if(h){let u=new H;Xs.getBarycoord(tf,yl,Ml,bl,u),s&&(h.uv=Xs.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=Xs.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=Xs.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};Xs.getNormal(yl,Ml,bl,d.normal),h.face=d,h.barycoord=u}return h}var Js=class n extends Yn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(u,2));function g(x,m,f,w,T,M,C,A,R,D,b){let y=M/R,I=C/D,k=M/2,Z=C/2,J=A/2,se=R+1,Q=D+1,oe=0,G=0,de=new H;for(let ce=0;ce<Q;ce++){let _e=ce*I-Z;for(let Xe=0;Xe<se;Xe++){let it=Xe*y-k;de[x]=it*w,de[m]=_e*T,de[f]=J,c.push(de.x,de.y,de.z),de[x]=0,de[m]=0,de[f]=A>0?1:-1,h.push(de.x,de.y,de.z),u.push(Xe/R),u.push(1-ce/D),oe+=1}}for(let ce=0;ce<D;ce++)for(let _e=0;_e<R;_e++){let Xe=d+_e+se*ce,it=d+_e+se*(ce+1),ot=d+(_e+1)+se*(ce+1),Ke=d+(_e+1)+se*ce;l.push(Xe,it,Ke),l.push(it,ot,Ke),G+=6}a.addGroup(p,G,b),p+=G,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=Pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Lg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var ip={clone:Pr,merge:Vn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},da=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ws=new H,nf=new dt,sf=new dt,kn=class extends da{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},so=-90,ro=1,Bl=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new kn(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new kn(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new kn(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new kn(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new kn(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends Yt{constructor(e=[],t=Ar,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zl=class extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:vs});r.uniforms.tEquirect.value=t;let o=new sn(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=qn),new Bl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wi=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var pa=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ma=class extends Yt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ti,h=ti,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zh=new H,Ng=new H,Og=new mt,qi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zh.subVectors(i,t).cross(Ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Sr,Bg=new dt(.5,.5),El=new H,xo=class{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,o=new qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],T=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,f-g,C-w).normalize(),s[1].setComponents(c+o,p+h,f+g,C+w).normalize(),s[2].setComponents(c+a,p+u,f+x,C+T).normalize(),s[3].setComponents(c-a,p-u,f-x,C-T).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,f-m,C-M).normalize();else if(s[4].setComponents(c-l,p-d,f-m,C-M).normalize(),t===Ni)s[5].setComponents(c+l,p+d,f+m,C+M).normalize();else if(t===oa)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=Bg.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vo=class extends gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new H,Vl=new H,rf=new Rt,ta=new po,Al=new Sr,Jh=new H,of=new H,Hl=class extends Un{constructor(e=new Yn,t=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)kl.fromBufferAttribute(t,s-1),Vl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=kl.distanceTo(Vl);e.setAttribute("lineDistance",new Cn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;rf.copy(s).invert(),ta.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),w=h.getX(x+1),T=Cl(this,e,ta,l,f,w,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Cl(this,e,ta,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=Cl(this,e,ta,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Cl(this,e,ta,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),Vl.fromBufferAttribute(a,r),t.distanceSqToSegment(kl,Vl,Jh,of)>i)return;Jh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jh);if(!(c<e.near||c>e.far))return{distance:c,point:of.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var af=new H,lf=new H,ga=class extends Hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)af.fromBufferAttribute(t,s),lf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+af.distanceTo(lf);e.setAttribute("lineDistance",new Cn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xs=class extends Yt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xa=class extends Yt{constructor(e,t,i=js,s,r,o,a=ti,l=ti,c,h=co,u=1){if(h!==co&&h!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},va=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new dt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,s=[],r=[],o=[],a=new H,l=new Rt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Pu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Rl=new H,$h=new Pu,Kh=new Pu,jh=new Pu,wr=class extends Gl{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rl.subVectors(s[0],s[1]).add(s[0]),c=Rl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),$h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),jh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($h.calc(l),Kh.calc(l),jh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ti=class n extends Yn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-w,0),x.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let T=w+c*f,M=w+c*(f+1),C=w+1+c*(f+1),A=w+1+c*f;p.push(T,M,A),p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ei=class extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wl=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends Tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=e,a=2*t-i;break;case nu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=e,l=2*i-t;break;case nu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+w*o[c+C]+T*o[l+C]+M*o[u+C];return r}},Yl=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zl=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pl(t,this.TimeBufferType),this.values=Pl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pl(e.times,Array),values:Pl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ul;var $s=class extends fi{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=sa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Jl.prototype.ValueTypeName="color";var $l=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};$l.prototype.ValueTypeName="number";var Kl=class extends Tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends fi{constructor(e,t,i){super(e,t,i)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=sa;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sp=new Ql,ec=class{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qh=new Rt,cf=new H,hf=new H,ru=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ba=class extends da{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends ru{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var tc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Iu="\\[\\]\\.:\\/",kg=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",Vg="[^"+Iu.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),Gg=/(WCOD+)?/.source.replace("WCOD",Vg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),qg=new RegExp("^"+Hg+Gg+Wg+Xg+"$"),Yg=["material","materials","bones","map"],au=class{constructor(e,t,i){let s=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=qg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=au;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var uf=new Rt,Sa=class{constructor(e,t,i=0,s=1/0){this.ray=new po(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(e,t=!0,i=[]){return lu(e,this,i,t),i.sort(df),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)lu(e[s],this,i,t);return i.sort(df),i}};function df(n,e){return n.distance-e.distance}function lu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],e,t,!0)}}function Du(n,e,t,i){let s=Zg(i);switch(t){case _u:return n*e;case Mu:return n*e/s.components*s.byteLength;case mc:return n*e/s.components*s.byteLength;case bu:return n*e*2/s.components*s.byteLength;case gc:return n*e*2/s.components*s.byteLength;case yu:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case xc:return n*e*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case yc:return Math.max(n,8)*Math.max(e,8)/2;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(n){switch(n){case Bi:case mu:return{byteLength:1,components:1};case _o:case gu:case yo:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case js:case dc:case $i:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $g(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`struct PhysicalMaterial {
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
}`,$0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Kg,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:v0,color_vertex:_0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:C0,envmap_fragment:R0,envmap_common_pars_fragment:P0,envmap_pars_fragment:I0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:N0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:$0,lights_fragment_maps:K0,lights_fragment_end:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Tx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:Nx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:ev,cube_frag:tv,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:dv,meshlambert_frag:fv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:vv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Tv,shadow_vert:Ev,shadow_frag:Av,sprite_vert:Cv,sprite_frag:Rv},Ue={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ki={basic:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Vn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Vn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new at(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Vn([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Vn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Vn([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Vn([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Vn([Ue.common,Ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Vn([Ue.lights,Ue.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ki.physical={uniforms:Vn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var qc={r:0,b:0,g:0},Ir=new ni,Pv=new Rt;function Iv(n,e,t,i,s,r,o){let a=new at(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function x(T){let M=!1,C=g(T);C===null?f(a,l):C&&C.isColor&&(f(C,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===Ta)?(h===void 0&&(h=new sn(new Js(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Pr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ir.copy(M.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Ir)),h.material.toneMapped=Dt.getTransfer(C.colorSpace)!==zt,(u!==C||d!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new sn(new Ti(2,2),new Fn({name:"BackgroundMaterial",uniforms:Pr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(C.colorSpace)!==zt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,M){T.getRGB(qc,Ru(n)),i.buffers.color.setClear(qc.r,qc.g,qc.b,M,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:x,addToRenderList:m,dispose:w}}function Lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,I,k,Z,J){let se=!1,Q=u(Z,k,I);r!==Q&&(r=Q,c(r.object)),se=p(y,Z,k,J),se&&g(y,Z,k,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,M(y,I,k,Z),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,k){let Z=k.wireframe===!0,J=i[y.id];J===void 0&&(J={},i[y.id]=J);let se=J[I.id];se===void 0&&(se={},J[I.id]=se);let Q=se[Z];return Q===void 0&&(Q=d(l()),se[Z]=Q),Q}function d(y){let I=[],k=[],Z=[];for(let J=0;J<t;J++)I[J]=0,k[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:Z,object:y,attributes:{},index:null}}function p(y,I,k,Z){let J=r.attributes,se=I.attributes,Q=0,oe=k.getAttributes();for(let G in oe)if(oe[G].location>=0){let ce=J[G],_e=se[G];if(_e===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function g(y,I,k,Z){let J={},se=I.attributes,Q=0,oe=k.getAttributes();for(let G in oe)if(oe[G].location>=0){let ce=se[G];ce===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),J[G]=_e,Q++}r.attributes=J,r.attributesNum=Q,r.index=Z}function x(){let y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){let k=r.newAttributes,Z=r.enabledAttributes,J=r.attributeDivisors;k[y]=1,Z[y]===0&&(n.enableVertexAttribArray(y),Z[y]=1),J[y]!==I&&(n.vertexAttribDivisor(y,I),J[y]=I)}function w(){let y=r.newAttributes,I=r.enabledAttributes;for(let k=0,Z=I.length;k<Z;k++)I[k]!==y[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function T(y,I,k,Z,J,se,Q){Q===!0?n.vertexAttribIPointer(y,I,k,J,se):n.vertexAttribPointer(y,I,k,Z,J,se)}function M(y,I,k,Z){x();let J=Z.attributes,se=k.getAttributes(),Q=I.defaultAttributeValues;for(let oe in se){let G=se[oe];if(G.location>=0){let de=J[oe];if(de===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),de!==void 0){let ce=de.normalized,_e=de.itemSize,Xe=e.get(de);if(Xe===void 0)continue;let it=Xe.buffer,ot=Xe.type,Ke=Xe.bytesPerElement,j=ot===n.INT||ot===n.UNSIGNED_INT||de.gpuType===dc;if(de.isInterleavedBufferAttribute){let re=de.data,Le=re.stride,Qe=de.offset;if(re.isInstancedInterleavedBuffer){for(let Ie=0;Ie<G.locationSize;Ie++)f(G.location+Ie,re.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Ie=0;Ie<G.locationSize;Ie++)T(G.location+Ie,_e/G.locationSize,ot,ce,Le*Ke,(Qe+_e/G.locationSize*Ie)*Ke,j)}else{if(de.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)f(G.location+re,de.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);n.bindBuffer(n.ARRAY_BUFFER,it);for(let re=0;re<G.locationSize;re++)T(G.location+re,_e/G.locationSize,ot,ce,_e*Ke,_e/G.locationSize*re*Ke,j)}}else if(Q!==void 0){let ce=Q[oe];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(G.location,ce);break;case 3:n.vertexAttrib3fv(G.location,ce);break;case 4:n.vertexAttrib4fv(G.location,ce);break;default:n.vertexAttrib1fv(G.location,ce)}}}}w()}function C(){D();for(let y in i){let I=i[y];for(let k in I){let Z=I[k];for(let J in Z)h(Z[J].object),delete Z[J];delete I[k]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let k in I){let Z=I[k];for(let J in Z)h(Z[J].object),delete Z[J];delete I[k]}delete i[y.id]}function R(y){for(let I in i){let k=i[I];if(k[y.id]===void 0)continue;let Z=k[y.id];for(let J in Z)h(Z[J].object),delete Z[J];delete k[y.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Dv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ii&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Bi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$i&&!D)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:C,maxSamples:A}}function Fv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new qi,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,T=w*4,M=f.clippingState||null;l.value=M,M=h(g,d,T,p);for(let C=0;C!==T;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==x;++T,M+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Nv(n){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=Ar:a===hc&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===hc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var To=4,rp=[.125,.215,.35,.446,.526,.582],Ur=20,Uu=new ba,op=new at,Fu=null,Nu=0,Ou=0,Bu=!1,Dr=(1+Math.sqrt(5))/2,wo=1/Dr,ap=[new H(-Dr,wo,0),new H(Dr,wo,0),new H(-wo,0,Dr),new H(wo,0,Dr),new H(0,Dr,-wo),new H(0,Dr,wo),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ov=new H,Jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ov}=r;Fu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fu,Nu,Ou),this._renderer.xr.enabled=Bu,e.scissorTest=!1,Yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:yo,format:ii,colorSpace:br,depthBuffer:!1},s=lp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(r)),this._blurMaterial=zv(r,e,t)}return s}_compileMaterial(e){let t=new sn(this._lodPlanes[0],e);this._renderer.compile(t,Uu)}_sceneToCubeUV(e,t,i,s,r){let l=new kn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(op),u.toneMapping=_s,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ca({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),m=new sn(new Js,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(op),f=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;Yc(s,M*C,T>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ar||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new sn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Yc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ap[(s-r-1)%ap.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new sn(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ur-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ur;m>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);let f=[],w=0;for(let R=0;R<Ur;++R){let D=R/x,b=Math.exp(-D*D/2);f.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let M=this._sizeLods[s],C=3*M*(s>T-To?s-T+To:0),A=4*(this._cubeSize-M);Yc(t,C,A,3*M,2*M),l.setRenderTarget(t),l.render(u,Uu)}};function Bv(n){let e=[],t=[],i=[],s=n,r=n-To+1+rp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-To?l=rp[o-n+To-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),T=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,D=A>2?0:-1,b=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];w.set(b,x*g*A),T.set(d,m*g*A);let y=[A,A,A,A,A,A];M.set(y,f*g*A)}let C=new Yn;C.setAttribute("position",new Kt(w,x)),C.setAttribute("uv",new Kt(T,m)),C.setAttribute("faceIndex",new Kt(M,f)),e.push(C),s>To&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lp(n,e,t){let i=new Yi(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function zv(n,e,t){let i=new Float32Array(Ur),s=new H(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function cp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function hp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function kv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===hc,h=l===Ar||l===Cr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Jc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Jc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Vv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&uo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let T=0,M=w.length;T<M;T+=3){let C=w[T+0],A=w[T+1],R=w[T+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let T=0,M=w.length/3-1;T<M;T+=3){let C=T+0,A=T+1,R=T+2;d.push(C,A,A,R,R,C)}}else return;let m=new(Cu(d)?ua:ha)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,e,t){let i=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*C*4*u),R=new la(A,M,C,u);R.type=$i,R.needsUpdate=!0;let D=T*4;for(let y=0;y<u;y++){let I=m[y],k=f[y],Z=w[y],J=M*C*4*y;for(let se=0;se<I.count;se++){let Q=se*D;p===!0&&(s.fromBufferAttribute(I,se),A[J+Q+0]=s.x,A[J+Q+1]=s.y,A[J+Q+2]=s.z,A[J+Q+3]=0),g===!0&&(s.fromBufferAttribute(k,se),A[J+Q+4]=s.x,A[J+Q+5]=s.y,A[J+Q+6]=s.z,A[J+Q+7]=0),x===!0&&(s.fromBufferAttribute(Z,se),A[J+Q+8]=s.x,A[J+Q+9]=s.y,A[J+Q+10]=s.z,A[J+Q+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new dt(M,C)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function qv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Rp=new Yt,up=new xa(1,1),Pp=new la,Ip=new Ol,Lp=new fa,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kc(n,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;gp.set(i),n.uniformMatrix2fv(this.addr,!1,gp),_n(t,i)}}function jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;mp.set(i),n.uniformMatrix3fv(this.addr,!1,mp),_n(t,i)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;pp.set(i),n.uniformMatrix4fv(this.addr,!1,pp),_n(t,i)}}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function s_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(up.compareFunction=wu,r=up):r=Rp,t.setTexture2D(e||r,s)}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ip,s)}function h_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lp,s)}function u_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pp,s)}function d_(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(n,e){n.uniform1fv(this.addr,e)}function p_(n,e){let t=Ao(e,this.size,2);n.uniform2fv(this.addr,t)}function m_(n,e){let t=Ao(e,this.size,3);n.uniform3fv(this.addr,t)}function g_(n,e){let t=Ao(e,this.size,4);n.uniform4fv(this.addr,t)}function x_(n,e){let t=Ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v_(n,e){let t=Ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function __(n,e){let t=Ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y_(n,e){n.uniform1iv(this.addr,e)}function M_(n,e){n.uniform2iv(this.addr,e)}function b_(n,e){n.uniform3iv(this.addr,e)}function S_(n,e){n.uniform4iv(this.addr,e)}function w_(n,e){n.uniform1uiv(this.addr,e)}function T_(n,e){n.uniform2uiv(this.addr,e)}function E_(n,e){n.uniform3uiv(this.addr,e)}function A_(n,e){n.uniform4uiv(this.addr,e)}function C_(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rp,r[o])}function R_(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ip,r[o])}function P_(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lp,r[o])}function I_(n,e,t){let i=this.cache,s=e.length,r=Kc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pp,r[o])}function L_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return T_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d_(t.type)}},Vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L_(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function D_(n,e,t){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xp(t,c===void 0?new ku(a,n,e):new Vu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Hu(a),xp(t,u)),t=u}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);D_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var U_=37297,F_=0;function N_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _p=new mt;function O_(n){Dt._getMatrix(_p,Dt.workingColorSpace,n);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(e),a)}else return r}function B_(n,e){let t=O_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z_(n,e){let t;switch(e){case Nf:t="Linear";break;case Of:t="Reinhard";break;case Bf:t="Cineon";break;case zf:t="ACESFilmic";break;case Vf:t="AgX";break;case Hf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new H;function k_(){Dt.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function H_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ia(n){return n!==""}function Mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(n){return n.replace(W_,q_)}var X_=new Map;function q_(n,e){let t=xt[e];if(t===void 0){let i=X_.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(n){return n.replace(Y_,Z_)}function Z_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function J_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function $_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Cr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function j_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fu:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Ff:e="ENVMAP_BLENDING_ADD";break}return e}function Q_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ey(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J_(t),c=$_(t),h=K_(t),u=j_(t),d=Q_(t),p=V_(t),g=H_(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(m=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?xt.tonemapping_pars_fragment:"",t.toneMapping!==_s?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Gu(o),o=Mp(o,t),o=bp(o,t),a=Gu(a),a=Mp(a,t),a=bp(a,t),o=Sp(o),a=Sp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=w+m+o,M=w+f+a,C=vp(s,s.VERTEX_SHADER,T),A=vp(s,s.FRAGMENT_SHADER,M);s.attachShader(x,C),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",Z=s.getShaderInfoLog(C)||"",J=s.getShaderInfoLog(A)||"",se=k.trim(),Q=Z.trim(),oe=J.trim(),G=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,A);else{let ce=yp(s,C,"vertex"),_e=yp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+se+`
`+ce+`
`+_e)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(Q===""||oe==="")&&(de=!1);de&&(I.diagnostics={runnable:G,programLog:se,vertexShader:{log:Q,prefix:m},fragmentShader:{log:oe,prefix:f}})}s.deleteShader(C),s.deleteShader(A),D=new Eo(s,x),b=G_(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,U_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var ty=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xu(e),t.set(e,i)),i}},Xu=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};function ny(n,e,t,i,s,r,o){let a=new mo,l=new Wu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,k,Z){let J=k.fog,se=Z.geometry,Q=b.isMeshStandardMaterial?k.environment:null,oe=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),G=oe&&oe.mapping===Ta?oe.image.height:null,de=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ce=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,_e=ce!==void 0?ce.length:0,Xe=0;se.morphAttributes.position!==void 0&&(Xe=1),se.morphAttributes.normal!==void 0&&(Xe=2),se.morphAttributes.color!==void 0&&(Xe=3);let it,ot,Ke,j;if(de){let ie=Ki[de];it=ie.vertexShader,ot=ie.fragmentShader}else it=b.vertexShader,ot=b.fragmentShader,l.update(b),Ke=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);let re=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),Qe=Z.isInstancedMesh===!0,Ie=Z.isBatchedMesh===!0,ut=!!b.map,Ot=!!b.matcap,P=!!oe,Ft=!!b.aoMap,st=!!b.lightMap,Ze=!!b.bumpMap,Oe=!!b.normalMap,At=!!b.displacementMap,N=!!b.emissiveMap,ee=!!b.metalnessMap,ae=!!b.roughnessMap,Te=b.anisotropy>0,S=b.clearcoat>0,v=b.dispersion>0,L=b.iridescence>0,W=b.sheen>0,ne=b.transmission>0,X=Te&&!!b.anisotropyMap,fe=S&&!!b.clearcoatMap,te=S&&!!b.clearcoatNormalMap,Ee=S&&!!b.clearcoatRoughnessMap,Pe=L&&!!b.iridescenceMap,K=L&&!!b.iridescenceThicknessMap,Ae=W&&!!b.sheenColorMap,Ve=W&&!!b.sheenRoughnessMap,Me=!!b.specularMap,be=!!b.specularColorMap,Je=!!b.specularIntensityMap,U=ne&&!!b.transmissionMap,le=ne&&!!b.thicknessMap,ge=!!b.gradientMap,De=!!b.alphaMap,pe=b.alphaTest>0,E=!!b.alphaHash,z=!!b.extensions,$=_s;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&($=n.toneMapping);let he={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:ot,defines:b.defines,customVertexShaderID:Ke,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&Z._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&Z.instanceColor!==null,instancingMorph:Qe&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:br,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:Ot,envMap:P,envMapMode:P&&oe.mapping,envMapCubeUVHeight:G,aoMap:Ft,lightMap:st,bumpMap:Ze,normalMap:Oe,displacementMap:d&&At,emissiveMap:N,normalMapObjectSpace:Oe&&b.normalMapType===qf,normalMapTangentSpace:Oe&&b.normalMapType===Su,metalnessMap:ee,roughnessMap:ae,anisotropy:Te,anisotropyMap:X,clearcoat:S,clearcoatMap:fe,clearcoatNormalMap:te,clearcoatRoughnessMap:Ee,dispersion:v,iridescence:L,iridescenceMap:Pe,iridescenceThicknessMap:K,sheen:W,sheenColorMap:Ae,sheenRoughnessMap:Ve,specularMap:Me,specularColorMap:be,specularIntensityMap:Je,transmission:ne,transmissionMap:U,thicknessMap:le,gradientMap:ge,opaque:b.transparent===!1&&b.blending===yr&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:pe,alphaHash:E,combine:b.combine,mapUv:ut&&x(b.map.channel),aoMapUv:Ft&&x(b.aoMap.channel),lightMapUv:st&&x(b.lightMap.channel),bumpMapUv:Ze&&x(b.bumpMap.channel),normalMapUv:Oe&&x(b.normalMap.channel),displacementMapUv:At&&x(b.displacementMap.channel),emissiveMapUv:N&&x(b.emissiveMap.channel),metalnessMapUv:ee&&x(b.metalnessMap.channel),roughnessMapUv:ae&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:fe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:K&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(b.sheenRoughnessMap.channel),specularMapUv:Me&&x(b.specularMap.channel),specularColorMapUv:be&&x(b.specularColorMap.channel),specularIntensityMapUv:Je&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:De&&x(b.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Oe||Te),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!se.attributes.uv&&(ut||De),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:Z.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&Dt.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:N&&b.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:z&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&b.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function f(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(w(y,b),T(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function T(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let y=g[b.type],I;if(y){let k=Ki[y];I=ip.clone(k.uniforms)}else I=b.uniforms;return I}function C(b,y){let I;for(let k=0,Z=h.length;k<Z;k++){let J=h[k];if(J.cacheKey===y){I=J,++I.usedTimes;break}}return I===void 0&&(I=new ey(n,y,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function iy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ep(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||sy),i.length>1&&i.sort(d||Tp),s.length>1&&s.sort(d||Tp)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ry(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ep,n.set(i,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new at};break;case"SpotLight":t={position:new H,direction:new H,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ly=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hy(n){let e=new oy,t=ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Rt,o=new Rt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,T=0,M=0,C=0,A=0,R=0;c.sort(cy);for(let b=0,y=c.length;b<y;b++){let I=c[b],k=I.color,Z=I.intensity,J=I.distance,se=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*Z,u+=k.g*Z,d+=k.b*Z;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(I.sh.coefficients[Q],Z);R++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let oe=I.shadow,G=t.get(I);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=Q,p++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(k).multiplyScalar(Z),Q.distance=J,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,i.spot[x]=Q;let oe=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,oe.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=oe.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=se,M++}x++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(k).multiplyScalar(Z),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=Q,m++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let oe=I.shadow,G=t.get(I);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,G.shadowCameraNear=oe.camera.near,G.shadowCameraFar=oe.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=Q,g++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(Z),Q.groundColor.copy(I.groundColor).multiplyScalar(Z),i.hemi[f]=Q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==w||D.numPointShadows!==T||D.numSpotShadows!==M||D.numSpotMaps!==C||D.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=w,D.numPointShadows=T,D.numSpotShadows=M,D.numSpotMaps=C,D.numLightProbes=R,i.version=ly++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let T=c[f];if(T.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Ap(n){let e=new hy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(n),e.set(s,[a])):r>=o.length?(a=new Ap(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`;function py(n,e,t){let i=new xo,s=new dt,r=new dt,o=new kt,a=new Wl({depthPacking:Xf}),l=new Xl,c={},h=t.maxTextureSize,u={[Oi]:Nn,[Nn]:Oi,[xn]:xn},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Yn;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let f=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Z=f!==Zi&&this.type===Zi,J=f===Zi&&this.type!==Zi;for(let se=0,Q=A.length;se<Q;se++){let oe=A[se],G=oe.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let de=G.getFrameExtents();if(s.multiply(de),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,G.mapSize.y=r.y)),G.map===null||Z===!0||J===!0){let _e=this.type!==Zi?{minFilter:ti,magFilter:ti}:{};G.map!==null&&G.map.dispose(),G.map=new Yi(s.x,s.y,_e),G.map.texture.name=oe.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ce=G.getViewportCount();for(let _e=0;_e<ce;_e++){let Xe=G.getViewport(_e);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),k.viewport(o),G.updateMatrices(oe,_e),i=G.getFrustum(),M(R,D,G.camera,oe,this.type)}G.isPointLightShadow!==!0&&this.type===Zi&&w(G,D),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,I)};function w(A,R){let D=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,D,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,D,p,x,null)}function T(A,R,D,b){let y=null,I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let k=y.uuid,Z=R.uuid,J=c[k];J===void 0&&(J={},c[k]=J);let se=J[Z];se===void 0&&(se=y.clone(),J[Z]=se,R.addEventListener("dispose",C)),y=se}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Zi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=D}return y}function M(A,R,D,b,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Zi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),J=A.material;if(Array.isArray(J)){let se=Z.groups;for(let Q=0,oe=se.length;Q<oe;Q++){let G=se[Q],de=J[G.materialIndex];if(de&&de.visible){let ce=T(A,de,b,y);A.onBeforeShadow(n,A,R,D,Z,ce,G),n.renderBufferDirect(D,null,Z,ce,A,G),A.onAfterShadow(n,A,R,D,Z,ce,G)}}}else if(J.visible){let se=T(A,J,b,y);A.onBeforeShadow(n,A,R,D,Z,se,null),n.renderBufferDirect(D,null,Z,se,A,null),A.onAfterShadow(n,A,R,D,Z,se,null)}}let k=A.children;for(let Z=0,J=k.length;Z<J;Z++)M(k[Z],R,D,b,y)}function C(A){A.target.removeEventListener("dispose",C);for(let D in c){let b=c[D],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var my={[nc]:ic,[sc]:ac,[rc]:lc,[Mr]:oc,[ic]:nc,[ac]:sc,[lc]:rc,[oc]:Mr};function gy(n,e){function t(){let U=!1,le=new kt,ge=null,De=new kt(0,0,0,0);return{setMask:function(pe){ge!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),ge=pe)},setLocked:function(pe){U=pe},setClear:function(pe,E,z,$,he){he===!0&&(pe*=$,E*=$,z*=$),le.set(pe,E,z,$),De.equals(le)===!1&&(n.clearColor(pe,E,z,$),De.copy(le))},reset:function(){U=!1,ge=null,De.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,ge=null,De=null,pe=null;return{setReversed:function(E){if(le!==E){let z=e.get("EXT_clip_control");E?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),le=E;let $=pe;pe=null,this.setClear($)}},getReversed:function(){return le},setTest:function(E){E?re(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(E){ge!==E&&!U&&(n.depthMask(E),ge=E)},setFunc:function(E){if(le&&(E=my[E]),De!==E){switch(E){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=E}},setLocked:function(E){U=E},setClear:function(E){pe!==E&&(le&&(E=1-E),n.clearDepth(E),pe=E)},reset:function(){U=!1,ge=null,De=null,pe=null,le=!1}}}function s(){let U=!1,le=null,ge=null,De=null,pe=null,E=null,z=null,$=null,he=null;return{setTest:function(ie){U||(ie?re(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(ie){le!==ie&&!U&&(n.stencilMask(ie),le=ie)},setFunc:function(ie,ze,Fe){(ge!==ie||De!==ze||pe!==Fe)&&(n.stencilFunc(ie,ze,Fe),ge=ie,De=ze,pe=Fe)},setOp:function(ie,ze,Fe){(E!==ie||z!==ze||$!==Fe)&&(n.stencilOp(ie,ze,Fe),E=ie,z=ze,$=Fe)},setLocked:function(ie){U=ie},setClear:function(ie){he!==ie&&(n.clearStencil(ie),he=ie)},reset:function(){U=!1,le=null,ge=null,De=null,pe=null,E=null,z=null,$=null,he=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,T=null,M=null,C=null,A=null,R=new at(0,0,0),D=0,b=!1,y=null,I=null,k=null,Z=null,J=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,oe=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(G)[1]),Q=oe>=1):G.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Q=oe>=2);let de=null,ce={},_e=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),it=new kt().fromArray(_e),ot=new kt().fromArray(Xe);function Ke(U,le,ge,De){let pe=new Uint8Array(4),E=n.createTexture();n.bindTexture(U,E),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<ge;z++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(le+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return E}let j={};j[n.TEXTURE_2D]=Ke(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Mr),Ze(!1),Oe(cu),re(n.CULL_FACE),Ft(vs);function re(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Qe(U,le){return u[U]!==le?(n.bindFramebuffer(U,le),u[U]=le,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(U,le){let ge=p,De=!1;if(U){ge=d.get(le),ge===void 0&&(ge=[],d.set(le,ge));let pe=U.textures;if(ge.length!==pe.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let E=0,z=pe.length;E<z;E++)ge[E]=n.COLOR_ATTACHMENT0+E;ge.length=pe.length,De=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,De=!0);De&&n.drawBuffers(ge)}function ut(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Ot={[Ys]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[vf]:n.FUNC_REVERSE_SUBTRACT};Ot[_f]=n.MIN,Ot[yf]=n.MAX;let P={[Mf]:n.ZERO,[bf]:n.ONE,[Sf]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[wf]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function Ft(U,le,ge,De,pe,E,z,$,he,ie){if(U===vs){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(re(n.BLEND),x=!0),U!==gf){if(U!==m||ie!==b){if((f!==Ys||M!==Ys)&&(n.blendEquation(n.FUNC_ADD),f=Ys,M=Ys),ie)switch(U){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hu:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,T=null,C=null,A=null,R.set(0,0,0),D=0,m=U,b=ie}return}pe=pe||le,E=E||ge,z=z||De,(le!==f||pe!==M)&&(n.blendEquationSeparate(Ot[le],Ot[pe]),f=le,M=pe),(ge!==w||De!==T||E!==C||z!==A)&&(n.blendFuncSeparate(P[ge],P[De],P[E],P[z]),w=ge,T=De,C=E,A=z),($.equals(R)===!1||he!==D)&&(n.blendColor($.r,$.g,$.b,he),R.copy($),D=he),m=U,b=!1}function st(U,le){U.side===xn?Le(n.CULL_FACE):re(n.CULL_FACE);let ge=U.side===Nn;le&&(ge=!ge),Ze(ge),U.blending===yr&&U.transparent===!1?Ft(vs):Ft(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let De=U.stencilWrite;a.setTest(De),De&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),N(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Oe(U){U!==ff?(re(n.CULL_FACE),U!==I&&(U===cu?n.cullFace(n.BACK):U===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),I=U}function At(U){U!==k&&(Q&&n.lineWidth(U),k=U)}function N(U,le,ge){U?(re(n.POLYGON_OFFSET_FILL),(Z!==le||J!==ge)&&(n.polygonOffset(le,ge),Z=le,J=ge)):Le(n.POLYGON_OFFSET_FILL)}function ee(U){U?re(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function ae(U){U===void 0&&(U=n.TEXTURE0+se-1),de!==U&&(n.activeTexture(U),de=U)}function Te(U,le,ge){ge===void 0&&(de===null?ge=n.TEXTURE0+se-1:ge=de);let De=ce[ge];De===void 0&&(De={type:void 0,texture:void 0},ce[ge]=De),(De.type!==U||De.texture!==le)&&(de!==ge&&(n.activeTexture(ge),de=ge),n.bindTexture(U,le||j[U]),De.type=U,De.texture=le)}function S(){let U=ce[de];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){it.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),it.copy(U))}function Ve(U){ot.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function Me(U,le){let ge=c.get(le);ge===void 0&&(ge=new WeakMap,c.set(le,ge));let De=ge.get(U);De===void 0&&(De=n.getUniformBlockIndex(le,U.name),ge.set(U,De))}function be(U,le){let De=c.get(le).get(U);l.get(le)!==De&&(n.uniformBlockBinding(le,De,U.__bindingPointIndex),l.set(le,De))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},de=null,ce={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,T=null,M=null,C=null,A=null,R=new at(0,0,0),D=0,b=!1,y=null,I=null,k=null,Z=null,J=null,it.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Le,bindFramebuffer:Qe,drawBuffers:Ie,useProgram:ut,setBlending:Ft,setMaterial:st,setFlipSided:Ze,setCullFace:Oe,setLineWidth:At,setPolygonOffset:N,setScissorTest:ee,activeTexture:ae,bindTexture:Te,unbindTexture:S,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:Pe,texImage3D:K,updateUBOMapping:Me,uniformBlockBinding:be,texStorage2D:te,texStorage3D:Ee,texSubImage2D:W,texSubImage3D:ne,compressedTexSubImage2D:X,compressedTexSubImage3D:fe,scissor:Ae,viewport:Ve,reset:Je}}function xy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return p?new OffscreenCanvas(S,v):aa("canvas")}function x(S,v,L){let W=1,ne=Te(S);if((ne.width>L||ne.height>L)&&(W=L/Math.max(ne.width,ne.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let X=Math.floor(W*ne.width),fe=Math.floor(W*ne.height);u===void 0&&(u=g(X,fe));let te=v?g(X,fe):u;return te.width=X,te.height=fe,te.getContext("2d").drawImage(S,0,0,X,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+X+"x"+fe+")."),te}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){n.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(S,v,L,W,ne=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=v;if(v===n.RED&&(L===n.FLOAT&&(X=n.R32F),L===n.HALF_FLOAT&&(X=n.R16F),L===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.R8UI),L===n.UNSIGNED_SHORT&&(X=n.R16UI),L===n.UNSIGNED_INT&&(X=n.R32UI),L===n.BYTE&&(X=n.R8I),L===n.SHORT&&(X=n.R16I),L===n.INT&&(X=n.R32I)),v===n.RG&&(L===n.FLOAT&&(X=n.RG32F),L===n.HALF_FLOAT&&(X=n.RG16F),L===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RG8UI),L===n.UNSIGNED_SHORT&&(X=n.RG16UI),L===n.UNSIGNED_INT&&(X=n.RG32UI),L===n.BYTE&&(X=n.RG8I),L===n.SHORT&&(X=n.RG16I),L===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGB8UI),L===n.UNSIGNED_SHORT&&(X=n.RGB16UI),L===n.UNSIGNED_INT&&(X=n.RGB32UI),L===n.BYTE&&(X=n.RGB8I),L===n.SHORT&&(X=n.RGB16I),L===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),L===n.UNSIGNED_INT&&(X=n.RGBA32UI),L===n.BYTE&&(X=n.RGBA8I),L===n.SHORT&&(X=n.RGBA16I),L===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){let fe=ne?ra:Dt.getTransfer(W);L===n.FLOAT&&(X=n.RGBA32F),L===n.HALF_FLOAT&&(X=n.RGBA16F),L===n.UNSIGNED_BYTE&&(X=fe===zt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(S,v){let L;return S?v===null||v===js||v===Mo?L=n.DEPTH24_STENCIL8:v===$i?L=n.DEPTH32F_STENCIL8:v===_o&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===js||v===Mo?L=n.DEPTH_COMPONENT24:v===$i?L=n.DEPTH_COMPONENT32F:v===_o&&(L=n.DEPTH_COMPONENT16),L}function C(S,v){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==ti&&S.minFilter!==qn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function A(S){let v=S.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&h.delete(v)}function R(S){let v=S.target;v.removeEventListener("dispose",R),y(v)}function D(S){let v=i.get(S);if(v.__webglInit===void 0)return;let L=S.source,W=d.get(L);if(W){let ne=W[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(S),Object.keys(W).length===0&&d.delete(L)}i.remove(S)}function b(S){let v=i.get(S);n.deleteTexture(v.__webglTexture);let L=S.source,W=d.get(L);delete W[v.__cacheKey],o.memory.textures--}function y(S){let v=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let ne=0;ne<v.__webglFramebuffer[W].length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[W][ne]);else n.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)n.deleteFramebuffer(v.__webglFramebuffer[W]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=S.textures;for(let W=0,ne=L.length;W<ne;W++){let X=i.get(L[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(L[W])}i.remove(S)}let I=0;function k(){I=0}function Z(){let S=I;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),I+=1,S}function J(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function se(S,v){let L=i.get(S);if(S.isVideoTexture&&ee(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&L.__version!==S.version){let W=S.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(L,S,v);return}}else S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+v)}function Q(S,v){let L=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){j(L,S,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+v)}function oe(S,v){let L=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){j(L,S,v);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+v)}function G(S,v){let L=i.get(S);if(S.version>0&&L.__version!==S.version){re(L,S,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+v)}let de={[ps]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[lo]:n.MIRRORED_REPEAT},ce={[ti]:n.NEAREST,[Gf]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},_e={[Yf]:n.NEVER,[Qf]:n.ALWAYS,[Zf]:n.LESS,[wu]:n.LEQUAL,[Jf]:n.EQUAL,[jf]:n.GEQUAL,[$f]:n.GREATER,[Kf]:n.NOTEQUAL};function Xe(S,v){if(v.type===$i&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===qn||v.magFilter===uc||v.magFilter===Ea||v.magFilter===Ji||v.minFilter===qn||v.minFilter===uc||v.minFilter===Ea||v.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,de[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,de[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,de[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ce[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ce[v.minFilter]),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ti||v.minFilter!==Ea&&v.minFilter!==Ji||v.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function it(S,v){let L=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",A));let W=v.source,ne=d.get(W);ne===void 0&&(ne={},d.set(W,ne));let X=J(v);if(X!==S.__cacheKey){ne[X]===void 0&&(ne[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),ne[X].usedTimes++;let fe=ne[S.__cacheKey];fe!==void 0&&(ne[S.__cacheKey].usedTimes--,fe.usedTimes===0&&b(v)),S.__cacheKey=X,S.__webglTexture=ne[X].texture}return L}function ot(S,v,L){return Math.floor(Math.floor(S/L)/v)}function Ke(S,v,L,W){let X=S.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,L,W,v.data);else{X.sort((K,Ae)=>K.start-Ae.start);let fe=0;for(let K=1;K<X.length;K++){let Ae=X[fe],Ve=X[K],Me=Ae.start+Ae.count,be=ot(Ve.start,v.width,4),Je=ot(Ae.start,v.width,4);Ve.start<=Me+1&&be===Je&&ot(Ve.start+Ve.count-1,v.width,4)===be?Ae.count=Math.max(Ae.count,Ve.start+Ve.count-Ae.start):(++fe,X[fe]=Ve)}X.length=fe+1;let te=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let K=0,Ae=X.length;K<Ae;K++){let Ve=X[K],Me=Math.floor(Ve.start/4),be=Math.ceil(Ve.count/4),Je=Me%v.width,U=Math.floor(Me/v.width),le=be,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Je,U,le,ge,L,W,v.data)}S.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,te),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function j(S,v,L){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);let ne=it(S,v),X=v.source;t.bindTexture(W,S.__webglTexture,n.TEXTURE0+L);let fe=i.get(X);if(X.version!==fe.__version||ne===!0){t.activeTexture(n.TEXTURE0+L);let te=Dt.getPrimaries(Dt.workingColorSpace),Ee=v.colorSpace===ys?null:Dt.getPrimaries(v.colorSpace),Pe=v.colorSpace===ys||te===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let K=x(v.image,!1,s.maxTextureSize);K=ae(v,K);let Ae=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),Me=T(v.internalFormat,Ae,Ve,v.colorSpace,v.isVideoTexture);Xe(W,v);let be,Je=v.mipmaps,U=v.isVideoTexture!==!0,le=fe.__version===void 0||ne===!0,ge=X.dataReady,De=C(v,K);if(v.isDepthTexture)Me=M(v.format===bo,v.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,Me,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Me,K.width,K.height,0,Ae,Ve,null));else if(v.isDataTexture)if(Je.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,De,Me,Je[0].width,Je[0].height);for(let pe=0,E=Je.length;pe<E;pe++)be=Je[pe],U?ge&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Ae,Ve,be.data):t.texImage2D(n.TEXTURE_2D,pe,Me,be.width,be.height,0,Ae,Ve,be.data);v.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,De,Me,K.width,K.height),ge&&Ke(v,K,Ae,Ve)):t.texImage2D(n.TEXTURE_2D,0,Me,K.width,K.height,0,Ae,Ve,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Me,Je[0].width,Je[0].height,K.depth);for(let pe=0,E=Je.length;pe<E;pe++)if(be=Je[pe],v.format!==ii)if(Ae!==null)if(U){if(ge)if(v.layerUpdates.size>0){let z=Du(be.width,be.height,v.format,v.type);for(let $ of v.layerUpdates){let he=be.data.subarray($*z/be.data.BYTES_PER_ELEMENT,($+1)*z/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,$,be.width,be.height,1,Ae,he)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,K.depth,Ae,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Me,be.width,be.height,K.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,K.depth,Ae,Ve,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Me,be.width,be.height,K.depth,0,Ae,Ve,be.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,De,Me,Je[0].width,Je[0].height);for(let pe=0,E=Je.length;pe<E;pe++)be=Je[pe],v.format!==ii?Ae!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Ae,be.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Me,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ge&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Ae,Ve,be.data):t.texImage2D(n.TEXTURE_2D,pe,Me,be.width,be.height,0,Ae,Ve,be.data)}else if(v.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Me,K.width,K.height,K.depth),ge)if(v.layerUpdates.size>0){let pe=Du(K.width,K.height,v.format,v.type);for(let E of v.layerUpdates){let z=K.data.subarray(E*pe/K.data.BYTES_PER_ELEMENT,(E+1)*pe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,E,K.width,K.height,1,Ae,Ve,z)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Ae,Ve,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,K.width,K.height,K.depth,0,Ae,Ve,K.data);else if(v.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,De,Me,K.width,K.height,K.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Ae,Ve,K.data)):t.texImage3D(n.TEXTURE_3D,0,Me,K.width,K.height,K.depth,0,Ae,Ve,K.data);else if(v.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,De,Me,K.width,K.height);else{let pe=K.width,E=K.height;for(let z=0;z<De;z++)t.texImage2D(n.TEXTURE_2D,z,Me,pe,E,0,Ae,Ve,null),pe>>=1,E>>=1}}else if(Je.length>0){if(U&&le){let pe=Te(Je[0]);t.texStorage2D(n.TEXTURE_2D,De,Me,pe.width,pe.height)}for(let pe=0,E=Je.length;pe<E;pe++)be=Je[pe],U?ge&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ae,Ve,be):t.texImage2D(n.TEXTURE_2D,pe,Me,Ae,Ve,be);v.generateMipmaps=!1}else if(U){if(le){let pe=Te(K);t.texStorage2D(n.TEXTURE_2D,De,Me,pe.width,pe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ve,K)}else t.texImage2D(n.TEXTURE_2D,0,Me,Ae,Ve,K);m(v)&&f(W),fe.__version=X.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function re(S,v,L){if(v.image.length!==6)return;let W=it(S,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+L);let X=i.get(ne);if(ne.version!==X.__version||W===!0){t.activeTexture(n.TEXTURE0+L);let fe=Dt.getPrimaries(Dt.workingColorSpace),te=v.colorSpace===ys?null:Dt.getPrimaries(v.colorSpace),Ee=v.colorSpace===ys||fe===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Pe=v.isCompressedTexture||v.image[0].isCompressedTexture,K=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let E=0;E<6;E++)!Pe&&!K?Ae[E]=x(v.image[E],!0,s.maxCubemapSize):Ae[E]=K?v.image[E].image:v.image[E],Ae[E]=ae(v,Ae[E]);let Ve=Ae[0],Me=r.convert(v.format,v.colorSpace),be=r.convert(v.type),Je=T(v.internalFormat,Me,be,v.colorSpace),U=v.isVideoTexture!==!0,le=X.__version===void 0||W===!0,ge=ne.dataReady,De=C(v,Ve);Xe(n.TEXTURE_CUBE_MAP,v);let pe;if(Pe){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Je,Ve.width,Ve.height);for(let E=0;E<6;E++){pe=Ae[E].mipmaps;for(let z=0;z<pe.length;z++){let $=pe[z];v.format!==ii?Me!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,0,0,$.width,$.height,Me,$.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,Je,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,0,0,$.width,$.height,Me,be,$.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z,Je,$.width,$.height,0,Me,be,$.data)}}}else{if(pe=v.mipmaps,U&&le){pe.length>0&&De++;let E=Te(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Je,E.width,E.height)}for(let E=0;E<6;E++)if(K){U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Ae[E].width,Ae[E].height,Me,be,Ae[E].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Je,Ae[E].width,Ae[E].height,0,Me,be,Ae[E].data);for(let z=0;z<pe.length;z++){let he=pe[z].image[E].image;U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,0,0,he.width,he.height,Me,be,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,Je,he.width,he.height,0,Me,be,he.data)}}else{U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Me,be,Ae[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Je,Me,be,Ae[E]);for(let z=0;z<pe.length;z++){let $=pe[z];U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,0,0,Me,be,$.image[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,z+1,Je,Me,be,$.image[E])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),X.__version=ne.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Le(S,v,L,W,ne,X){let fe=r.convert(L.format,L.colorSpace),te=r.convert(L.type),Ee=T(L.internalFormat,fe,te,L.colorSpace),Pe=i.get(v),K=i.get(L);if(K.__renderTarget=v,!Pe.__hasExternalTextures){let Ae=Math.max(1,v.width>>X),Ve=Math.max(1,v.height>>X);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,X,Ee,Ae,Ve,v.depth,0,fe,te,null):t.texImage2D(ne,X,Ee,Ae,Ve,0,fe,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),N(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,ne,K.__webglTexture,0,At(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,ne,K.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(S,v,L){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer){let W=v.depthTexture,ne=W&&W.isDepthTexture?W.type:null,X=M(v.stencilBuffer,ne),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=At(v);N(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,X,v.width,v.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,S)}else{let W=v.textures;for(let ne=0;ne<W.length;ne++){let X=W[ne],fe=r.convert(X.format,X.colorSpace),te=r.convert(X.type),Ee=T(X.internalFormat,fe,te,X.colorSpace),Pe=At(v);L&&N(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ee,v.width,v.height):N(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),se(v.depthTexture,0);let ne=W.__webglTexture,X=At(v);if(v.depthTexture.format===co)N(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(v.depthTexture.format===bo)N(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ut(S){let v=i.get(S),L=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let W=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",ne)};W.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=W}if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let W=S.texture.mipmaps;W&&W.length>0?Ie(v.__webglFramebuffer[0],S):Ie(v.__webglFramebuffer,S)}else if(L){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),Qe(v.__webglDepthbuffer[W],S,!1);else{let ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,X)}}else{let W=S.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Qe(v.__webglDepthbuffer,S,!1);else{let ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(S,v,L){let W=i.get(S);v!==void 0&&Le(W.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&ut(S)}function P(S){let v=S.texture,L=i.get(S),W=i.get(v);S.addEventListener("dispose",R);let ne=S.textures,X=S.isWebGLCubeRenderTarget===!0,fe=ne.length>1;if(fe||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let te=0;te<6;te++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[te]=[];for(let Ee=0;Ee<v.mipmaps.length;Ee++)L.__webglFramebuffer[te][Ee]=n.createFramebuffer()}else L.__webglFramebuffer[te]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let te=0;te<v.mipmaps.length;te++)L.__webglFramebuffer[te]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(fe)for(let te=0,Ee=ne.length;te<Ee;te++){let Pe=i.get(ne[te]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&N(S)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let te=0;te<ne.length;te++){let Ee=ne[te];L.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[te]);let Pe=r.convert(Ee.format,Ee.colorSpace),K=r.convert(Ee.type),Ae=T(Ee.internalFormat,Pe,K,Ee.colorSpace,S.isXRRenderTarget===!0),Ve=At(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ae,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,L.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),Qe(L.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,v);for(let te=0;te<6;te++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)Le(L.__webglFramebuffer[te][Ee],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee);else Le(L.__webglFramebuffer[te],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let te=0,Ee=ne.length;te<Ee;te++){let Pe=ne[te],K=i.get(Pe),Ae=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Ae=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,K.__webglTexture),Xe(Ae,Pe),Le(L.__webglFramebuffer,S,Pe,n.COLOR_ATTACHMENT0+te,Ae,0),m(Pe)&&f(Ae)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,W.__webglTexture),Xe(te,v),v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)Le(L.__webglFramebuffer[Ee],S,v,n.COLOR_ATTACHMENT0,te,Ee);else Le(L.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,te,0);m(v)&&f(te),t.unbindTexture()}S.depthBuffer&&ut(S)}function Ft(S){let v=S.textures;for(let L=0,W=v.length;L<W;L++){let ne=v[L];if(m(ne)){let X=w(S),fe=i.get(ne).__webglTexture;t.bindTexture(X,fe),f(X),t.unbindTexture()}}}let st=[],Ze=[];function Oe(S){if(S.samples>0){if(N(S)===!1){let v=S.textures,L=S.width,W=S.height,ne=n.COLOR_BUFFER_BIT,X=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(S),te=v.length>1;if(te)for(let Pe=0;Pe<v.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ee=S.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Pe=0;Pe<v.length;Pe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Pe]);let K=i.get(v[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,L,W,0,0,L,W,ne,n.NEAREST),l===!0&&(st.length=0,Ze.length=0,st.push(n.COLOR_ATTACHMENT0+Pe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(st.push(X),Ze.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Pe=0;Pe<v.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Pe]);let K=i.get(v[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let v=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function At(S){return Math.min(s.maxSamples,S.samples)}function N(S){let v=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ee(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function ae(S,v){let L=S.colorSpace,W=S.format,ne=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||L!==br&&L!==ys&&(Dt.getTransfer(L)===zt?(W!==ii||ne!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function Te(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.setTexture2D=se,this.setTexture2DArray=Q,this.setTexture3D=oe,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=N}function vy(n,e){function t(i,s=ys){let r,o=Dt.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===_o)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===js)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===_u)return n.ALPHA;if(i===yu)return n.RGB;if(i===ii)return n.RGBA;if(i===co)return n.DEPTH_COMPONENT;if(i===bo)return n.DEPTH_STENCIL;if(i===Mu)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===bu)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===Aa||i===Ca||i===Ra||i===Pa)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===_c||i===yc||i===Mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Sc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Fc||i===Nc||i===Oc||i===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===kc||i===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fn({vertexShader:_y,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends ms{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new qu,f={},w=t.getContextAttributes(),T=null,M=null,C=[],A=[],R=new dt,D=null,b=new kn;b.viewport=new kt;let y=new kn;y.viewport=new kt;let I=[b,y],k=new tc,Z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=C[j];return re===void 0&&(re=new go,C[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=C[j];return re===void 0&&(re=new go,C[j]=re),re.getGripSpace()},this.getHand=function(j){let re=C[j];return re===void 0&&(re=new go,C[j]=re),re.getHandSpace()};function se(j){let re=A.indexOf(j.inputSource);if(re===-1)return;let Le=C[re];Le!==void 0&&(Le.update(j.inputSource,j.frame,c||o),Le.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",oe);for(let j=0;j<C.length;j++){let re=A[j];re!==null&&(A[j]=null,C[j].disconnect(re))}Z=null,J=null,m.reset();for(let j in f)delete f[j];e.setRenderTarget(T),p=null,d=null,u=null,s=null,M=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Qe=null,Ie=null;w.depth&&(Ie=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=w.stencil?bo:co,Qe=w.stencil?Mo:js);let ut={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Yi(d.textureWidth,d.textureHeight,{format:ii,type:Bi,depthTexture:new xa(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Yi(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(j){for(let re=0;re<j.removed.length;re++){let Le=j.removed[re],Qe=A.indexOf(Le);Qe>=0&&(A[Qe]=null,C[Qe].disconnect(Le))}for(let re=0;re<j.added.length;re++){let Le=j.added[re],Qe=A.indexOf(Le);if(Qe===-1){for(let ut=0;ut<C.length;ut++)if(ut>=A.length){A.push(Le),Qe=ut;break}else if(A[ut]===null){A[ut]=Le,Qe=ut;break}if(Qe===-1)break}let Ie=C[Qe];Ie&&Ie.connect(Le)}}let G=new H,de=new H;function ce(j,re,Le){G.setFromMatrixPosition(re.matrixWorld),de.setFromMatrixPosition(Le.matrixWorld);let Qe=G.distanceTo(de),Ie=re.projectionMatrix.elements,ut=Le.projectionMatrix.elements,Ot=Ie[14]/(Ie[10]-1),P=Ie[14]/(Ie[10]+1),Ft=(Ie[9]+1)/Ie[5],st=(Ie[9]-1)/Ie[5],Ze=(Ie[8]-1)/Ie[0],Oe=(ut[8]+1)/ut[0],At=Ot*Ze,N=Ot*Oe,ee=Qe/(-Ze+Oe),ae=ee*-Ze;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ae),j.translateZ(ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ie[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Te=Ot+ee,S=P+ee,v=At-ae,L=N+(Qe-ae),W=Ft*P/S*Te,ne=st*P/S*Te;j.projectionMatrix.makePerspective(v,L,W,ne,Te,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function _e(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let re=j.near,Le=j.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),k.near=y.near=b.near=re,k.far=y.far=b.far=Le,(Z!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,J=k.far),k.layers.mask=j.layers.mask|6,b.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;let Qe=j.parent,Ie=k.cameras;_e(k,Qe);for(let ut=0;ut<Ie.length;ut++)_e(Ie[ut],Qe);Ie.length===2?ce(k,b,y):k.projectionMatrix.copy(b.projectionMatrix),Xe(j,k,Qe)};function Xe(j,re,Le){Le===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(Le.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ho*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(j){return f[j]};let it=null;function ot(j,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let Le=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Qe=!1;Le.length!==k.cameras.length&&(k.cameras.length=0,Qe=!0);for(let P=0;P<Le.length;P++){let Ft=Le[P],st=null;if(p!==null)st=p.getViewport(Ft);else{let Oe=u.getViewSubImage(d,Ft);st=Oe.viewport,P===0&&(e.setRenderTargetTextures(M,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(M))}let Ze=I[P];Ze===void 0&&(Ze=new kn,Ze.layers.enable(P),Ze.viewport=new kt,I[P]=Ze),Ze.matrix.fromArray(Ft.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ft.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(st.x,st.y,st.width,st.height),P===0&&(k.matrix.copy(Ze.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Qe===!0&&k.cameras.push(Ze)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(Le[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Le.length;P++){let Ft=Le[P].camera;if(Ft){let st=f[Ft];st||(st=new va,f[Ft]=st);let Ze=u.getCameraImage(Ft);st.sourceTexture=Ze}}}}for(let Le=0;Le<C.length;Le++){let Qe=A[Le],Ie=C[Le];Qe!==null&&Ie!==void 0&&Ie.update(Qe,re,c||o)}it&&it(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ke=new Cp;Ke.setAnimationLoop(ot),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},Lr=new ni,My=new Rt;function by(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ru(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,T,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,w,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),T=w.envMap,M=w.envMapRotation;T&&(m.envMap.value=T,Lr.copy(M),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(Lr)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){let M=T.program;i.uniformBlockBinding(w,M)}function c(w,T){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(w,C);let A=e.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let T=u();w.__bindingPointIndex=T;let M=n.createBuffer(),C=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let T=s[w.id],M=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,R=M.length;A<R;A++){let D=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,y=D.length;b<y;b++){let I=D[b];if(p(I,A,b,C)===!0){let k=I.__offset,Z=Array.isArray(I.value)?I.value:[I.value],J=0;for(let se=0;se<Z.length;se++){let Q=Z[se],oe=x(Q);typeof Q=="number"||typeof Q=="boolean"?(I.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,k+J,I.__data)):Q.isMatrix3?(I.__data[0]=Q.elements[0],I.__data[1]=Q.elements[1],I.__data[2]=Q.elements[2],I.__data[3]=0,I.__data[4]=Q.elements[3],I.__data[5]=Q.elements[4],I.__data[6]=Q.elements[5],I.__data[7]=0,I.__data[8]=Q.elements[6],I.__data[9]=Q.elements[7],I.__data[10]=Q.elements[8],I.__data[11]=0):(Q.toArray(I.__data,J),J+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,T,M,C){let A=w.value,R=T+"_"+M;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let D=C[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(w){let T=w.uniforms,M=0,C=16;for(let R=0,D=T.length;R<D;R++){let b=Array.isArray(T[R])?T[R]:[T[R]];for(let y=0,I=b.length;y<I;y++){let k=b[y],Z=Array.isArray(k.value)?k.value:[k.value];for(let J=0,se=Z.length;J<se;J++){let Q=Z[J],oe=x(Q),G=M%C,de=G%oe.boundary,ce=G+de;M+=de,ce!==0&&C-ce<oe.storage&&(M+=C-ce),k.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=oe.storage}}}let A=M%C;return A>0&&(M+=C-A),w.__size=M,w.__cache={},this}function x(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){let T=w.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var $c=class{constructor(e={}){let{canvas:t=ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=hn;let A=0,R=0,D=null,b=-1,y=null,I=new kt,k=new kt,Z=null,J=new at(0),se=0,Q=t.width,oe=t.height,G=1,de=null,ce=null,_e=new kt(0,0,Q,oe),Xe=new kt(0,0,Q,oe),it=!1,ot=new xo,Ke=!1,j=!1,re=new Rt,Le=new H,Qe=new kt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Ot(){return D===null?G:1}let P=i;function Ft(_,F){return t.getContext(_,F)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let F="webgl2";if(P=Ft(F,_),P===null)throw Ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let st,Ze,Oe,At,N,ee,ae,Te,S,v,L,W,ne,X,fe,te,Ee,Pe,K,Ae,Ve,Me,be,Je;function U(){st=new Vv(P),st.init(),Me=new vy(P,st),Ze=new Uv(P,st,e,Me),Oe=new gy(P,st),Ze.reversedDepthBuffer&&d&&Oe.buffers.depth.setReversed(!0),At=new Wv(P),N=new iy,ee=new xy(P,st,Oe,N,Ze,Me,At),ae=new Nv(M),Te=new kv(M),S=new $g(P),be=new Lv(P,S),v=new Hv(P,S,At,be),L=new qv(P,v,S,At),K=new Xv(P,Ze,ee),te=new Fv(N),W=new ny(M,ae,Te,st,Ze,be,te),ne=new by(M,N),X=new ry,fe=new uy(st),Pe=new Iv(M,ae,Te,Oe,L,p,l),Ee=new py(M,L,Ze),Je=new Sy(P,At,Ze,Oe),Ae=new Dv(P,st,At),Ve=new Gv(P,st,At),At.programs=W.programs,M.capabilities=Ze,M.extensions=st,M.properties=N,M.renderLists=X,M.shadowMap=Ee,M.state=Oe,M.info=At}U();let le=new Yu(M,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=st.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=st.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(Q,oe,!1))},this.getSize=function(_){return _.set(Q,oe)},this.setSize=function(_,F,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=_,oe=F,t.width=Math.floor(_*G),t.height=Math.floor(F*G),q===!0&&(t.style.width=_+"px",t.style.height=F+"px"),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(Q*G,oe*G).floor()},this.setDrawingBufferSize=function(_,F,q){Q=_,oe=F,G=q,t.width=Math.floor(_*q),t.height=Math.floor(F*q),this.setViewport(0,0,_,F)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(_e)},this.setViewport=function(_,F,q,Y){_.isVector4?_e.set(_.x,_.y,_.z,_.w):_e.set(_,F,q,Y),Oe.viewport(I.copy(_e).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy(Xe)},this.setScissor=function(_,F,q,Y){_.isVector4?Xe.set(_.x,_.y,_.z,_.w):Xe.set(_,F,q,Y),Oe.scissor(k.copy(Xe).multiplyScalar(G).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(_){Oe.setScissorTest(it=_)},this.setOpaqueSort=function(_){de=_},this.setTransparentSort=function(_){ce=_},this.getClearColor=function(_){return _.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,q=!0){let Y=0;if(_){let B=!1;if(D!==null){let me=D.texture.format;B=me===xc||me===gc||me===mc}if(B){let me=D.texture.type,xe=me===Bi||me===js||me===_o||me===Mo||me===fc||me===pc,Re=Pe.getClearColor(),we=Pe.getClearAlpha(),qe=Re.r,He=Re.g,et=Re.b;xe?(g[0]=qe,g[1]=He,g[2]=et,g[3]=we,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=qe,x[1]=He,x[2]=et,x[3]=we,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}F&&(Y|=P.DEPTH_BUFFER_BIT),q&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Pe.dispose(),X.dispose(),fe.dispose(),N.dispose(),ae.dispose(),Te.dispose(),L.dispose(),be.dispose(),Je.dispose(),W.dispose(),le.dispose(),le.removeEventListener("sessionstart",Fe),le.removeEventListener("sessionend",Se),ye.stop()};function ge(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let _=At.autoReset,F=Ee.enabled,q=Ee.autoUpdate,Y=Ee.needsUpdate,B=Ee.type;U(),At.autoReset=_,Ee.enabled=F,Ee.autoUpdate=q,Ee.needsUpdate=Y,Ee.type=B}function pe(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function E(_){let F=_.target;F.removeEventListener("dispose",E),z(F)}function z(_){$(_),N.remove(_)}function $(_){let F=N.get(_).programs;F!==void 0&&(F.forEach(function(q){W.releaseProgram(q)}),_.isShaderMaterial&&W.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,q,Y,B,me){F===null&&(F=Ie);let xe=B.isMesh&&B.matrixWorld.determinant()<0,Re=Ct(_,F,q,Y,B);Oe.setMaterial(Y,xe);let we=q.index,qe=1;if(Y.wireframe===!0){if(we=v.getWireframeAttribute(q),we===void 0)return;qe=2}let He=q.drawRange,et=q.attributes.position,ke=He.start*qe,wt=(He.start+He.count)*qe;me!==null&&(ke=Math.max(ke,me.start*qe),wt=Math.min(wt,(me.start+me.count)*qe)),we!==null?(ke=Math.max(ke,0),wt=Math.min(wt,we.count)):et!=null&&(ke=Math.max(ke,0),wt=Math.min(wt,et.count));let Ht=wt-ke;if(Ht<0||Ht===1/0)return;be.setup(B,Y,Re,q,we);let It,yt=Ae;if(we!==null&&(It=S.get(we),yt=Ve,yt.setIndex(It)),B.isMesh)Y.wireframe===!0?(Oe.setLineWidth(Y.wireframeLinewidth*Ot()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(B.isLine){let $e=Y.linewidth;$e===void 0&&($e=1),Oe.setLineWidth($e*Ot()),B.isLineSegments?yt.setMode(P.LINES):B.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else B.isPoints?yt.setMode(P.POINTS):B.isSprite&&yt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))yt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let $e=B._multiDrawStarts,Et=B._multiDrawCounts,pt=B._multiDrawCount,nn=we?S.get(we).bytesPerElement:1,Mi=N.get(Y).currentProgram.getUniforms();for(let In=0;In<pt;In++)Mi.setValue(P,"_gl_DrawID",In),yt.render($e[In]/nn,Et[In])}else if(B.isInstancedMesh)yt.renderInstances(ke,Ht,B.count);else if(q.isInstancedBufferGeometry){let $e=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,$e);yt.renderInstances(ke,Ht,Et)}else yt.render(ke,Ht)};function he(_,F,q){_.transparent===!0&&_.side===xn&&_.forceSinglePass===!1?(_.side=Nn,_.needsUpdate=!0,Ce(_,F,q),_.side=Oi,_.needsUpdate=!0,Ce(_,F,q),_.side=xn):Ce(_,F,q)}this.compile=function(_,F,q=null){q===null&&(q=_),f=fe.get(q),f.init(F),T.push(f),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),_!==q&&_.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let Y=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let me=B.material;if(me)if(Array.isArray(me))for(let xe=0;xe<me.length;xe++){let Re=me[xe];he(Re,q,B),Y.add(Re)}else he(me,q,B),Y.add(me)}),f=T.pop(),Y},this.compileAsync=function(_,F,q=null){let Y=this.compile(_,F,q);return new Promise(B=>{function me(){if(Y.forEach(function(xe){N.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){B(_);return}setTimeout(me,10)}st.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ie=null;function ze(_){ie&&ie(_)}function Fe(){ye.stop()}function Se(){ye.start()}let ye=new Cp;ye.setAnimationLoop(ze),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(_){ie=_,le.setAnimationLoop(_),_===null?ye.stop():ye.start()},le.addEventListener("sessionstart",Fe),le.addEventListener("sessionend",Se),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,F,D),f=fe.get(_,T.length),f.init(F),T.push(f),re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ot.setFromProjectionMatrix(re,Ni,F.reversedDepth),j=this.localClippingEnabled,Ke=te.init(this.clippingPlanes,j),m=X.get(_,w.length),m.init(),w.push(m),le.enabled===!0&&le.isPresenting===!0){let me=M.xr.getDepthSensingMesh();me!==null&&Ne(me,F,-1/0,M.sortObjects)}Ne(_,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(de,ce),ut=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ut&&Pe.addToRenderList(m,_),this.info.render.frame++,Ke===!0&&te.beginShadows();let q=f.state.shadowsArray;Ee.render(q,_,F),Ke===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){let me=F.cameras;if(B.length>0)for(let xe=0,Re=me.length;xe<Re;xe++){let we=me[xe];ue(Y,B,_,we)}ut&&Pe.render(_);for(let xe=0,Re=me.length;xe<Re;xe++){let we=me[xe];Ge(m,_,we,we.viewport)}}else B.length>0&&ue(Y,B,_,F),ut&&Pe.render(_),Ge(m,_,F);D!==null&&R===0&&(ee.updateMultisampleRenderTarget(D),ee.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(M,_,F),be.resetDefaultState(),b=-1,y=null,T.pop(),T.length>0?(f=T[T.length-1],Ke===!0&&te.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ne(_,F,q,Y){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ot.intersectsSprite(_)){Y&&Qe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(re);let xe=L.update(_),Re=_.material;Re.visible&&m.push(_,xe,Re,q,Qe.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ot.intersectsObject(_))){let xe=L.update(_),Re=_.material;if(Y&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Qe.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(_.matrixWorld).applyMatrix4(re)),Array.isArray(Re)){let we=xe.groups;for(let qe=0,He=we.length;qe<He;qe++){let et=we[qe],ke=Re[et.materialIndex];ke&&ke.visible&&m.push(_,xe,ke,q,Qe.z,et)}}else Re.visible&&m.push(_,xe,Re,q,Qe.z,null)}}let me=_.children;for(let xe=0,Re=me.length;xe<Re;xe++)Ne(me[xe],F,q,Y)}function Ge(_,F,q,Y){let B=_.opaque,me=_.transmissive,xe=_.transparent;f.setupLightsView(q),Ke===!0&&te.setGlobalState(M.clippingPlanes,q),Y&&Oe.viewport(I.copy(Y)),B.length>0&&ve(B,F,q),me.length>0&&ve(me,F,q),xe.length>0&&ve(xe,F,q),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function ue(_,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Yi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?yo:Bi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let me=f.state.transmissionRenderTarget[Y.id],xe=Y.viewport||I;me.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);let Re=M.getRenderTarget(),we=M.getActiveCubeFace(),qe=M.getActiveMipmapLevel();M.setRenderTarget(me),M.getClearColor(J),se=M.getClearAlpha(),se<1&&M.setClearColor(16777215,.5),M.clear(),ut&&Pe.render(q);let He=M.toneMapping;M.toneMapping=_s;let et=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Ke===!0&&te.setGlobalState(M.clippingPlanes,Y),ve(_,q,Y),ee.updateMultisampleRenderTarget(me),ee.updateRenderTargetMipmap(me),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let wt=0,Ht=F.length;wt<Ht;wt++){let It=F[wt],yt=It.object,$e=It.geometry,Et=It.material,pt=It.group;if(Et.side===xn&&yt.layers.test(Y.layers)){let nn=Et.side;Et.side=Nn,Et.needsUpdate=!0,We(yt,q,Y,$e,Et,pt),Et.side=nn,Et.needsUpdate=!0,ke=!0}}ke===!0&&(ee.updateMultisampleRenderTarget(me),ee.updateRenderTargetMipmap(me))}M.setRenderTarget(Re,we,qe),M.setClearColor(J,se),et!==void 0&&(Y.viewport=et),M.toneMapping=He}function ve(_,F,q){let Y=F.isScene===!0?F.overrideMaterial:null;for(let B=0,me=_.length;B<me;B++){let xe=_[B],Re=xe.object,we=xe.geometry,qe=xe.group,He=xe.material;He.allowOverride===!0&&Y!==null&&(He=Y),Re.layers.test(q.layers)&&We(Re,F,q,we,He,qe)}}function We(_,F,q,Y,B,me){_.onBeforeRender(M,F,q,Y,B,me),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(M,F,q,Y,_,me),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=Nn,B.needsUpdate=!0,M.renderBufferDirect(q,F,Y,B,_,me),B.side=Oi,B.needsUpdate=!0,M.renderBufferDirect(q,F,Y,B,_,me),B.side=xn):M.renderBufferDirect(q,F,Y,B,_,me),_.onAfterRender(M,F,q,Y,B,me)}function Ce(_,F,q){F.isScene!==!0&&(F=Ie);let Y=N.get(_),B=f.state.lights,me=f.state.shadowsArray,xe=B.state.version,Re=W.getParameters(_,B.state,me,F,q),we=W.getProgramCacheKey(Re),qe=Y.programs;Y.environment=_.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(_.isMeshStandardMaterial?Te:ae).get(_.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,qe===void 0&&(_.addEventListener("dispose",E),qe=new Map,Y.programs=qe);let He=qe.get(we);if(He!==void 0){if(Y.currentProgram===He&&Y.lightsStateVersion===xe)return tt(_,Re),He}else Re.uniforms=W.getUniforms(_),_.onBeforeCompile(Re,M),He=W.acquireProgram(Re,we),qe.set(we,He),Y.uniforms=Re.uniforms;let et=Y.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(et.clippingPlanes=te.uniform),tt(_,Re),Y.needsLights=St(_),Y.lightsStateVersion=xe,Y.needsLights&&(et.ambientLightColor.value=B.state.ambient,et.lightProbe.value=B.state.probe,et.directionalLights.value=B.state.directional,et.directionalLightShadows.value=B.state.directionalShadow,et.spotLights.value=B.state.spot,et.spotLightShadows.value=B.state.spotShadow,et.rectAreaLights.value=B.state.rectArea,et.ltc_1.value=B.state.rectAreaLTC1,et.ltc_2.value=B.state.rectAreaLTC2,et.pointLights.value=B.state.point,et.pointLightShadows.value=B.state.pointShadow,et.hemisphereLights.value=B.state.hemi,et.directionalShadowMap.value=B.state.directionalShadowMap,et.directionalShadowMatrix.value=B.state.directionalShadowMatrix,et.spotShadowMap.value=B.state.spotShadowMap,et.spotLightMatrix.value=B.state.spotLightMatrix,et.spotLightMap.value=B.state.spotLightMap,et.pointShadowMap.value=B.state.pointShadowMap,et.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=He,Y.uniformsList=null,He}function bt(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=Eo.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function tt(_,F){let q=N.get(_);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Ct(_,F,q,Y,B){F.isScene!==!0&&(F=Ie),ee.resetTextureUnits();let me=F.fog,xe=Y.isMeshStandardMaterial?F.environment:null,Re=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:br,we=(Y.isMeshStandardMaterial?Te:ae).get(Y.envMap||xe),qe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),et=!!q.morphAttributes.position,ke=!!q.morphAttributes.normal,wt=!!q.morphAttributes.color,Ht=_s;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ht=M.toneMapping);let It=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=It!==void 0?It.length:0,$e=N.get(Y),Et=f.state.lights;if(Ke===!0&&(j===!0||_!==y)){let En=_===y&&Y.id===b;te.setState(Y,_,En)}let pt=!1;Y.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Et.state.version||$e.outputColorSpace!==Re||B.isBatchedMesh&&$e.batching===!1||!B.isBatchedMesh&&$e.batching===!0||B.isBatchedMesh&&$e.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&$e.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&$e.instancing===!1||!B.isInstancedMesh&&$e.instancing===!0||B.isSkinnedMesh&&$e.skinning===!1||!B.isSkinnedMesh&&$e.skinning===!0||B.isInstancedMesh&&$e.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&$e.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&$e.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&$e.instancingMorph===!1&&B.morphTexture!==null||$e.envMap!==we||Y.fog===!0&&$e.fog!==me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==te.numPlanes||$e.numIntersection!==te.numIntersection)||$e.vertexAlphas!==qe||$e.vertexTangents!==He||$e.morphTargets!==et||$e.morphNormals!==ke||$e.morphColors!==wt||$e.toneMapping!==Ht||$e.morphTargetsCount!==yt)&&(pt=!0):(pt=!0,$e.__version=Y.version);let nn=$e.currentProgram;pt===!0&&(nn=Ce(Y,F,B));let Mi=!1,In=!1,Us=!1,Gt=nn.getUniforms(),Qn=$e.uniforms;if(Oe.useProgram(nn.program)&&(Mi=!0,In=!0,Us=!0),Y.id!==b&&(b=Y.id,In=!0),Mi||y!==_){Oe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Gt.setValue(P,"projectionMatrix",_.projectionMatrix),Gt.setValue(P,"viewMatrix",_.matrixWorldInverse);let Ln=Gt.map.cameraPosition;Ln!==void 0&&Ln.setValue(P,Le.setFromMatrixPosition(_.matrixWorld)),Ze.logarithmicDepthBuffer&&Gt.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Gt.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,In=!0,Us=!0)}if(B.isSkinnedMesh){Gt.setOptional(P,B,"bindMatrix"),Gt.setOptional(P,B,"bindMatrixInverse");let En=B.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Gt.setValue(P,"boneTexture",En.boneTexture,ee))}B.isBatchedMesh&&(Gt.setOptional(P,B,"batchingTexture"),Gt.setValue(P,"batchingTexture",B._matricesTexture,ee),Gt.setOptional(P,B,"batchingIdTexture"),Gt.setValue(P,"batchingIdTexture",B._indirectTexture,ee),Gt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Gt.setValue(P,"batchingColorTexture",B._colorsTexture,ee));let Wn=q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&K.update(B,q,nn),(In||$e.receiveShadow!==B.receiveShadow)&&($e.receiveShadow=B.receiveShadow,Gt.setValue(P,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qn.envMap.value=we,Qn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Qn.envMapIntensity.value=F.environmentIntensity),In&&(Gt.setValue(P,"toneMappingExposure",M.toneMappingExposure),$e.needsLights&&ft(Qn,Us),me&&Y.fog===!0&&ne.refreshFogUniforms(Qn,me),ne.refreshMaterialUniforms(Qn,Y,G,oe,f.state.transmissionRenderTarget[_.id]),Eo.upload(P,bt($e),Qn,ee)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Eo.upload(P,bt($e),Qn,ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Gt.setValue(P,"center",B.center),Gt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Gt.setValue(P,"normalMatrix",B.normalMatrix),Gt.setValue(P,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let En=Y.uniformsGroups;for(let Ln=0,Yr=En.length;Ln<Yr;Ln++){let os=En[Ln];Je.update(os,nn),Je.bind(os,nn)}}return nn}function ft(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function St(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,F,q){let Y=N.get(_);Y.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),N.get(_.texture).__webglTexture=F,N.get(_.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){let q=N.get(_);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let Zt=P.createFramebuffer();this.setRenderTarget=function(_,F=0,q=0){D=_,A=F,R=q;let Y=!0,B=null,me=!1,xe=!1;if(_){let we=N.get(_);if(we.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(we.__webglFramebuffer===void 0)ee.setupRenderTarget(_);else if(we.__hasExternalTextures)ee.rebindTextures(_,N.get(_.texture).__webglTexture,N.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let et=_.depthTexture;if(we.__boundDepthTexture!==et){if(et!==null&&N.has(et)&&(_.width!==et.image.width||_.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(_)}}let qe=_.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(xe=!0);let He=N.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(He[F])?B=He[F][q]:B=He[F],me=!0):_.samples>0&&ee.useMultisampledRTT(_)===!1?B=N.get(_).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[q]:B=He,I.copy(_.viewport),k.copy(_.scissor),Z=_.scissorTest}else I.copy(_e).multiplyScalar(G).floor(),k.copy(Xe).multiplyScalar(G).floor(),Z=it;if(q!==0&&(B=Zt),Oe.bindFramebuffer(P.FRAMEBUFFER,B)&&Y&&Oe.drawBuffers(_,B),Oe.viewport(I),Oe.scissor(k),Oe.setScissorTest(Z),me){let we=N.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,q)}else if(xe){let we=F;for(let qe=0;qe<_.textures.length;qe++){let He=N.get(_.textures[qe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qe,He.__webglTexture,q,we)}}else if(_!==null&&q!==0){let we=N.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,we.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(_,F,q,Y,B,me,xe,Re=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=N.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){Oe.bindFramebuffer(P.FRAMEBUFFER,we);try{let qe=_.textures[Re],He=qe.format,et=qe.type;if(!Ze.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-Y&&q>=0&&q<=_.height-B&&(_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Re),P.readPixels(F,q,Y,B,Me.convert(He),Me.convert(et),me))}finally{let qe=D!==null?N.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(P.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(_,F,q,Y,B,me,xe,Re=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=N.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we)if(F>=0&&F<=_.width-Y&&q>=0&&q<=_.height-B){Oe.bindFramebuffer(P.FRAMEBUFFER,we);let qe=_.textures[Re],He=qe.format,et=qe.type;if(!Ze.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,me.byteLength,P.STREAM_READ),_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Re),P.readPixels(F,q,Y,B,Me.convert(He),Me.convert(et),0);let wt=D!==null?N.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(P.FRAMEBUFFER,wt);let Ht=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tp(P,Ht,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,me),P.deleteBuffer(ke),P.deleteSync(Ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,q=0){let Y=Math.pow(2,-q),B=Math.floor(_.image.width*Y),me=Math.floor(_.image.height*Y),xe=F!==null?F.x:0,Re=F!==null?F.y:0;ee.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,xe,Re,B,me),Oe.unbindTexture()};let mn=P.createFramebuffer(),Tn=P.createFramebuffer();this.copyTextureToTexture=function(_,F,q=null,Y=null,B=0,me=null){me===null&&(B!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=B,B=0):me=0);let xe,Re,we,qe,He,et,ke,wt,Ht,It=_.isCompressedTexture?_.mipmaps[me]:_.image;if(q!==null)xe=q.max.x-q.min.x,Re=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,qe=q.min.x,He=q.min.y,et=q.isBox3?q.min.z:0;else{let Wn=Math.pow(2,-B);xe=Math.floor(It.width*Wn),Re=Math.floor(It.height*Wn),_.isDataArrayTexture?we=It.depth:_.isData3DTexture?we=Math.floor(It.depth*Wn):we=1,qe=0,He=0,et=0}Y!==null?(ke=Y.x,wt=Y.y,Ht=Y.z):(ke=0,wt=0,Ht=0);let yt=Me.convert(F.format),$e=Me.convert(F.type),Et;F.isData3DTexture?(ee.setTexture3D(F,0),Et=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),Et=P.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),Et=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let pt=P.getParameter(P.UNPACK_ROW_LENGTH),nn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=P.getParameter(P.UNPACK_SKIP_PIXELS),In=P.getParameter(P.UNPACK_SKIP_ROWS),Us=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,It.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,It.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,et);let Gt=_.isDataArrayTexture||_.isData3DTexture,Qn=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){let Wn=N.get(_),En=N.get(F),Ln=N.get(Wn.__renderTarget),Yr=N.get(En.__renderTarget);Oe.bindFramebuffer(P.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let os=0;os<we;os++)Gt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,N.get(_).__webglTexture,B,et+os),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,N.get(F).__webglTexture,me,Ht+os)),P.blitFramebuffer(qe,He,xe,Re,ke,wt,xe,Re,P.DEPTH_BUFFER_BIT,P.NEAREST);Oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||N.has(_)){let Wn=N.get(_),En=N.get(F);Oe.bindFramebuffer(P.READ_FRAMEBUFFER,mn),Oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tn);for(let Ln=0;Ln<we;Ln++)Gt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wn.__webglTexture,B,et+Ln):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wn.__webglTexture,B),Qn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,En.__webglTexture,me,Ht+Ln):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,En.__webglTexture,me),B!==0?P.blitFramebuffer(qe,He,xe,Re,ke,wt,xe,Re,P.COLOR_BUFFER_BIT,P.NEAREST):Qn?P.copyTexSubImage3D(Et,me,ke,wt,Ht+Ln,qe,He,xe,Re):P.copyTexSubImage2D(Et,me,ke,wt,qe,He,xe,Re);Oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qn?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Et,me,ke,wt,Ht,xe,Re,we,yt,$e,It.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,me,ke,wt,Ht,xe,Re,we,yt,It.data):P.texSubImage3D(Et,me,ke,wt,Ht,xe,Re,we,yt,$e,It):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,me,ke,wt,xe,Re,yt,$e,It.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,me,ke,wt,It.width,It.height,yt,It.data):P.texSubImage2D(P.TEXTURE_2D,me,ke,wt,xe,Re,yt,$e,It);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),P.pixelStorei(P.UNPACK_SKIP_ROWS,In),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Us),me===0&&F.generateMipmaps&&P.generateMipmap(Et),Oe.unbindTexture()},this.initRenderTarget=function(_){N.get(_).__webglFramebuffer===void 0&&ee.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ee.setTextureCube(_,0):_.isData3DTexture?ee.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ee.setTexture2DArray(_,0):ee.setTexture2D(_,0),Oe.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,Oe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Co=`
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
`;function Dp(n){let e=Co.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=Co.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return Co;let i=n?10:14,s=n?16:28;return Co.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+Co.slice(t)}var Up=`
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
`;function Fp(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,l],c)=>t[c?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-l/.18)*e.height)),t.stroke();let i=new xs(e);return i.anisotropy=4,i}var Np=`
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
`,Op=`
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
`,Bp=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,zp=`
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
`,kp=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function Vp(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,l=a?-1:1,c=o.p.map((h,u)=>u%3===0?l*(h-s+.111):u%3===2&&a?r-h:h);e.push({...o,p:c,side:l,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function Hp(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,l=n.right.p,c=new Float32Array((o+1)*(r+1)*3);function h(p,g,x,m,f,w){let T=p[g],M=p[g+x],C=m===0?2*T-M:p[g-x],A=m+2>f?2*M-T:p[g+x*2];return T+.5*w*(M-C+w*(2*C-5*T+4*M-A+w*(3*(T-M)+A-C)))}let u={p:new Float32Array((o+1)*(a+1)*3),i:[]},d={p:new Float32Array(u.p.length),i:[]};for(let[p,g]of[[u,l],[d,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=o;m++){let f=Math.min(s-1,Math.floor(m/2));for(let w=0;w<3;w++)c[(x*(o+1)+m)*3+w]=h(g,(x*(s+1)+f)*3+w,3,f,s,m/2-f)}for(let x=0;x<=a;x++){let m=Math.min(r-1,Math.floor(x/i));for(let f=0;f<=o;f++){let w=x*(o+1)+f;for(let T=0;T<3;T++)p.p[3*w+T]=h(c,(m*(o+1)+f)*3+T,(o+1)*3,m,r,x/i-m);if(f<o&&x<a){let T=w+o+1;p===u?p.i.push(w,w+1,T+1,w,T+1,T):p.i.push(w,T+1,w+1,w,T,T+1)}}}}return{N:o,M:a,right:u,left:d,split:n.split,rx:2,ry:i}}var Ms=Object.freeze({width:210,height:297,caliper:.175}),Ua=Ms.width/Ms.height,Gp=2.8,jc=Gp*Ua,Zn=2/Ua,Wp=Ms.caliper*Gp/Ms.height,Qc=Ms.caliper*2/Ms.width,Ai=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100}),Da=Zn/(14/5);function eh(n){let{width:e,height:t}=n.image||{};return e&&t*5===e*7&&(n.repeat.y=Da,n.offset.y=(1-Da)*.5),n}function Xp(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,l,c)=>{for(let h=0;h<=e;h++){let u=h*(n+1),d=r(u),p=a[u];s[0]=p;for(let x=1;x<=n;x++){let m=r(u+x)-r(u+x-1);s[x]=a[u+x];let f=s[x]-s[x-1]+m*c;i[x]=i[x-1]+Math.sqrt(m*m*l*l+f*f)}let g=jc/i[n];o[u]=d;for(let x=1,m=1;x<=n;x++){let f=x*i[n]/n;for(;m<n&&i[m]<f;)m++;let w=(f-i[m-1])/(i[m]-i[m-1]);o[u+x]=d+g*(r(u+m-1)*(1-w)+r(u+m)*w-d),a[u+x]=p+g*(s[m-1]*(1-w)+s[m]*w-p)}}}}var{PI:yn,sin:Tt,cos:Mn,exp:bs,max:Nr,min:Ss,sqrt:qp}=Math,ji=n=>Nr(0,Ss(1,+n||0)),th=16776956;function wy(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let l=0;l<n;l++){let c=(l+a*n)*4,h=t(l,a,r);i[c]=i[c+1]=i[c+2]=Ss(255,Nr(0,h)),i[c+3]=255}let o=new ma(i,n,e,ii);return o.wrapS=o.wrapT=ps,o.generateMipmaps=!0,o.magFilter=qn,o.minFilter=Ji,o.anisotropy=4,o.needsUpdate=!0,o}function Po(n,e){let t=n.material;n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function Fa(n,e){let t=new Yn;return t.setAttribute("position",new Cn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Ro(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=(o*e+a)*3,c=a?l-3:l,h=a===e-1?l:l+3,u=o?l-3*e:l,d=o===t-1?l:l+3*e,p=s[h]-s[c],g=s[h+1]-s[c+1],x=s[h+2]-s[c+2],m=s[d]-s[u],f=s[d+1]-s[u+1],w=s[d+2]-s[u+2],T=g*w-x*f,M=x*m-p*w,C=p*f-g*m,A=i/qp(Nr(1e-22,T*T+M*M+C*C));r[l]=T*A,r[l+1]=M*A,r[l+2]=C*A}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function Fr(n,e,t,i,s=!0){let r=new sn(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Ty={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function Yp(n,e,t){let i=new Map,s=[];function r(h,u){let d=u+"-"+h;return i.has(d)||i.set(d,{key:h,side:u,p:[],i:[]}),i.get(d)}for(let h of e==="bindings"?Vp(n):n[e]){let u=h.side||0,d=r(h.mat,u),p=d.p.length/3;h.print&&(d.print=h.print);for(let g of h.p)d.p.push(g);for(let g of h.i)d.i.push(g+p)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],l=[];o.shading=[];for(let h of n.threadpaths[e]){let u=new wr(h.pts.map(w=>new H(...w)),!1,"catmullrom",.5),d=u.getLength(),p=3,g=Math.max(10,Math.ceil(d/(e==="closed"?.00182:.00245))),x=u.computeFrenetFrames(g,!1),m=u.getSpacedPoints(g),f=e==="closed"?12:9;if(e==="closed"){d<.1&&l.push(m[0],m[g]);for(let w=2;w<g-1;w+=5){let T=m[w],M=Tt(T.y*1317+T.z*728)*yn,C=x.normals[w],A=x.binormals[w],R=x.tangents[w],D=C.clone().multiplyScalar(Mn(M)).addScaledVector(A,Tt(M)),b=T.clone().addScaledVector(D,h.r*.88),y=b.clone().addScaledVector(D,h.r*(.64+.31*Tt(T.y*2574))),I=y.clone().lerp(b,.34).addScaledVector(R,.0013);y.addScaledVector(R,.0031+.0017*Mn(M)),a.push(...b.toArray(),...I.toArray(),...I.toArray(),...y.toArray())}}for(let w=0;w<p;w++){let T=o.p.length/3;for(let M=0;M<=g;M++){let C=M*d/g,A=C*yn*2/.0164+2*yn*w/p+.082*Tt(C*136),R=h.r*(1+.036*Tt(C*184)+.017*Tt(C*563)),D=.962+.045*Mn(4.1*w+.7)+.026*Tt(C*97+w),b=.47*R,y=.58*R,I=m[M],k=x.normals[M],Z=x.binormals[M];for(let J=0;J<f;J++){let se=J*2*yn/f+A,Q=b*Mn(A)+y*Mn(se),oe=b*Tt(A)+y*Tt(se);o.p.push(I.x+Q*k.x+oe*Z.x,I.y+Q*k.y+oe*Z.y,I.z+Q*k.z+oe*Z.z);let de=(.76+.24*Mn(se-A))*D;if(o.shading.push(de,de*(1+.07*Tt(w*2)),de),M){let ce=T+M*f+J,_e=T+M*f+(J+1)%f;o.i.push(ce-f,_e-f,ce,_e-f,_e,ce)}}}}}if(a.length){let h=new Yn;h.setAttribute("position",new Cn(a,3));let u=new ga(h,new vo({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));u.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(u)}let c;for(let{side:h,key:u,p:d,i:p,shading:g,print:x}of i.values()){let m=new Ei({color:Ty[u]||th,roughness:u==="\u041D\u0438\u0442\u044C"?.73:.87,side:xn});if(u==="\u0421\u0433\u0438\u0431\u044B"&&l.length)for(let T=0;T<d.length;T+=3){if(d[T]>-.99)continue;let M=16;for(let C of l){let A=(d[T+1]-C.y)*102,R=(d[T+2]-C.z)*131;M=Ss(M,A*A+R*R)}d[T]+=.00106*bs(-M)*Ss(1,(-.99-d[T])*170)}let f=Fa(d,p);if(g&&(f.setAttribute("color",new Cn(g,3)),m.vertexColors=!0),u==="\u041F\u0435\u0447\u0430\u0442\u044C"){let T=[],M=x||d;for(let C=0;C<M.length;C+=3)T.push((M[C]-.031)/1.979+.5,M[C+1]/2.846+.5);f.setAttribute("uv",new Cn(T,2))}if(u==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let T=[];for(let M=0;M<d.length;M+=3)T.push((h||1)*d[M]*2.85+d[M+2],d[M+1]*2.85+d[M+2]);f.setAttribute("uv",new Cn(T,2))}let w=Fr(t,u,f,m,!0);w.userData.board=h,u==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(c=w),h&&s.push({obj:w,side:h})}return{boards:s,title:c}}function Zp(n){let e=new wi;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=Yp(n,"closed",e);return{group:e,cover:i=>i&&Po(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function Jp(n,e=!1){let t=new wi;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:l,ry:c}=Hp(n,e),h=(s+1)*(i+1),{boards:u,title:d}=Yp(n,"bindings",t),p=[-1,1].map(E=>{let $=new Ti(1,1,12,1),he=Fr(t,"\u0428\u0430\u0440\u043D\u0438\u0440",$,new Ei({color:13220516,side:xn,roughness:.9}));return he.userData.board=E,()=>{let ie=$.attributes.position;for(let ze=0;ze<=12;ze++){let Fe=ze/12,Se=.084*(1-Fe)+(.119*ce+.004*_e)*Fe,ye=.046*(1-Fe)+(g+.119*_e-.004*ce)*Fe+.003*Tt(Fe*yn);ie.setXYZ(ze,E*Se,1.398,ye),ie.setXYZ(ze+12+1,E*Se,-1.398,ye)}ie.needsUpdate=!0,$.computeVertexNormals(),$.boundingSphere=null}}),g=n.base,x=n.pulp;function m(E){return new Ei({color:th,roughness:.84,side:E,shadowSide:xn,vertexColors:!0})}function f(E,z,$){let he=E<0?r:o,ie=Fa(he.p,he.i);ie.attributes.position.setUsage(Rr);let ze=new Float32Array(2*h),Fe=new Float32Array(2*h),Se=new Float32Array(3*h);for(let Ge=0;Ge<h;Ge++){let ue=Ge%(i+1)/i,ve=Math.floor(Ge/(i+1))/s;ze[2*Ge]=E<0?1-ue:ue,Fe[2*Ge]=1-ze[2*Ge],ze[2*Ge+1]=Fe[2*Ge+1]=ve;let We=1-.32*bs(-60*ue)-.045*bs(-15*ue)-.018*Math.pow(ue,15);Se[3*Ge]=Se[3*Ge+1]=Se[3*Ge+2]=We}ie.setAttribute("color",new Kt(Se,3)),ie.setAttribute("uv",new Kt(ze,2));let ye=Fr(t,z,ie,m(Oi)),Ne={s:E,geo:ie,face:ye};if(ye.material.userData.paper=!0,ye.userData.board=E,$){let Ge=new Yn;Ge.setIndex(ie.getIndex());for(let ue of["position","normal","color"])Ge.setAttribute(ue,ie.attributes[ue]);Ge.setAttribute("uv",new Kt(Fe,2)),Ne.verso=Fr(t,z+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",Ge,m(Nn),!1),Ne.verso.userData.board=E,ye.material.userData.back={value:null},Ne.verso.material.userData.back={value:null},Ne.verso.material.userData.paper=!0}return Ne}let w=f(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),T=f(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),M=f(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),C=f(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),A=f(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0);function R(E,z,$){Po(E.face,z),Po(E.verso,$),E.face.material.userData.back.value=$||null,E.verso.material.userData.back.value=z||null}let D=[w.face,T.face,w.verso,T.verso],b=[];for(let E=0;E<i;E++)b.push(E);for(let E=0;E<s;E++)b.push(E*(i+1)+i);for(let E=i;E>=0;E--)b.push(s*(i+1)+E);let y=b.length,I=b.filter(E=>E%(i+1)%l===0&&Math.floor(E/(i+1))%c===0),k=I.length,Z=189,J=wy(256,512,(E,z,$)=>{let he=z>>3;return[187,215,237,245,249,241,231,199][z%8]+8*($()-.5)+5*Tt(he*2.455)+2*Mn(.5*E+he)});function se(E){let z=new Float32Array(3*k*(Z+1)),$=new Float32Array(2*k*(Z+1)),he=[],ie=new Float32Array(z.length);for(let Se=0;Se<=Z;Se++)for(let ye=0;ye<k;ye++){let Ne=Se*k+ye;$[2*Ne]=ye/(k-1)*7,$[2*Ne+1]=Se/192;let Ge=Math.floor(Se/3),ue=[.64,1,.94][Se%3]*(.977+.023*Mn(1.32*Ge))*(Ge%8===0&&Se%3===0?.81:1);ie[3*Ne]=ue,ie[3*Ne+1]=ue*.996,ie[3*Ne+2]=ue*.984,Se<Z&&ye<k-1&&(E>0?he.push(Ne,Ne+1,Ne+1+k,Ne,Ne+1+k,Ne+k):he.push(Ne,Ne+1+k,Ne+1,Ne,Ne+k,Ne+1+k))}let ze=Fa(z,he);ze.setAttribute("uv",new Kt($,2)),ze.setAttribute("color",new Kt(ie,3));let Fe=new Ei({map:J,color:16776696,roughness:.8,vertexColors:!0,side:xn});return Fr(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",ze,Fe).userData.board=E,{g:ze,s:E}}let Q=[se(-1),se(1)];function oe(E){let z=[],$=new Float32Array(y*6);for(let Se=1;Se<y;Se++){let ye=Se*2;z.push(ye-2,ye-1,ye,ye,ye-1,ye+1)}let he=Fa($,z),ie=new Ei({color:th,roughness:.78,side:xn}),ze=Fr(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",he,ie,!1);ze.userData.board=E.s,ze.userData.moving=E===A;let Fe=E.verso.geometry;Fe.setAttribute("position",E.geo.attributes.position.clone().setUsage(Rr)),E.rim=ze,E.thicken=()=>{let Se=E.geo.attributes.position.array,ye=E.geo.attributes.normal.array,Ne=Fe.attributes.position.array,Ge=he.attributes.position.array;for(let ue=0;ue<Se.length;ue++)Ne[ue]=Se[ue]-Wp*ye[ue];for(let ue=0;ue<y;ue++){let ve=3*b[ue];for(let We=0;We<3;We++)Ge[ue*6+We]=Se[ve+We],Ge[ue*6+3+We]=Ne[ve+We]}he.attributes.position.needsUpdate=Fe.attributes.position.needsUpdate=!0,he.computeVertexNormals(),he.boundingSphere=Fe.boundingSphere=null}}[w,T,A].forEach(oe);let G,de,ce,_e,Xe,it=new Float32Array(h),ot=new Float32Array(h),Ke=new Float32Array(h),j=new Float32Array(h),re=Xp(i,s,o.p),Le=new Float32Array(h),Qe=new Float32Array(h),Ie=Q.flatMap(({s:E})=>[0,.47].map(z=>{let $=E<0?r:o,he=Fa($.p,$.i),ie=new Ei({color:z?th:16382196,roughness:.82,side:xn}),ze=Fr(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",he,ie);return ze.userData.board=E,ze.userData.wind=z?.69:.36,{g:he,s:E,lift:z,slip:ze}}));function ut({g:E,s:z,lift:$,slip:he}){let ie=z>0?it:ot,ze=z>0?Le:Qe,Fe=z<0?G:1-G;if(he.visible=Fe>.024&&Xe>0,!he.visible)return;let Se=E.attributes.position.array;for(let ye=0;ye<h;ye++){let Ne=ye%(i+1)/i,Ge=(z>0?Ke:j)[ye],ue=o.p[ye*3+1],ve=ze[ye],We=ve*($?.11:.23),Ce=We*Ne;Se[ye*3]=z*(Ge+Ce)*ce,Se[ye*3+1]=ue*(1+We*.33),Se[ye*3+2]=ie[ye]+_e*(Ge+Ce)-.0036-(1-$)*ve}Ro(E,i+1,s+1,z)}function Ot(E,z,$){let he=z/1.4,ie=(1-$*he)*.5,ze=2.3*$+G*7,Fe=.014*E**4*(.81+.19*Tt(3*z+ze))+(.031*ie**5+.017*(1-ie)**6)*E**3+.006*he**8*(1-bs(-4*E)),Se=Ss(1,($>0?1-G:G)*18)*Ss(1,Xe*3.9)*(1+.34*Xe);return Fe*Se}function P(){let E=i+1;for(let z=0;z<=i;z++){let $=z/i,he=(G-a)*x*(1-bs(-10*$)),ie=Xe*.115*Tt(yn*$)*(1.25-.65*$),ze=ce+(1-ce)*bs(-12*$);for(let Fe=z;Fe<h;Fe+=E){let Se=o.p[Fe*3+1],ye=yn*G*10,Ge=(.65*Xe+.23*Math.abs(G-a))*$*$*(.012*Tt(3.2*Se+2*$+ye)+.003*Mn(6*Se-$*3));Le[Fe]=Ot($,Se,1),Qe[Fe]=Ot($,Se,-1),it[Fe]=g+Nr(.003,(o.p[Fe*3+2]-g-he+ie+Ge+Le[Fe])*ze),ot[Fe]=g+Nr(.003,(r.p[Fe*3+2]-g+he+ie-.86*Ge+Qe[Fe])*ze)}}re(Ke,it,ce,_e),re(j,ot,ce,_e)}function Ft({g:E,s:z}){let $=E.attributes.position.array,he=z<0?ot:it,ie=z<0?Qe:Le,ze=z<0?G:1-G,Fe=3*Nr(1,Math.round(ze*63));E.setDrawRange(0,6*(k-1)*Fe);for(let Se=0;Se<=Fe;Se++){let ye=Math.floor(Se/3),Ne=Se%3,Ge=(ye+[0,.19,.82][Ne])/(Fe/3),ue=Ge+.0017*Tt(ye*.785398)*Tt(Ge*yn),ve=(1-ue)*(.004+.008*ze),We=.0015*Tt(ye*.77)+64e-5*Mn(ye*2.71)+.00125*Tt(ue*11)+29e-5*(ye%8-3.5),Ce=Se===Fe?0:Ne===0?-49e-5:24e-5,bt=.116*(1-ue),tt=We*(1-ue*ue*ue*ue);for(let Ct=0;Ct<k;Ct++){let ft=I[Ct],St=3*(Se*k+Ct),Zt=(z>0?Ke:j)[ft],mn=o.p[ft*3+1],Tn=ft%(i+1)/i,_=ue*ie[ft]*.23,F=bt*bs(-8*Tn)+Tn*(ve+tt+Ce+_);$[St]=z*(Zt+F)*ce,$[St+1]=mn*(1+_*.33+.58*Ce+5e-4*(1-ue)+.53*tt+46e-5*Tt(ye*1.2+3*Zt)*(1-ue));let q=Ss(.55*(he[ft]-g),.004*(1-bs(-4*Zt))+.014*Tn**4);$[St+2]=g+_e*(Zt+F)+ue*(he[ft]-g-ie[ft]-.0036*Ss(1,ie[ft]*1e3))+(ue**5-ue)*q}}Ro(E,k,Fe+1,z)}let st=new Float32Array(153),Ze=!1,Oe=0,At=1,N=.18;function ee(E){if(!n.elastic)return;let z=Math.acos(1-2*(Ze?1-E:E))*48/yn,$=Math.min(47,Math.floor(z)),he=z-$,ie=n.elastic[$],ze=n.elastic[$+1],Fe=Ze?-1:1;for(let Se=0;Se<153;Se++)st[Se]=Fe*(ie[Se]+he*(ze[Se]-ie[Se]))}function ae(E,z){let $=E*16,he=z*8,ie=Math.min(15,$|0),ze=Math.min(7,he|0),Fe=$-ie,Se=he-ze,ye=ze*17+ie,Ne=st;return(Ne[ye]*(1-Fe)+Ne[ye+1]*Fe)*(1-Se)+(Ne[ye+17]*(1-Fe)+Ne[ye+18]*Fe)*Se}function Te({s:E,geo:z,verso:$,thicken:he},ie,ze,Fe,Se,ye){let Ne=z.attributes.position.array,Ge=Tt(yn*ie),ue=yn*ie,ve=Fe?1:-1;Se&&(ze*=Math.abs(Mn(ue)),ee(ie));let We=.66*qp(ze),Ce=.052,bt=yn*.952*Math.pow(ze,.53);for(let tt=0;tt<=s;tt++){let Ct=tt/s,ft=0,St=0,Zt=0,mn=(Se?ie>.5:E<0)?j:Ke,Tn=mn[tt*(i+1)+i]+1.4;for(let _=0;_<=i;_++){let F=_+tt*(i+1),q=F*3,Y=_/i,B=mn[F],me=o.p[q+1],xe=0,Re=(B+ve*me-Tn+We)*Math.SQRT1_2;if(ze>0&&Re>0){let we=Ss(bt,Re/Ce),qe=Nr(0,Re-Ce*we),He=(Ce*Tt(we)+qe*Mn(we)-Re)*Math.SQRT1_2;B+=He,me+=ve*He,xe=Ce*(1-Mn(we))+qe*Tt(we)}if(Se){if(!_)ft=B*ce*(1-2*ie),St=it[F]*(1-ie)+ot[F]*ie+B*_e,Zt=de;else{let He=Y-.5/i,et=(it[F]-it[F-1])/(Ke[F]-Ke[F-1])+_e,ke=(ot[F]-ot[F-1])/(j[F]-j[F-1])+_e,wt=Math.atan2(et,ce),Ht=yn-Math.atan2(ke,ce),It=Ge*((1.67*Mn(ue)+.94)*(He-.44)+.37*Tt(yn*(1.45*He-.48*ie))-.17),yt=(N-.5)*2*(Ct-.5),$e=Ze?1-ie:ie,Et=Ge*((.24+.49*He)*yt+.086*Tt(3*ue+1.4*He)),pt=.088*Ge*He**2*Tt(12*$e-3.5*He-2*yt)*Math.exp(-3.2*($e-.73)**2),nn=.027*Ge*He**3*Tt(4*ue+3*Ct+2*He);Zt=wt*(1-ie)+Ht*ie+At*(.87*It+(Ze?-1:1)*(.87*Et+pt)+nn+ae(He,Ct)*(.24+.76*He))*(1-bs(-8*He))*(1-.48*de),Zt=Math.max(wt,Math.min(Ht,Zt));let Mi=jc/i;ft+=Mi*Mn(Zt),St+=Mi*Tt(Zt)}let we=de+(yn-2*de)*ie,qe=B-mn[F];ie>.5&&(xe=-xe),Ne[q]=ft+qe*Mn(we)-xe*Tt(we),Ne[q+1]=me+At*((.5-N)*.082*Ge*Y**1.65*(.68+.18*Mn(yn*Ct))+.008*Tt(2*ue)*Y*Y),Ne[q+2]=St+qe*Tt(we)+xe*Mn(we)+ye}else{if(!ye&&E===(Ze?-1:1)&&Oe){let we=1-Math.abs(Ct-N);xe+=Oe*(.078*Y**4*we**3+.015*Y**3*we),B-=Oe*.0031*Y**4*we**4}Ne[q]=E*(B*ce-xe*_e),Ne[q+1]=me,Ne[q+2]=(E<0?ot[F]:it[F])+B*_e+xe*ce+ye}}}Ro(z,i+1,s+1,E),$&&he()}let S={};function v(E){Pe(),Ve&&Je(0),E.cover&&Po(d,E.cover);let z=ji(E.fraction),$=ji(E.open),he=ji(E.curve),ie=G!==z||S.open!==$||Xe!==he,ze=ji(E.foldL),Fe=ji(E.foldR),Se=E.turn!=null;G=z,Xe=he,de=.47*$,ce=Mn(de),_e=Tt(de),N=ji(E.grip??.18),Ze=E.direction===-1,At=.36+ji(E.flexLeaf??Ai.flexLeaf/100);let ye=Se?Ze?1-E.turn:E.turn:0,Ne=Oe;if(Oe=Se?At*(Math.min(1,ye*17)*Math.exp(-((ye-.105)**2)/.0067)+.15*Math.exp(-((ye-.29)**2)/.0012)):0,ie){for(let{obj:Ge,side:ue}of u)Ge.rotation.y=-ue*de,Ge.position.set(ue*g*_e,0,g*(1-ce));p.forEach(Ge=>Ge()),P(),Q.forEach(Ft),Ie.forEach(ut)}for(let[Ge,ue,ve,We,Ce,bt,tt,Ct,ft,St]of[[w,M,ze,!!E.upperL,S.l,S.ul,E.left,E.leftBack,E.leftUnder,1],[T,C,Fe,!!E.upperR,S.r,S.ur,E.right,E.rightBack,E.rightUnder,0]]){R(Ge,tt,Ct),(ie||Ne!==Oe||ve!==Ce||We!==bt)&&Te(Ge,St,ve,We,!1,0);let Zt=ve>0||!!(Oe&&Ge.s===(Ze?-1:1));ue.source=ft,ue.face.visible=Zt,Zt&&(Po(ue.face,ft),(ie||!Ce||Ne!==Oe)&&Te(ue,St,0,!1,!1,-.0035))}A.rim.visible=A.face.visible=A.verso.visible=Se,Se&&(R(A,E.front,E.back),Te(A,ji(E.turn),ji(E.turnFold),!!E.turnUpper,!0,.00195)),S={open:$,l:ze,r:Fe,ul:!!E.upperL,ur:!!E.upperR}}function L(E){t.updateWorldMatrix(!0,!0);let z=E.intersectObjects(D,!1)[0];if(!z)return null;if(E.ray.direction.z>0){let ie=E.intersectObjects(u.map(ze=>ze.obj),!1)[0];if(ie&&ie.distance<z.distance)return null}let $=z.object===w.face||z.object===w.verso?-1:1,he=$<0?1-z.uv.x:z.uv.x;return(z.object===w.verso||z.object===T.verso)&&(he=1-he),{side:$,u:he,v:z.uv.y,point:z.point}}function W(E){let z=A.geo.attributes.position.array;for(let $=0;$<3;$++)for(let he=0;he<7;he++){let ie=3*(Math.round($*s/2)*(i+1)+Math.round(he*i/6));E[7*$+he].set(z[ie],z[ie+2])}}function ne(E){let z=Math.round(s/2)*(i+1)+i;E.set(ot[z]-Qe[z],it[z]-Le[z])}let X=new Map,fe=[new Float32Array(3*h),new Float32Array(3*h)],te=new H,Ee=new Rt;function Pe(E){for(let[z,{page:$,under:he,visible:ie,saved:ze}]of X)E&&E!==z||($.geo.attributes.position.array.set(ze),Ro($.geo,i+1,s+1,$.s),$.thicken(),he.face.visible=ie,X.delete(z))}function K(E){if(!E){Pe();return}let z=Array.isArray(E)?E:[E];for(let $ of X.keys())z.some(he=>he.side===$)||Pe($);for(let $ of z)Ae($)}function Ae(E){if(E.progress<=.078||E.progress>=.53){Pe(E.side);return}let{side:z,reversed:$,matrix:he,twist:ie,curl:ze,progress:Fe}=E,Se=z<0?w:T,ye=z<0?M:C,Ne=Se.geo.attributes.position.array,Ge=Se.geo.attributes.uv.array,ue=fe[z<0?0:1];X.has(z)||(ue.set(Ne),X.set(z,{page:Se,under:ye,visible:ye.face.visible,saved:ue}),ye.face.visible||(Po(ye.face,ye.source),Te(ye,0,0,!1,!1,-.0035)),ye.face.visible=!0),t.updateWorldMatrix(!0,!1),Ee.copy(t.matrixWorld).invert().multiply(he);let ve=$?-1:1;for(let We=0;We<h;We++){let Ce=ve*(2*Ge[We*2]-1),bt=Zn*(Ge[We*2+1]-.5),tt=ze+ie*bt,Ct=Ce*tt,ft=Math.abs(tt)<1e-4?Ce:Tt(Ct)/tt,St=Math.abs(tt)<1e-4?0:2*Tt(Ct*.5)**2/tt;te.set(ft,bt,St+ve*Qc/2).applyMatrix4(Ee);let Zt=We%(i+1)/i,mn=.078+.055*(1-Zt),Tn=je((Fe-mn)/(.35-mn)),_=3*We;Ne[_]=ue[_]+(te.x-ue[_])*Tn,Ne[_+1]=ue[_+1]+(te.y-ue[_+1])*Tn,Ne[_+2]=ue[_+2]+(te.z-ue[_+2])*Tn+.075*Zt*Zt*Tt(yn*Tn)}Ro(Se.geo,i+1,s+1,z),Se.thicken()}let Ve=0,Me=[];function be(){let E=(z,$,he=0,ie=!1,ze=null)=>{let Fe=z.attributes.position.array,Se=ie?z.drawRange.count/(6*(k-1))+1:s+1,ye=ie?k:i+1,Ne=Fe.slice(0,Se*ye*3),Ge=new Float32Array(Ne.length),ue=.005+.095*($<0?G:1-G);for(let ve=0;ve<Se*ye;ve++){let We=ve*3,Ce=ie?I[ve%k]*3:We,bt=ie?Math.floor(ve/ye)/(Se-1):1,tt=(ue-he)*bt,Ct=jc*(Ce/3%(i+1))/i+.082+(ie?.0015*Tt(5.2*bt*Se)*(1-bt):0);Ge[We]=$*(Ct*ce-tt*_e),Ge[We+1]=o.p[Ce+1],Ge[We+2]=g+Ct*_e+tt*ce}Me.push({g:z,s:$,original:Ne,target:Ge,width:ye,rows:Se,page:ze})};for(let{g:z,s:$}of Q)E(z,$,0,!0);for(let{g:z,s:$,slip:he,lift:ie}of Ie)he.visible&&E(z,$,.0027-.001*ie);for(let z of[w,T,M,C])z.face.visible&&E(z.geo,z.s,z.verso?0:.0035,!1,z)}function Je(E){if(Ve!==E){Ve||be(),Ve=E;for(let{g:z,s:$,original:he,target:ie,width:ze,rows:Fe,page:Se}of Me){let ye=z.attributes.position.array;if(!E)ye.set(he);else for(let Ne=0;Ne<he.length;Ne++)ye[Ne]=he[Ne]+(ie[Ne]-he[Ne])*E;Ro(z,ze,Fe,$),Se?.verso&&Se.thicken()}E||(Me.length=0)}}let U=[new Rt,new Rt],le=new Rt,ge=new Rt,De=!1;function pe(E){if(E&&Pe(),!E&&!De)return;De=E>0;let z=.0873,$=ji((E-.05)/.78);Je($*$*(3-2*$)),ge.makeTranslation(-.987*E,0,.068+.0204*E),ge.multiply(le.makeRotationY(yn*E*.5)),ge.multiply(le.makeScale(1-(1-.01435/.027)*Ve,1,1-.42*Ve)),ge.multiply(le.makeTranslation(0,0,-.068));for(let he=0;he<2;he++){let ie=U[he].makeTranslation(-1.0695*E,0,z);ie.multiply(le.makeRotationY(he?0:yn*E)),ie.multiply(le.makeTranslation(0,0,g-z)),ie.multiply(le.makeRotationY((he?1:-1)*de*E)),ie.multiply(le.makeTranslation(0,0,-g))}for(let he of t.children)if(he.updateMatrix(),he.matrixAutoUpdate=!De,De){let ie=he.userData.board;ie?he.matrix.premultiply(U[ie>0?1:0]):he.matrix.premultiply(ge)}}return{group:t,update:v,hit:L,sampleLeaf:W,sampleBlock:ne,shut:pe,land:K}}var nh=[Ms.width/32,Ms.height/32],ih=`
 float silkTooth(sampler2D source,vec2 uv,float fibre){
   vec2 along=vec2(uv.x*1.73+.37*uv.y,uv.y*.64);
   float finish=texture2D(source,along).r-.549;
   float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
   float detail=1.-smoothstep(.004,.035,footprint);
   return clamp(.54*fibre+.46*finish,-.15,.15)*(.23+.77*detail);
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
   return (.94*box+.57*side)*response*(1.+tooth*.73)+.038*fresnel;
 }
`,$p=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24,.48,.76);
`,Kp=`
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
`;var Na=`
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
`,jp=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,Qp=`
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
`,em=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function Ey(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let l=r+.027*Math.sin(a*.45+n*3),c=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(l*Math.cos(t)-c*Math.sin(t))/e,y:.61+.55*(c*Math.cos(t)+l*Math.sin(t))}})}function tm(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new xs(n);s.generateMipmaps=!1,s.minFilter=qn;let r={value:new kt(0,0,0,0)},o={value:0},a={value:new dt},l={value:s},c={value:0},h=new kt(0,0,0,0),u={value:new dt},d=0,p=[],g=!1,x=!1;function m(w){w.getDrawingBufferSize(a.value),n.width=e.width=Math.max(112,Math.round(270*innerWidth/innerHeight)),n.height=e.height=270,s.needsUpdate=!0,f(p)}function f(w){let T=n.width,M=n.height;t.fillStyle="black",t.fillRect(0,0,T,M);for(let C of w){if(C?.length!==21)continue;let A=Math.max(.4,Math.min(1.65,al(C,T/M).size*4.8)),R=y=>(1-C[y].x)*T,D=y=>C[y].y*M;i.clearRect(0,0,T,M),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let b=(y,I,k=!1)=>{i.lineWidth=I*A,i.beginPath();for(let Z of y)i.lineTo(R(Z),D(Z));k&&(i.closePath(),i.fill()),i.stroke()};b([0,1,2,5,9,13,17],21,!0);for(let y of[1,5,9,13,17])b([y,y+1,y+2],y===1?15:12),b([y+2,y+3],y===17?8:10);i.lineWidth=35*A,i.beginPath(),i.moveTo(R(0),D(0)),i.lineTo(R(0)+(R(0)-R(9))*4,D(0)+(D(0)-D(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-A)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:l,handAmount:c,seamLight:u},resize:m,hands(w){p=w,f(w),c.value=w.length?1:0},light(w){h.set(+(w===4),+(w===5),+(w===6),+(w===7)),x||(r.value.copy(h),x=!0)},step(w){let T=r.value.clone().sub(h).length();return T>0&&r.value.lerp(h,T<5e-4?1:1-Math.exp(-w/163)),d+=w/1e3,o.value=2.86*Math.sin(d*.74),T>0||r.value.z>0},demo(w){let T=Math.min(1,(w?.t||0)/7.6);u.value.set(w?.macro||0,-1.12+1.88*T*T*(3-2*T)),!p.length&&w?.shadow?(f([Ey(w.t,innerWidth/innerHeight)]),c.value=w.shadow,g=!0):g&&(g=!1,f(p),c.value=p.length?1:0)}}}var sh=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/Zn,n*(s?.88:.84)/(t?4:2));function nm(n,e,t,i,s,r,o){let a=t*sh(e/t,o?.96:sl(e,t,!0),i,s,r),l=Math.max(0,n.zoom-1)*a,c=l*(i?2:1),h=l*Zn/2;n.panX=Math.min(c,Math.max(-c,n.panX)),n.panY=Math.min(h,Math.max(-h,n.panY))}function im(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,l)=>{let c=l.number-1,h=e[c];if(l.side>0)return h;let u=s.seek,d=t[c];if(i[c]!==u&&(u&&Object.assign(d,h),i[c]=u),Ju(h,s,c+1,r,o,a,l),u&&d.scale){let p=je(u.phase);for(let g in h)h[g]=d[g]+(h[g]-d[g])*p}return h}}function Ju(n,e,t,i,s,r,o=null){let a=15.96*s*.91,l=15.96*r,c=e.fan,h=e.ring,u=je(h/(c+h||1)),d=e.spread,p=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*d)),f=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),w=Math.min(l*(o?.68:.74),a*(o?.491:.78)),T=(a*.5-w*(o?.53:.38))*(.58+.42*d),M=f*T,C=w*(.096-(.19+.16*d)*f*f),A=6.4-(o?8.2:5.3)*m-.071*x,R=w*(1-.32*Math.abs(f)),D=i/2,b=wh(t-e.ringAt,i),I=1.48*(Math.tanh(.276*b)/Math.tanh(.276*D))+(Math.PI-1.48)*b/D,k=Math.sin(I),Z=Math.cos(I),J=(1-Z)/2,se=Math.min(l*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(b)*.19)),Q=k*a*(.37+.03*p),oe=l*(-.14+J*(.26+.26*p)),G=6.4-J*21-(o?3.5*Math.tanh(Math.abs(b)*.55):0),de=1-je((Math.abs(b)-.2)/2.8),ce=(Ke,j)=>Ke+(j-Ke)*u,_e=ce(Math.exp(-x*1.1),de),Xe=e.marks.get(o?.first||t)?.lift||0,it=Math.max(0,Xe-.19);n.z=ce(A,G)+it*1.45;let ot=1-n.z/36;return n.x=ce(M,Q)*ot,n.y=(ce(C,oe)+it*l*.073)*ot,n.scale=ce(R,se)/Zn*ot,n.rx=ce(.055+.135*f*f,.04+J*(.09+.38*p)),n.ry=ce(-f*(.65+.37*d),-1.16*k),n.rz=ce(-f*(.49+.54*d),-.14*k),n.curl=.047+.124*(1-_e),n.focus=_e,n.shade=ce(.51+.49*Math.exp(-x*.34),.39+.34*(1-J)+.27*de)+it*.27,n}var{sin:Wt,cos:Ci,PI:rn,max:er,min:Qi,abs:Qs}=Math,Nt=(n,e,t)=>n+(e-n)*t,si=H,Ay=`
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
   vec2 bounds=vec2(1.,${Zn/2});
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
   paperUV=position.xy/vec2(2.,${Zn})+.5;face=normal.z;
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
 }`,Cy=`
 ${Na}
 ${ih}
 uniform sampler2D ink,verso,fibres,otherHalf;
 uniform float onTable,glass,hasBack,picked,focal,defocus,printScale;
 uniform vec3 lightDir, tint;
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
   vec2 surface=paperUV*vec2(${nh.join(",")});
   float pulp=silkTooth(fibres,surface,texture2D(fibres,surface).r-.549);
   float inkLevel=1.-dot(printRGB,vec3(.21,.72,.07));
   printRGB*=1.+pulp*(.132-.061*inkLevel)-.046*inkLevel;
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
 }`;function Ry(n,e,t){let s=er(24,n*6),r=Array.from({length:er(2,n)},()=>new si),o=new wr(r,!1,"catmullrom",.42),a=new Yn,l=[],c=new Kt(new Float32Array((s+1)*9*3),3).setUsage(Rr),h=new Kt(new Float32Array(c.array.length),3).setUsage(Rr),u=new Kt(new Float32Array(c.array.length),3),d=[],p=[];for(let C=0;C<9;C++)d.push(Ci(2*rn*C/9)),p.push(Wt(2*rn*C/9));for(let C=0;C<=s;C++)for(let A=0;A<9;A++){let R=C*9+A,D=C*9+(A+1)%9,b=.9+.1*Ci(A*6*rn/9+C*.89);u.setXYZ(R,b,.027*b,.006*b),C&&l.push(R-9,D-9,R,D-9,D,R)}a.setAttribute("position",c),a.setAttribute("color",u),a.setAttribute("normal",h),a.setIndex(l);let g=new sn(a,new Fn({side:xn,vertexColors:!0,uniforms:{lightDir:e,mist:t},vertexShader:`varying vec3 yarn,axis; varying float depth;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    depth=-p.z;yarn=color;axis=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 yarn,axis; varying float depth;
   uniform vec3 lightDir;uniform float mist;
   void main(){
    vec3 n=normalize(axis);
    float diffuse=max(0.,dot(n,lightDir));
    float sheen=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),12.);
    vec3 colour=yarn*(.38+.72*diffuse)+vec3(.11,.055,.034)*sheen;
    float fade=1.-mist*smoothstep(23.,108.,depth);
    gl_FragColor=vec4(colour*fade*fade,1.);
    #include <colorspace_fragment>
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new si,m=new si,f=new si,w=new si,T=new si;function M(C,A=n){if(g.visible=C>1e-4&&A>1,!!g.visible){o.points.length!==A&&(o.points=r.slice(0,A)),o.getPoint(0,x),w.set(0,0,1);for(let R=0;R<=s;R++){o.getPoint(Qi(1,(R+1)/s),m),R<s&&f.subVectors(m,x).normalize(),Math.abs(f.dot(w))>.99&&w.set(0,1,0),T.crossVectors(f,w).normalize(),w.crossVectors(T,f);for(let D=0;D<9;D++){let b=d[D],y=p[D],I=b*w.x+y*T.x,k=b*w.y+y*T.y,Z=b*w.z+y*T.z;h.setXYZ(R*9+D,I,k,Z),c.setXYZ(R*9+D,x.x+C*I,x.y+C*k,x.z+C*Z)}x.copy(m)}c.needsUpdate=h.needsUpdate=!0}}return{mesh:g,points:r,update:M}}function sm(n,e,{uniforms:t={},fibres:i=null,reverse:s=[],transmission:r={value:Ai.translucency/100}}={}){let o=new wi;o.name="\u0420\u0430\u0437\u043B\u0451\u0442";let a=new Js(2,Zn,Qc,32,16,1),l=new Ti(4,4.8);function c(){return new Fn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${Zn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let h={value:0},u={value:0},d={value:0},p={value:new si},g={value:new at},x={value:1},m={value:0},f=e.map(N=>{let ee=eh(new Yt(N));return ee.colorSpace=hn,ee.anisotropy=4,ee.needsUpdate=!0,ee}),w=n.flat().map(N=>{let ee=f[N-1],ae=f[s[N]-1],Te=new Fn({vertexShader:Ay,fragmentShader:Cy,uniforms:{beforeLeaf:{value:new Rt},afterLeaf:{value:new Rt},bendPair:{value:new kt},proximity:{value:new dt},...t,onTable:h,glass:u,transmission:r,browseLight:d,printScale:{value:ee.repeat.y},verso:{value:ae||ee},otherHalf:{value:ee},hasBack:{value:+!!ae},fibres:{value:i},picked:{value:0},ink:{value:ee},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:p,tint:g,gain:x,mist:m}}),S=new sn(a,Te);return S.name="\u041B\u0438\u0441\u0442 "+N,S.userData.page=N,o.add(S),S}),T=w.map(()=>{let N=new sn(l,c());return N.visible=!1,o.add(N),N}),M=w.length,C=Ry(M,p,m);o.add(C.mesh);let A=new si,R=new si,D=new Dn,b=new ni(0,0,0,"ZYX"),y=new ni(0,0,0,"YXZ"),I=new Dn,k=new Dn,Z=new si(0,0,1),J=w.map(()=>new Rt),se=new at,Q={},oe=new Dn,G=new si,de=new Dn,ce=new Dn,_e=im(n.length),Xe=new si,it=new si(0,1,0),ot=new Dn;function Ke(N,ee,ae,Te,S,v){ee.multiply(ot.setFromAxisAngle(it,-ae*Te));let L=Qs(v)<1e-4?1:Wt(v)/v,W=Qs(v)<1e-4?0:(1-Ci(v))/v;N.add(Xe.set(ae*(L+6e-4),0,-W).applyQuaternion(ee).multiplyScalar(S))}let j,re,Le,Qe,Ie,ut=new Float32Array(M).fill(NaN),Ot=new Float32Array(M),P=Array.from({length:M},(N,ee)=>ee),Ft=n.map(N=>N[0]-1);function st(N){let ee=N.marks,ae=Ie?Ft:P,Te=Ie?re:j;ae.sort((S,v)=>(ee.get(S+1)?.order||0)-(ee.get(v+1)?.order||0)||S-v);for(let S=0;S<ae.length;S++){let v=ae[S],L=Te[v],W=ee.get(v+1),ne=0;if(W?.order)for(let X=0;X<S;X++){let fe=ae[X],te=ee.get(fe+1),Ee=Ie?L.span+Te[fe].span+.02:2.02,Pe=Qs((L.x-Te[fe].x)/L.scale+W.x-(te?.x||0));if(Pe>=Ee)continue;let K=Qs((L.y-Te[fe].y)/L.scale+W.y-(te?.y||0));if(K>=Zn+.02)continue;let Ae=je(Qi(Ee-Pe,Zn+.02-K)/.08);ne=er(ne,Ae*(Ot[fe]+.035+.19*(te?.lift||0)))}Ot[v]=ne+.56*(W?.lift||0)+1.2*Wt(rn*je(W?.turn||0))}}function Ze(N,ee,ae,Te,S){let v=null,{expanded:L,clock:W,travel:ne=0,weights:[X,fe,te],page:Ee,rx:Pe,ry:K,flex:Ae=Ai.flexLeaf/100}=N,Ve=je(L),Me=N.desk,be=(Me?.level||0)*X;Ie=Me?.sequence;let Je=Ie?n.length:M,U=!!Ie,le=je((Me?.fan||0)+(Me?.ring||0));d.value=le*be*Ve,h.value=be*Ve*(1-le),u.value=(Me?.glass||0)*h.value,(ee!==Le||ae!==Qe)&&(Le=ee,Qe=ae,j=Sd(n,ee,ae),re=n.flatMap(ue=>{let ve=j[ue[0]-1],We=j[ue.at(-1)-1],Ce={...ve,x:(ve.x+We.x)*.5,span:ue.length};return ue.map(()=>Ce)})),p.value.fromArray(Te.loc).normalize(),g.value.set(Te.key).lerp(se.set(Te.edge),.11),x.value=S,m.value=.91*fe,o.rotation.set(Pe*Ve,K*Ve,0,"YXZ");let ge=ee<.88,De=ge?Qi(ae*.695,ee*.88):Qi(1.28,ae*1.32,ee*.536),pe=Qi(1,ee/.95),E=je((Qi(fe,L)-.45)/.55),z=er(0,Je-(Ie?16:28))*.5*(1-Ci(ne*.236))*E,$=1-(1-fe)**2,he=4*fe*(1-fe),ie=1-.19*Wt(rn*L)**2,ze=Me?.held||Me?.hover,Fe=(Ie?re:j)[ze-1],Se=Me?.marks.get(ze),ye=0;if(be>0){st(Me);for(let ue of Me.marks.values())ye=er(ye,je(ue.focus))}for(let ue=0;ue<M;ue++){let ve=w[ue],We=ue+1,Ce=ve.material.uniforms,bt=Ie?.pages[We],tt=bt?re[ue]:j[ue],Ct=bt?.first||We,ft=bt?.side||0,St=(bt?.number||We)-1,Zt=St/er(1,Je-1),mn=Me?.marks.get(Ct),Tn=Me?.selected===Ct,_=je(mn?.focus||0),F=mn?.lift||0,q=ft&&Tn&&Me.crease||0;Ce.joinSide.value=ft;let Y=tt.x+(mn?.x||0)*tt.scale,B=tt.y+(mn?.y||0)*tt.scale,me=Fe&&!Me.close?Math.exp(-((Fe.x+(Se?.x||0)*tt.scale-Y)**2+(Fe.y+(Se?.y||0)*tt.scale-B)**2)/(tt.scale**2*9)):0,xe=s[We],Re=T[ue];Ce.ink.value=(Tn||_)&&N.hd?.(We)||f[ue],Ce.otherHalf.value=(Tn||_)&&ft&&N.hd?.(We-ft)||f[ue-ft],Ce.verso.value=(Tn||_)&&xe&&N.hd?.(xe)||f[xe-1]||f[ue],Ce.focal.value=h.value*_,Ce.defocus.value=be*Ve*ye*(1-_)*je((L-.58)/.42),Ce.picked.value=N.pointed===Ct?1:Tn&&N.t==null?h.value*(1-_)*je((L-.7)/.3):0,Ce.opacity.value=1,ve.material.polygonOffset=!1,Ce.proximity.value.set(0,0),ve.material.transparent=u.value>.001,ve.material.depthWrite=!ve.material.transparent;let we=N.anchor===Ct,qe=Qs(Ct-Ee)/M,He=N.anchor&&!we,et=He?.32+.27*qe:.035+.257*qe,ke=je((L-et)/(He?.635-.25*qe:.68));ve.visible=ke>2e-4;let wt=!!(!bt&&mn?.back&&xe),It=we?ft||((wt?xe:We)===Ee?-1:1):Ct<=Ee?-1:1,yt=ft?Ct<Ee?-1:1:It,$e=ft?0:It,Et=Wt(rn*ke),pt=Zt*rn*2.35-W*.66-.91,nn=Ci(pt),Mi=.35*Wt(W*.71+tt.x*.22+tt.row*.63),In=St*.604+ne*.19,Us=(1-E)*(1-je((St-z)/18)),Gt=4.72+.38*Wt(St*.158+W*.55)+Us*3.1,Qn=36-(12.4+(St-z)*(Ie?1.19:.765))*pe,Wn=In-rn/2;if(N.t!=null){let Lt=N.t<26.9?0:7.643999999999999;ut[ue]=Math.round((St*.604+Lt*.19-rn/2)/(2*rn))}else(fe===0||fe===1&&ke===1||Number.isNaN(ut[ue]))&&(ut[ue]=Math.round(Wn/(2*rn)));let En=ge?17.1:20.1,Ln=(Zt-.5)*En+.55*Wt(pt),Yr=3.1*Wt(pt)+.41*Wt(2*pt+.34),os=4.05*nn,Ym=(ge?-Yr:Ln)*De*ie,Zm=(ge?Ln:Yr)*De*ie,Jm=tt.x,$m=tt.y+Mi*.21;A.set((Jm*X+Ym*te)*(1-fe)+Gt*Ci(In)*pe*$,($m*X+Zm*te)*(1-fe)+Gt*Wt(In)*pe*$,(Mi-tt.x**2*.008)*X+(Qn-16*Us)*fe+os*te);let Km=(X*tt.scale+fe*pe*(Ie?1.035:1.29)+te*De*ie*(Ie?1.02:1.27))*(1-.44*he),jm=.07*Wt(W+tt.row)*X-.46*fe,Qm=-tt.x*.015*X+.2*fe,eg=.012*Wt(W+tt.x*.21)*X;if(D.setFromEuler(b.set(jm*ke,Qm*ke,(eg+(Wn-2*rn*ut[ue])*fe)*ke)),te){let Lt=En/(2.35*rn)+.55*nn,Bt=3.1*nn+.82*Ci(2*pt+.34),gn=-4.05*Wt(pt);I.setFromEuler(y.set(Math.atan2(Bt,Math.hypot(Lt,gn))*te*ke,Math.atan2(-Lt,-gn)*te*ke,(.54*nn+.19*Wt(pt+.73))*te*ke)),ge&&I.premultiply(k.setFromAxisAngle(Z,rn/2*te*ke)),D.premultiply(I)}let il=Wt(St*.145+4.4*ke);ve.position.set(Nt($e,A.x,ke)+Et*(yt*(ge?.31:.92)+.24*il),A.y*ke+Et*.69*Wt(St*.112+ke*2),Nt(.084+.025*(1-qe),A.z,ke)+Et*(.93+.49*il)),ve.scale.setScalar(Nt(.984,Km,ke)*(1-(ge?.21:.07)*Et)),ve.quaternion.setFromEuler(b.set(0,-$e*(N.hinge||0)*(1-ke),0)).multiply(D),Et&&ve.rotateY(Et*(-yt*.62+.17*il));let Fs=Nt(N.hinge||0,.04*X+.11*fe+.07*te,ke)+Et*.15*Ae;Ce.curl.value=(.13*X+.33*fe+.21*te+.082*Wt(St*.17+1.45*W))*ke+Et*yt*.56*Ae,ft&&(Ce.curl.value*=.45),Ce.twist.value=(.057+.035*te)*Wt(W*1.18+St*.122)*ke+Et*.13*il*Ae,Ce.shade.value=Nt(.59,1,ke)*(.97-.21*te*(1-nn)-.035*Ci(St*.84)),N.pointed===Ct&&(Ce.shade.value+=.22);let bi=be*ke,fr=0,xd=(N.anchor?je((L-.94)/.06):je((bi-.84)/.16))*(1-le);if(Re.visible=xd>.001&&_<.56,ve.renderOrder=bi>.8?2+(mn?.order||0)+(_>.05?1e6:0):0,bi>0){let Lt=F*.56+me*.047,Bt=je(mn?.turn||0),gn=Wt(Bt*rn),Ns=.012+tt.scale*(Ot[Ct-1]+.047*me),Os=11.4*_;A.set(Nt(Y,0,_),Nt(B,0,_),Ns+Os),ve.position.lerp(A,bi);let Mh=Nt(tt.scale,15.96*sh(ee,ae,ft,q,!1)*(1-Os/36),_);if(Fs=Nt(Fs,.018+.04*_+.48*q,bi),ve.scale.setScalar(Nt(ve.scale.x,Mh,bi)),fr=rn*Bt*je(bi),D.setFromEuler(b.set((-.12*Lt-.023*me)*(1-_),.08*F*(1-_),.016*Wt(St*3.1)*(F+me)*(1-_))),ve.quaternion.slerp(D,bi),Ce.curl.value=Nt(Ce.curl.value,(.013+.006*Ci(St*7)+Lt*.24+gn*.34)*(1-.68*_),bi),Ce.twist.value=Nt(Ce.twist.value,(.009+.028*me)*Wt(ue*.28)*(1-_),bi),Re.visible){let Wi=Qi(1,Ns/tt.scale+_*4),bh=Re.material.uniforms;bh.width.value=er(.07,Qs(Ci(rn*Bt))),bh.penumbra.value=.067+.54*Wi,bh.opacity.value=(.39-.23*Wi)*xd*(1-je(_/.56))*(1-.65*gn),Re.scale.set(tt.scale,tt.scale,1),Re.position.set(ve.position.x+tt.scale*(.029+.22*Wi),ve.position.y-tt.scale*(.041+.31*Wi),-.04),Re.renderOrder=1}if(He){let Wi=Wt(rn*ke);ve.position.set(Nt($e,A.x,ke)+yt*Wi*((ft?2.1:1.17)+.46*qe),A.y*ke+Wi*(.28*Wt(tt.row*1.17)+.29*yt),Nt(.078+.042*(1-qe),Qi(A.z,1.65),ke)+Wi*(.55+.48*qe)),ve.scale.setScalar(Nt(.984,tt.scale,ke)),ve.quaternion.setFromEuler(b.set(0,-$e*(N.hinge||0),0)).slerp(D,ke),fr=rn*Bt*ke,ve.rotateY(-yt*Wi*.62),Re.visible&&(Re.position.x=ve.position.x+tt.scale*.03,Re.position.y=ve.position.y-tt.scale*.04),Ce.curl.value=Nt(.04,Ce.curl.value,ke)+Wi*.28*yt*Ae,Ce.twist.value*=ke}}if(le>0&&bi>0){let Lt=bt?_e(Me,Je,ee,ae,bt):Ju(Q,Me,St+1,Je,ee,ae),Bt=le*(He?je((ke-.33)/.67):bi),gn=bt?0:Math.sin(je(mn?.turn||0)*rn);bt&&(fr*=1-Bt),G.set(Lt.x*(1-_),Lt.y*(1-_),Nt(Lt.z+gn*3.25,11.4,_));let Ns=15.96*sh(ee,ae,ft,q,!0)*(1-11.4/36),Os=Nt(Lt.scale,Ns,_),Mh=Nt(ft?.048:Lt.curl+.16*gn,.011,_);oe.setFromEuler(b.set(Lt.rx*(1-_),Lt.ry*(1-_),Lt.rz*(1-_))),Fs=Nt(Fs,.06+.48*Me.crease*Lt.focus,Bt),ve.position.lerp(G,Bt),ve.scale.setScalar(Nt(ve.scale.x,Os,Bt)),Bt===1?ve.quaternion.copy(oe):(de.copy(D).invert().multiply(oe),ve.quaternion.multiply(ce.identity().slerp(de,Bt))),le>.5&&(ve.renderOrder=_>.05?1e6:2),Ce.curl.value=Nt(Ce.curl.value,Mh,Bt),Ce.twist.value=Nt(Ce.twist.value,.03*Wt(We*.48)*(1-_),Bt),Ce.shade.value=Nt(Ce.shade.value,Nt(Lt.shade,1,_),Bt)}if(we){let Lt=je((1-L)/.29),Bt=je((L-.145)/.47),gn=N.hinge||0,Ns=wt?rn:0,Os=Nt(.984,ft?Qi(1.38,ee*2.15):Qi(1.86,ee*3.1),Bt);A.set(0,0,.14+gn+4.9*Bt),ft?(D.setFromEuler(b.set(-.12*Bt,0,0)),Fs=Nt(Fs,gn+.13*Bt,Lt)):(A.x=It*(1-.59*Bt),D.setFromEuler(b.set(-.12*Bt,-It*(gn+.13*Bt),0))),ve.position.lerp(A,Lt),ve.scale.setScalar(Nt(ve.scale.x,Os,Lt)),ve.quaternion.slerp(D,Lt),fr=Nt(fr,Ns,Lt),ve.renderOrder=1000001,Ce.curl.value=Nt(Ce.curl.value,.086*Bt,Lt),Ce.twist.value*=1-Lt,Ce.shade.value=Nt(Ce.shade.value,1,Lt),ve.visible=L>.136,wt&&xe!==We&&(Ce.verso.value=N.hd?.(xe)||f[xe-1])}if(fr&&ve.rotateY(fr),N.sewn&&U&&ft<=0){let Lt=-Zn/2+.009,Bt=ft?0:St===0?-1:1,gn=Ce.curl.value+Ce.twist.value*Lt,Ns=Qs(gn)<1e-4?Bt:Wt(gn*Bt)/gn,Os=Qs(gn)<1e-4?0:(1-Ci(gn*Bt))/gn;R.set(Ns,Lt,Os).multiply(ve.scale).applyQuaternion(ve.quaternion).add(ve.position),C.points[St].set(0,-.55+1.1*Zt,.108).lerp(R,Ve)}if(ft&&(Ce.twist.value=0,Ke(ve.position,ve.quaternion,ft,Fs,ve.scale.x,Ce.curl.value),Re.visible&&(Re.position.x+=Xe.x,Re.position.y+=Xe.y,Re.material.uniforms.width.value=Ci(Fs))),we&&L<.53&&L>.078){ve.updateWorldMatrix(!0,!1);let Lt={sheet:ve,side:It,reversed:wt,progress:L,matrix:ve.matrixWorld,curl:Ce.curl.value,twist:Ce.twist.value};v=v?[v,Lt]:Lt}}let Ne=(.36*te+.44*fe+.57*d.value)*je((L-.44)/.43);if(Ne>.001){for(let ue=0;ue<M;ue++)w[ue].updateMatrix(),J[ue].copy(w[ue].matrix).invert();for(let ue=0;ue<M;ue++){let ve=w[ue],We=ve.material.uniforms;if(!ve.visible)continue;let Ce=Ie?.pages[ue+1],bt=Ce?.side>0?-1:0,tt=Je>2?je(Me?.ring||0)*d.value:0,Ct=Ce?(n[Ce.number-2]||(tt?n.at(-1):null))?.at(bt)-1:ue-1,ft=Ce?(n[Ce.number]||(tt?n[0]:null))?.at(bt)-1:ue+1;if(w[Ct]?.visible){let St=w[Ct].material.uniforms;We.beforeLeaf.value.multiplyMatrices(J[Ct],ve.matrix),We.bendPair.value.x=St.curl.value,We.bendPair.value.y=St.twist.value,We.proximity.value.x=Ne*(Ce?.number===1?tt:1)}if(w[ft]?.visible){let St=w[ft].material.uniforms;We.afterLeaf.value.multiplyMatrices(J[ft],ve.matrix),We.bendPair.value.z=St.curl.value,We.bendPair.value.w=St.twist.value,We.proximity.value.y=Ne*(Ce?.number===Je?tt:1)}}}let Ge=je((er(X,fe,te)-.81)/.19);return C.update((N.sewn?1:0)*(.019*te+.015*fe+.017*X)*je((L-.8)/.18)*(1-be)*Ge,U?Je:0),v}function Oe(N){if(!j)return null;let ae=N.intersectObjects(w,!1).filter(L=>L.object.visible).sort((L,W)=>W.object.renderOrder-L.object.renderOrder||L.distance-W.distance)[0];if(!ae)return null;let Te=ae.object.userData.page,S=Ie?Te-Ie.pages[Te].side:s[Te]||Te,v=ae.face.normal.z<-.5?S:Te;return{page:Te,facing:v,scale:j[0].scale,center:ae.object.getWorldPosition(new si)}}function At(){for(let N of f)N.dispose();for(let N of w)N.material.dispose();l.dispose();for(let N of T)N.material.dispose();a.dispose(),C.mesh.geometry.dispose(),C.mesh.material.dispose(),o.removeFromParent()}return{group:o,update:Ze,pick:Oe,dispose:At}}var rm=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],Io=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function om(n,e,t=()=>{}){let i=new $c({antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=wa,i.outputColorSpace=hn;let s=new pa,r=new kn(25,1,.24,120),o=tm(),a={value:new H},l=new sn(new Ti(460,460),new Fn({depthWrite:!1,uniforms:{...o.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Na}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));l.position.z=-.42,l.visible=!1,l.renderOrder=-2,s.add(l);let c=Jp(e,innerWidth<700);s.add(c.group);let h=new Ma(16777215,11575956,1);h.position.set(0,0,10);let u=new Er,d=new Er;u.castShadow=!0,u.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(u.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-43e-6,u.shadow.normalBias=.00175;let p=Dp(innerWidth<760),g={value:1},x={value:Fp(e)},m={value:Array.from({length:21},()=>new dt)},f={value:new dt(.14,.14)},w={value:0},T={value:Ai.translucency/100},M={value:0};i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,d.position.set(1.3,3.9,1.58);let C=new Er(16774889,0);C.position.set(-1.8,1.1,-3.8),s.add(h,u,d,C);let A=document.createElement("canvas");A.width=A.height=512;let R=A.getContext("2d");R.fillStyle="#eee",R.fillRect(0,0,512,512);let D=445,b=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let N of[8,28,100,512]){let ee=document.createElement("canvas");ee.width=ee.height=N;let ae=ee.getContext("2d"),Te=ae.createImageData(N,N);for(let S=0;S<N*N;S++){let v=255*b();Te.data.set([v,v,v,255],4*S)}ae.putImageData(Te,0,0),R.globalAlpha=N===512?.145:.058,R.drawImage(ee,0,0,512,512)}let y=new xs(A);y.wrapS=y.wrapT=lo,y.repeat.set(54,54),y.anisotropy=4;let I=new sn(new Ti(110,110),new Ei({roughness:.92,map:y,bumpMap:y,bumpScale:.0035}));I.position.z=-.003,I.receiveShadow=!0,s.add(I);let k=Zp(e),Z=k.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");k.group.visible=!1,s.add(k.group);let J=[],se={value:new H(1,1,1)},Q={value:0},oe={value:0},G={value:new dt},de={value:1},ce={value:null},_e={value:null},Xe={value:new at},it={value:0},ot=Array.from({length:4},()=>[]);for(let N of["surface","flux"])for(let ee=0;ee<4;ee++){let ae=new Image,Te=new Yt(ae);ae.src=e.maps[N][ee],Te.colorSpace=hn,Te.anisotropy=4,ot[ee].push(ae.decode().then(()=>{Te.needsUpdate=!0,t()}).catch(()=>{})),J[ee]||(J[ee]={}),J[ee][N]=Te}let Ke={},j={value:0},re=[];for(let N of["linen","pulp"]){let ee=new Image,ae=new Yt(ee);ae.wrapS=ae.wrapT=ps,ae.anisotropy=6,ee.src=e.surface3[N],re.push(ee.decode().then(()=>{ae.needsUpdate=!0,t()}).catch(()=>{})),Ke[N]=ae}let Le=new Yt(Ke.pulp.image),Qe=new Yt(Ke.linen.image),Ie=new Yt(Ke.pulp.image);for(let N of[Le,Ie,Qe])N.wrapS=N.wrapT=ps,N.anisotropy=6,re.push(N.image.decode().then(()=>{N.needsUpdate=!0,t()}).catch(()=>{}));Ie.repeat.set(4.18,5.852),Le.repeat.set(...nh);let ut=(N,ee=!1)=>{let ae=N.material,Te=!!ae.userData.paper,S=!!ae.userData.back,v=N.name==="\u041D\u0438\u0442\u044C",L=N.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E",W=N.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||N.name==="\u041F\u0435\u0447\u0430\u0442\u044C",ne=N.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||N.userData.moving===!0,X=N.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",fe=N.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",te=N.name==="\u0421\u0433\u0438\u0431\u044B"||N.name==="\u041A\u0440\u0430\u0439",Ee=Te&&!ne;v&&(ae.roughness=.89),Te&&(ae.roughness=.685,ae.bumpMap=Le,ae.bumpScale=16e-5),W&&(ae.bumpMap=Ie,ae.bumpScale=.032),L&&(ae.bumpMap=Qe,ae.bumpScale=.024,ae.roughness=.81);let Pe=ee?"ground":v?"cotton":L?"case":Te?S?ne?"turn":"leaf":"under":W?"cover":te?"fold":X?"edges":fe?"slip":"board";ae.customProgramCacheKey=()=>N.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?ne?"turnEdge":"pageEdge":Pe,S&&(ae.userData.show={value:0}),ae.onBeforeCompile=K=>{Object.assign(K.uniforms,o.uniforms,{air:a,closingAngle:w,windWeight:{value:fe?N.userData.wind:1}}),(ee||Ee)&&(K.fragmentShader=K.fragmentShader.replace("#include <shadowmap_pars_fragment>",p)),Object.assign(K.uniforms,{pileHeight:f,stitches:g,stitchMap:x,paperTrace:m,opacityPaper:T,turnPhase:M,floorTex:ce,lightTex:_e,surfaceTex:{value:ee||L?Ke.linen:Ke.pulp},flax:j,flatRef:se,layerRise:Q,caseMode:oe,raySlope:G,brightness:de,outerColor:Xe,turnLight:it}),S&&(K.uniforms.reversePrint=ae.userData.back,K.uniforms.reverseAmount=ae.userData.show),K.vertexShader=`varying vec3 worldSheet;varying float paperSpan;
`+K.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz;paperSpan=abs(position.x);`),!ne&&(Te||fe||N.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(K.vertexShader=`uniform vec3 air;uniform float windWeight;
`+K.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),K.fragmentShader=["uniform float stitches;",Np,Na,Te?ih:"",Ee?Up:"",S?"uniform sampler2D reversePrint; uniform float reverseAmount;":""].join(`
`)+`
`+K.fragmentShader,(Te||W)&&(K.fragmentShader=K.fragmentShader.replace("#include <roughnessmap_fragment>",Te?$p:Bp)),S&&(K.fragmentShader=K.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...ee?[Op]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...Te||W?[Te?Kp:zp,ne?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",Ee?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!L&&!v&&!Te&&!W?[kp]:[],...X?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...fe?["outgoingLight*=vec3(.83,.82,.8);"]:[],...te?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...v?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=vec3(1.21,.94,.83)*(.87+.26*loose);
       outgoingLight+=vec3(.175,.043,.021)*pile*brightness*(.7+.6*loose);
     `]:[],...L?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],jp,ee?em:Qp,...Ee||fe?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...v?[`
      // Pick up the cotton fibres but keep the red in the recessed loops.
      outgoingLight*=vec3(1.17,.89,.82);
      outgoingLight+=vec3(.18,.059,.025)*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...Te||W?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...W?[`
      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[],Te?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};ut(I,!0);for(let N of[c.group,k.group])N.traverse(ee=>{ee.isMesh&&ut(ee)});let Ot=new Sa,P=null,Ft=Io[1],st=0,Ze=!1;n.appendChild(i.domElement);let Oe=[];for(let N of[c.group,k.group])N.traverse(ee=>{["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"].includes(ee.name)&&Oe.push(ee)});let At={sewing(N){g.value=+N;for(let ee of Oe)ee.visible=N;i.shadowMap.needsUpdate=!0,t()},ready:N=>Promise.all([...re,...ot[N]||ot[1]]),mount(N,ee,ae){P?.dispose(),P=sm(N,ee,{reverse:ae,uniforms:o.uniforms,fibres:Ke.pulp,transmission:T}),P.group.visible=!1,s.add(P.group)},hands:o.hands,step:o.step,leafAt(N,ee){Ot.setFromCamera(new dt(2*N/innerWidth-1,1-2*ee/innerHeight),r);let ae=P?.pick(Ot);if(!ae)return null;let Te=ae.center.project(r);return{page:ae.page,facing:ae.facing,scale:ae.scale,x:(1+Te.x)*innerWidth/2,y:(1-Te.y)*innerHeight/2}},unmount(){P?.dispose(),P=null},maxAnisotropy:i.capabilities.getMaxAnisotropy(),resize(){i.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),i.setSize(innerWidth,innerHeight,!1),o.resize(i),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()},update(N){c.update(N),c.sampleBlock(f.value),k.cover(N.cover),Q.value=N.binding?0:N.open,i.shadowMap.needsUpdate=!0,T.value=N.translucency??Ai.translucency/100,M.value=N.turn==null?0:1,M.value&&c.sampleLeaf(m.value),it.value=N.turn==null?0:Math.sin(Math.PI*N.turn);for(let ee of c.group.children){let ae=ee.material?.userData;ae?.show&&(ae.show.value=ae.back.value?T.value*(ee.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.062+.245*it.value:.06):0)}},light(N,ee){o.light(N),N>=4&&(N=1);let ae=Io[N];Ft=ae,de.value=ee,j.value=N===1?1:0;let Te=I.material;Te.bumpMap=N===1?Ke.linen:y,N===1&&Te.bumpMap.repeat.set(124.3,124.3),Te.bumpScale=N===1?.09:.047,Te.needsUpdate=!0,ce.value=J[N].surface,_e.value=J[N].flux,G.value.set(ae.loc[0]/ae.loc[2],ae.loc[1]/ae.loc[2]),Xe.value.set(ae.bg),u.shadow.radius=[1.42,3.55,2.65,2.94][N],i.shadowMap.needsUpdate=!0,h.color.set(ae.sky),h.groundColor.set(ae.base).lerp(new at(14931660),.45),h.intensity=ae.fill,u.color.set(ae.key),u.position.set(...ae.loc),u.intensity=ae.power,d.color.set(ae.edge),d.intensity=ae.rim;let S=new at(ae.key).multiplyScalar(ae.power*u.position.z/u.position.length());S.add(new at(ae.sky).multiplyScalar(ae.fill)),S.add(new at(ae.edge).multiplyScalar(ae.rim*d.position.z/d.position.length())),se.value.set(S.r/Math.PI,S.g/Math.PI,S.b/Math.PI),I.material.color.set(16777215),s.background=new at(ae.bg)},hit(N,ee,ae=!1,Te=0){let S=(te,Ee)=>(Ot.setFromCamera(new dt(2*te/innerWidth-1,1-2*Ee/innerHeight),r),ae?k.hit(Ot):c.hit(Ot)),v=S(N,ee);if(!v&&Te&&(v=S(N+Te,ee)||S(N-Te,ee)||S(N,ee+Te)||S(N,ee-Te)),!v)return null;let L=new H(-1.97,v.point.y,v.point.z).project(r),W=new H(1.97,v.point.y,v.point.z).project(r),ne=(W.x-L.x)*innerWidth*.5,X=(L.y-W.y)*innerHeight*.5,fe=Math.hypot(ne,X);return{...v,axis:fe>1?{x:ne/fe,y:X/fe,span:fe}:{x:1,y:0,span:innerWidth}}},render(N){let{orbit:ee,open:ae,view:Te,show:S}=N;o.demo(S),a.value.set(...N.wind||[0,0,0]);let v=S?.macro||0,{yaw:L,tilt:W,zoom:ne,panX:X,panY:fe}=N,te=S?.expanded||0,Ee=je(te),Pe=N.bindingTravel,K=Pe?.shut??S?.shut??0;w.value=K,K>0&&a.value.multiplyScalar(1-je(K*3));let Ae=!Pe&&N.spine||K>=.999,Ve=1-je((te-.115)/.45),Me=!Ae&&Ve>.044;(c.group.visible!==Me||st!==K||Ve!==c.group.scale.x)&&(i.shadowMap.needsUpdate=!0),c.shut(K),st=K,c.group.scale.setScalar(Ve),c.group.position.z=-5*(1-Ve),C.intensity=ee?2.38:0,s.background.set(ee?0:Xe.value),c.group.visible=Me,k.group.visible=!!Ae,oe.value=Ae?1:0;let be=document.body.classList.contains("clean")||S?.t!=null,Je=be?.93:sl(innerWidth,innerHeight,ee),U=(S?.desk?.level||0)*je(te)*S?.weights[0]*(1-je((S?.desk?.fan||0)+(S?.desk?.ring||0)))||0;l.visible=U>.005,l.material.uniforms.lit.value=S?.desk?.glass||0,l.material.uniforms.visibleGlass.value=U;let le=null;if(P&&(P.group.visible=te>0,te&&(le=P.update({...S,sewn:!!g.value},r.aspect,be?.96:Je,Ft,de.value))),c.land(Me?le:null),Ze&&(i.shadowMap.needsUpdate=!0),Ze=!!le&&Me,le&&Me)for(let We of Array.isArray(le)?le:[le]){let Ce=We.sheet,bt=Ce.material;bt.uniforms.opacity.value=je((te-.35)/.09),te<.44&&(Ce.visible=te>.35,bt.transparent=!0,bt.depthWrite=!1,bt.polygonOffset=!0,bt.polygonOffsetFactor=-2,bt.polygonOffsetUnits=-4),i.shadowMap.needsUpdate=!0}let ge=Pe?K:+!!N.spine,De=Pe?.seam??(N.spine?Te.seam:0),pe=Pe?0:N.spine?Te.top:0,E=Math.max((2.29+.76*pe)/Je,(3.98-1.62*pe)/r.aspect),z=Au.lerp,$=z(ee?Math.max(3.52/Je,3.93/r.aspect):E,Math.max(.76/Je,1.34/r.aspect),De),he=ee?yd(r.aspect,Je):Math.max(3.71/Je,(r.aspect<1?5.22:4.69)/r.aspect),ie=z(he,$,ge),ze=z(ie,Math.max(3.56/Je,3.93/r.aspect),Pe?0:K)/(2*Math.tan(r.fov*Math.PI/360));if(!Pe&&(Ee||K)){if(te>0){let Ce=Md(ne,te);ne=Ce.zoom,X*=Ce.pan,fe*=Ce.pan}let We=(Ce,bt)=>Ce+Xi(bt-Ce)*(Ee||K);L=We(L,K?-.61:0),W=We(W,K?.67:0),ne=z(ne,K?1.05:S.zoom,Ee||K),X=z(X,K?0:S.panX,Ee||K),fe=z(fe,K?0:S.panY,Ee||K)}if(v>0){let We=je(S.t/7);L=z(L,-1.29+.29*We,v),W=z(W,1.351-.125*We,v)}if(K>0){let We=Math.sin(Math.PI*K);ne*=1-.23*We,fe+=innerHeight*.085*We*Math.min(1,r.aspect)}S?.anchor&&(W=Xi(W)*(1-je((te-.065)/.31)),L=Xi(L)*(1-je((te-.08)/.41)));let Fe=Math.sin(L),Se=Math.cos(L),ye=Math.cos(W),Ne=Math.sin(W),Ge=new H(0,-.061,.12+.47*ae);Ge.lerp(new H(-.061-.931*De,-.048-.487*De,.087),ge),Pe||Ge.lerp(new H(-.061,-.048,.087),K).multiplyScalar(1-Ee),v>0&&Ge.lerp(new H(-.992,-.82+1.09*je(S.t/7.9),.087),v);let ue=.81+.18*je((S?.t||0)/7.9),ve=z(z(ze,36,Ee),Math.max(ue,.49/r.aspect),v);Z&&(Z.visible=!!g.value&&ve/ne<2.8),r.up.set(-Fe*ye,Se*ye,Ne),r.position.set(Fe*Ne*ve,-Se*Ne*ve,ye*ve).add(Ge),r.lookAt(Ge),r.zoom=ne,r.setViewOffset(innerWidth,innerHeight,-X,-fe-(ee&&!be?18:0),innerWidth,innerHeight),r.updateProjectionMatrix(),I.visible=!ee,i.render(s,r)}};return At.resize(),At}function am(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,l=1){if(!i||!s[o]||n.state!=="running")return;let[c,h,u,d]=s[o],p=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),f=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(h,p),m.frequency.exponentialRampToValueAtTime(u,p+c),x.pan.value=Math.max(-.95,Math.min(.95,a));let w=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(d*l,p+w),g.gain.exponentialRampToValueAtTime(1e-4,p+c),f.buffer=e,f.connect(m).connect(g).connect(x).connect(t),f.start(p,Math.random()*.73,c),o==="shut"||o==="land"){let T=n.createOscillator(),M=n.createGain();T.frequency.setValueAtTime(o==="shut"?123:272,p),T.frequency.exponentialRampToValueAtTime(65,p+.123),M.gain.setValueAtTime((o==="shut"?.14:.022)*l,p),M.gain.exponentialRampToValueAtTime(1e-4,p+.22),T.connect(M).connect(x),T.start(p),T.stop(p+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}async function lm({pages:n,total:e,source:t,split:i,fit:s,current:r,progress:o}){let a=pr(e,!1,i),l=new Array(e),c=0,h=0,u=Math.min(300,Math.max(64,Math.floor(Math.sqrt(1125e4/e))));async function d(){for(;r()&&h<a.length;){let p=a[h++];if(t){let g,x=-1;try{for(let m of p){let{ix:f,pair:w,right:T}=qo(i,m);if(f!==x){if(g&&(g.width=g.height=1),{canvas:g}=await t.render(f,w?u*2:u,{previewOnly:!0}),!r())return;x=f}l[m-1]=s(g,w,T,u)}}finally{g&&(g.width=g.height=1)}}else for(let g of p){if(!r())return;let x=new Image;x.src=n[g-1].replace("pages/","small/");try{await x.decode()}catch{x.src+="&retry=1",await x.decode()}l[g-1]=x}r()&&o(++c,a.length)}}if(await Promise.all(Array.from({length:t?1:6},d)),r())return{rows:a,images:l}}var V=n=>document.getElementById(n),en=n=>Array.from(document.querySelectorAll(n)),rt=(n,e)=>V(n).onclick=e,Py={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function $a(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Py[n]+'"/></svg>'}en("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",$a(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var gm=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function Iy(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await gm("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}function xm(n){let e=V(n),t=JSON.parse(e.textContent);return e.remove(),t}var ir=xm("prints"),ju=xm("photos"),Rn=(n,e,t)=>Math.min(t,Math.max(e,n)),Ha=(n,e,t)=>n+(e-n)*t,td=()=>innerWidth<680&&innerHeight>innerWidth,_t=null,Be="studio",lt=1,Qt=null,On=!1,un=ir.length,gt=114,ns=td(),vt=1,an=0,ln=0,Sn=.31,wn=.54,ct=!0,Jn=!1,Wa=!1,oh=0,ht=null,sr="RB",Ts=!0,Or=0,oi=0,Pt=!1,cm,hm,vm="",Es=null,ah=null,zi="single",$u=0,No=new Map,bn=new Map,Uo=n=>No.get(n)||{amount:0,upper:!1},tn=()=>Be==="studio"||Be==="orbit"||Be==="spine",_m=()=>Be==="read"&&ns,Pn=n=>Yo(On,n),dn=n=>Zo(On,n),$t=n=>n>=1&&n<=un,Pi=n=>_m()?[n]:[dn(Pn(n)),dn(Pn(n)+1)],nd={case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},Hi=!1,xi=!1,rr="spread",Ba=null,$n=()=>Be==="orbit"&&(rr==="case"||rr==="seam");function Wr(n){Ts=!!n,Ba=n?{yaw:Sn,tilt:wn,ms:0}:null,V("circle").classList.toggle("on",Ts),V("circle").setAttribute("aria-pressed",String(Ts)),V("circle").title=Ts?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function cr(n,e=!1){let t=$n(),i=jt?.binding||{shut:+t,seam:t?Vi.seam:0,panX:an,panY:ln,yaw:Sn,tilt:wn,zoom:vt};rr=n,Wr(!1),jt=null,xi=!1,Xo();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...nd.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(Ds("[data-flight]","flight",n),e&&!Gi&&i.shut!==+$n()){let o={...r,shut:+$n(),seam:s.seam||0};jt={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!Gi?jt={ms:0,duration:660,from:{...Vi,panX:an,panY:ln,yaw:r.yaw-Xi(r.yaw-Sn),tilt:r.tilt-Xi(r.tilt-wn),zoom:vt},to:r}:($n()&&(Vi={...s}),{yaw:Sn,tilt:wn,panX:an,panY:ln,zoom:vt}=r,V("zoom").textContent=Math.round(100*vt)+"%");ct=!0}var Gi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ye=bd(Gi),O=Rd(Gi),fn=am(),nt=null,pi=null,tr=null,Lo=0,or=null,ri=[0,0,0],Xr={rx:0,ry:0,panX:0,panY:0,zoom:1},Ut={...Xr},nr=null,vi=null,Br=0;function Ka(n){vi={from:{...Ut},to:n,ms:0},ym(Gi?380:0)}function ym(n){if(!vi)return;let{from:e,to:t}=vi,i=je((vi.ms+=n)/380);for(let s in Ut)Ut[s]=Ha(e[s],t[s],i);i===1&&(vi=null),V("zoom").textContent=Math.round(100*Ut.zoom)+"%",ct=!0}var Xt=Ye.tick(0),Ri=null,Kn=null,Oo=null,Xa=0,ws=null;function zo(){Xa&&(ct=!0),ws=null,Xa=0}var ai=()=>!!Kn||Ye.active,hr=()=>ai()||Ye.finale;function uh(){vi=null,Object.assign(Ut,Xr),V("zoom").textContent="100%",ct=!0}function Ly(){if(!O.active||!O.close||vi)return;let n=O.sequence.pages[O.close].side;nm(Ut,innerWidth,innerHeight,n,n?O.crease:0,O.browsing,document.body.classList.contains("clean"))}function Mm(n,e=innerWidth/2,t=innerHeight/2){vi=null;let i=Rn(n,.42,7),s=i/Ut.zoom;Ut.panX=Ut.panX*s+(e-innerWidth/2)*(1-s),Ut.panY=Ut.panY*s+(t-innerHeight/2)*(1-s),Ut.zoom=i,V("zoom").textContent=Math.round(100*i)+"%",ct=!0}function Hr(){let n=ai(),e=Ye.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),V("formations").hidden=!n,V("showplay").hidden=!n||O.active||!!or,ko(),V("motion").disabled=!!Kn||Ye.goal!=="out",Kn?V("motion").textContent=(Ri?.count||0)+" / "+(Ri?.length||pr(un,!1,On).length):V("motion").innerHTML=$a(Ye.moving?"pause":"play")+(Ye.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Kn||(O.active?O.layout:Ye.target);Ds("[data-form]","form",t==="glass"?"table":t),n||(V("zoom").textContent=Math.round(100*vt)+"%"),V("stage").style.opacity=Xt.dark?String(1-Xt.dark):"",ct=!0}function dh(n=!1){Oo=null,zo(),nt&&ld(),nr=vi=null,qr(),O.reset(),pi=null,Lo=0,tr=null,or=null,Ho(!1),Kn=null,Ye.reset(),Xt=Ye.tick(0),n&&(Ri=null,_t?.unmount()),Hr()}function id(){if(Ri)return Ri.ready;let n=Ri={count:0,length:pr(un,!1,On).length};return n.ready=lm({pages:ir,total:un,source:Qt,split:On,fit:cd,current:()=>Ri===n,progress:(e,t)=>{n.count=e,Kn&&(V("motion").textContent=e+" / "+t),nt?.loading&&(V("time40").textContent=e+" / "+t)}}).then(e=>!e||Ri!==n?!1:(n.sequence=Td(e.rows),_t.mount(e.rows,e.images,Array.from({length:un+1},(t,i)=>Cd(i,un,On))),!0)).catch(e=>(Ri===n&&(Ri=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function sd(n=!1){return!_t||!tn()||Pt||ht||Ii.active()||!V("import").hidden?!1:(Jn&&Cs.resume(),hi(!1),gd(),jn("tweak"),jn("help"),Be!=="orbit"&&As("orbit"),xh(),Wr(!1),$n()&&cr("spread",n),es(""),xi=!1,Xo(),!0)}async function ur(n=Ye.target,e=null){if(nt||O.active&&n===O.layout||!O.active&&!Kn&&Ye.goal==="out"&&n===Ye.target||(qr(),!sd(!0)))return;Oo=null,zo();let t=Gr();O.leave(),pi=null,or=nr=null,Kn=n,Ye.active?Ka(e?.view||Xr):uh(),Hr();let i=await id();Kn!==n||Be!=="orbit"||(Kn=null,i?(O.sequence=Ri.sequence,ol(n)?(O.enter(n,t,un),Vo(O.selected),es(rl(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),Ye.show("archive")):(Ye.show(n,e),es((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),jt?.binding?jt.release=!0:fn.play("sweep",-.18)):Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Xt=Ye.tick(0),Hr(),Vt(!0))}function ar(n=!1){nt||!hr()&&!n||(qr(),sd()&&(zo(),Oo=null,O.active&&(O.selected===Ls(gt)&&(or={...O,marks:new Map([...O.marks].map(([e,t])=>[e,{...t}]))}),O.leave(),pi=null,nr=null),(Ut.zoom!==1||Ut.panX||Ut.panY||vi)&&Ka({...Xr,rx:Ut.rx,ry:Ut.ry}),Kn=null,Ye.gather(n),Ye.active||(or=null,O.reset()),fn.play(Ye.active?"sweep":"seam",.24),Xt=Ye.tick(0),Hr(),Vt(!0)))}function fh(n=!1){O.active||O.selected&&Ye.goal==="out"&&!Kn?mh(n):ar(n)}function rd(){fh(Ye.goal!=="closed")}function Dy(){Kn||Ye.goal==="out"?fh():ur()}function od(n){let e=ei.indexOf(Kn||Ye.target);ur(ei[(e+n+ei.length)%ei.length])}function Uy(n){if(ym(n),Ly(),jt?.binding)return;if(ws&&Ye.goal==="out"&&!O.active&&!on&&Xt.expanded===1&&(ws.ms+=n,ws.ms>=42)){ws.ms=0;let s=Ls(_t.leafAt(ws.x,ws.y)?.page||0);Xa!==s&&(Xa=s,ct=!0),pn.style.cursor=s?"pointer":"grab"}if(O.step(n)&&(ct=!0),on?.seeking||O.active&&Xt.expanded===1&&Xt.weights[0]===1||!Ye.running)return;let e=Ye.active,t=Ye.finale,i=Xt.shut;Xt=Ye.tick(n),!Ye.active&&e&&(or=null,O.reset()),i<.96&&Xt.shut>=.96&&fn.play("shut"),V("stage").style.opacity=Xt.dark?String(1-Xt.dark):"",(e!==Ye.active||t!==Ye.finale)&&Hr(),ct=!0}function um(n){if(za()){if(Ye.goal==="closed"){ar();return}ki(n)}}function za(){return!nt&&!ci&&V("thumbs").hidden&&!V("movie").open&&!V("linkSheet").open&&V("import").hidden&&!document.hidden}rt("scatter",()=>ur());rt("gather",()=>fh());rt("backForm",()=>od(-1));rt("nextForm",()=>od(1));rt("curtain",rd);rt("motion",()=>{Jn&&Cs.resume(),Ye.pause(),Hr()});en("[data-form]").forEach(n=>n.onclick=()=>ur(n.dataset.form));var Ls=n=>O.sequence?.pages[n]?.first??n,Gr=()=>O.selected&&(O.active||Ye.goal==="out"&&!nt)?O.selected:gt,ph=()=>O.active&&Xt.expanded===1&&Xt.weights[0]===1&&O.level>.96;function qr(){Br&&Br===oi&&(oi++,Pt=!1),Br=0}function ko(){let n=O.active,e=O.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",O.browsing),document.body.classList.toggle("glassDesk",n&&O.lit),V("shapeTune").hidden=V("browseScrub").hidden=!O.browsing,V("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=O.sequence.pages[e];if(O.browsing){let a=O.layout==="ring";V("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",Li("shapeAmount",Math.round((a?O.incline:O.aperture)*100)),V("browseScrub").max=O.count,Li("browseScrub",t),V("browseScrub").disabled=O.count===1,V("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+O.count)}V("tidy").title=O.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",V("lightBox").classList.toggle("on",O.lit),V("lightBox").setAttribute("aria-pressed",String(O.lit)),V("examine").textContent=(O.close?"\u2212 ":"+ ")+i,V("examine").title=(O.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,V("leafPrev").disabled=O.count<2||t<=1&&O.layout!=="ring",V("leafNext").disabled=O.count<2||t>=O.count&&O.layout!=="ring";let r=V("turnLeaf"),o=!!s&&O.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),V("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])V(a).setAttribute("aria-label",V(a).title);ct=!0}var dm;function Vo(n){!$t(n)||!O.active||(n=Ls(n),n!==O.selected&&qr(),O.select(n),ko(),Vt(!0),clearTimeout(dm),O.browsing?dm=setTimeout(()=>{O.active&&O.selected===n&&!Pt&&fm(n)},85):fm(n))}function fm(n){let e=i=>O.sequence.rows[O.sequence.pages[i].number-1],t=new Set([1,...e(n),...Pi(gt),...Pi(ss(1)),...Pi(ss(-1))]);for(let[i,s]of O.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of bn.keys())t.has(i)||Dm(i);Promise.all(e(n).map(i=>Rs(i))).then(()=>{ct=!0}).catch(()=>{O.active&&O.selected===n&&Gn("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function ts(n=O.selected){if(!O.active)return;es(""),n=Ls(n),qr();let e=O.close===n;if(e&&Oo){let t=Oo;ur(t.key,t);return}!e&&n!==O.selected&&Vo(n),O.close||(nr={...Ut}),O.close=e?0:n,O.held=O.hover=0,Ka(e&&nr?nr:Xr),e&&(nr=null),ko(),fn.play(e?"land":"lift")}function bm(){!O.active||!O.sequence.pages[O.selected].side||(qr(),O.flip(),ko(),Vt(!0),fn.play("fold",.22))}async function mh(n=!1){if(!O.selected||Pt||Ye.goal!=="out")return;let e=Gr(),t=Br=++oi;Pt=!0,zr++;try{let i=new Set(Pi(e).filter($t)),s=Pn(e);for(let r of[s,s+1])if(Uo(dn(r)).amount)for(let o of[1,2])i.add(dn(r+(r===s?-o:o)));if(await Promise.all([...i].map(Rs)),t!==oi||Gr()!==e||Ye.goal!=="out")return;(e!==gt||Math.cos(wn)<0)&&cr("spread"),gt=e,Br=0,Pt=!1,Wo(),ar(n)}catch{t===oi&&Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{Br===t&&(Br=0),t===oi&&(Pt=!1)}}function Sm(n,e){if(!ph()||O.close||Pt||vi)return null;let t=_t.leafAt(n,e);if(!t)return null;if(O.browsing)return Tm(n,e,t.page);Vo(t.page);let i=Ls(t.page),s=O.leaf(i);return O.held=i,fn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*Ut.zoom/15.96,cx:t.x,cy:t.y}}function wm(n,e,t){if(n.browse){Fy(n,e,t);return}let i=O.leaf(n.p),s=Rn(e-n.x,12-n.cx,innerWidth-12-n.cx),r=Rn(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,ct=!0}function qa(){O.held&&fn.play("land",0,.52),pi=null,O.preview=null,O.held=O.scrubbing=0,ct=!0}function Tm(n,e,t=0){return O.hover=0,t=Ls(t),{browse:!0,x:n,y:e,p:t||O.selected,hit:t,origin:O.index,pitch:Rn(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function Fy(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=O.count;O.scrubbing=O.layout==="ring"?((r-1)%o+o)%o+1:Rn(r,1,o),is(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,pn.style.cursor="grabbing",ct=!0}else if(n.axis==="y"){!O.close&&n.hit&&O.selected!==n.hit&&Vo(n.hit);let r=Rn(innerHeight*.155,72,148);O.preview=Rn((O.close?1:0)-s/r,0,1),O.held=s<-8&&!O.close?O.selected:0,ct=!0}}function Ny(n,e,t){let i=n.leaf;if(O.preview=null,O.scrubbing=O.hover=O.held=0,t){is(i.origin);return}if(!n.moved)O.close||i.hit===O.selected?ts():i.hit&&Vo(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?Rn(s*76/i.pitch,-3,3):0;is(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(O.close?s>32:s<-32)&&ts()}ct=!0}async function Oy(n){if(!$t(n)||O.active||Ye.goal!=="out"||nt)return;let e={key:Ye.target,clock:Xt.clock,travel:Xt.travel,moving:Ye.moving,view:{...Ut}};O.select(n),await ur("fan"),O.active&&O.layout==="fan"&&O.selected===Ls(n)&&!O.close&&(Oo=e,ts(n))}function is(n){if(!O.active)return;let e=wd(n,O.count,O.layout==="ring");e!==O.index&&Vo(O.sequence.rows[e-1][0])}rt("leafNext",()=>is(O.index+1));rt("leafPrev",()=>is(O.index-1));V("browseScrub").oninput=()=>is(dr("browseScrub"));V("shapeAmount").oninput=()=>{let n=Hn("shapeAmount");O.layout==="ring"?O.incline=n:O.aperture=n,Li("shapeAmount"),ct=!0};rt("lightBox",()=>{O.lit=!O.lit,ko(),Vt(!0)});rt("examine",()=>ts());rt("turnLeaf",bm);rt("toSpread",()=>mh());rt("tidy",()=>{qr(),nr=null,Ka(Xr),O.browsing?(O.close=O.hover=O.held=0,O.folded=!1,O.layout==="ring"?O.incline=.6:O.aperture=.68):O.clear(),ko(),Vt(!0)});rt("fpTable",()=>rs({mode:"orbit",page:Ii.page,angle:"table",look:1}));function Ho(n){V("lightMenu").hidden=!n,V("rigs").setAttribute("aria-expanded",String(n))}rt("rigs",()=>Ho(V("lightMenu").hidden));en("[data-set]").forEach(n=>n.onclick=()=>{lr(+n.dataset.set,!1),Ho(!1),Vt()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Ho(!1)});function Em(){for(let n of en(".sound"))n.innerHTML=$a(fn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(fn.active)),n.title=fn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438",n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await fn.toggle(),Em()}catch{Gn("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}Em();function ad(){V("pause40").innerHTML=$a(nt.paused?"play":"pause"),V("pause40").title=nt.t===40?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":nt.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",V("pause40").setAttribute("aria-label",V("pause40").title),V("direct").classList.toggle("retain",nt.paused||nt.loading),V("time40").textContent=nt.loading?"\u2026 / 40":String(Math.floor(nt.t)).padStart(2,"0")+" / 40",Li("clock40",nt.t)}var Qu;function Am(){nt&&(V("direct").classList.add("awake"),clearTimeout(Qu),Qu=setTimeout(()=>V("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",Am);window.addEventListener("pointerdown",Am);function ld(){clearTimeout(Qu),V("direct").classList.remove("awake");let n=nt.before;nt=null,V("direct").hidden=!0,document.body.classList.remove("screening"),n&&Be==="orbit"&&(cr(n.angleKey),{yaw:Sn,tilt:wn,zoom:vt,panX:an,panY:ln,view:Vi,rotateMode:xi}=n,Wr(n.flight),Xo(),V("zoom").textContent=Math.round(100*vt)+"%"),V("stage").style.opacity="",_t?.light(lt,Hn("exposure")),ct=!0}async function Cm(){let n={angleKey:rr,yaw:Sn,tilt:wn,zoom:vt,panX:an,panY:ln,view:{...Vi},flight:Ts,rotateMode:xi};if(nt||!sd())return;document.body.classList.contains("clean")&&Is(),dh(),cr("spread"),uh();let e=nt={t:0,paused:!1,loading:!0,before:n};document.body.classList.add("screening"),V("direct").hidden=!1,ad(),V("stage").style.opacity="0",Vt(!0);let t=await id();if(nt===e){if(!t){ld(),Vt(!0),Gn("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}_t.light(5,1.08),e.loading=!1,ja(0),fn.play("seam",-.5)}}function ja(n,e=!1){let t=nt.t,i=nt.t=Rn(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&fn.play(r,o);nt.frame=Pd(i,gt,Ri.sequence),V("stage").style.opacity=String(1-nt.frame.dark),i===40&&(nt.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?ad():Li("clock40",i),ct=!0}function lh(n){!nt||nt.loading||ja(n<0?Th.filter(e=>e<nt.t-.2).at(-1)||0:Th.find(e=>e>nt.t+.01)??40)}function Rm(){nt&&(ld(),Hr(),Vt(!0),V("play40").focus())}rt("play40",Cm);rt("exit40",Rm);rt("pause40",()=>{!nt||nt.loading||(nt.t>=40&&ja(0),nt.paused=!nt.paused,ad())});rt("prevCue",()=>lh(-1));rt("nextCue",()=>lh(1));V("clock40").oninput=()=>{nt&&!nt.loading&&ja(dr("clock40"))};var Qa=new URLSearchParams(location.search).get("thread")!=="0",gi=Qa;function Ya(n){gi=!!n,Ds("[data-sewing]","sewing",+gi);for(let e of en('[data-flight="seam"],[data-closeup="seam"]'))e.textContent=gi?"\u0428\u043E\u0432":"\u041A\u043E\u0440\u0435\u0448\u043E\u043A";document.querySelector('[data-closeup="macro"]').title=gi?"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0438\u0442\u044C \u0438 \u0441\u0433\u0438\u0431\u044B":"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0433\u0438\u0431\u044B";for(let e of en('[data-mode="shot"]'))e.hidden=!!Qt||!gi;_t?.sewing(gi),ct=!0}en("[data-sewing]").forEach(n=>n.onclick=()=>{if(Ya(n.dataset.sewing==="1"),Qt)return;Qa=gi;let e=new URL(location.href);e.searchParams.set("thread",gi?"1":"0"),history.replaceState(history.state,"",e)});function By(){try{let n=localStorage.getItem("sdvig-paper-v2"),e=JSON.parse(n||localStorage.getItem("sdvig-paper-v1")||"{}");if(!n&&e.curve===19&&e.flexLeaf===72&&e.translucency===38)for(let t of["curve","flexLeaf","translucency"])delete e[t];for(let t of Object.keys(Ai))Number.isFinite(e[t])&&Li(t,Rn(e[t],+(V(t).min||0),+(V(t).max||100)))}catch{}}function Pm(){try{localStorage.setItem("sdvig-paper-v2",JSON.stringify(Object.fromEntries(Object.keys(Ai).map(n=>[n,dr(n)]))))}catch{}}var Vi={...nd.case},li="case",jt=null;function Im(n,e=!0){li=n;let t=nd[n];if(Ds("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-Sn),Math.cos(t.yaw-Sn));jt={ms:0,from:{...Vi,yaw:t.yaw-i,tilt:wn,panX:an,panY:ln,zoom:vt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else jt=null,Vi={...t},Sn=t.yaw,wn=t.tilt,vt=t.zoom||1,an=ln=0,V("zoom").textContent=Math.round(vt*100)+"%";ct=!0}var ss=n=>_m()?gt+n:_d(On,gt,n),dr=n=>Number(V(n).value),Hn=n=>dr(n)/100;function Gn(n,e=3100){clearTimeout(cm),V("notice").textContent=n,V("notice").hidden=!1,cm=setTimeout(()=>V("notice").hidden=!0,e)}function es(n){clearTimeout(hm),V("caption").textContent=n,hm=setTimeout(()=>V("caption").textContent="",6200)}function Li(n,e){let t=V(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function Ds(n,e,t){en(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function zy(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function cd(n,e,t,i=1400){let s=zy(i,Math.round(i/Ua)),r=s.getContext("2d"),o=n.width/(e?2:1),a=n.height,l=Math.min(i/o,s.height/a);return r.fillStyle="white",r.fillRect(0,0,i,s.height),r.imageSmoothingQuality="high",r.drawImage(n,e&&t?o:0,0,o,a,(i-o*l)/2,(s.height-a*l)/2,o*l,a*l),s}function Lm(n,e){let t=new Yt(n.image);t.userData.page=e,t.colorSpace=hn,e!==1&&eh(t),t.anisotropy=Math.min(8,_t.maxAnisotropy),t.needsUpdate=!0,n.map=t}function Rs(n){if(!$t(n))return Promise.resolve();if(bn.has(n))return bn.get(n).load;let e=Or,t=Qt,i=On,s={};return bn.set(n,s),s.load=(async()=>{let r;if(t){let{ix:o,pair:a,right:l}=qo(i,n),{canvas:c}=await t.render(o,a?3024:2048,{previewOnly:!0});try{if(e!==Or||bn.get(n)!==s)return;r=cd(c,a,l)}finally{c.width=c.height=1}}else{r=new Image,r.src=ir[n-1];try{await r.decode()}catch{r.src=ir[n-1]+"&retry=1",await r.decode()}}if(!(e!==Or||bn.get(n)!==s))return s.image=r,_t&&Lm(s,n),s})().catch(r=>{throw bn.get(n)===s&&bn.delete(n),r}),s.load}function Dm(n){bn.get(n)?.map?.dispose(),bn.delete(n)}function ky(){let n=On?.rows?gt:Pn(gt);for(let e of bn.keys())e!==1&&(e<n-3||e>n+4)&&Dm(e)}var zr=0;async function Um(){let n=Pn(gt),e=++zr;for(let t of[n+2,n+3,n-1,n-2].map(dn)){if(e!==zr||Pt||ht)return;try{await Rs(t),e===zr&&!ht&&tn()&&yi()}catch{}}}function Za(n){return bn.get(n)?.map||null}function yi(){if(!_t)return;let n=Pn(gt),e=ht,t=e?e.left:n,i=e?e.right:n+1,s=u=>Za(dn(u)),r=Uo(dn(t)),o=Uo(dn(i)),a=Uo(dn(e&&(e.pos<.5?e.front:e.back))),l=e?je((1-e.pos)/.28):1,c=e?je(e.pos/.28):1,h=u=>Rn((Pn(u)-(On===!0?1:0))/(On?.slots?.length||2*Math.ceil(un/2)),0,1);_t.update({cover:Za(1),binding:Be==="spine"||$n(),left:s(t),right:s(i),front:s(e?.front),back:s(e?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:e?.dir,turn:e?e.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*l,foldR:o.amount*c,upperL:r.upper,upperR:o.upper,grip:e?.grip,translucency:Hn("translucency"),open:Hn("open"),curve:Hn("curve"),flexLeaf:Hn("flexLeaf"),fraction:e?Ha(h(gt),h(e.target),e.progress):h(gt)}),ct=!0}function Vy(n){let e=V("toc");if(e.replaceChildren(),e.hidden=!!Qt||!n.includes(2),e.hidden)return;let t=n.length;for(let[i,[s,r]]of Jo.slice(2).entries()){let o=document.createElement("a"),[a,l,c]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18],h=l+(i-c)*21.6,u=r+" \xB7 "+s;o.href=_h({mode:"read",page:s,one:ns}),o.title=u,o.setAttribute("aria-label",u),o.draggable=!1,o.style.left=100*(n.indexOf(2)+a/432)/t+"%",o.style.top=100*(.5+(h/605-.5)/Da)+"%",o.style.width=100*(408-a)/(432*t)+"%",o.style.height=100*21.5/(605*Da)+"%",o.onclick=d=>{if(o.moved){o.moved=!1,d.preventDefault();return}d.ctrlKey||d.metaKey||d.altKey||d.shiftKey||(d.preventDefault(),rs({mode:"read",page:s,one:ns}))},e.append(o)}}rt("contents",()=>rs({mode:"read",page:2,one:!0}));function Hy(){let n=V("flat").firstElementChild;n.replaceChildren();let e=Pi(gt).filter($t),t=e.length===1;V("flat").classList.toggle("one",t),Vy(e);for(let i of e){let s=bn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.tagName==="IMG"&&(s.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}ct=!0}function Fm(){if(tn()){let n=Be==="orbit"&&(nt||hr())?{...Xt,...Ut,desk:or||O,anchor:or?.selected,hd:Za,...nt?.frame,pointed:nt?0:Xa,page:dn(Pn(gt))||gt-1,flex:Hn("flexLeaf"),hinge:.47*Hn("open")}:null;_t.render({yaw:Sn,tilt:wn,zoom:vt,panX:an,panY:ln,wind:ri,open:Hn("open"),orbit:Be==="orbit",spine:Be==="spine"||$n(),bindingTravel:Be==="orbit"&&!nt?jt?.binding:null,view:Vi,show:n});return}if(Be==="read"){let n=V("flat").firstElementChild,e=Ua*(Pi(gt).filter($t).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+an+"px,"+ln+"px) scale("+vt+")";let s=V("toc");s.hidden||(s.style.width=n.style.width,s.style.height=n.style.height,s.style.transform="translate(-50%,-50%) "+n.style.transform)}else V("shot").style.transform="translate("+an+"px,"+ln+"px) scale("+vt+")"}function el(){return dn(Pn(gt)+(sr[0]==="R"?1:0))}function Go(){let n=el(),e=Uo(n);Li("fold",e.upper===(sr[1]==="T")?Math.round(e.amount*100):0),V("fold").disabled=!$t(n),Ds("[data-corner]","corner",sr)}function hd(){let n=Pi(gt).filter($t);V("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+un+"</small>",V("prev").disabled=!$t(ss(-1)),V("next").disabled=!$t(ss(1)),V("play").disabled=V("prev").disabled&&V("next").disabled,V("scrub").max=un,V("goto").max=un,Li("scrub",gt),V("layout").hidden=Be!=="read",V("physical").hidden=!tn(),V("original").hidden=!Qt,V("contents").hidden=!!Qt,V("zoom").textContent=Math.round(100*vt)+"%",Ds("[data-view]","view",ns?"one":"pair"),$t(el())||(sr=$t(dn(Pn(gt)))?"LB":"RB"),Go()}function Wo(){ht=null,oh=0,ky(),hd(),Be==="read"?Hy():tn()&&(yi(),Za(1)||Rs(1).then(yi).catch(()=>Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),ct=!0,Be!=="shot"&&Um(),Vt(Wa)}function hi(n){Wa=n,oh=0,V("play").innerHTML=$a(n?"pause":"play"),V("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",V("play").setAttribute("aria-label",V("play").title)}function Xo(){for(let[n,e]of[["topView",Hi],["rotateView",xi]])V(n).classList.toggle("on",e),V(n).setAttribute("aria-pressed",e)}function tl(){if(ai()){uh();return}if(jt=null,xi=!1,Xo(),Be==="spine"){Im(li,!1);return}if(Be==="orbit"){cr(rr);return}an=ln=0,vt=1;let n=Io[lt]||Io[1];wn=Hi?0:n.tilt,Sn=Hi?0:n.yaw,V("zoom").textContent="100%",Ts=!0,ct=!0}function Nm(){if(Be!=="studio"||Pt||ht)return;let n={yaw:Sn,tilt:wn,panX:an,panY:ln,zoom:vt};if(Hi=!Hi,tl(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=Sn-n.yaw;n.yaw=Sn-Math.atan2(Math.sin(e),Math.cos(e)),jt={ms:0,duration:460,from:n,to:{yaw:Sn,tilt:wn,panX:an,panY:ln,zoom:vt}}}Vt()}function gh(){As("studio",!1,li==="top")}function xh(){jt&&((Be==="studio"||Be==="orbit"||Be==="spine"&&li==="top")&&((Be==="spine"||$n())&&(Vi={...jt.to}),{yaw:Sn,tilt:wn,panX:an,panY:ln,zoom:vt}=jt.to,V("zoom").textContent=Math.round(vt*100)+"%",jt=null,Fm()),jt=null)}function Ps(n,e=innerWidth/2,t=innerHeight/2){if(ai()){Mm(Ut.zoom*n/vt,e,t);return}if(jt){let r=n/vt;xh(),n=vt*r}Be==="orbit"&&Wr(!1);let i=Rn(n,.55,Be==="orbit"||Be==="spine"?12:6),s=i/vt;an=an*s+(e-innerWidth/2)*(1-s),ln=ln*s+(t-innerHeight/2)*(1-s),i<=1&&(an=0,ln=0),vt=i,V("zoom").textContent=Math.round(100*vt)+"%",ct=!0}function lr(n,e=!0){let t=Be==="shot"?ju.length:8;lt=(n+t)%t;let i=Io[lt]||{name:Be!=="shot"?rm[lt-4]:lt===4?"\u0428\u043E\u0432":lt===5?"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442":"\u041B\u0451\u043D \xB7 \u043E\u0431\u043E\u0440\u043E\u0442"};V("lit").textContent=i.name,Ds("[data-set]","set",lt),V("rigs").classList.toggle("on",lt>=4),document.body.classList.toggle("galleryLight",Be!=="shot"&&lt===4),en("[data-light]").forEach((s,r)=>{s.classList.toggle("here",+s.dataset.light===lt),s.setAttribute("aria-pressed",+s.dataset.light===lt),s.setAttribute("aria-label",s.title)}),_t?.light(Be==="shot"&&lt>=4?1:lt,Hn("exposure")),Be==="shot"&&(V("shot").src=ju[lt],V("snap").querySelector("p").textContent=lt===4||lt===5?"Blender Cycles \xB7 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A":"Blender Cycles \xB7 "+(lt===3||lt===6?"116\u2013117":lt===0?"114\u2013117":"114\u2013115")+" \xB7 \u0421\u0434\u0432\u0438\u0433",V("snap").querySelector("h2").textContent="0"+(lt+1)+"  /  "+i.name),e&&tl(),ct=!0}function Om(n,e=!1){let t=Pn(gt),i=Pn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return fn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:1080,grip:.18,held:e}}function Bm(n,e){n.progress<.43&&e>=.43&&fn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,yi()}var zm=n=>Pi(n).every(e=>!$t(e)||!!Za(e));function ud(n){n.pending=!1,!(Pt||!$t(n.target)||!zm(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(ht||(ht=Om(n.target,!0),ht.grip=n.hit.v),ht.held&&Bm(ht,Nd(n.distance,n.span)))}async function Bo(n,e=!0,t=!1){if(Be==="shot"||!$t(n)||ht||Pt||hr())return;$n()&&cr("spread");let i=Pn(gt),s=Pn(n),r=s>i?1:-1,o=++oi;Pt=!0,zr++;try{let a=new Set([dn(s),dn(s+1),...Pi(gt)]);for(let l of[s,s+1])if(Uo(dn(l)).amount)for(let c of[1,2])a.add(dn(l+(l===s?-c:c)));for(let l of a)if(await Rs(l),o!==oi)return;e&&tn()&&Math.abs(s-i)===2&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(ht=Om(n),t&&(ht.duration=168),yi()):(gt=n,Wo())}catch(a){o===oi&&(console.error(a),Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),hi(!1),hd())}finally{o===oi&&(Pt=!1,ht||Um())}}function ki(n,e=!0){if(!Jn){if(O.active){is(O.index+n);return}if(Ye.goal==="closed"){ar();return}if(ai()){od(n);return}if(!Ye.finale){if(Be==="shot"){lr(lt+n),Vt();return}if(Be==="spine"){gh();return}if($n()){cr("spread",!0),Vt();return}e&&hi(!1),$t(ss(n))?Bo(ss(n)):e||hi(!1)}}}function As(n,e=!1,t=!1){dh(),!e&&(n==="shot"||Be==="shot")&&lt>=4&&n!==Be&&(lt=1),n==="orbit"&&!e&&(rr="spread"),on=null,_i.clear(),mi=null,jt=null,!_t&&n==="spine"&&(n="shot",lt=4),!_t&&(n==="studio"||n==="orbit")&&(n="read"),n==="shot"&&(Qt||!gi)&&(n="read"),!e&&_t&&n==="shot"&&Be==="spine"&&(lt=li==="seam"?4:5),!e&&n==="shot"&&lt===1&&gt>=116&&gt<118&&!Qt&&(lt=6),ht&&(!ht.held&&ht.finish!==0&&(gt=ht.target),ht=null),Pt&&(oi++,Pt=!1),Be=n,Hi=n==="studio"&&t,xi=!1,pn.style.cursor="",document.body.dataset.mode=n,n!=="read"&&(V("toc").hidden=!0),en("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),V("stage").hidden=!tn(),V("flat").hidden=n!=="read",V("shot").hidden=V("snap").hidden=n!=="shot",n==="shot"?(hi(!1),jn("tweak"),es("\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0435 \u0440\u0435\u043D\u0434\u0435\u0440\u044B \xB7 \u043C\u0435\u043D\u044F\u0439 \u0441\u0432\u0435\u0442 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0441\u043B\u0435\u0432\u0430")):n==="spine"?(hi(!1),jn("tweak"),es(gi?"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \xAB\u0428\u043E\u0432\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E":"\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0432 \u043C\u0430\u043A\u0440\u043E")):es(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),lr(lt),Wo(),n==="orbit"&&!Qt&&id()}function Ja(n){tr=null;let e=el();$t(e)&&(n>0?No.set(e,{amount:Rn(n,0,1),upper:sr[1]==="T"}):No.delete(e),Go(),yi())}function ch(n){Jn=n,V("freeze").hidden=!n}var pm=0;function km(n){let e=n-pm,t=Math.min(66,e);if(pm=n,!ci&&!Jn&&V("thumbs").hidden&&!document.hidden){if(tn()&&!nt?.paused&&_t?.step(t)&&(ct=!0),nt?!nt.loading&&!nt.paused&&ja(nt.t+Math.min(500,e)/1e3,!0):Be==="orbit"&&Uy(t),tn()&&!nt){if(Lo&&!ht&&!Pt&&!hr()){let i=Math.sign(Lo);$t(ss(i))?(Lo-=i,Bo(ss(i),!0,!0)):Lo=0}if(tr){let i=tr;if(i.p!==el()||ht)tr=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Ja(Ha(i.from,i.to,1-(1-s)**3)),s<1&&(tr=i)}}if(ri[0]+ri[1]>1e-4){ri[2]+=t*.011;for(let i=0;i<2;i++)ri[i]*=Math.exp(-t/141);ri[0]+ri[1]<=1e-4&&ri.fill(0),ct=!0}if(ht&&!Gi){let i=ht.dir>0?1:0;ri[i]=Math.max(ri[i],(.018+.042*Hn("flexLeaf"))*Math.sin(Math.PI*ht.progress)**2)}}if(on?.pending&&ud(on),jt){let i=jt;i.ms+=t;let s=Rn(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?Ad(i.from,i.to,s):Be==="spine"||$n()?Vi:{};if(i.binding)i.binding=o,Vi={...o,top:0};else for(let a of Object.keys(i.to))o[a]=Ha(i.from[a],i.to[a],r);({yaw:Sn,tilt:wn,panX:an,panY:ln,zoom:vt}=o),V("zoom").textContent=Math.round(100*vt)+"%",ct=!0,s===1&&(i.release&&fn.play("sweep",-.18),jt=null)}if(ht){let i=ht;if(!i.held){i.ms+=t;let s=Rn(i.ms/i.duration,0,1);if(s>=1){i.finish&&(gt=i.target);let r=i.dir*(i.finish?-1:1);Gi||(ri[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*Hn("flexLeaf"))),fn.play("land",r*.51,i.duration<200?.7:1),Wo()}else Bm(i,Ha(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else Wa&&!Pt&&(oh+=t)>=dr("interval")*1e3&&(oh=0,ki(1,!1));if(Be==="orbit"&&Ts&&Ba&&!ht?.held){let i=(Ba.ms+=t)*22e-5;Sn=Ba.yaw+.37*Math.sin(i)+.5*i,wn=Ba.tilt+i,ct=!0}}if(ct&&!ci&&V("thumbs").hidden){ct=!1;try{Fm()}catch(i){console.error(i),tn()&&dd()}}requestAnimationFrame(km)}function dd(){_t=null,Ga=!0,en("#modes [data-mode=studio],#modes [data-mode=orbit]").forEach(n=>n.setAttribute("aria-disabled","true")),lt=1,As("shot"),Gn("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u0435\u043C\u044C \u0440\u0430\u043A\u0443\u0440\u0441\u043E\u0432 \u0435\u0441\u0442\u044C \u0432 \xAB\u041A\u0430\u0434\u0440\u0430\u0445\xBB, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \xAB\u0427\u0442\u0435\u043D\u0438\u0438\xBB.",8e3)}var kr={tweak:"gear",handpanel:"gesture",help:"info",import:null};function jn(n){let e=V(n);e.hidden||(e.hidden=!0,kr[n]&&V(kr[n]).classList.remove("on"),n==="handpanel"&&(Va=!1,Cs.stop(),ch(!1),Fo(!1)),n==="import"&&Es&&(Es.close().catch(()=>{}),Es=null,ah=null))}function vh(n,e=V(n).hidden){if(Object.keys(kr).forEach(t=>{t!==n&&t!=="handpanel"&&jn(t)}),!e){jn(n);return}V(n).hidden=!1,kr[n]&&V(kr[n]).classList.add("on"),V("panels").scrollTop=n==="handpanel"?V("panels").scrollHeight:0}en(".close").forEach(n=>n.onclick=()=>jn(n.closest("section").id));rt("gesture",()=>vh("handpanel"));rt("gear",()=>vh("tweak"));rt("info",()=>vh("help"));en("[data-closeup]").forEach(n=>n.onclick=()=>{Im(n.dataset.closeup),Vt()});en("[data-detail]").forEach(n=>n.querySelector("i").style.backgroundImage="url("+ju[n.dataset.light].replace("still-","mini-").replace(".jpg",".webp")+")");rt("openbook",gh);en("[data-flight]").forEach(n=>n.onclick=()=>{Pt||ht||(hi(!1),cr(n.dataset.flight,!0),Vt())});rt("circle",()=>{xh(),Wr(!Ts)});rt("topView",Nm);rt("rotateView",()=>{Be==="orbit"&&Wr(!1),xi=!xi,Xo(),pn.style.cursor=xi?"grab":"",es(xi?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});en("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){nl();return}if(t===Be&&!ci){O.active?mh():hr()&&ar();return}if(O.active){rs({mode:t,page:Gr(),one:ns,look:t==="shot"&&lt>=4?1:lt,focus:li});return}!_t&&["studio","orbit","spine"].includes(t)||Pt||ci||Be==="shot"?rs({mode:t,page:gt,one:ns,look:(t==="shot"||Be==="shot")&&lt>=4?1:lt,focus:li}):As(t,!1,Be==="spine"&&li==="top")});en("[data-light]").forEach(n=>n.onclick=()=>{Ho(!1),lr(+n.dataset.light,Be!=="spine"&&Be!=="orbit"),Vt()});en("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{sr=n.dataset.corner,Go()}});en("[data-view]").forEach(n=>n.onclick=()=>{ns=n.dataset.view==="one",tl(),Wo()});en("[data-format]").forEach(n=>n.onclick=()=>{zi=n.dataset.format,Ds("[data-format]","format",zi)});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])Li(n),V(n).oninput=()=>{Li(n),n!=="interval"&&n!=="fold"&&Pm(),n==="fold"?Ja(Hn(n)):n==="exposure"?lr(lt,!1):n==="interval"?V("seconds").textContent=dr(n)+" \u0441":yi()};rt("unfold",()=>{tr=null,No.delete(dn(Pn(gt))),No.delete(dn(Pn(gt)+1)),Go(),yi()});rt("reset",()=>{Ya(!Qt&&Qa);for(let[n,e]of Object.entries(Ai))Li(n,e);Pm(),lr(lt),yi()});rt("zoom",()=>{tl()});rt("plus",()=>Ps(vt*1.24));rt("minus",()=>Ps(vt/1.24));rt("prev",()=>ki(-1));rt("next",()=>ki(1));rt("play",()=>{Jn&&Cs.resume(),hi(!Wa),Wa&&!$t(ss(1))&&Bo(1,!1)});function Is(){document.body.classList.toggle("clean"),ct=!0}rt("hide",Is);rt("restore",Is);rt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Is()}catch{Is()}});V("scrub").oninput=()=>{Li("scrub"),V("number").textContent=dr("scrub")+" / "+un};V("scrub").onchange=()=>{if(hi(!1),ht||Pt){hd();return}Bo(dr("scrub"),!1)};var ci=!1,rh=0,ka=!1,hh=null,fd=!1;function pd(){return Ii.active()?{mode:"plan",page:Ii.page,individual:Ii.individual}:{mode:Be,page:Gr(),look:lt,one:ns,angle:nt?"show":Kn||(O.active?O.lit?"glass":O.layout:Ye.goal==="out"?Ye.target:rr),focus:li,top:Hi}}function _h(n){return cl(n,un,On)}function ed(){let n=Gr();for(let e of en("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:Hi||Be==="spine"&&li==="top",look:lt>3&&t==="shot"!=(Be==="shot")?1:lt,one:ns,focus:li};e.href=_h(i),Be===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of en(".share"))e.hidden=!!Qt}function Vt(n=!1){if(!ka||ci||(ed(),Qt))return;let e=pd(),t=_h(e),i=e.mode==="plan"||e.mode==="spine"?"":e.mode==="shot"?" \xB7 "+(lt+1):" \xB7 "+Pi(e.page).filter($t).join("\u2013");document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+Eh[e.mode]+i,t!==location.hash&&(n?history.replaceState({sdvig:!0},"",t):history.pushState({sdvig:!0},"",t))}function yh(){Ii.hide(),fd=!1}function Vm(){if(Ii.active()){if(fd&&!Qt){history.back();return}yh(),hh?(hh=null,Vt(!0)):rs({mode:"read",page:Ii.page,one:td(),look:1},!0)}}function nl(n=!1,e=!1,t=Gr(),i=!1,s=!0){Ii.active()||(hh=e?null:pd()),gd(),ht&&(ht=null,yi()),hi(!1),Pt&&(oi++,Pt=!1),Object.keys(kr).forEach(jn),document.body.classList.contains("clean")&&Is(),Ii.show({pages:ir,sourceLayer:qo,total:un,pdf:Qt,split:On,page:t,individual:i,center:s},n),e||(fd=!Qt,Vt())}var Ii=zd({pages:ir,fit:cd,close:Vm,changed:()=>Vt(!0),open:n=>rs(n)});rt("gallerybtn",()=>nl());rt("number",()=>nl(!0));async function Gy(){if(Qt)return;let n=new URL(location.href);n.hash=_h(pd());try{await navigator.clipboard.writeText(n.href),Gn("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{V("address").value=n.href,V("linkSheet").showModal(),V("address").select()}}en(".share").forEach(n=>n.onclick=Gy);rt("closeLink",()=>V("linkSheet").close());var Ku,Ga=!1;async function Wy(){_t||Ga||(Ku||(Ku=(async()=>{try{_t=om(V("stage"),await Iy(),()=>{ct=!0}),_t.sewing(gi);for(let[n,e]of bn)e.image&&!e.map&&Lm(e,n);V("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ga=!0,dd()})}catch(n){console.warn(n),Ga=!0}})()),await Ku)}async function rs(n,e=!1,t=!1){n.mode==="shot"&&(Qt||!gi)&&(n={...n,mode:"read"}),dh();let i=++rh,s=n.mode==="plan"?0:n.page||1;if(ci=!0,hi(!1),oi++,zr++,Pt=!1,ht=null,jt=null,on=null,_i.clear(),mi=null,V("movie").open&&V("movie").close(),V("linkSheet").open&&V("linkSheet").close(),jn("tweak"),jn("help"),n.mode==="plan"){nl(!1,t,n.page,n.individual,n.page>1),ka=!0,ci=!1,V("loading").hidden=!0,t?(ed(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"):Vt(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!_t&&!Ga&&!Ii.active()&&(V("loading").hidden=!1),Pt=!0;try{let o=[];if(r&&o.push(Wy().then(()=>_t?.ready(n.look??lt))),n.mode!=="shot"){let a=ll(s,un,On);for(let l of a)o.push(Rs(l));r&&o.push(Rs(1))}if(await Promise.all(o),i!==rh)return;yh(),hh=null,gt=s,n.one!==void 0&&(ns=n.one),n.focus&&(li=n.focus),n.mode==="orbit"&&(rr=ei.includes(n.angle)||Ed(n.angle)?"spread":n.angle||"spread"),lt=n.look??(lt>3?1:lt),Pt=!1,r&&!_t?!ka&&n.mode==="studio"&&!location.hash?dd():(As(n.mode==="spine"?"shot":"read"),Gn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041C\u043E\u0436\u043D\u043E \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0434\u0440\u044B.")):(As(n.mode,!0,n.top),n.mode==="orbit"&&(ei.includes(n.angle)||ol(n.angle))&&ur(n.angle),n.mode==="orbit"&&n.angle==="show"&&Cm())}catch(o){if(i!==rh)return;Pt=!1,console.error(o),(!ka||!_t&&tn())&&As("shot"),Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===rh&&(ka=!0,ci=!1,Pt=!1,V("loading").hidden=!0,t?(ed(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+Eh[Be]+(["read","studio","orbit"].includes(Be)?" \xB7 "+Pi(gt).filter($t).join("\u2013"):"")):Vt(e))}}function Hm(){let n=Ud(location.hash,ir.length,td());if(Qt){let e=location.hash;yh(),ci=!0,md(null,!1).then(()=>{ci=!1,!Qt&&location.hash===e&&rs(n,!0,!0)});return}rs(n,!0,!0)}window.addEventListener("hashchange",Hm);async function Gm(n){if(!n)return;if(!/\.pdf$/i.test(n.name)&&n.type!=="application/pdf"){Gn("\u0412\u044B\u0431\u0435\u0440\u0438 PDF-\u0444\u0430\u0439\u043B");return}hi(!1),Ii.active()&&(yh(),!_t&&tn()&&As("read"),Vt(!0)),jn("import");let e=++$u,t;try{Gn("\u0427\u0438\u0442\u0430\u044E PDF\u2026",3e4),window.PDFEngine||await gm("viewer/pdf_engine.js"),t=await window.PDFEngine.open(new Uint8Array(await n.arrayBuffer()));let i=await vd(t,()=>e===$u);if(!i||e!==$u){await t.close();return}V("notice").hidden=!0,Es&&Es.close().catch(()=>{}),ah=i,zi=i.format,V("asSheets").hidden=zi!=="rows",V("pdfmode").classList.toggle("mixedRows",zi==="rows"),V("sheetHint").hidden=zi!=="rows",V("titleHint").hidden=zi==="rows",Ds("[data-format]","format",zi),vm=n.name,V("filedesc").textContent=n.name+" \xB7 "+t.count+" \u043B. PDF",Es=t,vh("import",!0)}catch(i){console.error(i),t&&t.close().catch(()=>{}),Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E PDF \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F.")}}async function md(n,e){dh(!0);let t={source:Qt,split:On,total:un,page:gt,store:new Map(bn),mode:Be,sewn:gi},i=++Or;oi++,zr++,Pt=!0,ht=null,hi(!1),Qt=n,On=e,un=n?e?.total??(e==="mixed"?n.count*2-1:n.count*(e?2:1)):ir.length,gt=n?1:114,bn.clear(),V("loading").hidden=!1;try{for(let s of new Set([1,dn(Pn(gt)),dn(Pn(gt)+1)]))await Rs(s);if(i!==Or)return;t.store.forEach(s=>s.map?.dispose()),t.source?.close().catch(()=>{}),No.clear(),Pt=!1,Ya(!n&&Qa),(Be==="shot"||!_t&&tn())&&(Be=_t?"studio":"read"),As(Be),Gn((n?vm:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D")+" \xB7 "+un+" \u0441\u0442\u0440.")}catch(s){if(console.error(s),i!==Or)return;Or++,Qt=t.source,Ya(t.sewn),On=t.split,un=t.total,gt=t.page,n?.close().catch(()=>{}),bn.forEach(r=>r.map?.dispose()),bn.clear(),t.store.forEach((r,o)=>{r.image&&bn.set(o,r)}),Pt=!1,Wo(),Gn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442. \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.")}finally{V("loading").hidden=!0}}rt("pdf",()=>V("file").click());rt("sourcebtn",()=>V("file").click());rt("original",()=>{jn("tweak"),md(null,!1)});V("file").onchange=n=>{Gm(n.target.files[0]),n.target.value=""};rt("applyPDF",()=>{if(Es){let n=Es,e=zi==="rows"?ah:zi==="mixed"?"mixed":zi==="spread";Es=null,ah=null,jn("import"),md(n,e)}});window.addEventListener("dragover",n=>n.preventDefault());window.addEventListener("drop",n=>{n.preventDefault(),Pt||Gm(n.dataTransfer.files[0])});function Fo(n){V("cam").hidden=!n,V("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var Cs=window.SdvigHands.create({video:V("video"),canvas:V("pose"),landmarks(n,e,t){if(_t?.hands(n),ct=!0,n.length!==1||nt||!za()||!tn()||Jn)return pi&&qa(),O.active&&(O.hover=0),!!nt;let i=n[0],s=al(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(O.active){if(pi)return s.pinch>.57?(pi.closed&&ts(),qa(),!0):(!O.close&&s.size>pi.size*1.36&&ts(pi.p),O.close||wm(pi,r,o),!0);if(O.hover=ph()&&!O.close?Ls(_t.leafAt(r,o)?.page||0):0,s.pinch<.3){if(O.close)return pi={p:O.close,size:s.size,closed:!0},!0;let a=Sm(r,o);return a&&(pi={...a,size:s.size}),!0}return!1}if(!hr()&&!$n()&&Be!=="spine"&&!Gi){let a=_t.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(ri[a.side>0?1:0]=.085*a.u)}return!1},next:()=>um(1),prev:()=>um(-1),spread:n=>{za()&&(n?ur():fh())},finish:()=>{za()&&Ye.goal!=="closed"&&rd()},zoom:n=>{za()&&!Jn&&!Ye.finale&&Ps(vt*n)},paused:ch,status:(n,e)=>{V("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(Fo(!1),ch(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(Fo(!0),Cs.active&&document.body.classList.add("camera-live"))}}),Va=!1;rt("startcam",async()=>{if(Va||Cs.active){Cs.stop(),Va=!1,Fo(!1),ch(!1);return}Va=!0,V("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await Cs.start();Fo(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),Fo(!1),V("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{Va=!1}});rt("freeze",()=>Cs.resume());rt("stopmini",()=>jn("handpanel"));rt("rehearse",async()=>{Be!=="orbit"&&await rs({mode:"orbit",page:gt,look:lt>3?1:lt}),Be==="orbit"&&!document.body.classList.contains("clean")&&Is()});var pn=V("touch"),_i=new Map,Xy=Bd(),on=null,mi=null,Do=0;function Wm(){let[n,e]=Array.from(_i.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function gd(){zo(),(O.held||O.scrubbing||O.preview!=null)&&qa(),ht?.held&&(ht=null,yi()),on?.link&&(on.link.moved=!0),on=null,mi=null,_i.clear(),pn.style.cursor=""}function qy(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?Ah(i,s,n.hit.axis):{across:i,down:s}}pn.oncontextmenu=n=>n.preventDefault();pn.onpointerdown=n=>{if(nt)return;if(Ye.finale){Ye.goal==="closed"&&ar();return}if(Jn||Pt||ci||ht&&!ht.held)return;let e=n.clientX,t=n.clientY;xh();let i=n.target?.closest?.("#toc a");if(i&&(i.moved=!1),(i||pn).setPointerCapture(n.pointerId),_i.set(n.pointerId,{x:e,y:t}),_i.size===2){(O.held||O.scrubbing||O.preview!=null)&&qa(),ht?.held&&(ht=null,yi()),on?.link&&(on.link.moved=!0),mi=Wm(),on=null,Do=0;return}if(_i.size!==1)return;let s=Be==="spine"&&li==="top"||$n(),r=tn()&&!ai()&&(Be!=="spine"||s)?_t.hit(e,t,s,n.pointerType==="touch"?14:7):null,o=O.active&&!!O.close&&Ut.zoom>1.015,a=n.button===2||n.shiftKey||n.button===1||o,l=tn()&&(n.altKey||xi),c="orbit";a||!tn()?c="pan":!l&&r?c=s?$n()?"orbit":"cover":"paper":!l&&vt>=1.55&&Be!=="orbit"&&(c="pan"),Be==="orbit"&&Wr(!1);let h=performance.now();on={id:n.pointerId,link:i,x:e,y:t,lastX:e,lastY:t,pan:a,detail:o,sample:h,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:r,moved:!1},O.browsing&&!a&&ph()?on.leaf=Tm(e,t,O.close||_t.leafAt(e,t)?.page):O.active&&!a?on.leaf=Sm(e,t):ai()&&!a&&Xt.expanded===1&&Ye.goal==="out"&&(on.print=_t.leafAt(e,t)?.facing,zo()),(c==="paper"||c==="cover")&&hi(!1)};function Xm(n){if(Jn||nt)return;let e=n.clientX,t=n.clientY;if(!_i.has(n.pointerId)){if(ph()&&!O.close&&!pi){O.hover=Ls(_t.leafAt(e,t)?.page||0),pn.style.cursor=O.hover?"pointer":"grab",ct=!0;return}if(!O.active&&ai()&&Xt.expanded===1&&Ye.goal==="out"&&n.pointerType!=="touch"){ws={x:e,y:t,ms:ws?.ms??42};return}if(tn()&&!ht&&n.pointerType==="mouse"){let l=Be==="spine"&&li==="top"||$n(),c=!hr()&&!xi&&!n.altKey&&(Be!=="spine"||l)?_t.hit(e,t,l):null;pn.style.cursor=n.shiftKey?"move":c?!l&&$o(c)?c.side*(c.v-.5)>0?"nesw-resize":"nwse-resize":l||c.u>.75?"pointer":"ew-resize":"grab"}return}if(_i.set(n.pointerId,{x:e,y:t}),_i.size===2&&mi){let l=Wm();Ps(vt*l.d/Math.max(1,mi.d),l.x,l.y),ai()?(Ut.panX+=l.x-mi.x,Ut.panY+=l.y-mi.y):(an+=l.x-mi.x,ln+=l.y-mi.y),mi=l,ct=!0;return}let i=on;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=qy(i,e,t);if(!i.moved){if(Do=0,i.print&&Ye.goal==="out"&&!O.active&&!n.altKey){let l=Ye.target==="wave"&&Xt.weights[2]===1,c=Ye.target==="tunnel"&&Xt.weights[1]===1,h=c||innerWidth/innerHeight<.88;(l||c)&&(h?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:l?Xt.clock:Xt.travel,vertical:h,span:l?9.52:Math.PI/.236})}i.type==="paper"?(i.type=Fd(i.hit,s,r),i.type==="fold"?(fn.play("fold",i.hit.side*.7),sr=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Go(),i.start=Hn("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=ss(i.dir),$t(i.target)&&!zm(i.target)&&Promise.all(Pi(i.target).filter($t).map(Rs)).then(()=>{on===i&&!Pt&&ud(i)}).catch(()=>{}))):i.type==="orbit"&&Hi&&(Hi=!1,Xo(),Vt(!0))}if(i.moved=!0,i.link&&(i.link.moved=!0),ai()){if(i.seeking){let l=i.seeking;Ye.seek(l.start+l.span*(l.vertical?-r/innerHeight:s/innerWidth)),Xt=Ye.tick(0),pn.style.cursor="grabbing"}else i.leaf?wm(i.leaf,e,t):i.pan||O.active?(vi=null,Ut.panX+=e-i.lastX,Ut.panY+=t-i.lastY):(Ut.ry+=(e-i.lastX)*.004,Ut.rx+=(t-i.lastY)*.004);ct=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),Gi||(ri[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let l=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Ja(i.start+l/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let l=performance.now(),c=-o*i.dir;if(c!==i.distance){let h=Math.max(8,l-i.sample);i.speed=(c-i.distance)/h,i.sample=l,i.distance=c}i.pending=!0,pn.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||vt>1.01)&&(an+=e-i.lastX,ln+=t-i.lastY,ct=!0);else if(i.type==="orbit"){if(!Gi){let l=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));ri[e>i.lastX?0:1]=l}Ts=!1,Sn-=(e-i.lastX)*.007,wn=Be==="orbit"?wn+(t-i.lastY)*.006:Rn(wn+(t-i.lastY)*.006,0,1.374),ct=!0}i.lastX=e,i.lastY=t}pn.onpointermove=Xm;pn.onpointerleave=()=>{zo(),!O.held&&O.hover&&(O.hover=0,pn.style.cursor="",ct=!0)};function qm(n,e=!1){if(!_i.has(n.pointerId))return;let t=on;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&Xm(n),_i.delete(n.pointerId),_i.size<2&&(mi=null),!t||n.pointerId!==t.id)return;if(on=null,pn.style.cursor="",t.seeking){e&&(Ye.seek(t.seeking.start),Xt=Ye.tick(0),ct=!0);return}if(O.active){if(t.detail&&!t.moved&&!e){Ka(Xr);return}if(t.leaf?.browse){Ny(t,n,e);return}if(e&&t.leaf){let a=O.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&qa(),!t.moved&&!e&&!t.pan&&(O.close||t.leaf)&&ts(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&ai()){Oy(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(Lo=t.steps*t.hit.side,fn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=Hn("fold"),l=e?t.start:a<.34?0:a*.82;Gi?Ja(l):tr={p:el(),from:a,to:l,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,l=!e&&!Jn&&$t(t.target)&&Od(t.distance,t.span,a);if(!e&&t.pending&&!Jn&&ud(t),ht?.held){let c=ht;if(e||Jn){ht=null,yi();return}c.held=!1,c.start=c.progress,c.finish=l?1:0,c.duration=135+Math.abs(c.finish-c.progress)*(l?465:370)}else l&&ki(t.dir);return}if(e||Jn)return;if(t.type==="cover"&&(!t.moved||r)){gh();return}if(t.type==="paper"){if($o(t.hit)){fn.play("fold",t.hit.side*.65),sr=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Go(),Ja(Hn("fold")>.4?0:.77);return}if(t.hit.u>.75){ki(t.hit.side);return}}if(!tn()&&vt<=1&&r){an=ln=0,ct=!0,ki(i<0?1:-1);return}if(t.moved||t.link)return;let o=performance.now();if(Do&&o-Do<340){Do=0,ai()?Ut.zoom>1.01?uh():Mm(2.1,n.clientX,n.clientY):vt>1.01?Ps(1):Ps(2.05,n.clientX,n.clientY);return}Do=o,!tn()&&vt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&ki(t.x<innerWidth/2?-1:1)}pn.onpointerup=n=>qm(n);pn.onpointercancel=pn.onlostpointercapture=n=>qm(n,!0);window.addEventListener("blur",gd);var Oa=0,mm=0;pn.addEventListener("wheel",n=>{if(n.preventDefault(),nt||Jn||on||mi||ci||Ye.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(O.active&&O.close&&Ut.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){vi=null,Ut.panX-=n.deltaX*e,Ut.panY-=n.deltaY*e,ct=!0;return}if(O.browsing&&!O.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-mm>180||i*Oa<0)&&(Oa=0),mm=t,Oa+=Rn(i,-104,104);let s=Math.trunc(Oa/64);s&&(Oa-=64*s,is(O.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=Xy(n.deltaX*e,performance.now());t&&ki(t);return}ht||Ps(vt*Math.exp(Rn(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{_t?.resize(),ct=!0});window.addEventListener("keydown",n=>{if(V("movie").open||V("linkSheet").open||ci)return;if(nt){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Rm():n.key===" "?V("pause40").click():n.key==="ArrowRight"?lh(1):n.key==="ArrowLeft"&&lh(-1);return}if(n.key==="Escape"){V("thumbs").hidden?V("lightMenu").hidden?O.close?ts():Ye.goal==="closed"||ai()?ar():document.body.classList.contains("clean")?Is():Object.keys(kr).forEach(jn):Ho(!1):Vm();return}let e=n.key.toLowerCase(),t=O.active&&["f","\u0430","enter"," "].includes(e),i=O.browsing&&(n.target===V("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===V("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!hr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!V("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?mh():e===" "?ts():bm();return}if(tn()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?rd():Dy());return}if(Ye.finale){Ye.goal==="closed"&&!n.repeat&&ar();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Be==="spine"&&(e===" "||e==="enter")){gh();return}e==="arrowright"||e==="pagedown"?ki(1):e==="arrowleft"||e==="pageup"?ki(-1):e==="home"?O.active?is(1):Bo(1,!1):e==="end"?O.active?is(O.count):Bo(un,!1):e===" "&&Be!=="shot"?V(ai()?"motion":"play").click():e==="0"?(Hi=!1,tl(),Be==="studio"&&Vt(!0)):e==="t"||e==="\u0435"?Nm():e==="="||e==="+"?Ps(vt*1.23):e==="-"?Ps(vt/1.23):e==="h"||e==="\u0440"?Is():e==="g"||e==="\u043F"?nl():/^[1-8]$/.test(e)&&tn()?(lr(+e-1,!1),Vt()):/^[1-7]$/.test(e)&&Be==="shot"&&(lr(+e-1),Vt())}});function Yy(){Ya(Qa),By(),Hm(),requestAnimationFrame(km)}var Vr=V("movie");V("startMovie").onclick=()=>{Vr.open||Vr.showModal(),V("clip").play().catch(()=>{})};V("endMovie").onclick=()=>Vr.close();Vr.onclose=()=>{V("clip").pause(),V("startMovie").focus()};Vr.onclick=n=>{n.target===Vr&&Vr.close()};Yy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
