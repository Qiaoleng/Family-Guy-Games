from pathlib import Path
import base64,re
from html import escape
out=Path('发行_3.0')
def capture(key,label,cl='',hidden=False):
    data=base64.b64encode(Path('导览图',key+'.jpg').read_bytes()).decode('ascii')
    return f'<button class="frame {cl}" type="button" aria-label="放大查看{escape(label)}" {"hidden" if hidden else ""}><img src="data:image/jpeg;base64,{data}" alt="{escape(label)}" loading="lazy" decoding="async"></button>'
def gallery(key,items,device,index=0):
    btns=''.join(f'<button class="pick" type="button" aria-pressed="{str(i==index).lower()}" data-pos="{i}">{escape(item[0])}</button>' for i,item in enumerate(items))
    shots=''.join(capture(item[1],item[0],device,i!=index) for i,item in enumerate(items))
    notes=''.join(f'<p class="note" {"hidden" if i!=index else ""}>{escape(item[2])}</p>' for i,item in enumerate(items))
    return f'<div class="demo {device}" id="{key}"><div class="choices">{btns}</div><div class="reel">{shots}</div><div class="notes" aria-live="polite">{notes}</div></div>'
page="""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>水位 · 回水巷试玩导览</title>
<style>
:root{--paper:#f7f4eb;--ink:#112f35;--mute:#466464;--accent:#9b4f29;--mark:#155559;--hair:#cfcec1;--serif:"Songti SC","STSong","Noto Serif CJK SC",serif;--sans:"PingFang SC","Microsoft YaHei",sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--paper);color:var(--ink);font:17px/1.85 var(--sans);-webkit-text-size-adjust:100%}
body{margin:0}a{color:inherit;text-decoration-thickness:1px;text-underline-offset:.28em}button{font:inherit;color:inherit;border:0;padding:0;background:none;cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #d5954b;outline-offset:4px}h1,h2,p,figure{margin:0}h1,h2{font-family:var(--serif);font-weight:600;letter-spacing:.04em;line-height:1.34;text-wrap:balance}
a,button{-webkit-tap-highlight-color:transparent}[hidden]{display:none!important}
.wrap{max-width:1272px;margin:auto;padding:0 54px}
header,nav,.rail,.row,.buttons,footer .wrap,.action{display:flex;align-items:center;gap:20px}
header{padding:26px 0;border-bottom:1px solid #c4d7d235;justify-content:space-between}
nav{font-size:.88rem;gap:clamp(14px,2vw,30px);color:#dfe8e6}
nav a,.action{text-decoration:none}nav a:hover,.quiet:hover{color:#f9cf94}
.brand{font:600 24px/1.4 var(--serif);letter-spacing:.25em;color:#ffe8bf}
.brand span{letter-spacing:.16em;font:500 13px var(--sans);color:#e4d9bd;margin-left:16px}
.hero,footer{background:#0d2b33;color:#fff4d8}
.intro{display:grid;grid-template-columns:.86fr 1.44fr;align-items:center;gap:48px;padding:62px 0 74px}
h1{font-size:clamp(38px,3.8vw,61px);line-height:1.32;margin:.22em 0 .45em}
h2{font-size:clamp(31px,3.1vw,45px);margin:.19em 0 .51em}
.intro p{font:400 clamp(16px,1.28vw,19px)/1.82 var(--sans);color:#c1d6d4}
.label{color:var(--accent);font-size:.81rem;font-weight:600;letter-spacing:.16em}
.hero .label{color:#efbf8d}.buttons{margin-top:1.56em;flex-wrap:wrap;gap:22px}
.action{background:#f8dcaa;color:var(--ink);border-radius:6px;padding:12px 20px;font-weight:600;gap:30px;justify-content:center;min-height:48px}
.action span{font-family:var(--sans);font-weight:400;font-size:19px}.action:hover{background:#ffecc8}
.quiet{font-size:.85rem;color:#efdfbc}
.frame{display:block;width:100%;position:relative;border-radius:8px;overflow:hidden;box-shadow:0 14px 38px -18px #031b264e;cursor:zoom-in}
.frame img{display:block;width:100%;height:auto;object-fit:contain}.frame:hover:after{position:absolute;inset:auto 10px 10px auto;content:"放大";font:13px var(--sans);color:white;background:#143338dd;border-radius:5px;padding:6px 10px}
.hero .frame{outline:1px solid #fbe5b727;box-shadow:0 25px 43px -18px #071a22a3}
.rail{justify-content:space-between;margin-top:-1px;padding:17px 0;border-block:1px solid #d6d6cb;color:var(--mute);font-size:14px;flex-wrap:wrap;gap:6px}
.rail strong{font:600 24px/1.34 Georgia,serif;color:var(--ink);margin-right:7px;font-variant-numeric:tabular-nums}
.row{justify-content:space-between;gap:6%;padding:62px 0;border-bottom:1px solid var(--hair)}
.row>.copy{flex:.87;min-width:0}.copy p{color:#375256;margin-bottom:.8em}.copy strong,.note strong{color:var(--ink)}
.row>.demo,.row>.frame,.row>.tableShots{flex:1.3;min-width:0}.row.flip{flex-direction:row-reverse}
.row>.demo.phone{flex:.95;display:grid;align-items:center;grid-template-columns:.74fr 1fr;column-gap:20px}
.demo.phone .choices{grid-area:1/1}.demo.phone .notes{grid-area:2/1;align-self:start}.demo.phone .reel{grid-area:1/2/3/3}
.frame.phone{border-radius:16px;box-shadow:0 12px 32px -10px #01232a44}
.choices{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:15px}.pick{border-radius:6px;border:1px solid #b6c2b9;text-align:left;font-size:15px;line-height:1.45;padding:8px 12px;color:#294e4f}
.pick[aria-pressed="true"]{color:#fff9e5;background:var(--mark);border-color:var(--mark)}
.pick:hover{box-shadow:inset 0 0 0 1px #b6c2b9}
.phone .choices{flex-direction:column;align-self:end;gap:7px;margin-bottom:4px}
.note,figcaption{font-size:15px;line-height:1.7;color:var(--mute);margin-top:16px}
.notes{min-height:3.2em}.example{padding:3px 0 3px 18px;border-left:2px solid #bc7850;font:18px/1.7 var(--serif)}
.example small{font:14px var(--sans);color:var(--accent);display:block;margin:2px 0 6px}
.tableShots{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.tableShots figure{max-width:278px}
ol{padding-left:1.45em;color:#375256;margin:0}li+li{margin-top:.75em}li::marker{color:var(--accent);font-family:Georgia,serif;font-weight:bold}
h3{margin:0 0 .45em;font:600 23px/1.4 var(--serif)}.rules{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5%;padding:42px 0}
.rules p{font-size:16px;color:#456061}
footer .wrap{padding-top:32px;padding-bottom:36px;justify-content:space-between}
footer p{font-size:14px;color:#c0d5d3;max-width:730px}footer a{flex:none}
dialog{border:0;background:none;padding:0;max-width:97vw;max-height:97dvh;overflow:visible}
dialog::backdrop{background:#031d23e8}dialog img{max-width:94vw;max-height:87vh;border-radius:6px;display:block;margin:auto}
dialog button{font-size:15px;color:var(--ink);background:#fff6de;padding:7px 21px;display:block;margin:8px auto 0;border-radius:6px}
@media(max-width:990px){.wrap{padding-inline:32px}.intro{gap:28px;grid-template-columns:1fr 1.24fr}.row{gap:5%}.pick{font-size:14px;padding:8px}.row>.demo.phone{grid-template-columns:.98fr 1fr;column-gap:12px}.buttons{gap:15px}.row>.copy{flex:1}.row>.demo.phone{flex:1.08}.row>.tableShots{gap:12px}.rail strong{font-size:20px}}
@media(max-width:760px){html{font-size:16px}.wrap{padding-inline:21px}nav{font-size:13px;gap:12px}header{padding:17px 0;gap:4px}.brand{font-size:21px}.brand span,nav a:last-child{display:none}.intro,.row,.row.flip,footer .wrap{display:flex;flex-direction:column;align-items:stretch;gap:25px;padding-block:34px}.intro figure{order:-1}.intro{padding-top:24px}h1{font-size:34px;letter-spacing:0}h1 br{display:none}.rail{display:grid;grid-template-columns:1fr 1fr;gap:5px 8px}.rail strong{font-size:21px}.rules{grid-template-columns:1fr;gap:20px;padding:34px 0}.frame.phone{border-radius:10px}.row>.demo.phone{grid-template-columns:.85fr 1fr}.tableShots{justify-items:center}.notes{min-height:0}.row .tableShots figcaption,.note{font-size:14px}.action{padding:10px 15px;gap:16px}.buttons{margin-top:18px}.choices{gap:5px}footer a{align-self:flex-start}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style></head>"""
mainlink='<a class="action" href="水位3.0.html">打开游戏 <span>→</span></a>'
page+="""
<body><div class="hero" id="top"><div class="wrap">
<header><div class="brand">水位<span>恶搞之家　／　已读未回 3.0</span></div><nav><a href="#chat">群聊</a><a href="#week">行程</a><a href="#play">互动</a><a href="#route">分支</a><a href="玩法说明.txt">完整说明</a></nav></header>
<section class="intro"><div><div class="label">无剧透试玩导览</div>
<h1>房子要退了，<br>再吃一顿吧。</h1>
<p>你是李强。周五晚上九点半，要把两把钥匙交还房东。你想赶在那之前，补拍一张三年前没拍全的十二人合照。</p>
<div class="buttons">"""+mainlink+"""<a class="quiet" href="水位3.0_离线游戏.zip" download>保存离线包</a></div></div>
<figure>"""+capture('scandesk-title','游戏主菜单')+"""</figure>
</section></div></div>
<main class="wrap"><div class="rail"><span><strong>12</strong>位群友</span><span><strong>26</strong>组双人话题</span><span><strong>222</strong>处剧情选择</span><span><strong>18 + 10</strong>个结局</span><span><strong>12</strong>篇短篇</span></div>
<section class="row flip" id="eve"><div class="copy"><div class="label">序　／　上周五 17:52</div>
<h2>一晚上，你能答应几个人？</h2>
<p>下班前，四个人约李强。第一位想赶在小店关门前再吃一次馄饨，最后一位在等寿司打折。中间隔着一节课和一辆在码头打双闪的车。</p>
<p>点人名，可以多选，再一起回信。你能赴约，也能改口。对方能看见什么，得看谁在场，谁把话传了出去。</p></div>
"""+gallery('evepick',[
('先选想见的人','scanplus-calendar','键盘用 1 到 4 切换，回车确认。也可以都婉拒。'),
('到了约定时间','scandesk-go_ts-show','想改主意，早点告诉还在等你的人。')],'wide')+"""</section>
<section class="row" id="chat"><div class="copy"><div class="label">01　／　周六 08:03</div>
<h2>三缺一，你去吗？</h2>
<p>手机震了一下。三缺一。碳水也在。你可以接下这局，问她去不去，或者先损小程序一句。<strong>换一句话，出来接话的人也会变。</strong></p>
<p>轮到你时，点候选句就会发出去。也可以打自己的字，看看高亮的意思对不对，选准了再发。向上翻会暂停收消息，点「收完这段」能跳到需要你拿主意的地方。</p>
<p class="example"><small>忘了前情时</small>在「群里插话」问“谁给我捋一下？”<br>想查自己的承诺，就问“我上回在群里怎么说的？”</p></div>
<div class="tableShots"><figure>"""+capture('scanphone-morn','开局三种答复','phone')+"""<figcaption>群聊自动播放，到你发言才停。</figcaption></figure><figure>"""+capture('v3-e2e-typed','输入自己的内容','phone')+"""<figcaption>手打这句之后，蓝莓派先截了屏。</figcaption></figure></div></section>
<section class="row flip"><div class="copy"><div class="label">02　／　恶搞之家（12）</div>
<h2>副驾到底归谁？</h2>
<p>周六上午发完周五的聚餐邀请，进右上角的手机，选「群里插话 → 聊两人 → 副驾争夺战」。先看李强打算问什么，再把话发出去。</p>
<p>蓝莓派说“我”。蓝桥说“猫”。<strong>轮到你追问了。</strong>点旁边两种回答，看看这对兄妹分别怎么接。</p>
<p>进「谁和谁」选择他们俩，还能看到刚才的原话。也可以从关系图直接点「群里聊」。</p></div>
"""+gallery('hitch',[
('先看看问题','v3-pairs-ask','找到一组人，选话题时不会发消息。'),
('所以我坐哪儿？','v3-pairs-first','他说拿驾驶证来。第一次，他想坐下睡一会儿。'),
('派姐说了算。','v3-pairs-second','蓝莓派要占一整排，蓝桥只记得叮嘱安全带。'),
('再看关系图','v3-pairs-read','两人的这一页多了新记录。点左箭头能往回翻。')],'phone',1)+"""</section>
<section class="row" id="week"><div class="copy"><div class="label">03　／　回水巷</div>
<h2>从饭桌到牌桌</h2>
<p>开头是散席后的凌晨。时间倒回上周五，先赴夜里的约。睡一觉，才是群里约牌的周六。从小馆出来，派姐约大家过石桥去牌室。那张退租单的背面，正好够写下周五的分工。</p>
<p>点下面的时间，顺着走一遍第一天。游戏里点左上角的时间能看地图，点它底下的小字看下一件事。</p>
<p>认不清人时，按 <strong>R</strong> 打开人物页。先选头像，再点相连的人。只会显示这轮已经发生的事。</p></div>
"""+gallery('saturday',[
('11:12','scandesk-roam0','今天往哪走？亮点表示有一场偶遇，走之前还能改主意。'),
('12:16','scandesk-food-noodle-advanced-2','这回点了葱油拌面。散伙饭那锅试菜是另一回事。'),
('13:41','scandesk-M2a','小馆门口。派姐发来地点，先去牌室核对人数。'),
('15:02','scandesk-M03-lmp','春水间。派姐忙着排座位，Maggie 带来了退租协议。'),
('17:32','scandesk-M4b','回水巷二楼。牌局散了，蓝桥来送纸箱。'),
('19:06','scandesk-M4c','乔和凶鸡的家。为散伙饭试第一道菜。'),
('20:36','scandesk-M05','桥头米铺。取了水磨粉，再去上蓝桥的车。'),
('行程','scandesk-M03-trail','回看走过的街巷。点一处地点，就能找到经过这里的场景。')],'wide')+"""</section>
<section class="row flip" id="phone"><div class="copy"><div class="label">插曲　／　群里还没散</div>
<h2>刚才那顿，你还记得吗？</h2>
<p>过桥后，点「手机 → 群里插话 → 更多话题」。问两遍“我周六中午点的啥？”，碳水会把你脸上那根面也翻出来。</p>
<p>点「发消息」能发起投票、接电话、换备注，也能指定谁看你的动态。有些话撤得回来，有些已经进了别人的相册。</p>
<p>红包和电话都是游戏里的情节，钱不从钱包里走，也不会打给真人。</p></div>
"""+gallery('memory',[
('葱油拌面','rr1-memory-noodle','第一回说你撒了葱。再问，脸上那根也得结账。'),
('焦边年糕','rr1-memory-cake','薄的那半给了谁？这回蓝莓派也来插一句。'),
('叉烧烤鸭','rr1-memory-bento','叉烧少两块，鸭皮给你留下了。'),
('发消息','scanphone-M03-pocket','周六到周四都可以主动找人，留意有人在旁边。')],'phone')+"""</section>
<section class="row" id="play"><div class="copy"><div class="label">04　／　换你动手</div>
<h2>腾只手出来</h2>
<p>麻将桌上，可以真的碰了再选一张打出去。翻旧相片时先看玻璃，进厨房后别忘了锅里那片年糕。</p>
<p>六条路线各有一次第一视角的小动作。试试把蘸料推给碳水、分清蓝桥家的两只黑猫、在寿司店挑一句日语。镜片起雾了，拖动滑块再看他一眼。</p>
<p>没有时间压力时，先看画面再做决定。也可以直接点文字。导览里的截图都能点开放大。</p></div>
"""+gallery('moments',[
('牌桌','scandesk-mah','手里的牌已经摆好，接不接这张三筒，由你来决定。'),
('两只黑猫','scandesk-twins-B90','它们戴着不同颜色的项圈。蓝桥在群里提过一次。'),
('回转寿司','scandesk-wordP-P90','先选一个词试读，确认后再开口。'),
('保护位','v3-e2e-focusQ','把雾擦开，看清镜片后面是谁。'),
('旧厨房','v3-e2e-scrubL','按住锅底来回擦。也可以点「擦一下」。')],'wide',1)+"""</section>
<section class="row" id="route"><div class="copy"><div class="label">05　／　周二 23:57</div>
<h2>只有明天这半天</h2>
<p>五个人递来明天的邀请，你有半天空闲。可以去赴其中一个约，也可以留给自己。安静一点，读完每一条私信再决定。周五大家还会回到同一桌。</p>
<ol><li>点开一个人的名片，看<strong>好感、信任、欲望、受伤</strong>，也记得看李强的坦诚。想知道刚才为什么加分或扣分，就翻「选择的来路」。</li><li>想试另一个回答，在「本周记事 → 分支」点已经遇过的题。选「只看没试完」更快。</li><li>点<strong>「返回重选前」</strong>就能回去。这个位置只保留一次，再换一题前记得存档。</li></ol>
</div>
"""+gallery('line',[
('这周的变化','scandesk-M03-rel','十二人有各自的进度。每张名片里有相处提示。'),
('换个视角','scandesk-M05-ties-lmp-bq','选蓝莓派和蓝桥，翻出“哪条路这么贱”的前后。'),
('看邀约','scandesk-route','分线前自动留档。下一轮想去另一处，可以直接从这里开始。')],'wide')+"""</section>
<section class="rules">
<div><h3>最亲近的那一句</h3><p>好感至少 75，信任至少 52，欲望至少 35，受伤低于 45，李强的坦诚至少 50。达标以后，仍由你选要不要靠近。独处线只看坦诚和最后决定。碳水教母的三个结局都是告别。</p></div>
<div><h3>别漏了私信</h3><p>周六邀请发出后，在群里 @、引用或拍一拍。周四睡前回完私信，周五履约最多为每人加 3 点。平时自由聊天不刷分。朋友信任达到 35 并通关，能读到他的那一面。</p></div>
<div><h3>进度留在本机</h3><p>跨浏览器或换两种发行文件时，先从读档页导出进度。旧版存档独立保留。聊天采用本地剧情回复。备份里有你输入的文字，请自己保留。</p></div>
</section>
</main><footer><div class="wrap"><div><p>水位　／　已读未回 3.0　·　实机截图可点开查看</p><p>导览与游戏放在同一个文件夹。单文件版双击打开，压缩包请完整解压后打开「水位/index.html」。</p></div>"""+mainlink+"""</div></footer>
<dialog id="zoom"><img alt=""><button type="button">收起大图　×</button></dialog>
<script>
for(const demo of document.querySelectorAll('.demo')){
 const picks=[...demo.querySelectorAll('.pick')];
 picks.forEach((b,i)=>b.onclick=()=>{
  picks.forEach((p,j)=>p.setAttribute('aria-pressed',String(j===i)));
  for(const sel of ['.frame','.note'])demo.querySelectorAll(sel).forEach((item,j)=>item.hidden=i!==j)
 })
}
const viewer=document.querySelector('#zoom');
for(const b of document.querySelectorAll('.frame'))b.onclick=()=>{
 const i=b.querySelector('img'),v=viewer.querySelector('img');
 v.src=i.src;v.alt=i.alt;viewer.showModal()
};
viewer.onclick=()=>viewer.close();
</script></body></html>"""
assert 'http:' not in page and 'https:' not in page
(out/'试玩导览.html').write_text(page)
local=page.replace('href="水位3.0.html"','href="index.html"').replace('href="水位3.0_离线游戏.zip" download>保存离线包','href="玩法说明.txt">查看说明').replace('导览与游戏放在同一个文件夹。单文件版双击打开，压缩包请完整解压后打开「水位/index.html」。','文件夹版　·　双击同目录的 index.html 即可进入游戏。移动时请连同整个「水位」文件夹一起移动。')
assert set(re.findall('href="([^"]+)"',local)) <= {'#week','#route','#play','#chat','玩法说明.txt','index.html'}
Path('检查/试玩导览.html').write_text(local)
print(len(page),'bytes including',page.count('data:image/'),'captures')
