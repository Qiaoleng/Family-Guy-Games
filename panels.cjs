const {launch,create,paint,snap,paths}=require('./look.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
const file=process.argv[2]||'水位/index.html',dims=(process.argv[3]||'1366x768 1024x768 960x720 744x900 390x844 320x568 844x390').split(' '),name=process.argv[4]||'menus';
(async()=>{
const browser=await launch(),errors=[],report={};
try{
 let p=await create(browser,dims[0],file,errors);
 await paint(p,'R01');
 await p.evaluate(()=>{pref.text=31;pref.hints=true;apply()});
 for(let dim of dims){
  const [width,height]=dim.split('x').map(Number);
  await p.setViewportSize({width,height});await p.waitForTimeout(140);
  let bugs=await p.evaluate(()=>{
   const bugs=[],choices=['menu','load','save','about','extra','settings','rel','ties','guide','check','forks','wall','tasks','trail','log','album','album:ends','album:badge','album:notes','roster','inbox','thread:group@lq','thread:bq@lq','help',...ids.concat('jp').map(x=>'person:'+x)];
   let scale=zoom,cap=stage.getBoundingClientRect();
   const dim=x=>Math.round(x/scale);
   const errors=(node,tag,reason)=>{
    let r=node.getBoundingClientRect();
    bugs.push([tag,node.tagName+'.'+node.className,reason,...[r.left-cap.left,r.top-cap.top,r.right-cap.right,r.bottom-cap.bottom].map(dim),node.scrollWidth-node.clientWidth,node.scrollHeight-node.clientHeight]);
   }
   function inspect(tag){
    const c=boxmode?box:sheet;
    for(let ele of c.querySelectorAll('.window,.paper,.wintop,.popbox,.friend,.biography,.profile,.extraitem,.savetop,.slot,.contact,.bondslot,.promise,.gallery,.taskhead,.roster,.article,.tabset,.msgopt,.wxbar,.msgs,.entry,.station-row,.poprow,.mapcard,.chips,.view-main,.guide,.checkrow,.sheet-header,.nameplate,.endtile,.thumbgrid,.traces,.extralist,.tabs,.station-preview,.menugrid,.option,.albumnav,.epilogue,.postscript,.cardinner,.logtools')){
     if(!ele.clientHeight)continue;
     let r=ele.getBoundingClientRect(),css=getComputedStyle(ele);
     const root=ele.matches('.window,.paper,.wintop,.popbox');
     if(root&&(r.left<cap.left-2||r.right>cap.right+2||r.top<cap.top-2||r.bottom>cap.bottom+2))errors(ele,tag,'outside');
     if(ele.scrollWidth>ele.clientWidth+3&&!['auto','scroll'].includes(css.overflowX))errors(ele,tag,'overflow');
     if(ele.matches('.paper')&&ele.scrollWidth>ele.clientWidth+3)errors(ele,tag,'xscroll');
    }
   }
   for(let k of choices){
    let [x,q]=k.split(':');
    if(x==='album'){gallery=q||'cg';pag=0}
    openPanel(x,q||'',true);
    inspect(k)
   }
   dismiss(false);asideStart();inspect('freechat');asideTools('pat');inspect('pat');asideTools('more');inspect('more');closePop(false);
   showPhoto('cg_t_taste');inspect('photo');closePop(false);
   return bugs.filter((v,i,a)=>a.findIndex(t=>t[0]===v[0]&&t[1]===v[1]&&t[2]===v[2])===i)
  });
  report[dim]=bugs;
  console.log(dim,bugs.length,bugs.slice(0,4).map(a=>a.slice(0,3).join(':')).join(' '));
  if(['320x568','1366x768','390x844'].includes(dim)){
   await p.evaluate(()=>openPanel('extra'));await snap(p,name+'-'+dim+'-extra',80);
   await p.evaluate(()=>{dismiss(false);openPanel('person','ts')});await snap(p,name+'-'+dim+'-ts',80);
   await p.evaluate(()=>dismiss(false))
  }
 }
 fs.writeFileSync('校验/'+name+'-layout.json',JSON.stringify({errors,report},null,2));
 assert.equal(errors.length,0)
}finally{await browser.close()}
})().catch(e=>{console.log(e);process.exitCode=1})
