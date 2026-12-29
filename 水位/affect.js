'use strict';
// 额外三条数值独立于好感。明确拒绝、守约、掩饰和暧昧分开算，只有一次性的剧情动作影响结果。
const bondStart={ts:[38,68,28],bq:[32,30,11],xcx:[34,28,9],qbr:[34,35,12],xj:[33,23,17]};
const axes=[['trust','信任'],['heat','欲望'],['hurt','受伤']];
const badgeOf=(w,d)=>d+'_'+w;
const within=n=>Math.min(100,Math.max(0,n));
function addBond(a,w,vector){
 if(!Object.hasOwn(bondStart,w))return;
 axes.forEach(([key],i)=>{let tag=badgeOf(w,key);a[tag]=within((a[tag]??bondStart[w][i])+(vector[i]||0))});
}
function startBond(a){for(let w in bondStart)addBond(a,w,[]);return a}
const rulesByKey={
 ringTS:['ts',{answer:[4,4,-1],speaker:[7,-1,-2],hang:[3,0,0],mute:[-5,1,5]}],
 ally:['ts',{own:[4,1,-3],deny:[-8,0,10],turn:[-3,0,4]}],
 morn:['ts',{flirt:[-2,8,2]}],reply:['ts',{direct:[5,6,-2],later:[-8,-1,9],truth:[9,-2,-2]}],
 food:['ts',{noodle:[3,3,-2],cake:[2,6,2],bento:[4,-1,-1]}],lease:['ts',{promise:[9,0,-4],ask:[1,4,1],stall:[-10,1,13]}],
 seat:['bq',{front:[3,11,-1],rear:[2,-2,3]}],pickup:['bq',{no:[6,-2,-1],yes:[5,6,0],maybe:[-4,3,5]}],
 blue:['bq',{pair:[-3,-3,6],thank:[4,0,-1]}],guard:['qbr',{fun:[1,-1,0],hand:[2,13,1],ask:[6,6,-1]}],
 light:['xj',{call:[8,1,-4],cover:[-8,1,9],both:[6,5,-2]}],copy:['xcx',{touch:[-2,14,3],send:[9,0,-2],thanks:[6,4,-2]}],
 grape:['xj',{sit:[6,5,-5],bite:[-2,16,2],save:[4,-3,0]}],look:['xj',{q:[0,0,5],d:[4,1,-3],x:[6,6,-4]}],
 waitcar:['bq',{go:[11,8,-6],tell:[9,-1,-4],lie:[-21,2,30]}],
 oldBox:['ts',{you:[-6,9,7],open:[6,3,-1],keep:[7,0,-4]}],oldCar:['bq',{night:[3,8,-3],meter:[-6,-1,8],thanks:[9,3,-5]}],
 oldWord:['xcx',{true:[7,5,-4],keep:[1,10,1],send:[-5,-4,10]}],oldLamp:['qbr',{push:[-3,9,5],honest:[9,8,-2],safe:[4,-3,0]}],
 oldGrape:['xj',{soft:[3,9,1],left:[8,3,-6],worm:[-3,2,4]}],
 bite:['ts',{bone:[3,4,0],edge:[2,8,-1],self:[6,-1,0]}],truthT:['ts',{half:[-9,2,10],her:[10,2,-7],whole:[12,-3,2]}],
 rat:['ts',{off:[-6,-2,8],play:[7,1,-4],pause:[7,2,-5]}],
 gap:['bq',{mirror:[2,7,0],money:[-7,-3,9],tool:[5,1,-1]}],bean:['bq',{touch:[2,14,-1],away:[0,-6,4],still:[6,6,-1]}],
 twins:['bq',{red:[0,1,1],blue:[6,3,-3],ask:[5,8,0]}],flowerB:['bq',{self:[4,6,-1],answer:[5,-3,-2],snide:[-7,1,9]}],
 orderB:['bq',{name:[11,8,-4],ride:[-11,-2,16],case:[3,2,0]}],key:['bq',{take:[-11,-4,15],admit:[12,9,-6],fear:[8,7,-3]}],
 wordP:['xcx',{half:[4,6,-2],apart:[1,-2,1],more:[1,8,0]}],salmon:['xcx',{soy:[1,3,1],egg:[5,2,-2],fish:[3,8,0]}],
 helpP:['xcx',{slow:[9,3,-4],hide:[-5,8,9],joke:[-5,6,5]}],stick:['xcx',{hide:[-10,5,13],stay:[8,4,-3],hello:[6,2,-2]}],
 replyP:['xcx',{wait:[13,8,-5],pal:[10,-6,0],steal:[-14,20,16]}],billP:['xcx',{joke:[2,2,1],feed:[-12,7,12],split:[9,0,-4]}],
 spot:['qbr',{ask:[6,9,-3],bare:[5,0,-2],tick:[-3,6,2]}],focusQ:['qbr',{eyes:[6,6,0],hand:[1,13,2],out:[1,-4,4]}],
 breath:['qbr',{joke:[-9,13,10],want:[7,13,0],why:[11,2,-2]}],coat:['xj',{truth:[9,2,-3],ask:[8,0,-3],secret:[-13,0,15]}],
 leak:['xj',{exit:[6,0,-1],own:[8,0,-2],mock:[-9,0,12]}],answerQ:['qbr',{lesson:[9,-4,-2],lose:[-15,1,18],true:[13,8,-5]}],
 lightX:['xj',{joke:[-4,5,6],wait:[8,3,-3],beast:[2,7,0]}],box:['xj',{blame:[-14,-3,19],mend:[9,2,-6],hold:[4,12,-3]}],
 dish:['xj',{back:[-6,1,8],talk:[10,3,-6],move:[5,5,-2]}],quietX:['xj',{tell:[6,13,-1],bit:[-9,7,13],listen:[13,4,-9]}],
 emptyX:['xj',{play:[4,5,-1],rush:[-12,9,18],company:[11,6,-5]}],
 leaseEnd:['ts',{clear:[9,-1,-5],tape:[-10,2,13],try:[2,12,7]}],lastword:['ts',{later:[-7,0,11],hungry:[7,1,-6],home:[8,6,-4]}]
};
function bondChoice(o,opt,v,a){
 let id=opt.id,k=o.key,entry=rulesByKey[k],seen=new Set();
 function hit(w,delta){if(delta){seen.add(w);addBond(a,w,delta)}}
 if(entry)hit(entry[0],entry[1][id]);
 if(k.startsWith('go_'))hit(k.slice(3),({show:[6,7,-2],cancel:[3,-2,0],lie:[-5,1,8],ghost:[-13,-1,18]})[id]);
 if(k==='trace'||k==='repair')for(let [w] of invites){
  if(!['lie','ghost'].includes(v['go_'+w]))continue;
  if(k==='trace'&&v.found==='y')hit(w,[-7,0,9]);
  hit(w,({public:[5,0,-2],private:[6,0,-4],erase:[-5,0,7],vanish:[-4,0,6],own:[7,0,-4],single:[6,0,-3],joke:[-5,1,7],mute:[-8,0,9]})[id])
 }
 if(k==='waitcar'&&v.pickup==='yes'&&id==='lie')hit('bq',[-4,0,7]);
 if(k==='light')hit('qbr',({call:[6,0,-1],cover:[-7,7,6],both:[5,3,-1]})[id]);
 if(k==='coat')hit('qbr',({truth:[7,1,-3],ask:[9,0,-3],secret:[-11,9,14]})[id]);
 if(k==='answerQ')hit('xj',({lesson:[4,0,-5],true:[6,0,6],lose:[-8,0,12]})[id]);
 if(k==='before'||k==='left')hit(id,[5,4,-2]);
 if(k==='toast'&&id!=='laugh')for(let w in bondStart)hit(w,id==='love'?[2,1,0]:[4,0,-2]);
 if(k==='leaseEnd'&&v.lease==='promise')hit('ts',id==='tape'?[-6,0,8]:[3,0,-2]);
 if(k==='replyP'&&id==='pal')a.heat_xcx=Math.min(26,a.heat_xcx);
 for(const [w,d] of opt.delta)if(heroes.includes(w)&&!seen.has(w)){
   hit(w,d<0?[-Math.ceil(-d/2),0,Math.ceil(-d*.66)]:[Math.ceil(d/3),Math.floor(d/4),0])
 }
}
const targetOf=(w,a)=>({
 closeness:a[w]||0,faith:a['trust_'+w]??55,desire:a['heat_'+w]??40,pain:a['hurt_'+w]??0
});
function relationMood(w,a){
 if(!bondStart[w])return 'own';
 const {closeness:h,faith:t,desire:d,pain:p}=targetOf(w,a);
 if(p>=45&&h>=60)return 'scar';
 if(d>=54&&(h<55||t<36))return 'spark';
 if(p>=45||t<24)return 'broken';
 if(t>=52&&(h<55||d<35))return 'safe';
 if(h>=75&&t>=52&&a.lq>=50&&d>=35)return 'open';
 if(h>=45)return 'near';
 return 'loose'
}
const moodTitles={scar:'舍不得，也会走',spark:'心跳快过承诺',safe:'放心的朋友',broken:'先止住疼',open:'可以问出口了',near:'再近一步',loose:'仍在试探',own:'自己的那顿饭'};
function gradeBond(w,a){
 if(w==='lq')return a.lq<45?2:a.lq<75?1:0;
 const mood=relationMood(w,a);
 if(mood==='open')return 0;
 if(['safe','near'].includes(mood))return 1;
 return 2
}
