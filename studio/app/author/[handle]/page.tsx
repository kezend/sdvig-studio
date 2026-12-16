import {identity} from '@/lib/identity';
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
 const [books,user]=await Promise.all([catalog(author.handle),identity()]);
 return <Shelf author={author} books={books} signedIn={!!user}/>;
}
