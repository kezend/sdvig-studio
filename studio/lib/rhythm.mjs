// A 100 Hz energy envelope makes onset detection independent of the MP3
// sample rate. The waveform covers the full song, not just its loudest bar.
export function analyse(samples,rate,bars=164){
 const step=Math.max(1,Math.round(rate*.01));
 const envelope=[],onsets=[];
 const levels=Array(bars).fill(0);
 for(let start=0;start<samples.length;start+=step){
  let sum=0,peak=0;
  const end=Math.min(samples.length,start+step);
  for(let i=start;i<end;i+=3){const v=samples[i];sum+=v*v;peak=Math.max(peak,Math.abs(v))}
  const index=Math.floor(start/samples.length*bars);
  levels[index]=Math.max(levels[index],peak);
  const energy=Math.sqrt(sum/step);
  onsets.push(Math.max(0,energy-(envelope.at(-1)||0)));envelope.push(energy)
 }
 const scale=Math.max(.001,...levels);
 let bpm=120,best=0;
 const limit=Math.min(onsets.length,18000);
 // A small tolerance either side of the lag handles inter-beat intervals
 // that land between bins, while the second harmonic favours a steady beat.
 for(let lag=31;lag<=100;lag++){
  let score=0;
  for(let i=lag;i<limit-1;i++){
   score+=onsets[i]*(onsets[i-lag]+.38*((onsets[i-lag-1]||0)+onsets[i-lag+1])+.43*(onsets[i-2*lag]||0))
  }
  score*=1-.14*Math.abs(51-lag)/51;
  if(score>best){best=score;bpm=Math.round(60*rate/(step*lag))}
 }
 return {levels:levels.map(n=>n/scale),seconds:samples.length/rate,bpm}
}
export function quantize(scenes,bpm){
 const step=60/bpm;
 let source=0,cut=0;
 return scenes.map(s=>{
  source+=s.seconds;
  const target=Math.round(source/step)*step;
  const seconds=Math.max(1,Math.min(45,+(target-cut).toFixed(3)));
  cut+=seconds;return {...s,bpm,seconds}
 })
}

// Round before splitting into units so 59.999 s never becomes 00:60.
export function timecode(seconds,compact=false){
 const n=Math.max(0,Math.round(seconds*100));
 const pad=x=>String(x).padStart(2,'0');
 const fraction=n%100?','+pad(n%100).replace(/0$/,''):'';
 if(compact&&n<6000)return Math.floor(n/100)+fraction+' с';
 return pad(Math.floor(n/6000))+':'+pad(Math.floor(n/100)%60)+fraction
}
export function audioPosition(scenes,time){
 let start=0;
 for(let i=0;i<scenes.length;i++){
  const length=scenes[i].seconds;
  // A cut belongs to the scene that starts there, as in the movie renderer.
  if(time<start+length||i===scenes.length-1)
   return {index:i,at:Math.max(0,Math.min(1,(time-start)/length))};
  start+=length
 }
 return null
}
