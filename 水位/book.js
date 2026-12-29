'use strict';
const titles={menu:'暂停',settings:'偏好设置',rel:'人物与关系',person:'人物名片',tasks:'本周记事',trail:'回水巷行程',log:'回看',forks:'分支',save:'保存进度',load:'读取进度',album:'回忆册',extra:'水退以后',help:'阅读指南',about:'制作手记',inbox:'微信',wall:'朋友圈',roster:'恶搞之家 (12)',thread:'聊天',ties:'谁和谁',guide:'结局条件',check:'选择的来路'};
const ledger=['rel','ties','guide','check'],journals=['tasks','trail','log','forks'];
let currentView=null,zooming='',focusBox=null,photoScale=1;
const badgesFor=(w,a)=>w==='lq'?'坦诚':heroes.includes(w)?'好感':'信任';
const tones={lq:'#ac693b',ts:'#c9705e',bq:'#3c7f8c',xcx:'#5879b7',qbr:'#517e6b',xj:'#a46540',mg:'#955e80',lmp:'#7b6097'};
function meter(w,a,small=false){
 let n=a[w]||0;return `<span class="meter ${small?'slim':''}" style="--pct:${n}%;--tone:${tones[w]||'#577780'};--lo:${friends.includes(w)?35:45}%;--hi:${friends.includes(w)?55:75}%"><i></i></span>`
}
const displayScore=()=>f&&s?.root==='M00'?f.a:{...initial,...lib.best};
function progressText(w,a){
 let n=a[w];
 if(heroes.includes(w)&&s?.root==='M00'&&f)return heartExplain(w,a);
 if(friends.includes(w))return n<35?'还差 '+(35-n)+' 点信任，通关后可读个人短篇。':n<55?'个人篇达到条件，通关时保留 35。再加 '+(55-n)+' 点可见更亲近的反应。':'已达到信任 55。散伙饭会多说几句平时听不到的话。';
 if(n<45)return '到寻常结局还差 '+(45-n)+' 点'+userTone(w)+'。';
 let needs=[];
 if(n<75)needs.push((75-n)+' 点'+userTone(w));
 if(w!=='lq'&&a.lq<50)needs.push((50-a.lq)+' 点坦诚');
 return needs.length?'到心愿分支还差 '+needs.join('、')+'。':w==='ts'?'可走到最完整的告别。三种结局都将分开。':'已达到心愿分支，仍可主动保留距离。'
}
function relations(){
 let a=displayScore();
 let card=w=>btn('person:'+w,`${av(w)}<span class="bondtext"><span><b>${names[w]}</b><i>${a[w]}</i></span>${meter(w,a,true)}<small>${userTone(w)}　·　${rank(w,a[w])}</small></span>`,'bondslot');
 return `<div class="subhead"><h3>${f?'这一周的变化':won()?'历次最高记录':'故事开始时'}</h3><span>点头像看相处提示</span></div>
 <div class="bonds">${ids.slice(0,6).map(card).join('')}</div><div class="subhead"><h3>朋友的信任</h3><span>通关时达到 35，解锁相应短篇</span></div>
 <div class="bonds">${friends.map(card).join('')}</div><p class="note">每一次选择都会重算本轮进度。回退重选不会叠加分数。不同角色的心愿互相独立，一次故事只跟进一个约定。</p>`
}
function allTies(){
 const h=links.filter(([u,w])=>u==='lq'||w==='lq');
 return `<div class="subhead"><h3>故事开始时的关系</h3><span>点名字看各自那一面</span></div><div class="linkgrid">${[...h,...links.filter(x=>!h.includes(x))].map(([u,w,n])=>`<div class="conn">${personLink(u)}<span><i></i>${n}<i></i></span>${personLink(w)}</div>`).join('')}</div>`
}
function personLink(k){
 return btn(k==='group'?'roster':'person:'+k,member(k)+'<span>'+names[k]+'</span>','nameplate')
}
function guide(){
 return `<section class="article"><h3>周二夜里，你选要赴的约</h3><p>从五个人里选一位，或把半天留给自己。周三和周四各有自己的故事。周五会回到同一桌，席上仍能改变关系。河边最后一条消息发出后，按本轮分数结算。</p>
 <div class="rulebox"><b>心愿</b><span>好感 ≥ 75、信任 ≥ 52、欲望 ≥ 35、受伤 ＜ 45，还要李强坦诚 ≥ 50。达标后可以自己选要不要靠近。</span><b>寻常</b><span>一般从好感 45 开始。信任 ≥ 52 且好感未到 55 或欲望未到 35 时，彼此可以是放心的朋友。</span><b>疏远</b><span>受伤 ≥ 45 或信任 ＜ 24 会让人退开。欲望 ≥ 54、同时好感低于 55 或信任低于 36 时，也留不住人。其余好感低于 45 的关系会渐远。</span></div>
 <p>独处线只看李强的坦诚，分界是 45 和 75。碳水的每一种后来都要告别。河边回信后，有机会走向「暗潮」，也可以沿原线结局走。</p>${deepHints()}
 <h3>朋友也会记得</h3><p>朋友的信任达到 35 且完成主线，可以从「水退以后」读那个人的第一视角。55 及以上会在散伙饭前后看见更深的反应。同一人物的最高记录会跨周目保留。俊杰来不来，在周五 18:26 进屋前确定。</p>
 <h3>好感从哪里来</h3><p>看「选择的来路」查刚刚加减了什么。关键回复会改变后文，自由闲聊不会计分。周四睡前在群里点名或拍一拍，收到私信后选一种做法。周五履约时每位朋友最多加 3 点，重复发消息不会额外增加。可以在设置里打开「预览分数」。每次通关可从分线前的自动档直接换一条线。</p></section>`
}
function checkPanel(filter=''){
 if(!s)return '<p class="note">进入故事以后，选择记录会在这里出现。</p>';
 let rows=trail.slice(0,s.i+1).map((x,i)=>{
  if(!x.delivery)return {x,i};
  const {w,pick}=x.delivery;
  return {i,x:{type:'choice',ch:x.ch,title:'约定兑现 · '+names[w]+' · '+requests[w][0],chosen:requests[w][2][pick][0],earned:x.delta,credit:w}}
 }).filter(({x,i})=>(i<s.i||x.credit)&&x.type==='choice'&&x.chosen&&(!filter||x.credit===filter||x.earned.some(([w])=>w===filter)||namedActions(x).some(([w])=>w===filter)));
 return `<div class="subhead"><h3>${filter?names[filter]+' · ':''}本轮${rows.length} 条记录</h3>${filter?btn('check','看全部','tiny'):''}</div><div class="checkrows">${rows.reverse().map(({x,i})=>btn('backTo:'+i,`<small>${x.ch.time}　${x.ch.title}</small><b>${attr(x.title)}</b><span>${attr(x.chosen)}</span><div>${actionChips(x)}</div>`,'checkrow',false,x.credit?'回到兑现时':'回到这次选择')).join('')||'<p class="note">还没有可回到的选择。做决定后再来看看。</p>'}</div>`
}
function profile(w){
 if(!own(names,w)||!ids.includes(w)&&w!=='jp')return '';
 const a=displayScore();
 const buddy=links.filter(x=>x[0]===w||x[1]===w).map(([u,v,n])=>[u===w?v:u,n]);
 const bond=w==='jp'?'':`<h4>${userTone(w)}　${a[w]} / 100　<em>${rank(w,a[w])}</em></h4>${meter(w,a)}${moreMeters(w,a)}<p>${progressText(w,a)}</p><blockquote>${advice[w]}</blockquote>`;
 const art=w==='jp'?'av_jp':'sp_'+w+'_day_base';
 let thread=s&&threadRows().find(x=>x.room===w&&wxOwner(x)==='lq');
 return `<div class="profile"><div class="headshot ${w==='xcx'?'closeface':w==='jp'?'jpimg':''}">${img(art)}</div><div class="biography"><div class="identify">${btn('zoom:av_'+w,av(w),'','', '查看头像')}<h2>${names[w]}</h2></div><p>${bios[w]}</p>
 ${bond}${phoneFriend(w)}<div class="linktags">${buddy.map(([id,n])=>btn(id==='group'?'roster':'person:'+id,member(id)+`<span>${names[id]}　${n}</span>`,'linktag')).join('')}</div>
 <div class="rowbuttons">${btn('ties:'+w,'看关系图','soft')}${w!=='jp'&&s?btn('check:'+w,'选择记录','soft'):''}${groupLive()&&ids.includes(w)?btn('call:'+w,'群里 @ '+names[w],'soft')+btn('bounce:'+w,'拍一拍','soft'):''}${thread?btn('thread:'+w+'@lq','查看私聊','solid'):''}${btn('rel','看所有人','soft')}</div></div></div>`
}
const toScene=(id)=>s?trail.slice(0,s.i+1).findIndex(x=>x.ch.id===id):-1;
function tasks(){
 const v=f.v,journey=trail.slice(0,s.i+1),list=[];
 const todo=(vis,complete,title,note)=>{if(vis)list.push({complete,title,note})};
 const at=id=>journey.some(x=>x.ch.id===id),seen=id=>journey.some(x=>x.ch.id===id&&x.type!=='card');
 if(s.root==='M00'){
 todo(v.calendar,at('M0r'),'前夜的四个邀请',receiptWords(v));
 todo(at('M01'),at('M03'),'春水间的牌局','饭后过石桥，周六三点见派姐和 Maggie。');
 todo(v.stake,at('F05'),'牌桌彩头 · '+({sink:'洗碗',ice:'买冰棍',heart:'真心话'})[v.stake],at('M4a')?'周五合影前，让凶鸡履行这一票。':'输得最多的人要在周五兑现，投票结果已定。');
 todo(at('M1a'),at('R01'),'房东周五九点半收房','五点四十先谈你和碳水的事。吃完饭收桌、结账、归还两把钥匙。');
 todo(at('M03'),at('M5b'),'把水磨粉带回来','六点前送纸箱，七点试菜，八点半米铺出新粉。');
 todo(at('M03'),at('M09'),'凶鸡家的四顿饭', ['白切鸡','蒸年糕','焦边','拍黄瓜'].map((n,i)=>(seen(['M4c','M6c','M7p','M8a'][i])?'✓ ':'')+n).join('　'));
 todo(v.flood,at('R01'),'旧雨里的白鞋',({petal:'花花记得他把阶上的蓝花扶起来了。',bowl:'他接过那笼年糕，又回到楼梯上去等我。',shoes:'他和小强穿同款白鞋，在水里等了很久。'})[v.flood]);
 todo(at('M5b'),at('M7b'),'修复三年前的旧合影','车站的存储卡交给小程序。复语在找没入镜的人。');
 todo(v.pickup,!!v.waitcar,'周二九点，蓝桥的车',v.pickup==='yes'?'你答应过，不能下楼也会告诉他。':v.pickup==='no'?'你说过别让他白等。':'没说死，他听成了答应。');
 todo(v.before,at('M10'),'电梯前，最先回给了'+names[v.before],at('M9c')?'答应了一件小事，就别留下半句没说的话。':'刚才没能说完的事，睡前还要再问一次。');
 todo(v.plan,at('M10'),'给群里的交代',({rent:'结清旧房水电',pic:'冲印旧合照',fix:'补好木椅的腿'})[v.plan]);
 todo(v.route,at('F00'),'周三、周四的约定',routeTag[v.route]);
 if(at('F00')){
  const line=Object.entries(claimData).map(([key,e])=>f.v[key]?(f.v[key]===e.owner?'✓ ':'已还 ')+labels[e.item]:'□ '+labels[e.item]);
  todo(true,at('F03'),'把旧东西还给失主',line.join('　')+(f.v.ink?'。认出了三件东西，复语又考了你一次。':''));
 }
 todo(at('M1a'),at('F06'),'周五七点半，最后一桌','开饭后八点半拍照，给拍照的人也留一把椅子。');
 todo(at('F07'),at('R01'),'等一把黑伞','带着木椅和保温桶，零点四十七在河边碰头。')
 }
 return `<div class="taskhead">${img(f.bg)}<div><small>${f.ch.time}　·　${f.ch.place}</small><h3>${f.ch.title}</h3><p>${f.goal}</p></div></div>
 ${smallSideJobs()}${walkLog()}<div class="subhead"><h3>${s.root==='M00'?'我的约定':'水退以后'}</h3>${btn('guide','好感与结局','tiny')}</div>
 <div class="tasks">${list.sort((a,b)=>Number(a.complete)-Number(b.complete)).map(t=>`<div class="promise ${t.complete?'done':''}">${ic(t.complete?'check':'time')}<div><b>${t.title}</b><p>${t.note}</p></div></div>`).join('')||'<p>跟着视角往下走，留意那条撤回的消息。</p>'}</div>`
}
const city=[
 ['出租屋',17,30,'M01 M1s M1a M5b M09 M9c L03 F00 L92'],['菜场',32,42,'M05 M5a B04'],['小馆',45,33,'M02 M2a T01 B04 L01 F07 L90'],['春水间',62,23,'M03 M04 M4a X01 H05'],['健身房',77,39,'M6b M7a Q01 Q02'],['乔家',68,57,'M4c M6c M7p M08 M8a X02 Q04'],['寿司店',32,65,'P02 P03'],['河边',54,76,'M00 M06 R01 X90 H07'],['旧厨房',19,52,'M4b M6d T03 T04 F02 F03 F04 F05 F06'],['停车楼',50,53,'B01 B03 B05 H02'],['公交站',79,71,'M07 M7b P04'],['寄存柜',88,25,'M6a H03']
];
function itinerary(){
 const current=unique(trail.slice(0,s.i+1).map(x=>x.ch.id));
 return `<div class="itinerary"><div class="city">${img('map_city')}${city.map(([n,l,t,str])=>{
 const matches=current.filter(k=>str.split(' ').includes(k)),last=matches.at(-1);
 return last?btn('toway:'+last,n,'mappin',false,n,`style="left:${l}%;top:${t}%"`):''
 }).join('')}</div><div class="waylist"><p class="note">点地图定位，点经过的场景从头回看。</p>${current.reverse().map(id=>btn('backTo:'+toScene(id),`<b>${chapters[id].title}</b><small>${chapters[id].time}　${chapters[id].place}</small>`,'way',false,'回到 '+chapters[id].title,`id="way-${id}"`)).join('')}</div></div>`
}
function logBody(q=''){
 const rows=trail.slice(0,s.i+1);let html='',prev;
 const history=[];
 for(let [i,x] of rows.entries()){
  history.push([i,x]);
  for(let y of personalRows(i,x,(s.free||[]).filter(a=>a.at===i),s.deals||[]))history.push([i,y]);
 }
 for(let [i,x] of history){
  const title=x.ch.title,t=lineText(x),who=x.type==='choice'?'我的决定':names[x.who]||'旁白';
  if(q&&!([who,t,title,x.ch.time,x.ch.place].join(' ').toLowerCase().includes(q.toLowerCase())))continue;
  if(x.ch.id!==prev){
   html+=btn('backTo:'+i,`<span class="whentime">${x.ch.time}</span><span><b>${title}　·　${x.ch.place}</b>${x.ch.note?'<small>'+attr(x.ch.note)+'</small>':''}</span>`,'logcut');
   prev=x.ch.id
  }
  if(['card','end'].includes(x.type))continue;
  if(x.type==='chat'&&x.echo)continue;
  html+=btn('backTo:'+i,`<span class="logwho">${ids.includes(x.who)?av(x.who):''}${who}<small>${x.free?'自由群聊':x.deal?'私下约定':x.room=== 'group'?'群聊':x.room?'私聊':''}</small></span><span>${attr(t)}</span>`,'logrow '+x.type+(s.i===i&&!x.free?' present':''),false,'回到这里');
 }
 return html||'<p class="note">没有找到这句话。</p>'
}
function log(){
 return `<div class="logtools"><input id="logsearch" placeholder="找人名、对白、地点…" aria-label="回看搜索"><div class="rowbuttons">${btn('prevPick','上一个决定','soft')+btn('bottom','到最新','soft')}</div></div><div id="logrows">${logBody()}</div>`
}
function contactList(){
 const rows=threadRows(),pending=openDeals(),all=unique([...pending.map(w=>w+'@lq'),...rows.map(threadID).reverse()]);
 return `${phoneDock()}<div class="threads">${all.map(k=>{
 const [room,owner]=k.split('@'),last=rows.findLast(x=>threadID(x)===k),due=owner==='lq'&&pending.includes(room);
 return btn('thread:'+k,`${member(room)}<div class="preview"><b>${attr(roomTitle(room,owner))}${owner!=='lq'?'　·　'+names[owner]+'的手机':''}</b><span>${(room==='group'||hasRoom(room))&&last.who!=='sys'?names[last.who]+'　':''}${due?'［待回］'+requests[room][0]:attr(lineText(last))}</span></div><small>${last.ch.time}</small>`,'contact'+(due?' pending':''))
 }).join('')||'<p class="note">还没收到新消息。</p>'}</div>`
}
function roster(){
 return `<div class="roster">${['lmp','lq','xj','fy','bq','ts','mg','jj','qbr','xcx','xq','hh'].map(k=>btn('person:'+k,av(k)+'<span>'+names[k]+'</span>','friend')).join('')}</div><div class="rowbuttons">${s?btn('searchRoom',ic('search')+'查找群消息','soft'):''}</div><p class="note">群公告　·　${s&&threadRows().filter(r=>r.room==='group'&&!r.typed&&r.txt.startsWith('+pin')).map(lineText).at(-1)||'有空碰一桌，迟到自备凳子。'}</p>`
}

const teasers={H01:'有个名字被我在本子上写了两遍。',H02:'路过一间花店，刚好还剩两枝。',H03:'今天合适假装我还没回来。',H04:'我替她看了一间房，漏算了一样东西。',H05:'打了一千把牌，我头一回让人挑座。',H06:'离九点还差一分钟，鞋带怎么也系不上。',H07:'我带椅子来赴约。谁先把热腾腾的面搁在了上面？'};
const savedNames={auto:'主线自动',anchor:'重选前',quick:'快速保存',branch:'周二 · 赴约前',feast:'周五 · 归队前',short:'短篇自动'};
const slotLabel=k=>savedNames[k]||'存档 '+String(k).padStart(2,'0');
for(let [k,list] of Object.entries(backStages))teasers[k]=list[3];
function epilogue(){return myEnd()}
function pauseMenu(){
 const choices=[['tasks','notes','记事'],['inbox','chat','手机'],['rel','contacts','好感'],['log','history','回看'],['save','save','存档'],['load','load','读档'],['qsave','quick_save','快存'],['qload','quick_load','快读'],['album','album','回忆册'],['extra','bookmarks','水退以后'],['settings','settings','设置'],['help','help','指南']].map(([a,k,n])=>btn(a,ic(k==='bookmarks'?'bookmark':k)+n,'menubtn')).join('');
 return `<div class="menunote"><small>${f.ch.time}　/　${f.ch.place}</small><h3>${f.ch.title}</h3><p>${f.goal}</p></div>
 <div class="menugrid">${choices}</div><div class="rowbuttons spread">${btn('home','回到标题','soft')+btn('screen','全屏','soft')+btn('close','继续故事','solid')}</div>
 <div class="rowbuttons">${btn('prevPick','回到上个决定','tiny')+btn('toChoice',won()?'直达下个决定':'跳过已读','tiny')}</div>`
}
function extras(){
 const keys=Object.keys(sideFor),old=saved('short');
 return `<p class="note">通关一条感情线，可以从对方的视角重看当天的选择，再次通关会更新记忆。另有六位朋友各有一篇第一人称故事，任一周目通关时信任达到 35 即可解锁。额外的清晨篇在通关后开放，读完一篇个人故事，或在群里招呼三位不同的朋友即可。短篇与主线分别自动保存。</p>
 ${old&&!old.bad&&old.frame.type!=='end'?btn('recall:short','继续读　'+chapters[old.state.root].title,'solid wideaction'):''}
 <div class="extralist">${keys.map(k=>{
 const open=unlock(k),w=sideFor[k];
 return btn('episode:'+k,`<div>${k==='H07'?avatarGroup():av(w)}<h3>${chapters[k].title}</h3></div><p>${teasers[k]}</p><small>${open?(reach(k)?'重读':'开始阅读'):backStages[k]?'通关「'+routes[routeOf(w)]+'」':k==='H07'?(won()?'':'主线通关 · ')+'群里招呼 '+Math.min(3,lib.echoes.length)+'/3 人，或读一篇个人短篇':won()?'信任 '+(lib.best[w]||0)+' / 35':'主线通关 · 信任 35'}${ic(open?'next':'lock')}</small>`,'extraitem '+(open?'':'stilllocked'),!open)
 }).join('')}</div>${f&&s.root!=='M00'?btn('resume','继续主线','soft wideaction'):''}`
}
const albumKeys=Object.keys(album);
function galleryBody(){
 const tally={cg:'剧照 '+Object.keys(lib.cg).length+' / '+albumKeys.length,ends:'结局 '+allEnds.filter(reach).length+' / '+allEnds.length,badge:'纪念 '+lib.awards.length+' / '+awards.length,notes:'篇章 '+lib.seen.length+' / '+Object.keys(chapters).length};
 const head=`<div class="albumnav">${Object.entries(tally).map(([k,n])=>btn('albumtab:'+k,n,gallery===k?'sel':'')).join('')}${btn('forks','分支')}</div>`;
 let keys=[],body='',foot='',cap=isTall?10:12;
 if(gallery==='cg')keys=albumKeys;
 if(gallery==='notes')keys=Object.keys(chapters);
 if(gallery==='ends'){
  for(const k of routeKeys){
   body+=`<h3 class="chaptertag">${names[cast[k]]}　·　${routes[k]}</h3><div class="endgrid">${[0,1,2].map(i=>{
    const id=k+'9'+i,open=reach(id);
    return btn('review:'+id,`<div>${open?img(galleryBG[k][i],'','',true):ic('lock')}</div><span>${['心愿','寻常','疏远'][i]}　·　${open?endingTitle(id):'未读'}</span>`,'thumb '+(open?'':'locked'),!open)
   }).join('')}</div>`
  }
  return head+body+darkGallery()+`<div class="rowbuttons">${btn('guide','查看结局条件','solid')+btn('extra','水退以后','soft')}</div>`
 }
 if(gallery==='badge'){
  return head+`<div class="badgegrid">${awards.map(k=>{
   const ok=lib.awards.includes(k);
   return `<div class="badge ${ok?'':'locked'}">${ok?img('badge_'+k):ic('lock')}<div><b>${labels['badge_'+k]}</b><small>${trophyRules[k]}</small></div></div>`
  }).join('')}</div>`
 }
 const pages=Math.ceil(keys.length/cap);pag=clamp(pag,0,pages-1);
 body=`<div class="thumbgrid">${keys.slice(pag*cap,pag*cap+cap).map((k,i)=>{
   let scene=gallery==='notes',st=scene?lib.notes[k]:lib.cg[k],ch=chapters[scene?k:album[k]],ok=!!st;
   let desc=ok?scene?ch.title:labels[k]:routes[ch.id.startsWith('H')?'H':ch.id[0]]+' · 未读';
   return btn((scene?'journal:':'zoom:')+k,`<div>${ok?img(scene?sceneIndex[k]:k,'','',true):ic('lock')}</div><span><i>${String(pag*cap+i+1).padStart(2,'0')}</i>${desc}</span>`,'thumb '+(ok?'':'locked'),!ok,desc)
 }).join('')}</div>`;
 foot=`<div class="pager">${btn('page:0',ic('prev_page'),'tiny',!pag,'首页')+btn('page:'+(pag-1),'上一页','soft',!pag)}<strong>${pag+1} / ${pages}</strong>${btn('page:'+(pag+1),'下一页','soft',pag===pages-1)+btn('page:'+(pages-1),ic('next_page'),'tiny',pag===pages-1,'末页')}</div>`;
 return head+body+foot
}
const saveNote='自动档随剧情更新。想保留某段进度，请另存到编号栏。';
function slotPanel(writing){
 let slots=writing?['quick',...safeSlots.slice(6)]:['auto','anchor','branch','feast','short','quick',...safeSlots.slice(6)];
 const status=!storage?'浏览器限制了存储，关页前请导出备份。':saveNote;
 return `<div class="savetop"><p class="note">${status}</p><div class="rowbuttons">${btn('export','导出备份','soft')+btn('import','导入','soft')}</div></div>
 <div class="slotgrid">${slots.map(k=>{
  let p=saved(k),ok=p&&!p.bad,it=p?.frame;
  return btn((writing?'saveAt:':'recall:')+k,`<div class="slotimage">${ok?img(it.bg,'','',true):ic(p?'error':'plus')}</div><div><small>${slotLabel(k)}</small><b>${ok?it.ch.title:p?'无法读取':'空白'}</b><small>${ok?it.ch.time+'　'+(it.v.route?routes[it.v.route]:routes[it.ch.id[0]]):writing?'点击保存':'尚未记录'}</small>${ok?'<small>'+attr(p.date)+'</small>':''}</div>`,'slot',!writing&&!ok)
 }).join('')}</div>`
}
const speeds=[.7,1,1.5,2,3];
function prefPane(){
 const step=(k,t,items)=>`<div class="choicepref"><strong>${t}</strong><div>${items.map(([v,name])=>btn('option:'+k+'|'+v,name,pref[k]===v?'sel':'')).join('')}</div></div>`;
 const sw=(k,t,why)=>btn('switch:'+k,`<span><b>${t}</b><small>${why}</small></span><i></i>`,'toggle '+(pref[k]?'sel':''),false,'切换'+t,'aria-pressed="'+!!pref[k]+'"');
 const slider=(k,t,lo,hi)=>`<label class="range"><span>${t}</span><input type="range" data-slider="${k}" min="${lo}" max="${hi}" value="${pref[k]}"><output>${pref[k]}</output></label>`;
 return `<div class="prefpane"><div><h3>阅读</h3>${step('speed','对白出现',[[0,'整句'],[14,'快'],[22,'中'],[41,'慢']])}
 ${slider('text','对白字号',21,31)}<div class="typesample">有人在厨房给我留了灯。</div>
 ${step('msg','消息速度',speeds.map(x=>[x,x+'×']))+step('auto','自动阅读',[.75,1,1.5,2].map(x=>[x,x+'×']))}
 ${sw('cardHold','转场页等我点击','开启后可从容读完时间与去向。')+sw('points','关系变动提醒','做决定时显示本次加减分。')+sw('hints','预览分数','在回复和选项旁显示预计变化。')}</div>
 <div><h3>画面与声音</h3>${sw('sound','开启声音','包括背景音乐、雨声与消息提示。')+slider('volume','音乐与雨',0,100)+slider('sfx','音效',0,100)}
 ${sw('calm','减少动态','关闭镜头运动和逐字效果，火候改为手动。')+sw('contrast','加强对比','加深对白底色。')+sw('bug','显示大强近景','默认收起虫子特写，故事插画中仍有饲养盒。')}
 <div class="rowbuttons">${btn('screen','全屏切换','soft')+btn('default','还原设置','soft')+btn('help','阅读指南','solid')}</div></div></div>`
}
function helpText(){
 return `<section class="article"><h3>在回水巷住一周</h3><p>你是李强。一张三年前没拍全的合照，一间周五就要交还的旧厨房。开场从散席以后说起，随即回到分手前的周五傍晚。点左上角时间看经过的地方，点下面那行字看约定。</p>
 <h3>四条邀约与八个去处</h3><p>开场可勾选想答应的邀请，再一起回信。赴约、取消、失约分开记录，目击者或截图可能让谎话露馅。用键盘时，数字 1 到 4 勾选邀约，回车确认，0 全部婉拒。每天有一次散步时间。点地名看去处，亮点代表多一场偶遇。出发前能改主意，不绕路也能走完主线。数字 1 到 8 选地点，回车出发，0 不绕路。同一局的天气和偶遇会随存档保留。</p><h3>谁和谁</h3><p>从「人物与关系」点「谁和谁」。先选头像，再点一个和他有关的人。翻页能读到他们之间发生的事和当时的原话。它跟着这轮故事变化，翻阅不会改变进度。周六发出邀请后，点「群里聊」可以问他们两句。预览后再发，闲聊不扣分。</p>
 <h3>手机会自己响</h3><p>连发时不用点。向上翻会暂停，点绿色提示继续。点「收完这段」可一次读完，碰到要你回话的地方会停下来。点头像看名片，右上角的手机能找回聊过的每一段。</p>
 <p>轮到你回复，直接点一句就能发。也可以输入自己的话，确认高亮的意思再发送。点群消息可以引用。微信列表里可以搜人名、时间、图片和接龙，点结果跳到原话。手机底栏还有朋友圈，能点赞、评论，或选「群里聊」把动态带回群里。只在游戏里发送。周六到周四，打开手机里的「发消息」，还能打电话、改备注、发起投票和模拟红包。场景过后，去「群里插话 → 更多话题」问问大家还记得什么。群里空闲时，点下方的输入栏也能闲聊、发表情、拍一拍，或直接 @ 一个人。发「谁给我捋一下？」会有人补上这会儿的前情。和三位不同的朋友打过招呼，通关后可以读清晨篇。剧情回复会影响后文，闲聊不加分。</p><p>周六约好散伙饭后，进群插话还可以玩「猜纸条」，认出三年前桌边那些人的笔迹。周四睡前 @、引用、拍一拍会收到一件小事，在手机消息里选一句答复。记事里能找回没回的私信。周五见面时每个人最多加 3 点。文字仅在本机处理，备份会包含你输入的内容。</p>
 <h3>在场，就是玩法的一部分</h3><p>看清牌型再碰，拖火候条决定何时翻面，点旧照片找线索。周二选约，周五选座。好感、信任、欲望、受伤和李强的坦诚，都能在人物页查看。周四找不到失主时点「找线索」。在回忆册或记事页选「分支」，可以定位没试过的回答。跳转前的进度会保留在读档页的「重选前」。遇到的决定会记录，回看可以回到任一句重选。</p>
 <div class="keys">${[['点画面 / 空格','继续 / 显示全句'],['← / →','回退 / 继续'],['1 — 9','选择候选句'],['A / F','自动 / 已读快进'],['H / Esc','净画 / 退出弹窗'],['P / R','手机 / 人物'],['B / M','回看 / 菜单'],['Q / L','快存 / 快读']].map(([a,b])=>`<div><kbd>${a}</kbd>${b}</div>`).join('')}</div>
 <p>快进遇到新内容和选择会自动停。存档保存在当前浏览器，换浏览器或更换文件位置前可在读档页面导出备份。3.0 的存档与旧版互相独立。</p><div class="rowbuttons">${btn('guide','结局条件','soft')+btn('settings','调整阅读','soft')+btn('close','明白了','solid')}</div></section>`
}
function aboutText(){
 return `<section class="article aboutcopy"><h3>水位　／　已读未回 3.0</h3><p>第一次吃饭，桌子底下垫了一张叠过三次的纸。纸上面有个地址，背后是一张菜谱。谁也没想到，再打开它会是三年以后。</p>
 <p>写给每次聚完餐，留在屋里多收一双筷子的人。</p><h3>关于这部作品</h3><p>《恶搞之家》成人群像前传。角色、关系、言行和情节均为虚构。涉及关系中的失信、分手、粗俗笑话、宠物昆虫和告别。角色与聊天头像沿用项目提供的素材，限私人体验。</p>
 <p>故事和互动设计　·　回水巷篇<br>角色、场景与第一视角插图　·　项目原画与 163 副号协作<br>原创音乐、环境声及音效　·　Sound<br>本机运行　·　无需网络、账号或聊天权限</p>
 <div class="rowbuttons">${btn('help','阅读指南','soft')+btn('close','回去','solid')}</div></section>`
}

function tabs(list){
 return '<div class="tabs">'+list.map(k=>btn('tab:'+k,titles[k],panel===k?'sel':'')).join('')+'</div>'
}
const bodies={menu:pauseMenu,settings:prefPane,rel:relations,person:profile,tasks,trail:itinerary,log,forks:forkBook,save:()=>slotPanel(true),load:()=>slotPanel(false),album:galleryBody,extra:extras,help:helpText,about:aboutText,wall:postWall,inbox,roster,thread:value=>phone(...[value.split('@')[0],false,value.split('@')[1]]),ties,guide,check:checkPanel};
function focusEl(el){if(el&&el.isConnected)el.focus({preventScroll:true})}
function marker(){return {scroll:sheet.querySelector('.paper')?.scrollTop||0,chat:sheet.querySelector('.msgs')?.scrollTop,query:$('logsearch')?.value,keyword:$('msgKeyword')?.value,filter:$('msgFilters')?.dataset.mode}}
function openPanel(k,value='',replace=false,savepoint){
 if(k==='pocket'&&!phoneActive())return;
 if(!own(titles,k)||!s&&['menu','save','tasks','log','trail','inbox','wall','thread'].includes(k))return;
 if(boxmode)closePop(false);
 if(!panel){focusBefore=document.activeElement;finishText();clearTimeout(timers.step);$('toast').classList.remove('on')}
 if(panel&&!replace&&k!==panel){
  uiStack.push({...currentView,marker:marker()});uiStack=uiStack.slice(-18);
 }
 panel=k;currentView={k,value};sheet.hidden=false;stage.classList.add('dialog');play.inert=true;
 let body=bodies[k](value);
 const tabset=ledger.includes(k)?tabs(ledger):s&&journals.includes(k)?tabs(journals):'';
 const chat=k==='thread';
 const bottom=s&&['inbox','roster','wall'].includes(k)?contactBar(k):'';
 sheet.className='modal view-'+k;
 sheet.setAttribute('aria-label',titles[k]);
 sheet.innerHTML=`<div class="underlay" data-act="close"></div><div class="window">${chat?'':`<header class="wintop"><div>${uiStack.length?icon('up','back','上一级'):''}<h2>${titles[k]}</h2></div>${btn('close','×','xbtn',false,'关闭')}</header>`}${tabset}<div class="paper scroll">${body}</div>${bottom}</div>`;
 const paper=sheet.querySelector('.paper');
 if(chat)bindChat(false);
 if(k==='pocket')wirePocket();
 if(k==='ties')centerConnections(paper);
 if(k==='wall')trackSeen();
 if(k==='inbox'&&(savepoint?.keyword||savepoint?.filter)){$('msgKeyword').value=savepoint.keyword||'';runSearch(savepoint.filter||'',false)}
 if(savepoint?.query&&$('logsearch')){$('logsearch').value=savepoint.query;$('logrows').innerHTML=logBody(savepoint.query)}
 paper.scrollTop=savepoint?.scroll??(k==='log'?paper.scrollHeight:0);
 if(k==='wall'&&value&&!savepoint){const at=$('post-'+value);if(at)paper.scrollTop+=at.offsetTop-paper.offsetTop-8}
 if(chat&&savepoint?.chat!=null)sheet.querySelector('.msgs').scrollTop=savepoint.chat;
 focusEl(sheet.querySelector('.xbtn'))
}
function refreshPanel(stay=true){if(panel)openPanel(panel,currentView.value,true,stay?marker():null)}
function panelUp(){
 if(boxmode){closePop();return}
 if(!uiStack.length){dismiss(true);return}
 let back=uiStack.pop();openPanel(back.k,back.value,true,back.marker)
}
function dismiss(resume=false){
 if(boxmode)closePop(false);
 panel='';sheet.hidden=true;sheet.innerHTML='';currentView=null;uiStack=[];play.inert=false;stage.classList.remove('dialog');
 if(resume){focusEl(focusBefore);schedule()}
}
function pop(type,html){
 if(!boxmode){focusBox=document.activeElement;clearTimeout(timers.step);finishText()}
 boxmode=type;box.className='modal pop-'+type;box.hidden=false;play.inert=true;sheet.inert=true;
 box.innerHTML=`<div class="underlay" data-act="popBack"></div><div class="popbox scroll">${html}</div>`;
 focusEl(box.querySelector('button'))
}
function closePop(restart=true){
 const aside=boxmode==='aside',where=focusBox;finishPocket(boxmode);
 clearTimeout(timers.smalltalk);box.hidden=true;box.innerHTML='';boxmode='';zooming='';photoScale=1;confirmAction=null;play.inert=!!panel;sheet.inert=false;
 if(aside&&s){
  freeLock=false;
  if(['thread','inbox','wall','tasks','person','ties'].includes(panel))refreshPanel(panel==='wall'||panel==='tasks');
  if(f.room&&wxOwner(f)==='lq'&&f.room!=='jp'){
   const m=play.querySelector('.wx.live .msgs'),rows=byRoom(f.room);
   if(m){m.innerHTML=rows.map((x,i)=>bubble(x,rows[i-1])).join('');m.scrollTop=m.scrollHeight}
  }
 }
 if(restart){focusEl(where);schedule()}
}
function confirmIt(title,desc,yes,done){
 pop('confirm',`<h3>${attr(title)}</h3><p>${attr(desc)}</p><div class="poprow">${btn('popBack','取消','soft')+btn('confirm',attr(yes),'solid')}</div>`);confirmAction=done
}
function askRecall(state,label){
 if(!state||!valid(state)){hint('未找到可用的进度');return}
 const start=()=>enter(state);
 if((state.root==='M00'&&saved('auto')?.frame?.type!=='end'&&saved('auto'))||(state.root!=='M00'&&saved('short')?.frame?.type!=='end'&&saved('short'))){
  confirmIt(label,'读取会更新'+(state.root==='M00'?'主线':'短篇')+'自动档，编号存档会保留。','读取',start)
 }else start()
}
function showPhoto(k){
 if(!k||!/^[a-z0-9_]+$/.test(k))return;
 if(boxmode==='aside'){hint('收起闲聊，在聊天记录中可以查看大图。');return}
 let label=k.startsWith('av_')?names[k.slice(3)]:labels[k]||'';
 let can=lib.cg[k];
 zooming=k;photoScale=1;
 pop('photo',`<div class="photobar"><span>${attr(label)}</span><div>${can?btn('revisit:'+k,ic('replay')+'重温','glass'):''}${btn('popBack','×','xbtn',false,'关闭大图')}</div></div>
 <div class="zoomwell scroll">${btn('enlarge',img(k,'',label),'print',false,'放大或还原')}</div>${can?'<div class="photoctrl">'+icon('shift:-1','back','上一张')+btn('enlarge','放大','glass')+icon('shift:1','next','下一张')+'</div>':''}`)
}
function changePhoto(i){
 const known=albumKeys.filter(k=>lib.cg[k]),n=known.indexOf(zooming);
 if(n!==-1)showPhoto(known[(n+i+known.length)%known.length])
}
function enlarge(){
 const el=box.querySelector('.zoomwell');if(!el)return;
 photoScale=photoScale>1?1:2;
 el.classList.toggle('double',photoScale>1);el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;el.scrollTop=(el.scrollHeight-el.clientHeight)/2;
 const b=box.querySelector('.photoctrl [data-act=enlarge]');if(b)b.textContent=photoScale>1?'还原':'放大'
}
function attachment(n){
 const x=codes[+n];if(!x||x.type!=='chat'||!x.txt.startsWith('+'))return;
 const [t,b,p]=x.txt.slice(1).split('|');
 const label={loc:'位置',pin:'群公告',recipe:'试菜接龙',print:'群相册',list:'出席接龙'}[t];
 const plus=t==='loc'?img('map_city','mapcard'):t==='recipe'?threadRows().filter(k=>k.txt.startsWith('+recipe')&&!k.typed&&k.no!==+n).map(y=>'<p class="note">'+attr(lineText(y))+'</p>').join(''):t==='print'?printStrip():'';
 pop('attach',`<small>${names[x.who]}　·　${label}</small><h3>${attr(b)}</h3><p>${attr(p)}</p>${plus}<div class="poprow">${btn('tasks','查看约定','soft')+btn('popBack','返回聊天','solid')}</div>`)
}

function printStrip(){
 const at=trail?.slice(0,(s?.i||0)+1).find(x=>x.type==='chat'&&x.txt.startsWith('+print|'));
 if(!at)return '';
 const {shutter,attend,prints}=f.v;
 const ids=['cg_group_heart',shutter==='call'?'cg_group_glass':shutter==='hold'?'cg_v_hold':'cg_group_core',attend==='y'?'cg_group_rejoin':attend==='call'?'cg_v_screen':'cg_v_empty'];
 return '<div class="printstrip">'+ids.map((k,i)=>k?btn('zoom:'+k,img(k)+'<span>'+(['复语那桌','靠窗那桌','小强那桌'][i])+(prints===['one','two','three'][i]?' · 已选':'')+'</span>','stripshot',false,'放大'+labels[k]):`<div class="stripskip"><div>${['hh','lmp','xq'].map(w=>av(w)).join('')}<i>${attend==='call'?av('jj'):'·'}</i></div><span>小强那桌${prints==='three'?' · 已选':''}</span></div>`).join('')+'</div>'+(attend==='y'?'':'<p class="note">俊杰　·　'+(attend==='call'?'我从屏幕里露了一只手。下回我争取送个全身过去。':'别补我的脸。空一个座儿给我就好。')+'</p>');
}
