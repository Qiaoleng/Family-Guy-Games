const {launch,create,paint,snap,paths}=require('./look.cjs');
const {story}=require('./tour.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
const [file='水位/index.html',dims='1366x768',name='bp']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[],report={};let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(5000);
  const get=(fn,v)=>p.evaluate(fn,v),click=(key,where='#play')=>p.locator(where+' button[data-act="'+key+'"]:visible').first().click(),sheet=k=>click(k,'#sheet'),box=k=>click(k,'#lightbox');
  const wait=(fn,t=3300)=>p.waitForFunction(fn,null,{timeout:t}),esc=()=>p.keyboard.press('Escape');
  const end=await story(p,'B90',paths.B90);
  assert.equal(end.ending,'B90');
  await click('forks');await snap(p,name+'-finish');
  assert.equal(await get(()=>Object.keys(lib.forks).length),end.decisions);
  await sheet('actArea:M');await sheet('lessFork');await snap(p,name+'-week');
  await sheet('rechoose:morn');await wait(()=>boxmode==='confirm');await box('confirm');
  assert.equal(await get(()=>f.key),'morn');
  assert.equal(await get(()=>saved('anchor').frame.ch.id),'B90');
  const original=paths.B90.morn,newOne=original==='joke'?'play':'joke';
  await click('pick:'+newOne);await click('hold');assert.equal(await get(()=>f.v.morn),newOne);
  const state=await get(()=>{
    const input=JSON.parse(JSON.stringify({format:'shuiwei.3',pref,lib,slots:Object.fromEntries(safeSlots.map(k=>[k,read('slot.'+k)]))}));
    let x=cleanBundle(input);let at=playthrough(x.slots.anchor.state)[x.slots.anchor.state.i];
    let item=x.lib.forks.morn;
    return [at.type,at.v.morn,playthrough(item)[item.i].key,forkStats(options.morn),x.slots.auto.state.v.morn]
  });
  assert.deepEqual(state,['end',original,'morn',2,newOne]);
  await click('load');await sheet('recall:anchor');await box('confirm');await wait(()=>f?.type==='end');
  assert.equal(await get(()=>f.ch.id),'B90');
  await click('home');await click('album');await snap(p,name+'-album');await sheet('forks');await sheet('actArea:D');
  await snap(p,name+'-date');await sheet('rechoose:twins');await box('confirm');
  assert.equal(await get(()=>f?.key),'twins');assert.equal(await get(()=>f.v.route),'B');
  await click('point:blue');await click('pick:blue');
  report.recovery=state;
  report.restoredFork=await get(()=>[f.ch.id,f.v.twins,f.bg]);
  await get(()=>openPanel('forks'));
  await sheet('recall:anchor');await box('confirm');await wait(()=>f?.ch.id==='B90');
  report.resume=await get(()=>[f.type,f.ch.id]);
  assert.deepEqual(errors,[]);fs.writeFileSync('校验/'+name+'.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
 }catch(e){console.log(e.stack.slice(0,1100));if(p){await snap(p,name+'-failed');console.log(await p.evaluate(()=>[s?.i,f?.key,f?.ch.id,f?.txt,panel,boxmode]))}process.exitCode=1}
 finally{await browser.close()}
})();
