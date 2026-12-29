'use strict';
const names={lq:"李强",ts:"碳水教母",bq:"蓝桥",xcx:"小程序",qbr:"乔不热",xj:"抖动的凶鸡",lmp:"蓝莓派",mg:"Maggie",xq:"小强",fy:"复语",hh:"花花",jj:"俊杰",jp:"日本的女友",group:"恶搞之家",sys:"系统"};
for(let [k,[label]] of Object.entries(extraRooms))names[k]=label;
const colors={lq:'#ffc87f',ts:'#ffb299',qbr:'#a6d5bb',xcx:'#b4cfff',bq:'#86dcef',xj:'#fdbb81',mg:'#edbbf6',lmp:'#c9b4f4'};
const routes={M:'共通篇',T:'坠母',B:'两厘米',P:'第七盘',Q:'保护位',X:'留灯',L:'自己点菜',H:'水退以后'};
const cast={T:'ts',B:'bq',P:'xcx',Q:'qbr',X:'xj',L:'lq',H01:'fy',H02:'hh',H03:'jj'};
const bios={lq:'ENFP　快乐小狗。嘴里常年没把门的。手里只要端着盘子，就可以暂时不用回答问题。',ts:'ENTP　全城餐馆的活地图。早上立志减肥，晚上知道哪口锅刚换了油。',bq:'ISFP　不爱说话，身上常有两只黑猫的毛。减脂按克，绕路按公里。',xcx:'ENFJ　日本人。软得像水，嘴硬得能敲碎冰。爱吃寿司，擅长引用回复。',qbr:'INFJ　山东来的健身教练。别人多做一组，他的下班时间就能晚一刻钟。',xj:'ISTP　广东人。低音，牌局，好脾气。什么样的冷场他都能救回来。',mg:'ISTJ　碳水最凶的闺蜜。擅长把李强绕了五个弯的话捋直了扇回去。',lmp:'牌桌上的常胜将军。热衷给别人安排座位，偶尔也有看走眼的时候。',xq:'已婚，跑步，九点门禁。对别人的热量比对自己的配速还敏感。',fy:'把自己也写进观察记录的人。',hh:'蓝桥的女战友。明天有明天的花。',jj:'曾经最在意这个群的人。现在也是。',jp:'隔海一小时的时差。她会为了晚餐坐四十分钟的电车。'};

Object.assign(routes,{E:'暗潮',F:'散席以前',R:'回水巷'});
Object.assign(labels,{
 cg_p_tissue:'只剩一张干的',cg_p_soy2:'酱油瓶要往哪儿挪',cg_p_call:'隔着一小时的雨',cg_p_rain2:'分一半伞',cg_p_morning:'玉子烧可以凉一会儿',cg_t_taste:'一口的距离',cg_table_arrive:'坐我旁边',cg_b_belt:'听见咔哒一声',cg_q_guard:'躺下以后',cg_x_sofa:'手上有一颗春天',cg_old_photo:'把照片往左拖',cg_first_bowl:'广东待客伦理',cg_stove:'第七分钟',cg_supper:'回水巷最后一桌',cg_river_chair:'等一把黑伞',cg_ts_last:'掌心分掉的家',cg_b_night:'你握我一次',cg_q_walk:'太阳下的五分钟',cg_x_lamp:'空出来的两个人',cg_l_chair:'给自己的第一口',cg_runner:'九点前的事',cg_notebook:'第十二个点',cg_blueflower:'今天归我',cg_parcel:'原图留在里面',pic_meal:'早上八点',pic_rat:'室友近照',pic_cake:'趁热吃',pic_night:'老板娘回来了',pic_run:'小强的里程',badge_kong:'暗杠开花',badge_finish:'回水巷全席'
});
Object.assign(labels,{cg_t_trio:'最后撒的那一味',cg_b_twins:'两位黑猫请放心',cg_p_bench:'半分こ',cg_q_frame:'近视四百五十度',cg_x_empty:'剩下的三张空椅',cg_l_wash:'李强，勿空烧',cg_m_flood:'水涨到第三阶',cg_m_sunrise:'天亮了，我在吃饭'});
Object.assign(labels,{cg_group_core:'四个人，三秒钟',cg_group_glass:'窗上有一双眼睛',cg_group_rejoin:'还来得及再照一次'});
const ids='ts bq xcx qbr xj lq lmp mg xq fy hh jj'.split(' '),heroes=ids.slice(0,5),friends=ids.slice(6),routeKeys=Object.keys(cast).slice(0,6);
const initial={ts:32,bq:24,xcx:22,qbr:23,xj:24,lq:18,lmp:32,mg:16,xq:22,fy:24,hh:18,jj:12};
const userTone=k=>k==='lq'?'坦诚':heroes.includes(k)?'好感':'信任';
const rank=(w,score)=> (w==='lq'?['嘴比心快','试着开口','自己做主']:heroes.includes(w)?['试探','亲近','心动']:['点头之交','愿意帮忙','自己人'])[score>=(friends.includes(w)?55:75)?2:score>=(friends.includes(w)?35:45)?1:0];
const sideFor={H01:'fy',H02:'hh',H03:'jj',H04:'mg',H05:'lmp',H06:'xq',H07:'lq'};Object.assign(cast,sideFor);Object.assign(labels,{cg_group_heart:'镜头这一边',cg_mg_window:'两张表',cg_lmp_tile:'谁替我挪把椅子',cg_run_nine:'表外的一分钟'});
for(let [title,,pic] of Object.values(underEnd))labels[pic]=title;
const routeTag={T:'回老街吃夜宵',B:'把后座的粉洗了',P:'和他去吃第七盘',Q:'补一堂课',X:'去他家帮忙',L:'留半天给我自己'};
const advice={
 ts:'她每天都说饿。偶尔也听听她没点的那份菜。',bq:'别只给他发地址。记住约定，问问他想去哪里。',xcx:'他懂你每个烂梗。东京那边也有人等他吃晚饭。',qbr:'他是你的教练，也是凶鸡的恋人。让他自己把话说完。',xj:'他总能逗笑全桌。试试安静地陪他七秒。',lq:'说出你想要的，做完已经答应的。坦诚也会影响五条感情线。',
 mg:'把账和话都跟碳水算清，她才肯把文件夹交给你。',lmp:'少让她一个人组局。偶尔问问她想坐哪儿。',xq:'记住九点，也记得他跑步以外的生活。',fy:'愿意被记下来，也给记事的人留个位置。',hh:'一朵花也有自己的去处。问她，别只问她哥们。',jj:'给他留位置，别拿他的沉默做节目。'
};
const links=[
 ['lq','ts','刚分手的老搭档，也是共同承租人'],['lq','bq','开始只是蹭个车'],['lq','xcx','群里天天交火，私下替对方撑伞'],['lq','qbr','学员与教练，快过了保护线'],['lq','xj','凑牌桌的第四人，闯进客厅的第三人'],
 ['qbr','xj','同居恋人，一个晚归，一个留灯'],['xcx','jp','女友在日本，每周隔着屏幕吃饭'],['mg','ts','闺蜜，站在她这边'],['lmp','ts','闺蜜，从前最盼着他们复合'],['lmp','bq','亲兄妹，座位和车位都要争'],['mg','lq','专门拆穿他的笑话'],['xq','ts','一个管热量，一个管味道'],['hh','bq','退伍战友，每天一枝蓝花'],['jj','fy','一个修照片，一个记拍照的人'],['jj','group','消失三个月，头像还在'],['fy','group','收藏群里的旧日子'],['xj','lmp','一个组局，一个杠开'],['xcx','jj','一个托付，一个接手旧相册'],
 ['lq','lmp','牌友，她总想替我和碳水安排邻座'],['lq','xq','他跑步要卡表，我跑路从不看表'],['lq','fy','我在群里说完就忘，他记得标点'],['lq','hh','都认识蓝桥，她知道他入伍时的事'],['lq','jj','三个月没说话，谁也没把对方删了'],['lq','group','一桌人，起哄时很少缺我'],['mg','lmp','都是碳水的闺蜜，一个劝分，一个劝和'],['hh','lmp','一束花有时能拐进另一个人的手里']
];
const goals={};
const ends={
 T:['慢慢吃','隔桌的熟人','地址失效'], B:['空挡','这次顺路','行程结束'],P:['春天的第八盘','各付七盘','静音联系人'],Q:['休息日','到点下课','空杆'],X:['两个人也开局','留灯','此局已散'],L:['空位有人','一人份','外卖放门口']
};
const endingCopy={
 T:['尽兴爱过，也把告别说完。','还能问哪家店好吃。','各自搬走，旧定位留在手机里。'],
 B:['第一次真正的约会。','以后还能搭车，也能说不。','最后一趟，到这里为止。'],
 P:['隔海的感情有了交代，再见时他可以自由邀约。','两个饭搭子，两张小票。','群里照常，私聊停了。'],
 Q:['各自处理好过去，再并排走一程。','回到保护架两边。','最后一节课换了教练。'],
 X:['灯亮着，为两个人约好的一晚。','你们还是朋友，他和乔认真过自己的日子。','一张再也不缺人的牌桌。'],
 L:['我知道自己还想来第二次。','一双筷子也能过一个晚上。','大家都回了，只有自己还在等。']
};
const galleryBG={T:['ed_ts_one','cg_ts_last','ed_ts_pin'],B:['ed_bq_sun','cg_bq_neutral','ed_bq_off'],P:['cg_p_morning','ed_p_slip','ed_p_bus'],Q:['cg_q_walk','ed_q_bar','bg_locker'],X:['ed_x_river','ed_x_light','cg_x_voice'],L:['ed_v_own','cg_l_chair','bg_room_night']};
const mainEnds=routeKeys.flatMap(k=>[0,1,2].map(n=>k+'9'+n));
const allEnds=mainEnds.concat(underIDs);
const graded=gradeBond;
for(const [root,[w]] of Object.entries(backStages))cast[root]=sideFor[root]=w;
Object.assign(labels,{cg_v_hold:'拍照人的糖',cg_v_empty:'留一副碗筷',cg_v_screen:'小拇指举起来',cg_v_soft:'还没到翻面的时候',cg_v_burn:'锅底的国界',cg_v_guide:'收紧核心'});
Object.assign(labels,{cg_v_call:'你看他就长这样',cg_v_runner:'九点少一分',cg_v_black:'两票对零票',cg_v_post:'三点零一分',cg_v_noodle:'第二撮葱',cg_v_bento:'饭盒分成两格',cg_v_hazard:'四十八秒红灯',cg_v_phone:'有人还在等',cg_v_hhcar:'空手下车',cg_v_mask:'同看一块屏幕',ed_v_own:'我给自己占的位子',cg_v_rice:'一小碟响声',cg_v_wonton:'虾皮浮起来',cg_v_other_t:'你问我加不加',cg_v_other_b:'双闪',cg_v_other_p:'转到你面前',cg_v_other_q:'保护架那头',cg_v_other_x:'电视的正面',pic_v_noodle:'葱油拌面',pic_v_bento:'叉烧烤鸭双拼',pic_v_cake:'焦边年糕'});
const endKey=(v,a)=>underIDs.includes(v.detour)?v.detour:v.route+'9'+(v.wish==='stay'?Math.max(1,graded(cast[v.route],a)):graded(cast[v.route],a));
const endingTitle=id=>underEnd[id]?.[0]||ends[id[0]]?.[+id.slice(-1)]||'';
const doneText=id=>underIDs.includes(id)?'暗潮 · 隐藏':id.charAt(0)==='T'?'惜别 · BE':id.endsWith('90')?'心愿':id.endsWith('91')?'寻常':'疏远';
const namesOfDays=['周六','周日','周一','周二','周三','周四','周五','次周六'];
const routeOf=k=>routeKeys.find(i=>cast[i]===k);
const codes=[],starts={},chapters={},options={},album={},sceneIndex={},assets=new Set(),parts={};
// Common scenes let some characters speak or act much more often. Weight those early gains once, before a choice is displayed.
const tune=(list,chapter)=>list.map(([k,n])=>{
 if(n<0||friends.includes(k))return [k,n];
 const coef=k==='lq'?.65:chapter.startsWith('M')?({ts:.76,bq:.80,xcx:.55,qbr:.95,xj:.52}[k]??1):1;
 return [k,Math.max(1,Math.round(n*coef))];
});
const measure=s=>s.split(',').filter(Boolean).map(d=>{let m=d.match(/^([a-z]+)([-+]\d+)$/);if(!m||!ids.includes(m[1]))throw Error('Invalid score '+d);return [m[1],+m[2]]});
const condition=(e,v,a)=>e.split('/').some(x=>x.split('&').every(k=>{
 if(k==='eligible')return v.route&&graded(cast[v.route],a)===0;
 const m=k.match(/^(\w+)([.!]|[<>]=?)([\w-]+)$/);if(!m)throw Error('bad condition '+k);
 let [,name,op,val]=m;
 return op==='.'?v[name]===val:op==='!'?v[name]!==val:op==='<'?a[name]<+val:op==='>'?a[name]>+val:op==='>='?a[name]>=+val:a[name]<=+val;
}));
function parse(){
 let group=[],cur='';
 for(let src of volume(story).trim().split('\n')){
  src=src.trim();if(!src||src.startsWith('//'))continue;
  if(src.startsWith('[')){group.push(src.slice(1));continue}
  if(src===']'){if(!group.length)throw Error('Unexpected ]');group.pop();continue}
  let cond=[...group];if(src.startsWith('~')){let i=src.indexOf(' ');cond.push(src.slice(1,i));src=src.slice(i+1)}
  let o={no:codes.length,cond,raw:src};
  if(src[0]===':'){
   const [id,time,place,title,note='',goal='']=src.slice(1).split('|');
   if(!id||!time||!place||!title||Object.hasOwn(starts,id))throw Error('Bad marker '+src);
   cur=id;starts[id]=o.no;Object.assign(o,{type:'marker',id,time,place,title,note,goal});chapters[id]=o;
  }else if(src[0]==='#'){
   const [bg,...members]=src.slice(1).split(/\s+/);
   const actors=members.map(x=>'sp_'+x+(x.split('_').length===2?'_base':''));
   Object.assign(o,{type:'visual',bg,actors});assets.add(bg);
   for(const a of actors)assets.add(a);
   if(!sceneIndex[cur])sceneIndex[cur]=bg;
   if(/^(cg|ed)_/.test(bg)&&!album[bg])album[bg]=cur;
  }else if(src[0]==='?'){
   let [head,title,...rest]=src.slice(1).split('|'),[key,room]=head.split('@');
   let opts=rest.map(val=>{let [main,d='']=val.split('~');let i=main.indexOf('=');
    if(i<1)throw Error(src);
    return {id:main.slice(0,i),text:main.slice(i+1),delta:tune(measure(d),cur)}
   });
   if(!opts.length||new Set(opts.map(o=>o.id)).size!==opts.length||Object.hasOwn(options,key))throw Error('Bad choice '+src);
   Object.assign(o,{type:'choice',key,title,opts,room});options[key]=o;
  }else if(src.startsWith('>'))Object.assign(o,{type:'jump',target:src.slice(1)});
  else if(src.startsWith('^')){
   if(!requestIDs.includes(src.slice(1)))throw Error('未知约定 '+src);
   Object.assign(o,{type:'promise',target:src.slice(1)})
  }else if(src==='!end')o.type='end';
  else{
   let bits=src.split(' '),rm=src.startsWith('@')?bits.shift().slice(1):null;
   const [room,owner]=rm?rm.split(':'):[null,null];
   let who=Object.hasOwn(names,bits[0])?bits.shift():'',txt=bits.join(' ');
   if(room&&(!Object.hasOwn(names,room)||!who))throw Error('Bad message '+src);
   Object.assign(o,{type:room?'chat':'line',room,owner,who,txt});
  }
  o.scene=cur;codes.push(o)
 }
 if(group.length)throw Error('missing ]');
 for(let o of codes)if(o.type==='jump'&&!(o.target in starts)&&!['route','result'].includes(o.target))throw Error('bad jump '+o.target);
}
parse();
const fresh=(root='M00',plus=false,seed=0,angle='')=>({ver:3,root,i:0,v:{plus:plus?'y':'n',seed:saveSeed(seed),...(backStages[root]?{angle:angleFor(root,angle)}:{})}});
function playthrough(state){
 let n=starts[state.root],ch,view,steps=[],v={...fresh(state.root,state.v.plus==='y',state.v.seed,state.v.angle).v},a=startBond({...initial}),pending=false,delta=[],lastPick=null,goal='',deals={},delivery=null;
 if(n===undefined)throw Error('chapter');
 const signals=signalList(state);let sel=0;steps.accepted=[];
 // 只记通过情境检查的动作。前置选择改变时，不把旧线路的手机记录塞进来。
 function emit(o){
  while(sel<signals.length&&signals[sel].at<=steps.length){
   const x=signals[sel++];if(x.at!==steps.length||x.ref!==o.no)continue;
   if(!approvedSignal(x,{...o,ch,actors:view.actors,v,a}))continue;
   steps.accepted.push(x);
   a={...a};v={...v,...signalAt(x,v,a)};
   if(x.k==='post')momentsInTime.set(x,v);
  }
  if(o.txt&&!o.typed&&o.txt.includes('《'))o={...o,txt:liveLine(o.txt,v,a)};
  if(!view)throw Error('missing background '+ch.id);
  steps.push({...o,ch,bg:view.bg,actors:view.actors,v,a,delta,lastPick,goal,delivery});
  delta=[];lastPick=null;delivery=null;
 }
 for(let hop=0;hop<codes.length+90;hop++){
  let o=codes[n++];if(!o)throw Error('story unfinished at '+ch?.id);
  if(o.cond.some(e=>!condition(e,e.startsWith('sign_')?deals:v,a)))continue;
  if(o.type==='promise'){
   const w=o.target,sign=deals['sign_'+w];
   if(sign){
    const points=Math.min(3,100-a[w]);
    if(points){a={...a,[w]:a[w]+points};delta.push([w,points])}
    delivery={w,pick:sign==='b'?1:0}
   }
   continue
  }
  if(o.type==='marker'){ch=o;if(o.id==='F01')deals=dealPlan(state,steps);if(o.id==='F03')v={...v,attend:a.jj>=55?'y':a.jj>=35?'call':'no'};pending=!!o.note;goal=o.goal||goal;continue}
  if(o.type==='visual'){view=o;continue}
  if(o.type==='jump'){n=starts[o.target==='route'?v.route+'01':o.target==='result'?endKey(v,a):o.target];continue}
  if(o.key==='detour'){o=theFrame(v,a,o);if(!o)continue}
  if(pending){pending=false;emit({no:ch.no,type:'card',txt:ch.note})}
  emit(o);
  if(o.type==='end')return steps;
  if(o.type!=='choice')continue;
  const opt=o.opts.find(t=>t.id===state.v[o.key]);if(!opt)return steps;
  const authored=state.v['$'+o.key],free=!!(o.room&&typeof authored==='string'&&authored.trim().length&&authored.length<=64);
  v={...v,[o.key]:opt.id};
  if(free)v['$'+o.key]=authored;
  const chosen=free?authored:opt.text;
  let point=steps.at(-1);point.chosen=chosen;point.answer=opt.id;
  a={...a};
  for(let [id,d] of opt.delta){
   let old=a[id];a[id]=Math.max(0,Math.min(100,a[id]+d));if(a[id]!==old)delta.push([id,a[id]-old]);
  }
  lastPick={key:o.key,answer:opt.id,chosen};
  afterChoice(o.key,v,a);bondChoice(o,opt,v,a);
  point.earned=delta;point.after=a;
  if(o.room)emit({type:'chat',no:'echo.'+o.key+'.'+opt.id,room:o.room,who:'lq',txt:chosen,typed:free,echo:true});
 }
 throw Error('loop');
}
function valid(s){
 try{
 if(s?.ver!==3||!['M00',...Object.keys(sideFor)].includes(s.root)||!Number.isInteger(s.i)||s.i<0||!['y','n'].includes(s.v?.plus))return false;
 if(!Object.entries(s.v).every(([k,v])=>typeof v==='string'&&v.length<=64&&(k==='plus'||k==='seed'&&saveSeed(v)===v||k==='angle'&&angleFor(s.root,v)===v||k.startsWith('$')&&options[k.slice(1)]?.room||Object.hasOwn(options,k)&&options[k].opts.some(opt=>opt.id===v))))return false;
 return !!playthrough(s)[s.i];
 }catch{return false}
}
