import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,writeFileSync,existsSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const sample=JSON.parse(readFileSync(resolve(root,'references/examples/service-equipment.json'),'utf8'));
const cli=resolve(root,'scripts/build.mjs');
function run(args){return spawnSync(process.execPath,[cli,...args],{encoding:'utf8'});}
function temp(fn){const d=mkdtempSync(join(tmpdir(),'geo-atlas-test-'));try{fn(d);}finally{rmSync(d,{recursive:true,force:true});}}
function invalid(name,edit){test(name,()=>temp(d=>{const obj=structuredClone(sample);edit(obj);const input=join(d,'in.json'),out=join(d,'out.html');writeFileSync(input,JSON.stringify(obj));const r=run(['--input',input,'--out',out]);assert.notEqual(r.status,0);assert.equal(existsSync(out),false);}));}
test('runnable help and honest R65 boundary',()=>{const r=run(['--help']);assert.equal(r.status,0);assert.match(r.stdout,/not distributed/);temp(d=>{const out=join(d,'out.html');const x=run(['--demo','--out',out]);assert.notEqual(x.status,0);assert.match(x.stderr,/R65 exact reproduction is unavailable/);assert.equal(existsSync(out),false);});});
test('all four samples in both UI languages build',()=>temp(d=>{for(const lang of ['en','zh-CN'])for(const id of ['service-equipment','charging-network','customer-deployments','annual-shipments']){const out=join(d,id+lang+'.html');const r=run(['--sample',id,'--lang',lang,'--out',out]);assert.equal(r.status,0,r.stderr);const h=readFileSync(out,'utf8');assert.ok(!h.includes('__ATLAS_DATA__'));assert.match(h,new RegExp('lang="'+lang+'"'));assert.ok(h.includes('Natural Earth'));}}));
test('case exact data and same-year pairing invariant',()=>{const r=sample.records.filter(x=>x.entity==='compressor'&&x.year===2025);const p=r.filter(x=>Number.isFinite(x.stock)&&Number.isFinite(x.flow));assert.equal(r.length,8);assert.deepEqual(p.map(x=>x.country).sort(),['BRA','CHN','DEU','IND','USA']);assert.deepEqual(r.find(x=>x.country==='USA').stockRange,[11700,14750]);assert.equal(r.find(x=>x.country==='CAN').stock,0);assert.equal(r.find(x=>x.country==='JPN').stock,null);assert.equal(r.find(x=>x.country==='IND').flow,1220);});
test('output overwrite is explicit and input protected',()=>temp(d=>{const out=join(d,'atlas.html');assert.equal(run(['--sample','service-equipment','--out',out]).status,0);const original=readFileSync(out,'utf8');assert.notEqual(run(['--sample','annual-shipments','--out',out]).status,0);assert.equal(readFileSync(out,'utf8'),original);assert.equal(run(['--sample','annual-shipments','--out',out,'--force']).status,0);const input=join(d,'input.html');writeFileSync(input,JSON.stringify(sample));assert.notEqual(run(['--input',input,'--out',input,'--force']).status,0);assert.equal(JSON.parse(readFileSync(input,'utf8')).title,sample.title);}));
test('language/sample flags are constrained',()=>temp(d=>{for(const args of [['--sample','invalid'],['--sample','service-equipment','--lang','de'],['--input','a','--sample','service-equipment']])assert.notEqual(run([...args,'--out',join(d,'out.html')]).status,0);}));
test('unsafe strings are data, not executable markup',()=>temp(d=>{const data=structuredClone(sample);data.title='</script><script>globalThis.BAD=1</script>';const input=join(d,'in.json'),out=join(d,'out.html');writeFileSync(input,JSON.stringify(data));assert.equal(run(['--input',input,'--out',out]).status,0);const h=readFileSync(out,'utf8');assert.ok(!h.includes(data.title));assert.ok(h.includes('\\u003c/script\\u003e')||h.includes('\u003c/script\u003e'));}));
invalid('reject duplicate tuple',d=>d.records.push(d.records[0]));
invalid('reject unsupported country',d=>d.records[0].country='ZZZ');
invalid('reject source-less numeric record',d=>d.records[0].sourceIds=[]);
invalid('reject undeclared source',d=>d.records[0].sourceIds=['absent']);
invalid('reject credentialed URL',d=>d.sources[0].url='https://user:password@example.org');
invalid('reject invalid range',d=>d.records[0].stockRange=[1,2]);
invalid('reject negative value',d=>d.records[0].stock=-1);
invalid('reject invalid leap date',d=>d.asOf='2025-02-29');
invalid('reject mismatched snapshot year',d=>d.records[0].stockDate='2024-12-31');
invalid('reject unknown field',d=>d.secret='not allowed');
invalid('reject string quantity',d=>d.records[0].stock='13200');
invalid('reject duplicate entity ID',d=>d.entities.push(d.entities[0]));
invalid('reject undeclared annual metric',d=>delete d.flow);
