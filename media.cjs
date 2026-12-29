'use strict';
const {launch,create,paint,snap,paths}=require('./look.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
const [one='发行_3.0/水位3.0.html',zip='校验/解压验收/水位/index.html',name='media']=process.argv.slice(2);
const manifest=require('./检查/发行白名单.json');
const media=Object.keys(manifest).filter(x=>/^(?:a|av|s)\//.test(x));
async function validate(p){
 return await p.evaluate(async media=>{
  const bad=[],sounds={},inline=typeof mediaBlob==='function';
  let count=0,px=0,avatars=0;
  async function verify(path){
   const ref=inline?mediaBlob(path):path;
   try{
    if(path.startsWith('s/')){
     const a=new Audio();a.preload='auto';
     await new Promise((resolve,reject)=>{
      const guard=setTimeout(()=>reject('load-time'),6000);
      a.onerror=()=>{clearTimeout(guard);reject('media')};
      a.onloadeddata=()=>{clearTimeout(guard);resolve()};
      a.src=ref
     });
     if(!Number.isFinite(a.duration)||a.duration<=0||a.readyState<2)throw Error('empty track');
     sounds[path.split('/')[1].slice(0,-4)]=Number(a.duration.toFixed(3));return
    }
    const image=new Image();image.src=ref;await image.decode();
    const {naturalWidth:w,naturalHeight:h}=image;if(w<12||h<12)throw Error('empty picture');
    if(path.startsWith('av/')){
     avatars++;if(url('av_'+path.slice(3,-4))!==ref)throw Error('avatar routing')
    }
    count++;px+=w*h
   }catch(e){bad.push([path,String(e)])}
  }
  for(let i=0;i<media.length;i+=4)await Promise.all(media.slice(i,i+4).map(verify));
  const outside=performance.getEntriesByType('resource').filter(k=>/^https?:/.test(k.name)).length;
  return {inline,count,avatars,px,sounds,bad,outside}
 },media)
}
async function restore(p,pack){
 await p.locator('#play [data-act=load]').click();
 await p.locator('#restore').setInputFiles({name:'private.json',mimeType:'application/json',buffer:pack});
 await p.waitForFunction(()=>boxmode==='confirm');
 await p.locator('#lightbox [data-act=confirm]').click();
 await p.locator('#play [data-act=resume]').click()
}
async function snapshot(p){
 await p.locator('#play [data-act=save]').click();
 const task=p.waitForEvent('download');await p.locator('#sheet [data-act=export]').click();const out=await task;
 return fs.readFileSync(await out.path())
}
(async()=>{
 const browser=await launch(),errors=[],total=[],sequence=[],external=[];
 let page,saved;
 try{
 for(let [k,src] of [one,zip,one].entries()){
  page=await create(browser,'1280x830',src,errors);
  page.setDefaultTimeout(8500);
  page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url().slice(0,24))});
  if(k<2){
   const proof=await validate(page);total.push(proof);console.log(JSON.stringify(proof));
   assert(!proof.bad.length&&!proof.outside);assert.equal(proof.inline,!k);assert.equal(proof.avatars,12);assert.equal(proof.count+Object.keys(proof.sounds).length,media.length)
  }
  if(!k){
   assert.equal(await paint(page,'stake:P90'),'ok');
   await page.evaluate(v=>{
    const at=s.i,tag=String(f.no);
    const deals=requestIDs.flatMap((w,i)=>[-1,i%2].map(pick=>({w,at,tag,pick})));
    const free=[{kind:'quiz',at,tag,topic:0,text:quizChoice(0,2),w:'',sticker:false,reply:2}];
    const wall=[{id:'rice',kind:'like',at,tag,pick:1}];
    const state={...fresh(),v:{...v,$morn:'留个位置。我今天肯定来'},deals,free,wall};
    const tr=playthrough(state);state.i=tr.findIndex(x=>x.key==='prints');enter(state);
    if(!s.wall.length){const id=postList()[0];storeReaction(id,'like',1)}
    checkpoint('5')
   },paths.P90)
  }else await restore(page,saved);
  const span=await page.evaluate(()=>({pos:s.i,decision:f.key,custom:s.v.$morn,deals:s.deals.length,delivered:trail.slice(0,s.i+1).filter(x=>x.delivery).length,quiz:quizHistory().answered,likes:s.wall.length,slot:saved('5').frame.key,route:f.v.route}));
  sequence.push(span);console.log('Save',k,JSON.stringify(span));
  assert.equal(span.decision,'prints');assert.equal(span.route,'P');assert.equal(span.deals,22);assert.equal(span.delivered,11);assert.equal(span.quiz,1);assert.equal(span.likes,1);assert.equal(span.slot,'prints');
  assert.deepEqual(sequence[0],span);
  if(k<2)saved=await snapshot(page);
  await page.context().close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.equal(total[0].px,total[1].px);assert.deepEqual(total[0].sounds,total[1].sounds);
 fs.writeFileSync('校验/'+name+'.json',JSON.stringify({total,sequence,errors,external},null,2));console.log('Media and migration OK')
 }catch(e){console.log(e.stack.slice(0,580));process.exitCode=1}
 finally{await browser.close()}
})();
