const {launch,create,paths,picks,snap}=require('./look.cjs'),assert=require('node:assert/strict'),fs=require('fs');
async function story(page,ending,plan,scan=false){
 return await page.evaluate(async({ending,plan,scan})=>{
  const extra=ending.startsWith('H'),root=extra?ending:'M00',v=plan||{},targets=playthrough({...fresh(root),v});
  let mistakes=[],len=0,decisions=0,messages=0,last='',lastChoice='',images=new Set(), missing=[], keys=new Set();
  const check=x=>{if(!x)throw Error('Blocked at '+s?.i+' '+f?.ch.id+' '+(f?.key||f?.type)+' after '+lastChoice)};
  const tap=a=>{const el=play.querySelector('[data-act="'+a+'"]');if(!el||el.disabled){console.log('not found '+a);check(false)}el.click()};
  let tags = new Set();
  function layout(){
   let p=stage.getBoundingClientRect();
   for(let sel of ['.saybox','.tactile','.decision','.investigate','.skillet','.moments','.mjplay','.wx.live','.cardinner','.postscript','.hud button','.crumb','.speaker','.text','.wxside','button.msgopt']){
    for(let el of play.querySelectorAll(sel)){
     let r=el.getBoundingClientRect();
     if(!el.clientHeight)continue;
     if(r.top<p.top-1||r.bottom>p.bottom+2||r.left<p.left-1||r.right>p.right+2||el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2&&!['.wx.live','.moments'].includes(sel)){
     let k=sel+(f.key||f.ch.id);if(!tags.has(k)){
      tags.add(k);mistakes.push([s.i,f.key||f.ch.id,sel,...[r.x,r.y,r.width,r.height,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight].map(Math.round)])
     }}
    }
   }
   let h=play.querySelector('.mjplay')?.getBoundingClientRect(),dt=play.querySelector('.decision')?.getBoundingClientRect();
   if(h&&dt&&h.bottom>dt.top+2)mistakes.push([s.i,f.key,'mahjong covers '+Math.round(h.bottom-dt.top)]);
   let el=play.querySelector('.wx.live .msgs');if(el&&el.scrollHeight-el.clientHeight-el.scrollTop>3)mistakes.push([s.i,f.ch.id,'chat scrolled away']);
   if(dt&&dt.bottom>play.querySelector('.reader').getBoundingClientRect().top+1)mistakes.push([s.i,f.key,'reader collision']);
   if(el&&f.type==='choice'&&el.clientHeight<100)mistakes.push([s.i,f.key,'chat squashed to '+el.clientHeight]);
  }
  pref.calm=true;pref.speed=0;pref.msg=3;pref.sound=false;pref.hints=!!scan;pref.text=scan?31:26;apply();
  enter(fresh(root,v.plus==='y',v.seed||0,v.angle));
  while(f&&mode!=='end'&&len<1300){
   clearTimeout(timers.step);
   let current=f,i=s.i;len++;
   if(!extra&&targets[i]?.no!==f.no)throw Error('diverged '+i+' '+f.no+' desired '+targets[i].no+' '+f.ch.id);
   if(scan)layout();
   if(f.type==='chat')messages++;
   if(f.bg!==last||f.type==='choice'||f.type==='chat'||f.type==='card'){
    for(let el of stage.querySelectorAll('img[src]'))if(el.src)images.add(el.src);
    last=f.bg
   }
   if(f.type==='choice'){
    decisions++;
    let id=v[f.key]||f.opts[0].id;
    keys.add(f.key+'='+id);
    lastChoice=f.key+' '+id;
    if(f.key==='calendar')for(let slot=0;slot<4;slot++){if(Number(id.slice(1))&(1<<slot))tap('tick:'+slot)}
    if(touches[f.key]){
      if(f.key==='scrubL'&&id==='read')for(let j=0;j<4;j++)tap('wipe');
      else tap('point:'+id)
    }
    if(photoActs[f.key])tap('inspect:'+id);
    if(f.key.startsWith('roam')&&id!=='rest'){tap('wander:'+id);tap('walkgo')}else if(f.key==='stake'){tap('vote:'+id);tap('sendVote')}else if(f.key==='heat'&&id!=='help'){
      let t=document.getElementById('fire');t.value=({gold:7,soft:2,burn:9})[id];t.dispatchEvent(new Event('input',{bubbles:true}));tap('flip')
    }else if(f.key==='quietX'&&id==='listen'){
     tap('listen');check(document.querySelector('.option.waiting'));clearInterval(timers.breath);pick('listen')
    }else tap('pick:'+id);
   }else if(f.room==='jp')tap('next');
   else if(f.type==='line')play.querySelector('.saybox').click();
   else tap('next');
   if(s.i!==i+1)check(false);
   if(i%65===0)await new Promise(resolve=>setTimeout(resolve,5));
  }
  if(scan)layout();
  if(!f||mode!=='end'||(!extra&&f.ch.id!==ending)||!reach(ending)||document.getElementById('play').innerText.includes('undefined'))throw Error('ending '+f?.ch.id+' instead of '+ending);
  const result={ending,len,decisions,messages,keys:keys.size,ms:mistakes,imgs:images.size,awards:lib.awards.length,all:completed(),sfx:Object.keys(notes).length,cgs:Object.keys(lib.cg).length,storage};
  const data=JSON.parse(JSON.stringify({format:'shuiwei.3',pref,lib,slots:Object.fromEntries(safeSlots.map(k=>[k,read('slot.'+k)]))}));
  const testClean=cleanBundle(data);
  if(Object.keys(lib.ends).length!==Object.keys(testClean.lib.ends).length)throw Error('lost ending after import');
  return result;
 },{ending,plan,scan})
}
module.exports={story};
if(require.main===module)(async()=>{
 const browser=await launch(),errors=[],report=[],dest=process.argv[2]||'水位/index.html',dims=process.argv[3]||'1376x820',list=process.argv[4]||'all',scan=process.argv[5]==='scan',name=process.argv[6]||'main';
 try{
  const page=await create(browser,dims,dest,errors);
  for(let k of list==='all'?Object.keys(paths).concat(Array.from({length:12},(_,i)=>'H'+String(i+1).padStart(2,'0'))):list.split(' ')){
   const t=await story(page,k,paths[k],scan);report.push(t);console.log(k,t.len,t.decisions,t.ms.length,t.cgs,t.awards,t.storage);
  }
  // 按本轮尚未点亮的相册和章节，补走真实路线；不直接写入解锁标记。
  if(list==='all'){
   const need=await page.evaluate(()=>[...albumKeys.filter(k=>!lib.cg[k]),...Object.keys(chapters).filter(k=>!lib.notes[k])]);
   const remaining=new Set(need);
   if(remaining.has('H9b')){
    const t=await story(page,'H09',{angle:'lie',ticketB:'trash'},scan);
    report.push(t);remaining.delete('H9b')
   }
   const c=require('./loadcore.cjs'),candidates=[];
   for(let [choice,plan] of Object.entries(picks)){
    const tr=c.playthrough({...c.fresh(),v:plan});
    if(tr.at(-1).type!=='end')continue;
    const seen=new Set();
    for(const r of tr){
     if(remaining.has(r.ch.id))seen.add(r.ch.id);
     if(r.type!=='card'&&remaining.has(r.bg))seen.add(r.bg)
    }
    if(seen.size)candidates.push({choice,ending:tr.at(-1).ch.id,plan,seen})
   }
   while(remaining.size){
    const score=o=>[...o.seen].filter(v=>remaining.has(v)).length;
    candidates.sort((a,b)=>score(b)-score(a));
    assert(candidates.length&&score(candidates[0]),'没有找到路径 '+[...remaining].join(' '));
    const {choice,ending,plan,seen}=candidates.shift();
    const t=await story(page,ending,plan,scan);report.push({...t,choice});
    console.log('补走',choice,ending,t.ms.length,Array.from(seen).join(','));
    for(let v of seen)remaining.delete(v)
   }
  }
  const result=await page.evaluate(()=>({known:Object.keys(lib.cg).length,locked:albumKeys.filter(k=>!lib.cg[k]),badges:awards.filter(k=>!lib.awards.includes(k)),missing:allEnds.filter(k=>!reach(k)),unlocked:Object.keys(sideFor).filter(unlock),bytes:JSON.stringify(lib).length,shots:lib.seen.length,read:lib.read.length,visited:lib.answers.length,usage:Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage[k].length]))}));
  fs.writeFileSync('校验/tour-'+name+'.json',JSON.stringify({report,result,errors},null,2));console.log('miss',result.locked,'awards',result.badges,'slots',result.bytes,'scenes',result.shots,'err',errors.length);assert.equal(errors.length,0);
  if(list==='all'){
   assert.deepEqual(result.locked,[]);assert.deepEqual(result.badges,[]);assert.deepEqual(result.missing,[]);
   assert.equal(result.shots,Object.keys(require('./loadcore.cjs').chapters).length);
   assert(report.every(t=>t.storage&&!t.ms.length),'界面或存档异常')
  }
 }finally{await browser.close()}
})().catch(e=>{console.log(e.stack);process.exitCode=1})
