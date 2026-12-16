import {redirect} from 'next/navigation';
import {identity} from '@/lib/identity';
import {authorByOwner} from '@/lib/catalog';
import {storage} from '@/lib/publications';
import Account from '@/components/Account';
export const dynamic='force-dynamic';
export const metadata={title:'Профиль автора — Сдвиг'};
export default async function Profile(){
  const user=await identity();
  if(!user)redirect('/login');
  const current=await authorByOwner(user.userId);
  const canAdd=user.kind==='chatgpt'&&!(await storage().db.prepare('SELECT owner FROM accounts WHERE owner=?').bind(user.userId).first());
  return <Account initial={current} account={user.email||user.displayName} canAdd={canAdd}/>;
}
