import {catalog,authorByHandle} from '@/lib/catalog';
import Shelf from '@/components/Shelf';
import {notFound} from 'next/navigation';
export const dynamic='force-dynamic';
type Params={params:Promise<{handle:string}>};
export async function generateMetadata({params}:Params){
 const author=await authorByHandle((await params).handle);
 return {title:(author?.name||'Автор')+' — Сдвиг'};
}
export default async function Profile({params}:Params){
 const author=await authorByHandle((await params).handle);
 if(!author)notFound();
 return <Shelf author={author} books={await catalog(author.handle)}/>;
}
