import {identity} from '@/lib/identity';
import {listBooks} from '@/lib/publications';
import {isAdmin} from '@/lib/operations';
import Studio from '@/components/Studio';
import Landing from '@/components/Landing';
import {JoinInvitation} from '@/components/Team';

export const dynamic='force-dynamic';
export default async function Home(){
  const user=await identity();
  if(!user)return <><JoinInvitation signedIn={false}/><Landing/></>;
  return <Studio initial={await listBooks(user.userId)} user={{name:user.displayName,admin:isAdmin(user.userId)}}
    signOutUrl="/logout"/>;
}
