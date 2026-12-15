import {catalog} from '@/lib/catalog';
import Shelf from '@/components/Shelf';
export const dynamic='force-dynamic';
export const metadata={title:'Каталог изданий — Сдвиг'};
export default async function Gallery(){return <Shelf books={await catalog()}/>}
