/* Сдвиг • Hand controls. Nothing opens, fetches or accesses a camera until start().
   Video controls are in selfie coordinates. Mirror the video in CSS, not the overlay. */
(() => {
  'use strict';
  const root = globalThis;
  const scriptURL=root.document?.currentScript?.src;
  const version = '0.10.14';
  const cdn = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@' + version;
  const weights = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  const limits = (x, a, b) => Math.max(a, Math.min(x, b));
  const pointDist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  const none = ()=>{};
  const bones = [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];
  const handSignature = (marks,aspect=4/3) => {
    if (!marks || marks.length!==21 || marks.some(p=>!p || !Number.isFinite(p.x+p.y))) return null;
    const p=marks.map(q=>({x:(1-q.x)*aspect,y:q.y}));
    const d=(i,j)=>pointDist(p[i],p[j]);
    const span=Math.max(d(5,17),.88*d(0,9));
    if (span<.065 || span>.85) return null;
    const dir=(tip)=>{
      const m=tip-3,j=tip-2;
      return d(tip,m)>d(j,m)*1.56 && d(0,tip)>d(0,j)+.13*span;
    };
    const ext=[8,12,16,20].map(dir);
    const center=[0,5,9,13,17].reduce((q,k)=>({x:q.x+p[k].x/5,y:q.y+p[k].y/5}),{x:0,y:0});
    const raised=ext.every(Boolean) && p[9].y < p[0].y - span*.31 && p[12].y < p[9].y - span*.25;
    const gap=d(4,8)/span;
    const poised=!ext[1]&&!ext[2]&&!ext[3] && (ext[0] || gap<.63 || d(8,0)>d(6,0)-span*.17);
    // A pinched index finger stays above the knuckles. For a fist all
    // fingertips must curl back into the palm, independent of hand rotation.
    const fist=!ext.some(Boolean) && [8,12,16,20].every(i=>
      d(i,0)<1.07*d(i-3,0) && d(i,i-3)<.8*span);
    return {x:center.x/aspect,y:center.y/aspect,span:span/aspect,gap,raised,poised,
      fist,open:ext.filter(Boolean).length>=3};
  };
  function singleHand({next=none,prev=none,zoom=none,status=none,paused=none}={}) {
    let trail=[],last=null,hold=null,latched=false,quiet=null,release=0;
    let frozen=false,lastTurn=-Infinity,turning=false,lastVisible=-Infinity;
    let pinch=null,palmClear=false,feedbackUntil=-1;
    function reset(){
      trail=[];last=null;hold=null;pinch=null;quiet=null;
    }
    function resume(){
      reset();frozen=false;latched=true;palmClear=false;release=0;
      feedbackUntil=-1;turning=false;paused(false);status('Покажи руку','ready');
    }
    function push(marks,t,aspect=4/3){
      const q=handSignature(marks,aspect);
      if(!q){
        if(t-lastVisible>180){reset();turning=false;latched=false;release=0;palmClear=true}
        if(!frozen && t-lastVisible>500 && t>feedbackUntil)status('Покажи руку','ready');
        return 'missing'
      }
      if(t-lastVisible>200 || t<=lastVisible)reset();
      const dt=limits(t-lastVisible,8,100);
      lastVisible=t;
      // Reject a sudden change of hand or a detection at a different depth.
      if(last && (pointDist(q,last)>.25 || Math.abs(Math.log(q.span/last.span))>.54))reset();
      const blend=1-Math.exp(-dt/39);
      const u={...q,t};
      if(last)for(const k of ['x','y','span','gap'])u[k]=last[k]+(q[k]-last[k])*blend;
      last=u;
      const here=()=>({x:u.x,y:u.y,t});
      if(!q.raised || turning || t-lastTurn<570){
        hold=null;
        if(!release)release=t;
        if(t-release>=240){latched=false;palmClear=true}
      }else{
        release=0;
        if(!hold || pointDist(hold,u)>Math.max(.029,u.span*.19))hold=here();
        // A moving open hand can still swipe. Only a sustained stop sign pauses.
        if(!latched && t-hold.t>420){
          if(frozen && palmClear){resume();return 'resume'}
          if(!frozen){
            reset();latched=true;palmClear=false;frozen=true;
            paused(true);status('Пауза · подними ладонь ещё раз','paused');
            return 'pause'
          }
        }
      }
      if(frozen)return 'paused';
      if(t>feedbackUntil)status('Рука в кадре','tracking');
      if(turning || t-lastTurn<570){
        if(!quiet || pointDist(u,quiet)>.034)quiet=here();
        if(quiet && t-quiet.t>145 && t-lastTurn>=570){turning=false;trail=[];quiet=null}
        return 'cooldown'
      }
      if(q.poised){
        // Normalize pinch distance by palm span so moving the entire hand
        // towards the lens doesn't zoom the book. Smooth in log scale.
        const size=Math.log(.32+limits(u.gap,0,2.35));
        if(!pinch)pinch={...here(),base:size,applied:size,active:false};
        if(!pinch.active && pointDist(u,pinch)>.075)pinch={...here(),base:size,applied:size,active:false};
        if(!pinch.active && t-pinch.t>55 && Math.abs(size-pinch.base)>.075)pinch.active=true;
        if(pinch.active){
          trail=[];
          const delta=size-pinch.applied;
          if(Math.abs(delta)>.019){
            const increment=limits(delta,-.082,.082);
            pinch.applied+=increment;zoom(Math.exp(increment*1.22));
            status(increment>0?'Приближение':'Отдаление','zoom');feedbackUntil=t+270;
          }
          return 'pinch'
        }
      }else if(pinch){
        if(pinch.active){trail=[];lastTurn=t-370}
        pinch=null
      }
      trail.push(here());
      while(trail.length>2 && t-trail[0].t>480)trail.shift();
      const threshold=limits(1.12*u.span,.14,.215);
      for(let n=0;n<trail.length-1;n++){
        const start=trail[n],dx=u.x-start.x,dy=u.y-start.y,ms=t-start.t;
        if(ms<75 || Math.abs(dx)<threshold || Math.abs(dx)<Math.abs(dy)*1.8 || Math.abs(dx)<.00043*ms)continue;
        const travel=trail.slice(n+1).reduce((sum,z,j)=>sum+Math.abs(z.x-trail[n+j].x),0);
        if(Math.abs(dx)<.80*travel)continue;
        reset();turning=true;lastTurn=t;feedbackUntil=t+570;
        if(dx<0){next();status('Вперёд','next');return 'next'}
        prev();status('Назад','prev');return 'prev'
      }
      return 'tracking'
    }
    return {push,resume,reset,get paused(){return frozen}};
  }
  function recognizer(args={}) {
    const single=singleHand(args),status=args.status||none;
    let pair=[],fist=null,lastPair=-Infinity,lastMove=-Infinity,lastFist=-Infinity;
    let lastDirection=null;
    let latched=false;
    function pushFrame(sets,t,aspect=4/3){
      const hands=sets.map(m=>handSignature(m,aspect)).filter(Boolean);
      if(hands.length!==1 || !hands[0].fist){
        if(t-lastFist>170){fist=null;latched=false}
      }
      if(hands.length===2 && args.spread){
        single.reset();
        const [a,b]=hands;
        const gap=Math.abs(a.x-b.x);
        const flat=Math.abs(a.y-b.y)<.29;
        lastPair=t;
        // A finger or even one hand is often hidden briefly as palms meet.
        // Keep the last good samples, never count a partial hand as motion.
        if(!a.open || !b.open || !flat)return 'pair';
        const last=pair[pair.length-1];
        if(last&&(t-last.t>250||t<=last.t)){pair=[];lastDirection=null}
        pair.push({gap,t});
        // A user can hold the palms still for several seconds before
        // gathering. Keep a rolling window rather than expiring mid-gesture.
        while(t-pair[0].t>1100)pair.shift();
        // Use the distance, never handedness. MediaPipe can swap detections
        // when the palms approach one another or overlap for a frame.
        // Measure from the most recent movement's extremes, including the
        // turnaround. A fixed lockout used to swallow the return gesture.
        let lo=gap,hi=gap;
        for(const sample of pair){
          if(t-sample.t<80)break;
          lo=Math.min(lo,sample.gap);hi=Math.max(hi,sample.gap)
        }
        const outward=gap-lo>.20&&gap>.44;
        const inward=(hi-gap>.17&&gap<.425)||(hi-gap>.24&&gap<.51);
        if(pair.length>=3&&t-lastMove>=145&&(outward||inward)&&(lastDirection!==outward||t-lastMove>1100)){
          if(single.paused)single.resume();
          pair=[{gap,t}];lastMove=t;lastDirection=outward;
          args.spread(outward);
          status(outward?'Разлёт':'Сборка','tracking');
          return outward?'spread':'gather'
        }
        status('Две ладони · разведи или сведи руки','tracking');
        return 'pair'
      }
      // Suppress a false swipe/pause as one hand exits before the other.
      if(t-lastPair<300)return 'cooldown';
      if(args.finish && hands.length===1 && hands[0].fist){
        const q=hands[0];
        single.reset();
        if(!fist || t-lastFist>190 || pointDist(fist,q)>.08)fist={...q,t};
        lastFist=t;
        if(!latched && t-fist.t>=560){
          latched=true;
          if(single.paused)single.resume();
          args.finish();status('Книга закрыта · взмах, чтобы открыть','tracking');
          return 'finish'
        }
        return 'fist'
      }
      if(t-lastFist<180)return 'cooldown';
      return single.push(sets[0],t,aspect)
    }
    return {push:(marks,t,aspect)=>pushFrame(marks?[marks]:[],t,aspect),
      pushFrame,resume:single.resume,get paused(){return single.paused}};
  }
  const bytesOf = source=>{
    if(typeof source==='string'){
      if(Uint8Array.fromBase64)return Uint8Array.fromBase64(source);
      const str=atob(source),data=new Uint8Array(str.length);
      for(let j=0;j<str.length;j++)data[j]=str.charCodeAt(j);
      return data
    }
    return source instanceof Uint8Array?source:new Uint8Array(source);
  };
  function localURL(data,type){
    return URL.createObjectURL(new Blob([bytesOf(data)],{type}));
  }
  // The optional embedded files are loaded without a CDN. Otherwise the web
  // runtime fetches public MediaPipe files only. No frame is ever uploaded.
  async function modelLoader(signal,report){
    const assets=root.SdvigHandAssets,urls=[];
    const url=(data,type)=>{const value=localURL(data,type);urls.push(value);return value};
    const check=()=>{if(signal.aborted)throw new DOMException('Остановлено','AbortError')};
    try{
      const sdk=await import(assets?.bundle ? url(assets.bundle,'text/javascript') : cdn+'/vision_bundle.mjs');
      check();
      const paths=await sdk.FilesetResolver.forVisionTasks(cdn+'/wasm');
      check();
      const simd=!paths.wasmBinaryPath.includes('nosimd');
      if(assets){
        const loader=simd?assets.loader:assets.loaderNoSimd,wasm=simd?assets.wasm:assets.wasmNoSimd;
        if(!loader || !wasm || !assets.model)throw Error('assets');
        paths.wasmLoaderPath=url(loader,'text/javascript');
        paths.wasmBinaryPath=url(wasm,'application/wasm')
      }
      report('Подготавливаю распознавание','loading');
      const modelBuffer=assets ? bytesOf(assets.model) : await (async()=>{
        const response=await fetch(weights,{signal,credentials:'omit',cache:'force-cache',referrerPolicy:'no-referrer'});
        if(!response.ok)throw Error('model');
        return new Uint8Array(await response.arrayBuffer())
      })();
      check();
      const engine=await sdk.HandLandmarker.createFromOptions(paths,{
        baseOptions:{modelAssetBuffer:modelBuffer,delegate:'CPU'},runningMode:'VIDEO',numHands:2,
        minHandDetectionConfidence:.55,minHandPresenceConfidence:.53,minTrackingConfidence:.55
      });
      if(signal.aborted){engine.close();check()}
      return engine
    }finally{urls.forEach(value=>URL.revokeObjectURL(value))}
  }
  // The normal web build can run the synchronous CPU detector away from
  // the WebGL renderer. The same file also works inline in offline exports.
  if(typeof WorkerGlobalScope!=='undefined' && root instanceof WorkerGlobalScope && root.name==='sdvig-hands'){
    let engine;
    root.onmessage=async({data})=>{
      try{
        if(data.init){
          engine=await modelLoader(new AbortController().signal,none);
          root.postMessage({ready:true})
        }else{
          const {landmarks}=engine.detectForVideo(data.image,data.time);
          root.postMessage({landmarks:landmarks||[]})
        }
      }catch{root.postMessage({failed:true})}
      finally{data.image?.close()}
    };
    return
  }
  async function loadTracker(signal,report){
    if(!scriptURL||root.SdvigHandAssets||!root.Worker||!root.OffscreenCanvas||!root.createImageBitmap)
      return modelLoader(signal,report);
    let worker,waiting;
    function terminateWorker(){
      signal.removeEventListener('abort',terminateWorker);
      worker?.terminate();worker=null;
      waiting?.reject(Error('tracker stopped'));waiting=null
    }
    function request(data,transfer=[]){
      return new Promise((resolve,reject)=>{
        if(!worker)throw Error('tracker unavailable');
        waiting={resolve,reject};
        worker.postMessage(data,transfer)
      })
    }
    try{
      worker=new root.Worker(scriptURL,{name:'sdvig-hands'});
      signal.addEventListener('abort',terminateWorker,{once:true});
      worker.onerror=worker.onmessageerror=terminateWorker;
      worker.onmessage=({data})=>{
        if(data.failed){terminateWorker();return}
        waiting?.resolve(data);waiting=null
      };
      report('Подготавливаю распознавание','loading');
      await request({init:true});
      let fallback;
      return {close(){terminateWorker();fallback?.close()},async detectForVideo(video,time){
        if(fallback)return fallback.detectForVideo(video,time);
        // Some browsers expose OffscreenCanvas but cannot transfer video
        // frames to it. Retain the original detector on those browsers.
        let image;
        try{
          image=await root.createImageBitmap(video);
          return await request({image,time},[image])
        }catch(e){
          image?.close();terminateWorker();
          if(signal.aborted)throw e;
          fallback=await modelLoader(signal,none);
          return fallback.detectForVideo(video,time)
        }
      }}
    }catch(e){
      terminateWorker();
      if(signal.aborted)throw e;
      return modelLoader(signal,report)
    }
  }
  function paint(c,video,sets,frozen){
    if(!c)return;
    const w=video.videoWidth||640,h=video.videoHeight||480;
    if(c.width!==w || c.height!==h){c.width=w;c.height=h}
    const g=c.getContext('2d');
    if(!g)return;
    g.clearRect(0,0,w,h);
    for(const p of sets){
    const a=p.map(q=>[(1-q.x)*w,q.y*h]),k=w/640;
    g.lineWidth=3*k;g.lineJoin='round';g.lineCap='round';g.strokeStyle=frozen?'#ffd179':'rgba(255,255,255,.77)';
    g.beginPath();
    for(const path of bones){g.moveTo(...a[path[0]]);for(let j=1;j<path.length;j++)g.lineTo(...a[path[j]])}
    g.stroke();
    for(const i of [0,4,8,12,16,20]){
      g.beginPath();g.arc(...a[i],(i===4||i===8?8:5)*k,0,Math.PI*2);
      g.fillStyle=frozen?'#ffd179':i===4||i===8?'#caff95':'#fff';g.fill();
    }
    }
  }
  function create(args){
    const {video,canvas,paused=none,status=none}=args;
    let stream=null,model=null,job=null,frame=0,token=0,rec=null,prior='',pending=null;
    function report(msg,kind='ready'){
      if(kind+msg!==prior){prior=kind+msg;status(msg,kind)}
    }
    const release=()=>{
      if(job)job.abort();
      job=null;
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      if(stream)for(const track of stream.getTracks())track.stop();
      stream=null;
      if(video?.srcObject){video.pause();video.srcObject=null}
      if(model)try{model.close()}catch{}
      model=null;
      if(canvas?.getContext)canvas.getContext('2d')?.clearRect(0,0,canvas.width,canvas.height);
      args.landmarks?.([],0,1);
      if(rec?.paused)paused(false);
      rec=null;pending=null;
      root.removeEventListener?.('pagehide',stop);
    };
    function stop(){
      token++;release();report('Камера выключена','off');
    }
    function error(message){
      token++;release();report(message,'error');return false;
    }
    async function connect(id){
      if(!video)return error('Видео камеры недоступно');
      if(!root.navigator?.mediaDevices?.getUserMedia || root.isSecureContext===false)
        return error('Открой страницу в браузере по HTTPS или через localhost');
      job=new AbortController();
      const signal=job.signal;
      root.addEventListener?.('pagehide',stop);
      const current=()=>id===token && !signal.aborted;
      let phase='model';
      try{
        report('Загружаю MediaPipe','loading');
        const timeout=setTimeout(()=>{if(current())error('MediaPipe не загрузился. Проверь интернет и повтори.')},45000);
        let detector;
        try{detector=await loadTracker(signal,(...a)=>{if(current())report(...a)})}finally{clearTimeout(timeout)}
        if(!current()){detector?.close();return false}
        model=detector;
        phase='camera';
        report('Разреши доступ к камере','loading');
        const s=await root.navigator.mediaDevices.getUserMedia({
          video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:30}},audio:false
        });
        if(!current()){s.getTracks().forEach(t=>t.stop());return false}
        stream=s;
        for(const track of s.getVideoTracks())track.addEventListener?.('ended',()=>{if(current())error('Камера отключена. Подключи её и повтори.')},{once:true});
        video.muted=true;video.playsInline=true;video.srcObject=s;
        await video.play();
        if(!current())return false;
        rec=recognizer({...args,status:report});
        let stamp=-1,lastVideo=-1;
        report('Покажи руку','ready');
        // Request the next fresh frame only after this one is consumed.
        // Queuing every camera frame would replay old gestures under load.
        const tick=async t=>{
          if(!current())return;
          if(video.readyState>=2 && video.currentTime!==lastVideo && t-stamp>=45 && !root.document?.hidden){
            lastVideo=video.currentTime;stamp=t;
            try{
              const result=await model.detectForVideo(video,t);
              if(!current())return;
              const sets=result.landmarks||[];
              const aspect=video.videoWidth/(video.videoHeight||1);
              const handled=args.landmarks?.(sets,t,aspect);
              rec.pushFrame(handled?[]:sets,t,aspect);
              if(current())paint(canvas,video,sets,rec.paused);
            }catch{
              if(current())error('Не удалось распознать руку. Перезапусти камеру.');
              return
            }
          }
          if(current())frame=requestAnimationFrame(tick);
        };
        frame=requestAnimationFrame(tick);return true
      }catch(e){
        if(!current())return false;
        if(phase==='model')return error(root.SdvigHandAssets?'Не удалось запустить MediaPipe. Обнови браузер.':'Не удалось загрузить MediaPipe. Проверь интернет и повтори.');
        return error(({NotAllowedError:'Доступ к камере закрыт. Разреши его в настройках браузера.',
          SecurityError:'Браузер блокирует камеру. Открой страницу через localhost или HTTPS.',
          NotFoundError:'Камера не найдена',NotReadableError:'Камера занята другим приложением',
          OverconstrainedError:'Камера не поддерживает нужный формат'})[e?.name]||'Не удалось включить камеру. Проверь доступ.');
      }
    }
    return {
      start(){if(stream&&rec)return Promise.resolve(true);if(pending)return pending;
        const id=++token;
        const promise=connect(id).finally(()=>{if(id===token)pending=null});
        if(id===token)pending=promise;return promise
      },
      stop,resume(){rec?.resume()},
      get active(){return !!stream && !!rec},get paused(){return !!rec?.paused}
    }
  }
  root.SdvigHands=Object.freeze({create,recognizer,version});
})();
