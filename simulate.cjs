const c=require('./loadcore.cjs'),fs=require('fs');
let t=398314783;
function rand(){t=(t*16807)%2147483647;return (t-1)/2147483646}
let runs={},traces={},witness={},used={},blocks={},under={},doors={},moods={},top=null;
let options=Object.values(c.options),sample=+process.argv[2]||90;
function sim(r,mode='random'){
 let state=c.fresh();
 let low=mode==='min',w=c.cast[r],choice=mode==='first'?0:null;
 let a={...state.v,seed:String(Math.floor(rand()*9999999))};for(let o of options){
 let best=o.opts.slice().sort((x,y)=>weight(y)-weight(x));
 function weight(p){return p.delta.reduce((tot,[k,n])=>tot+(k===w?4:k==='lq'?1:0)*n,0)*(low?-1:1)}
 a[o.key]=(choice!==null?o.opts[0]:mode==='random'?o.opts[Math.floor(rand()*o.opts.length)]:best[0]).id
 }
 a.route=r;a.detour='keep';if(mode==='max')a.wish='try';state.v=a;
 let p=c.playthrough(state),f=p.at(-1),dest=f.ch.id;
 if(f.type!=='end')throw Error('no ending '+dest);
 if(!traces[dest])traces[dest]=c.compactPlan(f.v);
 let j=p.find(x=>x.key==='route'),d=p.find(x=>x.key==='detour');
 if(d){
  if(!top||top.n<d.opts.length)top={n:d.opts.length,v:c.compactPlan(f.v)};
  for(const o of d.opts)if(o.id!=='keep'&&!doors[o.id]){
   const all={...a,detour:o.id};let path=c.playthrough({...state,v:all}),end=path.at(-1);
   if(end.ch.id!==o.id||end.type!=='end')throw Error(o.id);
   doors[o.id]=c.compactPlan(end.v);witness['detour='+o.id]=doors[o.id];blocks['detour='+o.id]=1;
   for(const step of path)used[step.no]=1;
  }
 }
 let mood=c.relationMood(w,f.a),kind=w+'-'+mood;if(!moods[kind])moods[kind]=c.compactPlan(f.v);
 if(mode==='random'){
 runs[dest]=(runs[dest]||0)+1;
 let key=r,w=c.cast[r],data=under[key]||={pre:0,post:0,h:0,strong:0,weak:0};
 data.pre+=j.a[w];data.post+=f.a[w];data.h+=f.a.lq;data.strong+=Number(f.a[w]>=75&&f.a.lq>=50);data.weak+=Number(f.a[w]<45)
 }else console.log(r,mode,'common',j.a[w],j.a.lq,'=>',f.a[w],f.a.lq,dest);
 for(let step of p){
  used[step.no]=(used[step.no]||0)+1;
  if(step.answer){
   let okey=step.key+'='+step.answer;blocks[okey]=1;
   if(!witness[okey])witness[okey]=c.compactPlan(f.v);
  }
 }
}
for(let r of c.routeKeys){for(let m of ['min','max'])sim(r,m);for(let i=0;i<sample;i++)sim(r)}
Object.assign(traces,doors);
console.log('secret',Object.keys(doors),'moods',Object.keys(moods),'most',top?.n);
console.log(runs,Object.fromEntries(Object.entries(under).map(([k,m])=>[k,Object.fromEntries(Object.entries(m).map(([n,s])=>[n,(s/sample).toFixed(2)]))])));
console.log('unseen',c.codes.filter(o=>o.scene[0]!=='H'&&['line','chat','choice','end'].includes(o.type)&&!used[o.no]).map(o=>[o.scene,o.no,o.raw.slice(0,27)]).slice(0,30));
console.log('untested choices',options.filter(o=>o.scene[0]!=='H').flatMap(o=>o.opts.map(opt=>o.key+'='+opt.id)).filter(x=>!blocks[x]).slice(0,18));
fs.mkdirSync('校验',{recursive:true});
fs.writeFileSync('校验/moods.json',JSON.stringify(moods));fs.writeFileSync('校验/crossing.json',JSON.stringify(top));
fs.writeFileSync('校验/paths.json',JSON.stringify(traces,null,2));fs.writeFileSync('校验/choices.json',JSON.stringify(witness,null,2));
