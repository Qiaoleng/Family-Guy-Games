const {launch,create,paint,snap,paths}=require('./look.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
const file=process.argv[2]||'水位/index.html',dims=process.argv[3]||'1366x768',name=process.argv[4]||'run',part=process.argv[5]||'all';
(async()=>{
 const browser=await launch(),errors=[],log=[];
 const out=(stage,v='')=>{let line=[stage,v];console.log(stage,JSON.stringify(v));log.push(line)};
 let page;
 try{
 page=await create(browser,dims,file,errors);page.setDefaultTimeout(3500);
 const get=fn=>page.evaluate(fn),loc=q=>page.locator(q),click=q=>loc(q).first().click(),key=q=>page.keyboard.press(q),pause=ms=>page.waitForTimeout(ms);
 const act=(k,root='#play')=>click(root+' button[data-act="'+k+'"]:visible'),check=(fn,ms=5500)=>page.waitForFunction(fn,null,{timeout:ms}),at=async tag=>{assert.equal(await paint(page,tag),'ok');await pause(150)};
 const snapIt=tag=>snap(page,name+'-'+tag,100);
 const scan=async()=>get(()=>({i:s?.i,key:f?.key,chapter:f?.ch.id,type:f?.type,reply:f?.lastPick?.answer,h:chatHold,m:mode,panel,boxmode}));
 const say=q=>act(q,'#lightbox'),inside=q=>act(q,'#sheet');
 if(['all','start'].includes(part)){
 await snapIt('title');
 await act('new');
 assert.equal((await scan()).chapter,'M00');
 for(let i=0;i<9;i++){
   if((await scan()).type==='chat')break;
   await click('.saybox');
 }
 await check(()=>f.type==='chat');
 const beginIndex=await get(()=>s.i);
 await check(()=>s.i>3,3300);
 assert.equal(beginIndex,3);
 await act('hold');let i=await get(()=>s.i);await pause(1780);assert.equal(await get(()=>s.i),i);
 await act('hold');await check(()=>f.type==='line',7400);
 await check(()=>!typing);
 await click('.saybox');assert.equal((await scan()).type,'card');await snapIt('morning-transition');
 await check(()=>f.ch.id==='M0e'&&f.type==='line',6900);
 async function drive(to,limit=70){for(let i=0;i<limit;i++){if(await get(to))return;let a=await scan();assert.notEqual(a.type,'choice','前方还有选项 '+a.key);await key('ArrowRight');await pause(62)}throw Error('走失')};
 await drive(()=>f.key==='calendar');await act('tick:0');await act('tick:3');await snapIt('calendar');
 await act('pick:m9');await drive(()=>f.key==='go_ts');
 assert.equal(await get(()=>f.v.book_qbr),'n');await act('pick:show');
 await drive(()=>f.key==='go_xcx');assert.equal(await get(()=>f.v.go_ts),'show');await act('pick:cancel');
 await drive(()=>f.ch.id==='M01'&&f.type==='card');await snapIt('weekend');await check(()=>f.room==='group',7000);
 let msg=await get(()=>s.i);
 await act('menu');await pause(2100);assert.equal(await get(()=>s.i),msg);await key('Escape');
 await page.waitForFunction(m=>s.i>m,msg,{timeout:4500});
 await check(()=>f.who==='xq'||f.who==='xj',12000);
 await snapIt('autochat');
 const msgData=await get(()=>({audio:Object.entries(sounds).map(([k,v])=>[k,v.readyState,v.duration,v.paused]),sfx:Object.keys(notes).length,stack:document.querySelectorAll('.msgs .row').length,step:s.i}));
 assert(msgData.sfx>=1);assert(msgData.audio.some(x=>x[1]>=2));out('auto receipt / pause / sound',msgData);
 await check(()=>f.key==='morn',22000);
 await snapIt('morn');
 await loc('#compose').fill('碳水去吗？她去我也去');
 await check(()=>matched==='flirt');await act('sendTyped');
 await check(()=>f.echo);assert.equal(await get(()=>f.txt),'碳水去吗？她去我也去');
 await check(()=>f.who==='lmp');await snapIt('typed');
 assert((await get(()=>f.txt)).includes('截图'));
 await act('back');await act('back');
 assert.equal((await scan()).key,'morn');
 await act('pick:joke');await check(()=>!f.echo);
 const pathA=await get(()=>[f.who,f.txt]);assert.notEqual(pathA[0],'lmp');
 out('different live replies',pathA);await act('hold');
 }
 if(['all','group'].includes(part)){
 await at('morn');
 await get(()=>{pref.msg=3;apply()});
 await loc('.wx.live .msgs .row[data-who="xcx"] .bubble').last().click();
 await check(()=>boxmode==='aside');
 assert((await loc('#draftquote').innerText()).includes('小程序'));
 await loc('#freetext').fill('你喜欢我吗？');await say('freeSend');await check(()=>!freeLock);
 await snapIt('quote');
 assert((await loc('#sidetalk').innerText()).includes('主语'));
 await say('tool:pat');await snapIt('contacts');
 await say('pat:bq');await check(()=>!freeLock);assert((await loc('#sidetalk').innerText()).includes('副驾驶'));
 await say('tool:at');await say('call:ts');await get(()=>{let i=$('freetext');i.focus();i.setSelectionRange(i.value.length,i.value.length)});await page.keyboard.insertText('一起去吃饭吗？');await key('Enter');
 await check(()=>s.free.length===3&&!freeLock);assert((await loc('#sidetalk').innerText()).includes('等位'));
 await snapIt('pats');assert.equal(await get(()=>lib.echoes.length),3);
 for(let i=0;i<2;i++){
  await loc('#freetext').fill('三缺一还打麻将吗');await key('Enter');await check(()=>!freeLock)
 }
 assert.deepEqual(await get(()=>s.free.slice(-2).map(e=>e.reply)),[0,1]);
 await loc('#freetext').fill('<b id="oops">魔法</b>');await say('freeSend');await check(()=>!freeLock);
 assert.equal(await loc('#oops').count(),0);
 await say('fSticker');await check(()=>!freeLock);
 await say('popBack');await check(()=>!boxmode);assert.equal((await scan()).key,'morn');
 assert.equal(await get(()=>s.free.length),7);
 await act('inbox');await inside('thread:group@lq');await snapIt('record');
 assert((await loc('#sheet .msgs').innerText()).includes('三缺一还打麻将吗'));
 assert.equal(await loc('#sheet .msgs .quote').count(),1);
 await key('Escape');await key('Escape');
 await act('pick:play');await act('hold');await act('save');await inside('saveAt:2');
 if((await scan()).panel!=='save')await act('save');
 let request=page.waitForEvent('download');await inside('export');let download=await request;
 const path=await download.path(),source=JSON.parse(fs.readFileSync(path));
 assert.equal(source.slots['2'].state.free.length,7);
 const slotFrame=source.slots['2'].state.i;
 await page.reload();await act('resume');await act('hold');assert.equal(await get(()=>s.free.length),7);
 await act('back');await act('load');
 await loc('#restore').setInputFiles({name:'test.txt',mimeType:'application/json',buffer:Buffer.from('{"format":"no"}')});
 await check(()=>$('toast').textContent.includes('不完整'));assert.equal((await scan()).key,'morn');
 await loc('#restore').setInputFiles({name:'game.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(source))});
 await check(()=>boxmode==='confirm');await say('confirm');await check(()=>mode==='title');
 await act('resume');assert.equal(await get(()=>s.i),slotFrame);
 await act('hold');assert.equal(await get(()=>s.free.length),7);
 assert.equal(await get(()=>lib.echoes.length),3);
 out('group quote, ping, alternate, backup, restore',await scan());
 await at('stake');await act('vote:heart');await snapIt('vote');await act('sendVote');assert.equal((await scan()).reply,'heart');
 await at('waitcar');await loc('#compose').fill('我马上下楼');assert.equal(await get(()=>matched),'go');
 await loc('#compose').fill('你先走，别等我');assert.equal(await get(()=>matched),'tell');
 await at('F02');await act('inbox');await inside('free');await say('tool:pat');await say('pat:mg');await check(()=>!freeLock);
 const m=await get(()=>{let x=byRoom('group').at(-1);return [x.ch.time,f.ch.time,x.who]});
 assert.equal(m[0],m[1]);await key('Escape');await key('Escape');await act('log');await loc('#logsearch').fill('春水间');
 assert((await loc('#logrows').innerText()).includes('春水间'));await snapIt('search');
 out('vote, typing, current timeline, history',m);
 }

 if(['all','touch'].includes(part)){
 const targets={season:['T90','green'],twins:['B90','blue'],wordP:['P90','half'],pauseX:['X90','felt'],focusQ:['Q90','eyes'],scrubL:['L90','read']};
 for(const [k,[r,o]] of Object.entries(targets)){
   await at(k+':'+r);let j=await get(()=>s.i);
   if(k==='scrubL'){
    const b=await loc('#reach').boundingBox();
    const dx=x=>b.x+x*b.width,y=b.y+b.height*.46;
    await page.mouse.move(dx(.39),y);await page.mouse.down();
    for(let i=0;i<4;i++)await page.mouse.move(dx(i%2?.39:.64),y,{steps:10});
    await page.mouse.up();await check(()=>hand.done===100);
   }else if(k==='focusQ'){
    const b=await loc('#fogLevel').boundingBox();
    await page.mouse.click(b.x+b.width*.95,b.y+b.height/2);assert.equal(await get(()=>hand.id),'eyes')
   }else await act('point:'+o);
   await snapIt(k);await act('pick:'+o);
   assert.equal(await get(()=>s.i),j+1);assert.equal(await get(()=>f.lastPick?.answer),o)
 }
 await at('quietX:X90');const tic=Date.now();await act('listen');await pause(1280);await act('rel');await pause(900);await key('Escape');await check(()=>f.lastPick?.answer==='listen',8500);assert(Date.now()-tic>7750);
 await at('heat');let knob=loc('#fire');await knob.focus();await key('End');await act('flip');assert.equal(await get(()=>f.lastPick?.answer),'burn');
 await at('discard=white');await act('pick:white');assert.equal(await get(()=>f.lastPick?.answer),'white');
 await at('scan');await act('inspect:pack');await act('pick:pack');assert.equal(await get(()=>f.lastPick?.answer),'pack');
 await at('bug:X90');await act('inspect:fruit');await act('pick:fruit');assert.equal(await get(()=>f.lastPick?.answer),'fruit');
 await at('M03');await act('menu');await inside('extra');await snapIt('extra');
 out('physical gestures, silence, mahjong, photos, heat','pass')
 }
 assert.equal(errors.length,0);
 out('complete',dims+' / '+file);
 }catch(e){
  console.log('FAILED',e.stack.slice(0,1300));
  if(page){console.log(await page.evaluate(()=>[mode,s?.i,f?.type,f?.ch.id,f?.key,panel,boxmode,$('toast').textContent]).catch(()=>''));await snap(page,'bad-'+name,50)}
  process.exitCode=1
 }finally{
  fs.writeFileSync('校验/'+name+'-qa.json',JSON.stringify({errors,log},null,2));await browser.close()
 }
})()
