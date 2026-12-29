'use strict';
// The first nudge after the invitation creates a private, optional request.
// Responses live outside the main dialogue until the corresponding Friday scene.
const requests={
 ts:['碗底那条小鱼','星期五帮我把那只掉釉的鱼碗找出来。小时候我爸老骗我，吃到底下就会游过来。',[
  ['我盛一碗汤让它游。','少来两滴油。上回那条鱼跟漏油的潜水艇似的。','别跟别人说。我都三十了还干这种事。'],
  ['留个空碗。想看就看，不用硬吃。','行。','你哪天也想看的话，就敲一下碗沿。']
 ]],
 bq:['一个停车位','问句丢人的。停你楼下，守车的那个大叔还认得我吗？他管我叫小女婿。',[
  ['我陪你去说，你叫蓝桥。','嗯。','名字你说。我一到那儿就跟着答应。'],
  ['给你留个后门的车位，咱俩绕开他。','留左边那个。','右边有桂花树。你下来打喷嚏，车上没纸。']
 ]],
 xcx:['一件怕凉的东西','麻烦帮我冰一个保鲜盒。星期五我带点怕热的东西。禁止追问。',[
  ['给你空一层。东西和人都能往里塞。','人は入りません。人不进去。','不过你的脸可以先放里面降温。'],
  ['贴上「李强的痔疮膏」。保你没人敢拿。','……能不能讲点卫生。','你用哪个颜色的笔？我好认。']
 ]],
 qbr:['藏起计数器','李强，周五我想放一天假。我要是一看你们搬东西又说起动作来，你拦我一下。',[
  ['我喊你一声小乔。','别扯着嗓子喊。','小时候我妈叫我才这样。'],
  ['我塞个馒头给你。堵上，算我的。','半个。','别管我吃完了还要不要。']
 ]],
 xj:['换个开场白','我一进屋他们就叫我用广东话报菜名。那几句报三年了。帮我换一出？',[
  ['你坐下，今晚换我给你报。','我没意见。','鸡这个字练准点。人要肯吃才行。'],
  ['我找你点首歌。歌名叫今天不营业。','几分几秒？','算了。我要唱完这一顿。']
 ]],
 lmp:['不沾油的手','提前约一双手。端菜时谁的电话响了，帮我顶一下。我妈这几天老爱挑饭点打来。',[
  ['我接盘子。你去窗边，慢慢接。','已经帮你提前把盘子烫过了。','谢谢啊。说真的。'],
  ['我接电话。你在旁边负责挑我说错的。','行。我妈正想见见你。','我把你那句「早晚给派姐养老」截给她了。']
 ]],
 mg:['账外两块钱','李强，三年前第一次吃饭，最后平账多出两块。没人认。一直在我手里。周五处理掉。',[
  ['买根葱。算那个人也添了个菜。','菜市场找一根两块的葱，难度不低。','你买，我付。'],
  ['换两个一块的，投楼下那只摇摇车。','你有病。','那台开起来是会说欢迎光临的吧？']
 ]],
 xq:['八点四十以前','帮个忙。周五我想给老婆拍一张我在吃饭的照片。她一直说我这张嘴只会管别人。',[
  ['我给你拍。你放开了吃。','不准低角度。','不要瘦脸。她认识我。'],
  ['你俩视频。我举着，镜头朝桌子。','成。','你帮我留意一下她看哪道菜看得久。']
 ]],
 fy:['三个字的题记','想替那本相册取个名字。字别太多。封皮上有块油点，我想刚好写到那里。',[
  ['「请入座」。油点就当句号。','句号太圆满了。','我拿纸吸走一点，让它歪着。'],
  ['「别擦了」。其余的我用袖子帮你写。','看出来了，你那个袖子写过挺多东西。','上次着急抹掉的，是哪两个字？']
 ]],
 hh:['窗沿的衣架','帮我留一个铁丝衣架。花店送来的那把一掂就是塑料，掰不动。',[
  ['我替你掰个圈，做花环？','不用圆。歪一点也行。','太圆，我反倒不好往上面摆东西。'],
  ['给你留原样。想掰成什么，我帮你按着。','好。','你有十根手指，星期五都给我带来。']
 ]],
 jj:['别打电话','在。别回群里。帮我看一眼楼下的信箱，最底下那格，我往里塞过一张明信片。',[
  ['我取出来。看哪一面？','只看画就好。','字是给我自己看的。'],
  ['给你留着。信箱的钥匙我拿信封包好。','好。','我想亲手拆一次。谢谢你没问我什么时候来。']
 ]]
};
const requestIDs=Object.keys(requests);
function canPromise(x){
 return !!x?.v?.feast&&x.ch.no<starts.F01&&x.ch.id!=='M00'
}
function safeDeals(state,steps,limit=state.i){
 if(state.root!=='M00'||!Array.isArray(state.deals))return [];
 const allowed=[],seen=new Map();
 let since=-1;
 for(const e of state.deals.slice(0,22)){
  if(!e||!Number.isInteger(e.at)||e.at<0||e.at>limit||e.at<since||!canPromise(steps[e.at])||e.tag!==String(steps[e.at].no))continue;
  if(typeof e.w!=='string'||!requestIDs.includes(e.w)||![-1,0,1].includes(e.pick))continue;
  if(e.pick===-1?seen.has(e.w):seen.get(e.w)!==-1)continue;
  allowed.push({w:e.w,at:e.at,tag:e.tag,pick:e.pick,...(Number.isInteger(e.seq)&&e.seq>0&&e.seq<10000?{seq:e.seq}:{})});
  seen.set(e.w,e.pick);since=e.at
 }
 return allowed
}
function dealPlan(state,steps){
 return Object.fromEntries(safeDeals(state,steps,steps.length-1).filter(e=>e.pick>=0).map(e=>['sign_'+e.w,e.pick?'b':'a']))
}


// UI helpers. The same messages are visible in the saved phone, the journal and the timeline.
const dealFor=w=>s?.deals?.findLast(q=>q.w===w);
const openDeals=()=>s?.root==='M00'&&canPromise(f)?requestIDs.filter(w=>f.v['cut_'+w]!=='y'&&dealFor(w)?.pick===-1):[];
const showDeals=()=>s?.root==='M00'&&!!f?.v.feast;
function dealRows(e,base){
 const [label,question,opts]=requests[e.w];
 const unit=(who,txt)=>({who,txt,type:'chat',room:e.w,owner:'lq',ch:base.ch,deal:true});
 if(e.pick<0)return [unit(e.w,question)];
 return opts[e.pick].map((txt,n)=>unit(n?e.w:'lq',txt))
}
function dealInvite(w){
 if(!s||!canPromise(f)||s.root!=='M00'||f.v['cut_'+w]==='y'||!requestIDs.includes(w)||dealFor(w))return false;
 s.deals.push({w,at:s.i,tag:String(f.no),pick:-1,seq:nextOrder()});
 updateDealCount();
 return true
}
function dealIcon(){
 const n=openDeals().length;
 return btn('inbox',ic('chat')+(n?'<i>'+n+'</i>':''),'icon myInbox',false,'手机消息'+(n?'，'+n+' 个约定待回':''))
}
function updateDealCount(){
 let b=play.querySelector('.myInbox');
 if(b)b.outerHTML=dealIcon()
}
function showInvitation(w){
 const field=box.querySelector('.asideCaption');
 if(!field||!openDeals().includes(w))return;
 const panel=$('sidetalk'),bottom=panel.scrollHeight-panel.clientHeight-panel.scrollTop<42;
 field.innerHTML=btn('private:'+w,av(w)+'<span><b>'+names[w]+'</b> 给你发了私信 · '+requests[w][0]+'</span><i>查看 ›</i>','private-alert');
 field.classList.add('privateNow');
 if(bottom)panel.scrollTop=panel.scrollHeight;
 clearTimeout(timers.invite);timers.invite=setTimeout(()=>{if(field.isConnected){field.classList.remove('privateNow');field.textContent='有未回的私信，可在微信列表查看'}},6500);
 fx('in',.76)
}
function maybeDeal(room,who,live){
 const e=dealFor(room);if(live||who!=='lq'||!showDeals()||e?.pick!==-1||!canPromise(f))return '';
 const [label,question,opts]=requests[room],last=byRoom(room,who).at(-1);
 const recap=last?.deal&&last.who===room?'':'<p>'+question+'</p>';
 return '<div class="replypane"><div class="rx deal-rx"><h4>周五的约定 · '+label+'</h4>'+recap+
   opts.map((p,n)=>btn('agree:'+room+'|'+n,'<span>'+p[0]+'</span>'+ic('reply'),'msgopt',false,'回复 '+p[0])).join('')+
   '</div><div class="homeindicator"></div></div>'
}
function dealSheet(){
 if(!showDeals())return '';
 const dealt=new Set(trail.slice(0,s.i+1).map(q=>q.delivery?.w).filter(Boolean));
 const who=unique(s.deals.map(x=>x.w));
 const open=openDeals(),taken=who.filter(w=>dealFor(w).pick>=0);
 if(!canPromise(f)&&!taken.length)return '';
 const list=unique([...open,...taken]);
 return '<section class="dealSheet"><div class="dealHeader"><h4>私下的约定</h4><span>'+(canPromise(f)?'已答应 '+taken.length+' / 11':'已兑现 '+dealt.size+' / '+taken.length)+'</span></div>'+
 (canPromise(f)?'<p>周四睡前，在群里 @、引用或拍一拍。点私信选一句答复，周五见面兑现。每人最多加 3 点。</p>':'')+
 (list.length?'<div class="dealList">'+list.map(w=>{
  const q=dealFor(w);
  return btn('private:'+w,av(w)+'<span><strong>'+names[w]+'　·　'+requests[w][0]+'</strong><small>'+(q.pick<0?'等你回信':requests[w][2][q.pick][0])+'</small></span><i>'+(dealt.has(w)?'✓ 已兑现':q.pick<0?'去回复 ›':'已约好')+'</i>','dealCard '+(q.pick<0?'waiting':''))}).join('')+'</div>':'')+
 (canPromise(f)&&who.length<11?'<div class="dealmore">'+btn('pokeBook','挑个人拍一拍','soft')+'</div>':'')+'</section>'
}
function smallSideJobs(){
 if(!groupLive()||!f.v.feast)return '';
 let {score,answered}=quizHistory();
 const subtitle=answered===12?'上一轮 '+score+' / 12 答对':answered?'已猜 '+answered+' / 12':'12 张旧纸条';
 return '<div class="sideJobs">'+btn('openQuiz',ic('chat')+'<div><b>群里猜纸条</b><small>'+subtitle+'</small></div><span>›</span>')+
 btn('wall',ic('camera')+'<div><b>朋友圈</b><small>'+(newPostCount()?newPostCount()+' 条新动态':'看看朋友们')+'</small></div><span>›</span>')+'</div>'+dealSheet()
}
function dealAction(a,id){
 if(a==='private'&&dealFor(id)){
  if(boxmode)closePop(false);
  openPanel('thread',id+'@lq');return true
 }
 if(a==='openQuiz'&&groupLive()&&f.v.feast){asideStart(false,'','quiz');return true}
 if(a==='pokeBook'&&groupLive()){asideStart(false,'','pat');return true}
 if(a!=='agree')return false;
 const [w,num]=id.split('|'),pick=Number(num);
 if(panel!=='thread'||currentView.value!==w+'@lq'||!openDeals().includes(w)||![0,1].includes(pick))return true;
 const e={w,at:s.i,tag:String(f.no),pick,seq:nextOrder()};
 s.deals.push(e);
 // Insert the optional Friday lines in future history only. Nothing already read is re-scored.
 trail=playthrough(s);f=trail[s.i];checkpoint('auto');if(f.key==='route')checkpoint('branch');
 updateDealCount();
 const rows=dealRows(e,f);
 const wm=sheet.querySelector('.wx.archive'),list=wm.querySelector('.msgs');
 wm.querySelector('.replypane').outerHTML='<div class="wxbar deal-foot"><span>记在「本周记事」了</span>'+btn('free','回群里','wxsend')+'</div>';
 const prev=byRoom(w).slice(-rows.length-1)[0];
 let i=0;
 const playOne=()=>{
   if(!list.isConnected||!f||panel!=='thread')return;
   if(document.hidden){timers.deal=setTimeout(playOne,330);return}
   let sticky=i===0||list.scrollHeight-list.scrollTop-list.clientHeight<44;
   list.insertAdjacentHTML('beforeend',bubble(rows[i],i?rows[i-1]:prev,true));
   if(sticky)list.scrollTop=list.scrollHeight;
   fx(i?'in':'out');
   if(++i<rows.length)timers.deal=setTimeout(playOne,clamp(530+rows[i].txt.length*44,710,1800)/pref.msg)
 };
 playOne();
 return true
}
