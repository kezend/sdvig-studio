'use client';

import {useEffect} from 'react';
import {isID,preferenceKey,ticketKey} from '@/lib/github.mjs';

export default function GithubEntry({destination,upload}:{destination:string;upload:boolean}){
 useEffect(()=>{
  // The file stays in the originating tab during login. This tab stores
  // only a short-lived, single-use rendezvous id, including across OAuth.
  const ticket=location.hash.slice(1);
  try{
   sessionStorage.setItem(preferenceKey,'1');
   sessionStorage.removeItem(ticketKey);
   if(upload&&window.opener&&isID(ticket))
    sessionStorage.setItem(ticketKey,JSON.stringify({ticket,created:Date.now()}));
  }catch{ /* With storage disabled the ordinary file picker still works. */ }
  location.replace(destination)
 },[destination,upload]);
 return <main style={{display:'grid',minHeight:'100svh',placeItems:'center'}}>
  <a href={destination}>{upload?'Перейти к загрузке PDF':'Перейти в «Мои книги»'}</a>
 </main>
}
