import {chatGPTSignInPath} from '../chatgpt-auth';
import {recoveryEnabled} from '@/lib/identity';
import {visibleProviders} from '@/lib/providers';
import Account from '@/components/Account';
export const dynamic='force-dynamic';
export const metadata={title:'Вход — Сдвиг'};
export default async function Login({searchParams}:{searchParams:Promise<{upload?:string;signup?:string;providerError?:string}>}){
  const query=await searchParams;
  const next=query.upload==='1'?'/?upload=1':'/';
  return <Account initialSignup={query.signup==='1'} recovery={recoveryEnabled()} next={next} chat={chatGPTSignInPath(next)} providers={await visibleProviders()} providerError={query.providerError==='1'}/>;
}
