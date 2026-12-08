import {readFileSync,readdirSync,statSync} from 'node:fs';
import {resolve,dirname,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
function files(dir){return readdirSync(dir).filter(x=>x!=='.git').flatMap(x=>{const p=resolve(dir,x);return statSync(p).isDirectory()?files(p):[p]});}
const all=files(root);
assert.equal(all.filter(x=>relative(root,x)==='SKILL.md').length,1);
for(const p of all){
 const name=relative(root,p).split(sep).join('/');
 assert.ok(!name.includes('real-case')&&!name.endsWith('.mp4')&&!name.endsWith('.csv'),'Excluded R65 asset');
 const text=readFileSync(p,'utf8');
 assert.ok(!/C:[\\/]+Users[\\/]+SYZ|Codex\/SellerSprite|ghp_[A-Za-z0-9]{20}/.test(text),'Private data:'+name);
 if(name.endsWith('.md'))for(const match of text.matchAll(/\]\(([^)]+)\)/g)){
  const target=match[1].split('#')[0];
  if(target&&!/^(https?:|mailto:)/.test(target))assert.ok(all.includes(resolve(dirname(p),decodeURIComponent(target))),name+' -> '+target);
 }
}
for(const lang of ['zh-CN','ja','ko','de','fr','es','pt']){
 const t=readFileSync(resolve(root,'docs/i18n/README.'+lang+'.md'),'utf8');
 for(const flag of ['--sample','--lang','--out','--input','--demo'])assert.ok(t.includes(flag),lang+flag);
 assert.ok(t.includes('RIGHTS.md'));assert.ok(t.includes('1.0.0-public'));
}
for(const lang of ['en','zh-CN']){
 const h=readFileSync(resolve(root,'docs',lang,'index.html'),'utf8');
 assert.ok(h.includes('service-equipment.html'));assert.ok(h.includes('SYNTHETIC')||h.includes('合成'));
 for(const name of ['service-equipment','charging-network','customer-deployments','annual-shipments']){
  const t=readFileSync(resolve(root,'docs',lang,name+'.html'),'utf8');
  assert.ok(!/<(?:script|img|link)[^>]+(?:src|href)=["']https?:\/\//.test(t));
 }
}
const world=JSON.parse(readFileSync(resolve(root,'assets/world.json'),'utf8'));
assert.equal(world.length,177);assert.equal(new Set(world.map(x=>x.id)).size,world.length);
console.log(JSON.stringify({passed:true,files:all.length,languages:8,basemapFeatures:world.length,runtimeRemoteAssets:0}));
