import {providerRequest} from '@/lib/providers';

export const dynamic='force-dynamic';
export async function GET(request:Request,{params}:{params:Promise<{provider:string;step:string}>}){
  const {provider,step}=await params;
  return providerRequest(request,provider,step);
}
