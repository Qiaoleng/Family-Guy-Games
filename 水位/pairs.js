'use strict';
// A small table inside the group chat. Only lines written for the group go here.
// Opening line, two possible follow-ups. IDs survive reordering of the cast.
const tableTalk=`
:lq.ts 剩一口的规矩
碳水，饭桌上那最后一口原来归谁？|ts 看你筷子停在哪。|mg 你从来都看他的筷子？|ts 我得赶在他之前下手。
你赢过吗？|ts 你那回来晚了，我连盘子都舔了。|lmp 他后来不是还说酱好吃吗？|ts 我又给他拌了一份。|mg 行，你赢了个屁。
我记得你不吃葱。|ts 我吃。|ts 你不吃。|xcx 本次群聊校正了一条沿用三年的错误数据。
:lq.bq 到了
蓝桥，你发「到了」的时候一般到哪儿了？|bq 你楼下。|lmp 他刚学会这两个字那阵，在家沙发上就给你发。
提前多久？|bq 十分钟。|hh 最长一次我洗了车，顺便把车里的垫子刷了。|bq 你别帮我对表。
我以后在楼下等。|bq 别。|bq 下雨的话在檐底下。|ts 怎么，怕他泡发？|bq 怕他看不清我车。
:lq.xcx 一句日语
小程序，日语里有没有「随便」？|xcx 何でもいい。|xcx 每次你这么说，我都想把传送带上那圈盘子塞到你嘴里。
那你替我选。|xcx 玉子焼き。你先吃甜的，嘴能好听三分钟。|xj 三分钟够他说多少话？|xcx 够我换个座位。
教我说「我选你」。|xcx 君がいい。|fy 这回倒没写读音。|xcx 他想学就当面来念。发错一个音我都不认。
:lq.qbr 最后一组
乔教练，说好最后一组，怎么每回还有一组？|qbr 那一组是我陪你。|xj 我作证。乔某人回家解鞋带的手都在抖。
我抖的是屁股。|qbr 看见了。收紧。|ts 你俩能把上班时间限定在健身房吗？|qbr 下班了。|qbr 习惯。
下次换我数。|qbr 你数到八就会咳嗽。|lmp 然后呢？|qbr 我替他数到十。|qbr 这次听他的。
:lq.xj 谁是第四个
鸡哥，你喊三缺一时算过我会来吗？|xj 我喊的时候才坐下一个。|lmp 就他自己。|xj 你来了，离四个就差两个。
我去，咱俩干坐着？|xj 也行。我给你剥提子。|bq 上次我们都到门口了他还让再等会儿。|xj 污蔑。那盘没洗。
我把乔也带上？|qbr 我看得见。|xj 请这位先生单独报名。|qbr 两位。|xj 你怎么也犯这个毛病。
:qbr.xj 盒子归谁
老乔，鸡哥，换灯泡和喂虫哪个更可怕？|qbr 换灯泡。|xj 他敢换啊。|qbr 灯一亮我就知道你又买了几个盒子。
如果让鸡哥选呢？|xj 换灯泡。我举着新灯泡他还在找那张能让我踩的椅子。|qbr 你上次踩的那张是转椅。|xj 平时不怎么转的。|qbr 上面坐着你当然不转。
大强能认出你俩吗？|xj 我一开盖它就过来。|qbr 我隔着盖子喊过它。|xj 喊什么？|qbr 别出来。
:xcx.jp 隔海吃饭
小程序，和东京那边吃饭，你俩谁负责洗碗？|xcx 各洗各的。|lmp 也没有什么技术难度嘛。|xcx 放在池子里碰一下，隔着话筒也算干杯。
最怕什么声音？|xcx 她洗完了，关水。|fy 你那头呢？|xcx 有时候水开小点，这顿饭就能吃久一点。
远程夹菜能实现吗？|xcx 能。上周她发了张鳗鱼饭，我把屏幕舔了。|ts 你也有这一天。|xcx 逗你的。她点的外卖比我先到家。
:mg.ts 闺蜜的收藏夹
Maggie，碳水发来的第一个饭店定位你还留着吗？|mg 存着。|ts 她有个收藏夹叫不要去。|mg 第一家吃完了你就跟李强好了。
菜有这么难吃吗？|mg 红糖糍粑不错。|ts 她每次都给我带。|mg 只外带。堂食有风险。
下回我在门口接你们。|mg 谢了。门口停车十分钟三十。|bq 二十。|mg 多的十块是我的精神损失。
:lmp.ts 那张空椅子
派姐，怎么碳水旁边总有一把空椅子？|lmp 要不你以为我那包摆哪儿的。|ts 她包里的口红都坐过你的腿。
今天还给我留吗？|lmp 我问问正主。|ts 先坐吧。要是菜多，你起来一下。|mg 值得鼓励。终于会按用途排座了。
那我给派姐留一个。|lmp 靠窗，别背对空调。|ts 你看，她早就想好了。|lmp 好不容易轮到我。
:lmp.bq 副驾争夺战
蓝桥，派姐，副驾的第一顺位是谁？|lmp 我。|bq 猫。|lmp 两只猫都得进航空箱，你敢不敢再答一遍。
所以我坐哪儿？|bq 驾驶证拿来。|bq 你开。|lmp 他活这么大头一次肯把车钥匙往外掏。|bq 我想睡一会儿。
派姐说了算。|lmp 那你坐前面，我要躺一整排。|bq 起来，系安全带。|lmp 听见没，他的温柔通常只有四个字。
:mg.lq 免检笑话
Maggie，我有没有哪天说过一句你爱听的话？|mg 有。|mg 「我转过去了，你看看到账没。」|ts 那天我也挺喜欢他的。
现在也能转。|mg 先把该还的还了。|xq 说得好。|mg 你欠我的跑步打卡也没还。|xq 撤回上一句。
其实我想说声谢谢。|mg 收到。|mg 这句也还行。|ts 她刚把手机举起来给我看了两回。
:xq.ts 夜跑的终点
小强和碳水有在同一条跑道上遇到过吗？|xq 有。她在终点。|ts 橡胶跑道右手边第二个门，生煎六点起锅。
你跑快点，她给你留了。|xq 不吃。|ts 虾仁的。|xq 留几只？|mg 这就是传说中的配速餐。
我报名给你俩吹哨。|ts 正好。叫号器又坏了。|xq 你们把体育精神当什么了？|ts 给你带两只。|xq 朝门口那只要焦一点。
:hh.bq 蓝花的去处
花花，蓝桥见过你带别的颜色的花吗？|hh 见过。|bq 第一次是白的。|hh 他怎么又记得。
白的那枝呢？|bq 夹在训练笔记里。|hh 那是我拿来示范压叶子的。|bq 嗯。压好了。
我去给你俩带朵红的。|hh 别带有香味的。|bq 他不认花。|hh 上回带了半斤西兰花。|bq 炒了。还行。
:jj.fy 隐身术
复语，俊杰不冒泡，你怎么知道他看了？|fy 有个错别字，在群里晾了一整天。|fy 第二天我收到一张截图。圈得很圆。
是我打错的吗？|fy 你那个不叫错别字。|xcx 叫赛博方言。|fy 打错的是我。把「等你」打成了「等下」。
不用回也行。|fy 我替他把你这句圈起来了。|lmp 也很圆吗？|fy 手抖了一下。像两个挨在一起的碗。

:jj.group 消失的人
一个人三个月不来，群里还给他留什么？|lmp 留座。|xq 留一张账单。|fy 俊杰那张已经结过了。
留一碗热的吧。|ts 你以为我为什么老问几个人。|mg 她问完还总会多点一份。|ts 我胃口大怎么了。
那不来了呢？|fy 就让位置空着。|xj 本人一直擅长三缺一。|xj 少一位也可以聊很久的天。
:fy.group 复语的底稿
复语，咱们恶搞之家一天的聊天记录有多长？|fy 你今天上了三趟厕所。|fy 我按你每次带进去的电量粗算了一下。|xcx 问的是字数。
哪句最值得留下？|fy 「到家了。」|bq 嗯。|fy 就像蓝桥刚刚这个字。看起来很薄，能盖一条夜路。
给我的部分删了吧。|fy 试过。|fy 把你那几句剪掉，剩下十一位一人举着半句话，跟没有桥的十一条河一样。|xj 蓝桥也剪啦？
:xj.lmp 杠开的秘诀
鸡哥，派姐杠上开花前有没有什么预兆？|xj 她会把袖子往上拉一点。|lmp 我戴手链怕磕桌上。|xj 她那手链是我买的。|lmp 他输的。
她穿短袖呢？|xj 那我看她哥。|bq 我没去。|xj 你不来她就有钱打车回去。必胜。|bq 有道理。
我替你去坐她对家。|lmp 来。|xj 李老板，行李我给你收好了。|ts 什么行李？|xj 他那条输剩下的裤衩。
:xcx.jj 相册急救
小程序，俊杰给过你最难修的照片是什么？|xcx 一张糊到只剩一团白的。|lmp 救回来了吗？|xcx 俊杰说不用救了，那是他不小心拍到的被子。
你俩都不删照片吗？|xcx 他删得比我快。|fy 他删以前习惯问一句，这张谁要。|xcx 我一般都要。
能把我修帅一点吗？|xcx 发原图。|ts 收多少？|xcx 我先确认一下问题出在镜头还是现实。
:lq.lmp 我的座位
派姐，我坐你上家好还是下家好？|lmp 桌底下好。|xj 他在底下报牌。|lmp 他在底下负责把我刚踢掉的鞋找回来。
我给你买双新鞋。|lmp 你上回也这么说。|bq 几码？|lmp 哥，你别替他付。|bq 给他买。他跑得快。
那我下回先来摆桌。|lmp 行。门边的别挨暖气。|lmp 算了，我把钥匙给你，你自己挑个位置。|ts 她上次把钥匙给人还是三年前。
:lq.xq 九点以后
小强老说我不自律。请问几点睡最合适？|xq 你手机一关就是最合适的时候。|ts 他关了手机会开始说梦话。|xq 那总比他打字强。
我想找你晨跑。|xq 行，给你个比闹钟管用的。|xq 迟到一次，请碳水吃一顿。|ts 能包月吗？
你是怎么做到天天准时的？|xq 也想偷懒。有时候在楼下发呆一分钟再上去。|fy 就一分钟？|xq 她看见灯亮了，会下来接我。
:lq.fy 两个人的标点
复语，我发的哪句话最难加标点？|fy 「像吗」。|mg 两个字，一个问号。|fy 有时候像个句号。有时候他把手伸出来了。
今天这个像吗？|fy 像只狗把下巴搁到膝盖上。|bq 谁的。|fy 他暂时还没说。
别费心了，给我加个屎。|fy 加了。|ts 我看看？|fy 他这回终于肯好好结尾。费点力气，还是出来了。
:lq.hh 花店的客人
花花，我要是买束花给自己，挑哪种？|hh 先说你能养几天。|bq 三天。|hh 我问的是花。
能不能活久点？|hh 买盆葱。|ts 剪了还能长，饿了还能吃。|hh 你看，有人知道你得先养胃。
我就想今天好看。|hh 那就挑今天开得最好的。|hh 你到店里别看牌子，先看哪朵让你走不动。|fy 他应该已经在看你家店的玻璃倒影了。
:lq.jj 单独留一份
我和俊杰以前分过一份外卖。谁还记得吃的什么？|ts 一份猪脚饭，两双筷子。|xcx 收货名李俊强。|fy 备注写着，筷子一双新的，一双也要新的。
他那半份怎么分的？|ts 他把瘦的挑给你。|lmp 你又偷偷把那块皮夹还给他。|ts 两个人互相往碗里挪，酱汁全掉裤子上了。
我还没把饭钱给他。|fy 他后来跟我说你请过他了。|mg 你自己没印象？|fy 刮风的那天，你在车站把伞给他了。
:lq.group 我的群名片
我退出三分钟，你们会给我改个什么群名片？|ts 正在消化。|bq 下楼中。|xcx 此人上次响应超时。|lmp 都太长了。本店招牌。
哪道招牌？|xj 白切也行。皮厚，弹。|mg 九转大肠。|ts 确实，留了一点自己原来的味道。
那我不退了。|fy 好。|bq 嗯。|qbr 留着。|xj 对了李老板，周六有空吧？|lmp 找到第四个了。
:mg.lmp 闺蜜席
Maggie 和派姐意见不一样时，碳水听谁的？|mg 她自己。|lmp 她自己。|ts 你俩背着我对过口供吧。
那你们为啥老吵？|lmp 一个人负责问她要不要再试一次。|mg 一个人负责递纸。|ts 有一回她俩递的都是纸。因为我喝汤从鼻子里喷出来了。
我能发表意见吗？|mg 不能。|lmp 你先交一份书面材料。|mg 也行。她自己决定拆不拆。
:hh.lmp 牌桌上的花
花花，你送给派姐的花为什么只剩花梗了？|hh 花瓣我也想问。|lmp 夹在账本里。|lmp 有一瓣跟上个月的收据粘一块儿了。
花能替我抵牌钱吗？|lmp 不行。|hh 你可以帮我送花。|bq 给谁。|hh 怎么这个时候你就有空了？
她下回胡了你还送吗？|hh 送。|lmp 那我下回穿条有口袋的裙子。|ts 你不是带包吗？|lmp 口袋里一伸手就能碰到。
`;
const pairedTalk=Object.create(null);
{
 let now;
 for(let row of tableTalk.trim().split('\n')){
  if(!row)continue;
  if(row[0]===':'){
   let [key,title]=row.slice(1).split(' ');key=pairID(key);
   if(own(pairedTalk,key))throw Error('重复话题 '+key);
   now=pairedTalk[key]={title,turns:[]};continue
  }
  const [text,...reply]=row.split('|');
  if(!reply.length||reply.some(x=>!ids.includes(x.split(' ')[0])))throw Error('不认识的发言 '+row);
  now.turns.push({text,reply})
 }
 for(const [u,v] of links)if(pairedTalk[tieKey(u,v)]?.turns.length!==3)throw Error('没有两个人的话题 '+u+' '+v);
}

let pairFocus='';
const pairTrail=(key,rows=s?.free||[])=>rows.filter(e=>e.kind==='pair'&&e.from===key);
const pairGroup=()=>groupLive()&&!!f.v.feast;
function pairLog(e){
 return own(pairedTalk,e.from)?pairedTalk[e.from].turns[e.reply]:null
}
function pairClean(a){
 const note=pairLog(a);if(!note)return null;
 return {kind:'pair',from:a.from,reply:a.reply,topic:0,sticker:false,w:'',at:a.at,tag:a.tag,text:note.text}
}
function pairQuote(e){
 if(e.kind!=='pair'||!e.reply||!own(pairedTalk,e.from))return;
 let first=pairedTalk[e.from].turns[0].reply.at(-1);
 return names[first.split(' ')[0]]+'　'+first.slice(first.indexOf(' ')+1)
}
function pairDesk(el){
 el.className='pairdesk scroll';
 if(freeLock){el.innerHTML='<small>等他们接完这句……</small>';return}
 if(!own(pairedTalk,pairFocus)){
  let tally=0;
  const items=links.map(([w,k])=>{
   const id=tieKey(w,k),entry=pairedTalk[id],history=pairTrail(id),progress=new Set(history.map(a=>a.reply).filter(Boolean)).size;
   if(progress)tally++;
   const phase=history.length?(history.at(-1)?.reply===0?'继续问':progress===2?'已聊完':'另一个问法'):'';
   return btn('duet:'+id,`<span>${member(w)}${member(k)}</span><span><b>${entry.title}</b><small>${labelFor(w)} · ${labelFor(k)}</small></span>${phase?'<em>'+phase+'</em>':''}`,'duorow')
  });
  el.innerHTML=`<div class="duonav"><b>选两个人聊一件小事</b><small>聊过 ${tally} / ${items.length} 组</small></div><div class="duolist">${items.join('')}</div>`;
  return
 }
 const topic=pairedTalk[pairFocus],set=pairTrail(pairFocus),who=links.find(([a,b])=>tieKey(a,b)===pairFocus),[a,b]=who;
 const reply=set.at(-1)?.reply,active=!!set.length,done=new Set(set.map(x=>x.reply).filter(Boolean));
 const talk=i=>btn('duosay:'+i,`<span>${attr(topic.turns[i].text)}</span><em>${done.has(i)?'问过':i?'追问':'发到群里'}</em>`,'duosend');
 const title=active?(reply?'换句话试试':'选一句接话'):'先问一句';
 el.innerHTML=`<div class="duonav">${btn('duet:list','‹ 换一组','duoreturn')}<b>${labelFor(a)} · ${labelFor(b)}</b>${active&&reply?btn('duosay:0','从头问','duoreturn'):'<small>'+title+'</small>'}</div>
 ${active?'<p class="duoline">'+attr(topic.turns[0].text)+'</p>'+talk(1)+talk(2):talk(0)}`
}
function pairControls(a,id){
 if(!['pairChat','duet','duosay'].includes(a))return false;
 if(!pairGroup())return true;
 if(a==='pairChat'){
  if(!own(pairedTalk,id))return true;
  pairFocus=id;asideStart(false,'','pair');return true
 }
 if(boxmode!=='aside'||freeLock)return true;
 if(a==='duet'){
  pairFocus=own(pairedTalk,id)?id:'';
  asideTools('pair');return true
 }
 if(a==='duosay'&&own(pairedTalk,pairFocus)){
  const edit=$('freetext');if(!edit||edit.disabled)return true;
  if(edit.value.trim()||quoting){hint('手里还有一句话。先发完，或清空以后再问。');return true}
  const reply=+id;
  if(reply&&!pairTrail(pairFocus).length)return true;
  const row=pairClean({at:s.i,tag:String(f.no),from:pairFocus,reply});
  if(row)emitGroup(row)
 }
 return true
}
