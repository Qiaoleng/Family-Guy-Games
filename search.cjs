'use strict';
const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict');
const [file='水位/index.html',dims='375x667',name='loc']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(4600);
  const get=(fn,x)=>p.evaluate(fn,x),click=(a,k='#sheet')=>p.locator(k+' button[data-act="'+a+'"]:visible').first().click();
  assert.equal(await paint(p,'after:T90'),'ok');await click('inbox','#play');await snap(p,name+'-list');
  const field=p.locator('#msgKeyword'),snapSearch=async(v)=>{await field.fill(v);await p.waitForTimeout(80)};
  const results=async()=>p.locator('.hitRow').count();
  const size=await get(()=>threadRows().length);
  await snapSearch('麻将');assert(await results()>=2);await snap(p,name+'-tiles');
  await p.locator('.hitRow').last().click();await p.waitForTimeout(240);await snap(p,name+'-original');
  const isVisible=()=>get(()=>{let r=sheet.querySelector('.foundMessage')?.getBoundingClientRect(),box=sheet.querySelector('.msgs')?.getBoundingClientRect();return !!(r&&box&&r.top>=box.top-2&&r.bottom<=box.bottom+2)});
  assert(await isVisible());assert((await p.locator('.foundMessage').innerText()).includes('麻将'));
  await click('inbox');assert.equal(await field.inputValue(),'麻将');
  await click('findReset');await click('filterMsg:pic');
  assert((await results())>=6);await snap(p,name+'-photo');
  await p.locator('.hitRow').nth(1).click();await p.waitForTimeout(190);
  assert(await isVisible());assert((await p.locator('.foundMessage .wxphoto').count())===1);
  await click('searchRoom');assert((await get(()=>currentView.value)).includes('@lq'));
  await click('findReset');await snapSearch('\x3ci id="check"\x3e');assert.equal(await p.locator('#check').count(),0);
  await snapSearch('');await click('filterMsg:notice');assert(await results()>=2);
  await click('filterMsg:task');assert(await results()>=5);
  await click('filterMsg:mine');const mines=await results();assert(mines>10);
  await click('findReset');await snapSearch('鸡哥');assert(await results()>4);
  await click('findReset');await snapSearch('周六 10:26');assert(await results()>4);
  await click('findReset');await click('thread:group@lq');
  await click('searchRoom');assert.equal(await get(()=>currentView.value),'group@lq');
  await snapSearch('俊杰');const hits=await results();assert(hits>0);assert.equal(hits,await get(()=>byRoom('group').filter(x=>names[x.who]==='俊杰'||lineText(x).includes('俊杰')||x.ref?.includes('俊杰')).length));
  await p.locator('.hitRow').nth(Math.min(2,hits-1)).click();await click('inbox');
  assert.equal(await field.inputValue(),'俊杰');assert.equal(await get(()=>currentView.value),'group@lq');
  const count=await get(()=>{
   let bad=[];const messages=threadRows();
   for(let mode of Object.keys(filters).concat('')){
     let box=document.createElement('div');box.innerHTML=searchResults('',mode,'group@lq');
     const rows=[...box.querySelectorAll('.hitRow')];
     if(rows.some(k=>messages[Number(k.dataset.act.split(':')[1])].room!=='group'))bad.push(mode);
   }
   return bad
  });
  assert(!count.length);assert.deepEqual(errors,[]);console.log(JSON.stringify({size,hits,mines,at:await get(()=>f.key),errors}))
 }catch(e){console.log(e.stack.slice(0,600));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})()
