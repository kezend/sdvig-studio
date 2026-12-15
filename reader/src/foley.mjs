// Short, filtered noise bursts and a resonant board. No microphone,
// samples, autoplay, or AudioContext before the explicit sound button.
export function foley(){
 let ctx,noise,mix,active=false;
 const shapes={
  lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],
  fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],
  land:[.23,1660,550,.20],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]
 };
 function play(key,pan=0,strength=1){
  if(!active||!shapes[key]||ctx.state!=='running')return;
  const [length,from,to,amp]=shapes[key],t=ctx.currentTime;
  const envelope=ctx.createGain(),panner=ctx.createStereoPanner();
  const eq=ctx.createBiquadFilter(),source=ctx.createBufferSource();
  eq.type='bandpass';eq.Q.value=key==='seam'?2.9:.82;
  eq.frequency.setValueAtTime(from,t);eq.frequency.exponentialRampToValueAtTime(to,t+length);
  panner.pan.value=Math.max(-.95,Math.min(.95,pan));
  const attack=key==='sweep'?.26:key==='lift'?.073:.015;
  envelope.gain.setValueAtTime(.0001,t);
  envelope.gain.linearRampToValueAtTime(amp*strength,t+attack);
  envelope.gain.exponentialRampToValueAtTime(.0001,t+length);
  source.buffer=noise;source.connect(eq).connect(envelope).connect(panner).connect(mix);
  source.start(t,Math.random()*.73,length);
  if(key==='shut'||key==='land'){
   const body=ctx.createOscillator(),gain=ctx.createGain();
   body.frequency.setValueAtTime(key==='shut'?123:272,t);
   body.frequency.exponentialRampToValueAtTime(65,t+.123);
   gain.gain.setValueAtTime((key==='shut'?.14:.022)*strength,t);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.22);
   body.connect(gain).connect(panner);body.start(t);body.stop(t+.23)
  }
 }
 return {
  play,get active(){return active},
  async toggle(){
   if(!ctx){
    ctx=new AudioContext();mix=ctx.createGain();mix.connect(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.78+.18*Math.sin(i*.0019)+.04*Math.sin(i*.072))
   }
   await ctx.resume();active=!active;
   mix.gain.setTargetAtTime(+active,ctx.currentTime,.008);
   if(active)play('lift',-.37)
  }
 }
}
