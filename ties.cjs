const {launch,create,paint,snap,paths,picks}=require('./look.cjs'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('fs'),c=require('./loadcore.cjs');
const [file='水位/index.html',dims='375x667',name='ties']=process.argv.slice(2);
const core=vm.runInNewContext(['data','story','deals','eve','affect','signal','channels','town','echoes','edition','script','ties'].map(i=>fs.readFileSync('水位/'+i+'.js','utf8')).join('\n')+'\nfunction lineText(x){return x.txt||""};({pairChoices,pairCues,livedTies,pairID,tieKey})');
const getEvents=core.livedTies,sets=new Set(c.links.map(([a,b])=>core.tieKey(a,b))),targets=new Set(),hit=new Set(),count=new Set(),chars=new Set();
assert.equal(sets.size,26);
for(const [a,b,target,text]of core.pairCues){
 assert.equal(c.codes.filter(x=>x.txt?.includes(b)&&x.scene===a).length,1,b);targets.add(text);assert(sets.has(core.pairID(target)))
}
for(const [key,[pair,items]]of Object.entries(core.pairChoices)){
 for(const answer of Object.keys(items))assert(c.options[key].opts.some(opt=>opt.id===answer),key);
 Object.values(items).forEach(s=>targets.add(s));assert(sets.has(core.pairID(pair)))
}
for(const result of new Set([...Object.values(paths),...Object.values(picks)])){
 let st={...c.fresh(),v:result};
 if(!result.route)continue;
 const t=c.playthrough(st),e=getEvents(t,t.length-1);
 for(const [key,list] of Object.entries(e)){
  assert(sets.has(key),key);chars.add(key);for(let entry of list){hit.add(entry.note);count.add(entry.note);assert(c.assets.has(entry.bg))}
 }
}
console.log({pairs:chars.size,notes:count.size,connections:targets.size,miss:[...targets].filter(s=>!hit.has(s))});
assert.equal(chars.size,sets.size);assert([...targets].every(s=>hit.has(s)));
for(const [ending,v]of Object.entries(paths)){
 if(!v.route)continue;
 const t=c.playthrough({...c.fresh(),v});let n=t.findIndex(x=>x.key==='route');
 const prev=getEvents(t,n),cut=getEvents(t.slice(0,n+1),n);assert.equal(JSON.stringify(prev),JSON.stringify(cut));
 assert(!JSON.stringify(prev).includes('正式结束了恋爱'));
 const m=getEvents(t,t.length-1);
 assert.equal(JSON.stringify(m).includes('给这段异地恋画上了句号'),ending==='P90');
 assert.equal(JSON.stringify(m).includes('正式结束了恋爱'),['Q90','X90'].includes(ending));
}
if(file==='text')process.exit(0);
(async()=>{
 const b=await launch(),errors=[];let p;
 try{
  p=await create(b,dims,file,errors);p.setDefaultTimeout(4600);
  const key=cmd=>p.locator('#sheet button[data-act="'+cmd+'"]:visible').first().click(),ev=func=>p.evaluate(func);
  assert.equal(await paint(p,'F03:Q90+ties+qbr~xj'),'ok');
  const old=await ev(()=>s.i);
  await snap(p,name+'-joe');
  assert(await ev(()=>sheet.innerText.includes('我喜欢李强')));
  await p.locator('.tiepage').first().click();
  assert(await ev(()=>!sheet.innerText.includes('我喜欢李强')&&sheet.innerText.includes('幸会')));
  await key('ties:xj~qbr~2');
  assert(await ev(()=>sheet.querySelector('.tiestory h3').textContent.startsWith('抖动的凶鸡')&&sheet.innerText.includes('幸会')));
  await key('person:qbr');await key('up');assert.equal(await ev(()=>s.i),old);
  await key('ties:lq');await key('ties:lq~bq');await snap(p,name+'-driver');await key('ties:all');
  assert.equal(await p.locator('.linkgrid .conn').count(),26);
  await key('ties:lq');await key('ties:hh');await key('ties:hh~lmp');await snap(p,name+'-flowers');await key('close');
  assert.equal(await ev(()=>s.i),old);
  await paint(p,'route:Q90+ties+qbr~xj');assert(!await ev(()=>sheet.innerText.includes('我喜欢李强')));
  await paint(p,'F03:B90+ties+qbr~xj');assert(!await ev(()=>sheet.innerText.includes('我喜欢李强')));
  const measure=await p.evaluate(()=>{
   let issues=[],visits=0;
   const check=(key,selector)=>{
    for(let node of sheet.querySelectorAll(selector)){
     const {clientWidth,scrollWidth}=node;
     if(scrollWidth>clientWidth+3)issues.push([key,node.className,scrollWidth-clientWidth]);
     if(node.classList.contains('tienode')||node.classList.contains('tiechip')){
      let b=node.getBoundingClientRect(),o=node.parentElement.getBoundingClientRect();if(b.left<o.left-4||b.right>o.right+3||b.top<o.top-3||b.bottom>o.bottom+3)issues.push([key,'invisible',node.className]);
     }
    }
   };
   for(let [u,w] of links){
    for(let key of [u+'~'+w,w+'~'+u]){
     openPanel('ties',key,true);visits++;check(key,'.paper,.tietop,.tiecenter,.tiemap,.tiestory,.tieinside,.tienode.focus,.tiechip.active,.tiequote,.tiebottom,.tiestory header')
    }
   }
   for(let w of [...ids,'jp']){
    openPanel('person',w,true);check(w,'.paper,.biography,.linktag,.rowbuttons')
   }
   return {visits,issues:issues.slice(0,8)}
  });
  console.log(JSON.stringify(measure));assert.deepEqual(measure.issues,[]);
  await paint(p,'stake');const deals=await ev(()=>{
    const at=s.i,tag=String(f.no),v=JSON.parse(JSON.stringify(s));v.deals=[];
    for(const w of requestIDs)for(let pick of [-1,1])v.deals.push({w,at,tag,pick});
    const t=playthrough(v),p=livedTies(t,at,v.deals);
    let signed=Object.values(p).flat().filter(x=>x.tag==='答应过的事').length;

    return [signed,at]
  });
  assert.equal(deals[0],11);
  let paid=await p.evaluate(path=>{
    let at=s.i,tag=String(f.no),v=fresh();v.v=path;v.deals=[];
    for(let w of requestIDs)for(let pick of [-1,0])v.deals.push({w,at,tag,pick});
    let t=playthrough(v);v.i=t.length-1;let x=livedTies(t,v.i,v.deals);
    let paid=Object.values(x).flat().filter(e=>e.tag==='说到做到');
    return [paid.length,paid.every(e=>e.quote?.length>0)]
  },paths.T90);
  assert.deepEqual(paid,[11,true]);console.log('paid',paid);
  await paint(p,'M05:T90+ties+lmp~bq');await snap(p,name+'-shortcut');
  assert.deepEqual(errors,[]);
 }catch(e){console.log(e.stack.slice(0,740));if(p)await snap(p,name+'-fail');process.exitCode=1}finally{await b.close()}
})();
