const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict');
const [file='水位/index.html',dim='375x667',name='duo',mode='full']=process.argv.slice(2);
(async()=>{
 const b=await launch(),errors=[];let p;
 try{
  p=await create(b,dim,file,errors);p.setDefaultTimeout(6500);
  const hit=(id,sel='#lightbox')=>p.locator(sel+' button[data-act="'+id+'"]:visible').first().click();
  const ev=fn=>p.evaluate(fn),story=()=>ev(()=>s.i);
  const done=()=>p.waitForFunction(()=>!freeLock&&!!$('freetext')&&!$('freetext').disabled,null,{timeout:6500});
  const shot=tag=>snap(p,name+'-'+tag);
  await paint(p,'morn+ties+lmp~bq');assert(!await ev(()=>document.querySelector('.tieask')));await hit('close','#sheet');
  await paint(p,'M05+ties+lmp~bq');let orig=await story();
  await ev(()=>{pref.msg=3;apply()});await shot('card');await hit('pairChat:bq.lmp','#sheet');
  assert.equal(await ev(()=>s.free.length),0);await shot('ask');await p.locator('#freetext').fill('先不发');
  await hit('duosay:0');assert.deepEqual(await ev(()=>[s.free.length,$('freetext').value]),[0,'先不发']);
  await p.locator('#freetext').fill('');await hit('duosay:0');await done();await shot('start');
  assert(await ev(()=>$('sidetalk').textContent.includes('两只猫都得进航空箱')));
  await hit('popBack');assert.equal(await story(),orig);assert(await ev(()=>sheet.innerText.includes('两只猫都得进航空箱')));
  await hit('close','#sheet');await p.reload();await hit('resume','#play');
  await hit('inbox','#play');await hit('free','#sheet');await hit('tool:pair');
  await shot('topics');assert.equal(await p.locator('.duorow').count(),26);
  await hit('duet:bq.lmp');await hit('duosay:1');await done();await shot('first');
  assert(await ev(()=>$('sidetalk').textContent.includes('驾驶证拿来')));await hit('duosay:2');await done();await shot('second');
  assert(await ev(()=>$('sidetalk').textContent.includes('温柔通常只有四个字')));
  assert.equal(await story(),orig);
  await hit('popBack');await hit('close','#sheet');
  await ev(()=>openPanel('ties','lmp~bq'));
  assert(await ev(()=>sheet.innerText.includes('温柔通常只有四个字')));
  await shot('read');await hit('close','#sheet');
  console.log('swap, restore, draft, history pass',dim);
  if(mode==='full'){
   const result=await ev(async()=>{
    const pause=t=>new Promise(r=>setTimeout(r,t));
    const tick=()=>new Promise(r=>requestAnimationFrame(r));
    let issues=[],q=0,total=0,all=new Set(),started=performance.now(),scores=JSON.stringify(f.a),mark=s.free.length;
    const press=(id)=>{let button=box.querySelector('button[data-act="'+id+'"]');if(!button)throw Error('missing '+id);button.click()};
    const check=(key)=>{
     for(let el of box.querySelectorAll('.freehead, #patCount,.duosend,.duolist,.duorow,.duonav,.duoline,.freechat,.pairdesk')){
      if(el.scrollWidth-el.clientWidth>2)issues.push([key,el.className,el.scrollWidth-el.clientWidth]);
      if(el.classList.contains('pairdesk')&&!el.querySelector('.duolist')&&el.scrollHeight-el.clientHeight>4)issues.push([key,'short',el.scrollHeight-el.clientHeight]);
     }
    };
    const steady=async()=>{
     let time=performance.now();while(freeLock){await pause(6);if(performance.now()-time>4500)throw Error('too long')}
     await tick();
    }
    asideStart();pref.msg=130;
    const click=(id)=>{press(id);return steady()};
    for(let [key,item] of Object.entries(pairedTalk)){
     press('tool:pair');press('duet:'+key);check(key);
     for(let n of [0,1,2]){
      if(n===0&&!box.querySelector('[data-act="duosay:0"]'))throw Error('reset '+key);
      await click('duosay:'+n);check(key);q++;
      const source=item.turns[n],recent=s.free.at(-1),rows=byRoom('group').slice(-1-source.reply.length);
      all.add(source.text);total+=source.reply.length;
      if(recent.kind!=='pair'||recent.from!==key||recent.reply!==n||rows[0].txt!==source.text||n&&!rows[0].ref||source.reply.some((v,i)=>v!==rows[i+1].who+' '+rows[i+1].txt))throw Error(key+' changed');
      const pane=$('sidetalk');if(pane.scrollHeight-pane.clientHeight-pane.scrollTop>4)issues.push([key,'low',pane.scrollHeight-pane.clientHeight-pane.scrollTop])
     }
    }
    pref.msg=3;closePop(false);
    const copy=copyState(),loaded=safeState(copy),counts=Object.keys(pairedTalk).length;
    let shown=0;
    for(let [u,v]of links){
     openPanel('ties',u+'~'+v,true);
     const answer=pairedTalk[tieKey(u,v)].turns[2].reply.at(-1);
     if(sheet.querySelector('.tiequote p')?.innerText===answer.slice(answer.indexOf(' ')+1))shown++;
     else issues.push([u+v,'quote',answer.slice(0,16),sheet.querySelector('.tiequote p')?.innerText.slice(0,16)])
    }
    return {counts,shown,total,questions:q,unique:all.size,stable:scores===JSON.stringify(f.a),restored:loaded.free.length-mark,issues:issues.slice(0,8),elapsed:Math.round(performance.now()-started)}
   });
   console.log(JSON.stringify(result));assert.equal(result.questions,78);assert.equal(result.unique,78);assert.deepEqual(result.issues,[]);assert.equal(result.counts,result.shown);assert.equal(result.restored,78);assert(result.stable)
  }
  assert.deepEqual(errors,[])
 }catch(e){console.log(e.stack.slice(0,840));if(p)await snap(p,name+'-fail');process.exitCode=1}finally{await b.close()}
})();
