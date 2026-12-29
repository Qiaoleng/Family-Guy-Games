'use strict';
const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict');
const [file='水位/index.html',dims='375x667',name='pd',opt='0']=process.argv.slice(2);
const branch=Number(opt);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(4200);
  const get=(fn,x)=>p.evaluate(fn,x),pluck=fn=>p.evaluate(fn);
  const click=(a,k='#sheet')=>p.locator(k+' button[data-act="'+a+'"]:visible').first().click();
  const showJobs=async()=>{if(await p.locator('#play button[data-act="tasks"]').isVisible())await click('tasks','#play');else{await click('menu','#play');await click('tasks')}};
  const close=async()=>{for(let j=0;j<6&&(await pluck(()=>panel||boxmode));j++)await p.keyboard.press('Escape')};
  assert.equal(await paint(p,'stake'),'ok');
  await get(()=>{pref.msg=speeds.at(-1);pref.text=31;apply()});
  const env=await pluck(()=>({id:f.key,opt:openDeals(),who:requestIDs}));assert.equal(env.id,'stake');
  await showJobs();await snap(p,name+'-tasks');
  await click('pokeBook');await click('pat:bq','#lightbox');
  await p.waitForFunction(()=>!freeLock);
  await snap(p,name+'-preview');
  await click('private:bq','#lightbox');
  await snap(p,name+'-ask');
  assert.deepEqual(await pluck(()=>openDeals()),['bq']);
  await close();await p.reload();
  await click('resume','#play');assert.deepEqual(await pluck(()=>openDeals()),['bq']);
  await click('inbox','#play');await snap(p,name+'-unread');
  await click('thread:bq@lq');
  const answer=async(w)=>{
   await click('agree:'+w+'|'+branch);
   let expected=await get(({w,branch})=>requests[w][2][branch].at(-1),{w,branch});
   await p.waitForFunction(v=>sheet.querySelector('.msgs')?.innerText?.includes(v),expected);
   assert(!await get(w=>openDeals().includes(w),w))
  };
  await answer('bq');await snap(p,name+'-signed');
  await click('free');
  for(let w of env.who.filter(v=>v!=='bq')){
   await click('tool:pat','#lightbox');await click('pat:'+w,'#lightbox');
   await p.waitForFunction(()=>!freeLock);
  }
  await click('tool:pat','#lightbox');await click('pat:bq','#lightbox');await p.waitForFunction(()=>!freeLock);
  assert.equal(await pluck(()=>s.deals.length),12);
  await close();await showJobs();await snap(p,name+'-diary');
  await close();
  for(let w of env.who.filter(v=>v!=='bq')){
   await click('inbox','#play');await click('thread:'+w+'@lq');await answer(w);await close()
  }
  const data=await get(({v,branch})=>{
    const local=copyState(),check=ok=>{if(!ok)throw Error('bad fork '+f.ch.id+' '+f.key)};
    check(local.deals.length===22&&safeState(local).deals.length===22);
    check(!copyState(s.i-1).deals.length);check(openDeals().length===0);
    const save=read('slot.auto');check(save.state.deals.length===22);
    const bad={...local,deals:[{...local.deals[0],w:'__proto__'},local.deals[1],{...local.deals[0],tag:'removed'},null,{at:-1,...local.deals[0],at:-1}]};
    check(safeState(bad).deals.length===0);
    const state={...local,v};const all=playthrough(state);
    const echoed=all.map((x,i)=>[x,i]).filter(([x])=>x.delivery);
    check(echoed.length===11);check(echoed.every(([x])=>x.delivery.pick===branch));
    const fails=[];
    for(const [x,i] of echoed){
      enter({...state,i});clearTimeout(timers.step);check(f.delivery.w===x.delivery.w);
      if(!checkPanel(x.delivery.w).includes('约定兑现'))fails.push([i,'面板']);
      for(let j=i;j<i+4&&trail[j]?.cond?.some(l=>l.includes('sign_'));j++){
       s.i=j;render(false);clearTimeout(timers.step);finishText();
       let txt=$('say');if(txt&&(txt.scrollHeight>txt.clientHeight+2||txt.scrollWidth>txt.clientWidth+2))fails.push([j,'旁白']);
      }
    }
    enter({...state,i:all.findIndex(x=>x.key==='shutter')});
    check(!openDeals().length&&dealSheet().includes('11 / 11'));
    const ok=cleanBundle(JSON.parse(JSON.stringify({format:'shuiwei.3',pref,lib,slots:{auto:read('slot.auto')}})));
    const restored=ok.slots.auto.state;
    check(restored.deals.length===22&&playthrough(restored)[restored.i].key==='shutter');
    check(valid(lib.forks.shutter));
    check(local.free.length===12&&byRoom('bq').some(o=>o.txt===requests.bq[1]));
    check(logBody('停车位').includes('私下约定')||logBody('小女婿').includes('私下约定'));
    check(!canPromise(f));
    return {deliveries:echoed.length,names:echoed.map(([x])=>x.delivery.w),blips:fails,end:all.at(-1).ch.id,dm:threadRows().filter(x=>x.deal).length,side:restored.deals.length}
  },{v:paths.T90,branch});
  await showJobs();await snap(p,name+'-done');
  await close();await click('rel','#play');await click('tab:check');await snap(p,name+'-ledger');
  console.log(JSON.stringify(data));assert.deepEqual(errors,[]);assert.deepEqual(data.blips,[]);
 }catch(e){console.log(e.stack.slice(0,750));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})();
