let outside=true, entering=false
icons.door='<path d="M12 57V26a20 20 0 0 1 40 0v31M6 57h52M32 7v17M14 24h36M32 24v33" stroke-width="4"/><circle cx="24" cy="40" r="2" fill="currentColor"/>'
icons.petal='<path d="M32 27Q14 6 26 3L32 8 38 3Q51 7 32 27M27 30Q1 29 4 17L11 16 10 9Q22 4 27 30M37 30Q63 29 60 17L53 16 54 9Q42 4 37 30M31 35Q32 60 20 58L18 51 12 52Q7 41 31 35M33 35Q32 60 44 58L46 51 52 52Q57 41 33 35" fill="currentColor" stroke="none"/>'
function welcome(){
 outside=true
 game.className='outside';window.scrollTo(0,0);head()
 main.innerHTML='<div class="entrance"><div class="story"><div class="kana">'+icon('petal')+' いちご日和 </div><h1>Ichigo<wbr> <span class="line">Biyori</span><span>.</span></h1><h2>莓日洋菓子店</h2><div class="entryBtns">'+
 btn('enter',icon('door')+(s?'继续制作':'开店迎客'),'enterBtn')+
 (s?btn('discard','重新开店','subEntry'):btn('play',icon('bag')+'自由裱花','subEntry'))+
 '</div></div><div class="island"><img src="'+(db.theme==='moon'?'moon-house':'entrance')+'.webp" alt="樱花树下的草莓甜品店" draggable="false" fetchpriority="high"></div></div>'+
 '<div class="blossoms" aria-hidden="true">'+Array.from({length:18},(_,i)=>'<i style="--x:'+((i*37+7)%103)+'%;--t:'+(8+(i*3)%7)+'s;--d:-'+(i*1.71)+'s;--w:'+(6+i%4*3)+'px"></i>').join('')+'</div>'
 currentLook()
}
function enterShop(free,kind=0,full=false){
 if(entering)return
 entering=true
 game.classList.add('entering')
 setTimeout(()=>{
   outside=false;entering=false
   if(free)start(true,kind,full);else render()
   game.classList.add('arrived')
   setTimeout(()=>game.classList.remove('arrived'),480)
 },matchMedia('(prefers-reduced-motion:reduce)').matches?0:260)
}
const styles=['自由','圆环','爱心','波浪']
function guideUI(){
 const active=s.guide??0
 return '<div class="guideRow" aria-label="裱花路径">'+styles.map((n,i)=>btn('route'+i,n,active===i?'selected':'',false,'aria-pressed="'+(active===i)+'"')).join('')+'</div>'+
 (active?'<div class="guideCount"><span id="count"></span>'+btn('complete','补齐花边')+'</div>':'')
}
function piped(){return s?.page===3&&s.guide>0&&(tool==='star'||tool==='round')}
let routeCache={}
function slots(){
 const mode=s.guide,key=mode+'-'+sz+'-'+tool
 if(routeCache.key===key)return routeCache.path
 const pts=[],ls=[0]
 for(let i=0;i<=720;i++){
   let t=TAU*i/720,x,y
   let r=198-sz*.31
   if(mode===2){
     r*=.94
     const u=i<=360?i/360:(720-i)/360,v=u===1?1:(u%0.5)*2
     const mix=(a,b,c,d)=>a*(1-v)**3+3*b*(1-v)**2*v+3*c*(1-v)*v*v+d*v**3
     x=(i<=360?1:-1)*r*(u<.5?mix(0,.43,.97,.97):mix(.97,.97,.43,0))
     y=u===1?r:r*(u<.5?mix(-.55,-1.24,-.91,-.38):mix(-.38,.18,.62,1))
   }else{
     if(mode===3)r-=19*(1-Math.cos(6*t))
     x=r*Math.sin(t);y=-r*Math.cos(t)
   }
   if(i)ls.push(ls.at(-1)+Math.hypot(x-pts[i-1].x,y-pts[i-1].y))
   pts.push({x,y})
 }
 const len=ls.at(-1)
 let count=clamp(Math.round(len/(sz*(tool==='star'?.57:.45))),10,58)
 if(mode===2||mode===3)count+=count%2
 let path=[],j=1
 for(let i=0;i<count;i++){
   let pos=i*len/count
   while(ls[j]<pos&&j<720)j++
   let f=(pos-ls[j-1])/(ls[j]-ls[j-1]||1),a=pts[j-1],b=pts[j]
   path.push([Math.round(300+a.x+(b.x-a.x)*f),Math.round(292+a.y+(b.y-a.y)*f),sz/100,+((i%5)*.13).toFixed(2)])
 }
 routeCache={key,path};return path
}
function usedSlots(){
 const occupied=new Set()
 const points=slots()
 for(let layer of s.design){
   if(!layer.guide)continue
   for(let p of layer.p){
     let i=points.findIndex(a=>a[0]===p[0]&&a[1]===p[1])
     if(i>=0)occupied.add(i)
   }
 }
 return occupied
}
function guideDraw(c){
 if(!piped())return
 let points=slots(),used=usedSlots()
 let note=$('#count'),b=$('[data-id=complete]')
 if(note)note.textContent='已挤 '+used.size+' / '+points.length+' 朵'
 if(b)b.disabled=used.size===points.length
 if(used.size===points.length)return
 c.save()
 c.translate(300,surface.y);c.scale(surface.r/213,surface.h/213);c.translate(-300,-292)
 c.setLineDash([5,6]);c.lineWidth=2;c.strokeStyle='#d7567590'
 for(let i=0;i<points.length;i++){
   if(used.has(i))continue
   let [x,y]=points[i],a=points[(i+points.length-1)%points.length],d=points[(i+1)%points.length]
   c.beginPath();c.moveTo((a[0]+x)/2,(a[1]+y)/2);c.lineTo(x,y);c.lineTo((d[0]+x)/2,(d[1]+y)/2);c.stroke()
 }
 c.setLineDash([])
 for(let i=0;i<points.length;i++)if(!used.has(i)){
   let [x,y]=points[i];disc(c,x,y,Math.min(10,sz*.11),'#fff7f4ee','#e77b93',1.9)
   disc(c,x,y,3,'#ed728a')
 }
 c.restore()
}
function nearestSlot(p,threshold){
 let index=-1
 slots().forEach(([x,y],i)=>{let d=Math.hypot(p.x-x,p.y-y);if(d<threshold){threshold=d;index=i}})
 return index
}
function visitSlot(g,i){
 const points=slots(),l=points.length
 function put(k){
   if(g.used.has(k))return
   if(!g.o.p.length){checkpoint();s.design.push(g.o)}
   g.o.p.push(points[k].slice());g.used.add(k)
 }
 if(g.i!=null){
   let d=i-g.i
   if(Math.abs(d)>l/2)d-=Math.sign(d)*l
   if(Math.abs(d)<=l/4)for(let k=1;k<Math.abs(d);k++)put((g.i+Math.sign(d)*k+l)%l)
 }
 put(i);g.i=i
}
function guideLayer(){return {color,star:tool==='star',guide:s.guide,p:[]}}
function completeGuide(){
 if(!piped()||s.design.length>=200)return
 let used=usedSlots(),o=guideLayer()
 slots().forEach((a,i)=>{if(!used.has(i))o.p.push(a.slice())})
 if(!o.p.length)return
 checkpoint();s.design.push(o);refresh();chime(1)
}
// Logical cake coordinates remain unchanged so earlier designs can still be edited.
let surface={y:218,r:214,h:151}
const cakeImage=new Image(),toppingImage=new Image(),counterImage=new Image()
const crops=[
 [65,35,326,374,74,85],[474,80,298,299,50,50],[839,45,372,351,69,65],
 [30,480,392,270,71,49],[452,464,351,322,64,59],[894,488,268,266,27,27],
 [46,836,356,357,70,70],[462,805,308,386,63,79],[825,814,394,391,68,68]
]
function ready(img){return img.complete&&img.naturalWidth>0}
const starCrop=crops.pop()
function topping(c,t){
 const img=t>=8?specialImage:toppingImage
 if(!ready(img)){if(t>=0&&t<8)fruit(c,t);return}
 const [x,y,w,h,dw,dh]=t===-1?starCrop:crops[t]
 c.drawImage(img,x,y,w,h,-dw/2,-dh/2,dw,dh)
}
const swirls=new Map()
function rosette(c,k,star){
 if(!ready(toppingImage)){stamp(c,k,star);return}
 let id=k*2+Number(star)
 if(!swirls.has(id)){
   const pic=document.createElement('canvas')
   pic.width=pic.height=284
   const ctx=pic.getContext('2d')
   ctx.translate(142,142);ctx.scale(3.25,3.25)
   disc(ctx,1,4,37,grad(ctx,1,4,37,'#703722aa','#86413264','#90423400'),null,0,32)
   const shape=document.createElement('canvas');shape.width=shape.height=240
   const g=shape.getContext('2d')
   g.translate(120,120);g.scale(3.25,3.25)
   if(star)topping(g,-1)
   else{
     disc(g,0,1,26,grad(g,-9,-12,41,'#fff','#fffcf8','#f7ebdc','#cbab94'))
     disc(g,-7,-12,10,'#fff9',null,0,5,-.6)
   }
   if(k){
     const a=g.getImageData(0,0,240,240),p=a.data
     const dye=[[1,1,1],[1,.69,.77],[.68,.39,.28],[.67,.84,.5],[.83,.72,1]][k]
     for(let i=0;i<p.length;i+=4){
       if(!p[i+3])continue
       let shine=Math.max(0,(p[i+1]-232)/23)**2*.42
       for(let j=0;j<3;j++)p[i+j]=p[i+j]*(dye[j]+(1-dye[j])*shine)
     }
     g.putImageData(a,0,0)
   }
   ctx.drawImage(shape,-36.92,-36.92,73.84,73.84)
   swirls.set(id,pic)
 }
 c.drawImage(swirls.get(id),-43.7,-43.7,87.4,87.4)
}
function pastry(c,d,selected=-1,k=0){
 const surface=surfaceFor(k)
 c.save()
 if(k&&ready(sweets)){
   const cell=sweets.naturalWidth/2
   shadow(c,10*c.getTransform().a,7*c.getTransform().a)
   c.drawImage(sweets,(k-1)%2*cell,Math.floor((k-1)/2)*cell,cell,cell,12,12,576,576)
 }else if(ready(cakeImage)){
   let scale=c.getTransform().a
   shadow(c,11*scale,9*scale)
   c.drawImage(cakeImage,12,12,576,576)
 }else{
   disc(c,300,300,280,'#f6bac1',null,0,247)
   disc(c,300,300,220,'#ffdc98',null,0,163)
   disc(c,300,218,220,'#fffcf5',null,0,159)
 }
 c.restore()
 const x=a=>300+(a-300)*surface.r/213,y=a=>surface.y+(a-292)*surface.h/213
 for(let i=0;i<d.length;i++){
   let o=d[i]
   if(o.p){
     for(let [cx,cy,size,angle] of o.p)at(c,x(cx),y(cy),0,size,()=>{
       c.scale(1,.87);c.rotate(angle);rosette(c,o.color,o.star)
     })
   }else at(c,x(o.x),y(o.y),0,o.s,()=>{
     let r=[31,20,29,29,27,12,30,26][o.t]??Math.max(...crops[o.t].slice(4))*.41
     disc(c,1,6,r*1.36,grad(c,1,6,r*1.36,'#784122a6','#7f382661','#75392000'),null,0,r*1.1)
     c.save();c.rotate(o.a);topping(c,o.t);c.restore()

   })
 }
 if(d[selected]&&!d[selected].p)drawHandles(c,d[selected])
}
function onArt(){
 if(outside)return
 if(!s&&$('.request canvas'))sample()
 if(s&&step()>=3){draw();if(!gesture)panel()}
}
cakeImage.onload=toppingImage.onload=onArt
cakeImage.src='cake.webp';toppingImage.src='decor.webp';counterImage.src='shop.webp'
