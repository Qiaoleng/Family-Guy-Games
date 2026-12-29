'use strict';
const {launch,create,paint,snap,paths,picks}=require('./look.cjs'),assert=require('node:assert/strict');
const [file='水位/index.html',dims='375x667',name='recaps']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(5800);
  const get=(fn,x)=>p.evaluate(fn,x),click=(a,k='#lightbox')=>p.locator(k+' button[data-act="'+a+'"]:visible').first().click();
  const audit=await get(plans=>{
   const seen=new Set(),all=new Set(),addresses=new Set();
   for(let v of plans){
    let sequence=playthrough({...fresh(),v}),prior;
    for(let x of sequence){
     if(x.ch.id==='M00')continue;
     let ref=lastGroupReply(x);
     if((ref?.key||'')!==(prior?.key||'')&&!(x.echo&&x.room==='group'&&x.lastPick.key===ref?.key))throw Error('quote '+ref?.key);
     if(x.echo&&x.room==='group')prior={key:x.lastPick.key,txt:x.txt};
     if((prior?.txt||'')!==(ref?.what||''))throw Error('scope');
     let lines=newsAt(x),re=quoteBack(x);
     for(let line of [...lines,...re]){
       if(!ids.includes(line.split(' ')[0])||/undefined|\[object| NaN|\bnull\b/.test(line))throw Error(line);
       all.add(line)
     }
     seen.add(x.ch.id);addresses.add(lines.join(' / '));
    }
   }
   return {chapters:seen.size,replies:all.size,different:addresses.size}
  },Object.values(paths));console.log(audit);
  await paint(p,'lease:T90');await get(()=>{pref.msg=3;apply();s.v.$feast='周五来吃饭呀，放心把嘴交给我。';enter({...s,v:{...s.v,$feast:s.v.$feast}})});
  await click('inbox','#play');await click('free','#sheet');
  const posted=async act=>{await click(act);await p.waitForFunction(()=>!freeLock)};
  const dish=({noodle:'葱油拌面',cake:'焦边年糕',bento:'叉烧'})[paths.T90.food];
  await posted('catchup');assert((await p.locator('#sidetalk').innerText()).includes(dish));await snap(p,name+'-news');
  await posted('recallMine');await snap(p,name+'-mine');
  assert.equal(await get(()=>s.free.at(-1).kind),'receipt');
  assert.equal(await get(()=>safeState(copyState()).free.length),2);
  await click('popBack');await click('close','#sheet');
  const test=await get(([v,dish])=>{
   const old=copyState();let full={...old,v};const h=playthrough(full),i=h.findIndex(x=>x.key==='prints');
   full.i=i;enter(full);return [s.free.length,threadRows().filter(x=>x.free).map(x=>x.txt).join(' ').includes(dish),byRoom('group').filter(x=>x.free&&x.ref).length];
  },[paths.T90,dish]);
  assert.deepEqual(test,[2,true,1]);
  await click('inbox','#play');await click('free','#sheet');await p.locator('#freetext').fill('我错过了什么？');await posted('freeSend');
  assert((await p.locator('#sidetalk').innerText()).includes(({hold:'留下掌镜',call:'靠窗那张玻璃',sit:'连拍'})[paths.T90.shutter]));await snap(p,name+'-fri');
  assert.deepEqual(errors,[]);console.log('progressive history and exact quote pass')
 }catch(e){console.log(e.stack.slice(0,580));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})()
