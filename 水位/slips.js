'use strict';
// A game within the group chat. The old slips are fiction, not quotations from a live conversation.
const scraps=[
 ['ts','我想当一双筷子。谁刚进门我就知道他饿了。','bq ts lmp',[
 'bq 谢谢。我的志愿是把这双筷子运到馆子里。',
 'ts 总算有点良心。那你说说，我为什么偏想当一双？',
 'lmp 我写那两根一般是为了算谁还欠我一顿。'],
 'ts 是我。一个人举一根吃饭，戳完一桌子，自己那碗还空着。','mg 她用筷子尖夹过花生米，一次五粒。谁说一根吃不上。'],
 ['xcx','五秒内能答你的事，为什么用了二十分钟？刚才我在删。','xcx fy qbr',[
 'xcx 正解。语法没有问题，主语有。',
 'fy 我要是负责删，这张纸就只剩标点符号了。',
 'qbr 我一般在想打哪个嗯。'],
 'xcx 我把「またね」发出去以前，想看看下一次是几月几号。','ts 有请中文翻译。','xcx 下次见。'],
 ['xq','要跑得比楼下那一小段路灯早亮十分钟。','qbr xj xq',[
 'qbr 路灯坏了我报修，不跟它比。',
 'xj 我会提前下楼。跑不了，还是骑车吧。',
 'xq 观察力总比你的配速有进步。'],
 'xq 是我。我老婆嫌电话接起来喘，不像个正经人。我早到一会儿，先把气匀了。','lmp 九点这个梗我宣布从今天起少用一次。'],
 ['xj','我跟门禁练过好多次粤语。讲完「唔该」，它总会应我一句「门已开」。','xj bq hh',[
 'xj 你怎么知道的？门禁还漏风吗？',
 'bq 我一般讲普通话。「师傅，麻烦抬下杆。」',
 'hh 我住一楼。爬窗都比门禁快。'],
 'xj 本人。这机器就是有礼貌。我有时想再讲两句，它已经把门关了。','qbr 到楼下给我电话。我下来。'],
 ['hh','有一回我买了两枝一样的，一枝送人，一枝想替自己收一下。','ts mg hh',[
 'ts 葱？葱要看送谁。有人连盘里的都要我给他挑出来。',
 'mg 一样的买两枝，第二件半价可以。',
 'hh 我还以为没被别人看见。'],
 'hh 我写的。都是蓝色。一枝在他车上待了八小时，一枝在我这里开了五天。','bq 车上那枝拿上楼了。养了七天。'],
 ['lmp','能四个人都来，就先别教我怎么算输赢。','xj lmp lq',[
 'xj 这题我倒想认领。奈何我一坐下就学会了怎么算输。',
 'lmp 眼睛不错。下回记得用来看牌。',
 'lq 我吃饭也不怎么讲输赢，讲先来后到。'],
 'lmp 我说的。连我妈都觉得我爱玩。每次三缺一，其实缺的是我想见的那个。','xj 请问这套骗术已经放弃了几桌其他的三位？'],
 ['qbr','杠铃下面那个人还没说不行，你就不要伸手。要他知道你在。','bq qbr xq',[
 'bq 我开车两只手都没空。',
 'qbr 嗯。我的。',
 'xq 这么讲究的东西我不碰。我的杆是楼下晒被子的。'],
 'qbr 第一回卧推，我师父就说这句话。他手在那儿，我多做了三个。','xj 难怪每次我说在，你一晚要加三节。'],
 ['mg','你们分了，我帮忙搬。和好了，我也不退车费。','lmp ts mg',[
 'lmp 我还等着收两遍喜糖，哪儿有空搬家。',
 'ts 是我我就要两趟打包费。盘子都要单独包报纸。',
 'mg 识字了。可喜可贺。'],
 'mg 我有一个朋友。她说这次真的，我就过来。她说下次吧，我就坐下吃个饭。','ts 那次饭还是你付的钱。','mg 次数太多了。哪次？'],
 ['fy','按完快门还站在后面的人，是不是不喜欢照相？','fy jj xcx',[
 'fy 我自己那张。刚看这几个字，觉得问得很轻浮。',
 'fy 俊杰当年是洗照片那一个。他写字不带问号。',
 'xcx 我专门算过跑回桌前够不够十秒。这题还没轮到我问。'],
 'fy 是我。三年前本想用手捂住闪光灯，看看他会不会跑回来抢。','xj 那相机很贵，李强一般会先想怎么跑。'],
 ['bq','有时我已经到了。还想再在楼下转一圈。','lq bq xq',[
 'lq 确实，我在楼下找过好几回厕所。',
 'bq 嗯。先不要问。',
 'xq 超过三公里不记录在运动软件里，我不白转。'],
 'bq 我写的。车一停，坐旁边的人就解安全带了。','lmp 我以前以为我哥很爱听导航姐姐说重新规划路线。'],
 ['jj','水进去以前，我把插座上头那面钟取下来了。现在它还走。','xcx hh jj',[
 'xcx 我当天只抢救了饭。饭已经不走了。',
 'hh 我当时两手拎着凳子。那面钟从我头上过的。',
 'fy 对。答对了，他这会儿也不必非得出来谢你。'],
 'fy 是俊杰。搬走那一天他把钟校准了，还在背后夹了一节没拆封的电池。','mg 不欠谁的。连明年的电也不欠。'],
 ['lq','要是哪天我不开口，能不能还算我一个。','lq xj ts',[
 'lq 这字像狗啃出来的，是我胃口。',
 'xj 倒也不必把我说得这么惨。我随时可开第二桌。',
 'ts 我会自己拖张椅子坐，才不问呢。'],
 'fy 李强自己写的。为了不让别人认出来，他全用左手。','mg 翻个面。背面还写着他的外卖地址。']
].map(([author,line,names,reactions,...after])=>({author,line,who:names.split(' '),reactions,after}));
function quizChoice(index,which){
 const unit=scraps[index],id=unit.who[which];
 return '我猜是'+names[id]+(id==='lq'?'，我本人。':'。')
}
function quizHistory(){
 const all=(s?.free||[]).filter(x=>x.kind==='quiz'),last=all.at(-1);
 if(!last)return {next:0,score:0,answered:0};
 const rolled=all.slice(-Math.min(last.topic+1,12));
 const score=rolled.filter(x=>scraps[x.topic].author===scraps[x.topic].who[x.reply]).length;
 return {next:(last.topic+1)%12,score,answered:last.topic+1}
}
function replyQuiz(e){
 const item=scraps[e.topic];if(!item||!item.reactions[e.reply])return;
 const lines=[item.reactions[e.reply],...item.after];
 if(e.topic===11){
   lines.push('fy 还有第十三张，背后是空的。你往亮的地方照一照。');
   lines.push('lmp 一、二、三……十一道指甲印。当年我们每个人都替你摁了一下。');
   lines.push('ts 这就是答复，李强。没让你开口，一直都算你一份。');
 }
 return lines
}
function quizLabel(e){
 return '第'+(e.topic+1)+'张纸条　「'+scraps[e.topic].line+'」'
}
let roundAgain=false;
function quizTools(el){
 const {next,score,answered}=quizHistory(),d=scraps[next];
 el.className='slipGame scroll';
 if(freeLock){el.innerHTML='<b>纸条传了一圈，等他们揭晓答案……</b>';return}
 if(answered===12&&!roundAgain){
  el.innerHTML='<b>猜中了 '+score+' / 12　·　第十三张已经拆开</b><p>三年前的收据，原来还能借它再开一桌。</p><div>'+btn('quizMore','再猜一轮')+btn('tool:topics','回去闲聊')+'</div>';return
 }
 const title=next?`第 ${next+1} / 12 张　·　已猜中 ${score} 张`:'谁写的？　·　三年前饭桌上的十二张纸条';
 el.innerHTML=`<small>${title}</small><b>${d.line}</b><div>${d.who.map((w,n)=>btn('quizPick:'+n,av(w)+names[w],'',freeLock)).join('')}</div>`
}
function sendGuess(n){
 if(freeLock||!$('freetext')||!Number.isInteger(n)||n<0||n>2)return;
 const {next,answered}=quizHistory();if(answered===12&&!roundAgain)return;
 roundAgain=false;
 const entry={at:s.i,tag:String(f.no),kind:'quiz',topic:next,reply:n,text:quizChoice(next,n),w:'',sticker:false};
 emitGroup(entry)
}
