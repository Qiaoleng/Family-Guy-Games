'use strict';
// 需要本地 Chrome 或已安装 Playwright Chromium。独立临时上下文，所有游戏页面均断网运行。
const {spawnSync}=require('node:child_process'),fs=require('node:fs');
const html='发行_3.0/水位3.0.html',folder='校验/解压验收/水位/index.html';
const mode=process.argv[2]||'all',low='390x844',high='1366x768',dims='1440x810 1024x768 820x1180 390x844 320x568 844x390 1280x720';
const tasks={
 desktop:[['A','tour',html,high,'all','scan','desktop'],['C','coverage',html,'C',high],['Anews','regression',html,high,'Anews'],['Adesk','mobile',high,html,'Awx']],
 mobile:[['B','tour',folder,low,'all','scan','mobile'],['D','coverage',folder,'D',low],['Bnews','regression',folder,low,'Bnews'],['Bphone','mobile',low,folder,'Bwx']],
 offline:[['F','media',html,folder,'F'],['G','guidecheck','发行_3.0/试玩导览.html'],['H','guidecheck','校验/解压验收/水位/试玩导览.html'],['E','panels',html,dims,'E']],
 extra:'social recaps e2e promises ties busy branch search follow pairs papers'.split(' ').map(k=>['test-'+k,k,folder,low,'test-'+k])
};
if(mode!=='all'&&!Object.hasOwn(tasks,mode))throw Error('验收项目名无效');
fs.mkdirSync('校验',{recursive:true});
let failed=[];
for(const [name,file,...args] of (mode==='all'?Object.values(tasks).flat():tasks[mode])){
 const d=Date.now(),log='校验/'+name+'.log',fd=fs.openSync(log,'w');
 const r=spawnSync(process.execPath,[file+'.cjs',...args],{stdio:['ignore',fd,fd]});fs.closeSync(fd);
 const ok=r.status===0;console.log(ok?'通过':'需检查',name,((Date.now()-d)/1000).toFixed(1)+'s');
 if(!ok){console.error(fs.readFileSync(log,'utf8').slice(-450));failed.push(name)}
 fs.writeFileSync('校验/'+name+'.status',ok?'pass':'fail')
}
if(failed.length){console.error(failed);process.exitCode=1}
