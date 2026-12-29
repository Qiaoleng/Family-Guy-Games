const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict');
const [file='水位/index.html',dims='375x667',name='busy']=process.argv.slice(2);
(async()=>{
 const browser=await launch(),errors=[];let p;
 try{
  p=await create(browser,dims,file,errors);p.setDefaultTimeout(6700);
  let info=await p.evaluate(v=>{
   const st=fresh();st.v={...st.v,...v,$feast:'周五来吧 <b id="forbidden">我请</b>'};const t=playthrough(st);
   st.i=t.findIndex(x=>x.key==='stake');enter(st);
   const sample={at:s.i,tag:String(f.no),w:'',topic:0,reply:0,sticker:false};
   const t0=performance.now();
   for(let k=0;k<12;k++){
    const r=scraps[k],reply=r.who.indexOf(r.author);
    logAside({...sample,kind:'quiz',topic:k,reply,text:quizChoice(k,reply)})
   }
   for(const id of postList())logAside({...sample,kind:'share',from:id,text:posts[id].replies[0][0],w:posts[id].w});
   logAside({...sample,kind:'pat',text:'',w:'ts'});
   for(let k=1;k<=245;k++)logAside({...sample,kind:'talk',topic:1,text:'自由消息 #'+k});
   logAside({...sample,kind:'receipt',text:'我上回在群里怎么说的？'});
   let bundle=cleanBundle(JSON.parse(JSON.stringify({format:'shuiwei.3',pref,lib,slots:{auto:read('slot.auto')}})));
   const loaded=bundle.slots.auto.state;enter(loaded);
   const begin=performance.now();let rows=byRoom('group');openPanel('inbox');doAct('free');
   return {total:s.free.length,normal:s.free.filter(x=>x.kind==='talk').length,first:s.free.find(x=>x.kind==='talk').text,shares:postList().length,shared:postList().every(shared),deals:s.deals.length,quiz:quizHistory(),
   history:rows.length,ref:rows.at(-2).ref,tag:!!document.getElementById('forbidden'),actual:s.v.$feast,delay:Math.round(performance.now()-begin),elapsed:Math.round(begin-t0),size:JSON.stringify(bundle).length}
  },paths.P90);
  console.log(JSON.stringify(info));
  assert(info.shares&&info.shared&&info.total===212+info.shares);assert.equal(info.normal,199);assert.equal(info.first,'自由消息 #47');assert.equal(info.quiz.score,12);assert.equal(info.deals,1);assert(info.ref.includes(info.actual));assert(!info.tag);
  await snap(p,name+'-last');
  await p.reload();await p.locator('#play button[data-act="resume"]:visible').first().click();
  const replay=await p.evaluate(()=>{
   let a=quizHistory(),at=s.i,tag=String(f.no);
   logAside({kind:'quiz',at,tag,w:'',topic:0,reply:0,text:quizChoice(0,0),sticker:false});
   let next=quizHistory();const back=safeState(copyState(at-1));let b=JSON.parse(JSON.stringify(s));b.free.push({tag:"random",text:'错误',kind:'talk',at,reply:0});
   return [a.score,a.answered,next.answered,s.free.length,back.free.length,back.deals.length,safeState(b).free.length]
  });
  console.log('after reload, 2nd round, rewind',replay.join('/'));assert.deepEqual(replay,[12,12,1,info.total,0,0,info.total]);assert.deepEqual(errors,[]);
 }catch(e){console.log(e.stack.slice(0,960));if(p)await snap(p,name+'-fail');process.exitCode=1}
 finally{await browser.close()}
})();
