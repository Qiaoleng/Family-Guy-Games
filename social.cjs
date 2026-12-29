const {launch,create,paint,snap,paths,picks}=require('./look.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
const [file='水位/index.html',dims='1366x768',name='testsocial']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[],report={};let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(4400);
  const get=(fn,arg)=>p.evaluate(fn,arg),click=(key,where='#play')=>p.locator(where+' button[data-act="'+key+'"]:visible').first().click(),sheet=k=>click(k,'#sheet'),box=k=>click(k,'#lightbox');
  const at=async(q,calm=true)=>{assert.equal(await paint(p,q,calm),'ok');await p.waitForTimeout(125)};
  const wait=(fn,t=3200)=>p.waitForFunction(fn,null,{timeout:t}),esc=()=>p.keyboard.press('Escape');
  await at('morn');await get(()=>{pref.msg=3;apply()});
  await click('inbox');await sheet('wall');
  assert.deepEqual(await get(()=>postList()),['porridge']);
  let clusters=[];
  for(let mode=0;mode<2;mode++){
   await at('route');
   await click('inbox');await sheet('wall');
   await sheet('postLike:night');await sheet('postSay:night');await box('commentLine:night-'+mode);
   await wait(()=>!!lastWall('night','comment'));await snap(p,name+'-post-'+mode);
   await sheet('postShare:night');await box('shareLine:night-'+mode);
   await wait(()=>boxmode==='aside'&&!freeLock,7000);
   await snap(p,name+'-share-'+mode);
   let group=await get(()=>byRoom('group').slice(-4).map(x=>x.txt));
   assert.equal(await get(()=>!!document.querySelector('#sidetalk .sharepost')),true);
   assert.deepEqual(group.slice(-3),await get(i=>[posts.night.replies[i][0],...posts.night.replies[i].slice(2).map(x=>x.slice(x.indexOf(' ')+1))],mode));
   clusters.push(group[3]);
   await box('popBack');
   assert.equal(await get(()=>panel),'wall');
   assert(await get(()=>document.querySelector('[data-act="postShare:night"]').disabled));
   await sheet('inbox');await sheet('thread:group@lq');await sheet('wall:night');
   assert(await get(()=>!!document.querySelector('#post-night .heart')));
   const saved=await get(()=>{
     const data=cleanBundle(JSON.parse(JSON.stringify({format:'shuiwei.3',pref,lib,slots:{auto:read('slot.auto')}})));
     const saved=data.slots.auto.state,items=safeFree(saved,playthrough(saved));
     const now=s.i;enter(saved);clearTimeout(timers.step);
     const g=byRoom('group').at(-1).txt;
     let before=copyState(now-1);enter(before);clearTimeout(timers.step);
     return [saved.wall.length,items.length,g,s.wall.length,s.free.length]
   });assert.deepEqual(saved,[2,1,group[3],0,0])
  }
  assert.notEqual(...clusters);report.commentBranches=clusters;
  report.visible=await get(plans=>{
   let seen=new Set(),variants=[];
   for(let plan of Object.values(plans)){
    const h=playthrough({...fresh(),v:plan});const ids=pulseOrder.filter(k=>postReady(posts[k],h,h.length-1));
    ids.forEach(k=>seen.add(k));
    for(let key of ids)for(let n=0;n<2;n++){
     const p=posts[key],a={at:h.length-1,tag:String(h.at(-1).no),kind:'share',from:key,w:p.w,text:p.replies[n][0],topic:0,reply:n};
     if(!safeFree({root:'M00',i:a.at,free:[a]},h).length)throw Error('bad share '+key);
     if(asideRows(a,h.at(-1)).some(x=>!names[x.who]))throw Error('wrong name');
     variants.push(key+n)
    }
   }
   return [seen.size,new Set(variants).size]
  },paths);
  assert.deepEqual(report.visible,[19,38]);
  await at('findTowel');await get(()=>{pref.msg=3;apply()});
  for(let [k,ans,w] of [['findTowel','xj','抖动的凶鸡'],['findPetal','lmp','蓝莓派'],['findDrop','xcx','小程序']]){
   await wait(()=>!!document.querySelector('#rx .cluefinder'),6000);
   await click('oldClue:'+k);
   assert.equal(await p.locator('.oldline b').innerText(),w);
   await box('popBack');await click('pick:'+ans)
  }
  await wait(()=>f?.type==='line',8000);
  await get(()=>{while(f?.type==='line')advance();});
  await wait(()=>f?.key==='ink',8000);await click('pick:me');
  report.lost='3/3 + ink';
  const states=await get(plans=>{
    const found={};
    for(let plan of Object.values(plans)){
     let state={...fresh(),v:plan},tr=playthrough(state),i=tr.findIndex(x=>x.key==='prints');
     if(i>0)found[tr[i].v.attend]={...state,i}
    }
    return found
  },picks);
  assert.deepEqual(Object.keys(states).sort(),['call','no','y']);
  for(let [m,st] of Object.entries(states)){
   const no=await get(st=>{enter(st);return threadRows().find(x=>x.txt.startsWith('+print')).no},st);
   await click('attach:'+no);assert.equal(await p.locator('.stripshot').count(),3);
   assert.equal(await p.locator('.stripshot').last().getAttribute('data-act'),'zoom:'+({y:'cg_group_rejoin',call:'cg_v_screen',no:'cg_v_empty'})[m]);
   if(m==='no')await snap(p,name+'-strip-no');
   await esc();await click('pick:three');assert(await get(()=>f.lastPick.answer==='three'))
  }
  report.tables=Object.keys(states);
  await at('M4a/lmp',false);
  await wait(()=>scene.lastElementChild.classList.contains('ready'));
  const anim=await get(()=>{let p=scene.lastElementChild;window.oldScene=p;return [p.querySelectorAll('.performer').length,p.getAnimations({subtree:true}).length]});
  assert.equal(anim[0],2);assert(anim[1]>=2);
  await p.locator('.saybox').click();await p.locator('.saybox').click();
  await p.waitForTimeout(600);
  const shift=await get(()=>[scene.lastElementChild===window.oldScene,document.querySelectorAll('.poseBefore').length,scene.querySelector('.performer')?.dataset.pose]);
  assert.deepEqual(shift,[true,0,'sp_lmp_day_ship']);
  report.motion=[anim,shift];await snap(p,name+'-move');
  await at('M09/xj',false);await wait(()=>!!document.querySelector('.station-end'));
  assert.equal(await p.locator('.station-row').count(),6);
  await click('thread:xj@lq');await p.waitForTimeout(850);
  assert.equal(await get(()=>f.who),'xj');await esc();await click('passBurst');await wait(()=>f.type==='line');for(let i=0;i<3;i++)await p.locator('.saybox').click();await wait(()=>f.key==='route');
  report.inbox='5 + group';assert.deepEqual(errors,[]);
  fs.writeFileSync('校验/'+name+'.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }catch(e){console.log(e.stack.slice(0,1000));if(p){await snap(p,name+'-failed');console.log(await p.evaluate(()=>[s?.i,f?.key,f?.ch.id,f?.txt,panel,boxmode]))}process.exitCode=1}
 finally{await browser.close()}
})();
