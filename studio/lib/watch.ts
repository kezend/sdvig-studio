// This module is used directly from the Worker entry point. Never store
// request URLs, headers, signed identifiers, payloads, or exception messages.
export const hour=3600000;
const routes=[
 ['reader',['manifest','asset','art','download']],
 ['activity',['event']],
 ['studio',['list','history','profile','save','original','delete','restore']],
 ['uploads',['begin','chunk','file','finish','retry','jobs','cancel','resume']],
 ['publication',['access','publish','listing','unpublish','unlock']],
 ['team',['team']],
 ['login',['register','login','addLogin','logout']],
] as const;
export async function registerRequest(db:D1Database,url:URL,status:number,start:number){
 try{
   const now=Date.now();
   const tick=Math.floor(now/hour)*hour;
   const op=url.searchParams.get('op');
   const area=routes.find(([,ops])=>ops.some(name=>name===op))?.[0]||'other';
   const elapsed=Math.max(0,Math.min(3600000,now-start));
   await db.prepare(`INSERT INTO api_health (hour,area,status,hits,elapsed,slow,peak)
     VALUES (?,?,?,1,?,?,?)
     ON CONFLICT(hour,area,status) DO UPDATE SET hits=hits+1,
     elapsed=elapsed+excluded.elapsed,slow=slow+excluded.slow,peak=MAX(peak,excluded.peak)`)
     .bind(tick,area,status,elapsed,Number(elapsed>=1000),elapsed).run();
   if(Math.random()<.008){
     await db.batch([db.prepare('DELETE FROM api_health WHERE hour<?').bind(tick-30*24*hour),
       db.prepare('DELETE FROM attempts WHERE expires<?').bind(now)]);
   }
 }catch{
   // A delayed migration or full database must not break reading.
   console.warn('Monitoring unavailable');
 }
}
