'use strict';
const phonePictures={circle:'pic_table',flower:'pic_flower',slip:'pic_note',box:'pic_box'};
const photoActs={
 scan:[['glass','左边的窗','一只举着手机的手',26,41],['flower','椅面','蓝色的花瓣和旧水痕',52,56],['pack','右边墙根','一只旧背包和保温桶',79,73]],
 bug:[['floor','沙发底','那团纸后面有东西',49,74],['chair','靠墙木椅','老乔刚才踩过的地方',12,56],['fruit','茶几边','好像有一小滴汁在动',82,86]]
};
const promptHint={mah:'牌桌 · 你是下家',kong:'杠上开花 · 看好牌面',discard:'直接点你要打的一张牌',food:'盐桥街 · 午市',route:'周三的约定　·　已保留分线前存档',left:'散伙饭 · 摆左侧的碗',right:'散伙饭 · 右侧留座',scan:'旧照片 · 点画面，再选想问的事',bug:'手电筒 · 移动光斑或点线索',wish:'心愿 · 可选择与另一个人保持距离',heat:'乔和凶鸡的家 · 第一次试锅',dish:'茶几 · 换到凶鸡的位置',quietX:'手机里剩下的七秒',seat:'桥头 · 打开车门',shutter:'回水巷 · 合照前',moments:'朋友圈'};
const friendPosts={
 bloom:['hh','到时候才发现，一朵也能把这条街都挤满。','pic_flower','11:48'],
 home:['mg','朝南。押一付三。一个人刚好。','bg_ts_new','11:52'],
 seat:['fy','那天还有些没洗出来的人。我去问问天。','pic_note','12:05']
};
const photoRef={food:{noodle:'pic_v_noodle',cake:'pic_v_cake',bento:'pic_v_bento'},salmon:{egg:'prop_egg',fish:'prop_salmon',soy:'prop_soy'},gap:{tool:'prop_v_driver',mirror:'prop_v_mirror',money:'prop_v_pay'},before:{ts:'av_ts',bq:'av_bq',xj:'av_xj',qbr:'av_qbr',xcx:'av_xcx'}};
function micro(o){
 if(!pref.hints||!o.delta.length)return '';
 return '<small class="forecast">'+o.delta.map(([w,d])=>names[w]+(d>0?' +':' ')+d).join('　')+'</small>'
}
function buttonFor(o,i,k=f.key){
 let item=attr(o.text),sub='',media='',className='option',code='pick:'+o.id,changed=lib.answers.includes(k+'.'+o.id);
 if(k==='route'){
  let w=cast[o.id];media=av(w);sub=routeTag[o.id];className+=' castopt';
  item+=`<span class="sidepoints">${userTone(w)} ${f.a[w]}</span>`;
 }else if(['left','right'].includes(k)){
  media=av(o.id);className+=' nextseat';item=names[o.id];sub=o.text;
 }else if(photoRef[k]){
  media=img(photoRef[k][o.id],'optionpic');className+=' photopick'
 }
 if(k==='quietX'&&o.id==='listen'){code='listen';item='<span id="listenText">坐着，给他七秒</span>'}
 return btn(code,media+`<span class="optiontext"><b>${item}</b>${sub?'<small>'+attr(sub)+'</small>':''}${micro(o)}</span>${changed?ic('check'):'<i>0'+(i+1)+'</i>'}`,className+(changed?' chosen':''),false,o.text)
}
function mjface(id,live){
 let code=id==='east'||id==='white'?id:id.replace(/(\D)(\d)/,'$1_$2');
 const symbol=img('mj_face_'+code);
 let label=['east','white'].includes(id)?(id==='east'?'东风':'白板'):'一二三四五六七八九'[+id.at(-1)-1]+({wan:'万',dot:'筒',stick:'条'})[id.slice(0,-1)];
 return live?btn('pick:'+id,symbol,'tile',false,'打出'+label):`<span class="tile" aria-label="${label}">${symbol}</span>`
}
function mahjong(){
 let k=f.key,kong=k==='kong',select=k==='discard';
 let loose='wan1 wan2 wan3 wan4 wan5 wan6 stick7 stick8 stick9 white white'.split(' '),extra=kong?'stick5 stick5 stick5 stick5'.split(' '):select?['dot3','dot3','dot3']:['dot3','dot3'];
 if(kong)loose='dot1 dot2 dot3 dot4 dot5 dot6 wan7 wan8 wan9 east'.split(' ');
 return `<div class="mjplay"><div class="mjlead">${kong?'派姐已暗杠五条　·　补牌之前':select?'你已经碰了三筒　·　选择一张打出去':'对家打出的牌'}${!kong&&!select?mjface('dot3'):''}</div>
 <div class="mjhand ${select?'legal':''}"><div class="meld">${extra.map(x=>mjface(x,false)).join('')}</div>${loose.map(x=>mjface(x,select)).join('')}</div>
 ${select?'<div class="mjtip">三张连续同花色组成顺子，两个相同的做将。保留三副顺子和一张单牌，就有机会听牌。</div>':''}</div>`;
}
function moments(){
 return `<div class="moments"><div class="wxnav">${ic('camera')}<b>朋友圈</b>${av('lq')}</div><div class="findtime">${f.title}</div><div class="wxposts">${f.opts.map(o=>{
 const [person,txt,pic,time]=friendPosts[o.id];
 return btn('pick:'+o.id,`${av(person)}<div class="postbody"><b>${names[person]}</b><p>${txt}</p>${img(pic,'postpic')}<div>${time}<span>${ic('chat')} 留言</span></div>${micro(o)}</div>`,'moment',false,o.text)
 }).join('')}</div></div>`
}
function inspectBoard(){
 let list=photoActs[f.key],src=f.key==='scan'?'cg_old_photo':'bg_v_hunt';
 return `<section class="investigate ${f.key}"><div class="movehead"><small>${promptHint[f.key]}</small><h2>${f.title}</h2></div>
 <div class="inspection" id="inspect">${img(src,'clueback')}<div class="lamp"></div>${list.map(([id,name,tag,x,y],i)=>btn('inspect:'+id,String(i+1),'focuspoint',false,name,`style="left:${x}%;top:${y}%"`)).join('')}</div>
 <div class="cluebuttons">${list.map(([id,name],i)=>btn('inspect:'+id,'0'+(i+1)+'　'+name,'trace')).join('')}</div>
 <div id="cluedetail">${f.key==='scan'?'手指点到哪儿，就从哪儿看起。':'找一束光照进去。'}</div></section>`
}
function inspect(id){
 let item=photoActs[f.key]?.find(o=>o[0]===id);if(!item)return;
 const [,short,note,x,y]=item,slot=$('inspect');
 slot.style.setProperty('--u',x+'%');slot.style.setProperty('--vpos',y+'%');
 slot.classList.add('found');for(let b of play.querySelectorAll('[data-act^="inspect:"]'))b.classList.toggle('focus',b.dataset.act==='inspect:'+id);
 const chosen=f.opts.find(o=>o.id===id);
 $('cluedetail').innerHTML=`<span>${note}${micro(chosen)}</span>${btn('pick:'+id,'就看这里 '+ic('next'),'gold')}`
}
function skillet(){
 return `<div class="skillet"><div class="movehead"><small>${promptHint.heat}</small><h2>${f.title}</h2></div>
 <div class="heatmeter"><output id="minute">0:00</output><span>锅里的时间</span><div class="dial"><div class="orange"></div><i id="needle"></i></div><div class="ticks">${Array.from({length:11},(_,i)=>'<b>'+i+'</b>').join('')}</div>
 <input id="fire" type="range" step=".05" min="0" max="10" value="0" aria-label="调整翻面的分钟数"><p>指针会来回走。也可以拖动它，停好再翻面。</p></div>
 <div class="cookactions">${btn('freeze','暂停火候','softdark',false,'切换手动火候')+btn('flip','现在翻面','gold')+btn('pick:help','请乔帮忙','softdark')}</div>
 </div>`
}
let stove=0,manual=false;
function adjustHeat(){
 let knob=$('needle'),minute=$('minute'),fire=$('fire');if(!knob)return;
 knob.style.left=10*stove+'%';
 if(fire!==document.activeElement)fire.value=stove;
 let t=Math.round(60*stove);minute.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 play.querySelector('[data-act="freeze"]').textContent=manual?'自动火候':'暂停火候'
}
function prepMove(){
 if(touches[f.key])return prepareHands();
 const k=f.key;
 if(k==='heat'){
  let direction=1,fire=$('fire');stove=0;manual=pref.calm;
  let update=()=>{manual=true;stove=+fire.value;adjustHeat()};
  fire.addEventListener('input',update);fire.addEventListener('pointerdown',()=>manual=true);adjustHeat();
  timers.pan=setInterval(()=>{
   if(panel||boxmode||manual||hidden||document.hidden)return;
   stove=clamp(stove+.045*direction,0,10);if(stove>=10||stove<=0)direction*=-1;adjustHeat()
  },40)
 }
 if(k==='bug'){
  let el=$('inspect');el.addEventListener('pointermove',e=>{
   if(el.classList.contains('found')||pref.calm)return;
   let r=el.getBoundingClientRect();el.style.setProperty('--u',100*(e.clientX-r.left)/r.width+'%');el.style.setProperty('--vpos',100*(e.clientY-r.top)/r.height+'%')
  })
 }
}
function listen(){
 let val=$('listenText');if(!val||val.dataset.busy)return;
 val.dataset.busy='1';let remain=70;const b=val.closest('button');b.classList.add('waiting');
 val.textContent='陪他坐一会儿　7 秒';
 timers.breath=setInterval(()=>{
 if(panel||boxmode||document.hidden||hidden)return;
 remain--;b.style.setProperty('--through',100-100*remain/70+'%');val.textContent='陪他坐一会儿　'+Math.ceil(remain/10)+' 秒';
 if(remain<=0){clearInterval(timers.breath);pick('listen')}
 },100)
}
function stopWatch(){if(notes.pan&&!notes.pan.paused)notes.pan.pause()}
function decision(){
 if(f.key==='detour')return crossroadsAtDawn();
 if(f.key==='ringTS')return incoming();
 if(f.key==='calendar')return chooseEvening();
 if(f.key.startsWith('roam'))return walks(f.key);
 if(touches[f.key])return tactile();
 const k=f.key,mj=['mah','kong','discard'].includes(k),low=['seat','dish','rat','stick','grape','bean','quietX','salmon','spice','lastword','leaseEnd','wish','gap','shutter','bite','guard','orderB','want'].includes(k);
 if(k==='moments')return moments();
 if(photoActs[k])return inspectBoard();
 if(k==='heat')return skillet();
 const w=cast[f.v.route];
 const title=promptHint[k]||((sideFor[s.root]?names[sideFor[s.root]]:'李强')+'　/　'+f.ch.place);
 const brief=k==='route'?'约定会改变周三和周四的故事。周五仍要一起吃饭、退租。':k==='wish'?`${names[w]}　${userTone(w)} ${f.a[w]}${w==='lq'?'':'　·　坦诚 '+f.a.lq}${w==='ts'?'　·　两种选择都会告别。':'　·　保留距离会进入寻常结局。'}`:k==='left'?'影响你和对方的最后一次同桌。':k==='right'?'这次，你也可以给没能赶来的人留饭。':'';
 return `${mj?mahjong():''}${k==='dish'?btn('pick:move','↞','slideDish',false,'把鸡盘移开'):''}
 <section class="decision ${low?'minimized':''} ${mj?'undermah':''} ${k==='discard'?'discards':''} ${k==='route'?'paths':''} ${['left','right'].includes(k)?'seats':''} ${photoRef[k]?'attachments':''}">
 <div class="movehead"><small>${title}</small><h2>${attr(f.title)}</h2>${brief?'<p>'+brief+'</p>':''}</div>
 ${k==='discard'?'':`<div class="options n${f.opts.length}">${f.opts.map((o,i)=>buttonFor(o,i)).join('')}</div>`}</section>`
}
function actMove(a,id){
 if(riverChoice(a,id))return true;
 if(touchAct(a,id))return true;
 if(a==='pick'){pick(id);return true}
 if(a==='inspect'){inspect(id);return true}
 if(a==='flip'&&f.key==='heat'){pick(stove<6.55?'soft':stove>7.48?'burn':'gold');return true}
 if(a==='freeze'&&f.key==='heat'){manual=!manual;$('fire')?.blur();adjustHeat();return true}
 if(a==='listen'){listen();return true}
 return false
}
