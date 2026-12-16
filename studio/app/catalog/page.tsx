import {identity} from '@/lib/identity';
import {catalog} from '@/lib/catalog';
import Shelf from '@/components/Shelf';
export const dynamic='force-dynamic';
export const metadata={title:'Каталог изданий — Сдвиг'};
export default async function Gallery(){
  const [books,user]=await Promise.all([catalog(),identity()]);
  return <Shelf books={books} signedIn={!!user}/>;
}
