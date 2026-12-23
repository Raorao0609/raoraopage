let english=false
try{english=localStorage.getItem('ichigo.language')==='en'}catch{}
const arrival=new URLSearchParams(location.search)
const returnToWorks=arrival.get('from')==='works'
if(['zh','en'].includes(arrival.get('lang'))){
 english=arrival.get('lang')==='en'
 try{localStorage.setItem('ichigo.language',english?'en':'zh')}catch{}
}
function portfolioLink(){
 const label=returnToWorks?(english?'Works':'作品'):(english?'Room':'小屋')
 const root=location.protocol==='file:'?'../index.html':'../'
 const href=root+'?lang='+(english?'en':'zh')+(returnToWorks?'&focus=ichigo#works':'#room')
 return '<a class="portfolioBack" href="'+href+'" aria-label="'+(english?'Back to ':'返回')+label+'"><span aria-hidden="true">←</span>'+label+'</a>'
}
const dict={
 '偏久':'A little long','偏早':'A little early',
 '先完成这一步再来逛逛吧':'Finish this step before you shop.','藤花紫':'Lilac','莓果红':'Berry',
 '莓日洋菓子店':'Ichigo Biyori','关闭音效':'Mute','开启音效':'Unmute','甜品手账':'Dessert journal','音效已关闭':'Sound off','音效已开启':'Sound on','返回店外，保留进度':'Return to the shop exterior and save','返回店外':'Return to entrance','开店迎客':'Open shop','继续制作':'Resume','重新开店':'Start over','自由裱花':'Free play','进入甜品店':'Enter the bakery','樱花树下的草莓甜品店':'A strawberry bakery under cherry blossoms',
 '重新开店？':'Start over?','本次未完成的甜品会清空。金币和已收录的作品不受影响。':'This will discard your unfinished dessert. Your coins and journal will stay safe.',
 '接单制作':'Take order','甜品示例':'Sample dessert','拌面糊':'Mix','烘烤':'Bake','装饰':'Decorate','包装':'Wrap','甜品操作台':'Cake worktop','调制蛋糕糊':'Mix the batter','面糊变得细腻了，可以倒入烤模啦。':'Silky smooth! The batter is ready to pour.','按住碗内，绕着碗心画 3 圈。打蛋器会跟着你走。':'Press and stir three times around the bowl. The whisk follows you.','点选下方的四种食材，把它们加入搅拌碗。':'Tap each ingredient to add it to the bowl.','先把四种食材放进碗里吧':'Add all four ingredients first.','已经开始搅拌啦，食材不能取出哦':'You can’t remove ingredients after mixing.',
 '面粉':'Flour','鸡蛋':'Egg','牛奶':'Milk','砂糖':'Sugar','搅拌进度':'Mixing','帮我搅拌':'Auto mix','去烘烤':'To the oven',
 '倒入烤模':'Fill the tin','烤出金黄蛋糕胚':'Bake the sponge','烤得刚刚好！':'Perfectly baked!','烤得有点久啦':'A little toasty','出炉得有点早':'A little early','按住下方按钮倒面糊，松手暂停。倒满就会停。':'Hold to pour. Release to pause. The tin stops filling when full.','点一下开始烤，进度进入绿色区域时，再点一次出炉。':'Start baking, then tap again when the bar reaches the green zone.','蛋糕胚松软又香甜，已经帮你抹好打底奶油。':'Soft and golden! Your sponge has a smooth coat of cream.','可以免费重烤这一炉，也可以保留当前火候继续装饰。':'Bake again for free or keep this sponge and start decorating.','烘烤进度':'Baking','模具容量':'Tin level','按住倒面糊':'Hold to pour','开始烘烤':'Start baking','现在出炉':'Take it out','重新烤':'Retry','去装饰':'Decorate',
 '奶油与装饰':'Cream & toppings','拖动选中的装饰，调整大小和角度。':'Drag the selected topping, or change its size and angle.','沿虚线拖动，奶油会自动对齐。松手后可以接着挤。':'Trace the dotted line to snap each swirl into place. Pause whenever you like.','点一下挤一朵，按住拖动连续裱花。':'Tap for a swirl or drag to pipe a line.','点选水果或小装饰，就能移动、旋转或删除。':'Select a topping to move, rotate or remove it.','轻点甜品放置装饰，按住可以拖动。':'Tap the dessert to place a topping. Drag to move it.','星形花嘴':'Star tip','圆形花嘴':'Round tip','移动装饰':'Move','裱花路径':'Piping guide','圆环':'Ring','爱心':'Heart','波浪':'Wave','自由':'Free','补齐花边':'Fill gaps','在甜品表面操作哦':'Tap the top of the dessert.','沿虚线挤花，或切换「自由」随手画':'Follow the guide or switch to Free.','花边已完成，换条路径或试试自由裱花':'All done! Try another shape or pipe freely.','装饰太多了，请先撤销几笔':'Undo a few decorations first.','装饰已经很丰富啦，可以先撤销几笔':'Undo a few decorations first.',
 '原味':'Vanilla','巧克力':'Chocolate','香芋':'Taro','抹茶':'Matcha','草莓':'Strawberry','蓝莓':'Blueberry','小花':'Daisy','薄荷':'Mint','珍珠':'Pearl','曲奇':'Cookie','樱桃':'Cherry','大小':'Size','旋转角度':'Rotation','装饰大小':'Topping size','购入 25':'Buy 25','撤销':'Undo','重做':'Redo','删除':'Delete','清空':'Clear','保存图片':'Save PNG','去包装':'Wrap','把甜蜜装进礼盒':'Wrap your dessert','挑一条喜欢的丝带，收进甜品手账吧。':'Pick a ribbon, then add the cake to your journal.','挑一条丝带，交付前还可以回去调整装饰。':'Choose a ribbon. You can still adjust your toppings before delivery.','樱花粉':'Blush','天空蓝':'Sky blue','薄荷绿':'Mint','继续装饰':'Edit cake','收进手账':'Add to journal','交给顾客':'Deliver','取消':'Cancel','关闭':'Close','解锁':'Unlock','还差一点点':'Almost there','有些点单要求还没满足，可以回去继续装饰。现在交付会少得一些金币。':'Some requests are unmet. Keep decorating or deliver now for fewer coins.','仍然交付':'Deliver now','自由创作 · 随心装饰':'Free play · Your own design','火候刚好':'Perfect bake','焦香':'Toasty','浅烤':'Light bake','自由创作':'Free play','我的创作':'My cake','返回手账':'Journal','手账还是空的。把甜品装进礼盒，就能留下第一张照片啦。':'Wrap your first cake to add a picture here.','最近的 12 份甜品会留在这台设备上。':'Your last 12 desserts are saved on this device.','当前浏览器无法保存进度。':'Storage unavailable in this browser.','浏览器存储不可用或已满，本次进度暂未保存':'Storage unavailable or full. Your progress could not be saved.',
 '收好这一份甜蜜啦':'Saved to your journal','可以在甜品手账里回看或保存图片。':'Open the journal to view or download your cake.','回到柜台':'To counter','下一位顾客':'Next guest','开始新一天':'Next day','三单完成，商店上新啦！':'Day complete! New picks in store.','订单完成':'Order complete','任意奶油':'Any cream','去门口':'Entrance','谢谢你！':'Thank you!','太喜欢啦！':'I love it!','接待下一位':'Next guest'
}
for(const n of ['原味','草莓','巧克力','抹茶','香芋']){
 dict[n+'奶油']=dict[n]+' cream'
 dict[n+' · 花嘴大小']=dict[n]+' · Tip size'
}
for(const n of fruits){
 dict[n+'大小']=dict[n]+' size'
 dict['解锁'+n+'装饰']='Unlock '+dict[n].toLowerCase()
}
function translate(v){
 if(!v||!/[一-龥]/.test(v))return v
 if(dict[v])return dict[v]
 if(v.startsWith('✓ '))return '✓ '+translate(v.slice(2))
 return v.replace(/第 (\d+) 天/g,'Day $1').replace(/已完成 (\d+) 单/g,'$1 orders served').replace(/第 (\d+) 单/g,'Order $1')
 .replace(/已挤 (\d+) \/ (\d+) 朵/,'$1 / $2 piped')
 .replace(/收入 (\d+) 金币/g,'+$1 coins').replace(/(\d+) 枚金币/g,'$1 coins')
 .replace(/还差 (\d+) 金币，完成订单就能赚到/,'Earn $1 more coins by serving customers.')
 .replace(/花费 25 coins，以后的订单都能使用。当前有 (\d+) 枚。/,'Spend 25 coins to use this topping on all future orders. You have $1 coins.')
 .replace(/(樱花粉|天空蓝|薄荷绿|藤花紫|莓果红)礼盒/g,(_,n)=>dict[n]+' box')
 .replace(/(草莓|蓝莓|小花|爱心|薄荷|珍珠|曲奇|樱桃)(?= \d)/g,n=>dict[n])
 .replace(/最近的 12 份甜品会留在这台设备上。|当前浏览器无法保存进度。|我的创作/g,n=>dict[n])
}
const languageSource=new WeakMap()
function localize(node){
 if(node.nodeType===3){
   const raw=languageSource.get(node)??node.nodeValue
   if(!/[一-龥]/.test(raw))return
   languageSource.set(node,raw)
   const text=english?translate(raw):raw
   if(node.nodeValue!==text)node.nodeValue=text
   return
 }
 if(node.nodeType!==1||['SCRIPT','STYLE','SVG'].includes(node.tagName)||node.hasAttribute('data-dual'))return
 for(let a of ['title','aria-label','alt']){
   if(!node.hasAttribute(a))continue
   const key='data-zh-'+a
   if(!node.hasAttribute(key))node.setAttribute(key,node.getAttribute(a))
   node.setAttribute(a,english?translate(node.getAttribute(key)):node.getAttribute(key))
 }
 for(const child of node.childNodes)localize(child)
}
function syncLanguage(){
 document.documentElement.lang=english?'en':'zh-CN'
 document.title=english?'Ichigo Biyori · Strawberry Pâtisserie':'莓日洋菓子店 · いちご日和'
 localize(document.body)
}
function dual(cn,en){return '<span data-dual><span class="cn">'+cn+'</span><span class="en">'+en+'</span></span>'}
function languageButton(){return btn('language',english?'中':'EN','circle locale',false,'aria-label="'+(english?'切换为中文':'Switch to English')+'"')}
function switchLanguage(){
 english=!english
 try{localStorage.setItem('ichigo.language',english?'en':'zh')}catch{}
 try{
  const lang=english?'en':'zh'
  localStorage.setItem('raorao-lang',lang)
  const url=new URL(location.href)
  url.searchParams.set('lang',lang)
  history.replaceState(null,'',url)
 }catch{}
 head();syncLanguage()
}
const words=new MutationObserver(changes=>{
 if(!english)return
 for(const change of changes)for(let node of change.addedNodes)localize(node)
})
words.observe(document.body,{childList:true,subtree:true})
