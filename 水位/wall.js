'use strict';
// Each item is unlocked by the visit, not by a real-world date.
// The last four fields on a row are a possible comment, the reply, and two group reactions.
const wallText=String.raw`
:porridge|M01|ts|周六 07:56|pic_meal|三片黄瓜，半只蛋。认真活了七分钟。|lmp mg|xq 这个盘子比较有饱腹感。
我觉得你这盘子空得很寂寞。|等你来舔。|xq 我以前看她发过。说是吃前照。|ts 这回真是吃前。吃完没空拍。
那另半个蛋呢？|揣走了。你以前起床都能吃掉我一个半。|lmp 你问的是蛋吗？怎么感觉你在问自己的去向。|ts 我没说给他留的。勺子也没拿第二把。
:early|M1s|xq|周六 08:02|pic_run|早上七公里。红道走一圈四百米，两个人一起走就觉得占地方。|qbr|qbr 在内道走，确实挡人。
大哥你是跟影子谈崩了吗|我老婆嫌我走快了。你有这个机会？|ts 你明天能不能倒着跑，把我的宵夜倒回去。|xq 倒回锅里还是胃里？
那你就走慢点。|今天慢了。她在给我照相，等她一下。|xj 我请问两位，怎么一位走太快，一位永远在原地？|xq 他那种原地属于全城都有落脚点。
:tiles|M03|lmp|周六 14:48|pic_table|开桌。四把椅子都能坐。请个别人珍惜单独坐的机会。|bq xj|xj 谁带来的财神能请谁带走吗
我申请坐你哥腿上，省张椅子。|我哥说他戒碳水。没说戒狗粮。|bq 什么时候说的。|xj 那你出来澄清一下，哪一条没说过？
下回我来订。你先挑座。|我截图了。我要靠墙那把，没人从背后瞎指挥。|mg 我作证。他说的下回是离我们最近的一回。|lmp 可以预订今天算下回吗
:rear|M5b|bq|周六 21:50|pic_seat|出车以来，第一次在车里种地。|hh|lmp 某位乘客的裤子还好吗？
我那是随车的有机肥。|优点是车里没味。缺点是你裤子上有。|xj 嚯，这么近才能闻得出来？|bq 我开窗了。你把嘴关上点。
你手洗了几遍，凉吗。|三遍。香皂是柠檬味。|lmp 哥，我让你带两块肥皂你都嫌沉。|bq 他问我。我乐意回。
:lift|M6b|qbr|周日 17:21|pic_train|空出来四十五分钟。门口小黑板写补课，实际休息。|xj|xj 今晚别加课。回家洗鸡。
你横着躺我给你上两组。|你先把杆子举起来。|xcx 假如我不了解你们的职业，实在容易对公众健身房产生误解。|qbr 杠铃。解释完了。
你在休息的时候干什么？|把水喝完。坐下。也想点不该想的。|xj 他在看天花板上一颗螺丝。|qbr 你以前也看过，在第三排。
:cake|M6c|xj|周日 19:23|pic_box|合租守则第一条。不能占他放蛋白粉的地方。第二条。防止室友夜里散步。|lmp|qbr 我指的是盒子里那几位。
给它们办个健身卡，一起出去走。|你小心他真接了。上一只练了三个星期的折返跑。|qbr 送你。|xj 别听他的，练得最好的那只我们留着。
给大伙儿看看你自己住哪儿。|盒旁边。灯亮着，今天来了一屋子人。|ts 它们吃得比我丰富。饭盒分我个隔间吧。|xj 你要先跟老乔签协议。
:bloom|M07|hh|周一 11:48|pic_flower|到时候才发现，一朵也能把这条街都挤满。|lmp|bq 今天那朵还好吗？
你给它安排了专车啊。|花比你规矩，没弄脏过他后座。|bq 花坐前面。|lmp 李强，有时候你连刚摘的都不如。
我想看看它长在哪儿。|早市一楼，出门左拐第三个摊子。你真想看就得早起。|xq 五点半，明天来喊你。|hh 不许拍照，别把人家花摊挤得跟牌桌一样。
:home|M07|mg|周一 11:52|bg_ts_new|朝南。押一付三。一个人刚好。|ts|lmp 窗帘留着，晒到十点就醒了。
多大？能住下一条狗吗？|长腿的可以。会说人话做狗事的谢绝。|bq 看了下，楼下不能停车。|mg 不留宿，不接送。两位都别忙了。
住得舒服就行，别发定位。|嗯。我发这个是想知道你会不会问。|ts 我能把我的蒸锅搬进去吗？|mg 他不用知道你蒸锅安哪儿。把尺寸发我私聊。
:seat|M07|fy|周一 12:05|pic_note|那天还有些没洗出来的人。我去问问天。|lmp bq|xj 天回答你了吗？
多的那个点，是我屁股的另一半。|怪不得所有人都少坐了半把椅子。|xcx 根据他坐下后的受力分布，左右两边都有资格申请单间。|mg 他退租那间你要不要。
想起来了，桌子右边一直是你。|是我站的地方。你还记得一点嘛。|xj 复语老坐出菜口。我们给他挪挪吧。|lmp 对。我想坐墙边，他也想。
:rice|M7b|xcx|周一 20:48|pic_bento|半額。お弁当。剩下的东西掉了半价，最后一个进来的人刚好捡到便宜。|ts|mg 你在门口等几折？
卖到我这儿有员工餐吗|可以帮你拆筷子。你最好不要继续得寸进尺。|ts 说得跟上次帮他挑鱼刺的另有其人一样。|xcx 补充一下，他上次报的是工伤。
那你有没有给自己留一盒。|有。对半分了。厨房那位给了我两双筷子。|bq 两个人？|xcx 一个人在店里吃。另一个人只顾着修自己头顶的雨水系统。
:night|M8b|ts|周二 20:50|pic_night|明天重新做人，今晚先吃红烧肉。肥的一边放牙根磨几下，家丑就全顺着嗓子眼咽下去了。|lmp|xq 还挺科学。
我这边还剩半碗白饭。|你这半碗饭号称传了三代，到底打算什么时候吃。|mg 他句子里总是有半个单位。|ts 我知道。胃药他也掰一半。
店名发一下，不叫你带我去。|南门徐记。九点收，小心别吃着了回锅那份。|xj 懂了，他长腿了，能自己觅食了。|ts 两条都长了。跑得比谁都快。
:crust|T02|ts|周三 22:59|pic_v_cake|两面煎透，正好七分钟。还剩最后一条边。|lmp|xq 请问一下这也算水吗？
我的嘴随时欢迎它。|你的嘴倒是从来都营业。|mg 我去买个卷闸门。|ts 关上的时候别弄伤舌头。那块还算好用。
那条你留给自己。|放到最后是因为我真的喜欢吃。|lmp 李强，你今天终于学会看别人夹什么了。|ts 慢慢来。他小学上得有点久。
:twocats|B03|bq|周三 19:06|pic_cat|沙发上多了个人，二位都不愿意挪屁股。|lmp|hh 靠外边那只脾气大。
谁小谁坐腿上。|你排第五。|lmp 四条腿的两只，两条腿的两位，第五位是谁？|bq 你。忘了哪天说要来蹭饭？
它们认生，给点时间。|刚才过去闻你了。|hh 上次我拿着罐头站了三分钟，进门先让我给它俩梳毛。|bq 他自己带着饭味来的。
:turning|P02|xcx|周三 18:43|pic_sushi|喜欢的那一盘转过头了。店员问我，为什么不直接要？|fy|ts 专业人士也有拦不下来的？
它是专门拐回来看看你的。|第二回有点蔫，不能放久。|lmp 那就告诉那盘寿司，坐下就顺便交房费。|xcx 好。我替他先掏。下次一定本人来。
直接要，大家都等着听呢。|すみません。其实我在说一盘鱼。|xj 我作证，他刚刚喊了三次，第四声跑得比车还快。|xcx 不好意思。不要在水产区散布未经证实的消息。
:quietgym|Q02|qbr|周三 21:03|pic_train|今天的记录空着吧。有件事不是做得越多越好。|xq|lmp 能申请下周也空着吗？
教练，门口还有个没下课的。|我知道。别往回走。|xj 灯没关。|qbr 嗯。这回我去关。
你哪天下班，不用给我留位置。|我给自己留的。|xq 能让他多休息两天也好。|qbr 我有两天假。想想怎么用。
:sound|X02|xj|周三 22:49|pic_box|室友走丢了。悬赏半颗提子。|qbr|ts 我不吃另外一半。
你喊它试试。我学得很像。|它对你的声音有点应激。|xcx 有点好奇日常语言是哪一种。|xj 白话。它的母语。
先把水盆移开，别淹着。|谢谢。我刚刚蹲在地上，只顾看脚没看水。|qbr 水放一点。别让你自己也滑倒。|xj 收到。
:lonely|L02|fy|周三 15:46|pic_noodle|看见一碗不冒热气的面，靠近才知道，热气都跑到自己眼镜上来了。|xcx|xq 能说具体吃的啥吗
一碗面让你说得跟遗书似的。|放心，受益人填的是你。|mg 吃剩的那碗遗赠给他，新的那碗让我试试。|fy 我还记得你的那碗不加葱。
你看见我坐哪桌了？|你一个人坐得挺好。我就没过去。|bq 一个也可以订。|xj 你俩说的是面还是房？下回我也试试。
:packed|F01|lmp|周五 15:59|pic_note|本群最后一次原地集合。十二套碗筷，回执收到十一份。|mg bq|xq 我发了两份。给我老婆留的那份记得划掉。
不够算上我，能吃两份。|那你也负责两份打扫。|bq 应该按吃的来分。|ts 那现在撤回还来得及吗
那个人想来就来。少了的我们留着。|筷子已经放在桶边上。|fy 让一让。给回来的路上多腾个位置。|hh 懂了。我把花架挪一挪。
:late|R01|jj|次周六 00:41|pic_locker|柜门压着一个旧袋子，我拽了三回没拽出来。有人从另一边轻轻推了一下。|fy|fy 不是我推的。我的手也夹在里头。
你脆弱得连柜子都欺负。|柜子没活到今天，我还好。|mg 你看看人家，东西丢了知道回去拿。|jj 不要骂了。他今天拿得已经够多了。
你什么时候拍下来的。|三年前。今天想起来还有人没收到。|fy 这张照片过了三年，今天才算洗好。|jj 嗯，改天见吧。
`;
const posts={},pulseOrder=[],byScene={};
for(const row of wallText.trim().split('\n')){
 if(!row)continue;
 if(row.startsWith(':')){
  let [key,ch,w,time,picture,text,likes,one]=row.slice(1).split('|');
  (byScene[ch]??=[]).push(key);
  posts[key]={key,ch,w,time,picture,text,likes:likes.split(' '),one,replies:[]};
  pulseOrder.push(key);
 }else posts[pulseOrder.at(-1)].replies.push(row.split('|'))
}
for(let row of Object.values(posts)){
 if(!chapters[row.ch]||row.replies.length!==2||row.replies.some(y=>y.length!==4)||!names[row.w])throw Error('动态条目不完整 '+row.key)
}


function postReady(p,steps=trail,n=s?.i){
 if(!p||!steps||steps[0].ch.id!=='M00'||!steps[n]||steps[n].ch.id==='M00')return false;
 if(p.ch==='M07'&&!steps[n].v.moments)return false;
 if(p.ch==='R01'&&!steps.some((x,i)=>i<=n&&x.ch.id==='R01'&&x.actors.some(k=>k.startsWith('sp_jj'))))return false;
 return steps.some((x,i)=>i<=n&&x.ch.id===p.ch)
}
const postList=()=>pulseOrder.filter(k=>postReady(posts[k])).reverse();
const lastWall=(id,kind)=>s?.wall?.findLast(x=>x.id===id&&x.kind===kind);
const shared=id=>(s?.free||[]).some(e=>e.kind==='share'&&e.from===id);
function safeWall(state,steps){
 if(state.root!=='M00'||!Array.isArray(state.wall))return [];
 const path=[];
 for(const e of state.wall.slice(-140)){
  if(!e||!Number.isInteger(e.at)||e.at<0||e.at>state.i||!['like','comment'].includes(e.kind)||![0,1].includes(e.pick)||!own(posts,e.id))continue;
  if(!postReady(posts[e.id],steps,e.at)||e.tag!==String(steps[e.at].no))continue;
  path.push({id:e.id,kind:e.kind,at:e.at,tag:e.tag,pick:e.pick})
 }
 return path
}
function storeReaction(id,kind,pick){
 const ev={id,kind,at:s.i,tag:String(f.no),pick};
 s.wall=[...(s.wall||[]).filter(e=>e.id!==id||e.kind!==kind||e.at!==ev.at),ev].slice(-140);
 checkpoint('auto')
}
function newPostCount(){return s?.root==='M00'?postList().filter(k=>!lib.viewed.includes(k)).length:0}
function contactBar(mode){
 const n=newPostCount();
 const which=[['inbox','chat','微信'],['roster','contacts','群成员']];
 if(s?.root==='M00'&&f?.ch.id!=='M00')which.push(['wall','camera','朋友圈']);
 if(groupLive())which.push(['free','send','群里插话']);
 return '<nav class="wxmenu">'+which.map(([key,art,word])=>btn(key,ic(art)+'<span>'+word+'</span>'+(n&&key==='wall'?'<i>'+n+'</i>':''),mode===key?'selected':'',false,word)).join('')+'</nav>'
}
function peerLine(k,text,target=''){
 return '<p><b>'+names[k]+'</b>'+(target?' 回复 <b>'+names[target]+'</b>':'')+'　'+attr(text)+'</p>'
}
function wallReply(x){
 let [k,...text]=x.split(' ');
 return peerLine(k,text.join(' '))
}
function onePost(key){
 const p=posts[key],l=lastWall(key,'like'),mine=lastWall(key,'comment'),sent=shared(key),was=key===f.v.moments;
 const reacted=l?!!l.pick:was,who=reacted?[...p.likes,'lq']:p.likes;
 const lead=was?peerLine('lq',({bloom:'那朵蓝的真好看。放你桌上多好。',home:'这窗子朝南，碳水住得惯吗？',seat:'你把我那条漏粉的裤子从朋友圈删一下。'})[key]):'';
 const added=mine?peerLine('lq',p.replies[mine.pick][0])+peerLine(p.w,p.replies[mine.pick][1],'lq'):'';
 return `<article class="wall-post" id="post-${key}">${btn('person:'+p.w,av(p.w),'wall-owner',false,names[p.w])}
  <div class="wall-copy"><strong>${names[p.w]}</strong><p>${attr(p.text)}</p>
   ${btn('zoom:'+p.picture,img(p.picture,'wall-photo','',true),'wall-image',false,'看原图')}
   <div class="postbar"><small>${p.time}</small><div>
   ${btn('postLike:'+key,reacted?'♥ 已赞':'♡ 赞',reacted?'heart':'',false,'赞这条动态','aria-pressed="'+reacted+'"')}
   ${btn('postSay:'+key,mine?'已评论':'评论','',!!mine)}
   ${groupLive()?btn('postShare:'+key,sent?'已分享':'群里聊','',sent):''}</div></div>
   <div class="postreply"><p class="liked">♡　${who.map(w=>names[w]).join('、')}</p>${wallReply(p.one)}${lead}${added}</div>
  </div></article>`
}
function postWall(){
 const list=postList();
 if(!list.length&&!phoneActive()&&!s?.signals?.some(x=>x.k==='post'))return '<p class="note">这一刻还没有动态，先回到故事里吧。</p>';
 return `<div class="wall-mast">${img('bg_river_night')}<div><b>李强</b>${av('lq')}</div></div><div class="wall-caption">我今天也很好养。</div>${personalWall()}${list.map(onePost).join('')}<div class="wall-end">—　只显示这一周的内容　—</div>`;
}
function trackSeen(){
 if(!panel||panel!=='wall')return;
 const paper=sheet.querySelector('.paper');
 const update=()=>{
  if(panel!=='wall'||!paper.isConnected)return;
  const area=paper.getBoundingClientRect();let changed=false;
  for(const el of paper.querySelectorAll('.wall-post[id^="post-"]')){
   const box=el.getBoundingClientRect(),id=el.id.slice(5);
   if(box.top<area.bottom-44&&box.bottom>area.top+45&&!lib.viewed.includes(id)){
    recorded(lib.viewed,id);changed=true
   }
  }
  if(changed){
   saveLib();
   const num=sheet.querySelector('.wxmenu [data-act="wall"] i'),n=newPostCount();
   if(num){if(n)num.textContent=n;else num.remove()}
  }
 };
 paper.addEventListener('scroll',update,{passive:true});requestAnimationFrame(update)
}
function postCard(k){
 const p=posts[k];
 return btn('wall:'+k,img(p.picture)+'<span>'+attr(p.text)+'<small>'+names[p.w]+'的朋友圈</small></span>','bubble sharepost',false,'查看'+names[p.w]+'发的动态')
}
function pickShare(a,id){
 const [key,choice]=id.split('-'),p=posts[key],idx=Number(choice);
 if(!postReady(p)||!p.replies[idx])return;
 if(a==='shareLine'){
  if(!groupLive()||shared(key))return;
  closePop(false);asideStart();
  const e={at:s.i,tag:String(f.no),kind:'share',w:p.w,text:p.replies[idx][0],from:key,topic:0,sticker:false,reply:idx};
  if($('freetext'))emitGroup(e);
 }else{
  if(lastWall(key,'comment'))return;
  closePop(false);storeReaction(key,'comment',idx);replacePost(key);
  fx('in')
 }
}
function replacePost(id){
 const old=$('post-'+id);if(!old)return;
 const paper=sheet.querySelector('.paper'),off=paper.scrollTop;
 old.outerHTML=onePost(id);paper.scrollTop=off;
}
function wallChoice(a,id){
 if(a==='shareLine'||a==='commentLine'){pickShare(a,id);return true}
 if(!['postLike','postSay','postShare'].includes(a))return false;
 const p=posts[id];if(!postReady(p))return true;
 if(a==='postLike'){
  const state=lastWall(id,'like');
  storeReaction(id,'like',Number(!(state?state.pick:f.v.moments===id)));replacePost(id);fx('out',.5);
 }else{
  const send=a==='postShare';if(send&&!groupLive())return true;
  pop('attach',`<small>${names[p.w]}　·　${p.time}</small><h3>${send?'转到「恶搞之家」聊两句':'留一句评论'}</h3>
   <p>${attr(p.text)}</p><div class="postchoices">${p.replies.map(([x],n)=>btn((send?'shareLine:':'commentLine:')+id+'-'+n,x)).join('')}</div>
   <p class="note">${send?'选一句，连同这条动态发到游戏里的群聊。':'朋友会在这条动态下面回复你。每条可评论一次。'}</p>
   <div class="poprow">${btn('popBack','先不发','soft')}</div>`)
 }
 return true
}
