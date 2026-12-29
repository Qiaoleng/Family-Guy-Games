'use strict';
// 一览今晚的承诺。提交前只修改本地选择，回溯后由玩家再决定。
let pickMask=0,hotStop='';
function clockList(n){
 const count=invites.filter((_,i)=>n&(1<<i)).length;
 const warning=(n&6)===6?'健身房到北码头要二十分钟，留给乔的时间只有十分钟。':(n&3)===3?'从枣巷去上课，得提前离席。':count>1?'路上要花时间。临时改变主意，记得给对方回信。':'可以多选。到了约定时间，你还能赴约或改口。';
 return `<div class="dateTop"><div><small>下班以前　 /　 私聊</small><h2>今晚想答应谁？</h2></div><output>${count} <i>/ 4</i></output></div><div class="dateSlots">${invites.map(([w,t,place,act],i)=>{
   const active=!!(n&(1<<i));
   return btn('tick:'+i,`<time>${t}</time>${av(w)}<span><b>${names[w]}</b><small>${place} · ${act}</small></span><i>${active?'✓':'＋'}</i>`,'dateitem',false,t+' '+names[w]+' '+act,'aria-pressed="'+active+'"');
 }).join('')}</div><footer><div class="traffic ${(n&6)===6?'rush':''}">${warning}</div>${btn('pick:m'+n,count?'发出四条回信':'今晚都婉拒','gold')}</footer>`
}
function chooseEvening(){pickMask=0;return '<section class="nightbook" id="busyNight">'+clockList(pickMask)+'</section>'}
function walks(key){
 let i=+key.at(-1),d=recess[i],sky=dressSky(f.v,i);
 hotStop='';
 return `<section class="riverwalk" id="walks">
  <div class="maphead"><span><small>余暇　/　${d[1]}　·　${sky[0]}</small><h2>${d[4]}</h2></span><p>${d[5]}</p></div>
  <div class="maparea">${img('map_v_river','townart','回水巷两岸')}<div class="water-sheen"></div>
  ${districtList.map((p,j)=>{let [name,,x,y]=streets[p],event=omen(f.v,i,p);
   return btn('wander:'+p,`<i>${j+1}</i><b>${name}</b>${event?'<span></span>':''}`,'walkpin',false,name+(event?'，有偶遇':''),'aria-pressed="false" style="left:'+x+'%;top:'+y+'%"')
 }).join('')}</div>
  <div class="walklist">${districtList.map((p,j)=>btn('wander:'+p,`<i>${j+1}</i>${streets[p][0]}${omen(f.v,i,p)?'<span></span>':''}`,'maprow',false,'选中'+streets[p][0],'aria-pressed="false"')).join('')}</div>
  <div class="routebar"><div id="stopDesc" aria-live="polite"><b>选一处逛逛</b><small>亮点处有偶遇 · 也可以直接前往约定</small></div>${btn('pick:rest','不绕路','passwalk')}${btn('walkgo','出发　→','gold',true)}</div></section>`
}
function riverChoice(a,id){
 if(a==='tick'&&f.key==='calendar'&&/^[0-3]$/.test(id)){
  let was=document.activeElement?.dataset.act==='tick:'+id;
  pickMask^=1<<Number(id);$('busyNight').innerHTML=clockList(pickMask);
  if(was)play.querySelector('[data-act="tick:'+id+'"]').focus();
  return true
 }
 if(!f.key?.startsWith('roam'))return false;
 if(a==='wander'&&districtList.includes(id)){
  hotStop=id;
  for(let b of play.querySelectorAll('[data-act^="wander:"]'))b.setAttribute('aria-pressed',String(b.dataset.act===a+':'+id));
  let i=+f.key.at(-1),p=streets[id],incident=omen(f.v,i,id),actor=ways[i][id][0].split('_')[0],people=actor&&actor!=='lq'?names[actor]:'独自走走';
  $('stopDesc').innerHTML='<b>'+p[0]+'　·　'+people+'</b><small>'+(incident?'可能碰上「'+incidents[incident]+'」':p[4]+'　/　'+recess[i][3]+' 抵达')+'</small>';
  play.querySelector('[data-act=walkgo]').disabled=false;
  return true;
 }
 if(a==='walkgo'){if(hotStop)pick(hotStop);return true}
 return false
}

function moreMeters(w,a){
 if(!heroes.includes(w)||!f||s?.root!=='M00')return '';
 let list=axes.map(([k,name])=>{
  let n=a[badgeOf(w,k)];
  return '<div class="submeter '+k+'"><label>'+name+' <b>'+n+'</b></label><div><i style="width:'+n+'%"></i></div></div>'
 });
 return '<div class="bondaxes">'+list.join('')+'</div>'
}
function heartExplain(w,a){
 if(!heroes.includes(w))return '';
 let {faith,desire,pain,closeness}=targetOf(w,a);
 const mood=relationMood(w,a),need=[];
 if(closeness<75)need.push('好感 +'+(75-closeness));
 if(faith<52)need.push('信任 +'+(52-faith));
 if(desire<35)need.push('欲望 +'+(35-desire));
 if(pain>=45)need.push('受伤降到 45 以下');
 if(a.lq<50)need.push('李强坦诚 +'+(50-a.lq));
 return moodTitles[mood]+'。'+(need.length?'距心愿还需'+need.join('、')+'。':'可以选心愿，也可以停在这里。')+(w==='ts'?'她的每条路都通往告别。':'')
}
function receiptWords(v){
 const details=[];
 for(const [w,t,name] of invites){
  let go=v['go_'+w];
  if(!go&&!dateCode(v,invites.findIndex(e=>e[0]===w)))continue;
  details.push(t+' '+names[w]+' · '+({lie:'谎称加班',ghost:'失约',show:'已见面',cancel:'提前取消'}[go]||name))
 }
 return details.join('　')||'四条回信都已婉拒。'
}
function namedActions(x){
 if(!x.a||!x.after)return [];
 let txt=[];
 for(let w of heroes)for(let [axis,label] of axes){
  const k=badgeOf(w,axis),n=x.after[k]-x.a[k];
  if(n)txt.push([w,label,n,axis==='hurt'?n>0:n<0])
 }
 return txt
}
function actionChips(x){
 const values=[...x.earned.map(([w,n])=>[w,'',n,n<0]),...namedActions(x)];
 return values.map(([k,axis,n,bad])=>`<i class="score ${bad?'down':''}">${names[k]}${axis} ${n>0?'+':''}${n}</i>`).join('')||'<i>改变后文</i>'
}
function myEnd(){
 let id=f.ch.id,main=s.root==='M00',shadow=underIDs.includes(id),r=shadow?f.v.route:id[0],n=+id.slice(-1),w=main?cast[r]:cast[s.root],extra=Object.keys(sideFor).filter(k=>unlock(k)&&!reach(k));
 let title=main?endingTitle(id):chapters[s.root].title.split(' · ').at(-1);
 let line=shadow?'暗潮　·　'+String(underIDs.indexOf(id)+1).padStart(2,'0'):main?routes[r]+'　·　'+['心愿','寻常','疏远'][n]+(r==='T'?'　/　BE':''):'水退以后　·　'+names[w];
 let copy=shadow?underEnd[id][1]:main?endingCopy[r][n]:teasers[s.root];
 let text=shadow?'这一晚，你在最后一个路口改了主意。':!main?'':f.v.wish==='stay'?'你们已经足够亲近。这段距离由你亲手留下。':w==='lq'?'坦诚 '+f.a.lq+'　·　独处线的两个分界是 45 和 75。':heartExplain(w,f.a);
 const keys=main?unique([w,'lq']).map(k=>btn('person:'+k,av(k)+'<span>'+names[k]+' · '+userTone(k)+' <b>'+f.a[k]+'</b></span>','glass')).join(''):'';
 const actions=main?btn('extra',extra.length?'未读短篇　'+extra.length:'水退以后','gold')+btn('recall:branch','换个约定','glass',!saved('branch')):btn('extra','再读一篇','gold')+btn('resume','回到主线','glass',!saved('auto'));
 const other=main?Object.keys(backStages).find(k=>sideFor[k]===w&&unlock(k)):null;
 return `<section class="epilogue scroll"><div class="postscript"><small>雨 季　/　${line}</small><h1>${title}</h1><p>${copy}</p>
 <div class="endstats">${keys}</div><p class="endwhy">${text}</p>
 <div class="finalcount">主结局 ${completed()} / 18　·　暗潮 ${underIDs.filter(reach).length} / 10　·　短篇 ${Object.keys(sideFor).filter(reach).length} / 12</div>
 <div class="endactions">${other?btn('episode:'+other,'换到'+names[w]+'的视角','gold'):''}${actions}
 ${btn('prevPick','重做选择','glass')+btn('album','回忆册','glass')+btn('forks','分支','glass')+btn('home','回标题','glass')}</div>
 <small class="ending-sign">恶搞之家　·　水位　／　完</small></div></section>`
}
function deepHints(){
 return '<details class="belowWater"><summary>暗潮 · 查看十个隐藏结局的条件</summary><ol>'+underIDs.map(k=>'<li><b>'+(reach(k)?endingTitle(k):'未读')+'</b>　'+underEnd[k][4]+'</li>').join('')+'</ol></details>'
}
function darkGallery(){
 return '<h3 class="chaptertag">暗潮　·　另十种后来</h3><div class="endgrid">'+underIDs.map((k,i)=>btn('review:'+k,`<div>${reach(k)?img(underEnd[k][2],'','',true):ic('lock')}</div><span>${String(i+1).padStart(2,'0')}　·　${reach(k)?endingTitle(k):'未读'}</span>`,'thumb '+(reach(k)?'':'locked'),!reach(k))).join('')+'</div>'+deepHints()
}
function walkLog(){
 if(!f||s.root!=='M00'||!f.v.calendar)return '';
 let rows=recess.map(([before,day],i)=>{
  let p=f.v['roam'+i],incident=f.v['meet'+i],label=streets[p]?.[0]||(p==='rest'?'没绕路':'还没到'),point=trail.slice(0,s.i+1).findIndex(x=>x.key==='roam'+i);
  return btn('backTo:'+point,'<b>'+day+'</b>　'+label+(incidents[incident]?'<small>'+incidents[incident]+'</small>':''),'walk-hist',point<0)
 });
 return '<details class="walk-ledger belowWater"><summary>七天的散步　·　点日期回到出发前</summary><div>'+rows.join('')+'</div></details>'
}


function crossroadsAtDawn(){
 const first=f.opts.find(o=>o.id==='keep');
 const options=f.opts.filter(o=>o!==first);
 const w=cast[f.v.route];
 return '<section class="otherwaters"><header><small>次周六　／　回水巷河埠</small><h2>天亮以前</h2><p>你这一周的选择，留下了 '+options.length+' 种别的可能。</p></header>'+
 btn('pick:keep',av(w)+'<span><strong>'+first.text+'</strong><small>'+routes[f.v.route]+'　·　继续主结局</small></span>'+ic('next'),'return-beat')+
 '<div class="possible scroll">'+options.map((o,i)=>btn('pick:'+o.id,'<i>'+String(underIDs.indexOf(o.id)+1).padStart(2,'0')+'</i><span>'+o.text+'<small>'+(reach(o.id)?endingTitle(o.id):'未读　·　暗潮')+'</small></span>'+(lib.answers.includes('detour.'+o.id)?ic('check'):''),'side-current')).join('')+'</div>'+
 '<p>点选后进入对应的结局。想回来，点「重做选择」。</p></section>'
}
