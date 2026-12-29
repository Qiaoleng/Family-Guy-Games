'use strict';
const intentWords={
 dishGroup:['我点|我自己|听教母|听你的','屎|窗口|厕所|领','一张桌|一起坐|一桌|你俩|咱们'],
 roachVote:['卡扣|扣子|保险|安心|安全','亲人|看看|给我|领养','别拉|不要拉|不喜欢|别再|讨厌'],
 ally:['问我|我的事|别发|自己说|别替','看错|瞎|眼花|碰巧','选举|会长|投票|主席'],
 proof:['我发|解释|认了|是我|真的','截错|认错|不是我|没有|假的','晚上|再说|今晚|等我|忙完'],
 findTowel:['乔不热|老乔|厕所|教练|乔','凶鸡|鸡哥|牌桌|东风|叠','跑|小强|九点'],
 findPetal:['花花|当兵|战友|部队','派姐|蓝莓派|杠|奖金|牌桌','蓝桥|哥|车|司机'],
 findDrop:['碳水|拌饭|吃饭','maggie|麦姐|黑心|坦白','小程序|日语|句号|樱花|圆'],
 ink:['复语|你|好心','碳水|她|味道','李强|我|走|瘸'],
 fourT:['咬|牙|合不|试','耳朵|耳屎|掏','在|好|盒子|明天'],
 fourB:['明天|明晚|找着|给你','车|屁股|接我','现在|楼下|来|你别动'],
 fourP:['水|买|新的','一半|外边|留','写|试|等一下'],
 fourQ:['门口|想说|几天','走|他|等他|不用','来我|到我|也能'],
 fourX:['乔|教练|叫他','提子|葡萄|剥','修|弹簧|拆'],
 fourL:['吃饭|请你|年糕','泡你|没写','盖|一个人|房子|找到了'],
 prints:['一桌|第一个|复语|乔|凶鸡|maggie|掌镜','二桌|中间|窗|玻璃|自己|私心|碳水|小程序|蓝桥','三桌|最后|小强|时间|表|蓝花|俊杰|派姐'],
 oldBox:['害|只想|垃圾|收我','底|纸|一起看|留给','要|忘|对不住|道歉|别扔|留着'],
 oldCar:['睡|灯|到家|照片|猫','账|钱|费用|多少','谢|几点|来|记得'],
 oldWord:['没事|刚才|舒服|假的','利息|想我|续存|续费|存','日本|寄|女友|女朋友|邮'],
 oldLamp:['帅|硬|我懂','看你|一眼|会员卡|卡住','鸡哥|回去|拿下|他给'],
 oldGrape:['到家|问我|到了|回家','兜里|你吃|几颗|提子','肠|吃了|体验'],
 bowlam:['碳水|蛋|认识','裤衩|接|蓝桥|司机','小程序|水位|高|汤'],
 flood:['花花|花瓣|第几|一支|蓝花|蓝色','笼|碳|年糕|捞|屉','楼梯|鞋|白色|印象|复语'],
 catpost:['滴滴|客服|裤|接单','后头|排|空出|等你|特地|专门','两|黑猫|管|你家|放心|我养'],
 morn:['麻|来|去|报名|开局|屁股|坐|凑','碳|她|老婆|原配|想见','小程序|药|痔|昨晚|饺子'],
 reply:['吃|饭|以后|改天|再说|先别','想你|想见|好好|谈|在呢','单间|没想|找房|别等|耽误|考虑'],
 feast:['救|椅|屁股|房东','吃|饭|炒|锅|年糕|开火','合照|照片|相|拍|一张'],
 walk:['蓝桥|箱|车|搬','鸡|试|吃|厨|毒','胶带|派|缺'],
 errand:['自己|公交|不用|散|巴士','接|约|蓝桥|蟹|开车','鸡|帮|怕|陪'],
 curfew:['逃|嫂|老婆|哈哈','任务|小票|票|收据|米铺|早晨|明早','留|帮|吃|菜|圆|鸡'],
 spill:['摸|司机|八十|80','我来|我出|赔|补|错|负责|弄','水|粉|小程序|怎么'],
 blue:['手艺|怎么|认识|部队|战友','吃|线|谢谢|谢|留','还|蓝桥|喜欢|送'],
 letter:['不催|留|你定|想来|都行|等你','装|为什么|等你一个|干嘛|不回','饭|碗|添|几次|食'],
 light:['电话|打给|找他','还有|课|催|忙','等我|领|感应|一起'],
 cakefix:['锅|鸡|别扔|救','提醒|定时|小程序|闹钟','七|7|第一片|记住|教'],
 roll:['小强|九点|老婆|送','派|收拾|抹布|打扫|洗','复语|拍|相|架'],
 father:['爸|爹|父亲','吃|日本|开门|带','伞|停业|闭|少说'],
 copy:['手|热|放大','给|发|俊杰|复语|同意','谢|看|左|记得'],
 waitcar:['马上下楼|马上就下|我下楼|快到了|下去找你|这就|下来|下去|穿|现在|出发','你先走|先走|走吧|别等|不用|留|今晚不|先回|不走','马上|等下|等一|几分|五分|5分'],
 plan:['账|水电|租|清单|maggie','修|木|花|椅|凳','照片|合影|冲洗|复语|俊'],
 ad:['另一|一半|写的|什么','养|领|好不好|养我','记|饭|第|热|遍'],
 orderB:['我约|李强|约会|大单','便宜|专车|滴滴|临时','蟹|夹|咬'],
 retort:['引用|喜欢|爱','鞋|泥|纸|脏','烂|饺|汤|兜'],
 helpP:['等|ゆっくり|慢|听','镜|同事|藏|不说','中文|文|日语|听不懂'],
 billP:['別|别了|日语|老师|及格','我请|全|一起|我来|不用问','各|分开|七|账|我的'],
 coat:['聊|送|楼|一起','想|说|时间|分钟','课|捎|忙'],
 leak:['走|门口|不想','讲|好|当面|来|上去','恭喜|经纪人|哈哈|出道'],
 lightX:['照片|室友|看看','腿|这么晚|大半夜','门|等|末班|不用赶'],
 washL:['我带|洗|我的|自己|刷','扔|随便|算了','派|箱|借|搬'],
 stairs:['开门|她|回家','我想|自己|想进','屁|散|臭|熏'],
 duty:['账|钱|maggie|单','派|搬|重|歇|箱','小强|外带|盒|打包','花花|钳|梯|帮你拿','照片|底片|对|复语'],
 after:['下回|下次|谁组|吃|派','椅|救|等|人来|取','退|移出|踢|完了']
};
for(const k in options)if(k.startsWith('chanceKong'))intentWords[k]=['牌尾|看到|看见|补的|清白','袖|功德|上辈|查一下|检查'];
const wxOwner=x=>x?.owner||sideFor[s?.root]||'lq';
const threadID=(x)=>x.room+'@'+wxOwner(x);
function lineText(x){
 if(!x)return '';
 if(x.type==='choice')return x.title+(x.chosen?'　→　'+x.chosen:'');
 if(!x.txt)return x.ch?.title||'';
 if(x.echo&&x.lastPick?.key==='stake')return '［投票］'+x.txt;
 let t=x.txt;if(x.typed)return t;
 if(t[0]==='*')return '［图片］'+(labels[/^(cg|prop)_/.test(t.slice(1))?t.slice(1):'pic_'+t.slice(1)]||'');
 if(t[0]==='%')return '［表情］';
 if(t[0]==='+')return t.split('|').slice(1).join(' · ');
 return t.split('//')[0]
}
function threadRows(){
 if(!s)return [];
 const rows=[],additional=new Map(),extraDM=s.deals||[];
 for(const a of s.free||[]){
  if(!additional.has(a.at))additional.set(a.at,[]);
  additional.get(a.at).push(a);
 }
 for(let i=0;i<=s.i;i++){
  const x=trail[i];if(!x||(f.ch.id!=='M00'&&x.ch.id==='M00'))continue;
  if(x.type==='chat'&&x.room!=='jp')rows.push(x);
  rows.push(...personalRows(i,x,additional.get(i),extraDM));
 }
 return rows
}
function byRoom(room,who='lq'){return threadRows().filter(x=>x.room===room&&wxOwner(x)===who)}
function chatDelay(){
 if(isBurst(f))return Math.round((isBurst(trail[s.i+1])?1320:4250)/pref.msg);
 const next=trail[s.i+1],end=next?.room!==f.room||next?.ch.id!==f.ch.id;
 if(next?.type==='choice'&&next.room===f.room)return Math.round(660/pref.msg);
 let txt=f.txt,last=end?1300:0;
 let base=txt[0]==='*'?1840:txt[0]==='%'?950:f.who==='sys'?1300:clamp(560+[...lineText(f)].length*61,890,2950);
 return Math.round((base+last+(next?.who==='lq'&&!next?.echo?165:0))/pref.msg)
}
function timeDivider(m,prev){
 if(!prev||prev.ch.time!==m.ch.time)return `<div class="timegap">${attr(m.ch.time)}</div>`;return ''
}
function bubble(x,last,animate=false){
 const my=x.who===wxOwner(x),group=x.room==='group'||hasRoom(x.room),w=x.who,t=x.txt;
 let date=timeDivider(x,last);
 if(w==='sys')return date+`<div class="systemmsg ${animate?'newmsg':''}">${attr(t)}</div>`;
 let payload;
 if(x.red)payload=packetBubble(x);else if(x.poll)payload=miniBallot(x.poll);else if(x.sharePost)payload=postCard(x.sharePost);else if(x.echo&&x.lastPick?.key==='stake'){payload=ballot(x.lastPick.answer)}else if(!x.typed&&t[0]==='*'){
  const k=/^(cg|prop)_/.test(t.slice(1))?t.slice(1):'pic_'+t.slice(1);
  payload=btn('zoom:'+k,img(k,'',labels[k]),'wxphoto'+(k.startsWith('cg_')?' wide':k.startsWith('prop_')?' lost-object':''),false,labels[k]||'看大图')
 }else if(!x.typed&&t[0]==='%'){
  payload=btn('zoom:em_'+t.slice(1),img('em_'+t.slice(1)),'sticker',false,'查看表情')
 }else if(!x.typed&&t[0]==='+'){
  let [type,label,txt]=t.slice(1).split('|');
  let [pic,caption]=({loc:['location','位置'],pin:['pin','群公告'],recipe:['food','试菜接龙'],print:['image','群相册'],list:['list','接龙']})[type];
  payload=btn('attach:'+x.no,`<b>${attr(label)}</b><span>${attr(txt)}</span>${type==='loc'?img('map_city','wxmap'):''}<small>${ic(pic)}${caption}</small>`,'bubble attached')
 }else{
  const [main,quote]=x.typed?[t]:t.split('//');
  let q=quote?quote.split(':'):null;
  let body=x.room==='group'&&wxOwner(x)==='lq'&&groupLive()?btn('quote',attr(main),'bubble canquote',false,'引用 '+names[w]+' 的消息'):'<div class="bubble">'+attr(main)+'</div>';
  payload=body+(x.ref?'<div class="quote">'+attr(x.ref)+'</div>':'')+`${q?'<div class="quote">'+attr(names[q[0]]+'　'+q.slice(1).join(':'))+'</div>':''}`;
 }
 const can=ids.includes(w);
 return date+`<div class="row ${my?'mine':''} ${animate?'newmsg':''}" data-who="${w}">${can?btn('person:'+w,av(w),'wxav',false,names[w]):member(w)}<div class="content">${group&&!my?'<small>'+attr(names[w])+'</small>':''}${payload}</div></div>`
}
function handset(time){return `<div class="status"><strong>${attr(time.split(' ').at(-1))}</strong><i></i><div>${ic('signal')}${ic('network')}${ic('battery')}</div></div>`}
let voted='';
function ballot(result=''){
 const done=!!result,count=done?10:9;
 return `<div class="poll ${done?'completed':''}"><div class="pollhead"><b>春水间 · 输家周五做什么？</b><small>蓝莓派发起投票　·　${count} 人参与</small></div>
 <div class="pollitems">${options.stake.opts.map((o,i)=>{
 const selected=(result||voted)===o.id,n=done&&selected?4:3;
 const inside=`<span><i></i>${['包洗全桌的碗','请全群吃冰棍','给一个人发真心话'][i]}</span><b>${n} 票</b>`;
 return done?`<div class="pollitem ${selected?'voted':''}" style="--votes:${n*10}%">${inside}</div>`:btn('vote:'+o.id,inside+micro(o),'pollitem '+(selected?'voted':''),false,o.text,'aria-pressed="'+selected+'"')
 }).join('')}</div>${done?'<small>投票已结束 · 已收进本周记事</small>':btn('sendVote','投一票','castvote',!voted)}</div>`
}
function replies(){
 if(f.key==='stake'&&f.type==='choice')return '<div class="rx votearea" id="rx">'+ballot()+'</div>';
 if(f.type!=='choice'||!f.room)return '';
 return `<div class="rx" id="rx"><h4>${claimTools(f.key)}${attr(f.title)}</h4>${f.opts.map((o,i)=>btn('pick:'+o.id,`<span>${attr(o.text)}${micro(o)}</span>${lib.answers.includes(f.key+'.'+o.id)?ic('check'):ic('reply')}`,'msgopt',false,'发送 '+o.text)).join('')}</div>`
}
function inputArea(room,live,owner){
 const isPick=live&&f.type==='choice';
 if(isPick&&f.key==='stake'){voted='';return '<div class="replypane">'+replies()+'<div class="homeindicator"></div></div>'}
 const canFree=room==='group'&&owner==='lq'&&groupLive(),more=owner==='lq'&&phoneActive()&&room!=='offstage'&&(room==='group'||dmPeers.has(room));
 const question=live?(chatHold?'继续接收':'暂停接收'):'返回';
 return `<div class="replypane">${isPick?replies():''}<div class="wxbar">${live?icon('hold',chatHold?'play':'pause',question,'holdicon'):icon('inbox','back','会话列表')}
 ${isPick?`<div class="entry"><input id="compose" type="text" maxlength="58" placeholder="也可以自己打字" autocomplete="off" aria-label="自己输入李强的回复"></div>${icon('suggest','choice','查看候选回复')}${btn('sendTyped','发送','wxsend')}`:btn(canFree?'free':!live&&more?'sideMsg:'+room:live?'hold':'inbox',canFree?'群里说一句…':live?chatHold?'点此继续接收':'消息自动接收中':more?'发一条消息…':'已收到的消息','wxinput')+icon(canFree?'stickers':'inbox','smile',canFree?'发个表情':'消息列表')+icon(more?'moreWx:'+room:live?'threadMenu':'inbox','plus',more?'更多聊天玩法':live?'聊天选项':'会话列表')}
 </div><div class="homeindicator"></div></div>`
}
function phone(room,live=true,who=wxOwner(f)){
 if(live&&room==='jp')return `<section class="wx call live">${handset(f.ch.time)}${av('jp')}<h2>海的那一头</h2><p>东京 20:17　·　视频通话邀请</p>${btn('next',ic('phone')+'接听','pickup')}</section>`;
 const rows=byRoom(room,who),last=rows.at(-1),group=room==='group';
 const title=roomTitle(room,who);
 const isOther=who!=='lq',time=live?f.ch.time:last?.ch.time||f.ch.time;
 return `<section class="wx ${live?'live':'archive'}" data-room="${room}" data-owner="${who}">
 ${handset(time)}
 <header class="wxnav"><div>${btn('inbox','‹','wxback',false,'会话列表')}${live?'':icon('searchRoom','search','查找聊天记录')}</div><b>${attr(title)}</b><div>${btn(group?'roster':hasRoom(room)?'membersWx:'+room:'person:'+room,'•••','wxmore',false,group||hasRoom(room)?'群成员':'看名片')}${live?'':btn('close','×','xbtn',false,'关闭手机')}</div></header>
 ${isOther?`<div class="their">正在看${names[who]}的手机${room==='offstage'?' · 只读片段':''}</div>`:f.v['cut_'+room]==='y'?`<div class="their">来自群聊的临时会话${!phoneActive()?'':foundAction('add',room)?'　·　验证未通过':'　·　'+btn('againWx:'+room,'重新添加','rebond')}</div>`:''}
 <div class="wxwrap"><div class="msgs scroll" tabindex="0" role="log" aria-label="${attr(title)}">${rows.map((x,i)=>bubble(x,rows[i-1],live&&i===rows.length-1&&f.type==='chat')).join('')}</div>
 ${live?btn('hold',ic('play')+'继续收消息','newtip',false,'回到底部，继续接收'):''}</div>
 ${maybeDeal(room,who,live)||inputArea(room,live,who)}
 </section>${live?`<div class="wxside">${btn('speedMsg',ic('speed')+'<span>'+pref.msg+'×</span>','glass speedmsg',false,'调整消息速度')}${f.type==='chat'?btn('passChat','收完这段 '+ic('down'),'glass passchat'):''}</div>`:''}`
}
function bindChat(live){
 const wrap=(live?play:sheet).querySelector('.wx .msgs');if(!wrap)return;
 wrap.scrollTop=wrap.scrollHeight;
 if(!live)return;
 typingTitle();let touched=false;
 const touch=()=>touched=true;
 wrap.addEventListener('wheel',(e)=>{touch();if(e.deltaY<0)holdChat(true)},{passive:true});
 wrap.addEventListener('pointerdown',touch);
 wrap.addEventListener('touchmove',touch,{passive:true});
 wrap.addEventListener('scroll',()=>{
 if(touched&&wrap.scrollHeight-wrap.scrollTop-wrap.clientHeight>32)holdChat(true)
 },{passive:true});
 bindEntry()
}
function appendMessage(){
 const phone=play.querySelector('.wx.live'),wrap=phone.querySelector('.msgs');
 if(f.type==='chat'){
  const last=trail[s.i-1];wrap.insertAdjacentHTML('beforeend',bubble(f,last,true));
 }else if(f.type==='choice'){
  phone.querySelector('.replypane').outerHTML=inputArea(f.room,true,wxOwner(f));play.querySelector('.passchat')?.remove();bindEntry()
 }
 wrap.scrollTop=wrap.scrollHeight;typingTitle()
}
function holdChat(force){
 if(!f?.room||!play.querySelector('.wx.live'))return;
 if(f.type==='choice'||f.room==='jp')return;
 chatHold=force??!chatHold;
 const p=play.querySelector('.wx.live');
 p.classList.toggle('waiting',chatHold);typingTitle();
 let a=p.querySelector('.holdicon');if(a){a.innerHTML=ic(chatHold?'play':'pause');a.title=chatHold?'继续接收':'暂停接收';a.setAttribute('aria-label',a.title)}
 const pause=p.querySelector('.station-pause');if(pause)pause.innerHTML=ic(chatHold?'play':'pause')+(chatHold?'继续接收':'暂停接收');
 const field=p.querySelector('.wxinput[data-act="hold"]');if(field)field.textContent=chatHold?'点此继续接收':'消息自动接收中';
 if(chatHold){stop()}else{const m=p.querySelector('.msgs');if(m)m.scrollTop=m.scrollHeight;schedule()}
}
function passChat(){
 if(f?.type!=='chat'||panel)return;
 if(f.room==='jp'){advance();return}
 stop();chatHold=false;
 const n=f.room;
 if(!trail[s.i+1]?.room||trail[s.i+1].room!==n||trail[s.i+1].ch.id!==f.ch.id){advance();return}
 while(s.i+1<trail.length&&trail[s.i+1].type==='chat'&&trail[s.i+1].room===n&&trail[s.i+1].ch.id===f.ch.id){
  s.i++;f=trail[s.i];recorded(lib.read,f.no)
 }
 if(trail[s.i+1]?.type==='choice'&&trail[s.i+1]?.room===n)s.i++;
 render(false);
 if(f.type==='chat')holdChat(true);
}
// 先核对整句。短语里出现相反意愿时请玩家自己选，不替他作决定。
function suggest(value){
 const tidy=s=>s.toLowerCase().replace(/[\s。!?,.，！?？…、：:~～「」“”‘’]/g,'');
 const sample=tidy(value);if(!sample)return null;
 const same=f.opts.find(opt=>tidy(opt.text)===sample);
 if(same)return same;
 const select=id=>f.opts.find(opt=>opt.id===id)||null;
 if(f.key==='waitcar'){
   const stop=/(别等|别再等|不用等|先走|先回|走吧|留下|留一会|想留|我不下|不下来|下不去|下不了|不走|不去了|还不下|我不去)/.test(sample);
   const go=/(我下楼|马上下|就下|这就来|穿鞋|现在下来|马上就到|下去找你)/.test(sample);
   const later=/(等.{0,2}(?:[五5几]分|一会|一下)|[五5几]分钟|晚点)/.test(sample);
   if(/(别走|不要走|别先走|不用先走|不准走|不是不|没说不|不想留|不留|别不等)/.test(sample))return null;
   if(stop&&go||go&&later)return null;
   if(stop)return select('tell');
   if(go)return select('go');
   if(later)return select('lie')
 }
 if(f.key==='morn'){
   if(/(?:碳水|教母|她)(?:来|去|到|打)(?:我|吗|么|不|就|才|嘛|没)/.test(sample)&&!/(我不来|我不去|我不打)/.test(sample))return select('flirt');
   if(/(不来|不去|不打|不参加|不想|算了|没空|算我不|别算|去不了|来不了|去不成|不要|别来|不坐|没时间)/.test(sample))return null
 }
 if(f.key==='proof'&&/(不是我|截错了|不是真的|看错了|认错人)/.test(sample))return select('lie');
 let score=0,selected=null,tied=false;
 for(let [i,opt] of f.opts.entries()){
  const words=(intentWords[f.key]?.[i]||'').split('|').filter(Boolean);
  let count=0;
  for(const w of words){
    const pos=sample.indexOf(w);
    if(pos<0)continue;
    if(/(?:不能|不想|不愿|不必|不要|不用|没想|没有|别|未|不|没|莫|并非|不是|不许|不敢)$/.test(sample.slice(0,pos)))continue;
    count+=w.length**1.7
  }
  if(count>score){score=count;selected=opt;tied=false}
  else if(count&&count===score)tied=true
 }
 return tied?null:selected
}
let matched='';
function bindEntry(){
 const field=$('compose');if(!field)return;matched='';
 field.addEventListener('input',()=>draft(field.value));
 field.addEventListener('focus',()=>{if(isTall)stage.classList.add('write-mode')});
 field.addEventListener('blur',()=>stage.classList.remove('write-mode'));
 field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();sendTyped()}});
}
function draft(value){
 if(!$('rx'))return;
 const v=value.trim();
 if(!v){$('rx').outerHTML=replies();matched='';return}
 const opt=suggest(v);matched=opt?.id||'';
 $('rx').innerHTML=`<h4>${opt?'这句话会按高亮的意思接下去':'选个意思，让群友接下去'}</h4>${f.opts.map(o=>btn('intent:'+o.id,'<span>'+attr(o.text)+micro(o)+'</span>'+(o.id===matched?ic('check'):''),'msgopt'+(o.id===matched?' matched':''))).join('')}`;
}
function sendTyped(){
 let v=$('compose')?.value.trim();if(!v){hint('点一句直接发送，或输入自己的话');return}
 if(!matched){hint('选一个最接近的意思，再点发送');return}
 pick(matched,v);stage.classList.remove('write-mode')
}
function showThreadMenu(){
 holdChat(true);
 pop('thread',`<h3>消息与回复</h3><p>消息会自动出现，滑上去看早先的内容会暂停。需要你决定时，从候选句中选一句，或输入自己的话并确认意思。闲聊只留在这台设备上。</p><div class="poprow">${(phoneActive()?btn('pocket','更多玩法','soft'):'')+btn('speedMsg','消息速度 '+pref.msg+'×','soft')+btn('popBack','知道了','solid')}</div>`)
}


// A detour can be taken between bursts, without spending a plot choice.
const tangents=[
 ['麻将 牌局 碰 杠 东风 缺一 赌 三筒 组局 搓 打牌','周六打麻将？',[
 ['xj 我将在此郑重声明，本人只差三个人就能开局。','lmp 报。谁再拿我的五条垫手机谁死。','bq 我订房。上回谁还欠八块？'],
 ['lmp 杠。','lq 你都没看见我打的什么','lmp 我一看你那张嘴就知道你要出白板。','xj 李强，你输钱还得排队。']]],
 ['吃 饿 菜 饭 火锅 夜宵 外卖 餐厅 面条 减肥 胖 糖 瘦 碳水 年糕','这附近吃什么？',[
 ['ts 先报一下经纬度和你的胃还剩几个平方。','xq 随便吃。反正明天还可以重新宣布减肥。','ts 我跑步的范围覆盖全城八百家店，你覆盖几家？'],
 ['ts 盐桥街往东走，蓝棚子第二家，先别坐。','xcx 为什么？','ts 第一家油还没热。我先排个队。','lmp 她嘴上说说，你们别真当她只去两家。']]],
 ['车 蓝桥 猫 接我 司机 顺路 黑的 副驾','司机呢？顺路吗？',[
 ['bq 定位。','lmp 哥，你昨天发誓今天不出车的。','bq 我没说往回开。','ts 把我家酱油带过来，回程就有了。'],
 ['bq *cat','bq 后排坐满了。','hh 副驾不是空着？','lmp 副驾那个在群里问呢。']]],
 ['健身 肌肉 乔 教练 卧推 杠铃 撸铁 私教','有人陪我练腿吗',[
 ['qbr 三组。八个。','xj 老乔，这就是你说的今天放假？','qbr 动嘴又不收费。','mg 这话可别让李强学去。'],
 ['qbr 鞋带系好。','xq 你但凡把水群那点劲往前使，每天能跑三个半马。','xj 现在也能。说一句话，满街的人追着他打。']]],
 ['小程序 日语 す か ん 寿司 饺子 东京 日本','饺子在吗',[
 ['xcx 餃子と呼ぶな。别叫我饺子。','lmp 又教日语了。','xcx 他上次把「好吃」说成「我是饭」。','ts 这个翻译我认。'],
 ['xcx 在对你进行长达三十秒的已读不回。','fy 一秒过去了。','xcx 别数。','mg 意志薄弱。']]],
 ['喜欢 爱 想你 结婚 老婆 男朋友 女朋友 对象 心动 分手 暧昧','你们觉得我这个人适合恋爱吗',[
 ['mg 你先说清楚这条消息本来想私发给谁。','lmp 或者说一下，想发给几位。','xcx 正则表达式可以一次匹配多个。','bq 哦。'],
 ['fy 你打完这句，删过几个名字？','ts 真想听答案的时候他会单独来问。','xj 这个群的关系，已经复杂到开四人桌需要做亲缘鉴定了。']]],
 ['凶鸡 蟑螂 昆虫 提子 鳄鱼 阿强 鸡哥','鸡哥那个箱子装的什么？',[
 ['xj 养了个比李强安静、生活比李强规律的小东西。','qbr 把盖子扣上。','xj 我都还没说是什么。','qbr 两个都扣上。'],
 ['xj *box','xj 大强独栋，南北通透。','ts 一个月房租？','xj 半根香蕉。老乔觉得贵在精神损失。']]],
 ['花花 花 战友 蓝色 矢车菊','今天的花呢',[
 ['hh *flower','bq 今天这朵叶子多。','hh 你还数过？','bq 猫数的。'],
 ['hh 今天自己留着。','fy 她也要给生活里不方便说出口的部分换水。','hh 我求你说点人话。']]],
 ['跑步 九点 小强 运动 自律 加班 门禁 嫂子','小强到家没',[
 ['xq 今天一共一万八千步。','ts 其中八千步在家围着你老婆绕圈。','xq 绕圈也算有氧。'],
 ['xq 在。','lmp 今天是本人还是手机？','xq 本人授权的手机。']]],
 ['房 退租 搬家 水电 押金 厨房 钥匙','押金够不够打麻将',[
 ['mg 够。刚好够你独自办理几件挺重要的后事。','lmp 我洗牌。','bq 我送。','fy 我写。'],
 ['mg 房租，水电，煤气，少交一样我就把你送去抵债。','ts 我不同意。他很折旧的。']]],
 ['照片 合影 相册 俊杰 复语 椅子 水位','你们留原图了吗',[
 ['fy 我有好几张。你每次拍完都把自己漏了。','xcx 其中一张放大可以看见李强在玻璃上给自己比耶。','xj 我看着像在抠鼻屎。'],
 ['fy 椅子底下那道印子是旧年的水。','hh 我作证，我们当时裤腿都没干。','ts 某人的裤子是进门之前就湿了。']]],
 ['恶心 屎 尿 脏 拉稀 臭 屁 马桶 厕所 喷射','我去拉个屎',[
 ['mg 群成员一共十二个，十一个不必告知。','xj 剩下一位是？','mg 他自己。'],
 ['ts 离你最近的干净厕所，在米铺隔壁，进门说找王姐。','lmp 她连这个也有攻略。','xcx 吃饭地图的反向索引。']]],
 ['谢谢 辛苦 对不起 抱歉 错了 难过 丧 不开心','你们辛苦了',[
 ['bq 嗯。','ts 饿不饿？我多点了一份。','fy 今天的你倒是很容易听懂。'],
 ['mg 说得很好。保持。','lmp 给你留个位置，过来吧。','xj 这回咱俩坐一边，谁笑你我帮你笑回去。']]],
 ['晚安 睡了 睡觉','都睡了没有',[
 ['xj 刚想睡。你最好有事。','lmp 只要你不说三缺一，我可以继续睡。','bq 三缺一。','lmp 地址。'],
 ['ts 睡了。现在跟你说话的是我肚子。','xcx 它的中文比李强好得多。']]],
 ['哈哈 嘿 嘻 笑 6 😂 摸鱼 表情','哈哈哈哈',[
 ['xj %xj','lmp 你一乐我就想检查一下钱包。','ts 我一般检查一下牙缝。'],
 ['xcx %xcx','fy 笑是会传染的。我现在也在对着手机傻笑。','mg 你俩戴个口罩。']]],
 ['Maggie maggie 派姐 蓝莓派','派姐，管管他们',[
 ['lmp 我管不动。','mg 他想让我管，我正忙着替他算账。','xj 你们不会连他上次坐蓝桥车的那笔都没结清吧？'],
 ['mg 只接具体问题。','lmp 具体到几个人的那种。','bq 你俩差不多行了。']]],
 ['','随便聊两句',[
 ['xj 李强发这条以前是给谁看的？','lmp 不管给谁，既然发出来了就得把话说完。','bq 展开。'],
 ['xcx 你今天这个开场白，连自动翻译都犹豫了。','ts 开吃之前少看两眼他的消息，有利于身心健康。'],
 ['fy 这句话放在昨天和放在今天，意思怕是差了好多。','mg 他应该没想那么多。','lmp 我赌一包辣条，他只想叫人出来玩。']]]
];

// Concurrent messages are received on the conversation list. Their full text also goes into the archive.
const isBurst=x=>!!(x?.type==='chat'&&x.room===x.who&&heroes.includes(x.room)&&(x.ch.id==='M09'||x.ch.id==='M08'&&!x.v.before));
function liveInbox(){
 let notified=trail.slice(0,s.i+1).filter(x=>x.ch===f.ch&&isBurst(x)).reverse();
 let rooms=unique(notified.map(x=>x.room));
 let extras=byRoom('group').at(-1);
 const item=(w,lines)=>btn('thread:'+w+'@lq',
 `<div class="station-av">${member(w)}${w==='group'?'':'<i>'+lines.length+'</i>'}</div>
 <div class="station-preview"><strong>${attr(roomTitle(w))}</strong>
 <span>${lines.map(x=>attr(lineText(x))).join('　')}</span></div><small>${attr(lines[0].ch.time.split(' ').at(-1))}</small>`,
 'station-row'+(w===f.room?' justin':''),false,'查看'+names[w]+'的消息');
 return `<section class="wx live bursts ${chatHold?'waiting':''}">${handset(f.ch.time)}
 <header class="wxnav">${btn('inbox','‹','wxback',false,'会话记录')}<b>微信 (${notified.length})</b>${btn('threadMenu','•••','wxmore',false,'接收选项')}</header>
 <div class="station-list scroll">${rooms.map(w=>item(w,notified.filter(x=>x.room===w).reverse())).join('')}${extras?item('group',[extras]):''}</div>
 <div class="station-hint">${f.ch.id==='M09'?'这是今夜的约定。':'电梯还剩几层就到。'}点会话查看全文</div>
 <div class="station-actions">${btn('hold',ic(chatHold?'play':'pause')+(chatHold?'继续接收':'暂停接收'),'station-pause')+btn('speedMsg','<span>'+pref.msg+'×</span>','speedmsg')+btn('passBurst','收完这一批','station-end')}</div><div class="homeindicator"></div></section>`
}
function finishBurst(){
 if(!isBurst(f)||panel||boxmode)return;
 if(!isBurst(trail[s.i+1])){chatHold=false;advance();return}
 stop();
 while(isBurst(trail[s.i+1])){s.i++;recorded(lib.read,trail[s.i].no)}
 render(false);holdChat(true)
}
// These cues point into the current reading history. A tip never consumes the player's reply.
Object.assign(labels,{prop_flower_dry:'压扁的干花',prop_soy:'红盖酱油瓶',prop_towel:'白毛巾'});
const claimData={
 findTowel:{item:'prop_towel',owner:'xj',clue:'俩手就出汗',note:'折痕整整齐齐，蓝边上缝了一排小小的针脚。'},
 findPetal:{item:'prop_flower_dry',owner:'lmp',clue:'杠她就奖我',note:'四个花瓣，断了半截梗。摊开一看，背面有圆珠笔印。'},
 findDrop:{item:'prop_soy',owner:'xcx',clue:'跟写句号一样',note:'红盖上的软胶还弹得起来。底下，有人拿指甲刻了个小圆圈。'}
};
function claimTools(k){
 return claimData[k]?btn('oldClue:'+k,'找线索','cluefinder',false,'查看旧物，翻一翻前几天的回忆'):''
}
function openClue(k){
 if(!s||f.key!==k||!claimData[k])return;
 const c=claimData[k],clue=trail.slice(0,s.i).find(x=>x.type==='line'&&x.txt.includes(c.clue));
 pop('attach',`<div class="old-inspect">${img(c.item)}<div><small>回水巷　／　失物招领 </small><h3>${labels[c.item]}</h3><p>${c.note}</p></div></div>${clue?`<p class="oldline"><small>${clue.ch.time}　·　${clue.ch.place}</small><br>${av(clue.who)}<b>${names[clue.who]}</b><br>${attr(clue.txt)}</p>`:''}<div class="poprow">${btn('popBack','我想起来了','solid')}</div>`)
}

// In-game phone search only traverses messages that have already arrived in this save.
const filters={pic:'图片',notice:'群公告',task:'位置与接龙',deal:'私下约定',mine:'我发的'};
const searchText=v=>String(v||'').trim().toLowerCase();
function textMark(str,q){
 const idx=searchText(str).indexOf(searchText(q));str=str.trim();
 if(idx<0||!q)return attr(str);
 return attr(str.slice(0,idx))+'<mark>'+attr(str.slice(idx,idx+q.length))+'</mark>'+attr(str.slice(idx+q.length))
}
function searchResults(query,filter='',scope=''){
 const q=searchText(query);
 if(!q&&!filter&&!scope)return contactList();
 const all=threadRows(),found=[];
 for(let i=all.length-1;i>=0;i--){
  const x=all[i],txt=lineText(x),who=x.who;
  if(scope&&threadID(x)!==scope)continue;
  if(filter==='pic'&&(x.typed||!x.txt.startsWith('*')))continue;
  if(filter==='notice'&&(x.typed||!x.txt.startsWith('+pin')))continue;
  if(filter==='task'&&(x.typed||!/^\+(loc|list|recipe|print)\|/.test(x.txt)))continue;
  if(filter==='mine'&&who!==wxOwner(x)||filter==='deal'&&!x.deal)continue;
  const where=roomTitle(x.room,wxOwner(x))+(wxOwner(x)!=='lq'?' · '+names[wxOwner(x)]+'的手机':'');
  if(q&&!searchText([txt,names[who],x.ch.time,where,x.ref||'',...(nickname[who]||[])].join(' ')).includes(q))continue;
  const nm=x.room==='group'||who==='lq'?names[who]+' · '+where:where;
  found.push(btn('locateMsg:'+i,(ids.includes(who)?av(who):member(x.room))+
    '<span><b>'+textMark(nm,q)+'</b><small>'+textMark(txt,q)+'</small></span><i>'+attr(x.ch.time)+'</i>','hitRow',false,'查看 '+names[who]+' 的原消息'))
 }
 return '<div class="hitTitle">'+(found.length?found.length+' 条消息　·　点开看前后文':'没有找到相关消息')+'</div>'+found.join('')
}
function inbox(scope=''){
 const who=scope.split('@')[0],scoped=!!scope&&own(names,who);
 const holder=scoped?'在「'+names[who]+'」里搜索':'搜索人名、消息或时间';
 return '<div class="finder"><div class="wxSearch">'+ic('search')+'<input type="search" id="msgKeyword" maxlength="52" autocomplete="off" placeholder="'+holder+'" aria-label="'+holder+'">'+btn('findReset',scoped?'全部':'取消','findReset')+'</div>'+
 '<div class="findChips scroll" id="msgFilters">'+Object.entries(filters).map(([key,title])=>btn('filterMsg:'+key,title)).join('')+'</div></div><div id="inboxList">'+searchResults('','',scoped?scope:'')+'</div>'
}
function runSearch(filter='',reset=true){
 const field=$('msgKeyword');if(!field)return;
 const row=$('msgFilters'),has=own(filters,filter);
 row.dataset.mode=has?filter:'';
 for(let button of row.querySelectorAll('button')){
  const active=button.dataset.act==='filterMsg:'+filter;
  button.classList.toggle('current',active);button.setAttribute('aria-pressed',active?'true':'false')
 }
 $('inboxList').innerHTML=searchResults(field.value.trim(),has?filter:'',currentView.value);
 if(reset)sheet.querySelector('.paper').scrollTop=0
}
function phoneSearch(a,id){
 if(a==='searchRoom'){
  const from=panel==='thread'?currentView.value:'group@lq';
  openPanel('inbox',from);focusEl($('msgKeyword'));return true
 }
 if(a==='filterMsg'&&$('msgFilters')){
  runSearch($('msgFilters').dataset.mode===id?'':id);return true
 }
 if(a==='findReset'&&$('msgKeyword')){
  if(currentView.value)openPanel('inbox','',true);
  else{$('msgKeyword').value='';$('msgKeyword').blur();runSearch()}
  return true
 }
 if(a==='locateMsg'&&panel==='inbox'){
  const rows=threadRows(),n=Number(id),msg=rows[n];if(!msg)return true;
  const scope=threadID(msg),j=rows.slice(0,n).filter(x=>threadID(x)===scope).length;
  openPanel('thread',scope);
  const list=sheet.querySelector('.msgs'),target=list?.querySelectorAll('.row,.systemmsg')[j];
  if(target){
   const shift=()=>{if(target.isConnected&&target.classList.contains('foundMessage'))list.scrollTop+=(target.getBoundingClientRect().top-list.getBoundingClientRect().top)/zoom-list.clientHeight*.23};
   target.classList.add('foundMessage');shift();
   requestAnimationFrame(shift);
   const reset=()=>target.classList.remove('foundMessage');
   list.addEventListener('pointerdown',reset,{once:true});list.addEventListener('wheel',reset,{once:true});
   setTimeout(reset,4300)
  }
  return true
 }
 return false
}
