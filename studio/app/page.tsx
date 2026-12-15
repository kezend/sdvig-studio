import {identity} from '@/lib/identity';
import {listBooks} from '@/lib/publications';
import {isAdmin} from '@/lib/operations';
import Studio from '@/components/Studio';

export const dynamic='force-dynamic';
export default async function Home(){
  const user=await identity();
  const books=user?await listBooks(user.userId):[];
  return <Studio initial={books} user={user?{name:user.displayName,admin:isAdmin(user.userId)}:null}
    signInUrl="/login?upload=1" signOutUrl="/logout"/>;
}
