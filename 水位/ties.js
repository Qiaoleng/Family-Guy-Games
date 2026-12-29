'use strict';
// Each entry is attached to a reply that has already appeared on this playthrough.
// The IDs don't depend on the order of the answers on screen.
const pairChoices={
 morn:['group',{play:'我报名凑了第四个。屁股也算上，一共来了两个。',flirt:'我公开说碳水去我就去。派姐立刻截了屏。',joke:'我去怼小程序，把乔和凶鸡一起招出来了。'}],
 reply:['ts',{direct:'分完五分钟，我就说想她了。',later:'她问钥匙，我把谈房子的日子推到了星期八。',truth:'我还不知道要不要住在一起。不能叫她停下来等。'}],
 feast:['group',{photo:'最后一次吃饭，我想补一张谁也不落下的合照。',save:'我请大家一起救那把泡过水的椅子。',cook:'周五七点半，我在旧厨房炒年糕。'}],
 folder:['mg',{bill:'我从她手上接过水电单，抄表结账归我。',box:'我选了装箱。和房东算账的人又得留下。',slip:'她把文件夹递过来，我又推了回去。'}],
 jjseat:['jj',{wait:'我托复语先问他愿不愿意回来。',keep:'名字用铅笔写，饭先给他留一份。',ping:'我还是把躲了三个月的人点到了全群面前。'}],
 walk:['lmp',{tape:'牌室还没到，我先认领一卷打包用的胶带。'}],
 spill:['bq',{own:'粉漏到他车里。洗车算我的。',tease:'他在给后座擦粉，我在他面前耍流氓。',tech:'满车都是粉。我问起了小程序。'}],
 run:['xq',{egg:'跑步前先匀了半份早饭给他。',go:'他说陪他走一圈，我拿上东西跑了。',walk:'我倒着走了半圈。九点之前，他居然也肯慢一点。'}],
 blue:['hh',{thank:'线我给她留着。修完椅子还有人记得问她吃什么。',pair:'我拿她的蓝花当众打趣，把话递给了蓝桥。',craft:'我第一次问他们一起当兵的事。'}],
 letter:['jj',{safe:'给他留了饭，也给了他不回来的余地。',food:'我还记得他一小碗饭能分九次添。',rush:'我问他为什么装死。三个字比这三个月都长。'}],
 guard:['qbr',{hand:'杠铃已经归位，我还攥着教练的手。',ask:'我问的不只是为什么最近总给我加课。',fun:'他没把手收回去，我先扯了句凶鸡。'}],
 light:['xj',{cover:'我替乔编了一堂还没结束的课。',call:'我请他直接打给门外的人。',both:'我说灯一亮就领乔回去。门里门外都有人等。'}],
 roll:['lmp',{crew:'最后一班值日有她，也有我。'}],
 copy:['xcx',{touch:'我说不会放大。主要是舍不得那根手指。',send:'我请他把原片先留给俊杰和复语看。',thanks:'他把合照往左挪了一点。我头一次认真谢他。'}],
 umbrella:['xcx',{buy:'我多买了一把伞。干的留给他。',hide:'东京那头来了电话，我的手还在他的袖子上。',leave:'他在和女友通话。我先往车站走了。'}],
 grape:['xj',{bite:'他手里那颗提子，我只咬了半个。',sit:'我想知道自己进门前，他一个人在看什么。',save:'他递到我嘴边的那一颗，我说留给乔。'}],
 waitcar:['bq',{go:'他在楼下打双闪。我这回确实在穿鞋。',tell:'我说今晚想留下，没让他在车里等。',lie:'我说五分钟。那句话里一秒钟的准头都没有。'}],
 plan:['group',{fix:'我接了修椅子的活。花花隔着屏幕指挥。',pic:'冲洗合照归我，给俊杰留一份。',rent:'我答应去交水电单，找 Maggie 拿清单。'}],
 truthT:['ts',{whole:'我告诉了她那四顿饭的事。连便利店和楼下那辆车也讲了。',half:'我只说了年糕，别的都咽了回去。',her:'我先关了火。这几天她过得怎么样，我一直没有问。'}],
 rat:['ts',{play:'我们让大鼠那段录像放完了。',pause:'暂停以后，我问她那天哭没哭。',off:'我说自己记得结尾，合上了她的手机。'}],
 flowerB:['hh.bq',{answer:'我劝他认真答复那一瓶子的蓝花。',self:'他抱着花瓶，我问自己明天能送什么。',snide:'我拿每天送花的人开了个难听的玩笑。'}],
 key:['bq',{admit:'我承认自己想有人在楼上喜欢我，也想有人在楼下等。',take:'钥匙掉了。我先捡起来，没接他的话。',fear:'我终于敢问，他在楼下等的到底是不是我。'}],
 stick:['xcx.jp',{stay:'手机对着桌面，两双筷子都留在她看得见的地方。',hide:'她在视频那头。我想把自己的筷子抽到桌下去。',hello:'我往镜头前坐了坐，跟隔海一起吃饭的她打了个招呼。'}],
 replyP:['xcx',{wait:'我也喜欢他。但那通电话要由他自己讲完。',pal:'斑马线前，我只答应做朋友。',steal:'我想用一个吻让他暂时忘了东京。'}],
 breath:['qbr',{want:'想亲他这件事，和他回家怎么面对凶鸡这件事，我一起问了。',joke:'镜片上的雾还没散，我拿办年卡的事糊弄过去了。',why:'我问他想要的是我留下，还是自己晚一点回家。'}],
 coat:['xj',{truth:'他来问乔。我告诉他，下楼时我会陪着。',secret:'我说乔还有课。手里还捏着那件外套。',ask:'我替乔向门里的人借了十分钟。'}],
 answerQ:['qbr',{lesson:'我决定先停课，等他们把话说透。',lose:'两个人都在等，我却说吃完饭就忘。',true:'我当着他们两个的面，承认自己也动心了。'}],
 box:['xj',{blame:'我把乔晚回家的事怪到了养虫的盒子上。',mend:'卡扣裂了。今晚先贴上，明天陪他换。',hold:'我把手留给了他。问起他自己。'}],
 quietX:['xj',{tell:'我说自己每天都想来，有时希望来开门的只有他。',listen:'七秒钟过去。我还在他旁边，没有急着接话。',bit:'他等了七秒，我还在拿大强开玩笑。'}],
 emptyX:['xj',{company:'我把要我来和请我走的权利一起交给了他。',play:'下回凑牌桌的时候，也得把自己算进去。',rush:'他才说要搬，我就急着问能不能轮到我。'}],
 walkL:['xq',{bench:'这段路是我自己绕的。陪他的时候也没掐表。'}],
 stairs:['fy',{dream:'我告诉复语，当时我还盼着有人开门。',my:'门是开得了的，想进去的人却蹲在楼梯上。',lie:'他问我怎么没上楼。我说在楼下散屁。'}],
 ink:['fy',{you:'我猜那行字是他写的。',her:'我在纸上闻见了碳水的味道。',me:'我认出了「走」字最后那一捺。'}],
 leaseEnd:['ts',{clear:'我还舍不得她。但我不能向她许诺下一间房。',try:'我想跟她回家，也怕明天还会让她等。',tape:'她在等我说话，我手里的胶带却先响了。'}],
 shutter:['fy',{sit:'定时器跳动起来，我拉上复语往座位跑。',hold:'我又留在了镜头的这一边。',call:'我把手机往窗户推了推，给掌镜的人也留一块玻璃。'}],
 lastword:['ts',{home:'离开那扇门之前，我终于谢了她当年留我。',hungry:'走前说了句饿了就吃。下次她可以全按自己的口味点。',later:'最后我只留了一句，有事微信说。'}],
 after:['group',{yes:'我告诉群里，椅子保住了。还有个人值得等。',meal:'我问了谁组下一顿，先把派姐从那件围裙里捞出来。',gone:'退了房。我居然还想把自己也退掉。'}]
};
// Line cues are anchored to spoken words, never to the next question or the start of a scene.
const pairCues=[
 ['M01','七公里打卡','xq.ts','一个跑了七公里，一个把水煮肉片算进了饮水量。'],
 ['M1a','别一个劲地艾特','jj.fy','大家以为俊杰失踪了。复语知道，他还在看。'],
 ['M1a','原相册过期了','xcx.jj','群里的相册已经过期，只剩小程序手上那张小图。'],
 ['M03','碳水管味道，我下锅','lmp','她把分工写在退租单背后，周五的灶台归我。'],
 ['M03','喜欢腿底下通气','lmp.ts','牌桌上，派姐还是把碳水和我排在了一起。'],
 ['M03','我跟 Maggie 搬厨房','mg.lmp','说起我和碳水就拌嘴的两个人，决定一起搬空厨房。'],
 ['M03','我一杠她就奖我一朵','hh.lmp','派姐赢一次，花花送她一朵。她还记得有朵开了四瓣。'],
 ['M03','十二副碗筷','mg.ts','Maggie 定了十二副碗筷。谁要缺席，谁也不许追究。'],
 ['M04','杠上开花','xj.lmp','派姐杠开。凶鸡的牌局又成了给她送钱的好地方。'],
 ['M4a','哪条路这么贱','lmp.bq','哥哥说顺路，妹妹可记得他家在河那头。'],
 ['M4c','提着两根黄瓜回来','qbr.xj','乔拎了两根黄瓜回来。凶鸡连肩膀都笑得抖起来。'],
 ['M05','蓝的老二','bq','蓝桥把两只小黑猫的项圈颜色发进了群里。'],
 ['M06','回家路上有一小截黑的','xq','原来九点是他太太下班的时间。黑的那一截路，有个电话要接。'],
 ['M06','木片照着那年钉孔','hh.bq','花花又替蓝桥做了块木片。她还记得三年前的钉孔。'],
 ['M06','原图在里','jj.fy','一条取件码送到复语手上。谁也没在群里喊寄件人的名字。'],
 ['M6a','本来是打算连花一起给的','hh.bq','替他挑刺的别针，原本还连着一朵想给他的花。'],
 ['M7b','合照原片里也有你','xcx.jj','俊杰留下存储卡，小程序找到了画框最左边的那只手。'],
 ['M8a','同一个人身上碰面了','qbr.xj','两只手叠到我背上。同住的人，居然在我这里说「幸会」。'],
 ['M09','修好了的合照已经私发','fy.group','修好的相片先私发。谁介意哪一张，谁就有权把它留下。'],
 ['P03','今天跟谁一起吃啊','xcx.jp','第七盘转过来，她照常打了视频。桌边多了我。'],
 ['P03','你今天是不是很怕我听懂','xcx.jp','她要求换成语音。隔着海，有人发现他在斟酌每个词。'],
 ['Q04','我喜欢李强','qbr.xj','他当着凶鸡的面，把我的名字说出来了。'],
 ['X04','先各自住一阵','qbr.xj','他们商量好了。周五以后，先分开住一阵。'],
 ['F04','哎。','xq.ts','小强说不吃碳水。等他开口叫人的时候，碳水还是应了。'],
 ['F05','俊杰把背包','jj.group','包放回了原来那个角落。这回俊杰亲自来了。'],
 ['F05','俊杰在屏幕里','jj.group','俊杰隔着手机举手。这个位置是他的。'],
 ['F05','俊杰的保温桶','jj.group','桌边放着他的保温桶。我们留了位置，也承认有人没到。'],
 ['R01','刚刚撤回的是','fy','他替所有人记了三年，今天才想起来问我自己想和谁吃饭。'],
 ['R01','一把黑伞进了檐下','jj','三个月没见面。雨把他的黑伞送到我眼前。']
];
const pairByScene=Object.create(null);
for(const [sceneID,match,target,note] of pairCues)(pairByScene[sceneID]??=[]).push({match,target,note});
const tieKey=(u,v)=>[u,v].sort().join('.');
const pairID=name=>name.includes('.')?tieKey(...name.split('.')):tieKey('lq',name);
function livedTies(steps,where,pledges=[],free=[]){
 const groups=new Map();
 for(const line of free)if(line.kind==='pair'&&line.at<=where&&pairLog(line)){
  if(!groups.has(line.at))groups.set(line.at,[]);
  groups.get(line.at).push(line)
 }
 const events=Object.create(null),signed=new Map();
 for(const sign of pledges)if(sign.pick>=0&&sign.at<=where){
  if(!signed.has(sign.at))signed.set(sign.at,[]);
  signed.get(sign.at).push(sign)
 }
 function putPair(w,i,note,who='',quote='',tag=''){
  const key=pairID(w);
  (events[key]??=[]).push({i,note,who,quote,tag,bg:steps[i].bg,ch:steps[i].ch.id})
 }
 for(let i=0;i<=where&&i<steps.length;i++){
  let x=steps[i],c=x.ch.id,last=x.lastPick;
  if(last){
   const event=pairChoices[last.key];
   if(event?.[1][last.answer])putPair(event[0],i,event[1][last.answer],'lq',last.chosen,options[last.key].room?'当时发的':'当时的选择');
   if(last.key==='route'){
    const r=last.answer,person=r==='L'?'group':cast[r];
    putPair(person,i,r==='L'?'我没有去赴约。先给自己留出一个下午。':'周三，我把时间留给了'+names[person]+'。','lq',last.chosen,'我选的邀约')
   }
   if(last.key==='left'||last.key==='right'){
    const id=last.answer;
    if(id!=='lq'&&ids.includes(id))putPair(id,i,last.key==='left'?'我把身边那只碗向这个人推过去。':'轮到我搭把手，给这位朋友留个位置。','lq',last.chosen,'最后一桌')
   }
  }
  if(!x.echo&&x.txt&&!x.typed&&['line','chat'].includes(x.type)){
   for(let cue of pairByScene[c]||[])if(x.txt.includes(cue.match))putPair(cue.target,i,cue.note,x.who,x.txt,x.room==='group'?'群里原话':x.room?'私聊原话':x.who?'那时说的':'那一刻')
  }
  if(x.delivery){
   let who=x.delivery.w;
   putPair(who,i,'周五到了。我没忘记「'+requests[who][0]+'」这件事。',x.who,x.txt?lineText(x):'','说到做到')
  }
  for(let sign of signed.get(i)||[]){
   const [label,,choices]=requests[sign.w];
   putPair(sign.w,i,'收到一条只有我看得到的消息。我们约好周五「'+label+'」。','lq',choices[sign.pick][0],'答应过的事')
  }
  for(const item of groups.get(i)||[]){
   const say=pairLog(item),lastLine=say.reply.at(-1);
   putPair(item.from,i,'我说「'+say.text+'」',lastLine.split(' ')[0],lastLine.slice(lastLine.indexOf(' ')+1),'群里聊到')
  }
  if(x.type==='end'&&underIDs.includes(c))putPair('group',i,underEnd[c][1],'','',endingTitle(c));
  if(x.type==='end'&&mainEnds.includes(c)){
   const r=c[0];
   putPair(r==='L'?'group':cast[r],i,endingCopy[r][+c[2]],'','',endingTitle(c));
   if(c==='Q90'||c==='X90')putPair('qbr.xj',i,'两个人各自搬走，谈了很久，正式结束了恋爱。','','','后来');
   if(c==='Q91')putPair('qbr.xj',i,'他们决定再一起试一试。我重新买了白天的课。','','','后来');
   if(c==='X91')putPair('qbr.xj',i,'分开住了一个月，约好每周一起吃两顿饭。','','','后来');
   if(c==='P90')putPair('xcx.jp',i,'他们又谈了两个月。冬天在东京，给这段异地恋画上了句号。','','','后来')
  }
 }
 return events
}
const tiePeople='lq ts bq xcx qbr xj mg lmp xq fy jj hh'.split(' ');
const labelFor=w=>w==='xj'?'凶鸡':w==='jp'?'东京女友':names[w];
function ties(spec=''){
 const live=s?.root==='M00'&&!!f,events=live?livedTies(trail,s.i,s.deals,s.free):{};
 const [center,to,at]=spec.split('~');
 if(center==='all')return '<div class="tietop">'+btn('ties:lq','‹　回到关系图','soft')+'<small>只列出最初的关系</small></div>'+allTies();
 const who=links.some(([a,b])=>a===center||b===center)?center:'lq';
 const related=links.filter(([a,b])=>a===who||b===who).map(([a,b,base])=>{
   const other=a===who?b:a,history=events[tieKey(who,other)]||[];
   return {other,base,history,time:history.at(-1)?.i??-1}
 }).sort((a,b)=>b.time-a.time);
 const current=related.find(node=>node.other===to)||related[0],other=current.other;
 const history=current.history,n=history.length,spot=clamp(at&&Number.isInteger(+at)?+at:n,0,n);
 const event=history[spot-1],where=event&&chapters[event.ch];
 const selector=key=>'ties:'+who+'~'+other+'~'+key;
 const by=event?.who?names[event.who]:'我';
 let paper=event?.quote?`<div class="tiequote"><small>${event.tag}${event.who?'　·　'+by:''}</small><p>${attr(event.quote)}</p></div>`:'';
 const extra=ids.includes(who)?'':[who];
 const chips=[...extra,...tiePeople].map(w=>btn('ties:'+w,member(w)+'<span>'+labelFor(w)+'</span>','tiechip'+(w===who?' active':''),false,'围绕'+names[w]+'看关系','aria-pressed="'+(w===who)+'"')).join('');
 const more=related.map(row=>{
  let w=row.other,len=row.history.length;
  return btn('ties:'+who+'~'+w,member(w)+`<span>${labelFor(w)}</span>${len?'<em>'+len+'</em>':''}`,'tienode'+(w===other?' focus':''),false,'查看与'+names[w]+'的关系','aria-pressed="'+(w===other)+'"')
 }).join('');
 const subtitle=where?where.time+'　·　'+where.place:'他们原来的关系';
 const body=event?event.note:current.base;
 const txt=spot?(spot===n?(event.tag==='后来'||!event.quote?event.tag:'最近一次'):'当时'):'起初';
 const prev=btn(selector(spot-1),'‹','tiepage',!spot,'往前翻一条'),next=btn(selector(spot+1),'›','tiepage',spot===n,'往后翻一条');
 return `<div class="tietop"><span>${live?'点头像，看这轮发生的事':'回水巷　·　最初的关系'}</span>${btn('ties:all','全部关系　›','tiny')}</div>
 <div class="tiepeople scroll">${chips}</div>
 <div class="tiemesh"><section class="tiemap"><div class="tiecenter">${member(who)}<strong>${labelFor(who)}</strong><span>和谁</span></div><div class="tiepaths scroll">${more}</div></section>
 <article class="tiestory" aria-live="polite">
  <header>${img(event?.bg||'bg_river_night','tiewide')}<span>${attr(subtitle)}</span><h3>${names[who]}　×　${names[other]}</h3></header>
  <div class="tieinside">
   <div class="tiepages"><b>${txt}</b>${n?`<div>${prev}<small>${spot?spot+' / '+n:'起初'}</small>${next}</div>`:''}</div>
   <p class="tienote">${attr(body)}</p>${paper}
   ${!event&&!n?'<p class="tiewait">故事走到他们这儿时，再回来翻翻。</p>':''}
   <div class="tiebottom">${pairGroup()?btn('pairChat:'+tieKey(who,other),'群里聊','soft tieask'):''}${btn('ties:'+other+'~'+who+'~'+spot,'看'+labelFor(other)+'的关系','soft')}${btn(other==='group'?'roster':'person:'+other,other==='group'?'看群成员':'人物名片','solid')}</div>
  </div>
 </article></div>`
}
function centerConnections(root){
 for(const item of root.querySelectorAll('.tiechip.active,.tienode.focus')){
  const outer=item.parentElement,l=outer.getBoundingClientRect(),r=item.getBoundingClientRect();
  const dx=(r.left+r.right-l.left-l.right)/2,dy=(r.top+r.bottom-l.top-l.bottom)/2;
  const factor=outer.offsetWidth/(l.width||outer.offsetWidth||1);
  if(outer.scrollWidth>outer.clientWidth+1)outer.scrollLeft+=dx*factor;
  if(outer.scrollHeight>outer.clientHeight+1)outer.scrollTop+=dy*factor
 }
}
