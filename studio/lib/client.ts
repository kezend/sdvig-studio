export async function action<T>(op:string,payload:unknown):Promise<T>{
  const response=await fetch('/api?op='+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data=await response.json().catch(()=>null);
  if(!response.ok||!data) throw new Error((data as {error?:string}|null)?.error||'Не удалось связаться со студией.');
  return data as T;
}
