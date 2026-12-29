'use strict';
// 每个人在打字时有自己的脾气。固定台词和玩家文字始终走不同通道。
const smsPrompts={miss:'突然有点想你。',eat:'饿了。推荐个吃的？',ask:'我问你，人能把话说明白吗？',joke:'刚放了个屁。怎么才能礼貌地收回来？',pat:'拍一拍'};
const privateChat={
 ts:['哪种想？空腹还是饭后？','葱蒜都吃吗？不吃也给你加。我要吃。','你把「随便」卸载了就行。','别冲饭桌就行。我这口汤还挺贵的。','小心点，我这边全是汤。'],
 bq:['发定位。算了，先说想多久。','吃。别只喝杯冰美式给我看。','导航都能。你试试。','开窗。别再往座椅里使劲。','别摁喇叭。我在。'],
 xcx:['奇遇ですね。我正在想你什么时候闭嘴。','寿司。味噌汤可以续，别舔人家锅。','问得好。等我把「大丈夫」翻译明白了再通知你。','とりあえず、换气。您这个只能走航空件。','本次拍打产生的水花不予退款。'],
 qbr:['知道了。刚才那组数错了。因为你。','吃主食。我不查你。','要练。先说一句试试，我等着。','收腹。现在。','轻点。刚练完，酸。'],
 xj:['你先别动。我听一下家里是不是也有人说话。','给你蒸个蛋？有个条件，来洗碗。','你把语音按住。我把排气扇关了。','你留着。麻将桌上拿这个把派姐挤出去。','手别伸盒子里。亲人的那只今天脾气不好。'],
 lmp:['想我还是想我手里这张东风？','我给你报个四人桌，你把教母带上。','先学会报听。你胡了再来跟我装不会打？','建议开杠，杠上开窗。','手拿开。你该摸牌，别摸我好运气。'],
 mg:['不用想。把事情经过和具体日期发来。','吃亏。挺新鲜的，建议趁热。','能。我不喜欢你。轮到你了。','看到了。撤回也没用。','再拍就算你主动到案。'],
 xq:['想我就去跑两圈。一圈想，一圈戒。','蒸南瓜。别告诉碳水我问你吃了几斤。','能。我老婆问我几点回来，我从来只报一个数。','配速快点就追不上你了。','别震了。马上给我震出个久坐提醒。'],
 fy:['我用铅笔记下来。怕你明天让我擦。','巷口那家汤包。凉之前，请先把衬衫领子摘下来。','有人说到嘴软，也没说对一个名字。','今天的风，真不该在这一带停。','写歪了。这个逗号暂时算在你头上。'],
 hh:['哥们，找我有事就直说。','我带了两个饭团。没给司机留。一个也没有。','说不明白的我塞在口袋里了。带刺，有点扎。','上风口归我。你爱上哪儿上哪儿。','嘘。花粉要掉了。'],
 jj:['还在。你别截图。','看到街角那辆三轮车了吗。左边那锅好吃。','我打了好多次「其实」。','……你活着挺好的。','看见了。别在群里找我。'],
 brunch:['lmp 请说清楚，想我们三个里哪一个。','ts 报个预算，小数点算热量。','mg 把人数、忌口、集合时间打在一条里。','ts 我请你出去。你负责打包。','lmp 拍一下算你请一杯。'],
 roaches:['xj 想领哪一只？附送半片黄瓜。','xcx 今日菜单，麦麸。您吃还是它吃？','xj 它们都是用触角说话的。我们人类好麻烦。','xcx 建议关紧饲养箱，保护本地物种。','xj 等下。刚哄睡。'],
 allies:['mg 当事人不要私联陪审团。','ts 我点外卖了。你的筷子自己掰。','bq 可以。几分到，几点走。','mg 容我把这一条单列。','lmp 散会了吗？我可以去杠牌了吗？']
};
const giftLines={
 ts:['一分？你这是买了根葱毛？','五块二。又把一句话省下来了。','减肥第六十六次取得阶段性胜利。','收到，挑一家咱俩都没吃过的。难啊。','这数我认识。别靠小数点糊弄我。'],
 bq:['这点油，滴眼睛里吗。','发错了？我等两分钟。','收到。两位黑师傅都有份。','不是车费吧。','别发这个。会当真。'],
 xcx:['一円都换不到，谢谢惠顾。','这个数。日语里我就装看不懂了。','六六大順。三个六成功入水。','一份双人寿司。算术我还是会的。','我有女朋友。你也知道这个像什么。'],
 qbr:['这是我最轻的一只哑铃。','想听我念出来？不念。','今天六点六六分，来练。开玩笑的。','好，下次补给我带。','这个不能算课费。咱俩说清楚。'],
 xj:['够买它们一根胡子。','我声音低，你靠近点，我念一次。','太雷霆了，打两圈让你赢回去。','今晚多蒸一只蛋。','一生一世啊。麻将馆也没开这么久。'],
 lmp:['一分也是我赢。','哦哟。你要我转交给谁？','杠。手气我就收下了。','够开个小包。你来补位。','知道了。小情侣以后别找我中转了。'],
 mg:['收到。你的诚意按市价结清。','误发，对吧？给你留个台阶。','行。比你的承诺好兑现。','饭钱归饭钱，账归账。','你最好是来还钱的。'],
 xq:['这笔得怎么跟我老婆交代呢。','报告过了。她说这孩子就爱胡闹。','家属说你有前途。','够买一箱鸡蛋。谢谢李总。','麻烦改一下备注。我家要对账。'],
 fy:['我夹在书里，这一页可算有人翻过。','念了一遍。怕误会，没敢再念。','好兆头，我留到散场用。','下回见面我带两卷胶片。','我记了，名字写全了。别赖。'],
 hh:['够找一片花瓣给你。','你找错人啦。','六枝？我只拿一枝。','行，换个不漏水的瓶子。','往回走两步，认认真真看眼人名。'],
 jj:['能收到。','你别拿我试这个。','看见了。谢谢。','留着吃饭。','数太大，容易被发现。']
};
const voiceNotes={
 ts:['我在买东西。有个烧饼长得特别像你，翻个面也没熟。','你忙。我把刚才那句咽下去了。','行。凉了就给我自己吃。'],
 bq:['我刚停下。你听，后面那两声是它们。第三声才是我。','下次告诉我几点。','我到地方再打。'],
 xcx:['もしもし。啊，通了。完了，刚才想说的全蒸发了。','下次记得接，电话没有撤回键。','どうしたの。没事的话我先挂了。'],
 qbr:['不讲课。就听你那边的声音。你不用找话。','好。我先去上课。','你忙完再说。'],
 xj:['我把电视关了。你讲，我听着。哪怕你数一数楼梯。','挂得好快，我连一声「喂」都没打完。','好，又听了一遍铃声。']
};
const cutSays={ts:'醋还留着。你先别往里兑水了。',bq:'加回来了。',xcx:'水冲回来一只李强。',qbr:'下回别这样。',xj:'喂。还是能找到你。',lmp:'别折腾了，缺一。',mg:'说。',fy:'擦掉的字是会留印子的。',xq:'你这运动量也算有氧。',hh:'别拿朋友开这种玩笑。',jj:'留着吧。'};
const callKeys=['talk','speaker','mute','decline'];
const phoneActive=()=>!!(mode==='play'&&s?.root==='M00'&&allowSignal(f));
const nextOrder=()=>1+Math.max(0,...[...s.signals||[],...s.free||[],...s.deals||[]].filter(x=>x.at===s.i).map(x=>x.seq||0));
const allSignals=()=>s?.signals||[];
const foundAction=(k,w='',c='')=>allSignals().find(x=>x.k===k&&(!w||w===x.w)&&(!c||x.c===c));
const shownName=(w,list=allSignals())=>noteFor(w,list)||names[w];
const jjAway=base=>!base.v.letter||base.v.letter==='rush'&&base.ch.no<starts.F01;
const txCut=w=>f.v['cut_'+w]==='y';
const smallGroupMembers=w=>{
 const ids=extraRooms[w][1];
 if(w!=='roaches')return ids;
 const last=trail.slice(0,s.i+1).findLast(x=>x.room==='roaches'&&x.who==='sys'&&x.txt.includes('乔不热'));
 return last?.txt.includes('退出')?ids.filter(i=>i!=='qbr'):ids
};
function roomPortrait(w){let list=smallGroupMembers(w).slice(0,9);return '<span class="groupav microav '+(list.length<5?'mini':'')+'">'+list.map(k=>av(k)).join('')+'</span>'}
function roomTitle(w,owner='lq'){
 if(w==='group')return names.group+(f?.ch.id==='E01'?' (11)':f?.ch.id==='E08'&&trail.slice(0,s.i+1).some(t=>t.ch.id==='E08'&&t.who==='sys'&&t.txt==='群主已解散该群聊')?' · 已解散':' (12)');
 if(hasRoom(w))return names[w]+' ('+smallGroupMembers(w).length+')';
 return owner==='lq'?shownName(w):names[w];
}
function typingTitle(){
 const head=play.querySelector('.wx.live:not(.bursts) .wxnav b');if(!head||!f?.room)return;
 if(wxOwner(f)!=='lq'||!canChatIDs.includes(f.room))return;
 let other=trail[s.i+1];
 const upcoming=!pref.calm&&!chatHold&&f.type==='chat'&&other?.type==='chat'&&other.room===f.room&&other.who===f.room&&other.ch.id===f.ch.id;
 head.textContent=upcoming?'对方正在输入…':roomTitle(f.room);
 head.classList.toggle('is-writing',upcoming)
}
function personalRows(i,x,free,deals){
 const moments=[];
 for(const a of free||[])if(a.tag===String(x.no))moments.push([a.seq||0,asideRows(a,x)]);
 for(const e of deals)if(e.at===i)moments.push([e.seq||0,dealRows(e,x)]);
 for(const ev of allSignals())if(ev.at===i&&ev.ref===x.no)moments.push([ev.seq||0,signalRows(ev,x)]);
 return moments.sort((a,b)=>a[0]-b[0]).flatMap(a=>a[1])
}
function smsReply(x,frame){
 const {w,c}=x;
 const casual=privateChat[w][Object.keys(smsPrompts).indexOf(c)];
 let before=allSignals().filter(z=>z.k==='msg'&&z.w===w&&z.c===c&&(z.at<x.at||z.at===x.at&&z.seq<x.seq)).length;
 if(before){
  if(before===1)return hasRoom(w)?(w==='allies'?'mg 上一条已经入档。':w==='brunch'?'mg 同一道菜点两遍？':'xcx 复读机也要按时通风。'):w==='bq'?'看见了。':w==='ts'?'刷新不出第二份。':w==='jj'?'嗯。':'你是不是听见回音了？';
  return ''
 }
 if(w==='ts'&&c==='eat'&&frame.v.food)return ({noodle:'刚还说第二撮葱给你留着。连油一块儿给你拌了？',cake:'还惦记那圈焦边？快，出锅两分钟内最好吃。',bento:'还要双拼？这次别把那些鸭皮跟我抢。'})[frame.v.food];
 if(w==='bq'&&c==='miss'&&frame.v.waitcar==='lie')return '五分钟的那种？';
 if(w==='xcx'&&c==='eat'&&frame.v.salmon)return ({fish:'三文鱼？这回不用等视频。',egg:'又想一人半块玉子烧了？',soy:'分开蘸吧。上回那瓶酱油总算用完了。'})[frame.v.salmon];
 if(w==='xj'&&c==='ask'&&frame.v.quietX==='listen')return '能。你那天坐在我旁边没插话，我就能。';
 if(w==='qbr'&&c==='ask'&&frame.v.breath==='why')return '你那天问我想留下谁。我还在学怎么说。';
 if(w==='xq'&&(hoursAt(frame)>=21||hoursAt(frame)<6))return '［自动回复］已到家。再震我就被我老婆发现我没睡了。';
 return casual
}
function signalRows(x,frame){
 const {w,k,c,o}=x,list=[];
 const push=(who,txt,room=w,extra={})=>list.push({type:'chat',ch:frame.ch,room,who,txt,typed:true,owner:'lq',optional:true,...extra});
 const line=t=>push(t.split(' ')[0],t.slice(t.indexOf(' ')+1));
 if(k==='msg'){
  if(c==='pat')push('sys',hasRoom(w)?'你拍了拍群里的桌子。':'你拍了拍「'+names[w]+'」的'+(pats[w]?.[0]||'肩膀'));
  else push('lq',x.t||smsPrompts[c]);
  if(w==='jj'&&jjAway(frame)){push('sys','消息已经送达。没有人回。');return list}
  let reply=smsReply(x,frame);
  if(!reply)push('sys','消息停在这里。');
  else if(hasRoom(w))line(reply);else push(w,reply)
 }
 if(k==='gift'){
  let cash=redMoney[c],title='¥'+cash+'　'+({cent:'攒一点',small:'给你',lucky:'手气好',dinner:'一起吃饭',big:'慢慢花'})[c];
  push('lq','［专属红包］'+names[w]+'　'+title,'group',{red:title,target:w});
  push('sys',names[w]+'领取了你的专属红包','group');
  push(w,giftLines[w][Object.keys(redMoney).indexOf(c)]);
 }
 if(k==='grab'){
  const cash=extraMoney(frame.v).toFixed(2);
  push('xj','［拼手气红包］餐桌上落下的钢镚','group',{red:'餐桌上落下的钢镚'});
  push('sys','你领取了抖动的凶鸡的红包　¥'+cash);
  push('xj',+cash>.99?'你这手气，钱留着打麻将输给我吧。':'李强，大声念出来，又是发家致富的一天。');
 }
 if(k==='vote'){
  push('lq','［投票］'+toyPoll[c][0]+'　我投了「'+toyPoll[c][1][o]+'」','group',{poll:x});
  for(const t of toyPoll[c][2])line(t);
  push('lq',['我先去水池里泡一泡。','我先保证这条消息是真的。','随口一问，先不下单。'][Object.keys(toyPoll).indexOf(c)])
 }
 if(k==='ring'){
  push('sys',c==='decline'?'已拒绝':c==='mute'?'未接听':c==='speaker'?'语音通话　00:51　·　免提':'语音通话　00:38');
  if(c==='speaker')push('lq',o?'你介意开免提吗？'+names[o]+'也在。':'我一个人，开免提了。');
  push(w,(c==='speaker'?'可以。':'')+voiceNotes[w][c==='decline'?1:c==='mute'?2:0]);
  if(c==='speaker'&&o)push('sys',names[o]+'也听到了这一句。');
 }
 if(k==='risk'){
  if(o==='keep'){push('lq',alarmTexts[c][0]);for(const r of alarmTexts[c].slice(1))line(r)}
  else{push('sys','你撤回了一条消息');if(o==='caught')push('mg','截到了。你要不要给我解释一下？')}
 }
 if(k==='secret'){
  push('lq',({deny:'手滑。图是假的。',sorry:'那句我发的。对不起，没想过别人看了什么感受。',later:'先放放，等我想好再说。'})[c],'mg');
  push('mg',({deny:'你先说手滑，再说是假的。我把这两句放一块。',sorry:'我先收着这句。别人想不想原谅你你自己去问。',later:'行。又多一条「等」。'})[c],'mg')
 }
 if(k==='drop')push('sys','已删除联系人。群里仍可临时联系。');
 if(k==='add'){
  push('lq',c==='sorry'?'刚才乱删人是我不对。你愿意加回来吗？':'加回来吧？');
  const ok=frame.v['cut_'+w]==='rejoined';
  push('sys',ok?'已通过朋友验证':'对方没有通过朋友验证');
  if(ok)push(w,cutSays[w])
 }
 if(k==='reveal'){
  const before=allSignals().filter(t=>t.at<x.at||t.at===x.at&&t.seq<x.seq);
  push('lq','［分享名片截图］备注　'+shownName(w,before));
  push(w,({mg:'收到，作为证据保管。',bq:'截图里我看到了。',ts:'我名字后头那点空地方是留给谁的？',xcx:'输入法会暴露很多东西。',qbr:'嗯。我看了两遍。',xj:'你念给我听一下。'})[w]||'哦，原来你手机里我叫这个。')
 }
 return list
}
function packetBubble(x){
 return '<div class="moneycard"><div><i>福</i><b>'+(x.target?'给'+names[x.target]:'拼手气红包')+'<small>'+attr(x.red)+'</small></b></div><span>微信红包　·　已领取</span></div>'
}
function miniBallot(x){
 let [title,opts]=toyPoll[x.c],scores=({best:[2,4,1],lie:[3,2,3],food:[3,4,1]})[x.c].map((n,i)=>n+(+x.o===i?1:0)),total=scores.reduce((a,b)=>a+b,0);
 return '<div class="poll completed playpoll"><div class="pollhead"><b>'+title+'</b><small>李强发起投票 · '+total+' 人参与</small></div>'+opts.map((t,i)=>'<div class="pollitem '+(+x.o===i?'voted':'')+'" style="--votes:'+Math.round(100*scores[i]/total)+'%"><span>'+(+x.o===i?'✓ ':'')+t+'</span><b>'+scores[i]+' 票</b></div>').join('')+'</div>'
}

const mobileGift=x=>x.k==='gift'||x.k==='grab';
const wallOptions={all:'所有朋友',only:'仅给对方看',hide:'不给对方看',self:'私密，只有我',forgot:'忘了勾选屏蔽'};
const foodShort={noodle:'葱油拌面',cake:'焦边年糕',bento:'叉烧烤鸭双拼便当'};
const postPic=(c,z)=>c==='fog'?'pic_night':c==='photo'?'pic_table':photoRef.food[z.v.food];
function myCaption(c,z){return c==='dish'?foodShort[z.v.food]+'。'+postSubjects.dish:postSubjects[c]}
function canSee(x,w){return x.o!=='self'&&(x.o!=='only'||x.w===w)&&(x.o!=='hide'||x.w!==w)}
function myWallItem(x){
 const z=trail[x.at],pic=postPic(x.c,z);
 const view=({all:'公开',self:'仅自己可见',hide:'不给'+names[x.w]+'看',only:'仅'+names[x.w]+'可见',forgot:'公开　·　漏勾了'+names[x.w]})[x.o];
 const plate=({noodle:'葱油拌面不能只拌上半碗。给我翻到底。',cake:'谁给你留的那圈焦边，往右边拍点。',bento:'把盖子里那点饭也刮下来。沾了鸭油的。'})[z.v.food];
 const first={ts:x.c==='dish'?plate:'我以为你只给我一个人看。',bq:'这个地方。我去过。',xcx:'你居然会用句号。',qbr:'看见了。',xj:'要不要我到门口接一下你？'};
 const mask=x.o==='forgot';
 const replies=[[x.w,mask?'我也能看见。你是不是忘了什么？':first[x.w]],['lmp',x.c==='dish'?'发地址啊！':'拍照的是谁？'],['fy',x.c==='photo'?'原来你还留着。':'回水巷的天气，今天很好。']];
 const whenPosted=momentsInTime.get(x)||z.v;
 let active=replies.filter(([w])=>canSee(x,w)&&whenPosted['cut_'+w]!=='y');
 return '<article class="wall-post mycard">'+btn('person:lq',av('lq'),'wall-owner')+'<div class="wall-copy"><strong>李强</strong><p>'+attr(x.t||myCaption(x.c,z))+'</p>'+btn('zoom:'+pic,img(pic,'wall-photo'),'wall-image')+'<div class="postbar"><small>'+z.ch.time+'　·　'+view+'</small></div>'+(active.length?'<div class="postreply">'+active.map(([k,t])=>peerLine(k,t)).join('')+'</div>':'')+'</div></article>'
}
function personalWall(){
 const made=allSignals().filter(x=>x.k==='post');
 return (phoneActive()?btn('publishWx',ic('camera')+' 发一条朋友圈　'+made.length+' / 3','wx-publish',made.length>=3):'')+made.slice().reverse().map(myWallItem).join('')
}
const phoneDock=()=>phoneActive()?btn('pocket',ic('plus')+'<span><b>发消息</b>　红包、电话、投票、朋友圈</span><i>›</i>','phone-dock'):'';
const phoneFriend=w=>!phoneActive()||!canChatIDs.includes(w)?'':'<div class="friendtools">'+(shownName(w)!==names[w]?'<span>备注　'+attr(shownName(w))+'</span>':'')+btn('moreWx:'+w,(txCut(w)?'重新添加':'发消息')+' · 更多','solid')+'</div>';
function actionAllowed(k,w,c='',o=''){
 let raw=parseSignal({k,w,c,at:s.i,ref:f.no,o});
 return phoneActive()&&raw&&approvedSignal(raw,f)&&(!signalKey(raw)||!allSignals().some(x=>signalKey(raw)===signalKey(x)))&&allSignals().length<116
}
function eligibility(room){
 return room==='group'?groupLive():dmPeers.has(room)&&actionAllowed('msg',room,'ask')
}
function putSignal(data){
 if(!phoneActive())return;
 let x=parseSignal({...data,at:s.i,ref:f.no,seq:nextOrder()});
 if(!x||!actionAllowed(x.k,x.w,x.c,x.o)){hint(allSignals().length>=116?'这周的手机日志已满。':'这次操作已结束。');return}
 const newState={...s,signals:[...allSignals(),x]};
 const freshTrail=playthrough(newState);
 if(freshTrail[s.i]?.no!==f.no||freshTrail.accepted.length!==newState.signals.length){hint('这一刻正在转场，稍后再试。');return}
 newState.signals=freshTrail.accepted;s=newState;trail=freshTrail;f=trail[s.i];
 if(x.k==='msg'&&x.c==='pat'&&canChatIDs.includes(x.w)){recorded(lib.echoes,x.w);saveLib(true)}
 checkpoint('auto');if(f.key==='route')checkpoint('branch');
 refreshMobile();return allSignals().at(-1)
}
function refreshMobile(){
 const m=play.querySelector('.wx.live .msgs');if(m&&f.room&&f.room!=='jp'){
  let rows=byRoom(f.room,wxOwner(f));
  m.innerHTML=rows.map((x,i)=>bubble(x,rows[i-1])).join('');m.scrollTop=m.scrollHeight;
  const title=play.querySelector('.wxnav b');if(title)title.textContent=roomTitle(f.room,wxOwner(f));
  typingTitle()
 }
 if(!boxmode&&panel)refreshPanel(panel!=='thread')
}
function changeInSignals(x,before){
 if(!pref.points)return '';
 const show=(title,a,b)=>a===b?'':'<i class="'+(b>a?'':'less')+'">'+title+' '+(b>a?'+':'')+(b-a)+'</i>';
 let text='';
 for(const w of ids){
  let diff=show(userTone(w),before[w],f.a[w]);
  if(heroes.includes(w))for(let [k,t] of axes)diff+=show(t,before[k+'_'+w],f.a[k+'_'+w]);
  if(diff)text+='<span>'+names[w]+' '+diff+'</span>'
 }
 return text?'<div class="signal-score">'+text+'</div>':''
}
function presentSignal(data){
 const before=f.a;
 if(boxmode)closePop(false);
 const x=putSignal(data);if(!x){if(!panel)schedule();return}
 fx('out');
 if(x.k==='post'){openPanel('wall');return}
 if(x.k==='note'){hint(x.t?'已改为 '+x.t:'已恢复原名');showActions(x.w);return}
 const changes=changeInSignals(x,before);
 receiptWx(x,changes);
}
let receiptTimer,undoEntry,undoSince,alarmSince,alarmToken;
function finishPocket(kind){
 clearTimeout(receiptTimer);clearInterval(timers.left);clearTimeout(timers.retract);
 if(kind==='aside')undoEntry=null;
 if(kind==='pendingWx')alarmToken=null;
}
function receiptWx(x,changes){
 const rows=signalRows(x,f);let cursor=0;
 let who=(x.k==='gift'||x.k==='grab'||x.k==='vote'||x.k==='risk')?'group':x.k==='secret'?'mg':x.w;
 const receiptTitle=mobileGift(x)?'红包详情':roomTitle(who);
 const where=x.k==='gift'?x.w:who;
 const additional=x.k==='risk'&&x.o==='caught'?btn('proofWx','回 Maggie','wxsubmit'):x.k==='msg'?btn('sideMsg:'+x.w,'再聊一句','wxsubmit'):btn('thread:'+where+'@lq','看聊天','wxsubmit');
 pop('showWx','<div class="receipt-in"><header class="wxnav">'+btn('popBack','‹','wxback',false,'返回')+'<b>'+attr(receiptTitle)+'</b>'+btn('revealAll','收齐','wxend')+'</header><div class="wxfold msgs scroll" id="deliveryLog"></div><div id="msgDone" hidden>'+changes+'<div class="wxrow">'+btn('popBack','收起','wxquiet')+additional+'</div></div></div>');
 const list=$('deliveryLog'),title=box.querySelector('.wxnav b');
 const arrive=(instant=false)=>{
  if(boxmode!=='showWx'||list!==$('deliveryLog'))return;
  list.querySelector('.writing-now')?.remove();
  do{
   let r=rows[cursor];if(!r)break;
   if(cursor&&r.room!==rows[cursor-1].room)list.insertAdjacentHTML('beforeend','<div class="timegap">来自 '+attr(roomTitle(r.room))+' 的私聊</div>');
   list.insertAdjacentHTML('beforeend',bubble(r,rows[cursor-1],!instant));
   if(!instant&&r.who!=='lq')fx('in');
   cursor++;
  }while(instant&&cursor<rows.length);
  let next=rows[cursor];
  if(next){
    if(next.who!=='sys'&&next.who!=='lq'){
     if(next.room!=='group'&&!hasRoom(next.room))title.textContent='对方正在输入…';
     else list.insertAdjacentHTML('beforeend','<div class="writing-now">'+names[next.who]+' 正在输入…</div>')
    }
    receiptTimer=setTimeout(()=>arrive(),clamp(520+next.txt.length*33,570,1580)/pref.msg)
  }else{
   title.textContent=receiptTitle;$('msgDone').hidden=false;box.querySelector('[data-act=revealAll]').hidden=true
  }
  list.scrollTop=list.scrollHeight;
 };
 box.querySelector('[data-act=revealAll]').onclick=()=>{clearTimeout(receiptTimer);arrive(true)};
 arrive()
}

// 从群会话、名片、会话列表都可以走进手机。面板不消耗故事时间。
function lawLedger(z=f){
 const v=z.v,rows=[];
 if(v.found==='y')rows.push(['上周五 22:08',v.trace==='public'?'本人对时，约好以后失约 '+letDown(v)+' 次。':v.trace==='erase'?'群里的时间表，我看到了。':'派姐见到过他。还有人等了个空。']);
 if(v.repair==='joke')rows.push(['上周五 · 群聊','证人还没说完，他问周六打不打牌。']);
 if(v.gotShot==='y')rows.push(['撤回截图','内容不转。'+(({sorry:'收到本人道歉。',deny:'他说手滑，又说图片是假的。',later:'解释待补。'})[v.mgCase]||'尚未说明。')]);
 if(v.proof)rows.push(['交房日下午',({lie:'认不出自己发的东西。',yes:'已承认。',silent:'推到晚上。'})[v.proof]]);
 if(v.ally&&v.waitcar==='lie')rows.push(['周三 · 本人陈述','蓝桥等了七十九分钟。下次请用表，别用嘴。']);
 if(v.ally==='deny')rows.push(['周三 · 小群','当事人坚持五个人都看错了。']);
 if(v.heard==='mg')rows.push(['免提','我听见过一次通话，只听到那一句。']);
 if(v.labelSeen==='mg')rows.push(['私聊','他自己把备注截给了我。']);
 return rows
}
function ledgerHtml(){
 const record=lawLedger();
 return '<div class="law-head">'+av('mg')+'<span>Maggie 的备忘<br><small>她亲眼见到或当事人说过的事</small></span></div>'+
 (record.length?record.map(([a,b])=>'<p class="proof"><b>'+a+'</b>'+b+'</p>').join(''):'<p class="clean-sheet">暂无记录。嘴上干净，挺好。</p>')+
 (f.v.gotShot==='y'&&!f.v.mgCase?btn('proofWx','回复她的截图','proofaction'):'')
}
function pocket(){
 if(!phoneActive())return '';
 const notSeen=allSignals().length===0,oneGift=!!foundAction('grab'),unlocked=Object.keys(extraRooms).filter(w=>eligibility(w));
 let grid=[
 ['free','chat','群里说话',!groupLive()],['cashWx','heart_talk','专属红包'],['luckyWx','win',oneGift?'已领取':'抢红包',oneGift],['pollWx','list','发起投票',allSignals().filter(x=>x.k==='vote').length===3],
 ['spillWx','undo','限时撤回',allSignals().filter(x=>x.k==='risk').length===3],['publishWx','camera','朋友圈',allSignals().filter(x=>x.k==='post').length===3],['ringWx','phone','语音来电'],['memoryWx','notes','她的备忘']];
 return '<div class="pocket-page"><div class="live-key">'+avatarGroup()+'<b>恶搞之家 (12)<small>'+f.ch.time+'　·　'+(notSeen?'第一条，你想发给谁？':'发送时刻保留在本周记录里')+'</small></b>'+btn('thread:group@lq','进群　›','textlink')+'</div><div class="pocket-grid">'+grid.map(([a,k,name,d])=>btn(a,'<i>'+ic(k)+'</i>'+name,'pk-'+a,!!d)).join('')+'</div>'+
 (f.v.gotShot==='y'&&!f.v.mgCase?btn('proofWx',av('mg')+' 截到了。你要不要解释一下？　›','pk-news'):'')+
 (unlocked.length?'<div class="pk-sub">'+unlocked.map(w=>btn('moreWx:'+w,roomPortrait(w)+'<span>'+names[w]+'</span><em>›</em>')).join('')+'</div>':'')+
 '<h4>朋友　<small>私聊 · 备注 · 添加与删除</small></h4><div class="pk-contacts">'+canChatIDs.map(w=>btn('moreWx:'+w,av(w)+'<span>'+attr(shownName(w))+'</span>'+(txCut(w)?'<em>未添加</em>':'')+(w==='jj'&&jjAway(f)?'<em>离线</em>':''))).join('')+'</div>'+
 '<p class="only-game">剧情里的手机。金额只用于演出，消息留在本机。周五上桌后可以翻看记录。</p></div>'
}
titles.pocket='发消息';bodies.pocket=pocket;
function wirePocket(){let target=sheet.querySelector('.pocket-page');if(target)target.dataset.at=s.i}
function wxStack(title,body,sub='',back='popBack'){
 pop('composeWx','<header class="wxnav">'+btn(back,'‹','wxback',false,'返回')+'<b>'+attr(title)+'</b>'+btn('popBack','收起','wxend')+'</header><div class="compose-inner scroll">'+(sub?'<p class="tipline">'+attr(sub)+'</p>':'')+body+'</div>')
}
const wxChoice=(act,label,sub='',disabled=false,cl='')=>btn(act,'<span>'+label+(sub?'<small>'+attr(sub)+'</small>':'')+'</span><i>›</i>','wx-choice '+cl,!!disabled);
function showActions(w){
 if(!phoneActive())return;
 if(w==='group'){openPanel('pocket');return}
 if(!(dmPeers.has(w)))return;
 const group=hasRoom(w),cut=txCut(w);
 let make=canChatIDs.includes(w)&&(!jjAway(f)||w!=='jj');
 let same=nearbyAt(f).includes(w);
 const entry=btn('thread:'+w+'@lq',member(w)+'<span><b>'+attr(roomTitle(w))+'</b><small>'+(group?'群聊':names[w])+'　·　查看聊天记录</small></span><em>›</em>','contact-lane');
 let body=entry;
 if(cut){
   body+=wxChoice('againWx:'+w,'重新添加',foundAction('add',w)?'对方没有通过验证。给他一点时间。':'重新加回需对方同意',!!foundAction('add',w));
 }else{
   const unlocked=eligibility(w);
   body+=wxChoice('sideMsg:'+w,'发消息',unlocked?'选择话题，或自己打字':'先等群里说完第一句话',!unlocked);
   if(group)body+=wxChoice('membersWx:'+w,'群成员');
   if(!group){
    body+=wxChoice('cashWx:'+w,'发专属红包',foundAction('gift',w)?'这周已发过':'群里指定一个人领取',!make||!!foundAction('gift',w));
    if(heroes.includes(w))body+=wxChoice('ringWx:'+w,'语音来电',same?'就在旁边，直接跟对方说吧':foundAction('ring',w)?'已经回过这次电话':'请对方打过来',same||!!foundAction('ring',w));
   }
 }
 if(!group)body+=wxChoice('remarkWx:'+w,'设置备注',shownName(w)!==names[w]?shownName(w):'只在这台手机上显示')+
 (f.v['label_'+w]==='y'&&!cut?wxChoice('leakWx:'+w,'把名片截图发给本人','对方会看到你的备注',!make||!!foundAction('reveal',w)):'')+
 (w==='mg'?wxChoice('memoryWx','Maggie 的备忘',lawLedger().length+' 条'):'')+
 (cut?'':wxChoice('removeWx:'+w,'删除联系人','原群聊及记录保留',!make||!!foundAction('drop',w),'bad'));
 wxStack('聊天信息',body)
}
function tapMembers(w){
 const list=smallGroupMembers(w);
 wxStack(names[w],'<div class="pk-contacts">'+list.map(k=>btn('person:'+k,av(k)+'<span>'+names[k]+'</span>')).join('')+'</div>',w==='offstage'?'复语只把这三句话转给了你。':'当前 '+list.length+' 人')
}
function tapSms(w){
 if(w==='group'){if(boxmode)closePop(false);asideStart();return}
 if(txCut(w))return showActions(w);
 if(!eligibility(w)){hint('先等第一轮对话结束');return}
 const chips=Object.entries(smsPrompts).map(([key,t])=>wxChoice('directWx:'+w+'|'+key,t,allSignals().some(x=>x.k==='msg'&&x.w===w&&x.c===key)?'上次已经说过，可能不会再回':'')).join('');
 wxStack(roomTitle(w),'<div class="wx-inputline"><input id="directLine" maxlength="48" placeholder="自己说一句…" aria-label="消息内容" autocomplete="off">'+btn('chooseDirect:'+w,'发送','wxsubmit')+'</div>'+chips,'选一句直接发，自己写的可先确认语气。','moreWx:'+w)
}
let inputDraft='';
function pickDirect(w){
 let t=serialText($('directLine')?.value);if(!t){hint('先写一句吧');return}
 inputDraft=t;
 const options={miss:'表达想念',eat:'聊吃的',ask:'问感情',joke:'开个荤玩笑'};
 wxStack('这句话想表达什么？','<blockquote>'+attr(t)+'</blockquote>'+Object.entries(options).map(([k,v])=>wxChoice('sayDirect:'+w+'|'+k,v)).join(''),'将保留原文，按你选的语气接话。','sideMsg:'+w)
}
function chooseTarget(type){
 let call=type==='ring',whos=call?heroes:canChatIDs;
 wxStack(call?'邀请语音来电':'给谁发专属红包',whos.map(w=>{
   let last=foundAction(call?'ring':'gift',w);
   const near=call&&nearbyAt(f).includes(w),off=w==='jj'&&jjAway(f);
   const disable=!!last||near||off||txCut(w);
   return btn((call?'ringWx:':'cashWx:')+w,av(w)+'<span><b>'+attr(shownName(w))+'</b><small>'+(off?'暂时离线':txCut(w)?'还不是朋友':last?call?'已处理':'已领　¥'+redMoney[last.c]:near?'就在身边':call?'让对方打过来':'仅限本人领取')+'</small></span><i>›</i>','contact-lane',disable)
 }).join(''),call?'对方愿意在这一刻拨给你一次。':'每位朋友限一份，游戏内模拟金额。')
}

function sendCash(w){
 const choices=Object.entries(redMoney).map(([key,v])=>btn('payWx:'+w+'|'+key,'<b>¥ '+v+'</b><span>'+({cent:'攒一点',small:'给你',lucky:'手气好',dinner:'一起吃饭',big:'慢慢花'})[key]+'</span>','cashline')).join('');
 wxStack('专属红包','<div class="cash-card">'+av(w)+'<h3>给'+attr(shownName(w))+'</h3><p>恶搞之家里发，只有对方能领。</p></div><div class="cashrows">'+choices+'</div><p class="only-game">本周一次。选中即发送，纯剧情金额。</p>','','cashWx')
}
function shownCall(w,story=false){
 const onScreen=story?'bq':nearbyAt(f)[0];
 let which=i=>story?'pick:'+['answer','speaker','mute','hang'][i]:'voiceWx:'+w+'|'+callKeys[i];
 const actions=[['phone','接听'],['volume','问过再开免提'],['mute','静音等挂断'],['hangup',story?'挂断并发消息':'挂断']];
 return '<div class="speakcard">'+handset(f.ch.time)+'<div class="ring-up">'+av(w)+'<h2>'+attr(shownName(w))+'</h2><p>邀请你语音通话</p></div><p class="wholisten">'+(onScreen?names[onScreen]+' 就在身边，免提会被听见。':'耳边只剩手机的振动。')+'</p><div class="accept-list">'+[3,0,2,1].map(i=>btn(which(i),'<i>'+ic(actions[i][0])+'</i><span>'+actions[i][1]+'</span>','voice-v'+i,false,story?f.opts.find(o=>o.id===which(i).split(':')[1]).text:actions[i][1])).join('')+'</div><div class="homeindicator"></div></div>'
}
function incoming(){return '<section class="wx live ring-story">'+shownCall('ts',true)+'</section>'}
function showRelay(w){pop('ringWx',shownCall(w)+btn('popBack','×','wxcallclose',false,'取消'))}
function publishSide(c=''){
 if(!c)return wxStack('发一条朋友圈',Object.keys(postSubjects).map(k=>{
    let ready=actionAllowed('post','ts',k,'self'),picture=postPic(k,f);
    return btn('publishWx:'+k,(ready?img(picture):ic('lock'))+'<span>'+(k==='photo'?'散场照':k==='dish'?'我的那份':'回水巷的夜')+'<small>'+(ready?myCaption(k,f):foundAction('post','',k)?'已发布':'还没拍到')+'</small></span><i>›</i>','contact-lane',!ready)
 }).join(''),'一张照片发一次。选择谁可以看到。');
 if(!actionAllowed('post','ts',c,'all'))return;
 wxStack('发表','<div class="wx-wall-edit"><input id="newWords" value="'+attr(myCaption(c,f))+'" maxlength="48" aria-label="朋友圈配文" placeholder="这一刻的想法…">'+img(postPic(c,f))+'<label>与谁有关</label><div class="face-choices">'+heroes.map((w,i)=>btn('audience:'+w,av(w)+'<span>'+names[w]+'</span>',i?'':'picked',false,names[w],'aria-pressed="'+(!i)+'"')).join('')+'</div><label>谁可以看</label><div class="who-can">'+Object.entries(wallOptions).map(([key,name])=>btn('scopeWx:'+key,name,key==='all'?'picked':'',false,name,'aria-pressed="'+(key==='all')+'"')).join('')+'</div><p id="visibilityNote"></p>'+btn('sendMoment:'+c,'发表','wxsubmit')+'</div>','','publishWx');
 markScope()
}
function markScope(){
 const note=$('visibilityNote');if(!note)return;
 const w=box.querySelector('.face-choices .picked').dataset.act.split(':')[1],c=box.querySelector('.who-can .picked').dataset.act.split(':')[1];
 note.textContent=({self:'只有你能看见。',all:'所有朋友都能看到。',only:'仅'+names[w]+'可见。',hide:'朋友中，'+names[w]+'看不到。',forgot:'模拟手滑。原想屏蔽'+names[w]+'，实际会公开。'})[c]+(txCut(w)?' 对方已被删除。':'');
 const submit=box.querySelector('[data-act^="sendMoment:"]');
 submit.disabled=txCut(w)&&['forgot','only'].includes(c);
}
function tapPoll(c){
 if(!c)return wxStack('发起群投票',Object.entries(toyPoll).map(([k,p])=>wxChoice('pollWx:'+k,p[0],foundAction('vote','group',k)?'已发起':'匿名 · 单选',!!foundAction('vote','group',k))).join(''),'恶搞之家　·　图个乐，不会替你点菜。');
 wxStack('投给谁？',toyPoll[c][1].map((entry,i)=>wxChoice('castWx:'+c+'|'+i,entry)).join(''),toyPoll[c][0],'pollWx')
}
function startAlarm(c){
 if(!c)return wxStack('手滑了',Object.entries(alarmTexts).map(([k,a])=>wxChoice('alarmWx:'+k,a[0],foundAction('risk','group',k)?'已发送':'发到恶搞之家',!!foundAction('risk','group',k))).join(''),'点击发送。有八秒可以撤回，第三秒后 Maggie 会截图。');
 // 先落盘再开放撤回，关闭窗口也保留已发的消息。
 if(boxmode)closePop(false);
 let x=putSignal({k:'risk',w:'group',c,o:'keep'});if(!x)return;
 alarmToken=x;alarmSince=performance.now();fx('out');
 pop('pendingWx','<div class="receipt-in"><header class="wxnav"><span></span><b>恶搞之家 (12)</b><span></span></header><div class="msgs scroll wxfold">'+bubble(signalRows(x,f)[0],null,true)+'<p class="risk-reading" id="alarmRead"></p><div class="risk-line"><i id="alarmBar"></i></div></div><div class="wxrow">'+btn('finishAlarm:keep','留着','wxquiet')+btn('finishAlarm:recall','撤回','wxsubmit')+'</div></div>');
 let tick=()=>{
  if(!$('alarmRead'))return;
  let t=(performance.now()-alarmSince)/1000;
  if(t>=8){endAlarm(false);return}
  $('alarmRead').textContent=(t<3?'还没人接话。':'Maggie 已截屏。')+'　剩 '+Math.ceil(8-t)+' 秒';
  $('alarmBar').style.width=(100-t*12.5)+'%';
  $('alarmBar').classList.toggle('hot',t>=3)
 };tick();timers.left=setInterval(tick,70)
}
function endAlarm(undo){
 const x=alarmToken;if(!x||boxmode!=='pendingWx')return;
 const ms=performance.now()-alarmSince;
 let other=allSignals().slice(0,-1);
 if(!undo||ms>=8000){closePop(false);receiptWx(x,'');return}
 if(allSignals().at(-1)!==x)return;
 s.signals=other;trail=playthrough(s);f=trail[s.i];
 presentSignal({...x,o:ms<3000?'early':'caught'})
}
function clearRecallPrompt(){
 clearTimeout(timers.retract);undoEntry=null;
 const strip=box.querySelector('.asideCaption');
 if(strip)strip.textContent='群内闲聊 · 点头像提到对方，点文字引用'
}
function offerUndo(entry){
 clearTimeout(timers.retract);undoEntry=entry;undoSince=performance.now();
 const strip=box.querySelector('.asideCaption');
 if(!strip)return;
 strip.innerHTML='3 秒后可能被截图　'+btn('undoFree','撤回刚发的消息','aside-undo');
 timers.retract=setTimeout(()=>{
   if(undoEntry!==entry)return;
   strip.textContent='群内闲聊 · 点头像提到对方，点文字引用';undoEntry=null
 },10000)
}
function withdrawnRows(a,base){
 const stub={type:'chat',room:'group',owner:'lq',ch:base.ch,free:true,typed:true};
 const rows=[{...stub,who:'sys',txt:'你撤回了一条消息'}];
 if(a.undone==='caught')rows.push({...stub,who:'mg',txt:'手速比你快。图我先不发。'});
 return rows
}
function withdrawLast(){
 const a=undoEntry,el=$('sidetalk');if(!a||!el||a!==s.free.at(-1))return;
 const delay=performance.now()-undoSince;if(delay>10000)return;
 clearTimeout(timers.retract);clearTimeout(timers.smalltalk);undoEntry=null;
 const c=delay<3000?'early':'caught';
 s.free=s.free.slice(0,-1).concat([{kind:'talk',tag:a.tag,at:a.at,seq:a.seq,reply:0,text:'',topic:0,undone:c}]);
 if(c==='caught'&&!foundAction('recall','group','caught'))putSignal({k:'recall',w:'group',c});
 checkpoint('auto');freeLock=false;$('freetext').disabled=false;
 const items=byRoom('group').slice(-54);el.innerHTML=items.map((m,i)=>bubble(m,items[i-1],i===items.length-1)).join('');
 el.scrollTop=el.scrollHeight;
 box.querySelector('.asideCaption').textContent=c==='early'?'撤回了。群里安静了两秒。':'Maggie 留下了截图。';fx('in')
}

function pocketAction(a,id,el){
 if(a==='membersWx'&&hasRoom(id)){tapMembers(id);return true}
 if(!phoneActive())return false;
 const [w,c]=(id||'').split('|');
 const group=(k,c,o)=>presentSignal({k,w:'group',c,o});
 switch(a){
  case 'moreWx':showActions(w);break;
  case 'sideMsg':tapSms(w);break;
  case 'chooseDirect':pickDirect(w);break;
  case 'directWx':case 'sayDirect':presentSignal({k:'msg',w,c,t:a==='sayDirect'?inputDraft:''});break;
  case 'cashWx':if(w)sendCash(w);else chooseTarget('gift');break;
  case 'payWx':presentSignal({k:'gift',w,c});break;
  case 'luckyWx':wxStack('拼手气红包','<div class="cash-card">'+av('xj')+'<h3>抖动的凶鸡的红包</h3><p>餐桌上落下的钢镚</p>'+btn('grabWx','開','open-packet')+'</div>','手气游戏，金额不会实际到账。');break;
  case 'grabWx':group('grab','luck');break;
  case 'ringWx':if(!w)chooseTarget('ring');else if(!nearbyAt(f).includes(w))showRelay(w);break;
  case 'voiceWx':presentSignal({k:'ring',w,c,o:nearbyAt(f)[0]});break;
  case 'publishWx':publishSide(w);break;
  case 'scopeWx':case 'audience':
   for(let b of el.parentNode.querySelectorAll('button')){b.classList.toggle('picked',b===el);b.setAttribute('aria-pressed',String(b===el))}
   markScope();break;
  case 'sendMoment':presentSignal({k:'post',w:box.querySelector('.face-choices .picked').dataset.act.split(':')[1],o:box.querySelector('.who-can .picked').dataset.act.split(':')[1],c:w,t:$('newWords').value});break;
  case 'remarkWx':wxStack('设置备注','<div class="wx-inputline"><input type="text" id="noteName" maxlength="14" placeholder="'+names[w]+'" value="'+attr(shownName(w)===names[w]?'':shownName(w))+'" aria-label="备注名">'+btn('saveName:'+w,'保存','wxsubmit')+'</div>','留空恢复原名。只在自己的会话列表和聊天标题里显示。','moreWx:'+w);break;
  case 'saveName':presentSignal({k:'note',w,c:'note',t:$('noteName').value});break;
  case 'leakWx':presentSignal({k:'reveal',w,c:'share'});break;
  case 'removeWx':wxStack('删除联系人',wxChoice('cutWx:'+w,'删除 '+names[w],'你们仍可在群里碰面。',false,'bad')+wxChoice('moreWx:'+w,'先留着'),'只能重新申请一次，对方有可能拒绝。');break;
  case 'cutWx':presentSignal({k:'drop',w,c:'cut'});break;
  case 'againWx':
   if(foundAction('add',w)){hint('这周已经申请过了。');return true}
   wxStack('添加朋友',wxChoice('askBack:'+w+'|sorry','刚才乱删人是我不对。你愿意加回来吗？')+wxChoice('askBack:'+w+'|try','加回来吧？'),'把验证消息发给 '+names[w]+'。对方可能不通过。');break;
  case 'askBack':presentSignal({k:'add',w,c});break;
  case 'pollWx':tapPoll(w);break;
  case 'castWx':group('vote',w,c);break;
  case 'spillWx':startAlarm();break;
  case 'alarmWx':startAlarm(w);break;
  case 'finishAlarm':endAlarm(w==='recall');break;
  case 'undoFree':withdrawLast();break;
  case 'memoryWx':wxStack('备忘',ledgerHtml());break;
  case 'proofWx':wxStack('Maggie',wxChoice('defense:sorry','那句我发的。对不起。')+wxChoice('defense:deny','手滑。图是假的。')+wxChoice('defense:later','先放放，等我想好再说。'),'撤回了，但有人保存了截图。');break;
  case 'defense':group('secret',w);break;
  default:return false
 }
 return true
}
box.addEventListener('keydown',ev=>{
 if(ev.key!=='Enter'||ev.isComposing)return;
 if(['noteName','directLine'].includes(ev.target.id)){ev.preventDefault();ev.target.nextElementSibling?.click()}
})
