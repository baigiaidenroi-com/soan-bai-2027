'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');let passed=0,failed=0;
function test(n,fn){try{fn();passed++;console.log('PASS '+n);}catch(e){failed++;console.error('FAIL '+n+' '+e.stack);}}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'s16-deploy-test-'));const env={...process.env};delete env.VERCEL_ENV;delete env.S16_ALLOW_PRODUCTION;
try{
 const hashes=JSON.parse(fs.readFileSync(path.join(root,'BUILD_MANIFEST.json'),'utf8'));
 for(const f of [...Object.keys(hashes),'BUILD_MANIFEST.json','scripts/build_public.cjs']){const dest=path.join(tmp,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,f),dest);}
 const run=e=>cp.spawnSync(process.execPath,['scripts/build_public.cjs'],{cwd:tmp,env:{...env,...e},encoding:'utf8'});
 test('Build: known manifest accepted',()=>assert.equal(run().status,0));
 test('Build: only HTML and assets public',()=>{fs.writeFileSync(path.join(tmp,'assets','unlisted-private.txt'),'must-not-publish');assert.equal(run().status,0);assert.equal(fs.existsSync(path.join(tmp,'dist/assets/unlisted-private.txt')),false);const files=[];function walk(d){for(const n of fs.readdirSync(d)){const f=path.join(d,n);fs.statSync(f).isDirectory()?walk(f):files.push(path.relative(path.join(tmp,'dist'),f));}}walk(path.join(tmp,'dist'));const ts10Cnt=Object.keys(hashes).filter(k=>/^data\/ts10\/[A-Za-z0-9_-]+\.json$/.test(k)).length;assert.equal(files.length,151+ts10Cnt);assert.ok(files.every(f=>['index.html','sandbox.html'].includes(f)||f.startsWith('assets'+path.sep)||f.startsWith(path.join('data','ts10')+path.sep)));});
 test('Build: unapproved production fails',()=>assert.notEqual(run({VERCEL_ENV:'production'}).status,0));
 test('Build: wrong production acknowledgement fails',()=>assert.notEqual(run({VERCEL_ENV:'production',S16_ALLOW_PRODUCTION:'true'}).status,0));
 test('Build: explicit acknowledgement recognized (logic test only)',()=>assert.equal(run({VERCEL_ENV:'production',S16_ALLOW_PRODUCTION:'I_HAVE_COMPLETED_S16_ACCEPTANCE'}).status,0));
 test('Build: tampered HTML rejected',()=>{fs.appendFileSync(path.join(tmp,'sandbox.html'),'changed');assert.notEqual(run().status,0);fs.copyFileSync(path.join(root,'sandbox.html'),path.join(tmp,'sandbox.html'));});
 test('Build: stale backend rejected',()=>{fs.appendFileSync(path.join(tmp,'backend/00_Core_Hub.gs'),'changed');assert.notEqual(run().status,0);});
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log(JSON.stringify({passed,failed}));process.exitCode=failed?1:0;
