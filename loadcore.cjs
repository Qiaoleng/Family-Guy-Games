const fs=require('fs'),vm=require('vm');
const core=vm.runInNewContext(['data','story','deals','eve','affect','signal','channels','town','echoes','edition','script'].map(i=>fs.readFileSync('水位/'+i+'.js','utf8')).join('\n')+'\n;({codes,chapters,assets,options,initial,ids,links,cast,routeKeys,heroes,friends,allEnds,sideFor,album,labels,graded,names,condition,endKey,fresh,playthrough,valid,sceneIndex,requests,requestIDs,canPromise,safeDeals,dealPlan,axes,compactPlan,relationMood,mainEnds,underIDs,underEnd,secretDoors,backStages,dateFacts,signalList,allowSignal,approvedSignal,nearbyAt,signalAt,parseSignal,signalKey,nightStats,canChatIDs,extraRooms,starts,omen,districtList,recess,incidents,strollSky,dressSky,angleFor,rulesByKey,invites,relationMood})',{});
module.exports=core;
if(require.main===module){
let c=core,source=c.codes.filter(o=>o.type==='line'||o.type==='chat'),h=source.filter(o=>o.type==='chat'),cg=Object.keys(c.album);
console.log({beats:source.length,text:source.map(o=>o.txt).join('').length,chat:h.length,group:h.filter(o=>o.room==='group').length,choices:Object.keys(c.options).length,sends:Object.values(c.options).filter(o=>o.room).length,cgs:cg.length,scenes:Object.keys(c.chapters).length,assets:c.assets.size});
console.log('missing',[...c.assets].filter(k=>!fs.existsSync('水位/a/'+k+'.webp')));
console.log('labels',cg.filter(k=>!c.labels[k]));
for(let r of c.routeKeys){
 let state=c.fresh();
 state.v={...state.v,...Object.fromEntries(Object.values(c.options).map(o=>[o.key,o.opts[0].id])),route:r};
 let a=c.playthrough(state);
 console.log(r,a.at(-1).ch.id,a.length,a.filter(o=>o.type==='choice').length,a.filter(o=>o.room==='group').length,a.at(-1).a[c.cast[r]],a.at(-1).a.lq);
}
}
