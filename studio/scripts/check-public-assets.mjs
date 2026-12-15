// Release guard for the deployable client only. Never log matched content.
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const blocked=[
 /(?:^|\/)(?:reader-src|node_modules|\.git|\.wrangler|\.env[^/]*)\//,
 /(?:^|\/)\.env(?:\.|$)|\.(?:tsx?|jsx|mjs|map|sql|sqlite|pem|key|p12|tar|zip|pdf)$/i
];
const markers=[
 /(?:\/\/[#@]|\/\*#)\s*sourceMappingURL\s*=/i,
 /(?:BEGIN (?:OPENSSH |RSA |EC )?PRIVATE KEY|github_pat_[A-Za-z0-9_]{35,}|gh[pousr]_[A-Za-z0-9]{36}|AKIA[A-Z0-9]{16}|sk-(?:proj-)?[\w-]{30,})/,
 /(?:INSERT INTO (?:sessions|attempts|versions)|UPDATE books SET |scryptSync\(|oai-authenticated-user-id|__sites_local_auth|cloudflare:workers|source_repository_credential|sdvig_session=)/i,
 /(?:["']sourcesContent["']\s*:\s*\[|\/Users\/[^/]+\/Documents\/DIPLOMA\/)/
];
function verify(dir){
 let count=0;
 for(const f of readdirSync(dir,{recursive:true,withFileTypes:true})){
  const name=join(f.parentPath,f.name);
  if(!f.isFile())continue;
  assert.ok(!blocked.some(r=>r.test(name)),'Unexpected public file '+name);
  if(!/\.(?:js|html|css|json|txt|svg)$/.test(name))continue;
  const text=readFileSync(name,'utf8');
  for(const [i,re] of markers.entries())assert.ok(!re.test(text),'Review '+name+' for public data (rule '+i+')');
  count++;
 }
 assert.ok(count>0);
 console.log('Checked '+count+' text assets in '+dir);
}
verify('public');
verify('dist/client');
