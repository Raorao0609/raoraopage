const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],game=$('#game'),main=$('main'),dlg=$('dialog')
const legacyOrders=[
 ['今天想吃<b>草莓奶油蛋糕</b>！','请放上 <b>3 颗草莓</b>，再挤点奶油吧。',0,3,0,0],
 ['要给好朋友过生日啦！','她想要 <b>4 颗蓝莓</b> 和<b>草莓奶油</b>。',1,4,1,1],
 ['今天要和姐姐去野餐。','请做一份有 <b>3 朵小花</b> 的<b>抹茶奶油</b>蛋糕。',2,3,3,2],
 ['想给妈妈一个小惊喜！','请放 <b>2 颗爱心</b>，再挤点<b>巧克力奶油</b>。',4,2,2,0],
 ['晚上要开睡衣派对啦！','我想要 <b>5 颗樱桃</b> 和<b>香芋奶油</b>。',7,5,4,1],
 ['今天是我的下午茶时间。','请用 <b>4 块曲奇</b> 配<b>原味奶油</b>。',6,4,0,2],
 ['想带个蛋糕去公园。','请放 <b>3 颗樱桃</b>，配上<b>抹茶奶油</b>。',7,3,3,2],
 ['今天是我的第一场钢琴演出！','想要 <b>3 颗爱心</b>，配上<b>香芋奶油</b>。',4,3,4,1]]
const colors=['原味','草莓','巧克力','抹茶','香芋'],ribbons=['樱花粉','天空蓝','薄荷绿','藤花紫','莓果红'],wrap=['#fa7795','#89bde6','#7bc9a4','#b291ea','#d52348']
const fresh=(free=false)=>({page:free?3:1,add:[],mix:0,pour:0,bake:0,free,design:[],box:0,guide:1})
const key='ichigo.biyori.v1',copy=o=>JSON.parse(JSON.stringify(o))
let db={n:0,money:0,mute:false,book:[],s:null,extras:[]},unavailable=false
try{let data=JSON.parse(localStorage.getItem(key));if(data?.book&&data.extras)db=data}catch{unavailable=true}
let s=db.s,tool=s?.tool??'star',color=s?.color??0,sz=s?.sz??105,sel=-1,past=[],future=[],whisk={x:285,y:325},gesture=null,anim=0,toastTimer,ac,failed=false
const historyKey=key+'.undo'
try{let h=JSON.parse(sessionStorage.getItem(historyKey));if(s&&h&&h.rev===s.rev){past=h.past;future=h.future}}catch{}
// A stable daily mix of simple, mixed and deluxe orders.
// All mandatory toppings in new orders are initially unlocked.
const recipeDeck=[
 [
  [[[0,3]],null], [[[1,4]],1], [[[2,3]],3], [[[4,2]],2],
  [[[7,4]],4], [[[3,3]],0], [[[0,4]],1], [[[1,3]],null]
 ],[
  [[[0,3],[1,2]],0], [[[7,3],[4,2]],1], [[[2,3],[3,2]],3],
  [[[0,2],[4,3]],4], [[[1,3],[2,2]],4], [[[7,3],[3,2]],2],
  [[[0,3],[2,2]],1], [[[1,4],[4,1]],0]
 ],[
  [[[0,3],[1,3],[2,2]],1], [[[7,3],[4,2],[3,2]],2],
  [[[0,2],[2,3],[3,2]],0], [[[1,3],[7,3],[4,1]],4],
  [[[0,3],[4,2],[2,2]],1], [[[1,3],[2,3],[3,2]],3],
  [[[7,2],[0,3],[2,2]],0], [[[1,3],[4,2],[3,2]],4]
 ]
]
const difficultyNames=[['简单订单','Simple order'],['搭配订单','Mixed order'],['精致订单','Deluxe order']]
const toppingEnglish=['strawberry','blueberry','daisy','mint sprig','heart','pearl','cookie','cherry']
const toppingPlurals=['strawberries','blueberries','daisies','mint sprigs','hearts','pearls','cookies','cherries']
const units=['颗','颗','朵','片','颗','颗','块','颗']
const creamEnglish=['vanilla','strawberry','chocolate','matcha','taro']
function recipeFor(n,legacy=false){
 if(legacy){const [,,t,count,k]=legacyOrders[n%legacyOrders.length];return {toppings:[[t,count]],cream:n%legacyOrders.length===0?null:k,tier:0,bonus:0,legacy:true}}
 const day=Math.floor(n/3),slot=n%3,tier=(slot+Math.floor(day%6/2))%3
 const deck=recipeDeck[tier], [toppings,cream]=deck[day%deck.length]
 return {toppings,cream,tier,bonus:[0,8,16][tier]}
}
const order=()=>recipeFor(db.n,!!s&&!s.free&&!s.orderVersion)
const good=()=>s.bake>=60&&s.bake<=85,step=()=>s?.page||0
function orderDetails(o){
 const cn=o.toppings.map(([t,num])=>'<b>'+num+units[t]+fruits[t]+'</b>').join('、')
 const en=o.toppings.map(([t,num])=>'<b>'+num+' '+(num===1?toppingEnglish[t]:toppingPlurals[t])+'</b>').join(' · ')
 return dual(cn+' · <b>'+(o.cream===null?'任意':colors[o.cream])+'奶油</b>',en+' · <b>'+(o.cream===null?'any':creamEnglish[o.cream])+' cream</b>')
}
function bonusDetail(b){
 return b.bonus?'<span class="earnedBonus">'+dual(' · 含满单奖励 +'+b.bonus,' · Includes bonus +'+b.bonus)+'</span>':''
}
function save(){
if(s){s.rev=Date.now();s.tool=tool;s.color=color;s.sz=sz}
db.s=s
try{
 if(s?.design&&(past.length||future.length)){
 let h={rev:s.rev,past:past.slice(-14),future:future.slice(-14)}
 while(JSON.stringify(h).length>1200000){if(h.past.length>h.future.length)h.past.shift();else h.future.shift()}
 sessionStorage.setItem(historyKey,JSON.stringify(h))
 }else sessionStorage.removeItem(historyKey)
}catch{}
try{localStorage.setItem(key,JSON.stringify(db));unavailable=false}
catch{unavailable=true;if(!failed){toast('浏览器存储不可用或已满，本次进度暂未保存');failed=true}}}
function toast(t){$('#toast').textContent=t;$('#toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').className='',2500)}
function chime(a=0){if(db.mute)return;try{ac??=new AudioContext();ac.resume();(a===2?[523,659,784,1046]:a?[659,880]:[720]).forEach((freq,i)=>{let osc=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;osc.frequency.value=freq;osc.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.048,t);g.gain.exponentialRampToValueAtTime(.0001,t+.27);osc.start(t);osc.stop(t+.29)})}catch{}}
function btn(id,txt,cls='',disabled=false,extra=''){return '<button type="button" data-id="'+id+'" class="'+cls+'" '+(disabled?'disabled ':'')+extra+'>'+txt+'</button>'}
function ib(id,n,label){return btn(id,icon(n),'circle',false,'aria-label="'+label+'" title="'+label+'"')}
function head(){
$('header').innerHTML=(outside?portfolioLink():'<div class="brand">'+icon('berry')+'<div><strong>莓日洋菓子店</strong><small>いちご日和</small></div></div>')+'<div class="hud"><div class="stats"><span class="inline day">'+icon('day')+'第 '+(1+Math.floor(db.n/3))+' 天</span><i></i>'+btn('store',icon('coin')+db.money+dual('商店','Shop'),'coinBtn')+'</div>'+ (outside?'':ib('home','home',s?'返回店外，保留进度':'返回店外'))+languageButton()+ib('album','book','甜品手账')+musicButton()+ib('sound',db.mute?'mute':'sound',db.mute?'开启音效':'关闭音效')+'</div>'}
function sample(){
 const o=order(),a=[],pieces=[]
 for(let i=0;i<15;i++){let t=i*TAU/15;a.push({p:[[300+Math.sin(t)*168,292+Math.cos(t)*168,1.17,t]],color:o.cream??0,star:true})}
 // Alternate topping types around the center instead of stacking groups.
 const left=o.toppings.map(([t,n])=>({t,n}))
 while(left.some(x=>x.n>0))for(const x of left)if(x.n>0){pieces.push(x.t);x.n--}
 const radius=pieces.length>5?100:pieces.length>3?84:64
 const size=pieces.length>6?.84:pieces.length>4?1:1.3
 pieces.forEach((id,i)=>{let t=i*TAU/pieces.length;a.push({x:300+Math.sin(t)*radius,y:292-Math.cos(t)*radius,a:.22*Math.sin(t),t:id,s:size})})
 drawTo($('.sample canvas'),c=>cake(c,a,-1,kindOfOrder()))}
function shop(){counterView()}
function requirements(){
 const o=order(),progress=o.toppings.map(([t,n])=>({t,n,count:s.design.filter(x=>x.t===t).length}))
 const has=s.design.some(x=>x.p?.length&&(o.cream===null||x.color===o.cream))
 return [progress.every(p=>p.count>=p.n),has,good(),progress,o]
}
function checklist(){
 const el=$('.order');if(!el)return
 if(s.free){el.innerHTML=icon('heart').replace('#fff6e5','#fa8497')+nameOf(s.kind||0)+dual(' · 自由创作',' · Free play');return}
 const [fruitOK,creamOK,baked,progress,o]=requirements()
 const cream=o.cream
 el.innerHTML=progress.map(({t,n,count})=>'<b class="'+(count>=n?'pass':'')+'">'+dual(fruits[t]+' '+count+'/'+n,toppingEnglish[t]+' '+count+'/'+n)+'</b>').join('')+
 '<b class="'+(creamOK?'pass':'')+'">'+dual((cream===null?'任意':colors[cream])+'奶油',(cream===null?'Any':creamEnglish[cream])+' cream')+'</b><b class="'+(baked?'pass':'')+'">'+dual(baked?'火候刚好':s.bake>85?'偏久':'偏早',baked?'Perfect bake':s.bake>85?'Overdone':'Underdone')+'</b>'
}
function resetTools(){sel=-1;past=[];future=[];tool='star';color=0;sz=105}
function start(free,kind=kindOfOrder(),full=false){
 s=fresh(free);s.orderVersion=2;s.kind=kind;s.full=full;s.prep=[]
 if(full)s.page=1
 if(kind)s.pour=100
 resetTools();render()
}
function render(skipGuest=false){
window.scrollTo(0,0)
cancelAnimationFrame(anim);gesture=null
outside=false;game.className=s?'':'shop';head();save()
if(!s){if(!skipGuest)shop();else main.innerHTML='';return}
surface=surfaceFor(s.kind||0)
let quick=s.free&&!s.full
let stages=quick?['装饰','包装']:s.kind?[...recipes[s.kind].slice(0,2).map(tr),'装饰','包装']:['拌面糊','烘烤','装饰','包装']
main.innerHTML='<div class="work"><div class="board"><nav>'+stages.map((n,i)=>{let j=i+(quick?3:1);return '<span class="'+(j<step()?'done':j===step()?'active':'')+'">'+(j<step()?'✓ ':'')+n+'</span>'}).join('')+'</nav><canvas id="stage" width="1080" height="1080" aria-label="甜品操作台"></canvas>'+(step()>=3?'<div class="order"></div>':'')+'</div><section class="paper panel"></section></div>'
let el=$('#stage');el.onpointerdown=down;el.onpointermove=move;el.onpointerup=el.onpointercancel=el.onlostpointercapture=up;el.oncontextmenu=e=>e.preventDefault()
panel();draw()}
function draw(){
let canvas=$('#stage');if(!canvas)return
drawTo(canvas,c=>{
if(s.kind&&step()<3)stove(c)
else if(step()===1)bowl(c,s,whisk)
else if(step()===2)pan(c,s)
if(step()===3){cake(c,s.design,sel);guideDraw(c)}
if(step()===4){
c.save();shadow(c,12,11);c.beginPath();c.roundRect(25,26,550,550,32);paint(c,'#fffaf7','#bf7967',3);c.restore()
c.beginPath();c.roundRect(42,43,516,516,27);paint(c,'#fff0e7',wrap[s.box],10)
at(c,30,31,0,.9,()=>cake(c,s.design))
at(c,487,100,.48,1.1,()=>{let col=wrap[s.box];shadow(c,4,4)
path(c,'M0 2L-47 68 -20 61 -9 78 5 13 24 77 34 55 55 57 4 -3Z',col,'#a96b68',2)
path(c,'M0 0Q-68 -70 -64 -10Q-75 45 0 4Q64 45 68 -10Q65 -66 0 0Z',col,'#a96b68',2);disc(c,0,0,15,col,'#ad6d69',2);path(c,'M-47 -23L-18 -8M20 -5L46 -19',null,'#fff9',5)})
}});checklist()}
function title(n,t,p){return '<h2>'+icon(n)+t+'</h2><p>'+p+'</p>'}
function meter(n,v,zone=false){return '<div class="label">'+n+'<b id="pct">'+Math.floor(v)+'%</b></div><div class="meter"><i style="width:'+v+'%"></i>'+(zone?'<em style="left:60%;width:25%"></em>':'')+'</div>'}
function bar(str){return '<div class="bar">'+str+'</div>'}
function panel(){
let html='',scroll=$('.grid')?.scrollLeft||0
if(s.kind&&step()<3)html=cookPanel()
else if(step()===1){
let full=s.add.length===4
html=title('cake','调制蛋糕糊',full?(s.mix===100?'面糊变得细腻了，可以倒入烤模啦。':'按住碗内，绕着碗心画 3 圈。打蛋器会跟着你走。'):'点选下方的四种食材，把它们加入搅拌碗。')
+'<div class="grid">'+['面粉','鸡蛋','牛奶','砂糖'].map((n,i)=>btn('add'+i,icon(['flour','egg','milk','sugar'][i])+(s.add.includes(i)?'✓ ':'')+n,s.add.includes(i)?'selected':'',false,'aria-pressed="'+s.add.includes(i)+'"')).join('')+'</div>'
+meter('搅拌进度',s.mix)+bar(btn('assist','帮我搅拌','',!full||s.mix===100)+btn('next','去烘烤','primary',s.mix<100))
}
if(!s.kind&&step()===2){
let ready=s.pour===100,done=s.bake>0
html=title('cake',!ready?'倒入烤模':!done?'烤出金黄蛋糕胚':good()?'烤得刚刚好！':s.bake>85?'烤得有点久啦':'出炉得有点早',!ready?'按住下方按钮倒面糊，松手暂停。倒满就会停。':!done?'点一下开始烤，进度进入绿色区域时，再点一次出炉。':good()?'蛋糕胚松软又香甜，已经帮你抹好打底奶油。':'可以免费重烤这一炉，也可以保留当前火候继续装饰。')
+meter(ready?'烘烤进度':'模具容量',ready?s.bake:s.pour,ready)
+bar(!ready?btn('pour','按住倒面糊','primary hold'):!done?btn('oven','开始烘烤','primary'):btn('retry','重新烤')+btn('next','去装饰','primary'))
}
if(step()===3){
let item=s.design[sel],piping=['star','round'].includes(tool),edit=tool==='edit'
html=title('bag','奶油与装饰',item?dual('拖动装饰换位置，拖粉色按钮旋转，绿色按钮缩放。','Drag the topping to move it. Drag pink to rotate or green to resize.'):piping?(s.guide?'沿虚线拖动，奶油会自动对齐。松手后可以接着挤。':'点一下挤一朵，按住拖动连续裱花。'):edit?'点选水果或小装饰，就能移动、旋转或删除。':'轻点甜品放置装饰，按住可以拖动。')
+'<div class="choice">'+btn('star','星形花嘴',tool==='star'?'selected':'')+btn('round','圆形花嘴',tool==='round'?'selected':'')+btn('edit','移动装饰',edit?'selected':'')+'</div>'
if(piping)html+=guideUI()+'<div class="swatch">'+shades.map((a,i)=>btn('color'+i,'',i===color?'selected':'',false,'style="background:'+a[0]+'" aria-label="'+colors[i]+'奶油" title="'+colors[i]+'奶油"')).join('')+'</div>'
html+='<div class="label">'+(item?fruits[item.t]+'大小':piping?colors[color]+' · 花嘴大小':'装饰大小')+'<b id="sizeText">'+(item?Math.round(item.s*100):sz)+'%</b></div><input id="size" aria-label="大小" type="range" min="40" max="160" value="'+(item?item.s*100:sz)+'">'
if(item)html+='<div class="label">旋转角度<b id="angleText">'+Math.round(item.a*180/Math.PI)+'°</b></div><input type="range" id="angle" aria-label="旋转角度" min="-180" max="180" value="'+Math.round(item.a*180/Math.PI)+'">'
html+=tray()
+'<div class="tools">'+btn('undo','撤销','',!past.length)+btn('redo','重做','',!future.length)+btn('remove','删除','',!item)+btn('clear','清空','',!s.design.length)+'</div>'
+bar(btn('photo','保存图片')+btn('wrap','去包装','primary',!s.design.length))
}
if(step()===4)html=title('gift','把甜蜜装进礼盒',s.free?'挑一条喜欢的丝带，收进甜品手账吧。':'挑一条丝带，交付前还可以回去调整装饰。')
+ribbonOptions()
+(!s.free&&liveTip()?'<p class="tipNote">'+dual('交付消耗 '+s.design.filter(o=>o.t>=8).length+' 份特别食材，小费 +'+liveTip()+' 金币。','Uses '+s.design.filter(o=>o.t>=8).length+' special pieces on delivery. Tip +'+liveTip()+' coins.')+'</p>':'')
+bar(btn('back','继续装饰')+btn('deliver',s.free?'收进手账':'交给顾客','primary'))
$('.panel').innerHTML=html;if($('.grid'))$('.grid').scrollLeft=scroll
if(step()===2&&s.pour<100){
let b=$('[data-id=pour]');b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);pour()};b.onpointercancel=b.onpointerup=stopPour;b.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat)pour()};b.onkeyup=stopPour;b.oncontextmenu=e=>e.preventDefault()}
if(step()===3){
paintTreats(main)
if(piped())draw();for(let el of document.querySelectorAll('.panel input[type=range]')){let changing=false;el.oninput=()=>{
if(sel>=0&&!changing){checkpoint();changing=true}
let v=+el.value
if(el.id==='size'){if(sel<0)sz=v;else s.design[sel].s=v/100;$('#sizeText').textContent=v+'%'}
else{s.design[sel].a=v*Math.PI/180;$('#angleText').textContent=v+'°'}
requestEditFrame()};el.onchange=()=>{changing=false;save();$('[data-id=undo]').disabled=!past.length;$('[data-id=redo]').disabled=!future.length}}
}}
function progress(v){$('.meter i').style.width=v+'%';$('#pct').textContent=Math.floor(v)+'%';draw()}
function stopPour(){cancelAnimationFrame(anim);save()}
function pour(){
let t=performance.now()-s.pour*18
function tick(){if(step()!==2)return;s.pour=Math.min(100,(performance.now()-t)/18);progress(s.pour)
if(s.pour===100){panel();save();chime(1)}else anim=requestAnimationFrame(tick)}
tick()}
function bake(){
let b=$('[data-id=oven]')
if(b.dataset.baking){cancelAnimationFrame(anim);s.bake=Math.max(s.bake,1);panel();draw();save();chime(1);return}
b.dataset.baking='1';b.innerHTML=s.kind?tr(recipes[s.kind][5]):'现在出炉';let t=performance.now()
function tick(){if(step()!==2)return;s.bake=Math.min(100,(performance.now()-t)/68);progress(s.bake)
if(s.bake===100){panel();draw();save();chime()}else anim=requestAnimationFrame(tick)}
tick()}
function checkpoint(){past.push(copy(s.design));if(past.length>40)past.shift();future=[]}
function restore(a,b){if(!a.length)return;b.push(s.design);s.design=a.pop();sel=-1;refresh()}
function refresh(){save();draw();panel()}
function coords(e){
 const r=$('#stage').getBoundingClientRect()
 let x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*600/r.height
 if(step()===3){x=300+(x-300)*213/surface.r;y=292+(y-surface.y)*213/surface.h}
 return {x:Math.round(x),y:Math.round(y)}
}
function radius(p){return Math.hypot(p.x-300,p.y-292)}
function down(e){
if(gesture||e.button!==0||![1,3].includes(step()))return
let p=coords(e)
if(step()===1&&s.kind){gesture={type:'prep'};prepTouch(p,gesture)}
else if(step()===1){if(s.add.length<4){toast('先把四种食材放进碗里吧');return}if(s.mix>=100||radius(p)>226)return;whisk=p;gesture={type:'mix',p}}
else{
const q=canvasPoint(e),handle=handleAt(q),idx=hitTopping(q)
if(handle)gesture=handle
else if(idx>=0||tool==='edit'){
 sel=idx
 if(['round','star'].includes(tool))tool='edit'
 if(idx<0){refresh();return}
 let o=s.design[idx];gesture={type:'move',dx:o.x-p.x,dy:o.y-p.y,changed:false}
}else if(piped()){
 if(s.design.length>=200){toast('装饰太多了，请先撤销几笔');return}
 const index=nearestSlot(p,64)
 if(index<0){toast('沿虚线挤花，或切换「自由」随手画');return}
 gesture={type:'guide',used:usedSlots(),o:guideLayer(),i:null}
 if(gesture.used.size===slots().length){gesture=null;toast('花边已完成，换条路径或试试自由裱花');return}
 visitSlot(gesture,index)
}else{
if(radius(p)>213){toast('在甜品表面操作哦');return}
if(typeof tool==='number'&&low(tool)){showIngredient(tool);return}
if(s.design.length>=200){toast('装饰已经很丰富啦，可以先撤销几笔');return}
checkpoint()
if(typeof tool==='number'){sel=s.design.length;s.design.push({...p,t:tool,a:0,s:sz/100});gesture={type:'move',dx:0,dy:0,changed:true};chime()}
else{
sel=-1
let a=[p.x,p.y,sz/100,0],o={color,star:tool==='star',p:[a]};s.design.push(o)
gesture={type:'pipe',p,last:performance.now(),o}
function hold(){
let g=gesture;if(g?.type!=='pipe')return
let a=g.o.p.at(-1),dt=performance.now()-g.last
if(dt>100&&dt<990){a[2]=Math.round((1+Math.min(.6,(dt-100)/1250))*sz)/100;a[3]=Math.round(dt/20)*.01;draw()}
anim=requestAnimationFrame(hold)}
hold()
}
}}
gesture.id=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);draw()
}
function move(e){
let g=gesture
if(!g){
 if(step()===3&&e.pointerType==='mouse'){
   const q=canvasPoint(e),h=handleAt(q)
   e.currentTarget.style.cursor=h?(h.type==='rotate'?'grab':'nwse-resize'):hitTopping(q)>=0?'move':'crosshair'
 }
 return
}
if(e.pointerId!==g.id)return
if(g.type==='rotate'||g.type==='resize')return transformItem(g,canvasPoint(e))
let p=coords(e)
if(g.type==='prep')return prepTouch(p,g)
if(g.type==='guide'){
 const index=nearestSlot(p,87)
 if(index>=0&&index!==g.i){visitSlot(g,index);draw()}
 return
}
if(g.type==='mix'){
if(radius(p)>218){g.p=null;return}
if(g.p&&radius(p)>30&&radius(g.p)>30){
let a=Math.atan2(p.y-300,p.x-300)-Math.atan2(g.p.y-300,g.p.x-300)
s.mix=clamp(s.mix+Math.min(.55,Math.abs(Math.atan2(Math.sin(a),Math.cos(a))))*100/(TAU*3),0,100)
if(s.mix>=99.5){s.mix=100;gesture=null;panel();chime(1);save()}}
whisk=p;g.p=p;progress(s.mix);return}
if(g.type==='move'){
let o=s.design[sel],x=p.x+g.dx,y=p.y+g.dy,r=Math.max(1,Math.hypot(x-300,y-292)/208)
if(!g.changed){checkpoint();g.changed=true}
o.x=Math.round(300+(x-300)/r);o.y=Math.round(292+(y-292)/r)
return requestEditFrame()
}else if(g.type==='pipe'){
if(radius(p)>213){g.p=null;return}
let list=g.o.p;if(list.length>=500)return
let dx=p.x-(g.p?.x??p.x),dy=p.y-(g.p?.y??p.y),dist=Math.hypot(dx,dy)
let unit=(tool==='star'?14:5)*sz/100
if(g.p&&dist<unit)return
let speed=dist/Math.max(1,performance.now()-g.last)
let n=Math.max(1,Math.floor(dist/unit)),size=Math.round(sz*(1-.18*Math.min(speed/2,1)))/100
for(let i=1;i<=n;i++)list.push([Math.round(p.x-dx*(1-i/n)),Math.round(p.y-dy*(1-i/n)),size,tool==='star'?(list.length%9)*.09:0])
g.p=p;g.last=performance.now()
}
draw()}
function up(e){if(!gesture||gesture.id!==e.pointerId)return;gesture=null;cancelAnimationFrame(anim);refresh()}
let action=null
function modal(name,content,yes=null,fn=null){
action=fn
dlg.innerHTML='<div class="modalHead"><h2>'+name+'</h2>'+ib('close','x','关闭')+'</div>'+content+(yes?bar(btn('close','取消')+btn('confirm',yes,'primary')):'')
if(!dlg.open)dlg.showModal()}
function album(){
modal('甜品手账','<p>第 '+(Math.floor(db.n/3)+1)+' 天 · 已完成 '+db.n+' 单 · '+db.money+' 枚金币<br>最近的 12 份甜品会留在这台设备上。'+(unavailable?'当前浏览器无法保存进度。':'')+'</p>'+(db.book.length?'<div class="album">'+db.book.map((b,i)=>btn('view'+i,'<canvas width="320" height="320"></canvas>'+b.name+'<br>'+nameOf(b.kind||0))).join('')+'</div>':'<p>手账还是空的。把甜品装进礼盒，就能留下第一张照片啦。</p>'))
$$('.album canvas').forEach((el,i)=>drawTo(el,c=>cake(c,db.book[i].design,-1,db.book[i].kind||0)))}
function photo(d,k=s?.kind||0){
let canvas=document.createElement('canvas');canvas.width=canvas.height=1440
drawTo(canvas,c=>cake(c,d,-1,k))
let a=document.createElement('a');a.href=canvas.toDataURL();a.download=(english?'Ichigo-Biyori-':'莓日洋菓子店-')+Date.now()+'.png';a.click()}
function detail(i){
let b=db.book[i]
modal(nameOf(b.kind||0),'<canvas class="photo" width="720" height="720"></canvas><p>'+b.text+tipDetail(b)+bonusDetail(b)+' · '+ribbons[b.box]+'礼盒</p>'+bar(btn('album','返回手账')+btn('save'+i,'保存图片','primary')))
drawTo($('.photo'),c=>cake(c,b.design,-1,b.kind||0))}
function finish(){
const tip=liveTip()
if(!settlePantry()){toast(plateLabel('请先补货','Please restock first.'));return}
let [fruitOK,creamOK,baked,progress,o]=requirements(),stars=Number(fruitOK)+Number(creamOK)+Number(baked)
const bonus=!s.free&&stars===3?o.bonus:0,earn=15+stars*10+tip+bonus
let free=s.free,day=Math.floor(db.n/3)+1
let name=free?'自由创作':'第 '+day+' 天 · 第 '+(db.n%3+1)+' 单'
let text=free?'我的创作':('★'.repeat(stars)+'☆'.repeat(3-stars)+' · 收入 '+earn+' 金币')
db.book.unshift({name,text,tip,bonus,kind:s.kind||0,box:s.box,design:s.design});db.book.length=Math.min(12,db.book.length)
if(!free){db.money+=earn;db.n++;restock()}
s=null;resetTools();render(true);chime(2)
if(!free){farewell(fruitOK,creamOK,baked);return}
modal('收好这一份甜蜜啦','<canvas class="photo" width="720" height="720"></canvas><p>可以在甜品手账里回看或保存图片。</p>'+bar(btn('save0','保存图片')+btn('close','回到柜台','primary')))
drawTo($('.photo'),c=>cake(c,db.book[0].design,-1,db.book[0].kind||0))
dlg.addEventListener('close',()=>render(),{once:true})}
function choose(v){tool=v;sel=-1;panel();draw();save()}
function click(id){
if(gesture||entering)return
if(id==='music'){toggleMusic();return}
if(['enter','play','accept','free','discard'].includes(id))startMusic()
if(id==='language'){switchLanguage();return}
if(id==='nextGuest'){render();return}
if(id==='sound'){db.mute=!db.mute;head();save();if(!db.mute)chime(1);toast(db.mute?'音效已关闭':'音效已开启');return}
if(id!=='deliver'&&id!=='pour')chime()
if(id==='close'){dlg.close();return}
if(id==='confirm'){dlg.close();action?.();return}
if(id==='store')return storeFront()
if(id.startsWith('market'))return storeFront(+id.slice(6))
if(id==='supply')return storeFront(1)
if(id.startsWith('buy'))return purchase(catalogue[+id.slice(3)])
if(id==='album')return album()
if(id.startsWith('view'))return detail(+id.slice(4))
if(id.startsWith('save'))return photo(db.book[+id.slice(4)].design,db.book[+id.slice(4)].kind||0)
if(id==='play'||id==='free'||id==='quick')return freeMenu()
if(id==='scratch')return freeMenu(true)
if(id.startsWith('make'))return freePick(+id.at(-1))
if(outside){
 if(id==='discard')return modal('重新开店？','<p>本次未完成的甜品会清空。金币和已收录的作品不受影响。</p>','重新开店',()=>{s=null;resetTools();enterShop(false)})
 if(id==='enter')enterShop(false)
 return
}
if(id==='home'){cancelAnimationFrame(anim);save();welcome();return}
if(id==='accept'){start(false);return}
if(id==='helpPrep')return autoPrep()
if(!s)return
if(id.startsWith('route')){s.guide=Number(id.at(-1));sel=-1;refresh();return}
if(id==='complete')return completeGuide()
if(id.startsWith('add')){
let n=+id.at(-1)
if(s.add.includes(n)){if(s.mix>0){toast('已经开始搅拌啦，食材不能取出哦');return}s.add=s.add.filter(i=>i!==n)}else s.add.push(n)
refresh();return}
if(id==='assist'){s.mix=100;refresh();return}
if(id==='next'){s.page++;render();return}
if(id==='oven'){bake();return}
if(id==='retry'){s.bake=0;refresh();return}
if(['star','round','edit'].includes(id))return choose(id)
if(id.startsWith('color')){color=+id.at(-1);choose(tool);return}
if(id.startsWith('tray')){
 s.tray=Number(id.at(-1))
 if(typeof tool==='number')tool='edit'
 sel=-1;refresh()
 if($('.grid'))$('.grid').scrollLeft=0
 return
}
if(id.startsWith('fruit')){
let n=+id.slice(5)
if(low(n))return showIngredient(n)
if([5,6].includes(n)&&!s.free&&!db.extras.includes(n))return purchase(stock.find(a=>a.id===n),true)
return choose(n)}
if(id==='undo')return restore(past,future)
if(id==='redo')return restore(future,past)
if(id==='remove'&&sel>=0){checkpoint();s.design.splice(sel,1);sel=-1;refresh();return}
if(id==='clear'){checkpoint();s.design=[];sel=-1;refresh();return}
if(id==='photo')return photo(s.design)
if(id==='wrap'){sel=-1;s.page=4;render();return}
if(id.startsWith('box')){
 const n=+id.at(-1),item=stock.find(a=>a.id==='r'+n)
 if(item&&!s.free&&!db.extras.includes(item.id))return purchase(item,true)
 s.box=n;refresh();return}
if(id==='back'){s.page=3;render();return}
if(id==='deliver'){
let [a,b]=requirements()
if(!s.free&&(!a||!b))return modal('还差一点点','<p>有些点单要求还没满足，可以回去继续装饰。现在交付会少得一些金币。</p>','仍然交付',finish)
finish()}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-id]');if(b&&!b.disabled)click(b.dataset.id)})
document.addEventListener('keydown',e=>{if(!outside&&step()===3&&!dlg.open&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();click(e.shiftKey?'redo':'undo')}})
window.addEventListener('pagehide',()=>{if(gesture)save()})
marketSetup()
welcome()
syncLanguage()
