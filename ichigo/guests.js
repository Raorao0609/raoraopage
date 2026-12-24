const customers=[
 ['小兔莓莓','Mimi','A <b>strawberry shortcake</b>, please!','I’d love <b>3 strawberries</b> and cream.'],
 ['小熊阿栗','Chestnut','My best friend has a birthday!','Could I get <b>4 blueberries</b> and <b>strawberry cream</b>?'],
 ['三花小樱','Sakura','I’m going on a picnic with my sister.','We’d love <b>3 daisies</b> and <b>matcha cream</b>.'],
 ['小狗麦麦','Mugi','A sweet surprise for Mum!','Please add <b>2 hearts</b> and <b>chocolate cream</b>.'],
 ['熊猫团子','Dango','It’s a pyjama party tonight!','May I have <b>5 cherries</b> and <b>taro cream</b>?'],
 ['小鸭波波','Pip','A little cake for tea, please.','I’d like <b>4 cookies</b> and <b>vanilla cream</b>.'],
 ['小熊猫枫枫','Maple','I’m bringing a cake to the park!','Can I have <b>3 cherries</b> and <b>matcha cream</b>?'],
 ['小猫芋芋','Violet','Today is my first piano recital.','I’d love <b>3 hearts</b> with <b>taro cream</b>.']
]
function visitor(index,collecting=false,box=0){
 let i=index%8
 const bags=[[67,76],[63,76],[71,71],[70,72],[73,74],[67,75],[73,71],[70,71]]
 const gift=[[48,82],[46,82],[54,73],[39,72],[44,79],[33,79],[43,74],[36,74]][i]
 const tint=['none','hue-rotate(-145deg)','hue-rotate(155deg)','hue-rotate(-84deg)','saturate(1.8) brightness(.87)'][box]
 return '<div class="queue '+(collecting?'collecting':'arriving')+'"><div class="walker"><div class="plush"><div class="facing"><div class="animal" style="background-image:url('+(i<4?'visitors':'friends')+'.webp);background-position:'+(i%2*100)+'% '+(Math.floor(i%4/2)*100)+'%"></div>'+
 (collecting?'<div class="parcel" style="--ribbon:'+wrap[box]+'"><b></b><i></i><em></em></div><div class="thanks">'+icon('heart')+'</div>':'')+'</div>'+
 (collecting?'<div class="animal profile'+(box?' tinted':'')+'" style="--left:'+gift[0]+'%;--top:'+gift[1]+'%;--tint:'+tint+';background-image:url(side'+(i<4?0:1)+'.webp);background-position:'+(i%2*100)+'% '+(Math.floor(i%4/2)*100)+'%"></div><div class="animal rear'+(box?' tinted':'')+'" style="--left:'+bags[i][0]+'%;--top:'+bags[i][1]+'%;--tint:'+tint+';background-image:url(backs'+(i<4?0:1)+'.webp);background-position:'+(i%2*100)+'% '+(Math.floor(i%4/2)*100)+'%"></div>':'')+'</div></div></div>'
}
function counterView(){
 let n=db.n%8,g=customers[n],o=order(),k=kindOfOrder()
 const cn=['今天想吃','庆生想订','野餐带一份','给妈妈一份','派对想要','下午茶想吃','去公园带份','演出后想吃'][n]+'<b>'+menu[k][0]+'</b>！'
 const en='<b>'+menu[k][1]+'</b>'+[', please!',' for a birthday!',' for our picnic!',' for Mum!',' for our party!',' for tea!',' for the park!',' after my recital!'][n]
 const badge='<span class="difficulty tier-'+o.tier+'">'+dual(...difficultyNames[o.tier])+'</span>'
 const reward=o.bonus?'<span class="orderBonus">'+dual('满单 +'+o.bonus+' 金币','Perfect order +'+o.bonus+' coins')+'</span>':''
 main.innerHTML=visitor(n)+'<div class="paper dialogue request"><div class="tag">'+icon('heart')+dual(g[0],g[1])+'</div><div class="copy"><p>'+dual(cn,en)+'</p><div class="requestDetails">'+orderDetails(o)+'</div><div class="orderMeta">'+badge+reward+'</div></div><div class="sample"><canvas width="400" height="400" aria-label="甜品示例"></canvas></div><div class="dialogBtns">'+btn('accept',icon('cake')+'接单制作','primary')+btn('free',icon('bag')+'自由裱花','secondary')+'</div></div>'
 sample()
}
function farewell(a,b,baked){
 const guest=customers[(db.n-1)%8],last=db.book[0]
 const cn=(!a?'装饰数量不足。':'')+(!b?'记得核对奶油口味。':'')+(!baked?'下次试试停在绿色区域。':'')
 const en=(!a?'Check the topping count. ':'')+(!b?'Check the cream flavour. ':'')+(!baked?'Stop in the green zone.':'')
 const name=dual(guest[0],guest[1])
 const comment=dual(cn?'谢谢你，下次见！':'好喜欢这份甜品！',cn?'Thank you! See you soon.':'I love it!')
 main.innerHTML=visitor(db.n-1,true,last.box)+'<div class="paper dialogue receipt"><div class="tag">'+icon('heart')+name+'</div><div class="copy"><p>'+comment+'</p><div class="earned">'+last.text+tipDetail(last)+bonusDetail(last)+'</div><div class="tip">'+dual(cn,en)+'</div></div><div class="sample"><canvas width="400" height="400" aria-label="甜品示例"></canvas></div><div class="dialogBtns">'+btn('nextGuest',db.n%3?'下一位顾客':'开始新一天','primary',true)+btn('save0','保存图片','secondary')+'</div></div>'
 drawTo($('.receipt canvas'),c=>cake(c,last.design,-1,last.kind||0))
 const receipt=$('.receipt'),next=$('[data-id=nextGuest]')
 setTimeout(()=>{
   if(!receipt.isConnected)return
   $('.collecting')?.remove()
   $('.receipt .tag').innerHTML=icon('heart')+dual('营业记录','Sales')
   $('.receipt p').textContent=db.n%3?'订单完成':'三单完成，商店上新啦！'
   next.disabled=false
 },matchMedia('(prefers-reduced-motion:reduce)').matches?900:4880)
}
const castSheets=['visitors.webp','friends.webp','backs0.webp','backs1.webp','side0.webp','side1.webp'].map(url=>{let pic=new Image();pic.src=url;return pic})
