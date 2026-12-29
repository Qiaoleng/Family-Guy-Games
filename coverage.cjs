'use strict';
const fs=require('fs'),assert=require('node:assert/strict'),c=require('./loadcore.cjs');
const {launch,create,snap,paths,picks}=require('./look.cjs');
const [file='水位/index.html',name='cover',dim='1248x764']=process.argv.slice(2);
const report={};
let sceneChoices={},seenKeys=new Set(),active=new Set(),visits=new Set(),spoken=new Set(),graphics=new Set(),goalsSeen=new Set();
const scenes=Object.keys(c.chapters),entrypoints=Object.keys(c.sideFor),q=Object.values(c.options);
function verify(v,root='M00',deals=[],signals=[]){
 const limit=Math.max(0,...signals.map(t=>t.at));
 const run=c.playthrough({...c.fresh(root),v,deals,signals,i:limit});
 assert.equal(run.accepted.length,signals.length);
 assert.equal(run.at(-1).type,'end','stuck at '+run.at(-1).ch.id+'/'+run.at(-1).key);
 if(root==='M00')assert.equal(run.at(-1).ch.id,c.endKey(run.at(-1).v,run.at(-1).a));
 goalsSeen.add(run.at(-1).ch.id);
 for(let [i,x] of run.entries()){
  active.add(x.no);visits.add(x.ch.id);if(x.type!=='card'){graphics.add(x.bg);for(let k of x.actors)graphics.add(k)}
  if(!x.echo&&(x.type==='chat'||x.type==='line'))spoken.add(x.no);
  if(x.type==='choice'){
   const part=x.key+'='+x.answer;
   seenKeys.add(part);if(!sceneChoices[part])sceneChoices[part]={ver:3,root,i,v:c.compactPlan(x.v),deals:deals.filter(z=>z.at<=i),signals:signals.filter(z=>z.at<=i)};
   let next=run[i+1];assert(next);assert.equal(next.lastPick.key,x.key);
   if(x.room)assert(next.echo&&next.txt===x.chosen);
   let sum=Object.fromEntries(x.earned||[]);
   for(let w of c.ids)assert.equal(next.a[w]-x.a[w],sum[w]||0);
  }
 }
 return run.length
}
let variants={};for(let [key,v] of Object.entries(paths)){variants[key]=verify(v);assert.equal(c.playthrough({...c.fresh(),v}).at(-1).ch.id,key)}
Object.values(picks).forEach(v=>verify(v));
for(let root of entrypoints){
 let local=q.filter(o=>o.scene===root||root==='H09'&&o.scene==='H9b');for(const angle of c.backStages[root]?.[1]||[''])for(let k=0;k<4;k++){
 let v={...c.fresh(root,k%2===0,0,angle).v,...Object.fromEntries(local.map(o=>[o.key,o.opts[k%o.opts.length].id]))};
 variants[root]=verify(v,root)
 }}
const fill=(v,tweaks={})=>({...Object.fromEntries(q.map(o=>[o.key,o.opts[0].id])),...v,detour:'keep',...tweaks});
function occasion(v,pick,trigger,actions){
 let all=fill(v,pick),walk=c.playthrough({...c.fresh(),v:all}),at=walk.findIndex(trigger);
 if(at<0)return false;
 let signals=actions(walk[at]).map((z,i)=>({...z,at,ref:walk[at].no,seq:i+1}));
 verify(all,'M00',[],signals);return true
}
for(let pick of ['yes','silent','lie','deny','later','sorry']){
 occasion(paths.T90,{proof:pick},x=>x.ch.id==='M02',()=>[{k:'risk',w:'group',c:'ride',o:'caught'},...(['later','deny','sorry'].includes(pick)?[{k:'secret',w:'group',c:pick}]:[])]);
}
for(let w of c.canChatIDs){
 if(w!=='jj')assert(Object.values(paths).some(v=>occasion(v,{},x=>c.allowSignal(x)&&c.nearbyAt(x)[0]===w&&c.heroes.some(j=>!c.nearbyAt(x).includes(j)),x=>[{k:'ring',w:c.heroes.find(j=>!c.nearbyAt(x).includes(j)),c:'speaker',o:w}])));
 occasion(paths.T90,{letter:'safe'},x=>x.ch.id==='M07',()=>[{k:'note',w,c:'note',t:'测试'},{k:'reveal',w,c:'share'}]);
 if(c.heroes.includes(w))occasion(paths.T90,{},x=>x.ch.id==='M02',()=>[{k:'post',w,c:'fog',o:'forgot'}]);
}
for(const v of Object.values(paths))verify(fill(v,{plus:'y'}));
for(const amend of [
  {route:'P',replyP:'wait',billP:'feed',detour:'E04'},
  {route:'P',replyP:'pal',billP:'split',stick:'hide',detour:'E04'},
  ...['mend','hold','blame'].map(box=>({route:'X',box,detour:'E05'})),
  {route:'Q',answerQ:'true',detour:'E05'},
  {route:'T',scan:'glass',jjseat:'keep',duty:'letter',letter:'safe',roam2:'flat',chanceLike2:'thanks',detour:'E06'}
 ]){
  let alt=fill(paths[amend.route+'90'],amend);
  for(let n=1;n<50;n++){
   let plan={...alt,seed:String(n)};
   let walked=c.playthrough({...c.fresh(),v:plan});
   if(walked.at(-1).ch.id===amend.detour){verify(plan);break}
  }
}
let favors=[];
for(let [key,v] of Object.entries(paths))for(const choice of [0,1]){
 if(key.startsWith('E'))continue;
 v=fill(v);let state={...c.fresh(),v},path=c.playthrough(state),at=path.findIndex(x=>x.key==='stake'),tag=String(path[at].no);
 let deals=c.requestIDs.flatMap(w=>[-1,choice].map(pick=>({at,tag,w,pick})));
 let changed=c.playthrough({...state,deals});
 assert.equal(changed.filter(x=>x.delivery).length,11);
 for(let i=0;i<changed.length;i++){
  let x=changed[i];if(!x.delivery)continue;
  assert.equal(x.delivery.pick,choice);let w=x.delivery.w;
  assert.equal(x.a[w],Math.min(100,changed[i-1].a[w]+3));assert(x.cond.some(k=>k.includes('sign_'+w)));
  if(x.type==='line')assert(!x.room);
 }
 verify(v,'M00',deals);favors.push(changed.at(-1).ch.id)
}
report.privateVariants=c.requestIDs.length*2;report.compoundExtraPlays=favors.length;
let seed=187133;function random(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
const missing=()=>c.codes.filter(o=>['line','chat','choice','end'].includes(o.type)&&!active.has(o.no));
let bonus=0;while(bonus<1900&&missing().length){
 let v={...c.fresh('M00',true,random(99999999)).v};for(let o of q)v[o.key]=o.opts[random(o.opts.length)].id;v.detour='keep';
 let t=c.playthrough({...c.fresh(),v});if(t.some(x=>!active.has(x.no)))verify(v);
 bonus++
}
const omitted=missing().map(o=>[o.scene,o.no,o.raw.slice(0,30)]);
const choices=q.flatMap(o=>o.opts.map(t=>o.key+'='+t.id));
report.lines=spoken.size;report.choices=[seenKeys.size,choices.length];report.missing=omitted;
report.chapters=[visits.size,scenes.length];report.scenesNotVisited=scenes.filter(k=>!visits.has(k));report.endings=goalsSeen.size;
report.group=c.codes.filter(x=>x.type==='chat'&&x.room==='group').length;
report.groupPicks=q.filter(o=>o.room==='group').length;
report.chatPicks=q.filter(o=>o.room).length;
report.gallery=Object.keys(c.album).filter(x=>graphics.has(x)).length;
report.coverageChoices=choices.filter(k=>!seenKeys.has(k));report.steps=variants;
report.unusedArt=[...c.assets].filter(k=>!graphics.has(k));
console.log('Script',report.lines,report.choices,report.chapters,report.endings,report.gallery,bonus,'extra simulated plays');
console.log('Missing',report.missing.slice(0,10),report.scenesNotVisited,report.coverageChoices,report.unusedArt);
fs.writeFileSync('校验/'+name+'.json',JSON.stringify(report,null,2));
assert(!report.missing.length&&!report.scenesNotVisited.length&&!report.coverageChoices.length);
if(file==='text')process.exit(0);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dim,file,errors);
  const res=await p.evaluate(async cases=>{
   const missing=[],checked=[],menus=[],intents=[],bad=[],textswap=new Set();
   pref.calm=true;pref.speed=0;pref.sound=false;pref.hints=true;pref.text=31;apply();
   const tap=a=>{const el=play.querySelector('[data-act="'+a+'"]');if(!el||el.disabled)throw Error(a+' disabled on '+f.key);el.click()};
   for(let [cell,st] of Object.entries(cases)){
    let [key,id]=cell.split('=');
    try{
     enter(st);clearTimeout(timers.step);if(f.key!==key)throw Error('unexpected '+f.key+' at '+s.i);
     const frame=f;
     const opt=f.opts.find(o=>o.id===id);
     if(f.room&&key!=='stake'){
      let best=suggest(opt.text);if(best?.id!==id)intents.push(cell);
      if(!intentWords[key]?.length)menus.push(key)
     }
     for(let el of play.querySelectorAll('.msgopt,.option,.decision,.tactile,.rx,.moments,.mjplay,.investigate,.skillet')){
      if(el.scrollWidth>el.clientWidth+2&&el.clientWidth>0)bad.push([cell,el.className,'overflow',el.scrollWidth-el.clientWidth])
     }
     if(key==='calendar')for(let slot=0;slot<4;slot++){if(Number(id.slice(1))&(1<<slot))tap('tick:'+slot)}
     if(touches[key]){if(key==='scrubL'&&id==='read')for(let j=0;j<4;j++)tap('wipe');else tap('point:'+id)}
     if(photoActs[key])tap('inspect:'+id);
     if(key.startsWith('roam')&&id!=='rest'){tap('wander:'+id);tap('walkgo')}else if(key==='stake'){tap('vote:'+id);tap('sendVote')}
     else if(key==='heat'&&id!=='help'){
      let t=$('fire');t.value=({gold:7,soft:2,burn:9})[id];t.dispatchEvent(new Event('input',{bubbles:true}));tap('flip')
     }else if(key==='quietX'&&id==='listen'){
      tap('listen');clearInterval(timers.breath);pick('listen')
     }else tap('pick:'+id);
     clearTimeout(timers.step);
     if(s.i!==st.i+1||f.lastPick?.answer!==id||f.lastPick.key!==key)throw Error('expected '+id+', received '+f.lastPick?.answer);
     if(f.room&&f.echo)textswap.add(f.txt);
     checked.push(cell);
     if(checked.length%20===0)await new Promise(done=>setTimeout(done,12));
    }catch(e){missing.push([cell,e.message])}
   }
   return {checked:checked.length,menuKeys:[...new Set(menus)],intents,missing,bad,browserForks:Object.keys(lib.forks).length,echoTexts:textswap.size}
  },sceneChoices);
  report.ui=res;report.errors=errors;
  console.log('UI',JSON.stringify(res).slice(0,840),'errors',errors.length);
  fs.writeFileSync('校验/'+name+'.json',JSON.stringify(report,null,2));
  assert(!errors.length&&!res.missing.length&&!res.intents.length&&!res.menuKeys.length&&!res.bad.length)
 }finally{await browser.close()}
})().catch(e=>{console.log(e.stack.slice(0,382));process.exitCode=1});
