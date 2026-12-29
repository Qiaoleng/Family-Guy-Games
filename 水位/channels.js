'use strict';
const extraRooms={
 brunch:['今天吃什么',['ts','lmp','mg','lq']],
 allies:['李强受害者联盟',['mg','lmp','ts','bq','xcx','lq']],
 roaches:['广东蟑螂养殖技术交流群',['xj','qbr','xcx','lq']],
 offstage:['没有李强的恶搞之家',['fy','xj','lmp','mg','ts','bq','xcx','qbr','xq','hh','jj']]
};
const hasRoom=id=>Object.hasOwn(extraRooms,id);
const brunchStart=`
:MgA|周六 11:56|排队 · 新群|今天吃什么||先看懂拼桌号
#bg_street_day lq_phone
店里排到前面两桌时，碳水把我拉进她和两个闺蜜的小群。群公告只有一行，「别问吃什么，你来提方案」。
@brunch sys “碳水教母”邀请你加入了群聊
@brunch lmp 欢迎李强老师。今天终于能知道这个人一天到底吃几家了。
@brunch ts 中午拼桌号，三个窗口。别走错院子。
@brunch mg 第一条纪律，提议吃随便的人一个人吃屎。
?dishGroup@brunch|小群第一句。还没正式点菜。|host=我听教母的，等会儿我自己点。~ts+3,lq+2|stool=那我先问一下，屎从哪个窗口领？~lmp+5,mg-2|pair=咱们俩能坐一张桌子吗？~ts+2,lmp+3
~dishGroup.host @brunch ts 学会了，有主见的小狗可以多领一双筷子。
~dishGroup.host @brunch mg 他连自己点都要先听你的。
~dishGroup.stool @brunch mg 你这张嘴就是自助窗口。
~dishGroup.stool @brunch lmp 哈哈哈哈哈哈。我还在排奶茶，隔壁说可以免费加料。
~dishGroup.pair @brunch lmp 我给你们查过了，靠窗那张脚底下没有横杠。
~dishGroup.pair @brunch ts 女人，停。你磕的那两颗牙早上已经拔了。
@brunch mg 点完你自己说。别让她又替你讲一次喜欢什么。
`;
const afterFood=`
@brunch ts 已确认。李强不是只会说随便。
~food.noodle @brunch lq 葱油拌面。两撮葱。算两个蔬菜。
~food.noodle @brunch mg 复议。得加上你脑袋里进的水，才是两菜一汤。
~food.cake @brunch lq 焦边年糕，半块目前还在她筷子底下。
~food.cake @brunch lmp 要不你俩各咬一头算了。
~food.cake @brunch ts 提案已经执行。换一个。
~food.bento @brunch lq 叉烧烤鸭双拼。少了两块叉烧。请求立案。
~food.bento @brunch mg 立案了。教母无罪，你再补块鸭子。
`;
const carCaller=`
:MgB|周六 20:56|车里 · 来电|我这边有个人||碳水打过来，蓝桥在场
~seat.front #bg_car_front
~seat.rear #bg_car_rear
车刚开出去一段，又在桥头的加油站停下。装粉的袋子拿胶带补了两层，我最不敢碰的那个名字倒先从屏幕上冒了出来。
?ringTS|碳水教母邀请你语音通话|answer=接听，贴着耳朵~ts+3|speaker=先问她，再开免提~ts+4,bq+3,lq+4|mute=按静音，等她挂断~ts-3|hang=挂断，发条消息~ts+1,lq+1
[ringTS.answer
@ts sys 语音通话　00:36
ts 喂。你上车了？你把那袋粉放脚底下，别总搂着。
lq 上了。搂着别的呢。
~seat.front 蓝桥偏了偏脸，只听见我这半句。他把安全带指给我看，说，你搂好。
~seat.rear 后视镜里一双眼睛往下瞥。我把怀里的半袋粉摁了摁，挺有弹性。
]
[ringTS.speaker
@ts sys 语音通话　01:02
lq 蓝桥在车上。你愿不愿意跟他说一声？
ts 开吧。司机师傅，后排那坨要是弄脏你车，明天让他自己洗。
~seat.rear bq 正按着呢。
~seat.front bq 粉在后面。人坐前面了。
她停了一个换气的工夫，才笑起来。蓝桥把声音放得很轻，说没事，我送到楼下。你早点休息。
]
~ringTS.mute @ts sys 未接听
~ringTS.mute @ts ts 忙吧。到地方回我一句就行。
~ringTS.mute 蓝桥见我把手机扣着，说，你不想接就不接。别一下一下戳那条裂缝。
~ringTS.hang @ts sys 已拒绝
~ringTS.hang @ts lq 在蓝桥车上，手上都是粉。先打字。
~ringTS.hang @ts ts 那你打起字来不是像摁指纹。洗手。
`;
const roachStart=`
:MgC|周日 20:36|饭后 · 饲养群|大强还没进群||替一个开不了口的东西说句话
#bg_home xj_home_dub
鸡哥抱着盒子去阳台。乔把厨房的门锁了。他俩隔着一堵墙，做了人类有史以来最没必要的一件事。另起了一个群。
@roaches sys “抖动的凶鸡”发起了群聊
@roaches xj 今天讲宠物蟑螂的饲养湿度。
@roaches qbr 我退了。你自己养。
@roaches sys 乔不热退出了群聊
@roaches xcx 这位同学第一节课已经脱水了。
@roaches sys “抖动的凶鸡”邀请“乔不热”加入了群聊
@roaches xj 再宣布一下。大家不许把它们踩死。
@roaches qbr 不许上餐桌。
@roaches sys 乔不热退出了群聊
?roachVote@roaches|第三次邀请还在路上。|box=卡扣换个双保险吧，住一起都安心。~xj+5,qbr+3|pet=鸡哥，挑只亲人的，给我看一眼。~xj+4|ban=别拉他了。他说了不喜欢。~qbr+5,xj-2
~roachVote.box @roaches xj 等下我量一下扣眼。你居然比客服还懂我的痛。
~roachVote.pet @roaches xj 最亲人的那只叫小强。
~roachVote.pet @roaches xcx 没事。还不到九点，他暂时不用回去。
~roachVote.ban @roaches xj 手快了。发出去了。
@roaches sys 乔不热接受邀请，加入了群聊
@roaches qbr 盒子放阳台。外边下雨了。
@roaches sys 乔不热退出了群聊
@roaches xj 好的。下课。
#bg_home_wait
我笑得有点缺氧。过一会儿，才想到他第三次进来，就为了告诉鸡哥下雨了。
`;
const clubStart=`
[found.y/waitcar.lie/gotShot.y
:MgD|周三 00:16|临时群聊|请被告入席||选择是否交代
#cg_v_mask
Maggie 发来一张今晚的照片。她们吃饭的时候共用了一块屏幕。手机旁边，三杯沾着不同口红的茶。
@allies sys “Maggie”邀请你加入了群聊
@allies mg 群规。不替当事人转发私聊。以下请本人复述。
~found.y @allies lmp 上周五那一串约是怎么回事，大家都还记得吧。
~waitcar.lie @allies bq 我自己说。有人让我等五分钟，我坐到十点十九。
~gotShot.y&mgCase!sorry&mgCase!deny&mgCase!later @allies mg 还有那条撤回。我有截图，没发。
~mgCase.deny @allies mg 我的截图还在。他先说手滑，后说是我作假。我想申请两份精神损失费。
~mgCase.sorry @allies mg 撤回那条，他已经跟我道过歉了。这一笔可以划掉。
~mgCase.later @allies mg 他说等想好了再解释。大家见证一下，墙上的钟在走。
@allies xcx 被告居然也在。まさか。
?ally@allies|当事人都在，不用猜是谁开的群。|own=我的事问我。别把别人的聊天记录发出来。~mg+5,lq+5|deny=有没有可能大家碰巧都看错了。~mg-7,lq-5|turn=咱们先投票选个会长吧。~lmp+2,lq-2
~ally.own @allies mg 总算有句像人讲的。
~ally.own @allies ts 那你把欠的时间，一次只还给一个人。
~ally.deny @allies mg 当然。我们五个人不约而同瞎了，眼科都没碰见过这种团建。
~ally.deny @allies bq 你继续。
~ally.turn @allies lmp 你。干完自己审自己，我要睡觉了。
~ally.turn @allies xcx 附议。顺便把会费吐出来。
]
`;
const outside=`
:MgE|周五 16:09|楼下 · 转来的三句|他也有一张凳子||等复语把手机收回去
#bg_street_day fy_day
复语在街角迎住我。说这个群是昨天新拉的，问过他们了，这几句可以给你看。手机拿好，别往上划，前头是骂你的。
@offstage:fy sys 以下为复语和群友同意展示的片段
@offstage:fy lmp 最后那把椅子别卖了。记得谁一直没坐过吗？
@offstage:fy xj 记得。他老站在门口说我随便。
@offstage:fy fy 李强也算一个人。谁赶得上，谁拉他坐下吃口热的。
~shun.y 我在自己的群里发话发得勤，看见这三句，竟然想把手机也交还给他。
我问他，前头骂了几页。复语说，昨天夜里就骂完了。今天一整天都在研究怎么不让你再跑。
`;
function channelEdition(t){
 const add=(marker,scene)=>{let anchor=':'+marker+'|';t=t.replace(anchor,()=>scene+'\n'+anchor)};
 t=t.replace('#bg_street_day\n~oldBox.keep',()=> '#bg_street_day\n'+mobileFallout()+'\n~oldBox.keep');
 add('M02',brunchStart);add('M2a',afterFood);add('M5b',carCaller);add('M07',roachStart);add('Ms4',clubStart);add('F01',outside);
 return t.replace('@group ts 叫你别抱紧。粉还够吗？','~ringTS.mute @ts lq 到了，刚把粉放好。\n~ringTS.answer @group ts 叫你别抱紧。粉还够吗？\n~ringTS!answer @group ts 这还能剩多少粉啊？');
}

function mobileFallout(){
 let text=`
[gotShot.y&mgCase!sorry&mgCase!deny&mgCase!later
@mg mg 消息撤了。我这里还有张图。你看，日子都翻到星期五了，那行时间还硌着我。
?proof@mg|她把截图的一角裁出来，只留了发送时间。|yes=我发的。要是要解释，也得由我自己说。~lq+5,mg+5|lie=你截错人了吧。不是我。~lq-6,mg-7|silent=等我今晚忙完。~lq-2
~proof.yes @mg mg 好。把你刚才发的这句也存在自己手机里。
~proof.lie @mg mg 我还以为你连手指都敢认领了。高估你了。
~proof.silent @mg mg 我等你，碳水也等你。房东不等你。
]
~mgCase.sorry @mg mg 那张截屏我删了。你道歉那句话没删。挺难得的，留着辟邪。
~mgCase.deny @mg mg 撤回的那张图没动过。你改的两遍口供我倒是拼成了一张。
~mgCase.later @mg mg 你说「等一等」，我等到周五。今天可别把这话拿去哄她。
~mgCase.deny/proof.lie 我在手机上按了一下自己的头像。二十几个我往上翻，个个长着同一张乖嘴。
~mgCase.sorry/proof.yes 她肯把那张图收起来，我倒忽然不敢把手机揣进裤兜里了。那一团烫得像块熟透的红薯。
~repair.joke&ally.deny @mg mg 我备忘里两条。上周躲着问打牌。周三躲着问眼科。今天打算挂什么号？
~repair.own&ally.own @mg mg 上周五你道歉，周三你拦着他们不往外发。今天把钥匙交清，这两笔我给你划了。
`;
 for(const w of canChatIDs){
  const p=({ts:'别再把我名字后面那几个字截图给我了。你当面叫我一声，比那个好听。',bq:'我这边给你改回李强了。省得别人上车看见。',xcx:'截图上那个备注。刚才在门口，差点按那个名字答应你。',qbr:'看见备注那回，我在镜子前面试了一遍。没敢念出声。',xj:'你那张截图，乔没看过。我不喜欢他从别人手机上认识我。'})[w]||'你给我起的那个备注，别发大群啊。';
  text+='~labelSeen.'+w+' @'+w+' '+w+' '+p+'\n';
  if(w!=='jj')text+='~heard.'+w+' @'+w+' '+w+' 上次开免提那句我听到了。后面的，我不替你猜。\n';
 }
 for(const w of heroes){
  text+='~postSeen.'+w+' @'+w+' '+w+' 那条朋友圈我看到了。要是忘了屏蔽我，我也不会替你装没看见。\n'
 }
 return text
}
