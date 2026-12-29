'use strict';
// 回水巷的前一个晚上。每次约定都有当事人，只有碰面或被转述才会传出去。
const invites=[
 ['ts','18:30','枣巷','去吃两碗馄饨','跟我吃顿饭？枣巷拆门头，今晚最后一锅。','给我留个缺口的勺子。','小馄饨两份，多放虾皮。我在门口等你。','今天你先吃，我不赶着散场才去。','那我叫 Maggie。她一口吃仨，伤感不到哪里去。'],
 ['qbr','19:30','健身房','器械课后走一圈','七点半。今天最后一节空了。带你走走？','去。少穿一件，今晚练热的。','好。后门刷我卡。','这节我不去了。你也早点下班。','嗯。我把课让给别人。'],
 ['bq','20:00','北码头','沿河兜一圈','八点。试车，坐不坐？','副驾给我。','不载别人。','今天先别给我留位。','行。接单了。'],
 ['xcx','21:00','电车站','去吃半价寿司','半价寿司，带上你还得多买一盒。来不来？','了解。带上你自己的醋。','はい。九点，出站口。','今晚吃不下了。帮我向那条鱼致歉。','我会亲口的。字面意思。']
];
const dateCode=(v,i)=>!!((Number(v.calendar?.slice(1))||0)&(1<<i));
const scheduleStr=n=>n===0?'今晚都先婉拒':invites.filter((_,i)=>n&(1<<i)).map(x=>names[x[0]]).join('、');
const dateVisits={
 ts:`#bg_stall ts_eat
她用鞋跟替我勾出来一张矮凳。我们挤在塑料雨棚底下吃馄饨，十几块钱买了一场跟谁都说不清楚的婚礼。
ts 你嘴角破了。
lq 最近嘴用得勤。
ts 我说给你吹凉点。谁查你考勤了。
~later_ts.y 她吃到第三个，我开始掏手机。她把自己那碗的三个也捞给了我。勺子放下的时候，锅里还在响。
~later_ts.y ts 去吧。要赶下一摊就别非给我演个撑死。
~later_ts.n 我俩站在棚下看老板拆了半块招牌。她说剩下那个「馄」字长得好孤独，先帮它把旁边的也卸了。`,
 qbr:`#bg_gym qbr_day_coach
乔把跑步机调到最低速，在我隔壁开了另一台。纸杯里一层温水，手伸出去，我们的手背蹭了一下。
lq 我花两百，就买你陪我走路？
qbr 这节我请你。
我这才发现他没穿工服。手表上，平时数心跳的那个小红点灭了。
~later_qbr.y 跑了六分钟，我提前摁停。他那边的皮带还在走。他说，你走吧。那天他一个人又往前走了多远，我没敢问。
~later_qbr.n 他陪我走到器械全熄了灯。两个人花了四十分钟，谁也没从原地挪开。`,
 bq:`#bg_car_front bq_day_soft
他打着双闪，我一屁股坐进副驾。车里两股味，干净的洗衣粉，他夹克上味道很淡的汗。我把窗升起来。
lq 不试车吗？
bq 试过了。挺好。
lq 那我来干吗的？
bq 看河。
~later_bq.y 车转过两道路口，我让他停在电车站。他没问第二遍，熄了火，把我刚才夸舒服的靠枕也拆给了我。
~later_bq.n 他真开着车沿河绕了一整圈。回到原地，仪表跳了二十四公里。我问多少。他说你欠我二十四分钟，不找零。`,
 xcx:`#bg_sushi xcx_day_smile
他选了店里最靠窗的两个位置。我们一人掰开一双筷子，木刺都留在我这一头。
xcx お疲れさま。辛苦啦。
lq 怎么，今天不骂我？
~rush_xcx.y xcx 你晚了八分钟。生鱼片已经替我骂过你了。它们翻了七个白眼。
~rush_xcx.n xcx 您居然没迟到。生鱼片比您慢了一站，我只好骂它。
他把手里那双递给我，自己慢慢地拿指甲刮掉那几根小木刺。我今天最怕的事来了。有人问我，还吃得下吗。
他问得很轻，一点没有催我的意思。`
};
const breaksBy={
 ts:['好，我把你的那份退了。谢谢你告诉我。','加班啊。那我给你留一份。','你还来吗？','不用来了。老板在拆门。','我坐到老板把「馄饨」拆成了两截。'],
 qbr:['知道了。我去把后门锁了。','好。你忙，别忘了吃饭。','后门。','我给你留到八点了。','我在器械区替你开了一盏灯。'],
 bq:['好。我接单去了。','公司？用接吗。','到了。','走了。','我今天拒了两单。'],
 xcx:['取消成功。作为补偿，我可以心安理得吃两份。','残業ですか。记得找老板要加班费。','你是不是坐过站了？','店员让我把最后一碟打包。我不等了。','你那半盒，后来丢在了站台。']
};
function fridayEve(){
 const masks=Array.from({length:16},(_,n)=>'m'+n+'='+scheduleStr(n));
 let out=`
:M0e|上周五 17:52|工位 · 下班前|分手前十四小时|把钟往回拨一星期。那时候我和碳水还没分，至少我以为没有。|替今晚的四个邀请回信
#bg_desk lq_phone
四条消息挤在屏幕上。我大拇指很忙，心倒跟今天来实习似的，什么也不打算管。
`+invites.map(([w,,,,t])=>'@'+w+' '+w+' '+t).join('\n')+`
#bg_desk
跑遍四个地方，得把一顿饭切成四个试吃装。时间够不够，先看我这张嘴管不管得住。
?calendar|今晚想答应谁？可以多选。|`+masks.join('|')+'\n';
 for(const [w,,,,,yes,ok,no,reply] of invites){
   out+=`~book_${w}.y @${w} lq ${yes}
~book_${w}.y @${w} ${w} ${ok}
~book_${w}.n @${w} lq ${no}
~book_${w}.n @${w} ${w} ${reply}
`
 }
 out+=`~calendar.m0 #bg_room_night lq_day
~calendar.m0 今晚我谁也没约。花了两个小时给自己煮泡面。水开了四回，前三回都忘了放面。
~calendar.m0 吃完我下楼去扔垃圾。人要是和自己待上一会儿，倒也不至于马上死。
`;
 for(const [i,[w,clock,place,what]] of invites.entries()){
 let b=breaksBy[w],key='go_'+w;
 out+=`[book_${w}.y
:M0d${i}|上周五 ${clock}|去${place}的路口|${what}|手机提醒我，${clock}，${place}。${names[w]}等着答复。|把这一站说清楚
#bg_street_${i?'night':'day'} lq_phone
${i?'~rush_'+w+'.y 我跑得嘴里泛起一股铁锈味。导航提醒我，上一处多磨蹭了几分钟，这一站已经要迟到。':''}
~rush_${w}.n 约的时间快到了。我手里还捏着一句「今天不去」，要说只能趁现在。
?go_${w}|这趟怎么安排？|show=赶去${place}见面~${w}+5|cancel=赶紧改口，请对方别再等我~lq+3|lie=说公司加班，溜去别处~${w}-4,lq-4|ghost=不回，等对方自己走~${w}-8,lq-5
[${key}.show
${i?'~rush_'+w+'.y @'+w+' lq 我在跑了。还有八分钟，对不起。':''}
~rush_${w}.n @${w} lq 到了。我来找你。
${dateVisits[w]}
]
[${key}.cancel
@${w} lq 刚才答应快了。我赶不过去，今晚别等我。
@${w} ${w} ${b[0]}
~rush_${w}.n 我在手机里划掉了这个约。比想象中轻，没让人久等的那点时间，两头都还在。
${i?'~rush_'+w+'.y 早该说的。屏幕那头的「好」字回得比我跑得快。':''}
]
[${key}.lie
@${w} lq 我还在公司加班，今晚走不开。
@${w} ${w} ${b[1]}
~alone_${w}.y 我拐进巷口的便利店。用一个加班的晚上把冷柜前面那块地站热了。
${i<3?'~alone_'+w+'.n 下一站的地址在屏幕上一亮。我把公司的灯编得通明，头也不回地走了。':''}
]
[${key}.ghost
@${w} ${w} ${b[2]}
我摁灭屏幕。过了一阵，我的裤兜里烫了一下，像有半截烟没掐干净。
@${w} ${w} ${b[3]}
]
]
`
 }
 out+=`:M0r|上周五 22:08|巷口 · 红灯|口供|所有的闹钟都响完了。巷口的红灯还有四十八秒。|看清谁亲眼见到了谁
#cg_v_hazard
~failed.y 我伸进兜里摸钥匙，先摸到了一手汗。今晚哪怕有一个人问清楚，我这身皮都得在这里脱一层。
~failed.n 四十八秒，够我数一数今晚有没有对谁说了不算的话。
~seen_party.y @group lmp 说件好玩的。我在门口见到李强了。
~seen_party.y @group lmp `+'《当天目击》'+`
~seen_party.n 我贴着巷口玻璃站了一会儿。我在玻璃里也分了身，背后的那个正学着往旁边溜。
[failed.y
?trace|手机还在震。今晚的行踪，怎么交代？|public=在群里把四个邀请逐一讲清~lq+6,mg+6|private=只私聊没等到我的人~lq+4|erase=发了定位又立刻撤回~lq-3|vanish=关机，谁也不理~lq-6
~trace.public @group lq 先说一下我今晚干了什么。丢人，欢迎各位坐着看。
~trace.public @group lq 《周五清单》
~trace.public @group mg 说一遍不算赔。明天见了人，自己道歉。
~trace.erase @group lq +loc|回水巷口|下雨了，谁有伞
~trace.erase @group sys 你撤回了一条消息
~trace.erase @group mg 截图了。你后面那盏招牌比你这张脸还好认。
~trace.vanish 我从衣服里摸出手机，长按。手机说要再滑一下才能关机。它怕我后悔，考虑得比我周到。
~trace.vanish&found.y 十分钟以后我又把它打开了。怕世界末日通知不到我。
~trace.private 我把群聊放在一边，点开那几个我刚才不肯进去的窗口。
`;
 for(const [w] of invites)out+=`~trace.private&go_${w}.lie @${w} lq 对不起，没加班。是我不敢跟你说我排不开了。
~trace.private&go_${w}.ghost @${w} lq 消息看见了。让你白等了，对不起。
~trace.private&go_${w}.lie/trace.private&go_${w}.ghost @${w} ${w} ${breaksBy[w][4]}
~trace.private&found.y&go_${w}.lie/trace.private&found.y&go_${w}.ghost @group ${w} 约我的也是他。私下说过了，我自己来认。
~go_${w}.lie&found.y&trace!public&trace!private @group ${w} ${({ts:'你不是在公司加班吗？',qbr:'你公司搬了？',bq:'加班。嗯。',xcx:'なるほど。原来是移动办公。'})[w]}
~go_${w}.ghost&found.y&trace!public&trace!private @group ${w} ${({ts:'原来手机还在身上。',qbr:'下次钥匙放前台。',bq:'不接了。',xcx:'您失踪的这段时间，寿司已安详地去世了。'})[w]}
`;
 out+=`[found.y
@group xj 哈哈哈哈。等一下，原来你们说的是同一个李强。
@group mg 几位，别替他说。他有嘴。
#bg_street_night lq_day_freeze
?repair|群里已经有人对上时间了。|own=承认自己贪心，逐个道歉~lq+7,mg+6|joke=发个表情包，问周六谁打牌~lq-4,lmp-3|mute=退出聊天，假装没看见~lq-6|single=私下问当事人，要怎么补~lq+3
~repair.own @group lq 对不起。什么好事都想占，散了又不肯先付钱。我去挨个赔。
~repair.own @group mg 行。今晚最好听的一嘴屁。
~repair.joke @group lq %lq
~repair.joke @group lq 周六还有麻将吗？
~repair.joke @group lmp 有。你别坐庄。东南西北四家都缺你一个交代。
~repair.mute 手机摁进裤兜。过街的人全走完了，剩我一张红脸，给对面的车当信号灯。
~repair.single 我把自己的日历拍下来，发给今晚让我晾着的人。请你们挑时间。我答应一个就把那天锁死。
`;
 for(const [w] of invites)out+=`[go_${w}.lie/go_${w}.ghost
~repair.single @${w} lq 今晚我没去，是我不对。要怎么补，你说了算。
~repair.single @${w} ${w} ${({ts:'明天中午你别走。',qbr:'别补。下次你自己来关灯。',bq:'下次提前说。',xcx:'补课费是下次您来排队。'})[w]}
~repair.own @${w} lq 对不起。今天让你白留了时间。下回我排不开，第一句就告诉你。
]
`;
 out+=`
]
[found.n
~trace.private 我没在群里看见一个人拿这事开玩笑。原来没人外传的时候，丢脸这件事也能挺疼。
~trace.vanish 红灯转绿了。没有人来揭穿我。别人白留给我的时间，也没有因此便宜半分钟。
]
]
[failed.n
~seen_party.y @group xj 不容易啊，李强今天居然按表走。
~seen_party.y @group lq 刚夸完我就想迟到。
~seen_party.n 我从衣服口袋里摸出家门钥匙。没欠谁时间的晚上，钥匙都轻一点。
]
~trace.vanish&found.n 我在门洞里重新开了机。锁屏上干干净净，连句脏话都没有。
~trace.vanish&found.n 我回了个到家。怕再多打一个字，就得把整个晚上都说清楚。
#bg_room_night
@ts ts 明天早上，留五分钟给我。把钥匙也找一下。
~go_ts.show 她刚才还在替我吹凉勺子。我就仗着这一口热，觉得第二天说什么都来得及。
~go_ts.ghost 她一个人等到馄饨店拆了门头。这是我今天最不敢算的那一段时间。
~go_ts.lie 她还真给我留了一碗。从她家到我家六百米。我没好意思去拿。
~go_ts.cancel/book_ts.n 刚才退掉的是今晚的饭。我们俩真正的那笔旧账，明天早上才到期。
`;return out;
}
function dateFacts(v){
 let values=invites.map(([w])=>v['go_'+w]||'no'),result={};
 let seen=[];
 invites.forEach(([w,,,what],i)=>{
   const truth=values[i];
   let busy=invites.slice(i+1).some((_,q)=>dateCode(v,i+q+1));
   result['book_'+w]=dateCode(v,i)?'y':'n';
   result['later_'+w]=busy?'y':'n';
   result['rush_'+w]=(i>0&&values[i-1]==='show')?'y':'n';
   result['alone_'+w]=busy?'n':'y';
   if(truth==='show')seen.push(i)
 });
 result.seen_party=seen.length>1?'y':'n';
 result.failed=values.some(m=>m==='lie'||m==='ghost')?'y':'n';
 result.found=result.failed==='y'&&(v.trace==='public'||v.trace==='erase'||seen.length>1)?'y':'n';
 return result;
}
function liveWords(txt,v){
 if(!txt.includes('《'))return txt;
 if(txt==='《当天目击》'){
  let sites=invites.filter(([w])=>v['go_'+w]==='show');
  return '我送票的时候在'+sites[0][2]+'看见他，转回来路过'+sites.at(-1)[2]+'又看见他。你们谁在批发李强？'
 }
 if(txt==='《周五清单》')return invites.map(([w,t,p])=>p+'，'+({show:'去了',cancel:'提前取消了',lie:'说加班，其实没有',ghost:'看见消息没回'}[v['go_'+w]]||'没答应')).join('。')+'。';
 return txt
}
