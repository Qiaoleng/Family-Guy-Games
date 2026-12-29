const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict'),fs=require('fs');
const [file='水位/index.html',dims='375x667',name='follow']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(4300);
  const get=(fn,v)=>p.evaluate(fn,v),click=(key,sel='#lightbox')=>p.locator(sel+' button[data-act="'+key+'"]:visible').first().click();
  const send=async t=>{await p.locator('#freetext').fill(t);await click('freeSend');await p.waitForFunction(()=>!freeLock)};
  await paint(p,'stake');await get(()=>{pref.msg=3;apply()});
  await click('inbox','#play');await click('free','#sheet');
  await send('早上好');assert((await get(()=>s.free.at(-1).topic))>=50);
  await send('打麻将不');assert.equal(await get(()=>s.free.at(-1).topic),0);
  await snap(p,name+'-carry');await p.locator('.chips .carryquote').click();await p.waitForFunction(()=>!freeLock);
  assert.equal(await get(()=>s.free.at(-1).topic),25);
  await send('我喜欢你们');await send('继续');assert.equal(await get(()=>s.free.at(-1).topic),30);
  await click('tool:at');await click('call:bq');await snap(p,name+'-target');await click('mentionChoice:2');await p.waitForFunction(()=>!freeLock);
  assert.deepEqual(await get(()=>[s.free.at(-1).w,s.free.at(-1).reply]),['bq',2]);
  const counts=await get(()=>{
   let replies=0,lines=0;
   const test=(r,u)=>{if(!r||r.some(x=>!names[x.split(' ')[0]]))throw Error('bad chat '+u);replies++;lines+=r.length};
   let next=0;
   for(let k=0;k<tangents.length;k++){
    let [words,q,variants]=tangents[k];for(let m=0;m<variants.length;m++)test(sourceRows({kind:'talk',topic:k,reply:m}),k);
    if(k<carryStart){s.free=[{at:s.i,kind:'talk',topic:k}];if(carryIndex()!==k+carryStart)throw Error('carry '+k);next++}
   }
   for(let w of ids){
    for(let reply of [0,1])test(sourceRows({kind:'pat',w,reply}),w);
    for(let reply of [0,1,2,3])test(sourceRows({kind:'mention',w,reply}),w)
   }
   for(let w of Object.keys(innerReplies))for(let x of innerReplies[w])test(x,w);
   return {topics:tangents.length-continuations.length,follow:next,replies,lines}
  });
  assert.deepEqual(errors,[]);console.log(JSON.stringify(counts));fs.writeFileSync('校验/'+name+'.json',JSON.stringify(counts))
 }catch(e){console.log(e.stack.slice(0,800));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})();
