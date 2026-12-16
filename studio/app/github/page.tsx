import {identity} from '@/lib/identity';
import GithubEntry from './entry';
export const dynamic='force-dynamic';
export const metadata={title:'Мои книги — Сдвиг',robots:{index:false}};

export default async function Github({searchParams}:{searchParams:Promise<{upload?:string}>}){
 const user=await identity();
 const upload=(await searchParams).upload==='1';
 const destination=(user?'/':'/login')+(upload?'?upload=1':'');
 return <GithubEntry destination={destination} upload={upload}/>;
}
