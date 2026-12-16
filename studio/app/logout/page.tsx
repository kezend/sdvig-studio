import {chatGPTSignOutPath,getChatGPTUser} from '../chatgpt-auth';
import {SignOut} from '@/components/Account';
export const dynamic='force-dynamic';
export const metadata={title:'Выход — Сдвиг'};
export default async function Logout(){
 const existing=await getChatGPTUser();
 return <SignOut next={existing?chatGPTSignOutPath('/'):'/'} />;
}
