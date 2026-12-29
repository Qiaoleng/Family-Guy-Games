'use strict';
const c=require('./loadcore.cjs'),fs=require('fs'),path=require('path'),assert=require('assert/strict'),{createHash}=require('crypto');
const folder='发行_3.0',src='水位';
const set=new Set([...c.assets, ...c.ids.map(w=>'sp_'+w+'_day_base'),...'key_title key_v_portrait prop_v_driver prop_v_mirror prop_v_pay bg_v_hunt key_start key_after key_app pet_bug map_city av_jp fx_rain_far prop_egg prop_salmon prop_soy prop_flower_dry prop_seat prop_receipt prop_towel'.split(' ')]);
const extra=/^(?:fx_[a-z0-9_]+|ic_[a-z0-9_]+|mj_face_[a-z0-9_]+|pic_[a-z0-9_]+|badge_[a-z0-9_]+|em_[a-z]+)$/;
for(let file of fs.readdirSync(src+'/a')){
 if(!file.endsWith('.webp'))continue;
 let k=file.slice(0,-5);
 if(extra.test(k))set.add(k)
}
for(let k of set){
 assert(!/^sp_xcx_(?!day_(?:base|sour|smile|talk)$)|^(?:key_cover|cg_p_soy|cg_p_wave|cg_tissue|cg_p_reply|cg_p_umbrella)$/.test(k),'不适用的旧稿 '+k)
}
const af=[...set].sort().map(k=>'a/'+k+'.webp');
const avatars=require('./avatar-sha256.json');
for(let w of c.ids){
 const file='av/'+w+(w==='lq'?'.jpg':'.png');
 assert.equal(createHash('sha256').update(fs.readFileSync(src+'/'+file)).digest('hex'),avatars[w],w+' 头像与核准图不符');
 af.push(file)
}
af.push(...'camera day door in key out pan rain tide tile'.split(' ').map(s=>'s/'+s+'.mp3'));
const ht=fs.readFileSync(src+'/index.html','utf8'),css=[...ht.matchAll(/href="([a-z0-9-]+\.css)"/g)].map(x=>x[1]),js=[...ht.matchAll(/src="([a-z0-9-]+\.js)"/g)].map(x=>x[1]);
assert(css.length>=4&&js.length>=11);
const all=['index.html',...css,...js,...af].sort();
const files={};
for(let loc of all){
 assert(/^(?:[as]\/|av\/)?[a-z_0-9]+\.[a-z0-9]+$/.test(loc),loc);
 let p=path.join(src,loc);assert(fs.lstatSync(p).isFile());
 files[loc]=fs.readFileSync(p)
}
const manifest=Object.fromEntries(all.map(k=>[k,createHash('sha256').update(files[k]).digest('hex')]));
let packs='',lookup=`'use strict';
const mediaBlob=(()=>{const store=new Map();
 return function(name){
  if(store.has(name))return store.get(name);
  let node=document.getElementById('bin-'+name);
  if(!node)throw Error('缺少本地资源 '+name);
  const fmt=name.slice(name.lastIndexOf('.')+1);
  const mt={png:'image/png',jpg:'image/jpeg',webp:'image/webp',mp3:'audio/mpeg'}[fmt];
  const binary=atob(node.textContent),len=binary.length,mem=new Uint8Array(len);
  for(let i=0;i<len;i++)mem[i]=binary.charCodeAt(i);
  let link=URL.createObjectURL(new Blob([mem],{type:mt}));
  store.set(name,link);node.remove();return link
 }
})();
const url=k=>mediaBlob(address(k)),trackFile=n=>mediaBlob('s/'+n+'.mp3');`;
for(let file of af)packs+='<script type="application/octet-stream" id="bin-'+file+'">'+files[file].toString('base64')+'</script>\n';
let html=ht.replace('href="a/key_app.webp"','href="data:image/webp;base64,'+files['a/key_app.webp'].toString('base64')+'"')
.replace(/<link rel="stylesheet" href="([^"]+)">/g,(m,n)=>'<style>\n'+files[n].toString()+'\n</style>')
.replace(/<script src="([^"]+)"><\/script>/g,(m,n)=>{
 let code=files[n].toString();
 if(n==='game.js'){
  const marker="const url=k=>address(k),trackFile=n=>'s/'+n+'.mp3';";
  assert(code.includes(marker));code=code.replace(marker,()=>lookup);
 }
 assert(!/<\/script/i.test(code));
 return '<script>\n'+code+'\n</script>\n'
}).replace('</noscript>',()=>'</noscript>\n'+packs);
assert(!html.includes('<script src=')&&!html.includes('rel="stylesheet"'));
for(const dir of [folder,'检查','校验'])fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync('检查/发行白名单.json',JSON.stringify(manifest,null,1));
const to=path.join(folder,'水位3.0.html');fs.writeFileSync(to+'.tmp',html);fs.renameSync(to+'.tmp',to);
console.log('独立 HTML',(fs.statSync(to).size/1048576).toFixed(2),'MiB，图像',af.length-10,'，音频',10,'，白名单文件',all.length);
if(process.argv.includes('--html-only'))process.exit(0);
const r=require('child_process').spawnSync('python3',['-I','release.py'],{stdio:'inherit'});assert.equal(r.status,0);
