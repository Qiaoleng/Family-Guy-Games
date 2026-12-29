'use strict';
// A branch record is the state just before deciding. Undo replays the previous route without retroactive points.
const actNames={M:'一起吃饭',D:'周三赴约',F:'退房与夜谈',H:'水退以后'};
const forkArea=o=>o.scene[0]==='M'?'M':o.scene[0]==='H'?'H':['F','R'].includes(o.scene[0])?'F':'D';
const forkStats=o=>o.opts.filter(v=>lib.answers.includes(o.key+'.'+v.id)).length;
let forkOnly=false;
function forkBook(area=''){
 const open=Object.values(options).filter(t=>own(lib.forks,t.key));
 const seen=open.length,max=Object.keys(options).length;
 const scratch=saved('anchor'),title=scratch?.frame?btn('recall:anchor','返回重选前 · '+scratch.frame.ch.title,'tiny'):'';
 if(!seen)return `<div class="branchinfo"><h3>第一个决定还在前面</h3><p>选过的回答会在这里留下一枚记号。游戏开始后，可以回到看过的问题，换句话试一试。</p></div>`;
 if(!own(actNames,area))area=f?.key?forkArea(f):s?.root&&s.root!=='M00'?'H':f?.ch.id[0]==='F'||f?.ch.id[0]==='R'||mode==='end'?'F':f?.v.route?'D':'M';
 if(!open.some(o=>forkArea(o)===area))area=forkArea(open[0]);
 const groups=Object.entries(actNames).map(([k,label])=>{
  let all=Object.values(options).filter(x=>forkArea(x)===k),found=open.filter(o=>forkArea(o)===k);
  return btn('actArea:'+k,`<b>${label}</b><small>${found.length} / ${all.length}</small>`,k===area?'here':'',!found.length)
 });
 const shown=open.filter(o=>forkArea(o)===area&&(!forkOnly||forkStats(o)<o.opts.length));
 const path=trail.slice(0,s?s.i+1:0);
 const seenHere=new Map(path.filter(x=>x.key).map(o=>[o.key,o]));
 let last='',html='';
 for(let o of shown){
  const checked=forkStats(o),state=lib.forks[o.key],chapter=chapters[o.scene];
  if(last!==o.scene){
   const prefix=area==='D'?routes[o.scene[0]]+'　·　':'';
   html+=`<div class="forkpoint"><div>${img(sceneIndex[o.scene],'','',true)}</div><span><small>${chapter.time}　/　${chapter.place}</small><b>${prefix}${chapter.title}</b></span></div>`;
   last=o.scene
  }
  const now=seenHere.get(o.key),who=now?.v?.route||state?.v?.route;
  const when=area==='F'&&who?names[cast[who]]+'　·　':'';
  const opts=o.opts.map(v=>{
   const has=lib.answers.includes(o.key+'.'+v.id),is=now?.answer===v.id;
   return `<i class="${is?'mine':has?'read':''}" title="${attr(has?v.text:'还没试过')}">${is?'◆':has?'✓':'○'} ${has?attr(v.text):'未选'}</i>`
  }).join('');
  const label=o.room?(o.room==='group'?'群聊':names[o.room]+(hasRoom(o.room)?' · 群聊':' · 私聊')):'决定';
  html+=btn('rechoose:'+o.key,`<span class="fork-meta"><b>${when}${label}　·　${checked} / ${o.opts.length}</b><small>${now?'本轮':'初次到达'}　›</small></span><span class="fork-title">${attr(o.title)}</span><span class="fork-trace">${opts}</span>`,'forkNode'+(f?.key===o.key?' current':''),false,'重回选择 '+o.title)
  if(o.key==='detour'){
   const found=underIDs.filter(id=>own(lib.possibilities,id)&&(!forkOnly||!lib.answers.includes('detour.'+id)));
   if(found.length)html+='<div class="memory-links"><strong>曾经遇见的岔路</strong><small>点一条，回到第一次能选它的那一晚。</small><div>'+found.map(id=>btn('revisit:'+id, (reach(id)?'✓ ':'○ ')+attr(underEnd[id][3]),'tiny')).join('')+'</div></div>'
  }
 }
 const countChoices=Object.values(options).reduce((a,o)=>a+o.opts.length,0);
 return `<div class="branchinfo"><div><h3>走到 ${seen} / ${max} 处决定</h3><small>试过 ${lib.answers.length} / ${countChoices} 种回答　·　◆ 本轮　✓ 曾经</small></div>${title}</div>
 <div class="forktabs">${groups.join('')}</div>
 <div class="forkfilter"><p>点一道题，回到回答前。上一次的位置会存进「重选前」。</p>${btn('lessFork',forkOnly?'显示全部':'只看没试完',forkOnly?'solid':'soft')}</div>
 <div class="forklog">${html||'<p class="note">目前看过的问题都选遍了。</p>'}</div>`
}
function stateAtFork(key){
 const here=s?trail.slice(0,s.i+1).findIndex(x=>x.key===key):-1;
 return here>=0?copyState(here):lib.forks[key]
}
function goToFork(key,door=''){
 if(!own(options,key)||!own(lib.forks,key))return;
 if(f?.key===key&&(!door||f.opts.some(t=>t.id===door))){dismiss(true);return}
 const target=door?lib.possibilities[door]:stateAtFork(key);if(!valid(target)){hint('这处进度暂时读不到');return}
 const path=playthrough(target),loc=path[target.i];if(loc.key!==key||door&&!loc.opts.some(t=>t.id===door))return;
 const src=s?copyState():saved('auto')?.state||saved('short')?.state;
 const arrive=()=>{
  if(src&&valid(src))put('slot.anchor',{date:stamp(),state:src});
  enter(target);hint('回到　'+loc.ch.title,1400)
 };
 if(src){
  const desc='原进度将保存在「读档 → 重选前」，下一次跳转会覆盖它。编号存档和回忆册照常保留。';
  confirmIt('回到'+loc.ch.time+'？',(door?underEnd[door][3]:loc.title)+'　'+desc,'重选',arrive)
 }else arrive()
}
function forkAction(a,id){
 if(a==='revisit'&&underIDs.includes(id)){goToFork('detour',id);return true}
 if(a==='actArea'){openPanel('forks',id,true);return true}
 if(a==='lessFork'){forkOnly=!forkOnly;refreshPanel(false);return true}
 if(a==='rechoose'){goToFork(id);return true}
 return false
}
