'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
function buildPublic() {
  if(process.env.VERCEL_ENV==='production' && process.env.S16_ALLOW_PRODUCTION!=='I_HAVE_COMPLETED_S16_ACCEPTANCE')
    throw Error('Ch\u01b0a duy\u1ec7t LIVE. Production c\u1ea7n ho\u00e0n t\u1ea5t phi\u1ebfu nghi\u1ec7m thu v\u00e0 c\u1ea5u h\u00ecnh S16_ALLOW_PRODUCTION.');
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'BUILD_MANIFEST.json'),'utf8'));
  for(const [name,hash] of Object.entries(manifest)) {
    const full=path.resolve(root,name);
    if(!full.startsWith(root+path.sep) || !fs.existsSync(full) || crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex')!==hash)
      throw Error('M\u00e3 v\u00e0 HTML ch\u01b0a \u0111\u1ed3ng b\u1ed9. C\u1ea7n ch\u1ea1y build l\u1ea1i: '+name);
  }
  const out=path.join(root,'dist');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
  for(const file of ['index.html','sandbox.html'])fs.copyFileSync(path.join(root,file),path.join(out,file));
  const assets=Object.keys(manifest).filter(name=>/^assets\/[A-Za-z0-9_-]+\.webp$/.test(name));
  if(assets.length!==149)throw Error('Danh m\u1ee5c \u1ea3nh kh\u00f4ng \u0111\u1ee7 149 t\u1ec7p.');
  fs.mkdirSync(path.join(out,'assets'));
  for(const name of assets){
    const source=path.join(root,name);
    if(fs.lstatSync(source).isSymbolicLink())throw Error('Kh\u00f4ng xu\u1ea5t symlink: '+name);
    fs.copyFileSync(source,path.join(out,name));
  }
  const ts10=Object.keys(manifest).filter(name=>/^data\/ts10\/[A-Za-z0-9_-]+\.json$/.test(name));
  if(ts10.length){
    fs.mkdirSync(path.join(out,'data','ts10'),{recursive:true});
    for(const name of ts10){
      const source=path.join(root,name);
      if(fs.lstatSync(source).isSymbolicLink())throw Error('Kh\u00f4ng xu\u1ea5t symlink: '+name);
      fs.copyFileSync(source,path.join(out,name));
    }
  }
  console.log('Ch\u1ec9 xu\u1ea5t index.html, sandbox.html, assets/ v\u00e0 data/ts10/ v\u00e0o dist/. Kh\u00f4ng xu\u1ea5t backend, t\u00e0i li\u1ec7u ho\u1eb7c kh\u00f3a b\u00ed m\u1eadt.');
}
if(require.main===module){try{buildPublic();}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={buildPublic};
