const {launch,create,paint,snap}=require('./look.cjs'),assert=require('assert/strict');
(async()=>{
 const b=await launch(),err=[];
 try{
  for(const [name,dim,src,tags] of [['desk','1440x810','发行_3.0/水位3.0.html',['title','morn','M2a','M4b','M4c','M05','M03/lmp','M03+rel','M05+ties+lmp~bq','mah','wordP:P90','twins:B90','route','roam0','go_ts=show','food=noodle+advanced+2','M03+trail','M03+pocket','M03+inbox']],['phone','393x852','水位/index.html',['morn','M05+ties+lmp~bq','M03+rel','route','M03/lmp','M2a', 'M03+trail','M03+pocket','M03+inbox']]]){
   let p=await create(b,dim,src,err);p.setDefaultTimeout(5500);
   for(let tag of tags){
    const file='scan'+name+'-'+tag.replace(/[+\/:=~]/g,'-');
    if(tag!=='title')assert.equal(await paint(p,tag),'ok');
    await p.waitForFunction(()=>scene.lastElementChild&&scene.lastElementChild.querySelector('.backdrop')?.naturalWidth>0);
    if(tag==='title')console.log('title ready',await p.evaluate(()=>performance.now()));
    await p.waitForFunction(()=>[...document.querySelectorAll('#scene img,#play img,#sheet img')].filter(i=>i.loading!=='lazy').every(i=>i.complete&&i.naturalWidth>0));
    await p.waitForFunction(()=>!$('toast').classList.contains('on'));
    await snap(p,file,tag==='title'?1450:360);
    console.log(file,await p.evaluate(()=>[f?.ch.id,scene.lastElementChild.dataset.frame]));
   }
   await p.close()
  }
  assert.deepEqual(err,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,500));process.exitCode=1});
