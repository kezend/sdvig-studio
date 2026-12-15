import {chatGPTSignOutPath,getChatGPTUser} from '../chatgpt-auth';
import {SignOut} from '@/components/Account';
export const dynamic='force-dynamic';
export default async function Logout(){
 const existing=await getChatGPTUser();
 return <SignOut next={existing?chatGPTSignOutPath('/'):'/'} />;
}
