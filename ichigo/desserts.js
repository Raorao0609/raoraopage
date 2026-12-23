const menu=[
 ['草莓奶油蛋糕','Strawberry shortcake',218,214,151],
 ['水果挞','Fruit tart',267,194,159],
 ['焦糖布丁','Caramel pudding',210,169,127],
 ['华夫饼','Waffles',240,205,163],
 ['舒芙蕾松饼','Soufflé pancakes',180,179,113]
]
const sweets=new Image()
sweets.onload=()=>{if(!outside)onArt();if($('.menuGrid'))previewMenu()}
sweets.src='sweets.webp'
const kindOfOrder=()=>(db.n+1)%menu.length
const nameOf=k=>dual(menu[k][0],menu[k][1])
const surfaceFor=k=>({y:menu[k][2],r:menu[k][3],h:menu[k][4]})
const recipes=[
 null,
 [['挞皮','Shell'],['烘烤','Bake'],['给挞皮扎孔','Dock the pastry'],['沿着粉色圆点划一圈，给挞皮扎孔，烤的时候就不容易鼓起来。','Trace the pink dots to prick the pastry so it bakes evenly.'],['烤制挞皮','Bake the tart'],['取出挞皮','Take it out'],['挞皮出炉，填入香草卡仕达酱，就可以摆水果啦。','Your shell is filled with vanilla custard. Time for fruit!']],
 [['入模','Fill'],['蒸制','Steam'],['铺焦糖，倒蛋奶液','Layer the pudding'],['先点模具底部倒入焦糖，再点上层的圆点，分两次加入蛋奶液。','Tap the bottom to pour caramel, then add the custard in two layers.'],['隔水蒸制','Steam gently'],['关火脱模','Unmould'],['布丁脱模啦，给焦糖顶添一点奶油吧。','Your pudding is out! Pipe some cream on the caramel.']],
 [['分格','Fill'],['压烤','Press'],['铺满华夫格','Fill the waffle iron'],['点按或划过四个分区，均匀铺上面糊。','Tap or swipe across the four sections to spread the batter.'],['合上烤盘','Close the iron'],['打开烤盘','Open the iron'],['烤盘打开啦，给松脆的华夫饼加上喜欢的装饰。','The waffles are ready for toppings.']],
 [['挤面糊','Pipe'],['翻面','Flip'],['挤三团松饼糊','Pipe three pancakes'],['每个圆圈点两次，把松饼糊一层层堆高。','Tap each circle twice to build up three fluffy pancakes.'],['小火慢煎','Cook gently'],['翻面叠好','Flip & stack'],['松饼已经叠好，淋上枫糖浆，开始装饰吧。','Your pancakes are stacked with maple syrup. Time to decorate!']]
]
const tr=a=>dual(...a)
const menuIcon=k=>'<canvas width="240" height="240" data-kind="'+k+'"></canvas>'
let fromScratch=false
function freeMenu(full=false){
 fromScratch=full
 modal(dual('今天做什么？','What shall we make?'),
 '<div class="choice menuMode">'+btn('quick',dual('直接装饰','Decorate'),!full?'selected':'')+btn('scratch',dual('从头制作','From scratch'),full?'selected':'')+'</div>'+
 '<div class="menuGrid">'+menu.map((_,i)=>btn('make'+i,menuIcon(i)+nameOf(i))).join('')+'</div>')
 previewMenu()
}
function previewMenu(){
 $$('.menuGrid canvas').forEach((el,k)=>{
   const design=[]
   const type=[0,1,7,0,2][k]
   for(let i=0;i<5;i++){
     const a=i*TAU/5
     design.push({color:[0,0,0,1,0][k],p:[[300+95*Math.sin(a),292-95*Math.cos(a),1.12,a]],star:true})
   }
   for(let i=0;i<3;i++){
    const a=i*TAU/3
    design.push({x:300+52*Math.sin(a),y:292-52*Math.cos(a),t:type,s:1.12,a:.2*Math.sin(a)})
   }
   drawTo(el,c=>pastry(c,design,-1,k))
 })
}
function freePick(k){
 dlg.close()
 if(outside)enterShop(true,k,fromScratch)
 else start(true,k,fromScratch)
}
function cookPanel(){
 const r=recipes[s.kind],count=s.prep.length,total=[0,9,3,4,6][s.kind]
 if(step()===1){
  const ok=count>=total
  return title('bag',tr(r[2]),ok?dual('准备好啦，进入下一步吧。','All set for the next step!'):tr(r[3]))+
   meter(dual('准备进度','Preparation'),count*100/total)+
   bar(btn('helpPrep',dual('帮我完成','Auto-fill'),'',ok)+btn('next',tr(r[1]),'primary',!ok))
 }
 const done=s.bake>0
 return title('cake',done?(good()?dual('火候刚好！','Perfect timing!'):dual('再试一次吗？','Try again?')):nameOf(s.kind),
  !done?dual('点下方按钮开始。进度条到绿色区域时，再点一次。','Start below. Tap again when the bar reaches the green zone.'):good()?tr(r[6]):dual('这次没停在绿色区域，可以重试，也可以直接装饰。','You missed the green zone. Try again or go straight to decorating.'))+
  meter(tr(r[1]),s.bake,true)+bar(!done?btn('oven',tr(r[4]),'primary'):btn('retry',dual('再做一次','Retry'))+btn('next','去装饰','primary'))
}
const ringPoints=(n,r)=>Array.from({length:n},(_,i)=>[300+Math.sin(i*TAU/n)*r,300-Math.cos(i*TAU/n)*r])
const spots=[[],ringPoints(9,151),[[300,422],[300,340],[300,245]],[[204,204],[396,204],[396,396],[204,396]],ringPoints(3,130)]
function prepTouch(p,g){
 let k=s.kind,n=s.prep.length
 let i=spots[k].findIndex(([x,y])=>Math.hypot(p.x-x,p.y-y)<[0,60,73,104,94][k])
 if(k===2){if(n===3||g.done||Math.hypot(p.x-300,p.y-spots[k][n][1])>114)return;i=n}
 if(i<0||g.last===i||s.prep.filter(j=>j===i).length>=(k===4?2:1))return
 g.last=i;g.done=true
 s.prep.push(i);chime();draw();panel();save()
}
function autoPrep(){
 s.prep=spots[s.kind].map((_,i)=>i)
 if(s.kind===4)s.prep=s.prep.concat(s.prep)
 refresh()
}
function marker(c,x,y,txt){
 disc(c,x,y,23,'#fff9f6','#de516e',3)
 if(txt){c.save();c.font='bold 23px sans-serif';c.fillStyle='#bf3a58';c.textAlign='center';c.fillText(txt,x,y+8);c.restore()}
 else disc(c,x,y,8,'#ec6681')
}
function stove(c){
 const k=s.kind,b=s.bake/100
 if(step()===2&&s.bake&&!$('[data-baking]')){pastry(c,[],-1,k);return}
 let hot=step()===2
 c.save()
 if(k===2){
  c.save();shadow(c,19,11);disc(c,300,452,165,'#f7bacc','#fff8f8',7,50);c.restore()
  c.save();c.beginPath();c.moveTo(97,143);c.lineTo(149,438);c.bezierCurveTo(157,502,443,502,451,438);c.lineTo(503,143);c.quadraticCurveTo(300,42,97,143);c.closePath()
  paint(c,'#fff4f2b0','#c68a87',5);c.clip()
  const levels=[420,320,165]
  for(let j=0;j<s.prep.length;j++){
   let y=levels[j],r=j===0?'#b24a19':'#ffda81'
   c.fillStyle=r;c.fillRect(70,y,460,(j===0?500:levels[j-1])-y)
   disc(c,300,y,154+j*22,j?grad(c,240,y,230,'#fff6ba','#ffdf93'):r,null,1,38)
   if(j>0)disc(c,300,levels[j-1],154+(j-1)*22,j===1?'#b24a19':'#ffda81',null,1,35)
  }
  path(c,'M132 162L181 411M459 212L430 385',null,'#fff9',12);c.restore()
  disc(c,300,142,202,'#fff4e344','#fff7f8',9,52)
  if(s.prep.length<3)marker(c,...spots[k][s.prep.length],String(s.prep.length+1))
  if(hot)for(let j=0;j<3;j++)at(c,210+j*90,126-25*Math.sin(30*b+j),0,1,()=>path(c,'M0 0 Q20 -21 0 -42 T0 -84',null,'#ffffffcd',12))
 }else{
  c.save();shadow(c,18,13);disc(c,300,300,252,'#ee8498','#b96f69',3);c.restore()
  disc(c,300,292,246,'#ffc3c9','#fff9f4',6)
  disc(c,300,292,224,grad(c,286,398,305,'#956257','#5c383a','#392c36'),'#e68c8d',4)
  if(k===1){
   for(const [x,y] of ringPoints(42,204))disc(c,x,y,19,'#ecab5a')
   disc(c,300,300,207,grad(c,250,230,277,'#fff0b7','#f4bf6e','#c96b2b'),'#d98f46',5)
   disc(c,300,300,183,grad(c,280,320,205,'#ffe8af','#f8ce89','#d88543'))
   spots[k].forEach(([x,y],i)=>{
    if(!s.prep.includes(i))marker(c,x,y)
    else at(c,x,y,TAU*i/9,1,()=>{for(let j=-1;j<=1;j++)for(let z=0;z<3;z++)disc(c,j*12,z*40,4,'#a75b32','#ffe6af',1.5)})
   })
   if(hot)disc(c,300,300,207,'rgba(185,77,0,'+b*.52+')')
  }else if(k===3){
   for(let x=110;x<510;x+=38)for(let y=110;y<510;y+=38)if(Math.hypot(x-300,y-300)<203){
    c.beginPath();c.roundRect(x-15,y-15,30,30,6);paint(c,'#754d4b','#be9084',2)
   }
   c.save()
   disc(c,300,294,206,null,null)
   c.clip()
   for(let i=0;i<4;i++)if(s.prep.includes(i)){
    const [x,y]=spots[k][i]
    c.save()
    c.beginPath();c.roundRect(x-111,y-112,222,223,44)
    c.clip()
    disc(c,300,294,204,grad(c,245,204,340,'#fff5c4','#ffdf89','#e9a849'),'#d88e3d',4)
    for(let j=0;j<18;j++){
      const u=x+Math.sin(j*14)*85,v=y+Math.cos(j*17)*85
      disc(c,u,v,2+j%6,'#cd873833','#fff2bd',2)
    }
    c.restore()
   }
   c.restore()
   spots[k].forEach(([x,y],i)=>{if(!s.prep.includes(i))marker(c,x,y)})
   if(hot&&$('[data-baking]')){
    disc(c,300,295,245,grad(c,253,200,332,'#fff1ef','#ffafbd','#d7667f'),'#fff',4)
    at(c,300,291,0,1,()=>path(c,'M0 54C-135 -27 -45 -90 0 -41C45 -90 135 -27 0 54Z','#fff8f4','#e89393',4))
    disc(c,300,130,13,b>.6&&b<.85?'#71e6b4':'#f25467','#fffbec',4)
   }
  }else{
   spots[k].forEach(([x,y],i)=>{
     const n=s.prep.filter(j=>j===i).length
     if(n){
      for(let j=0;j<n;j++)disc(c,x,y-10*j,85-5*j,grad(c,x-15,y-20,100,'#fff2c8',b>.58?'#f5b364':'#ffe3a1','#ce773f'),'#f6c687',2)
      if(hot)for(let a=0;a<Math.floor(20*b);a++)disc(c,x+Math.cos(a*3)*a*3,y-8+Math.sin(a*3)*a*3,3,'#cc853e88')
     }
     if(n<2)marker(c,x,y,String(n+1))
   })
  }
 }
 c.restore()
}
