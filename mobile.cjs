'use strict';
const {create,launch,paint,snap,paths,picks}=require('./look.cjs');
const fs=require('fs'),assert=require('node:assert/strict');
const [device='390x844',dest='水位/index.html',tag='gamephone']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[],report=[];
 let p;
 try{
 p=await create(browser,device,dest,errors);p.setDefaultTimeout(3900);
 const click=async(act)=>{const el=p.locator(':is(#play:not([inert]),#sheet:not([inert]),#lightbox:not([hidden])) [data-act="'+act+'"]:visible').last();await el.click({timeout:3600});report.push(act)};
 const frame=(loc='M03')=>paint(p,loc);
 const shot=(lab,delay=120)=>snap(p,tag+'-'+lab,delay);
 const at=k=>p.evaluate(k=>f.v[k],k);
 const state=()=>p.evaluate(()=>({...copyState(),cut:f.v.cut_bq,who:f.who,kind:f.type,phase:f.ch.id,key:f.key,health:f.a,accepted:trail.accepted.length,held:chatHold,storage}));
 const see=async (t,path='#lightbox')=>assert((await p.locator(path).innerText()).includes(t),'missing '+t+' in '+path);
 const msg=(w)=>p.evaluate(w=>byRoom(w).map(x=>x.txt).join(' / '),w);
 const gotIt=async()=>{let skip=p.locator('#lightbox [data-act=revealAll]:visible');if(await skip.count())await skip.click();await p.waitForTimeout(70);await p.waitForSelector('#msgDone:visible')};
 // 手机里的联系人、备注和截图。
 await frame();await click('inbox');await click('pocket');await shot('dock');await click('moreWx:bq');await click('remarkWx:bq');
 const title='先生“<b>” 🌚';
 await p.locator('#noteName').fill(title);await click('saveName:bq');await see(title);
 await click('leakWx:bq');await gotIt();await see(title);
 await shot('note');await click('thread:bq@lq');await see(title,'#sheet .wxnav');
 assert.equal(await p.locator('#sheet .wxnav b b').count(),0);
 await click('moreWx:bq');await click('remarkWx:bq');await p.locator('#noteName').fill('蓝师傅');await click('saveName:bq');
 assert((await msg('bq')).includes(title));await click('popBack');await click('close');
 // 给司机发一个专属红包，然后记一次删除与加回。
 await click('inbox');await click('pocket');await click('cashWx');await click('cashWx:bq');await shot('cash');
 await click('payWx:bq|small');await gotIt();await shot('sent');await see('5.20');await see('发错了');
 assert((await msg('group')).includes('5.20'));assert((await msg('bq')).includes('发错了'));await click('popBack');
 await click('luckyWx');await click('grabWx');await gotIt();await see('你领取了');await click('popBack');
 await click('pollWx');await click('pollWx:lie');await click('castWx:lie|2');await gotIt();await shot('poll');await see('我真是顺路');await click('popBack');
 await click('moreWx:bq');await click('removeWx:bq');await click('cutWx:bq');await gotIt();await see('已删除');await click('popBack');
 assert.equal((await state()).cut,'y');await click('moreWx:bq');await click('againWx:bq');await click('askBack:bq|sorry');await gotIt();
 assert.equal((await state()).cut,'rejoined');await click('popBack');
 await click('moreWx:mg');await click('removeWx:mg');await click('cutWx:mg');await gotIt();await click('popBack');await click('moreWx:mg');await click('againWx:mg');await click('askBack:mg|try');await gotIt();await see('没有通过');await click('popBack');
 await click('moreWx:brunch');await click('sideMsg:brunch');await click('directWx:brunch|eat');await gotIt();await see('预算');await click('popBack');
 await click('moreWx:ts');await click('sideMsg:ts');await p.locator('#directLine').fill('饿了，“<script>”');await click('chooseDirect:ts');await click('sayDirect:ts|eat');await gotIt();await see('饿了，');await shot('talk');
 assert((await msg('ts')).includes('饿了，“<script>”'));await click('popBack');
 // 对话前后的存档及跨线回退。
 const sample=await state();
 await p.evaluate(()=>{checkpoint('8');dismiss(true);backTo(s.i-1)});
 assert.equal((await state()).signals.length,0);
 await p.evaluate(()=>enter(saved('8').state));assert.deepEqual(await state(),sample);
 await p.reload();await p.evaluate(()=>{enter(saved('8').state);clearTimeout(timers.step)});
 assert.deepEqual(await state(),sample);
 // 发图时的餐品及观众。发错人和屏蔽要留下不一样的回应。
 for(const [id,text,scope,w,expected] of [['noodle','葱油拌面','hide','ts',false],['cake','焦边年糕','only','ts',true],['bento','叉烧烤鸭双拼便当','forgot','qbr',true]]){
   const r=await paint(p,'food='+id);assert.equal(r,'ok');
   await p.evaluate(()=>{let j=trail.findIndex(x=>x.ch.id==='M03');s.i=j;render(false);clearTimeout(timers.step)});
   await click('inbox');await click('pocket');await click('publishWx');await click('publishWx:dish');await click('audience:'+w);await click('scopeWx:'+scope);await click('sendMoment:dish');
   await see(text,'.mycard');assert((await p.locator('.mycard img.wall-photo').getAttribute('src')).includes('pic_v_'+id)||dest!=='水位/index.html');
   let seen=await p.evaluate(w=>!!document.querySelector('.mycard .postreply')?.innerText.includes(names[w]),w);
   assert.equal(seen,expected);assert.equal(await at('postSeen'),scope==='forgot'?w:undefined);await shot(id);await click('close');
 }
 // 删除线、旁听、限时撤回；这里使用真实时间检查计时器。
 await paint(p,'lease');await click('inbox');await click('pocket');await click('ringWx');await click('ringWx:xj');await shot('call');
 await click('voiceWx:xj|speaker');await gotIt();await see('碳水教母也听到了');await click('popBack');assert.equal(await at('heard'),'ts');
 await click('spillWx');await click('alarmWx:kiss');await click('finishAlarm:recall');await gotIt();await see('撤回');await click('popBack');
 assert(!await at('gotShot'));assert(!(await msg('group')).includes('我看见你那会儿'));
 await click('spillWx');await click('alarmWx:pair');await p.waitForTimeout(3100);await shot('alarm');
 await click('finishAlarm:recall');await gotIt();await see('截到了');await click('proofWx');await click('defense:sorry');await gotIt();await click('popBack');
 assert.equal(await at('gotShot'),'y');assert.equal(await at('mgCase'),'sorry');assert((await msg('mg')).includes('那句我发的'));
 await click('memoryWx');await see('道歉');await shot('ledger');await click('popBack');await click('close');
 const after=await p.evaluate(()=>{const a=playthrough({...s,v:{...Object.fromEntries(Object.values(options).map(q=>[q.key,q.opts[0].id])),...s.v,detour:'keep'}});return {heard:a.some(x=>x.ch.id==='F01'&&x.txt?.includes('免提那句')),late:a.some(x=>x.ch.id==='F01'&&x.txt?.includes('那张截屏我删')),case:a.some(x=>x.key==='proof')}});
 assert.deepEqual(after,{heard:true,late:true,case:false});
 await frame();await click('inbox');await click('pocket');await click('free');await p.locator('#freetext').fill('谁来陪我跑步 0317');await click('freeSend');await click('undoFree');
 await see('你撤回了一条消息');assert(!(await msg('group')).includes('0317'));
 await p.locator('#freetext').fill('晚上打不打麻将 0811');await click('freeSend');await p.waitForTimeout(3050);await click('undoFree');assert.equal(await at('gotShot'),'y');
 assert(!JSON.stringify((await state()).free).includes('0811'));await click('popBack');
 await p.evaluate(()=>{dismiss(true);checkpoint('5');enter(saved('5').state)});assert(!(await msg('group')).includes('0811'));assert.equal(await at('gotShot'),'y');
 await p.evaluate(()=>{const data={format:'shuiwei.3',lib,pref,slots:{5:read('slot.5')}};const checked=cleanBundle(JSON.parse(JSON.stringify(data)));enter(checked.slots[5].state);clearTimeout(timers.step)});
 assert.equal(await at('gotShot'),'y');assert.deepEqual(errors,[]);console.log('OK proactive phone',device,report.length);
 }catch(err){if(p){await snap(p,tag+'-error');console.log('before',report.slice(-8),await p.evaluate(()=>[panel,boxmode,f?.key,s?.i,stage.innerText.slice(-180)]))}throw err}
 finally{fs.writeFileSync('校验/'+tag+'.json',JSON.stringify({device,report,errors},null,2));await browser.close()}
})().catch(e=>{console.log(e.stack.slice(0,1100));process.exitCode=1})
