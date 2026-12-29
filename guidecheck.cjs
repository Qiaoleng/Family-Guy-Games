const {launch,create,snap}=require('./look.cjs'),assert=require('node:assert/strict');
(async()=>{
 const b=await launch();let errors=[];
 try{
  for(let dim of ['1440x900','375x667','320x568','768x1024']){
   const p=await create(b,dim,process.argv[2]||'发行_3.0/试玩导览.html',errors);
   p.setDefaultTimeout(5500);await p.emulateMedia({reducedMotion:'reduce'});
   await p.evaluate(async()=>{await Promise.all([...document.querySelectorAll('.frame img')].map(el=>{el.loading='eager';return el.decode()}))});
   await snap(p,'handbook-'+dim);
   const stats=await p.evaluate(()=>{
    const containers=[...document.querySelectorAll('.intro,.row,.rail,header,.buttons,footer,.demo,.copy,.tableShots,.choices')];
    let spill=containers.filter(i=>i.scrollWidth>i.clientWidth+3).map(i=>i.className),tally=0,bad=[];
    document.querySelectorAll('.demo').forEach(node=>{
     node.querySelectorAll('.pick').forEach((b,i)=>{
      b.click();tally++;
      const active=Array.from(node.querySelectorAll('.frame')).findIndex(x=>!x.hidden);
      const words=Array.from(node.querySelectorAll('.note')).findIndex(x=>!x.hidden);
      if(i!==active||i!==words||node.scrollWidth>node.clientWidth+3||!node.querySelectorAll('.frame')[i].getBoundingClientRect().height)bad.push([node.id,i]);
     })
    });
    return {spill,tally,bad,wide:document.documentElement.scrollWidth-innerWidth}
   });
   console.log(dim,JSON.stringify(stats));assert.equal(stats.wide,0);assert(!stats.spill.length&&!stats.bad.length);
   await p.locator('#hitch .pick').nth(1).click();await p.locator('#hitch').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));
   await snap(p,'handbook-hitch-'+dim);
   await p.locator('#hitch .frame:visible').click();
   assert(await p.locator('dialog[open]').isVisible());await p.keyboard.press('Escape');assert.equal(await p.locator('dialog').isVisible(),false);
   if(dim==='375x667'||dim==='1440x900'){
    await p.locator('a.action').first().click();
    await p.waitForFunction(()=>typeof mode!=='undefined'&&mode==='title'&&document.querySelector('.backdrop')?.naturalWidth>0);
    console.log(dim,'played',await p.title());
   }
   await p.close()
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.log(e.stack.slice(0,636));process.exitCode=1});
