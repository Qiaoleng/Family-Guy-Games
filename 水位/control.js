'use strict';
// Only replay plans and locally entered text go into a save. Rendered HTML and artwork are never imported.
function backup(){
 saveLib(true);
 const bundle={format:'shuiwei.3',pref,lib:archivePages(lib),slots:{}};
 for(const k of safeSlots){const p=read('slot.'+k);if(p?.state&&valid(p.state))bundle.slots[k]=p}
 const blob=new Blob([JSON.stringify(bundle)],{type:'application/json;charset=utf-8'}),href=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=href;a.download='水位3_进度_'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),6000);hint('备份含本机输入的文字，请自己保留')
}
function safeState(v){
 if(!valid(v))throw Error('进度无效');
 const journey=playthrough(v),frame=journey[v.i];
 const result={ver:3,root:v.root,i:v.i,v:compactPlan(frame.v)};
 result.signals=readSignalList(v,journey);result.deals=safeDeals(v,journey);result.free=safeFree(v,journey);result.wall=safeWall(v,journey);
 return result
}
function cleanBundle(x){
 if(x?.format!=='shuiwei.3'||!x.pref||!x.lib||!x.slots)throw Error('格式不符');
 x={...x,lib:openPages(x.lib)};
 const l=empty(),p={...defaults},slots={};
 const allowed={speed:[0,14,22,41],msg:speeds,auto:[.75,1,1.5,2]};
 for(const [k,d] of Object.entries(p)){
  const t=x.pref[k];
  if(typeof t!==typeof d)continue;
  if(allowed[k]){if(allowed[k].includes(t))p[k]=t}
  else if(typeof d==='boolean')p[k]=t;
  else if(Number.isFinite(t))p[k]=clamp(Math.round(t),k==='text'?21:0,k==='text'?31:100)
 }
 const good=Object.values(options).flatMap(y=>y.opts.map(o=>y.key+'.'+o.id));
 const list=(a,b)=>Array.isArray(a)?unique(a.filter(n=>b(n))):[];
 l.seen=list(x.lib.seen,k=>typeof k==='string'&&own(chapters,k));
 l.answers=list(x.lib.answers,k=>good.includes(k));l.awards=list(x.lib.awards,k=>awards.includes(k));
 l.read=list(x.lib.read,n=>Number.isInteger(n)&&n>=0&&n<codes.length||typeof n==='string'&&n.startsWith('echo.')&&good.includes(n.slice(5)));
 l.echoes=list(x.lib.echoes,k=>ids.includes(k)&&k!=='lq');
 l.viewed=list(x.lib.viewed,k=>typeof k==='string'&&own(posts,k));
 l.food=list(x.lib.food,k=>own(photoRef.food,k));
 for(const k of ids)if(Number.isInteger(x.lib.best?.[k]))l.best[k]=clamp(x.lib.best[k],0,100);
 for(const [name,allowed] of [['notes',Object.keys(chapters)],['ends',allEnds.concat(Object.keys(sideFor))],['cg',albumKeys]]){
  for(const id of allowed){
   const value=x.lib[name]?.[id];if(!value)continue;
   const state=safeState(value),at=playthrough(state)[state.i];
   if(name==='notes'?at.ch.id!==id:name==='ends'?at.type!=='end'||(state.root==='M00'?at.ch.id:state.root)!==id:at.bg!==id)throw Error('篇章不符');
   delete state.free;delete state.wall;l[name][id]=state
  }
 }
 for(const [root,[,angles]] of Object.entries(backStages))if(angles.includes(x.lib.views?.[root]))l.views[root]=x.lib.views[root];
 for(const key of Object.keys(options)){
  const value=x.lib.forks?.[key];if(!value)continue;
  const state=safeState(value),point=playthrough(state)[state.i];
  if(point.type!=='choice'||point.key!==key)throw Error('分歧点不对应');
  delete state.free;delete state.wall;l.forks[key]=state
 }
 for(const key of underIDs){
  const value=x.lib.possibilities?.[key];if(!value)continue;
  const state=safeState(value),point=playthrough(state)[state.i];
  if(point?.key!=='detour'||!point.opts.some(t=>t.id===key))throw Error('暗潮条件不对应');
  delete state.free;delete state.wall;l.possibilities[key]=state
 }
 for(const k of safeSlots)if(x.slots[k]){
  const st=safeState(x.slots[k].state);
  if(k==='branch'&&playthrough(st)[st.i]?.key!=='route'||['feast','auto'].includes(k)&&st.root!=='M00'||k==='short'&&st.root==='M00')throw Error('存档位置不符');
  slots[k]={date:String(x.slots[k].date||'').slice(0,28),state:st}
 }
 return {pref:p,lib:l,slots}
}
async function importSave(file){
 if(!file)return;
 try{
  if(file.size>16000000)throw Error('太大');
  let ok=cleanBundle(JSON.parse(await file.text()));
  confirmIt('导入这个备份吗？','已核对 '+Object.keys(ok.slots).length+' 个存档，'+Object.keys(ok.lib.ends).length+' 个结局或短篇。将替换这台设备的 3.0 进度和设置，建议先导出当前进度。','确认导入',()=>{
   clearTimeout(timers.storage);lib=ok.lib;pref=ok.pref;
   for(let k of safeSlots)put('slot.'+k,ok.slots[k]||null);
   saveLib(true);apply();home();hint(storage?'进度已恢复':'已恢复至当前页面，请保留备份文件')
  })
 }catch{hint('备份不完整或版本不同，原进度未改动。',3000)}
}
$('restore').addEventListener('change',e=>{const file=e.target.files[0];e.target.value='';importSave(file)});
function recall(k,silent=false){
 const p=saved(k);if(!p||p.bad){hint('这里还没有可用的存档');return}
 if(silent)enter(p.state);else askRecall(p.state,'读取「'+slotLabel(k)+'」？')
}
function startNew(){
 const go=()=>enter(fresh('M00',won(),Math.trunc(Math.random()*10000000)));
 if(saved('auto'))confirmIt('再过一遍这个星期？','会更新主线自动档，保留编号存档和回忆册。周二分线和周五归队档会在再次到达时更新。','开始',go);
 else go()
}
function saveAt(k,only=false){
 if(!s||!['quick',...safeSlots.slice(6)].includes(k))return;
 const go=()=>{checkpoint(k);hint(storage?'已保存至 '+slotLabel(k):'本页临时保存，请导出备份。');if(panel==='save')refreshPanel();else if(only)dismiss(true)};
 if(!only&&saved(k))confirmIt('覆盖「'+slotLabel(k)+'」？','这个位置原有的进度会被替换。','保存',go);
 else go()
}
function escape(){
 if(boxmode){closePop();return}
 if(panel){panelUp();return}
 if(hidden){toggleUI();return}
 if(mode==='play'&&autoplay){stop();schedule();return}
 if(mode==='play')openPanel('menu')
}
function showScreen(){
 try{
   if(document.fullscreenElement)document.exitFullscreen().catch(()=>hint('请用浏览器关闭全屏'));
   else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>hint('当前窗口不支持全屏'));
   else hint('可用浏览器自身的全屏显示')
 }catch{hint('当前窗口不支持全屏')}
}
function refreshPrefs(edit=false){
 apply();const keep=autoplay,had=chatHold;
 if(mode==='title'){
  const b=play.querySelector('[data-act="sound"]');if(b){b.innerHTML=ic(pref.sound?'volume':'mute');b.title=pref.sound?'关闭声音':'开启声音';b.setAttribute('aria-label',b.title)}
 }else{
  visual(f.bg,f.actors,f.type==='line'?f.who||'':'');
  if(f?.type==='choice'&&edit){
   if(f.room){if($('compose')?.value)draft($('compose').value);else if($('rx'))$('rx').outerHTML=replies()}
   else if(!touches[f.key]&&!['heat','quietX','scan','bug'].includes(f.key)){
    play.innerHTML=`<div class="surface" data-act="next"></div>${hud()}${decision()}${bar()}`
   }
  }
  autoplay=keep;chatHold=had;
  const sp=play.querySelector('.speedmsg span');if(sp)sp.textContent=pref.msg+'×';
  if(!panel&&!boxmode)schedule()
 }
 if(panel==='settings')refreshPanel()
}
function speedUp(){
 pref.msg=speeds[(speeds.indexOf(pref.msg)+1)%speeds.length];refreshPrefs();
 if(boxmode==='thread')showThreadMenu();else hint('消息速度　'+pref.msg+'×',1100)
}
function prevChoice(){
 let i=trail.slice(0,s.i).findLastIndex(x=>x.type==='choice');
 if(i<0){hint('前面还没有选择');return}backTo(i)
}
function automatic(k){
 if(mode!=='play')return;
 if(f.type==='choice'){hint('先做完这个决定');return}
 if(f.room==='jp'){hint('先接听来电');return}
 if(k==='fast'&&!known&&autoplay!=='fast'){hint('新内容会停下，快进只跳过读过的内容。');return}
 const cancel=autoplay===k;stop();
 if(!cancel){autoplay=k;if(chatHold)holdChat(false);play.querySelector('.b-'+k)?.classList.add('active')}
 schedule()
}
function skipToDecision(){
 dismiss(true);if(mode!=='play')return;
 if(f.type==='choice'){hint('现在要你决定');return}
 if(!won()){automatic('fast');return}
 const i=trail.findIndex((x,p)=>p>s.i&&(x.type==='choice'||x.type==='end'||x.type==='chat'&&x.room==='jp'));
 if(i<0)return;
 const stopBeforeEnd=trail[i].type==='end';
 const destination=stopBeforeEnd?trail.findIndex((x,p)=>p>s.i&&allEnds.includes(x.ch.id)&&x.type==='card'):i;
 if(destination<=s.i){hint('已经是最后一段');return}
 const go=()=>{
  for(let n=s.i+1;n<destination;n++){
   if(trail[n].ch.id==='F01'&&trail[n].type==='card')put('slot.feast',{date:stamp(),state:copyState(n)})
  }
  backTo(destination)
 };
 const freshContent=trail.slice(s.i+1,destination).some(x=>!lib.read.includes(x.no));
 if(freshContent)confirmIt('路上还有没读过的话','直接前往「'+trail[destination].ch.title+'」会跳过新内容。跳过的剧照不计入解锁。','仍然前往',go);else go()
}

function doAct(name,el=null){
 const [a,id]=name.split(':');if(!a)return;
 if(hidden&&!panel&&!boxmode){toggleUI();return}
 if(pocketAction(a,id,el)||phoneSearch(a,id)||dealAction(a,id)||circleAction(a,id,el)||wallChoice(a,id)||forkAction(a,id))return;
 if(a==='oldClue'){openClue(id);return}
 if(a==='next'){
  if(autoplay){stop();schedule();return}
  advance();return
 }
 if(a==='up'){panelUp();return}
 if(a==='popBack'){closePop();return}
 if(a==='close'){dismiss(true);return}
 if(a==='confirm'){const fn=confirmAction;closePop(false);if(fn)fn();if(!panel&&!boxmode)schedule();return}
 if(a==='tab'){openPanel(id,'',true);return}
 if(a==='log'&&!s)return;
 if(a==='inbox'&&panel==='thread'){
  if(uiStack.at(-1)?.k==='inbox')panelUp();else openPanel('inbox','',true);
  return
 }
 if(own(titles,a)){
  if(boxmode==='aside'){hint('收起闲聊后，可在手机里点头像或消息。');return}
  if(a==='album'){pag=0;gallery='cg'}
  openPanel(a,id||'');return
 }
 if(a==='home'){home();return}
 if(a==='new'){startNew();return}
 if(a==='resume'){recall('auto',true);return}
 if(a==='swap'){alternate=scene.lastElementChild?.dataset.frame==='key_after'?'start':'after';put('alternate',alternate);home();return}
 if(a==='screen'){showScreen();return}
 if(a==='sound'){pref.sound=!pref.sound;refreshPrefs();return}
 if(a==='hide'){toggleUI();return}
 if(a==='back'){if(s.i>0)backTo(s.i-1);return}
 if(a==='backTo'){backTo(+id);return}
 if(a==='toway'){
  sheet.querySelectorAll('.way').forEach(b=>b.classList.toggle('picked',b.id==='way-'+id));
  $('way-'+id)?.scrollIntoView({block:'nearest'});return
 }
 if(a==='bottom'){const d=sheet.querySelector('.paper');d.scrollTop=d.scrollHeight;return}
 if(a==='prevPick'){prevChoice();return}
 if(a==='toChoice'){skipToDecision();return}
 if(a==='auto'||a==='fast'){automatic(a);return}
 if(a==='option'){const [k,v]=id.split('|');pref[k]=+v;refreshPrefs();return}
 if(a==='switch'){pref[id]=!pref[id];refreshPrefs(id==='hints');return}
 if(a==='default'){pref={...defaults};refreshPrefs(true);return}
 if(a==='speedMsg'){speedUp();return}
 if(a==='passBurst'){finishBurst();return}
 if(a==='passChat'){passChat();return}
 if(a==='hold'){if(f.type==='choice')hint('等你回复后，聊天会继续');else holdChat();return}
 if(a==='threadMenu'){showThreadMenu();return}
 if(a==='suggest'){if($('compose')){$('compose').value='';draft('')}return}
 if(a==='vote'&&f.key==='stake'){
  voted=id;$('rx').innerHTML=ballot();focusEl($('rx').querySelector('[data-act="vote:'+id+'"]'));return
 }
 if(a==='sendVote'){if(voted)pick(voted);return}
 if(a==='sendTyped'){sendTyped();return}
 if(a==='intent'){
  matched=id;for(let b of play.querySelectorAll('[data-act^="intent:"]')){
   let ok=b.dataset.act==='intent:'+id;b.classList.toggle('matched',ok);b.querySelector('img')?.remove();if(ok)b.insertAdjacentHTML('beforeend',ic('check'))
  }
  const title=play.querySelector('#rx h4');if(title)title.textContent='就按这层意思回复，点发送确认';return
 }
 if(a==='free'||a==='stickers'){asideStart(a==='stickers');return}
 if(a==='topic'){freeSend(false,+id);return}
 if(a==='fSticker'||a==='freeSend'){freeSend(a==='fSticker');return}
 if(a==='zoom'){showPhoto(id);return}
 if(a==='attach'){attachment(+id);return}
 if(a==='shift'){changePhoto(+id);return}
 if(a==='enlarge'){enlarge();return}
 if(a==='albumtab'){gallery=id;pag=0;refreshPanel(false);return}
 if(a==='page'){pag=+id;refreshPanel(false);return}
 if(a==='episode'&&unlock(id)){
  const go=()=>enter(fresh(id,won(),0,lib.views?.[id]));
  let old=saved('short');
  if(old&&!old.bad&&old.frame.type!=='end')confirmIt('开始阅读「'+chapters[id].title+'」？','会更新上一次短篇的进度，主线进度保留。','阅读',go);else go();return
 }
 if(a==='review'||a==='journal'||a==='revisit'){
  const state=(a==='revisit'?lib.cg:lib.notes)[id];
  if(boxmode)closePop(false);askRecall(state,'从这里重新开始阅读？');return
 }
 if(a==='saveAt'){saveAt(id);return}
 if(a==='qsave'){saveAt('quick',true);return}
 if(a==='qload'||a==='recall'){recall(a==='qload'?'quick':id);return}
 if(a==='export'){backup();return}
 if(a==='import'){$('restore').click();return}
 if(f?.type==='choice'&&actMove(a,id))return
}
function beginSound(){if(!allowSound){allowSound=true;audioScene()}}
stage.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t||t.disabled||t.closest('[inert]'))return;
 if(t.tagName==='BUTTON')e.preventDefault();beginSound();doAct(t.dataset.act,t)
});
stage.addEventListener('input',e=>{
 const t=e.target,k=t.dataset.slider;
 if(k){pref[k]=+t.value;t.nextElementSibling.textContent=t.value;apply()}
 if(t.id==='msgKeyword'){runSearch($('msgFilters')?.dataset.mode||'');return}
 if(t.id==='logsearch'){
   $('logrows').innerHTML=logBody(t.value.trim());const d=sheet.querySelector('.paper');d.scrollTop=0
 }
});
stage.addEventListener('change',e=>{if(e.target.dataset.slider==='sfx')fx('in')});
function trap(e){
 const inBox=boxmode?box:sheet;
 const nodes=Array.from(inBox.querySelectorAll('button:enabled, input:not([disabled]), [tabindex="0"]')).filter(x=>x.getClientRects().length);
 if(!nodes.length)return;
 if((e.shiftKey&&nodes[0]===document.activeElement)||!nodes.includes(document.activeElement)){
  e.preventDefault();nodes[e.shiftKey?nodes.length-1:0].focus()
 }else if(!e.shiftKey&&nodes.at(-1)===document.activeElement){e.preventDefault();nodes[0].focus()}
}
addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
 const key=e.key.toLowerCase();if(key==='tab'){if(panel||boxmode)trap(e);return}
 if(key==='escape'){
  e.preventDefault();
  if(e.target.tagName==='INPUT'){const emptyAside=boxmode==='aside'&&!e.target.value&&!isTall;e.target.blur();if(emptyAside)escape()}
  else escape();return
 }
 if(e.target.matches('input,textarea,[contenteditable]'))return;
 if(panel||boxmode){
  if(boxmode==='photo'&&key.startsWith('arrow')){e.preventDefault();changePhoto(key==='arrowleft'?-1:1)}
  if(!boxmode&&panel==='album'&&['arrowleft','arrowright'].includes(key)){e.preventDefault();pag+=key==='arrowleft'?-1:1;refreshPanel(false)}
  return
 }
 if(mode!=='play')return;
 if(e.target.closest('button')&&['enter',' '].includes(key)&&e.target.matches(':focus-visible'))return;
 if(e.repeat&&key!=='arrowright')return;
 if(hidden){e.preventDefault();toggleUI();return}
 let a=({' ':'next',enter:'next',arrowright:'next',arrowleft:'back',a:'auto',f:'fast',b:'log',p:'inbox',r:'rel',h:'hide',m:'menu',q:'qsave',l:'qload'})[key];
 if(f.type==='choice'&&(f.key==='calendar'||f.key.startsWith('roam'))){
   if(key==='enter'){e.preventDefault();doAct(f.key==='calendar'?'pick:m'+pickMask:'walkgo');return}
   if(key==='0'){e.preventDefault();doAct(f.key==='calendar'?'pick:m0':'pick:rest');return}
 }
 if(/^[1-9]$/.test(key)&&f.type==='choice'){
   if($('compose')?.value)return;
   if(f.key==='calendar'){if(+key>0&&+key<=4)doAct('tick:'+(+key-1));return}
   if(f.key.startsWith('roam')){if(+key>0&&+key<=8)doAct('wander:'+districtList[+key-1]);return}
   const o=f.opts[+key-1];if(!o)return;
   if(f.key==='stake')a='vote:'+o.id;
   else if(touches[f.key])a='point:'+o.id;
   else if(photoActs[f.key])a='inspect:'+o.id;
   else if(f.key==='quietX'&&o.id==='listen')a='listen';
   else if(f.key!=='heat')a='pick:'+o.id
 }
 if(a){e.preventDefault();beginSound();doAct(a)}
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearTimeout(timers.step);saveLib(true)}
 else{schedule()}
 audioScene()
});
fit();apply();home();
if(!storage)hint('当前只能临时保存，请在读档页导出进度。',4400);
