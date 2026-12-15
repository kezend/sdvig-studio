import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,randomBytes,sign} from 'node:crypto';
import {authorization,bindFlow,callback,configFor,providerOwner,verifyIdentity} from '../lib/provider-flow.ts';

const now=Math.floor(Date.now()/1000);
const host='studio.example.org', origin='https://'+host;
const google={name:'google',client:'studio.apps.googleusercontent.com',origin,secret:randomBytes(32).toString('base64url')};
const apple={name:'apple',client:'org.example.studio',origin};
const rsa=generateKeyPairSync('rsa',{modulusLength:2048});
const ec=generateKeyPairSync('ec',{namedCurve:'prime256v1'});
const jwk={...rsa.publicKey.export({format:'jwk'}),kid:'temp',use:'sig',alg:'RS256'};
const keys={keys:[jwk]};
const encode=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
function jwt(header,claims,key){
  const payload=encode(header)+'.'+encode(claims);
  const bytes=sign('sha256',Buffer.from(payload),{key,dsaEncoding:'ieee-p1363'});
  return payload+'.'+bytes.toString('base64url');
}
const assertion=(exp=now+7200)=>jwt({alg:'ES256',kid:'apple'},{
  iss:'team',aud:'https://appleid.apple.com',sub:apple.client,iat:now,exp
},ec.privateKey);
const env={
  STUDIO_OIDC_ENABLED:'google,apple',STUDIO_OIDC_ORIGIN:origin,
  GOOGLE_OIDC_CLIENT_ID:google.client,GOOGLE_OIDC_CLIENT_SECRET:google.secret,
  APPLE_OIDC_SERVICE_ID:apple.client,APPLE_OIDC_CLIENT_SECRET:assertion()
};
const token=(provider,claims={},header={})=>jwt({alg:'RS256',kid:jwk.kid,...header},{
  iss:provider===google?'https://accounts.google.com':'https://appleid.apple.com',
  sub:'stable-user-id',aud:provider.client,iat:now,exp:now+300,nonce:'expected',...claims
},rsa.privateKey);

test('sign-in requires opt-in, one exact HTTPS origin and provider-specific credentials',()=>{
  for(const p of [google,apple]){
    assert.equal(configFor({},p.name,host),null);
    assert.equal(configFor({...env,STUDIO_OIDC_ENABLED:''},p.name,host),null);
    assert.equal(configFor({...env,STUDIO_OIDC_ORIGIN:'http://'+host},p.name,host),null);
    assert.equal(configFor({...env,STUDIO_OIDC_ORIGIN:origin+'/x'},p.name,host),null);
    assert.equal(configFor(env,p.name,'other.example.org'),null);
    assert.equal(configFor(env,p.name,host)?.client,p.client);
  }
  assert.equal(configFor(env,'other',host),null);
  assert.equal(configFor({...env,GOOGLE_OIDC_CLIENT_SECRET:''},'google',host),null);
  assert.equal(configFor({...env,STUDIO_OIDC_ENABLED:'apple'},'google',host),null);
  assert.equal(configFor({...env,APPLE_OIDC_CLIENT_SECRET:assertion(now-60)},'apple',host),null);
  assert.equal(configFor({...env,APPLE_OIDC_CLIENT_SECRET:assertion().slice(0,-1)},'apple',host),null);
  assert.equal(configFor({...env,APPLE_OIDC_SERVICE_ID:'different.service'},'apple',host),null);
});

test('authorization codes use single-origin redirects, no secrets and minimal scopes',()=>{
  for(const p of [google,apple]){
    const flow=authorization(p,true);
    const q=new URL(flow.url).searchParams;
    assert.equal(q.get('response_type'),'code');
    assert.equal(q.get('client_id'),p.client);
    assert.equal(q.get('redirect_uri'),callback(p));
    assert.equal(q.has('client_secret'),false);
    assert.ok(!flow.url.includes(flow.verifier));
    if(p===google){
      assert.equal(q.get('scope'),'openid');
      assert.equal(q.get('code_challenge_method'),'S256');
      assert.equal(q.get('code_challenge')?.length,43);
    }else{
      assert.equal(q.has('scope'),false);
      assert.equal(q.get('response_mode'),'query');
    }
    const state=q.get('state');
    const binding=bindFlow(p,state,flow.verifier);
    assert.equal(binding.key,flow.key);
    assert.equal(binding.nonce,q.get('nonce'));
    assert.equal(binding.destination,'/?upload=1');
    assert.notEqual(bindFlow(p,'0'+state.slice(1),flow.verifier).key,flow.key);
    assert.notEqual(bindFlow(p,state,authorization(p,true).verifier).key,flow.key);
    assert.notEqual(bindFlow({...p,client:'other'},state,flow.verifier).key,flow.key);
    assert.notEqual(bindFlow({...p,origin:'https://else.example.org'},state,flow.verifier).key,flow.key);
    assert.throws(()=>bindFlow(p,'https://else.example.org',flow.verifier));
    assert.throws(()=>bindFlow(p,state,''));
  }
});

test('only signed stable subjects identify the account, independent of email',async()=>{
  for(const p of [google,apple]){
    const owner=providerOwner(p,'stable-user-id');
    assert.equal(await verifyIdentity(p,token(p),keys,'expected',now),owner);
    assert.equal(await verifyIdentity(p,token(p,{email:'same@example.org'}),keys,'expected',now),owner);
    assert.notEqual(owner,providerOwner(p,'another-user'));
    assert.notEqual(owner,providerOwner({...p,client:'other'},'stable-user-id'));
  }
  assert.notEqual(providerOwner(google,'stable-user-id'),providerOwner(apple,'stable-user-id'));
});

test('invalid signatures, claims, algorithms and key ambiguity are rejected',async()=>{
  for(const p of [google,apple]){
    const check=(id,k=keys)=>assert.rejects(verifyIdentity(p,id,k,'expected',now));
    for(const claims of [
      {iss:'https://else.example.org'},{aud:'other'},{azp:'other'},{sub:''},
      {iat:now+61},{iat:now-601},{nbf:now+10},{exp:now},{exp:'never'},
      {nonce:'wrong'},{nonce:undefined}
    ])await check(token(p,claims));
    for(const header of [{alg:'none'},{kid:'other'},{crit:['unknown']}])
      await check(token(p,{},header));
    const [header,data,sig]=token(p).split('.');
    await check(header+'.'+data+'.'+(sig.startsWith('a')?'b':'a')+sig.slice(1));
    await check(token(p),{keys:[jwk,jwk]});
    await check(token(p),{keys:[{...jwk,use:'enc'}]});
    await check(null);
  }
});
