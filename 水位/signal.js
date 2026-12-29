'use strict';
// 手机只保存玩家的动作和所在句号。重放时按顺序合并。姓名、对白和数值均不从导入文件直接读取。
const momentsInTime=new WeakMap();
const redMoney={cent:'0.01',small:'5.20',lucky:'6.66',dinner:'52.00',big:'131.40'};
const toyPoll={
 best:['谁最该被抓去洗碗？',['李强本人','李强的嘴','李强的屁股'],['lmp 三个候选人交一份水费，合理吗？','ts 第二个得多泡会儿。油。','xj 第三个我要求先从厨房请出去。']],
 lie:['哪句话最像放屁？',['五分钟就来','今天开始减肥','我真是顺路'],['bq 我投一。亲耳听过。','ts 第二条要是放屁也是香的。','lmp 第三条我哥昨晚就练了八遍。']],
 food:['最后一顿加个什么？',['剁椒鱼头','一笼虾饺','一盆香菜'],['xj 吃不得辣的可以考虑吃盘子。','xcx 饺子可以。请先向我缴纳肖像使用费。','ts 点第三个的端去楼梯吃。']]
};
const alarmTexts={
 kiss:['我看见你那会儿，想的根本不是吃饭。','mg 谁，站出来。','ts 我还以为这句话只在我那一份里有。'],
 pair:['我就喜欢两个都等我。','bq 几点？','lmp 我拿两把凳子去门外。给你一个人坐。'],
 ride:['想再让蓝桥送一程，最好迷路。','bq 没迷路。','lmp 我哥认识，全城厕所他都认识。']
};
const postSubjects={photo:'有一张照片，站得远了才看清。',dish:'趁热吃。今天我自己挑的。',fog:'想跟一个人走走，走到没话也不尴尬。'};
const canChatIDs='ts bq xcx qbr xj lmp mg xq fy hh jj'.split(' ');
const dmPeers=new Set([...canChatIDs,'brunch','allies','roaches']);
const serialText=(t,n=48)=>typeof t==='string'?Array.from(t.replace(/[\u0000-\u001F\u007F]/g,' ').trim()).slice(0,n).join(''):'';
function parseSignal(z){
 if(!z||!Number.isInteger(z.at)||z.at<0||!(Number.isInteger(z.ref)||typeof z.ref==='string'&&/^echo\.\w+\.\w+$/.test(z.ref)))return null;
 const x={k:z.k,at:z.at,ref:z.ref},w=z.w,c=z.c,o=z.o;
 if(Number.isInteger(z.seq)&&z.seq>0&&z.seq<10000)x.seq=z.seq;
 if(typeof c!=='string'||typeof w!=='string'||typeof x.k!=='string')return null;
 let friend=canChatIDs.includes(w),checking={gift:friend&&Object.hasOwn(redMoney,c),grab:w==='group'&&c==='luck',post:heroes.includes(w)&&Object.hasOwn(postSubjects,c)&&['all','self','hide','only','forgot'].includes(o),
  ring:heroes.includes(w)&&['talk','speaker','decline','mute'].includes(c)&&(!o||canChatIDs.includes(o)&&o!==w),
  drop:friend&&c==='cut',add:friend&&['try','sorry'].includes(c),note:friend&&c==='note',reveal:friend&&c==='share',
  msg:dmPeers.has(w)&&['miss','eat','ask','joke','pat'].includes(c),vote:w==='group'&&Object.hasOwn(toyPoll,c)&&['0','1','2'].includes(o),
  risk:w==='group'&&Object.hasOwn(alarmTexts,c)&&['early','caught','keep'].includes(o),
  recall:w==='group'&&['early','caught'].includes(c),
  secret:w==='group'&&['deny','sorry','later'].includes(c)
 };
 if(!Object.hasOwn(checking,x.k)||!checking[x.k])return null;
 Object.assign(x,{w,c});
 if(o&&['post','ring','vote','risk'].includes(x.k))x.o=o;
 if(['msg','note','post'].includes(x.k))x.t=serialText(z.t,x.k==='note'?14:48);
 return x
}
function signalKey(x){
 if(x.k==='post')return x.k+x.c;
 if(['risk','vote'].includes(x.k))return x.k+x.c;
 if(['note','msg','recall'].includes(x.k))return '';
 return x.k+'.'+x.w
}
function signalList(state){
 if(state.root!=='M00'||!Array.isArray(state.signals))return [];
 const arr=[],seen=new Set();let prior=-1;
 for(const raw of state.signals.slice(0,116)){
  let x=parseSignal(raw);if(!x||x.at>state.i||x.at<prior)continue;
  let k=signalKey(x);if(k&&seen.has(k))continue;
  prior=x.at;seen.add(k);arr.push(x);
 }
 return arr
}
function nearbyAt(frame){
 if(!frame||frame.type==='card')return [];
 let list=frame.actors.map(z=>z.split('_')[1]);
 if(frame.who&&frame.type==='line')list.push(frame.who);
 const c=frame.ch.id;
 if(['M5a','MgB','B01','B02','B03','B04','B05'].includes(c))list.push('bq');
 if(['M02','T01','T03','T04','F02'].includes(c))list.push('ts');
 if(['P02','P03','P04','M7b'].includes(c))list.push('xcx');
 if(['M6b','M7a','Q01','Q02'].includes(c))list.push('qbr');
 if(['X01','X02','X03','X04'].includes(c))list.push('xj');
 if(['M8a','M8b','M8w','M6c','M7p','Q04'].includes(c))list.push('xj','qbr');
 return [...new Set(list.filter(k=>canChatIDs.includes(k)&&k!=='jj'))]
}
function allowSignal(z){
 return !!z&&z.ch.no>=starts.M01&&z.ch.no<starts.F01&&z.ch.id!=='MgE'&&z.type!=='end'&&!z.ch.id.startsWith('H')&&!z.ch.id.startsWith('E')
}
function approvedSignal(x,z){
 if(!allowSignal(z)||x.ref!==z.no)return false;
 let v=z.v,w=x.w;
 if(x.k==='ring'&&(nearbyAt(z).includes(w)||x.o!==(nearbyAt(z)[0]||undefined)))return false;
 if(x.k==='post'&&x.c==='dish'&&!v.food)return false;
 if(x.k==='post'&&x.c==='photo'&&!v.scan)return false;
 if(x.k==='post'&&['only','forgot'].includes(x.o)&&v['cut_'+w]==='y')return false;
 if(x.k==='msg'&&hasRoom(w)&&!(w==='brunch'&&v.dishGroup||w==='allies'&&v.ally||w==='roaches'&&v.roachVote))return false;
 if(x.k==='secret'&&v.gotShot!=='y')return false;
 if(x.k==='add'&&v['cut_'+w]!=='y')return false;
 if(x.k==='reveal'&&v['label_'+w]!=='y')return false;
 if(['gift','ring','reveal','drop','add'].includes(x.k)&&w==='jj'&&(!v.letter||v.letter==='rush'))return false;
 if(['gift','msg','reveal','ring'].includes(x.k)&&v['cut_'+w]==='y')return false;
 return true
}
const readSignalList=(st,walk)=>walk.accepted||[];
const noteFor=(w,events)=>events.findLast(x=>x.k==='note'&&x.w===w)?.t||names[w];
function restored(w,a,c){
 const base=heroes.includes(w)?a['trust_'+w]:a[w];
 return base+(c==='sorry'?10:0)>=33&&(!heroes.includes(w)||a['hurt_'+w]<60)
}
function signalAt(x,v,a){
 const {k,w,c,o}=x,flags={};
 const add=(h,p,b)=>{if(Object.hasOwn(a,h)){a[h]=within(a[h]+p);if(b)addBond(a,h,b)}};
 if(k==='gift'){
  if(c==='small'||c==='big')add(w,2,[-1,7,0]);else if(c==='dinner')add(w,2,[3,2,-1]);else if(c==='cent')add(w,-1,[0,-1,1]);else add(w,1,[1,0,0]);
 }
 if(k==='ring'){
  if(c==='talk'||c==='speaker')add(w,2,[4,3,-1]);
  if(c==='decline')add(w,-1,[-2,0,3]);
  if(c==='mute'){flags.shun='y';add(w,-1,[-1,0,2])}
  if(o&&c==='speaker'){
    add(o,0,[1,0,2]);flags.heard=o;flags.heardWho=w;
  }
 }
 if(k==='drop'){
  flags['cut_'+w]='y';add(w,-4,[-6,0,10])
 }
 if(k==='add'){
  let ok=restored(w,a,c);flags['cut_'+w]=ok?'rejoined':'y';
  if(ok)add(w,1,[3,0,-2])
 }
 if(k==='post'){
  if(o==='forgot'){add(w,-2,[-3,0,4]);flags.postSeen=w;flags.leakProof='y'}
  if(o==='only')add(w,1,[0,3,0])
 }
 if(k==='note')flags['label_'+w]=x.t?'y':'n';
 if(k==='reveal'){
  flags.labelSeen=w;add(w,0,[1,2,0])
 }
 if(k==='risk'&&o==='caught'||k==='recall'&&c==='caught'){
   if(v.gotShot!=='y')add('mg',-4);
   flags.gotShot='y';flags.leakProof='y';
 }
 if(k==='risk'&&o==='keep'){flags.bold='y';add('lq',1)}
 if(k==='secret'){
  flags.mgCase=c;
  if(c==='deny'){flags.denied='y';add('mg',-7);add('lq',-3)}
  if(c==='sorry'){add('mg',4);add('lq',2)}
  if(c==='later'){flags.shun='y';add('lq',-1)}
 }
 if(k==='grab')flags.grabbed='y';
 return flags
}
function extraMoney(v){return (1+drawTown(v.seed,8,1)%197)/100}
