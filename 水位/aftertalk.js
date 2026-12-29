'use strict';
// 群友接得住刚发生的事。只允许亲历者先说，第二人接的是刚刚公开的话。
// 回放按消息所在句的状态还原。尚未走到的事既不显示，也不替过去的李强回答。
const rememberedTopics={
 food:['我周六中午点的啥？',/(?:周六|那天|上次|中午|午饭|我).{0,6}(?:吃|点)(?:了|的|过).{0,5}(?:什么|啥|哪[个份家碗]|来着)|午饭吃的哪样/,{
  noodle:[['ts 葱油拌面。第二撮葱你自己撒的。','mg 你俩每次吃东西都要办交接手续吗？'],['ts 一碗面。两双筷子。你脸上有一根没结账的。','lmp 现在补？','ts 他赔不起。']],
  cake:[['ts 焦边年糕。我咬断的，薄的那半是你的。','lmp 你俩吃个饭还接力。'],['ts 你非得从我嘴底下抢年糕，舌头没烫掉算老板行善。','mg 老板罪过大了。']],
  bento:[['ts 叉烧烤鸭双拼。','lmp 两块叉烧交给你了是吧。','ts 依法纳税。'],['ts 你盒饭里最好吃的那块鸭皮，我掀起来给你找了两回。','xcx 双拼还含人工服务？','ts 限时的。']]
 }],
 mah:['我那手三筒，帅吗？',/(?:三筒|三饼|麻将那手|那手牌|我胡了没)/,{
  win:[['lmp 你胡的。我到现在还在想你怎么没错过。','xj 也就三筒能等到他。'],['ts 我把手按你牌上，汗出得跟自己胡了一样。']],
  skip:[['xj 胡了。按我的指示。','lmp 军师费我替他收了。'],['xj 这副牌我至少算半个爹。','ts 另半个也给你，当事人不配。']],
  pong:[['lmp 白送的胡不胡，你要碰。','xj 辛苦了，真怕你不输。'],['lmp 宁可浪费三筒，也要自己再挑。这个我倒支持。']],
  pass:[['xj 你让过去了。我记得比自己输的都牢。'],['lmp 我还等着你后悔，你倒好，看我拿了第四张。']]
 }],
 seat:['师傅，我上回坐哪儿？',/(?:坐的|坐在|坐哪|坐了).{0,8}(?:前排|后排|副驾|哪[边儿里]|车|座|来着)|我.{0,4}坐哪儿了/,{
  front:[['bq 副驾。','bq 连安全带都要人伺候。','lmp 这项另外收费的吧？'],['bq 右手边。往左一点就碰到我。','xj 司机，减速。']],
  rear:[['bq 后排。抱着袋子。','lmp 你比那一袋值钱吗？','bq 差不多。'],['bq 后视镜里。','fy 这位司机倒是挺会写。']]
 }],
 heat:['我那一铲子值多少？',/(?:铲子|翻得|翻面|锅里那片|第七分).{0,8}(?:早|焦|谁|行|好|后|值|怎么|吗|哪)/,{
  gold:[['xj 七分钟翻出了花。','ts 这盘以后都照着这个来。'],['qbr 别再练了。先吃。']],
  soft:[['xj 你把一块年糕翻成了煎鼻涕。','xcx 请勿用这种方式描述我的同胞。'],['ts 下次忍住，第七分钟再动。']],
  burn:[['xj 糊的那一片我认领了。','ts 剩下的交给洗锅的人。'],['xj 我已经给那块锅巴买了保险。','lmp 黑得脸都认不出，保险公司肯赔吗？']],
  help:[['qbr 算我们俩的。','xj 那我去教练那儿也买个铲子课。'],['qbr 我扶了手，没替你翻。','lmp 谁来扶扶我，我也不会。']]
 }],
 waitcar:['蓝桥，那晚你等了多久？',/(?:等了多久|等了几分|七十九分|那晚.{0,6}双闪|那晚.{0,6}下楼了没|五分钟是多久)/,{
  go:[['bq 两分钟。','bq 你在穿鞋。','lmp 统计人员记一下，他真能按时。'],['bq 还没吃完那张停车票。']],
  tell:[['bq 没多等。你说留下，我就走了。','xj 这题他答对了。'],['bq 听见你说别等，我就不等。','bq 没说我不想。']],
  lie:[['bq 七十九分钟。','bq 说好五分钟。','mg 这条别撤了，你自己往上翻。'],['bq 一张停车票，两条口香糖，补时七分钟。','fy 还不算开回去的那一段。']]
 }],
 salmon:['那顿日料我先碰了什么？',/(?:日料|寿司|回转台|第七盘).{0,10}(?:碰|先|拿|吃|夹|什么|啥|拦)/,{
  egg:[['xcx 玉子烧。厚一点的分给你了。','mg 又有人把好东西让给他。'],['xcx 半分こ。只许问一次，两次就分没了。']],
  fish:[['xcx 你拦住那盘三文鱼的时候，后面已经堵了三盘。','bq 违停。'],['xcx 不是我。三文鱼。']],
  soy:[['xcx 酱油瓶。你把它挪到中间，跟要拉人做证似的。'],['xcx 我们本来有两瓶酱油。','lmp 懂了。共享的是瓶。']]
 }],
 box:['鸡哥，盒盖现在怎么样？',/(?:盒盖|卡扣|蟑螂盒|老四的家)/,{
  mend:[['xj 胶带还在。多谢李师傅出手搭救。'],['xj 这回老四逃狱可能要买把剪刀。']],
  hold:[['xj 盒盖还得换。手倒是不抖了。'],['xj 谢谢关心。你没问错那一句。']],
  blame:[['xj 漏的地方我会修。别的我们自己说。'],['qbr 别拿虫子说事了。','xj 好。']]
 }],
 shutter:['这回拍照我在哪儿？',/(?:我|李强).{0,6}(?:入镜|合影里|拍进[去来]|照片里|拍照我在哪|相片里)/,{
  sit:[['fy 坐在那把椅子上。终于。','lmp 他还拽着你呢。'],['xcx 我旁边。放大一下，牙上有葱。']],
  call:[['ts 在窗户上。有手有脸。我验过了。'],['fy 这回你自己把倒影搬进来的。','xcx 玻璃算第几桌？']],
  hold:[['xcx 在手机后面。我给你发过一颗糖的片酬。'],['ts 心眼子在我边上，身子在拍照。','fy 背面可以签名字。']]
 }]
};
// 让一场戏演完再翻旧账，包括已经选了菜、菜还没端上来的几句。
function memoryReady(key,frame){
 return !!frame?.v&&(!frame.ch||frame.ch.no>options[key]?.no)
}
function memoriesFor(frame){
 const v=frame.v;
 return Object.keys(rememberedTopics).filter(key=>memoryReady(key,frame)&&Object.hasOwn(rememberedTopics[key][2],v[key])).sort((a,b)=>options[b].no-options[a].no)
}
function historyMatch(text,frame){
 const flat=text.replace(/[，。？！?!、 .]/g,'');
 return memoriesFor(frame).find(key=>{
   const [exact,pattern]=rememberedTopics[key];
   return exact===text||pattern.test(flat)
 })
}
function heardBefore(key,frame,reply){
 const table=Object.hasOwn(rememberedTopics,key)&&rememberedTopics[key][2];
 if(!table||!memoryReady(key,frame)||!Object.hasOwn(table,frame?.v[key]))return null;
 return table[frame.v[key]][reply]||null
}
function remindButton(key){
 return btn('rememberWx:'+key,rememberedTopics[key][0],'memory-chip')
}
function recentChips(all=false){
 const available=memoriesFor(f);
 if(all)return available.map(remindButton).join('');
 const last=s?.free?.findLast(o=>o.subject&&o.at<=s.i&&available.includes(o.subject));
 const current=last&&last.subject===available[0]&&available.length>1?available[1]:available[0];
 return current?remindButton(current):''
}
