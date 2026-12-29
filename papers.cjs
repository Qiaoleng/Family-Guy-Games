const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict'),fs=require('fs');
const [file='水位/index.html',dims='375x667',name='guess',perfect='no']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(5500);
  const get=(fn,v)=>p.evaluate(fn,v);
  const click=(act,sel='#lightbox')=>p.locator(sel+' button[data-act="'+act+'"]:visible').first().click();
  assert.equal(await paint(p,'stake'),'ok');
  await get(()=>{pref.msg=3;apply()});
  const play=async()=>{
   await click('inbox','#play');await click('free','#sheet');await click('tool:quiz')
  };
  await play();
  for(let i=0;i<12;i++){
   let k=await get(({i,perfect})=>{
    let s=scraps[i],right=s.who.indexOf(s.author);
    if(right===-1||s.who.some(w=>!ids.includes(w))||![0,1,2].every(reply=>replyQuiz({topic:i,reply}).every(t=>names[t.split(' ')[0]])))throw Error('bad data '+i);
    let b=$('chatTools');
    if(b.scrollWidth-b.clientWidth>2||b.scrollHeight-b.clientHeight>2)throw Error('tap zone '+i);
    return perfect==='yes'||i%2===0?right:(right+1)%3
   },{i,perfect});
   assert(await get(()=>{let m=$('sidetalk');return m.scrollHeight-m.clientHeight-m.scrollTop<=3}));if(i===0||i===7)await snap(p,name+'-'+i);
   await click('quizPick:'+k);await p.waitForFunction(()=>!freeLock,null,{timeout:6000});
   assert.equal(await get(()=>quizHistory().answered),i+1);
   if(i===4){
    await click('popBack');await p.keyboard.press('Escape');
    await p.reload();await click('resume','#play');assert.equal(await get(()=>s.free.length),5);await play()
   }
  }
  await snap(p,name+'-end');assert(await get(()=>{let m=$('sidetalk');return m.scrollHeight-m.clientHeight-m.scrollTop<=3}));
  const summary=await get(()=>({score:quizHistory().score,final:$('sidetalk').innerText.includes('一直都算你一份'),read:logBody('指甲印').includes('指甲印'),data:safeState(copyState()).free.length}));
  assert.deepEqual(summary,{score:perfect==='yes'?12:6,final:true,read:true,data:12});
  await click('quizMore');await click('quizPick:0');await p.waitForFunction(()=>!freeLock);assert.equal(await get(()=>quizHistory().answered),1);
  assert.deepEqual(errors,[]);console.log(JSON.stringify(summary))
 }catch(e){console.log(e.stack.slice(0,960));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})();
