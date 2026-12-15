import {chatGPTSignInPath} from '@/app/chatgpt-auth';
import Account from '@/components/Account';
import {identity} from '@/lib/identity';
import {isAdmin} from '@/lib/operations';
import Operations from '@/components/Operations';
import styles from '@/components/Operations.module.css';

export const dynamic='force-dynamic';
export const metadata={title:'Управление студией · Сдвиг',robots:'noindex, nofollow'};
export default async function Panel(){
  const user=await identity();
  if(!user)return <Account next="/operations" chat={chatGPTSignInPath('/operations')}/>;
  if(!isAdmin(user.userId))return <main className={styles.access}>
    <a className={styles.pill} href="/">Сдвиг</a>
    <section className={styles.card}>
      <h1>Управление студией</h1>
      <p>Раздел доступен администратору. Владелец сайта может назначить администратора, указав ID аккаунта в серверной переменной STUDIO_ADMIN_ID.</p>
        <label>Твой ID в этой студии<input aria-label="Твой ID в студии" readOnly value={user.userId}/></label>
        <a className={styles.pill} href="/">Мои книги</a>

    </section>
  </main>;
  return <Operations/>;
}
