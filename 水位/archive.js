'use strict';
// 同一批手机动作会被几十张剧照、章节和分支同时引用。磁盘只存一份；每次读取仍交给剧本重算。
// 编号只在当前存档中有效，导出的文件本身包含所有引用，不依赖本机的浏览器缓存。
const recordGroups=['cg','notes','ends','forks','possibilities'];
function archivePages(source){
 const library={...source},events=[],lookup=new Map(),memo=new WeakMap();
 function identify(x){
   if(memo.has(x))return memo.get(x);
   const token=JSON.stringify(x);let n=lookup.get(token);
   if(n===undefined){n=events.push(x)-1;lookup.set(token,n)}
   memo.set(x,n);return n
 }
 for(const name of recordGroups){
   const group=library[name]={};
   for(const [key,p] of Object.entries(source[name]||{})){
     const record={...p};
     for(const field of ['signals','deals'])if(Array.isArray(p[field])){
       const links=p[field].map(identify);
       delete record[field];if(links.length)record[field+'Index']=links;
     }
     group[key]=record
   }
 }
 if(events.length){library.events=events;library.collection=1}
 return library
}
function openPages(library){
 if(!library?.collection)return library;
 if(library.collection!==1||!Array.isArray(library.events)||library.events.length>100000)throw Error('无法还原手机记录');
 let restored={...library};
 for(const name of recordGroups){
   const group=restored[name]=Object.create(null);
   for(const [key,p] of Object.entries(library[name]||{})){
     const record={...p};
     for(const field of ['signals','deals']){
       const links=p[field+'Index'];if(links===undefined)continue;
       if(!Array.isArray(links)||links.length>150)throw Error('无效的手机记录');
       record[field]=links.map(i=>{
         if(!Number.isInteger(i)||i<0||i>=library.events.length)throw Error('记录缺页');
         return library.events[i]
       });
       delete record[field+'Index']
     }
     group[key]=record
   }
 }
 delete restored.events;delete restored.collection;return restored
}
function openLibrary(){
 const value=read('lib');
 try{return openPages(value)}catch{
   storage=false;return null
 }
}
