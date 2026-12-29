const {chromium}=require('playwright'),path=require('path'),url=require('url'),fs=require('fs');
const paths=require('./校验/paths.json'),picks=require('./校验/choices.json');
async function launch(){
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':undefined),args:['--no-first-run','--disable-background-networking']});
 return browser
}
async function create(browser,dim='1344x756',source='水位/index.html',errors=[]){
 const [width,height]=dim.split('x').map(Number),page=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference',offline:true});
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,560))});
 page.on('requestfailed',r=>{if(r.failure().errorText!=='net::ERR_ABORTED'){errors.push(r.url().slice(-68));console.log(r.url().slice(-68))}});
 await page.goto(url.pathToFileURL(path.resolve(source)).href);
 return page
}
async function paint(page,tag,calm=true){
 let [at,menu,value,more]=tag.split('+'),[loc,route='T90']=at.split(':'),state=paths[route];
 if(loc.includes('='))state=picks[loc];
 if(!state&&paths[loc])state=paths[loc];
 return await page.evaluate(({loc,menu,value,more,route,state,calm})=>{
 pref.speed=0;pref.calm=calm;pref.cardHold=true;pref.sound=false;apply();
 if(loc==='title'){home()}
 else if(loc==='continue'){}
 else {
  let start=fresh(/^H/.test(route)?route:'M00');
  const v=state||Object.fromEntries(Object.values(options).map(o=>[o.key,o.opts[0].id]));start.v={...start.v,...v};
  let set=playthrough(start),fun=x=>x.key===loc.split('=')[0]||x.ch.id===loc||x.bg===loc||x.actors.includes(loc)||x.type===loc||x.no===+loc;
  if(loc.includes('/')){let [k,act]=loc.split('/');fun=x=>x.ch.id===k&&(x.type===act||x.who===act||x.bg===act||x.key===act)}
  let index=set.findIndex(fun);if(index<0)return 'not in trace '+loc;start.i=index;enter(start);clearTimeout(timers.step);if(menu==='advanced'){s.i+=Number(value);render(false);clearTimeout(timers.step)}
 }
 if(menu&&menu!=='advanced'){if(menu==='unlockall'){lib.cg=Object.fromEntries(albumKeys.map(k=>[k,1]));openPanel('album')}else{doAct(menu+(value?':'+value:''));if(more)doAct(more)}}
 return 'ok'
 },{loc,menu,value,more,route,state,calm})
}
async function snap(page,name,delay=190){
 await page.waitForTimeout(delay);
 await page.screenshot({path:'校验/'+name+'.jpg',quality:92})
}
module.exports={launch,create,paint,snap,paths,picks};
if(require.main===module)(async()=>{
 let browser=await launch(),q=process.argv[2]||'title M00 M01 M03 M04 M09',dim=process.argv[3]||'1344x756',prefix=process.argv[4]||'d-';
 try{let page=await create(browser,dim,process.argv[5]||'水位/index.html');
 for(let tag of q.split(' ')){
 let x=await paint(page,tag);if(x!=='ok')console.log(x);
 await snap(page,prefix+tag.replace(/[+\/=:]/g,'-'));
 }
 }finally{await browser.close()}
})().catch(e=>{console.log(e);process.exitCode=1})
