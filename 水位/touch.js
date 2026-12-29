'use strict';
// Small, local interactions. Only accepting an outcome advances the story.
const touches={
 season:{title:'盐桥街　·　最后一味',image:'cg_t_trio',tip:'点一碟，再把它推给碳水。',hot:[[27,87],[49,87],[71,87]],peek:['她说自己吃辣从不流泪。鼻涕不算。','今天吃到一半，她加过两次。','她把那几根捋得整整齐齐，搭在碗边。'],verb:'推给她'},
 twins:{title:'蓝桥家　·　先喂哪只',image:'cg_b_twins',tip:'点猫咪选一只。也可以把猫条交回去。',hot:[[34,49],[66,49]],peek:['红圈的往前挪了一寸。','蓝圈的没往前走，光咽了口唾沫。','我把手掌摊开。蓝桥早就在等着了。'],verb:'递出猫条'},
 wordP:{title:'回转寿司　·　随堂抽查',image:'cg_p_bench',tip:'想想车站那半个饭团。点词条试读，想好了再开口。',peek:['はんぶんこ  ·  hanbunko','べつべつ  ·  betsubetsu','おかわり  ·  okawari'],verb:'就说这句'},
 pauseX:{title:'春水间　·　多出的七秒',image:'cg_x_empty',tip:'点一处，听听他没发出来的那句话。',hot:[[37,60],[49,62],[56,78]],peek:['嗒。屏幕亮了，头像还停在我这儿。','指甲把绒布刮过去，停了一下，又顺回来。','有个座位没推回去。站在这儿就能坐下。'],verb:'跟他提起'},
 focusQ:{title:'保护位　·　我的镜片',image:'cg_q_frame',tip:'拖动滑块，雾散开时，看他一眼。',peek:['他就站在那儿，眼睛一直都没眨。','眼前模糊一片，只剩他的手离我最近。','水汽散得有点慢，倒先看清了外面的雨。'],verb:'靠近一点'},
 scrubL:{title:'旧厨房　·　锅底的名字',image:'cg_l_wash',tip:'在锅底来回擦。也可以点「擦一下」或请人帮忙。',peek:['我把它托高一点。那一行字终于能读了。','天色还早，水面晃出一小片彩色。','我甩甩手指，翻出碳水的对话框。'],verb:'就这样做'}
};
let hand={};
function tactile(){
 let k=f.key,d=touches[k],wash=k==='scrubL',focus=k==='focusQ',word=k==='wordP';
 hand={id:'',done:0,pointer:undefined,last:[],used:new Set()};
 let short=({pauseX:['手机','绒面','空座'],twins:['左边 · 红圈','右边 · 蓝圈','请他带着我喂'],focusQ:['看清他的眼睛','摘下眼镜，牵手','转头看窗外'],scrubL:['擦干，读一遍','留到明天','问问碳水']})[k];
 let hotspots=(d.hot||[]).map(([x,y],i)=>btn('point:'+f.opts[i].id,String(i+1),'anchor',false,short?.[i]||f.opts[i].text,`style="left:${x}%;top:${y}%"`)).join('');
 let extra=wash?`<div class="tactile-tool"><progress id="washMeter" value="0" max="100"></progress>${btn('wipe','擦一下','fine')}</div>`:focus?`<div class="tactile-tool"><span>蒙雾</span><input id="fogLevel" type="range" min="0" max="100" value="22" aria-label="把镜片上的雾擦掉"><span>清楚</span></div>`:'';
 let details=f.opts.map((o,i)=>btn('point:'+o.id,`<em>0${i+1}</em><b${word?' lang="ja"':''}>${attr(short?.[i]||o.text)}</b>${lib.answers.includes(k+'.'+o.id)?ic('check'):''}${micro(o)}`,'near',false,o.text,'aria-pressed="false"')).join('');
 return `<section class="tactile ${k}">
 <div class="movehead"><small>${d.title}</small><h2>${attr(f.title)}</h2></div>
 <div class="touch-media"><div id="reach" style="--fog:4.7px;--soil:1">${img(d.image,'touch-art',d.title)}${hotspots}${wash?'<div id="wipeHere"></div><div class="inscribe">李强　勿空烧</div>':''}${word?'<span class="rerun">12:26　·　车站的长椅</span>':''}</div>${extra}
 </div><div class="touch-side"><div class="touch-choices">${details}</div>
 <p class="touch-note" role="status" id="handleText">${d.tip}</p><div id="handleOK">${btn('holdpoint','选择后继续','gold',true)}</div></div></section>`
}
function prepareHands(){
 let k=f.key,el=$('reach');if(!el)return;
 if(k==='focusQ'){
  const slider=$('fogLevel');
  slider.addEventListener('input',()=>{
   setFocus(+slider.value);
   if(slider.value>=85)selectDetail('eyes',true);
   else{selectDetail('',true);$('handleText').textContent='我用衣角擦了一下。再擦干净一点。'}
  });
 }
 if(k==='scrubL'){
  const move=e=>{
   if(e.pointerId!==hand.pointer)return;
   let r=el.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,t=(e.clientY-r.top)/r.height;
   if(((u-.51)/.195)**2+((t-.5)/.33)**2>1){hand.last=[];return}
   let [x,y]=hand.last;hand.last=[u,t];
   el.style.setProperty('--mx',100*u+'%');el.style.setProperty('--my',100*t+'%');
   el.classList.add('rubbing');wipePot(x===undefined?4:Math.min(9,Math.hypot(u-x,(t-y)*.57)*109));
  };
  el.addEventListener('pointerdown',e=>{if(e.button!==0||hand.pointer!==undefined)return;hand.pointer=e.pointerId;el.setPointerCapture(e.pointerId);move(e)});
  el.addEventListener('pointermove',move);
  const up=e=>{if(hand.pointer===e.pointerId){hand.pointer=undefined;hand.last=[];el.classList.remove('rubbing')}};
  for(let n of ['lostpointercapture','pointercancel','pointerup'])el.addEventListener(n,up);
 }
}
function setFocus(v){
 $('fogLevel').value=v;
 $('reach').style.setProperty('--fog',Math.max(0,(85-v)*.075)+'px')
}
function wipePot(n){
 if(hand.done>=100)return;
 hand.done=Math.min(100,hand.done+n);
 const val=Math.floor(hand.done);
 $('washMeter').value=val;
 $('reach').style.setProperty('--soil',1-val/100);
 if(hand.done>=100){
  $('reach').classList.add('clean');selectDetail('read',true)
 }else{
  if(hand.id)selectDetail('',true);
  $('handleText').textContent=(val>66?'烧……谁让谁别烧？':val>35?'第一个字，李。锅还真姓李。':'黑水顺着袖口往里淌。')+'　'+val+'%'
 }
}
function selectDetail(id,gesture=false){
 const k=f.key,d=touches[k],i=f.opts.findIndex(o=>o.id===id);
 if(!d||!$('handleText')||(id&&i===-1))return;
 hand.id=id;if(id)hand.used.add(id);
 for(let n of play.querySelectorAll('[data-act^="point:"]')){
  let value=n.dataset.act.slice(6);n.setAttribute('aria-pressed',String(value===id));
  n.classList.toggle('touched',hand.used.has(value));
 }
 if(!gesture&&k==='focusQ')setFocus(({eyes:100,hand:9,out:54})[id]);
 if(!gesture&&k==='scrubL'&&id==='read'&&hand.done<100){wipePot(25);return}
 const verb=({ask:'请他教我',out:'看向窗外',hand:'摘掉眼镜',soak:'先泡一会儿',help:'发个消息',read:'看看刻了什么'})[id]||d.verb;
 $('handleText').textContent=d.peek[i]||d.tip;
 $('handleOK').innerHTML=id?btn('pick:'+id,verb+' '+ic('next'),'gold'):btn('holdpoint','选择后继续','gold',true)
}
function touchAct(a,id){
 if(!touches[f.key])return false;
 if(a==='point'){selectDetail(id);return true}
 if(a==='wipe'&&f.key==='scrubL'){wipePot(25);return true}
 return false
}
