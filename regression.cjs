'use strict';
const assert=require('node:assert/strict'),fs=require('fs');
const {launch,create,paint,snap,paths,picks}=require('./look.cjs');
const [source='水位/index.html',dim='1366x768',tag='receipts']=process.argv.slice(2);
(async()=>{
 const b=await launch(),errors=[],report={};
 let p;
 try{
  p=await create(b,dim,source,errors);p.setDefaultTimeout(5100);
  const ask=(fn,val)=>p.evaluate(fn,val);
  const check=async loc=>assert.equal(await paint(p,loc),'ok',loc);
  const hit=async act=>p.locator('[data-act="'+act+'"]:visible').last().click();
  const done=()=>p.waitForFunction(()=>!freeLock);
  const utter=async(line,intent)=>{
   await p.locator('#compose').fill(line);assert.equal(await ask(()=>matched),intent,line)
  };
  await check('morn');
  await utter('碳水教母去吗？她去我就去','flirt');
  await utter('我不参加，也不来打麻将。','');
  await utter('这个是谁呀？','');
  await check('waitcar');
  for(const [text,id] of [['我马上下楼','go'],['我不下楼了，你先走吧','tell'],['不用等我','tell'],['我今晚下不去','tell'],['等我五分钟','lie'],['先回吧，我马上下楼',''],['你别走','']])await utter(text,id);
  await hit('sendTyped');assert.equal(await ask(()=>f.key),'waitcar');
  await utter('今晚我不下楼，你先走','tell');await hit('sendTyped');
  await p.waitForFunction(()=>f.echo);assert.equal(await ask(()=>f.v.waitcar),'tell');
  report.typed=11;
  await ask(()=>{pref.msg=3;apply()});
  report.meals={};
  for(const [id,photo,first,second,ban] of [['noodle','cg_v_noodle','葱油拌面','两双筷子','年糕'],['cake','cg_bowl','薄的那半','烫掉','双拼'],['bento','cg_v_bento','叉烧烤鸭双拼','鸭皮','葱油']]){
   await check('food='+id+'+advanced+2');
   assert.equal(await ask(()=>f.bg),photo);assert.equal(await ask(()=>memoriesFor(f).includes('food')),false);
   await snap(p,tag+'-'+id);
   await ask(()=>{const i=trail.findIndex(q=>q.ch.id==='M03'&&q.type==='line');if(i<0)throw Error('牌室没有出现');s.i=i;render(false)});
   assert.equal(await ask(()=>f.v.food),id);await hit('inbox');await hit('free');await hit('tool:more');await hit('rememberWx:food');await done();
   const recall=()=>ask(()=>asideRows(s.free.at(-1),f).map(x=>x.txt).join(' / '));
   let answer=await recall();assert(answer.includes(first)&&!answer.includes(ban),answer);
   await p.locator('#freetext').fill('我上次中午点的啥？');await hit('freeSend');await done();
   let follow=await recall();assert(follow.includes(second)&&!follow.includes(ban),follow);
   await snap(p,tag+'-memory-'+id);
   let values=await ask(()=>{
    const current=copyState(),clean=safeState(JSON.parse(JSON.stringify(current)));
    const row=playthrough(clean)[clean.i];
    const remembered=clean.free.map(x=>asideRows(x,row).map(m=>m.txt).join(' / '));
    const back=playthrough(clean).findIndex(x=>x.key==='food');
    return [remembered,safeState({...clean,i:back}).free.length]
   });
   assert.deepEqual(values,[[answer,follow],0]);report.meals[id]=values[0]
  }
  await check('waitcar=lie');
  // 116 条手机记录、十个暗潮入口都能从一份原生备份恢复，不重复加分。
  report.stress=await ask(({paths,picks})=>{
    const sample={...fresh(),v:paths.T90},tr=playthrough(sample),events=[];
    const eligible=tr.map((x,i)=>i).filter(i=>allowSignal(tr[i]));
    for(let j=0;j<116;j++){
      const at=eligible[Math.floor(j*eligible.length/116)];
      events.push({at,ref:tr[at].no,k:'msg',w:'bq',c:'eat',t:'验收'+j+'。'.repeat(45),seq:j+1});
    }
    const st={...sample,i:tr.length-1,signals:events};
    const run=playthrough(st);
    st.i=run.length-1;
    const x=empty();
    const save=(root,i,r)=>({ver:3,root,i,v:compactPlan(r[i].v),signals:r.accepted.filter(q=>q.at<=i)});
    for(let i=0;i<run.length;i++){
      const entry=run[i],rec=save('M00',i,run);
      if(!x.notes[entry.ch.id])x.notes[entry.ch.id]=rec;
      if(entry.type==='choice')x.forks[entry.key]=rec;
      if(entry.type!=='card'&&album[entry.bg]&&!x.cg[entry.bg])x.cg[entry.bg]=rec
    }
    for(const k of underIDs){
      const path={...fresh(),v:paths[k]},r=playthrough(path),i=r.findIndex(t=>t.key==='detour');
      if(i<0)throw Error(k);x.possibilities[k]=save('M00',i,r)
    }
    const bundle={format:'shuiwei.3',pref,lib:archivePages(x),slots:{auto:{date:'test',state:st}}};
    const file=JSON.stringify(bundle),restore=cleanBundle(JSON.parse(file)),ret=restore.slots.auto.state,r2=playthrough(ret);
    return {packed:file.length,raw:JSON.stringify(x).length,events:ret.signals.length,doors:Object.keys(restore.lib.possibilities).length,stable:JSON.stringify(r2[ret.i].a)===JSON.stringify(run[st.i].a)&&r2[ret.i].ch.id===run[st.i].ch.id}
  },{paths});
  assert.equal(report.stress.events,116);assert.equal(report.stress.doors,10);assert(report.stress.stable);assert(report.stress.raw>report.stress.packed*2);
  assert.deepEqual(errors,[]);report.errors=errors;
  fs.writeFileSync('校验/'+tag+'.json',JSON.stringify(report,null,2));
  console.log('通过',Object.keys(report.meals),report.typed,report.stress)
 }catch(e){if(p)await snap(p,tag+'-err');console.error(e.stack.slice(0,670));process.exitCode=1}finally{await b.close()}
})();
