'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const c=require('./loadcore.cjs'),paths=require('./校验/paths.json');
const select=Object.values(c.options),fill=Object.fromEntries(select.map(o=>[o.key,o.opts[0].id]));
const {rememberedTopics:topics,historyMatch,heardBefore}=vm.runInNewContext(fs.readFileSync('水位/aftertalk.js','utf8')+'\n;({rememberedTopics,historyMatch,heardBefore})',{options:c.options});
const natural=(v={},root='M00',extra={})=>c.playthrough({...c.fresh(root),...extra,v:{plus:'n',seed:'278',...fill,detour:'keep',...v}});
const all=(arr,k)=>arr.filter(x=>x.ch.id===k);
const says=arr=>arr.map(x=>x.txt||'').join('\n'),pics=arr=>new Set(arr.map(x=>x.bg));
const toCheck={invitations:0,outcomes:0,saturdays:0,plates:0,critics:0,prints:0,memories:0,comments:0,hours:0,walks:0,private:0};
function only(arr,choices,chosen,key){
 const art=pics(arr);
 for(let [id,pic] of Object.entries(choices))assert.equal(art.has(pic),id===chosen,[key,chosen,pic,Array.from(art).join(',')].join(' '));
}
function followed(arr,key){let n=arr.findIndex(x=>x.key===key);assert(n>=0,key);return arr.slice(n+1)}
function clock(arr){
 const order=['上周五','周六','周日','周一','周二','周三','周四','周五','次周六'];
 let start=false,time=0,prev;
 for(let f of arr){
   if(f.ch===prev)continue;
   if(f.ch.id==='M0e')start=true;
   if(!start||f.ch.id==='M00')continue;
   if(c.allEnds.includes(f.ch.id))break;
   let [day,hm]=f.ch.time.split(' '),pos=order.indexOf(day);
   assert.notEqual(pos,-1,f.ch.time);let [h,m]=hm.split(':').map(Number);assert(h>=0&&h<24&&m>=0&&m<60);
   let minutes=pos*1440+h*60+m;
   assert(minutes>=time,prev?.id+' '+prev?.time+' -> '+f.ch.id+' '+f.ch.time);time=minutes;prev=f.ch;
   toCheck.hours++
 }
}
for(const [key,[w,map]] of Object.entries(c.rulesByKey)){
 assert(c.heroes.includes(w));assert(c.options[key]);for(const id of Object.keys(map))assert(c.options[key].opts.some(o=>o.id===id),key+'.'+id)
}
for(const [key,item] of Object.entries(topics)){
 let opts=c.options[key].opts;
 assert.deepEqual(Array.from(opts,o=>o.id).sort(),Object.keys(item[2]).sort());
 for(const {id} of opts)for(let n=0;n<2;n++){
   const z={v:{[key]:id}};assert.equal(historyMatch(item[0],z),key);
   for(let line of heardBefore(key,z,n))assert(c.ids.includes(line.slice(0,line.indexOf(' '))),key+' '+id+' '+line);
   assert(!heardBefore(key,{v:{}},n));toCheck.comments++
 }
}
assert(!historyMatch('我今天吃什么？',{v:{food:'noodle'}}));
for(const [tag,v] of Object.entries(paths)){
 const x=natural(v);assert.equal(x.at(-1).ch.id,tag);clock(x);
 for(const frame of x){
   for(let key of ['《当天目击》','《临别回信》','《周五清单》','《风向','《谎言回看》','undefined','[object Object]'])assert(!frame.txt?.includes(key),tag+' '+frame.txt);
 }
}
const people=c.invites.map(x=>x[0]);
const kinds=['no','cancel','show','ghost','lie'];
for(let each=0;each<625;each++){
 let idx=each,v={},saw=[],mask=0,missed=[];
 for(let [i,w] of people.entries()){
  const action=kinds[idx%5];idx=Math.floor(idx/5);
  if(action==='no')continue;
  v['go_'+w]=action;mask+=1<<i;
  if(action==='show')saw.push(w);if(['ghost','lie'].includes(action))missed.push(w);
 }
 v.calendar='m'+mask;toCheck.invitations++;
 for(const trace of (missed.length?['erase','vanish','private','public']:[''])){
   const p=natural({...v,trace:trace||'public'});const morning=all(p,'M01')[0];
   assert(morning);const state=morning.v;
   for(let [i,w] of people.entries()){
    assert.equal(state['go_'+w],v['go_'+w]);
    const q=all(p,'M0d'+i);assert.equal(q.length>0,!!v['go_'+w]);if(!q.length)continue;
    assert.equal(q.some(f=>f.txt?.includes('已经要迟到')),i>0&&v['go_'+people[i-1]]==='show');
   }
   const witnessed=saw.length>1,exposed=!!missed.length&&(witnessed||['erase','public'].includes(trace));
   assert.equal(state.trace,trace||undefined);
   assert.equal(state.seen_party,witnessed?'y':'n');
   assert.equal(state.found,exposed?'y':'n');
   assert.equal(!!state.repair,exposed);
   let reveal=all(p,'M0r').filter(f=>f.room==='group'&&f.who==='lmp'&&f.txt.includes('看见他，'));
   assert.equal(reveal.length,Number(witnessed));
   if(witnessed){for(let i of [saw[0],saw.at(-1)])assert(reveal[0].txt.includes(c.invites.find(o=>o[0]===i)[2]))}
   if(trace==='private')for(let w of missed)assert(all(p,'M0r').some(f=>f.room===w&&f.who==='lq'&&f.txt.includes('对不起')));
   if(trace==='public')for(const [,time,place] of c.invites)assert(all(p,'M0r').some(f=>f.room==='group'&&f.who==='lq'&&f.txt.includes(place+'，')));
   toCheck.outcomes++;
 }
}
const plates={noodle:'cg_v_noodle',cake:'cg_bowl',bento:'cg_v_bento'},words={noodle:/拌面|两撮葱/,cake:/年糕|焦边/,bento:/叉烧|烤鸭|双拼/};
for(let food of Object.keys(plates))for(let seat of ['front','rear'])for(let heat of ['gold','burn','soft','help'])for(let pickup of ['yes','no','maybe'])for(let waitcar of ['go','tell','lie'])for(let route of c.routeKeys){
 const p=natural({...paths[route+'90'],food,seat,heat,pickup,waitcar,route,detour:'keep'});
 const first=all(p,'M02');only(first,plates,food,'first meal');
 const sample=says(first);
 for(let [k,re] of Object.entries(words))assert.equal(re.test(sample),k===food,food+' '+k+' '+sample);
 assert(first.some(x=>x.room==='brunch'&&x.who==='lq'&&words[food].test(x.txt)));
 assert(all(p,'M2a').some(x=>x.ch.note.includes('集合地点')));
 assert(all(p,'M03').some(x=>x.ch.place.includes('春水间')));
 let van=all(p,'M5a').slice(all(p,'M5a').findIndex(x=>x.key==='seat')+1);
 only(van,{front:'cg_pass',rear:'cg_quiet'},seat,'seat');
 assert(all(p,'MgB').some(t=>t.bg===(seat==='front'?'bg_car_front':'bg_car_rear')));
 only(all(p,'M7p'),{soft:'cg_v_soft',burn:'cg_v_burn',gold:'cg_stove',help:'cg_v_guide'},heat,'heat');
 assert.equal(!!all(p,'M8w').length,waitcar==='lie');
 assert.equal(says(all(p,'M8b')).includes('上个客人刚好到你楼下'),pickup==='no');
 assert.equal(p.some(t=>t.ch.id===route+'01'),true);for(const other of c.routeKeys)if(route!==other)assert(!p.some(t=>t.ch.id===other+'01'));
 if(route==='T')assert(words[food].test(says(all(p,'F07')))||says(all(p,'F07')).includes('第二撮葱')&&food==='noodle');
 if(route==='B'){
   let reversed=all(p,'B01');only(reversed,{front:'cg_quiet',rear:'cg_pass'},seat,'swapped');
   let table=says(all(p,'B05'));
   assert.equal(table.includes('两分钟，步子挺快'),waitcar==='go');
   assert.equal(table.includes('听着听着'),waitcar==='tell')
 }
 assert(!says(all(p,'F04')).includes('两只碗')||waitcar==='go');
 toCheck.saturdays++
}
const listed=new Set();
for(const plan of Object.values(paths)){
 const p=natural(plan);const attend=all(p,'F05')[0].v.attend;
 if(listed.has(attend))continue;listed.add(attend);
 for(let shutter of ['sit','hold','call'])for(let prints of ['one','two','three']){
  const a=natural({...plan,shutter,prints,detour:'keep'}),shot=all(a,'F05');
  assert.equal(shot.at(-1).v.attend,attend);
  only(shot,{sit:'cg_group_core',hold:'cg_v_hold',call:'cg_group_glass'},shutter,'composer');
  only(shot,{y:'cg_group_rejoin',call:'cg_v_screen',no:'cg_v_empty'},attend,'third table');
  if(shutter==='hold'){
   assert(!/都到齐了|把我薅回去/.test(says(shot)));
   if(prints==='two')assert(says(all(a,'R01')).includes('照片翻过来'));
  }
  toCheck.prints++
 }
}
assert.equal(listed.size,3);
for(const b of ['warm','crisp','old'])for(const spice of ['one','two','zero']){
 const p=natural({...paths.L90,solofood:b,spice,detour:'keep'}),l=all(p,'L01');
 only(l,{w:'cg_v_wonton',r:'cg_v_rice'},b==='crisp'?'r':'w','solo');assert.equal(says(l).includes('锅巴'),b==='crisp');toCheck.plates++
}
for(const k of ['fish','soy','egg'])for(let stick of ['hide','stay','hello'])for(let helpP of ['hide','joke','slow']){
 let p=natural({...paths.P90,salmon:k,stick,helpP,detour:'keep'});
 only(all(p,'P03'),{hide:'cg_p_hide',stay:'cg_p_stay'},stick==='hide'?'hide':'stay','camera');
 assert(says(all(p,'F07')).includes(({fish:'拦下的那盘三文鱼',egg:'玉子烧',soy:'酱油瓶'})[k]));
 toCheck.private++
}
for(let [root,[w,angles,action]] of Object.entries(c.backStages)){
 for(let a of angles){let z=natural({angle:a},root);assert.equal(z.at(-1).type,'end');
 assert.equal(z.at(-1).v.angle,a);assert.equal(z.some(x=>x.ch.id==='H9b'),root==='H09'&&a==='lie');
 if(root==='H08')for(let [k,re] of Object.entries(words))assert.equal(re.test(says(z)),a===k);
 toCheck.memories++}
}
for(let day=0;day<7;day++)for(let land of c.districtList.concat('rest'))for(let pick of ['a','b']){
 let base={...paths.L90,...Object.fromEntries(c.recess.map((_,day)=>['roam'+day,'rest'])),['roam'+day]:land,['lane'+day+'_'+land]:pick,detour:'keep'};
 let run=natural(base),visit=all(run,'Mu'+day+land);
 if(land==='rest'){assert(!visit.length);continue}
 assert(visit.length);assert.equal(visit.find(x=>x.key==='lane'+day+'_'+land)?.answer,pick);
 const [weather,line]=c.dressSky(base,day);assert(visit.some(x=>x.txt===line),weather);
 assert.equal(run.at(-1).v['meet'+day],c.omen(base,day,land)||'none');
 toCheck.walks++
}
for(const w of c.heroes){
 let h={[w]:75,lq:50,['trust_'+w]:52,['heat_'+w]:35,['hurt_'+w]:44};
 assert.equal(c.graded(w,h),0);
 for(const [id,n] of [[w,74],['lq',49],['trust_'+w,51],['heat_'+w,34],['hurt_'+w,45]])assert.notEqual(c.graded(w,{...h,[id]:n}),0);
 assert.equal(c.graded(w,{...h,['hurt_'+w]:45}),2);
 assert.equal(c.graded(w,{...h,[w]:32}),1);
 toCheck.critics++
}
console.log('核对通过',toCheck);
fs.writeFileSync('校验/continuity.json',JSON.stringify(toCheck,null,2));
