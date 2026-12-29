'use strict';
const $=k=>document.getElementById(k),stage=$('stage'),scene=$('scene'),play=$('play'),sheet=$('sheet'),box=$('lightbox'),feed=$('feedback');
const attr=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const own=(o,k)=>Object.hasOwn(o,k);
const address=(key)=>key.startsWith('av_')&&ids.includes(key.slice(3))?'av/'+key.slice(3)+(key==='av_lq'?'.jpg':'.png'):'a/'+key+'.webp';
const url=k=>address(k),trackFile=n=>'s/'+n+'.mp3';
const img=(k,cl='',alt='',lazy=false)=>`<img draggable="false" class="${cl}" alt="${attr(alt)}" ${lazy?'loading="lazy"':''} src="${url(k)}">`;
const btn=(act,label,cl='',off=false,title='',extra='')=>`<button type="button" data-act="${attr(act)}" class="${cl}" ${off?'disabled':''} ${title?'title="'+attr(title)+'" aria-label="'+attr(title)+'"':''} ${extra}>${label}</button>`;
const ic=k=>img('ic_'+k,'ic'),icon=(a,k,tip,cl='')=>btn(a,ic(k),'icon '+cl,false,tip),av=(w,cl='')=>img('av_'+w,'avatar '+cl,names[w]);
const avatarGroup=()=>'<span class="groupav">'+['lmp','lq','xj','fy','bq','ts','mg','jj','qbr'].map(w=>av(w)).join('')+'</span>';
const member=(w)=>w==='group'?avatarGroup():hasRoom(w)?roomPortrait(w):av(w);
const unique=x=>[...new Set(x)];
const prefix='shuiwei.v3.',safeSlots=['auto','quick','branch','short','feast','anchor',...'123456789'];
const calmSystem=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const defaults={speed:22,text:26,msg:1,auto:1,volume:36,sfx:47,sound:true,calm:calmSystem(),contrast:false,bug:false,points:true,hints:false,cardHold:false};
let temporary={},storage=true;
function read(k){
 if(!storage&&own(temporary,k))return temporary[k];
 try{return JSON.parse(localStorage.getItem(prefix+k)||'null')}catch{return temporary[k]||null}
}
function put(k,x){temporary[k]=x;try{localStorage.setItem(prefix+k,JSON.stringify(x))}catch{storage=false}}
const empty=()=>({read:[],seen:[],cg:{},forks:{},possibilities:{},ends:{},awards:[],answers:[],notes:{},views:{},best:{},echoes:[],viewed:[],food:[],rounds:0});
let pref={...defaults,...read('pref')},lib={...empty(),...openLibrary()},alternate=read('alternate')||'auto',mode='title',panel='',boxmode='',gallery='cg',pag=0,person='ts',autoplay='',chatHold=false,hidden=false,typing=false,allowSound=false,previous='',preloaded='',isTall=false,zoom=1;
let s=null,trail=[],f=null,known=false,timers={},saveReturn='',focusBefore,confirmAction,uiStack=[],delayUntil=0;
const sounds={},notes={},reach=k=>!!lib.ends[k],won=()=>allEnds.some(reach),completed=()=>mainEnds.filter(reach).length;
const morningReady=()=>lib.echoes.length>=3||['H01','H02','H03','H04','H05','H06'].some(reach);
const unlock=k=>own(sideFor,k)&&won()&&(k==='H07'?morningReady():backStages[k]?!!lib.views?.[k]:lib.best[sideFor[k]]>=35);
const recorded=(a,v)=>{if(!a.includes(v))a.push(v)};
function hint(v,ms=2050){$('toast').textContent=v;$('toast').classList.add('on');clearTimeout(timers.hint);timers.hint=setTimeout(()=>$('toast').classList.remove('on'),ms)}
function stamp(){return new Date().toLocaleDateString('zh-CN')+'  '+new Date().toTimeString().slice(0,5)}
function copyState(pos=s?.i){
 const here=trail[pos];
 return {ver:3,root:s.root,i:pos,signals:(s.signals||[]).filter(x=>x.at<=pos),deals:(s.deals||[]).filter(x=>x.at<=pos),free:(s.free||[]).filter(x=>x.at<=pos),wall:(s.wall||[]).filter(x=>x.at<=pos),v:compactPlan(here?.v||s.v)};
}
function checkpoint(slot){if(s&&safeSlots.includes(slot))put('slot.'+slot,{date:stamp(),state:copyState()})}
function saved(slot){let st=read('slot.'+slot);return !st?null:!valid(st.state)?{bad:true}:{...st,frame:playthrough(st.state)[st.state.i]}}
function saveLib(now=false){
 clearTimeout(timers.storage);if(now)put('lib',archivePages(lib));else timers.storage=setTimeout(()=>put('lib',archivePages(lib)),200)
}
addEventListener('pagehide',()=>saveLib(true));
const awards=['kong','spill','run','spot','cats','door','edge','call','light','glass','truth','alone','delete','blue','ghost','finish'];
const trophyRules={kong:'猜中派姐的东风',spill:'赶到后车门收拾漏粉',run:'陪小强慢慢走一圈',spot:'承认自己需要保护',cats:'给胆小的老二先喂一口',door:'把脸贴近那两厘米',edge:'看完大鼠的七秒',call:'面对东京的来电',light:'替别人挥一回手',glass:'移开玻璃上的那盘鸡',truth:'这一周坦诚到达 75',alone:'给自己点一顿饭',delete:'读完复语的本子',blue:'陪花花给花换水',ghost:'等来原图',finish:'读完十八个主结局'};
function collect(){
 const id=f.ch.id;
 known=lib.read.includes(f.no);
 recorded(lib.read,f.no);recorded(lib.seen,id);
 const remember=()=>({ver:3,root:s.root,i:s.i,v:compactPlan(f.v),...(s.signals?.length?{signals:s.signals.filter(z=>z.at<=s.i)}:{}),...(s.deals?.length?{deals:s.deals.filter(z=>z.at<=s.i)}:{})});
 if(!own(lib.notes,id))lib.notes[id]=remember();
 if(f.type==='choice'&&!own(lib.forks,f.key))lib.forks[f.key]=remember();
 if(f.key==='detour')for(const o of f.opts){
  if(o.id!=='keep'&&!own(lib.possibilities,o.id))lib.possibilities[o.id]=remember()
 }
 if(f.type!=='card'&&album[f.bg]&&!own(lib.cg,f.bg))lib.cg[f.bg]=remember();
 if(f.v.food)recorded(lib.food,f.v.food);
 if(f.key==='route')checkpoint('branch');
 if(id==='F01'&&f.type==='card')checkpoint('feast');
 const gains=[];
 let badge=({cg_flour:'spill',cg_p_call:'call',cg_v_wonton:'alone',cg_v_rice:'alone',cg_x_uncover:'glass'}[f.bg]);
 if(f.lastPick)badge=({ 'twins.blue':'cats','kong.east':'kong','run.walk':'run','spot.ask':'spot','bean.touch':'door','rat.play':'edge','guard.hand':'light','guard.ask':'light','guard.fun':'light'})[f.lastPick.key+'.'+f.lastPick.answer]||badge;
 if(badge)gains.push(badge);
 if(f.a.lq>=75)gains.push('truth');
 if(f.type==='end'){
  const storyId=s.root==='M00'?id:s.root;
  if(!reach(storyId))lib.ends[storyId]=remember();
  if(s.root==='M00'){
   for(const [root,[w,angles,key]] of Object.entries(backStages))if(w===cast[f.v.route]&&angles.includes(f.v[key]))lib.views[root]=f.v[key];
   for(let k of ids)lib.best[k]=Math.max(lib.best[k]||0,f.a[k]);
   if(mainEnds.every(reach))gains.push('finish')
  }else gains.push(({H01:'delete',H02:'blue',H03:'ghost'})[s.root]);
 }
 const newBadges=unique(gains).filter(k=>k&&!lib.awards.includes(k));
 if(newBadges.length){lib.awards.push(...newBadges);hint('收进纪念册  ·  '+newBadges.map(k=>labels['badge_'+k]).join('、'))}
 if(!document.hidden)checkpoint(s.root==='M00'?'auto':'short');
 saveLib(f.type==='end')
}
function fit(){
 const w=window.visualViewport?.width||innerWidth,h=window.visualViewport?.height||innerHeight;
 const wasTall=isTall;
 isTall=w/h<1.19;
 const H=isTall?clamp(h/w*430,620,1030):810,W=isTall?clamp(w/h*H,430,735):clamp(w/h*H,965,1830);
 zoom=Math.min(w/W,h/H);
 stage.classList.toggle('tall',isTall);stage.classList.toggle('compact',isTall?H<735:W<1170);
 stage.style.width=W+'px';stage.style.height=H+'px';
 stage.style.transform='translate(-50%,-50%) scale('+zoom+')';
 stage.style.setProperty('--v',H/100+'px');
 if(wasTall!==isTall&&mode==='title'&&/^key_(start|v_portrait)/.test(previous))visual('key_start');
}
function apply(){
 for(let c of ['calm','contrast'])stage.classList.toggle(c,pref[c]);
 stage.style.setProperty('--font',pref.text+'px');stage.style.setProperty('--smallfont',(pref.text*.74)+'px');
 put('pref',pref);audioScene()
}
addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);
function ambience(k){
 if(/car_foam|bq_bean/.test(k))return 'foam';
 if(/bq_|b_belt|b_night|car|garage|pass|quiet|flour/.test(k))return 'car';
 if(/river|midnight|key_/.test(k))return 'river';
 if(/rain|shop|tissue|street_night|crossing|_bus|home_below|p_rain/.test(k))return 'rain';
 if(/club|mj_desk|cg_eyes|cg_bag|table_arrive/.test(k))return 'club';
 if(/gym|locker|towel|q_spot/.test(k))return 'gym';
 if(/home_wait|_home$|fourth|_x_/.test(k))return 'home';
 if(/desk|parcel|notebook/.test(k))return 'desk';
 if(/cg_v_soft|cg_v_burn|cg_v_guide|cg_v_noodle|cg_v_bento|cg_v_rice|cg_v_wonton|kitchen|stall|sushi|stove|crab|supper|bowl|t_taste|cg_p_/.test(k))return 'food';
 if(/park|flower|runner|q_walk|street_day/.test(k))return 'park';
 if(/night|station|home_door|^ed_/.test(k))return 'night';
 return 'sun'
}
function audioScene(){
 if(!allowSound)return;
 const k=f?.bg||'key_start',m=ambience(k),hour=Number(f?.ch?.time.match(/(\d\d):/)?.[1]||22);
 const rain=m==='rain'||/midnight|river_night|river_chair|key_start|key_v_portrait|key_after|gym_rain|ed_p_bus/.test(k);
 const day=hour>=6&&hour<19&&!rain;
 for(let id of ['day','tide','rain']){
  let target=(pref.sound&&!document.hidden?pref.volume/100:0)*(id==='rain'?(rain?.66:0):day===(id==='day')?.85:0);
  let a=sounds[id];if(!a&&!target)continue;
  if(!a){a=sounds[id]=new Audio(trackFile(id));a.volume=0;a.loop=true}
  if(a.goal===target&&!a.paused)continue;
  if(target&&a.paused)a.play().catch(()=>{});
  a.goal=target;clearInterval(a.fade);a.fade=setInterval(()=>{let d=a.goal-a.volume;
   if(Math.abs(d)<.017){a.volume=a.goal;clearInterval(a.fade);if(!a.goal)a.pause()}
   else a.volume=clamp(a.volume+.016*Math.sign(d),0,1)
  },36)
 }
 if(!pref.sound||document.hidden)for(const a of Object.values(notes))a.pause()
}
function fx(id,weight=1){
 if(!allowSound||!pref.sound||!pref.sfx||document.hidden||autoplay==='fast'||!id)return;
 const a=notes[id]||=new Audio(trackFile(id));a.currentTime=0;
 a.volume=clamp((({in:.36,out:.5,pan:.72,key:.56,tile:.45,camera:.61,door:.68})[id]??.45)*weight*pref.sfx/100,0,1);a.play().catch(()=>{})
}
function worldFX(k){
 let [x,d,...layers]=motion.world[ambience(k)];
 let out=layers.map(([id,l,t,w,b,dx,dy,sec],i)=>`<div class="effect haze" style="left:${l}%;top:${t}%;width:${w}%;--tx:${dx}px;--ty:${dy}px;--op:${b};--sec:${sec}s;--neg:-${i?sec/2:sec/3}s">${img('fx_'+id)}</div>`).join('');
 if(/rain|river_night|midnight|key_start|key_v_portrait|key_after|river_chair|street_night|cg_p_tissue|cg_p_rain2|bg_shop/.test(k)){
  out+=`<div class="shower" style="--rain:url('${url('fx_rain_far')}')"></div>`;
 }
 return {x,d,out};
}
const pov='cg_v_soft cg_v_burn cg_v_guide cg_v_wonton cg_v_rice ed_v_own cg_v_mask cg_v_other_t cg_v_other_b cg_v_other_p cg_v_other_x cg_v_other_q cg_v_hhcar cg_v_phone cg_v_noodle cg_v_bento cg_t_trio cg_b_twins cg_p_bench cg_q_frame cg_x_empty cg_l_wash cg_m_flood cg_t_taste cg_b_belt cg_p_tissue cg_p_soy2 cg_p_call cg_p_morning cg_q_guard cg_x_sofa cg_first_bowl cg_table_arrive cg_b_night cg_river_chair cg_q_walk cg_old_photo cg_runner cg_supper cg_stove cg_l_chair cg_ts_last cg_group_glass cg_group_heart cg_notebook cg_parcel cg_blueflower cg_lmp_tile cg_mg_window cg_run_nine ed_bq_sun cg_x_lamp ed_x_river'.split(' ');
function slotOf(i,count){return count===1?50:count===2?(i?68:32):[23,50,77][i]||50}
function performer(k,i,count){
 const who=k.split('_')[1],[secs,dy,lean,duration,enter]=motion.actors[who],packed=who==='xcx',side=i===1?-1:1;
 const style=`--breathe:${secs}s;--dy:-${dy}px;--dx:${lean*side}px;--at:${duration}ms;--enter:${-side*enter}px;--slot:${slotOf(i,count)}%;`;
 return `<div class="performer ${packed?'closer':''} ${count>1?'pair':''} ${count>2?'trio':''}" data-who="${who}" data-pose="${k}" style="${style}"><div class="perform"><div class="breath">${img(k,'bodyart')}</div></div></div>`
}
function castIn(layer){return [...layer.querySelectorAll('.performer:not(.exit)')]}
function samePlace(layer,actors){
 const cast=castIn(layer),screen=layer.querySelector('.shade');
 layer.classList.toggle('human',!!actors.length);
 for(let [i,k] of actors.entries()){
  let who=k.split('_')[1],node=cast.find(n=>n.dataset.who===who);
  if(!node){screen.insertAdjacentHTML('beforebegin',performer(k,i,actors.length));continue}
  node.style.setProperty('--slot',slotOf(i,actors.length)+'%');
  node.classList.toggle('pair',actors.length>1);node.classList.toggle('trio',actors.length>2);
  if(k===node.dataset.pose)continue;
  node.dataset.pose=k;
  const host=node.querySelector('.breath'),next=new Image();
  next.className='bodyart';next.alt='';next.draggable=false;
  const reveal=()=>{
   if(!node.isConnected||node.dataset.pose!==k||node.classList.contains('exit'))return;
   const old=host.querySelector('.bodyart');
   host.replaceChildren(next);
   if(!pref.calm&&autoplay!=='fast'&&old){
    old.className='poseBefore';host.append(old);setTimeout(()=>old.remove(),215);
   }
  };
  next.src=url(k);if(next.complete)reveal();else next.onload=reveal
 }
 for(let el of cast){
  if(actors.some(k=>k.split('_')[1]===el.dataset.who))continue;
  if(pref.calm||autoplay==='fast')el.remove();
  else{el.classList.add('exit');setTimeout(()=>el.remove(),305)}
 }
}
function settleLayer(layer){
 let primary=layer.querySelector('.backdrop'),images=[primary,...layer.querySelectorAll('.bodyart')];
 const reveal=()=>{
  if(layer!==scene.lastElementChild)return;
  layer.classList.add('ready');
  const past=[...scene.children].filter(x=>x!==layer);
  if(past.length)setTimeout(()=>{for(let x of past)if(x!==scene.lastElementChild)x.remove()},pref.calm||autoplay==='fast'?0:455)
 };
 if(images.every(i=>i.complete))reveal();
 else Promise.all(images.map(i=>i.complete?null:i.decode?i.decode().catch(()=>{}):new Promise(ok=>{i.onload=i.onerror=ok}))).then(reveal)
}
function playGesture(p,active){
 if(!active||pref.calm||autoplay==='fast'||!p.animate||!f||p.dataset.cue===String(f.no))return;
 const inner=p.querySelector('.breath'),q=f.txt||'';
 let voice=Array.isArray(f.delta)?f.delta.find(x=>x[0]===p.dataset.who)?.[1]||0:0;
 let sign=p.style.getPropertyValue('--slot')==='68%'?-1:1;
 const tension=/[！!？?]/.test(q),soft=/好。|嗯[。，]|喜欢|别怕|谢谢|对不起|想你/.test(q);
 let y=voice<0?5:soft?2:tension?-4:-1.8,x=sign*(voice<0?-6:soft?3:tension?4:1.2);
 p.dataset.cue=String(f.no);if(inner.speaking)inner.speaking.cancel();
 inner.speaking=inner.animate([{translate:'0 0'},{translate:x+'px '+y+'px',offset:.31},{translate:(x*.35)+'px '+(-y*.26)+'px',offset:.73},{translate:'0 0'}],{duration:soft?1050:tension?740:850,easing:'ease-out'});
}
function visual(bg,actors=[],speaker=''){
 if(bg==='key_start'&&isTall)bg='key_v_portrait';
 const bug=pref.bug&&bg==='cg_x_lid';
 let key=[bg,...actors,bug?'bug':''].join('-');
 if(key!==previous){
  let last=scene.lastElementChild;previous=key;
  if(last?.dataset.frame===bg&&last.classList.contains('ready')&&!!last.querySelector('.bug')===bug){
   samePlace(last,actors)
  }else{
   let layer=document.createElement('div'),isCG=/^(cg|ed)_/.test(bg)||bg==='bg_sushi_top';
   let fx=worldFX(bg);
   layer.className='layer '+(isCG?'still':'place')+(pov.includes(bg)?' subjective':'')+(/key_start|key_v_portrait|key_after/.test(bg)?' cover':'')+(actors.length?' human':'');
   layer.dataset.frame=bg;
   layer.style.cssText=`--dx:${fx.x}px;--span:${fx.d}s;--painting:url("${url(bg)}")`;
   layer.innerHTML=`<div class="paint">${img(bg,'backdrop')}</div><div class="weather">${fx.out}</div>${actors.map((a,i)=>performer(a,i,actors.length)).join('')}${bug?img('pet_bug','bug'):''}<div class="shade"></div>`;
   const solid=[...scene.children].filter(x=>x.classList.contains('ready')).at(-1);
   for(const el of [...scene.children])if(el!==solid)el.remove();
   scene.append(layer);settleLayer(layer);
  }
 }
 const here=scene.lastElementChild;
 for(const p of castIn(here)){
  const on=p.dataset.who===speaker;
  p.classList.toggle('active',on);p.classList.toggle('listen',!on&&!!speaker&&actors.length>1);
  playGesture(p,on)
 }
}
function gaze(x,y){
 scene.style.setProperty('--gx',x.toFixed(2)+'px');
 scene.style.setProperty('--gy',y.toFixed(2)+'px')
}
let turnRAF=0;
stage.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||turnRAF||pref.calm||panel||boxmode||f?.type==='choice')return;
 turnRAF=requestAnimationFrame(()=>{
  turnRAF=0;const r=stage.getBoundingClientRect();
  gaze((.5-(e.clientX-r.left)/r.width)*12,(.5-(e.clientY-r.top)/r.height)*6)
 })
},{passive:true});
stage.addEventListener('pointerleave',()=>gaze(0,0));
function home(){
 dismiss();resetTimers();autoplay='';chatHold=false;hidden=false;mode='title';s=f=null;trail=[];feed.replaceChildren();
 stage.classList.remove('no-ui','in-chat','cut','ending');play.className='opening';
 const after=alternate==='after'||alternate==='auto'&&won(),old=saved('auto'),ok=old&&!old.bad;
 visual(after?'key_after':'key_start');audioScene();
 const sub=ok?old.frame.ch.time+'　'+old.frame.ch.place:'回水巷，河边有人在等我';
 play.innerHTML=`<section class="home"><div class="homefade"></div><div class="homeactions">${won()?btn('swap',after?'雨夜':'潮退','glass'):''}${icon('sound',pref.sound?'volume':'mute',pref.sound?'关闭声音':'开启声音')}${icon('screen','fullscreen','全屏显示')}</div>
 <div class="brand"><div class="brandtop"><span></span>恶 搞 之 家<span></span></div><h1>${img('key_title','title-art','水位')}</h1><div class="brandroman">已 读 未 回</div></div>
 <div class="mainnav">
 ${btn(ok?'resume':'new',`<span>${ok?'继续故事':'开始故事'}<small>${attr(sub)}</small></span>${ic('next')}`,'start')}
 <div class="navgrid">${btn(ok?'new':'help',ok?'新的故事':'阅读指南')+btn('load','读取存档')+btn('album','回忆册')+btn('extra','水退以后',won()?'hasExtra':'')+btn('settings','偏好设置')+btn('about','制作手记')}</div></div>
 <div class="homefoot">${won()?completed()+' / 18　主结局':'成人群像前传　·　虚构故事'}<span>${won()?'　·　':''}VER. 3.0</span></div></section>`
}
function hud(){
 let label=routes[f.ch.id[0]]||'回水巷';
 let w=cast[f.v.route],wants=w?btn('person:'+w,`${av(w)}<span>${userTone(w)} <b>${f.a[w]}</b></span>`,'miniBond'):'';
 return `<header class="hud"><div class="where">${btn('trail',`<b>${f.ch.time}</b><i></i>${f.ch.place}${ic('down')}`,'crumb')}${btn('tasks',`${ic('notes')}<span>${f.goal||label}</span>`,'aim')}</div><div class="hudactions">${wants}${dealIcon()+icon('rel','contacts','人物好感与关系')+icon('menu','more','菜单')}</div></header>`
}
function bar(){return '<footer class="reader">'+[['back','回退','back'],['log','回看','history'],['auto','自动','play'],['fast','快进','skip'],['hide','净画','hide'],['save','存档','save'],['load','读档','load'],['settings','设置','settings']].map(([k,t,i])=>btn(k,ic(i)+'<span>'+t+'</span>',(autoplay===k?'active':'')+' b-'+k,k==='back'&&!s.i,t)).join('')+'</footer>'}
function say(){
 let w=f.who;
 return `<section data-act="next" class="saybox ${w?'named':'narrator'}">${w?`<div class="speaker" style="--name:${colors[w]||'#ffe0ad'}">${names[w]}</div>`:''}<div class="text" id="say" aria-live="polite"></div><span class="nextmark">${ic('down')}</span></section>`
}
function card(){
 let c=f.ch;return `<section class="cutscene" data-act="next"><div class="cardinner"><div class="cutline">${routes[c.id[0]]}　 ·　 ${c.place}</div><div class="cuttime">${c.time}</div><h2>${c.title}</h2><p>${c.note}</p><div class="timebar"></div></div><div class="cutfooter">${btn('next','继续 '+ic('next'))}</div></section>`
}
function intro(){
 let node=$('say');if(!node)return;
 const letters=[...f.txt];let n=0;
 if(!pref.speed||autoplay==='fast'||pref.calm){node.textContent=f.txt;return}
 typing=true;node.textContent=letters[n++];
 timers.print=setInterval(()=>{if(n===letters.length){clearInterval(timers.print);typing=false;return}node.textContent+=letters[n++]},pref.speed);
}
function finishText(){
 if(!typing)return false;
 clearInterval(timers.print);if($('say'))$('say').textContent=f.txt;typing=false;return true
}
function flashDelta(delta){
 if(!pref.points||!delta.length||autoplay==='fast')return;
 clearTimeout(timers.feed);feed.innerHTML=delta.map(([k,d])=>`<span class="delta ${d<0?'loss':''}">${av(k)}${names[k]}<strong>${d>0?'+':''}${d}</strong></span>`).join('');
 timers.feed=setTimeout(()=>feed.replaceChildren(),2450)
}
function resetTimers(){clearTimeout(timers.step);clearInterval(timers.print);clearInterval(timers.pan);clearInterval(timers.breath);clearTimeout(timers.timer);typing=false;if(typeof stopWatch==='function')stopWatch()}
function stop(){clearTimeout(timers.step);autoplay='';for(const el of play.querySelectorAll('.reader .active'))el.classList.remove('active')}
function schedule(){
 clearTimeout(timers.step);if(mode!=='play'||panel||boxmode||hidden||document.hidden||f.type==='choice')return;
 let delay=0;
 if(f.room==='jp')return;
 if(autoplay==='fast'&&known)delay=70;
 else if(f.type==='card'){
  stage.classList.toggle('holdcard',!!(pref.cardHold&&!autoplay));
  if(pref.cardHold&&!autoplay)return;
  delay=clamp(1770+f.ch.note.length*103,3050,7150);stage.style.setProperty('--hold',delay+'ms')
 }else if(f.type==='chat'){
  if(chatHold||f.room==='jp')return;
  delay=chatDelay();
 }else if(autoplay==='auto')delay=(1050+[...f.txt].length*(pref.speed+69))/pref.auto;
 if(delay)timers.step=setTimeout(()=>{finishText();advance(true)},delay)
}
function enter(state){
 if(!valid(state)){hint('无法读取这个存档');return}
 dismiss();resetTimers();feed.replaceChildren();stop();chatHold=false;clearTimeout(timers.hint);$('toast').classList.remove('on');
 s={...state,v:{...state.v}};trail=playthrough(s);s.signals=readSignalList(s,trail);s.free=safeFree(s,trail);s.wall=safeWall(s,trail);s.deals=safeDeals(s,trail);
 f=null;render(false)
}
function visualSnapshot(x){return x.bg+(x.actors||[]).join(',')}
function render(playfx=true){
 resetTimers();
 const before=f;f=trail[s.i];if(!f){home();return}
 let thread=!!f.room,canAppend=thread&&!isBurst(f)&&!isBurst(before)&&before?.type==='chat'&&before.room===f.room&&before.owner===f.owner&&before.room!=='jp'&&before.ch.id===f.ch.id&&playfx&&play.querySelector('.wx.live');
 if(!canAppend||f.type==='choice')chatHold=false;
 stage.classList.remove('write-mode');
 mode=f.type==='end'?'end':'play';hidden=false;
 stage.classList.toggle('in-chat',thread);stage.classList.toggle('ending',mode==='end');stage.classList.toggle('cut',f.type==='card');stage.classList.remove('no-ui');
 collect();if(mode==='end'||f.type==='choice'||f.room==='jp'||autoplay==='fast'&&!known)stop();
 visual(f.bg,f.actors,f.type==='line'?f.who||'':'');audioScene();
 play.className=f.type+(thread?' message':'');
 if(playfx&&autoplay!=='fast'){
  if(f.type==='chat'&&f.who!=='sys')fx(f.who==='lq'?'out':'in',before?.type==='chat'?.75:1);
  if(f.delta.length)flashDelta(f.delta);
  if(f.type==='line'&&before?.bg!==f.bg){if(f.bg==='cg_b_belt')fx('door');else if(f.bg==='cg_ts_key')fx('key')}

 }
 if(canAppend)appendMessage();
 else{
  const middle=f.type==='line'?say():f.type==='card'?card():mode==='end'?epilogue():thread?(isBurst(f)?liveInbox():phone(f.room,true)):decision();
  play.innerHTML=`<div class="surface" data-act="next"></div>${mode==='end'?'':hud()}${middle}${mode==='end'?'':bar()}`;
  if(thread)bindChat(true);
 }
 if(f.type==='line')intro();
 if(f.type==='choice'&&!thread)prepMove();
 if(allowSound&&playfx&&f.key==='heat')fx('pan');
 if(f.type==='end')play.querySelector('.epilogue')?.scrollTo(0,0);
 if(f.type!=='choice'&&!hidden)play.querySelector('.reader .b-fast')?.classList.toggle('active',autoplay==='fast');
 const ahead=trail.slice(s.i+1,s.i+7).find(x=>x.bg!==f.bg)?.bg;
 if(ahead&&ahead!==preloaded&&autoplay!=='fast'){preloaded=ahead;let im=new Image();im.src=url(ahead)}
 schedule()
}
function advance(timer=false){
 if(mode!=='play'||panel||boxmode)return;
 if(hidden){toggleUI();return}
 if(finishText()||f.type==='choice')return;
 if(!timer&&chatHold){holdChat(false);return}
 if(s.i+1<trail.length){s.i++;render()}
}
function backTo(i){
 if(!trail[i])return;
 const state=copyState(i);
 enter(state);if(f.type==='chat')holdChat(true)
}
function pick(id,custom=''){
 if(f?.type!=='choice'||mode!=='play'||!f.opts.some(o=>o.id===id)||panel||boxmode)return;
 let k=f.key;recorded(lib.answers,k+'.'+id);
 s.v={...compactPlan(f.v),[k]:id};
 if(f.room&&custom.trim())s.v['$'+k]=custom.trim().slice(0,64);
 if(['mah','kong','discard'].includes(k))fx('tile');
 if(k==='shutter')fx('camera');
 if(k==='seat'&&id==='rear')fx('door');
 if(k==='heat'&&notes.pan)notes.pan.pause();
 trail=playthrough(s);s.i++;render()
}
function toggleUI(){
 if(mode!=='play')return;
 stop();finishText();hidden=!hidden;stage.classList.toggle('no-ui',hidden);if(!hidden)schedule()
}
