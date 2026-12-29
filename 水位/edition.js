'use strict';
// 台词编排与存储规则。每个决定只保留原始答案，派生的见证、天气、座位、账单一律在重放时计算。
function volume(t){
 const town=travelEdition(t.replace(':M01|',()=>fridayEve()+'\n:M01|'));
 return allEchoes(channelEdition(town))
}
function liveLine(t,v,a){
 if(!t||!t.includes('《'))return t;
 return memoryWords(weatherWords(liveWords(t,v),v),v,a)
}
function compactPlan(v){
 let out={};
 for(const k in v)if(k==='plus'||k==='seed'||k==='angle'||k.startsWith('$')&&options[k.slice(1)]?.room||Object.hasOwn(options,k))out[k]=v[k];
 return out
}
function theFrame(v,a,raw){
 if(raw.key==='detour'){
   let unlocked=secretDoors(v,a);
   if(!unlocked.length)return null;
   return {...raw,opts:raw.opts.filter(o=>o.id==='keep'||unlocked.includes(o.id))}
 }
 return raw
}
function afterChoice(k,v,a){
 if(k==='detour')v.sideway=underIDs.includes(v.detour)?'y':'n';
 if(k==='calendar'||k.startsWith('go_')||k==='trace')Object.assign(v,dateFacts(v));
 if(k.startsWith('roam'))Object.assign(v,travelFacts(v));
 return v
}
function angleFor(root,angle){
 const choices=backStages[root];
 return choices&&choices[1].includes(angle)?angle:choices?.[1]?.[0]
}
function saveSeed(x){return /^\d{1,8}$/.test(x)?String(x):'0'}
