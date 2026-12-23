// Material ids 0–7 and the lifetime unlocks are shared with older journals.
const ingredients=[
 ['糖霜蝴蝶结','Sugar bow','蝴蝶结',4,16],
 ['小兔白巧','Bunny chocolate','小兔',3,21],
 ['樱花软糖','Sakura jelly','樱花糖',4,20],
 ['琥珀星糖','Amber star','星糖',6,15],
 ['花朵马卡龙','Macaron','马卡龙',3,24],
 ['小熊巧克力','Bear chocolate','小熊',3,21],
 ['奇异果片','Kiwi slice','奇异果',6,12],
 ['鲜树莓','Raspberry','树莓',5,15],
 ['琉璃蝴蝶糖','Butterfly candy','蝴蝶糖',3,24]
].map(([name,en,short,pack,cost],i)=>({id:8+i,name,en,short,pack,cost}))
const dailyPool=[9,10,12,13,14,16]
const supplies=[8,11,15]
const decorItems=[
 {id:'mint',group:'cloth',name:'青提雏菊',en:'Muscat daisies',image:'mint-table',cost:90},
 {id:'lilac',group:'cloth',name:'星月刺绣',en:'Moon embroidery',image:'lilac-table',cost:150},
 {id:'pink',group:'cloth',name:'草莓粉格',en:'Pink gingham',image:'table',cost:0},
 {id:'moon',group:'theme',name:'蓝莓月夜',en:'Blueberry moon',image:'moon-house',counter:'moon-counter',cost:360},
 {id:'spring',group:'theme',name:'樱花日和',en:'Sakura spring',image:'entrance',counter:'shop',cost:0}
]
const specialImage=new Image()
const specialCrops=[
 [46,96,377,294,84,66],[473,47,298,364,70,86],[831,50,378,356,70,66],
 [52,449,356,350,55,54],[432,449,374,358,82,79],[824,460,389,345,85,75],
 [46,839,369,365,73,72],[450,837,338,365,60,65],[824,864,385,313,81,66]
]
crops.push(...specialCrops)
for(const item of ingredients){
 fruits.push(item.short)
 dict[item.short]=item.en
 dict[item.short+'大小']=item.en+' size'
}
dict['月光下的蓝莓甜品店']='Blueberry bakery in moonlight'
const dayNumber=()=>1+Math.floor(db.n/3)
const ingredient=t=>ingredients[t-8]
const used=t=>s?.design.filter(o=>o.t===t).length||0
const available=t=>(db.pantry[t]||0)-(s?.free?0:used(t))
const low=t=>!s.free&&t>=8&&available(t)<=0
const liveTip=()=>s.free?0:s.design.some(o=>db.specials.ids.includes(o.t))?8:s.design.some(o=>o.t>=8)?4:0
const plateLabel=(cn,en)=>english?en:cn
function marketSetup(){
 specialImage.src='special.webp'
 db.pantry??={8:1,11:1}
 db.theme??='spring';db.cloth??='pink'
 restock()
 save()
}
function restock(){
 if(db.specials?.day===dayNumber())return
 const prev=db.specials?.ids||[]
 let deck=db.specials?.next?.slice()||[]
 if(!deck.length){
   deck=dailyPool.slice()
   for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
   }
   if(deck.slice(0,3).every(t=>prev.includes(t)))deck.push(deck.shift())
 }
 db.specials={day:dayNumber(),ids:deck.slice(0,3),next:deck.slice(3)}
}
function currentLook(){
 game.dataset.theme=db.theme
 game.dataset.cloth=db.cloth
 const pic=$('.island img')
 if(!pic)return
 const moon=db.theme==='moon'
 const label=moon?'月光下的蓝莓甜品店':'樱花树下的草莓甜品店'
 pic.src=(moon?'moon-house':'entrance')+'.webp'
 pic.setAttribute('data-zh-alt',label)
 pic.alt=english?dict[label]:label
}
function settlePantry(){
 if(s.free)return true
 if(ingredients.some(it=>available(it.id)<0))return false
 for(const {id} of ingredients)db.pantry[id]=available(id)
 return true
}
const pretty=i=>dual(i.name,i.en)
const coins=n=>'<span class="currency">'+icon('coin')+n+'</span>'
const goodCanvas=(id,px=200)=>'<canvas data-treat="'+id+'" width="'+px+'" height="'+px+'"></canvas>'
function paintTreats(scope){
 for(const el of scope.querySelectorAll('canvas[data-treat]')){
  const id=Number(el.dataset.treat)
  const z=id>=8?455/Math.max(...crops[id].slice(4)):id===5?14:6.35
  drawTo(el,c=>at(c,300,300,0,z,()=>topping(c,id)))
 }
}
function showIngredient(t){
 const it=ingredient(t),isDaily=db.specials.ids.includes(t)
 if(!isDaily&&!supplies.includes(t)){
   toast(plateLabel('这款今天不售，下一营业日再来看看。','Off the shelf today. Check back next shop day.'))
   return
 }
 if(db.money<it.cost)return storeFront(isDaily?0:1)
 purchase(it,true)
}
function tray(){
 const fancy=s.tray===1
 const tabs='<div class="trayTabs">'+btn('tray0',dual('基础装饰','Classics'),!fancy?'selected':'')+btn('tray1',dual('特别食材','Specials'),fancy?'selected':'')+
  (!s.free?btn('supply',icon('bag')+dual('进货','Shop'),'restock'):'')+'</div>'
 if(!fancy)return tabs+'<div class="grid">'+fruits.slice(0,8).map((n,i)=>btn('fruit'+i,goodCanvas(i,128)+((i===5||i===6)&&!db.extras.includes(i)&&!s.free?'购入 25':n),tool===i?'selected':'',false,'title="'+n+'"')).join('')+'</div>'
 const ids=s.free?ingredients.map(it=>it.id):[...db.specials.ids,...supplies,...dailyPool.filter(t=>!db.specials.ids.includes(t)&&available(t)+used(t)>0)]
 return tabs+'<div class="grid fancy">'+ids.map(id=>{
   const it=ingredient(id),left=available(id)
   const extra=s.free?'':left>0?' ×'+left:supplies.includes(id)||db.specials.ids.includes(id)?dual(' 补货',' Buy'):dual(' 用完',' Out')
   const name=dual(it.short,it.en.split(' ')[0])
   const badge=!s.free&&db.specials.ids.includes(id)?'<i>+8</i>':''
   return btn('fruit'+id,badge+goodCanvas(id,128)+'<span>'+name+extra+'</span>',(tool===id?'selected ':'')+(low(id)?'empty':''),false,'title="'+plateLabel(it.name,it.en)+'"')
  }).join('')+'</div>'+(!s.free?'<div class="trayTip">'+dual('当日限定小费 +8，其他特别食材 +4。每单取最高。','Daily picks tip +8, other specials +4. Best tip per order.')+'</div>':'')
}
function previewStock(item){
 if(item.image)return '<div class="lookArt '+item.group+'"><img alt="" src="'+item.image+'.webp">'+(item.counter?'<img alt="" src="'+item.counter+'.webp">':'')+'</div>'
 if(typeof item.id==='number')return goodCanvas(item.id)
 return '<svg class="ribbonArt" viewBox="-80 -50 160 136" style="color:'+wrap[+item.id[1]]+'"><path d="M0 2L-47 60 -20 54 -9 72 5 13 24 71 34 50 55 52 4 -3Z M0 0Q-68 -70 -64 -10Q-75 45 0 4Q64 45 68 -10Q65 -66 0 0Z" fill="currentColor" stroke="#ae6469" stroke-width="2"/><circle r="15" fill="currentColor" stroke="#a96579"/><path d="M-47 -23L-18 -8M20 -5L46 -19" stroke="#fff9" stroke-width="6"/></svg>'
}
const catalogue=[...stock,...ingredients,...decorItems]
const owned=item=>!item.pack&&(!item.cost||db.extras.includes(item.id))
const canStock=item=>!item.pack||supplies.includes(item.id)||db.specials.ids.includes(item.id)
let storePage=0
function merchandise(item){
 const mine=owned(item),equipped=item.group&&db[item.group]===item.id
 const diff=item.cost-db.money
 const contents=mine?(equipped?dual('使用中','In use'):item.group?dual('换上','Use'):dual('已拥有','Owned')):coins(item.cost)
 const info=item.pack?dual('每包 '+item.pack+' 份 · 库存 '+(db.pantry[item.id]||0),item.pack+' pcs · '+(db.pantry[item.id]||0)+' left'):''
 return '<article class="merch">'+previewStock(item)+'<strong>'+pretty(item)+'</strong>'+(info?'<small>'+info+'</small>':'')+
 btn('buy'+catalogue.indexOf(item),contents,mine?'equip':diff>0?'':'primary',mine?equipped||!item.group:diff>0,'aria-label="'+plateLabel(item.name,item.en)+' '+(mine?plateLabel(equipped?'使用中':item.group?'换上':'已拥有',equipped?'In use':item.group?'Use':'Owned'):item.cost)+'"')+
 (!mine&&diff>0?'<small class="shortfall">'+dual('还差 '+diff+' 金币',diff+' more needed')+'</small>':'')+'</article>'
}
function storeFront(page=0,notice=''){
 if($('[data-baking]')){toast('先完成这一步再来逛逛吧');return}
 storePage=page
 const tabs=[dual('今日限定','Today'),dual('食材进货','Supplies'),dual('店铺装扮','Décor'),dual('永久解锁','Unlocks')]
 const left=3-db.n%3
 const intro=[
 dual('再完成 '+left+' 单，换上下一批限定。用当日限定装饰，每单可得 8 枚小费。',left+' more '+(left===1?'order':'orders')+' until new picks. Use any featured topping for an 8-coin tip.'),
 dual('随时可以补货。交付时才扣食材，撤销不消耗。用特别食材每单可得 4 枚小费。','Restock anytime. Only delivered pieces count. Add a special topping for a 4-coin tip.'),
 dual('买下后自动换上。门面与柜台成套更换，桌布可自由搭配。','Purchases are applied immediately. Mix a shop theme with any tablecloth.'),
 dual('买一次，往后接单都能用。自由创作可免费使用全部食材和丝带。','Buy once for all future orders. All toppings and ribbons are free in free play.')
 ][page]
 const inventory=[db.specials.ids.map(ingredient),supplies.map(ingredient),decorItems,stock][page]
 const grid=(list,cl='')=>'<div class="merchGrid '+cl+'">'+list.map(merchandise).join('')+'</div>'
 const body=page===2?'<h3>'+dual('门面与柜台','Shop & counter')+'</h3>'+grid(inventory.slice(3),'themes')+'<h3>'+dual('制作台桌布','Tablecloths')+'</h3>'+grid(inventory.slice(0,3),'cloths'):grid(inventory,page===3?'evergreen':'')
 modal(dual('金币商店','Coin shop'),'<section class="market"><div class="marketTop">'+dual('第 '+dayNumber()+' 天','Day '+dayNumber())+coins(db.money)+'</div>'+
 '<div class="marketTabs">'+tabs.map((label,i)=>btn('market'+i,label,i===page?'selected':'',false,'aria-pressed="'+(i===page)+'"')).join('')+'</div>'+
 '<p class="marketNote" role="status">'+(notice||intro)+'</p>'+body+
 (page===0||page===1?'<div class="footnote">'+dual('库存跨天保留 · 每单只算最高小费 · 自由创作不扣库存','Stock carries over. Only the best tip counts. Free play uses no stock.')+'</div>':'')+'</section>')
 dlg.scrollTop=0;paintTreats(dlg)
}
function saveMarket(){
 save();head();currentLook()
 if(!outside&&step()>=3){panel();draw()}
}
function purchase(item,apply=false){
 if(!item||!canStock(item))return
 const {cost,id,name,en,pack,group}=item
 if(owned(item)){
   if(group){db[group]=id;saveMarket();storeFront(2,dual('已换上「'+name+'」',en+' applied.'))}
   return
 }
 if(db.money<cost)return storeFront(pack?supplies.includes(id)?1:0:group?2:3)
 const desc=pack?dual('进货 '+pack+' 份，库存将增至 '+((db.pantry[id]||0)+pack)+' 份。','Add '+pack+' pieces for a total of '+((db.pantry[id]||0)+pack)+'.'):
  group?dual('永久拥有，购买后自动换上。','Yours permanently. Applied after purchase.'):dual('永久解锁，以后接单都可以用。','Use on every future order.')
 const summary='<div class="review">'+previewStock(item)+'<h3>'+pretty(item)+'</h3><p>'+desc+'</p><div>'+coins(db.money)+' − '+cost+' = '+coins(db.money-cost)+'</div></div>'
 modal(pack?dual('确认进货','Restock?'):dual('确认购买','Buy item?'),summary+
  bar(btn(apply?'close':'market'+storePage,'取消')+btn('confirm',pack?dual('进货','Restock'):dual('购买','Buy'),'primary')))
 paintTreats(dlg)
 action=()=>{
   if(owned(item)||!canStock(item)||db.money<cost)return
   db.money-=cost
   if(pack)db.pantry[id]=(db.pantry[id]||0)+pack
   else db.extras.push(id)
   if(group)db[group]=id
   if(apply&&step()===4)s.box=Number(id[1])
   if(apply&&step()===3){tool=id;sel=-1;s.tray=pack?1:0}
   saveMarket();chime(2)
   if(!apply)storeFront(storePage,pack?dual(name+'已入库，现有 '+db.pantry[id]+' 份。',en+' restocked. '+db.pantry[id]+' in stock.'):dual(name+(group?'已换上。':'已解锁。'),en+(group?' applied.':' unlocked.')))
 }
}
specialImage.onload=()=>{
 if($('.market,.review'))paintTreats(dlg)
 if(!outside&&step()>=3){draw();paintTreats(main)}
 if($('.album'))$$('.album canvas').forEach((el,i)=>drawTo(el,c=>cake(c,db.book[i].design,-1,db.book[i].kind||0)))
}
function tipDetail(entry){
 return entry.tip?'<small class="tipDetail">'+dual('含小费 '+entry.tip,entry.tip+' tip included')+'</small>':''
}
