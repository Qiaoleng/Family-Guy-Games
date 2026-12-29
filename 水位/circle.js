'use strict';
// The group answers in character. A save contains an index into authored replies, never executable markup.
const pats={
 lq:['脑袋，里面响了两声', ['xj 建议再拍一下。第一声是回音，第二声是水。','mg 这种行为在你身上显得很正常。'],['xcx お大事に。保重。','lmp 有没有熟人在他旁边帮忙拍回去？']],
 ts:['小饭盒，掉出第二份晚餐',['ts 你拍到我的早饭了。那是明天的。','xq 我以为你拿的是保温桶，原来是时间机器。'],['ts 你手又凉。不要隔着袋子摸汤。','ts 给你也打了一份，拿碗来。']],
 bq:['副驾驶，座椅往后退了两厘米',['bq 安全带。','lmp 这三个字早就设置成快捷回复了吧','bq 手打。'],['bq 那两厘米要还给我。','lq 怎么还','bq 自己过来量。']],
 xcx:['左边脸，右边鼓了起来',['xcx こちらは留守番電話です。','xcx 中文请按一。按脸的请出去。','lmp 中文挺好的。'],['xcx 别拍同一边。','lq 另一边也要？','xcx 另一边得留着跟你贴。','xcx 贴创可贴。']],
 qbr:['肩，今天少练两组',['qbr 拍一次两组。','xj 他这人说话你得听完，先别高兴。','qbr 加的。'],['qbr 到。','xj 楼道灯都没你亮得快。','qbr 嗯。看见是他了。']],
 xj:['麻将桌，底下传来六声脚步',['xj 嘘。还差一张。','lmp 胡。','xj 你这声胡是不是焊在我后面了？'],['xj 还真是你。刚才我把手机拿起来看了两遍。','xj 没事。想拍你就再拍一下。']],
 lmp:['牌背，杠上开花',['lmp 自摸。转账备注把自己姓名写一下。','bq 好家伙。隔空都能输。'],['lmp 给你留座了。','lmp 你也给我留个吧，别又叫我坐在出菜口。']],
 mg:['账本，翻到自己的那一页',['mg 一共欠我朋友三顿饭、六百块钱、四句人话。','ts 是五句。','mg 马上订正。'],['mg 找我干什么？她今天吃过饭了。','mg ……算了，你自己吃了吗？']],
 xq:['运动表，早了十三分钟',['xq 在跑。','ts 你是用鼻子打字的吗','xq 语音转的，你别让我老婆看见。'],['xq 快三公里了。想走就走一会儿。','xq 这条发给你的。我还是跑。']],
 fy:['本子，掉出来半张旧照片',['fy 我刚写到你。','lq 这么巧','fy 不巧，换两页又是你。'],['fy 写下了。某年某月，一个人嫌敲字太慢，就伸了伸手。','mg 他是嫌打字费指头。']],
 hh:['帆布袋，惊动了一朵蓝花',['hh 轻点。刚从水里拿出来。','bq 哪一种？','hh 好好开车，没问你。'],['hh 上回拿花扎你的那根针，找着了。','hh 夹在干花里。没扎到人。']],
 jj:['空椅子，手机那头静了一会儿',['fy 别催。','fy 我把你那一下替他收好了。'],['jj 在。别连拍。','fy 哦？','jj 哦什么，我只来拿点东西。']]
};
// In order — ordinary mention, share a meal, affection, after a second nudge.
const nudges={
 lq:[['mg 人在就回正事。'],['ts 又要我给你挑？'],['fy 喜欢自己也是个不错的开头。'],['lmp 李强，你俩私聊吧。']],
 ts:[['ts 在看菜单。什么事？','xq 哪里的菜单？','ts 你家附近，怕了？'],['ts 走。要等位，你先去。我在来的路上再吃点。','mg 我友情提醒一下，别又把你那份也给他。'],['ts 你这句话要是早点说，外卖能少加一份醋。','lmp 截图。','mg 删掉。'],['ts 看到啦。手上都是油，刚刚是拿手肘给你回的。']],
 bq:[['bq 在。','bq 没开车。你说。'],['bq 正好。','lmp 哥你刚刚说你只吃白煮蛋。','bq 这次去看他吃。'],['bq 你下不下来。','lmp 这是什么回答','bq 想当面听。'],['bq 我一直没退出去。','bq 继续。']],
 xcx:[['xcx いますよ。','xcx 先说清，免费的技术支持今天用完了。'],['xcx 一碗豚汁，两盘寿司。点多了别说帮我减肥。','ts 小程序。新店的玉子烧怎么样？','xcx 你问他。我只来得及看了一眼。'],['xcx 这个动词请先找好主语和宾语。','mg 很难吗？','xcx 难。他宾语不止一个。'],['xcx 何度でも。你倒是问完啊。']],
 qbr:[['qbr 嗯。','qbr 上完这节回你。'],['qbr 吃。','xj 那我多摆一双。','qbr 行。'],['qbr 你想过再说。','qbr 我有时候会当真。'],['qbr 我在。你可以接着说。']],
 xj:[['xj 声音放低一点，隔壁包间已经知道我叫鸡了。','lmp 隔壁说他也三缺一。'],['xj 想吃什么？除了鸡。','ts 白切的也不行吗','xj ……蘸料自己调。'],['xj 好，广东这边收到了。','xj 你得让我捂一会儿再回你。'],['xj 痒。说事吧老板，我认真听。']],
 lmp:[['lmp 等下，我腾只手。','xj 建议你趁机把她的牌全换成白板','lmp 那我谢谢你，四张就够。'],['lmp 人数报一下。小强一家算几个？','xq 几点散？','lmp 行，算零个。'],['lmp 是谁？给你们俩订几人间？','mg 手从预订键上挪开。'],['lmp 好啦，我在。你要跟谁坐一边？']],
 mg:[['mg 什么事。被骗先留聊天记录。','ts 也可能是他骗的。','mg 一样。留好。'],['mg 算我一个。各付各的。','lmp 谢谢，她说的是点菜。吃的时候她会把我的都吃完。'],['mg 你这毛病先去挂个号。','lq 挂哪个科','mg 挂你家门口自己读一遍。'],['mg 讲重点。我不会替你跟她传话。']],
 xq:[['xq 还有两圈。'],['xq 可以。但我八点四十要走。','ts 你上回从头到尾没来，没耽误打包。'],['xq 我爱我老婆。','ts 没问你这个。','xq 没问才要主动说。'],['xq 这么多字。你这会儿心率多少？']],
 fy:[['fy 在。你这句要我记下来还是替你忘了？'],['fy 想坐靠窗的地方，窗别开。上回李强一打嗝，路人连伞都扔了。'],['fy 可以先把刚刚那句话寄存到我这里。','fy 哪天你想好说给谁听，再来取。'],['fy 嗯。不急着开口，我等你把字凑齐。']],
 hh:[['hh 嗯？我手上还有半截胶带，给我十秒。'],['hh 行。谁再临时蹭车把副驾给我留着。','bq 收到。'],['hh 说一次就行。','hh 别说一半。那个比较烦。'],['hh 在看。有句话你要是说不出来，也可以试试把东西递出去。']],
 jj:[['fy 我帮你问问他想不想回。先留着。'],['lmp 知道啦。碗多备一副，他来的话就坐。'],['fy 先别喊他。把你这句话好好留着吧。'],['jj 知道。我看见了。']]
};
const innerReplies={
 after9:[['xq 我已经到家了。','xq 别拍了，我手表在替我老婆数这几下。'],['xq 正在刷牙。','ts 你又拿鼻子打字？','xq 嗯。']],
 seat:[['bq 你说下楼就真的下来了。','bq 我挺喜欢你说话算数的时候。'],['bq 我还在楼下。','bq 你先想好再说。']],
 quiet:[['jj 还在。手机扣着，听得见。'],['jj 你今天倒是挺敢的。','jj 讲吧。']],
 cats:[['bq 老二在你那只手上蹭过以后，找了它半晚上。','lmp 哪个它？哪只手？','bq 睡你的。'],['bq 右边是老二。','bq 别背错了。']],
 word:[['xcx 你的「半分こ」，我擅自存了一下。','lmp 你不是说他说得很难听吗','xcx 我就是喜欢听错的。'],['xcx 今日はここまで。今天不收你学费。']],
 shutter:[['fy 对了，我拿到新照片了。','fy 你来占掉了我三年的空白。'],['fy 下次不要总往边上站。中间也挺好的。']]
};
const extraTopics=[
 ['河 水位 雨 下雨 雨伞 天气 下水 涨水 倒灌 打雷','河边又下雨了吗？',[
 ['fy 刚刚停了。听见你问，现在又下了。','hh 带伞。','xj 准儿。下回干旱请他往群里多发几句。'],
 ['bq 南头没有。','ts 北头能划船。','bq 我去北头。','lmp 这里是天气预报，不是派单。']]],
 ['红包 钱 转账 收款 收款码 报销 请客 穷 工资 结账 AA aa','谁给我发个红包续命？',[
 ['mg 多大面额才够。','lq 五块也行','mg 那挺不值钱的。'],
 ['xq 每天把收款码发到群里，就有老板给我付钱。','bq 付了？','xq 没有。我老婆让我解散公司。']]],
 ['睡不着 失眠 没睡 梦 做梦 熬夜 四小时 凌晨','这个点谁还醒着',[
 ['bq 刚收车。','ts 我刚吃完。','xcx 你俩这是同一个「刚」吗？'],
 ['fy 天花板有一块水印。正在往北方移动。','mg 你楼上在漏水。','fy 你把我的诗扼杀了。','mg 你把电闸关了先。']]],
 ['工位 上班 辞职 裁员 开会 工作 代码 请假 周一','谁替我去上班',[
 ['xcx 已经替你把班上了。工资那边我也替你收。','xj 太雷霆了，工伤能不能也一并领走？'],
 ['mg 我月光。班是越来越难上了。','ts 我今天加餐也算加班吧。','xq 那你劳动法学得不太好。']]],
 ['散伙 离开 再见 以后 搬走 想大家 舍不得 想你们 退群','搬走以后还组局吗',[
 ['lmp 你搬你的。上门还是请你先报门牌号。','xj 只要有地放张桌，在哪儿都算这群。'],
 ['fy 以后我来拍一张，你们照旧抢菜。','bq 够坐。','hh 你说车还是桌子？','bq 都够。']]],
 ['咩 啊啊 好烦 救命 崩溃 委屈 哭 不舒服 孤单 累了 伤心','今天有点不想笑',[
 ['ts 你在哪？我给你叫碗面。','mg 别给他加卤蛋。他难过的时候不吃。','ts 你倒是记得清楚。'],
 ['qbr 出门。走一走。','xj 他那是省字的说法，意思是你往楼下看。','qbr 我自己会说。','qbr 我在楼下。']]],
 ['狗 小狗 快乐 人参 咖啡 午觉 雷霆','刚睡了四个小时的雷霆午觉',[
 ['xj 我宣布你这叫夜班中场休息。','ts 午觉睡完了吗？下午茶和夜宵一起上？'],
 ['xcx 小狗，你又把时区切到哪儿了。','bq 打盹四小时。','lmp 家里两只猫表示很有压力。']]],
 ['小强哥 蓝莓酱 点名 全体 所有人 统计 接龙','@所有人 还活着的报个数',[
 ['ts 一。','xj 二。','lmp 三缺一。','bq 订完了。'],
 ['mg 名单拿来。','lmp 等一下小强不来。','xq 我还没说呢','lmp 你不说的时候来过一次吗？']]]
];
tangents.push(...extraTopics);

const nickname={ts:['碳水教母','碳水'],xj:['抖动的凶鸡','凶鸡','鸡哥'],mg:['maggie','麦姐'],xcx:['小程序','饺子'],qbr:['乔不热','老乔','乔教练'],lmp:['蓝莓派','派姐']};
const groupLive=()=>s?.root==='M00'&&f?.ch.no>=starts.M01&&!['E01','E08'].includes(f?.ch.id)&&mode==='play'&&trail.slice(0,s.i+1).some(x=>x.ch.id!=='M00'&&x.type==='chat'&&x.room==='group');
const calledName=str=>ids.find(k=>(nickname[k]||[names[k]]).some(w=>str.toLowerCase().startsWith('@'+w)));
const groupExtras=['pat','mention','talk','share','quiz','news','receipt','pair'];
const hoursAt=frame=>Number((frame.ch.time.split(' ').at(-1)||'0').split(':')[0]);
const safeRow=a=>a&&typeof a==='object'&&typeof a.text==='string'&&a.text.length<=80&&typeof a.tag==='string'&&Number.isInteger(a.reply)&&a.reply>=0;
function sourceRows(a,at){
 if(a.kind==='talk'&&a.subject&&at)return heardBefore(a.subject,at,a.reply);
 if(a.kind==='pair')return pairLog(a)?.reply;
 if(a.kind==='news')return at?newsAt(at):[];
 if(a.kind==='receipt')return at?quoteBack(at):[];
 if(a.kind==='quiz')return replyQuiz(a);
 if(a.kind==='share'&&own(posts,a.from))return posts[a.from].replies[a.reply]?.slice(2);
 if(a.context&&own(innerReplies,a.context))return innerReplies[a.context][a.reply];
 if(a.kind==='pat'&&ids.includes(a.w))return pats[a.w]?.[a.reply+1];
 if(a.kind==='mention'&&ids.includes(a.w))return nudges[a.w]?.[a.reply];
 if(Number.isInteger(a.topic))return tangents[a.topic]?.[2]?.[a.reply];
}
// The last complete/ongoing set of slips and all shared posts survive a very busy group.
function keepConversations(items){
 let regular=0,slips=0,shared=new Set(),result=[];
 for(let i=items.length-1;i>=0;i--){
  const e=items[i];if(!e)continue;
  if(e.kind==='quiz'){if(++slips>12)continue}
  else if(e.kind==='share'){if(shared.has(e.from)||!own(posts,e.from))continue;shared.add(e.from)}
  else if(++regular>200)continue;
  result.push(e)
 }
 return result.reverse()
}
function safeFree(st,steps){
 if(!Array.isArray(st.free)||st.root!=='M00')return [];
 const entries=[];
 for(let a of st.free.slice(-270)){
  if(!safeRow(a)||!Number.isInteger(a.at)||a.at<0||a.at>st.i||!steps[a.at]||a.tag!==String(steps[a.at].no))continue;
  const k=groupExtras.includes(a.kind)?a.kind:'talk';
  if(k==='pair'){
   if(!steps[a.at].v.feast||a.reply>2)continue;
   const pair=pairClean(a);if(pair)entries.push(pair);
   continue
  }
  if(k!=='talk'&&k!=='quiz'&&k!=='receipt'&&k!=='news'&&!ids.includes(a.w))continue;
  let e={at:a.at,tag:a.tag,kind:k,text:a.text,sticker:a.sticker===true,w:k==='talk'?'':a.w,topic:Number.isInteger(a.topic)?a.topic:0,reply:a.reply};
  if(Number.isInteger(a.seq)&&a.seq>0&&a.seq<10000)e.seq=a.seq;
  if(k==='talk'&&['early','caught'].includes(a.undone)){e.undone=a.undone;e.text='';e.sticker=false;entries.push(e);continue}
  if(k==='talk'&&typeof a.subject==='string'&&a.subject){
   if(!heardBefore(a.subject,steps[a.at],a.reply))continue;
   e.subject=a.subject
  }
  if(k==='quiz'){
   if(!Number.isInteger(a.topic)||!scraps[a.topic]||a.reply>2)continue;
   e.text=quizChoice(a.topic,a.reply);e.w='';e.sticker=false
  }
  if(k==='share'){
   if(!own(posts,a.from)||!postReady(posts[a.from],steps,a.at)||a.reply>1)continue;
   e.from=a.from;e.w=posts[e.from].w;e.text=posts[e.from].replies[e.reply][0];e.sticker=false;
  }
  if(typeof a.context==='string'&&own(innerReplies,a.context))e.context=a.context;
  if(typeof a.quote==='string'&&a.quote.length<=98)e.quote=a.quote;
  if(k==='news'||k==='receipt'){e.w='';e.sticker=false;e.reply=0;e.topic=0}
  let lines=sourceRows(e,steps[e.at]);
  if(Array.isArray(lines)&&lines.every(x=>typeof x==='string'))entries.push(e)
 }
 return keepConversations(entries)
}
function asideRows(a,base){
 if(a.undone)return withdrawnRows(a,base);
 let lines=sourceRows(a,base);if(!lines)return [];
 const meta={type:'chat',room:'group',owner:'lq',ch:base.ch,free:true};
 let first=a.kind==='pat'?{who:'sys',txt:'你拍了拍'+(a.w==='lq'?'自己':'“'+names[a.w]+'”')+'的'+pats[a.w][0]}:{who:'lq',typed:!a.sticker,txt:a.sticker?'%lq':a.text,ref:pairQuote(a)||a.quote};
 const card=a.kind==='quiz'?[{...meta,who:'lmp',txt:quizLabel(a)}]:a.kind==='share'?[{...meta,who:'lq',txt:'［朋友圈］'+names[a.w]+'　'+posts[a.from].text,sharePost:a.from}]:[];
 const receipt=a.kind==='receipt'?lastGroupReply(base):null;
 return [...card,{...meta,...first},...lines.map((line,i)=>({...meta,txt:line.slice(line.indexOf(' ')+1),who:line.split(' ')[0],ref:!i&&receipt?'李强　'+receipt.what:undefined}))]
}
function topicFor(t){
 let v=t.trim().toLowerCase().replace(/[，。？！?!、 .]/g,''),high=0,which=16;
 const carry=carryIndex();
 if(carry>=0&&(/^(然后呢|展开|继续|怎么说|真的吗|为什么|谁啊|还有呢|展开说说|接着说|所以呢)$/.test(v)||tangents[carry][1].replace(/[，。？！?!、 .]/g,'')===v))return carry;
 const exact=tangents.findIndex((topic,i)=>(i<carryStart||i>=openerAt)&&topic[1].toLowerCase().replace(/[，。？！?!、 .]/g,'')===v);
 if(exact>=0)return exact;
 if(v==='早'||v==='早呀')return openerAt;
 for(let [i,topic] of tangents.entries()){
  if(!topic[0])continue;
  let score=0;
  for(let word of topic[0].split(' ')){
   if(!word||!v.includes(word))continue;
   let value=word.length**2;
   score+=value+(v===word?8:0)+(v.startsWith(word)?0.6:0);
  }
  if(score>high){which=i;high=score}
 }
 return which
}
function responseFor(w,t,pat){
 const v=f.v,last=(s.free||[]).findLast(x=>x.w===w);
 let context='';
 const times=(s.free||[]).filter(x=>x.w===w&&x.kind===(pat?'pat':'mention')).length;
 const familiar=(f.a[w]>=(heroes.includes(w)?58:35));
 const affection=/喜欢|想你|心动|爱你|想见|约会|接吻|对象|恋爱|亲你|想和你|告白|表白/.test(t);
 const eat=/饿|吃|约饭|火锅|夜宵|喝|下馆|点菜/.test(t);
 if(w==='xq'&&(hoursAt(f)>=21||hoursAt(f)<6))context='after9';
 else if(w==='jj'&&(v.attend==='y'||['R01',...allEnds].includes(f.ch.id)))context='quiet';
 else if(w==='jj')return {reply:pat?0:affection?2:eat?1:0};
 else if((pat||!affection&&!eat)&&w==='bq'&&v.twins)context='cats';
 else if((pat||!affection&&!eat)&&w==='bq'&&v.waitcar==='go')context='seat';
 else if(w==='xcx'&&v.wordP==='half'&&(pat||/日语|中午|饭团/.test(t)))context='word';
 else if(w==='fy'&&v.shutter)context='shutter';
 if(context&&last?.context!==context){
  let reply=(context==='seat'||context==='word'||context==='cats'&&v.twins==='blue'?0:context==='cats'?1:times%2);
  return {reply,context}
 }
 if(pat)return {reply:times%2===1?Number(!familiar):Number(familiar)};
 let reply=affection?2:eat?1:0;
 if(last?.kind==='mention'&&last.reply===reply&&!last.context)reply=3;
 return {reply}
}
let quoting='',addressed='',freeLock=false;
function logAside(a){
 a.seq=nextOrder();
 if(a.kind==='pat'||a.kind==='mention')dealInvite(a.w);
 s.free=keepConversations([...(s.free||[]),a]);
 if(a.kind!=='share'&&a.w&&a.w!=='lq'){recorded(lib.echoes,a.w);saveLib(true)}
 checkpoint('auto')
}
function selectMention(id){
 const el=$('freetext');if(!el||el.disabled||!ids.includes(id))return;
 addressed=id;
 el.value=('@'+names[id]+' '+el.value.replace(/^@[^\s]+\s*/,'' )).slice(0,60);
 asideTools('topics');el.focus();el.setSelectionRange(el.value.length,el.value.length)
}
function quoteMessage(node){
 if(!node||!groupLive()||freeLock)return;
 const who=node.closest('.row')?.dataset.who;
 if(!ids.includes(who))return;
 const line=node.textContent.trim().slice(0,66);
 if(boxmode!=='aside')asideStart();
 if(!$('freetext'))return;
 quoting=names[who]+'　'+line;
 addressed=who==='lq'?'':who;
 const target=$('draftquote');
 target.innerHTML=`<span>${attr(quoting)}</span>${btn('unquote','×','',false,'取消引用')}`;
 target.hidden=false;asideTools('topics');$('freetext').focus()
}
function unquote(){
 if($('draftquote'))$('draftquote').hidden=true;
 quoting='';addressed=''
}
function topicPicks(){
 let day=namesOfDays.indexOf(f.ch.time.split(' ')[0]);
 let chosen=[0,1,2,5,6,10,11,14];
 if(day>=1)chosen=[17,7,3,10,8,12,1,0];
 if(day>=2)chosen=[20,5,13,4,16,0,7,6];
 if(day>=3)chosen=[19,2,6,4,15,21,5,0];
 if(day>=4)chosen=[({P:4,Q:3,B:2,L:22,X:6,T:1})[f.v.route]??8,9,5,0,3,8,17,4];
 if(day>=6)chosen=[21,12,7,23,9,18,10,24];
 return unique(chosen).filter(x=>tangents[x])
}
function asideTools(kind='topics'){
 let mount=$('chatTools');if(!mount)return;
 const thread=$('sidetalk'),atBottom=thread&&(thread.scrollHeight-thread.clientHeight-thread.scrollTop<48);
 let people=kind==='at'||kind==='pat',list=people?ids.map(w=>btn((kind==='pat'?'pat:':'call:')+w,av(w)+'<span>'+names[w]+'</span>','patname '+(lib.echoes.includes(w)?'contacted':''),false,(kind==='pat'?'拍一拍':'提到')+names[w])).join(''):suggestionChips()+btn('tool:more','更多话题　›');
 if(kind==='more')list=btn('catchup',catchUp,'carryquote')+recentChips(true)+tangents.map((t,i)=>i>=carryStart&&i<openerAt?'':btn('topic:'+i,t[1])).join('');
 mount.className=kind==='topics'?'chips scroll':'picknames scroll '+(people?'people':'allchips');
 mount.innerHTML=list;
 if(kind==='quiz')quizTools(mount);
 if(kind==='pair')pairDesk(mount);
 mount.scrollTop=0;mount.scrollLeft=0;
 if(atBottom)thread.scrollTop=thread.scrollHeight;
 for(const b of box.querySelectorAll('.freehead [data-act^="tool:"]'))b.classList.toggle('now',b.dataset.act==='tool:'+kind)
}
function asideCount(){
 const mark=$('patCount');if(!mark)return;
 mark.textContent=lib.echoes.length>=3?(won()?'清晨篇 ✓':'招呼 3 / 3 人'):'招呼 '+lib.echoes.length+' / 3 人';
 mark.title='在群里拍一拍、点名或引用三位不同的朋友，通关主线后可读清晨篇。'
}

function asideStart(sticker=false,who='',kind='topics'){
 if(!groupLive()){hint('先等今天的群消息');return}
 if(boxmode==='aside')return;
 roundAgain=false;freeLock=false;addressed=quoting='';
 if(!panel&&f?.type==='chat')holdChat(true);
 const list=byRoom('group').slice(-54);
 pop('aside',`<div class="freechat"><header class="wxnav">${btn('popBack','‹','wxback',false,'回到故事')}<b>恶搞之家 (12)</b>${btn('popBack','收起','wxend')}</header>
 <div class="asideCaption">群内闲聊 · 点头像提到对方，点文字引用</div>
 <div class="msgs scroll" id="sidetalk" role="log" aria-label="群内闲聊">${list.map((x,i)=>bubble(x,list[i-1])).join('')}</div>
 <div class="freehead">${btn('tool:topics','随便聊')+btn('tool:at','@ 谁')+btn('tool:pat','拍一拍')+(f.v.feast?btn('tool:pair','聊两人')+btn('tool:quiz','猜纸条'):'')}<span id="patCount"></span></div>
 <div id="chatTools"></div><div id="draftquote" hidden></div>
 <form class="wxbar" id="freeform">${icon('fSticker','smile','发表情')}<div class="entry"><input autocomplete="off" placeholder="给群里发句话…" id="freetext" maxlength="60" aria-label="群里说点什么"></div>${btn('freeSend','发送','wxsend')}</form></div>`);
 asideCount();asideTools(kind);
 const m=$('sidetalk');m.scrollTop=m.scrollHeight;
 $('freeform').onsubmit=e=>{e.preventDefault();freeSend()};
 if(sticker)freeSend(true);
 if(who&&ids.includes(who))selectMention(who)
}
function freeSend(sticker=false,k=-1,pat=''){
 const elem=$('freetext');if(!elem||freeLock||elem.disabled)return;
 if(k>=0&&!tangents[k])return;
 let text=pat?'':k>=0?tangents[k][1]:sticker?'':elem.value.trim();
 if(!sticker&&!text&&!pat){elem.focus();return}
 if(!sticker&&!pat&&k<0&&!quoting&&(askingForMine(text)||askingForNews(text))){
  emitGroup({at:s.i,tag:String(f.no),kind:askingForMine(text)?'receipt':'news',w:'',text,sticker:false,topic:0,reply:0});return
 }
 if(k>=0&&!pat&&!sticker&&calledName(elem.value))text='@'+names[calledName(elem.value)]+' '+text;
 const w=pat||calledName(text)||(quoting?addressed:'');
 if(w&&!ids.includes(w))return;
 const kind=pat?'pat':w?'mention':'talk';
 if(kind==='talk'&&!sticker&&k<0&&!quoting){
  const subject=historyMatch(text,f);
  if(subject){
   const last=s.free?.findLast(x=>x.subject===subject);
   emitGroup({at:s.i,tag:String(f.no),kind,w:'',text,subject,topic:-1,reply:last?.reply===0?1:0});return
  }
 }
 let topic=sticker?14:k>=0?k:topicFor(text);
 const prior=(s.free||[]).findLast(x=>x.kind==='talk'&&x.topic===topic);
 const resp=w?responseFor(w,text,pat):{reply:((prior?.reply??-1)+1)%tangents[topic][2].length};
 const entry={at:s.i,tag:String(f.no),kind,w,text,sticker,topic,...resp};
 if(quoting&&!pat)entry.quote=quoting;
 emitGroup(entry)
}
function emitGroup(entry){
 const elem=$('freetext');if(!elem||freeLock||elem.disabled)return;
 const pat=entry.kind==='pat'?entry.w:'';
 const lines=asideRows(entry,f);if(!lines.length)return;
 let last=byRoom('group').at(-1);
 clearRecallPrompt();logAside(entry);let n=0;elem.value='';elem.disabled=true;freeLock=true;
 unquote();asideTools(entry.kind==='quiz'||entry.kind==='pair'?entry.kind:'topics');asideCount();
 const list=$('sidetalk');
 function answer(){
  if(!list||list!==$('sidetalk'))return;
  const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<42;
  if(document.hidden){timers.smalltalk=setTimeout(answer,350);return}
  list.insertAdjacentHTML('beforeend',bubble(lines[n],last,true));
  if(!n&&entry.kind==='talk'&&phoneActive())offerUndo(entry);
  if(!n||nearBottom)list.scrollTop=list.scrollHeight;
  if(!n&&pat&&!pref.calm){
   const target=[...list.querySelectorAll('[data-who="'+pat+'"] .avatar')].at(-1);
   if(target&&target.animate)target.animate([{rotate:'0deg'},{rotate:'9deg'},{rotate:'-8deg'},{rotate:'5deg'},{rotate:'0deg'}],{duration:350})
  }
  fx(n?'in':'out');last=lines[n++];
  if(n<lines.length){timers.smalltalk=setTimeout(answer,clamp(420+lines[n].txt.length*38,530,1320)/pref.msg)}
  else{elem.disabled=false;freeLock=false;if(entry.kind==='quiz'||entry.kind==='pair')asideTools(entry.kind);else if(['pat','mention'].includes(entry.kind)&&openDeals().includes(entry.w))showInvitation(entry.w);else if(!isTall)elem.focus()}
 }
 answer()
}
function circleAction(a,id,el){
 if(pairControls(a,id))return true;
 if((a==='catchup'||a==='recallMine')&&groupLive()){
  if(boxmode!=='aside')asideStart();
  const edit=$('freetext');if(!edit||freeLock||edit.disabled)return true;
  if(edit.value.trim()||quoting){hint('先发完手里这句，再捋前情');return true}
  edit.value=a==='recallMine'?recallMine:catchUp;freeSend();return true
 }
 if(a==='rememberWx'&&boxmode==='aside'&&memoriesFor(f).includes(id)){
  if(freeLock)return true;
  const el=$('freetext');if(el?.value.trim()||quoting){hint('手头还有半句话。');return true}
  el.value=rememberedTopics[id][0];freeSend();return true
 }
 if(a==='quote'){quoteMessage(el);return true}
 if(a==='call'&&boxmode!=='aside'){asideStart(false,id);return true}
 if(a==='bounce'&&boxmode!=='aside'){asideStart();if($('freetext'))freeSend(false,-1,id);return true}
 if(boxmode!=='aside')return false;
 if(a==='wall'&&own(posts,id)){if(freeLock)return true;closePop(false);openPanel('wall',id);return true}
 if(a==='person'||a==='call'){selectMention(id);return true}
 if(a==='tool'){if(!freeLock){if(id==='pair')pairFocus='';asideTools(id)}return true}
 if(a==='pat'){freeSend(false,-1,id);return true}
 if(a==='mentionChoice'&&!freeLock){
  const field=$('freetext'),prefix=calledName(field.value);
  if(!prefix&&!quoting){asideTools();return true}
  field.value=(prefix?'@'+names[prefix]+' ':'')+['有空吗？','一会儿一起吃点？','你喜欢我吗？'][+id];
  freeSend();return true
 }
 if(a==='quizPick'){sendGuess(+id);return true}
 if(a==='quizMore'){if(!freeLock){roundAgain=true;asideTools('quiz')}return true}
 if(a==='unquote'){unquote();asideTools('topics');return true}
 if(['attach','zoom'].includes(a)){hint('收起闲聊后，可在群消息里看原图和附件。');return true}
 return false
}

// Follow-ups are attached to the last subject in this conversation, never pasted into the plot.
const carryStart=tangents.length;
const continuations=[
 ['谁输了请客？','xj 你为什么要主动承担饭钱？','lmp 他想把认输说得体面一点。'],
 ['有不用排队的吗？','ts 有。用我的号。我一进群就排上了。','xq 你一天能预约几顿早饭？','ts 看今天有几次心情不好。'],
 ['那我坐哪边？','bq 门没锁。','hh 你把自己的腿收好就能坐。','lmp 记得让司机也坐端正。'],
 ['能歇一组吗？','qbr 能。','xj 他上次说能，下一组直接换了两倍重量。','qbr 对你才这样。你会偷。'],
 ['「喜欢」用日语怎么说？','xcx 好き。','lq 发音呢','xcx 哪天只剩两个人再教。'],
 ['我要是认真的呢？','ts 你先把最后两个字删了。','mg 然后把这句话单独发给该收的那一个。','fy 我看见了。有这一步挺好的。'],
 ['它真有名字？','xj 大强，取其身残志坚之意。','qbr 它没残。','xj 你昨晚一开灯，它折了半根胡须。'],
 ['留一朵给我行吗？','hh 可以。得自己来拿。','bq 他不认路。','hh 我知道你认路。没让你开车。'],
 ['嫂子在旁边吗','xq 不在。怎么了？','xq 不用回了。她看见我笑了。'],
 ['我能不能不搬了？','ts 这个问题你问过房东吗。','mg 他不搬就得付钱。他会搬的。','bq 箱子在车上。需要就说。'],
 ['那拍照的人怎么站？','fy 往桌边退。','xcx 你面朝我们倒着走。','xj 摔下来有人接。先说好，别把我当气垫。'],
 ['纸呢？','qbr 伸手。','xj 老乔，你要不要看看这里是群里？','qbr 看见了。'],
 ['我嘴笨，你们知道的。','xj 你嘴笨？别人嘴是用来喘气的吗？','fy 我知道。他一说正经事就突然不熟悉汉语了。'],
 ['陪我聊会儿。','bq 在。','xj 本人主动贡献一段没有内容的时间。','xcx 你要是没话说，就先说说今天吃了几顿。'],
 ['真有这么好笑吗？','lmp 那要看你笑的是谁。','mg 李强笑的时候，你最好先检查一下裤子的拉链。'],
 ['两位能别审我了吗？','mg 能。','lmp 我接班。你和碳水到底把什么叫作普通朋友？'],
 ['你们接着说，我听。','qbr 行。','fy 这鸟一分钟没叫了。我去探一探鼻息。','lq 汪'],
 ['谁多带了一把伞？','xcx 我带了。','bq 我也有。','lmp 李强你最好带了两颗头。'],
 ['我先垫上行不行？','mg 这句我保存了。','ts 给个截止日期，别垫到下辈子。'],
 ['你们睡前都想谁？','ts 明早烧饼油条要不要加蛋。','qbr 家里的人。','xj 哪一个？人以外的你别惦记。'],
 ['谁先提离职？','mg 你先写，我帮你看。','xq 这种事很简单，我每周至少想七次。'],
 ['那以后在哪儿聚？','xj 我这儿还空着一张桌子。','lmp 我存下来了。以后少锁门。','qbr 进来先换鞋。'],
 ['别过来，陪着说句话。','ts 好。我刚刚在剥桔子。','bq 我刚停好车。','fy 轮到你。你在干什么？'],
 ['我看起来像什么狗？','bq 没绳的。','ts 来吃饭会摇尾巴的。','mg 有几家喂你自己数过吗。'],
 ['还少谁？','lmp 数数的人自己算进去了吗？','xj 这位倒是经常被漏掉。','fy 李强，你自己也报一次。']
];
tangents.push(...continuations.map(([label,...rest])=>['',label,[rest]]));
const openers=[
 ['你好 早安 早啊 早上好 早饭呢 哈喽 hello 早哇','早上好，各位。',[['xq 不早了。','ts 我早就起了。在等昨晚点的早饭。'],['xcx おはよう。你又睡过头了吗。','lmp 早。今天谁迟到谁买单。']]],
 ['在吗 在么 在不在 人呢 有人吗 谁在 还有人嘛 冒泡','都在吗？',[['xj 我们对一下，你找的是哪一屋子人？','lmp 群里十二个人，能叫出十一种关系。'],['bq 在。','ts 有事请展开，无事请开饭。']]],
 ['如何评价 星座 性格 mbti 纠结 infj enfp entp isfp enfj istp istj','咱们群有正常人吗？',[['qbr 你觉得正常的是什么标准？','xj 至少不会对着一只鸡研究人格。','ts 你们刚才说的是哪只？'],['mg 你把自己排除在外再统计一次。','fy 那分母的变化可能很小，分子的变化为零。']]],
 ['堵车 到哪里了 还有多久 到了没 门口 楼下','都走到哪儿了？',[['bq 在等红灯。','hh 他那边一百二十秒。等过。','lmp 你倒是记得清。'],['qbr 楼下。','xj 他那个楼下的范围可以覆盖我们家到健身房的所有地方。']]],
 ['谁最帅 漂亮 美不美 好看 帅不帅 镜子 自拍','我今天帅吗？',[['lmp 方便把你手机的美颜参数导出来吗。','mg 他本人不在参数里。'],['qbr 眼镜擦一下。','lq 然后呢','qbr 好看。']]],
 ['游戏 打游戏 开黑 上号 电脑 代码 前端 后端 程序员 写bug','下班开一把？',[['xcx 你先把版本更新了。','xj 上回你说十分钟，老乔健完身我们俩都没出新手村。'],['bq 我等会儿。','lmp 我也来。','xj 派姐你保证一下，这次别玩到最后自动改成麻将。']]],
 ['骂我 骂人 滚 傻逼 笨蛋 有病 离谱 雷霆了','谁骂我一句让我醒醒。',[['mg 你现在连这点事也要别人帮忙了？','lq 谢谢够了'],['xj 你一想开口，连手机输入法都知道先关掉联想。','ts 行了，凶鸡，留他口气。']]],
 ['别等我 不等了 等我一下 一会到 马上到 快到了 迟到了','我一会儿就到。',[['bq 具体。','ts 理解一下。他这个一会儿从上个月就开始了。'],['lmp 那我先按你不到算了。','mg 到了拍张门口的照片给我。']]]
];
const openerAt=tangents.length;
tangents.push(...openers);
function carryIndex(){
 const recent=s?.free?.at(-1);
 if(!recent||recent.kind!=='talk'||recent.at>s.i||trail[recent.at]?.ch?.id!==f.ch.id)return -1;
 const topic=recent.topic;
 if(topic<continuations.length&&topic>=0)return carryStart+topic;
 if(topic===openerAt||topic===openerAt+1)return carryStart+13;
 return -1
}
function suggestionChips(){
 const who=calledName($('freetext')?.value||'')||addressed;
 if(who&&who!=='lq')return ['有空吗？','一会儿一起吃点？','你喜欢我吗？'].map((t,i)=>btn('mentionChoice:'+i,t)).join('');
 const n=carryIndex();
 return (n>=0?btn('topic:'+n,tangents[n][1],'carryquote',false,'接着聊 '+tangents[n][1]):'')+recallChip()+recentChips()+topicPicks().map(t=>btn('topic:'+t,tangents[t][1])).join('')
}
