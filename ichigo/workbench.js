// All hit tests and handles use the same coordinates as the 600-unit drawing surface.
function canvasPoint(e){
 const r=$('#stage').getBoundingClientRect()
 return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*600/r.height}
}
function centerOf(o){
 return {x:300+(o.x-300)*surface.r/213,y:surface.y+(o.y-292)*surface.h/213}
}
function handles(o){
 const u=600/($('#stage').getBoundingClientRect().width||600)
 const {x,y}=centerOf(o),r=Math.max(40*u,Math.max(...crops[o.t].slice(4))*.54*o.s+8*u)
 const side=x>465?-1:1
 const start=y-r*.707<17*u?0:-Math.PI/4
 const points=['rotate','resize'].map((type,i)=>{
   const a=start+i*Math.PI/2
   return {type,x:x+side*r*Math.cos(a),y:y+r*Math.sin(a),a:side===1?a:Math.PI-a}
 })
 return {x,y,r,u,points}
}
function drawHandles(c,o){
 const {x,y,r,u,points}=handles(o)
 c.save()
 c.setLineDash([4*u,4*u])
 disc(c,x,y,r,null,'#ffffffed',3.6*u)
 disc(c,x,y,r,null,'#c43e61',1.7*u)
 c.setLineDash([])
 for(const p of points){
  const rotate=p.type==='rotate'
  at(c,p.x,p.y,rotate?0:p.a,u,()=>{
   c.shadowColor='#70304855';c.shadowBlur=5*u;c.shadowOffsetY=2*u
   disc(c,0,0,14,rotate?'#de466a':'#248d84','#fff',2)
   c.shadowColor='transparent';c.lineJoin=c.lineCap='round'
   path(c,rotate?'M5 4 A6.4 6.4 0 1 1 5.5 -3 L1 -3 M5.5 -3 L5.5 -8':'M-8 0H8M-4 -4L-8 0L-4 4M4 -4L8 0L4 4',null,'#fff',2.2)
  })
 }
 c.restore()
}
function hitTopping(p){
 const radius=clamp(13*600/$('#stage').getBoundingClientRect().width,18,27)
 return s.design.findLastIndex(o=>{
  if(o.p)return false
  const {x,y}=centerOf(o),d=Math.max(...crops[o.t].slice(4))
  return Math.hypot(p.x-x,p.y-y)<=Math.max(radius,d*.49*o.s)
 })
}
function handleAt(p){
 const o=s.design[sel]
 if(!o||o.p)return
 const {x,y,u,points}=handles(o)
 const h=points.find(h=>Math.hypot(h.x-p.x,h.y-p.y)<19*u)
 if(!h)return
 return {type:h.type,x,y,dist:Math.hypot(p.x-x,p.y-y),start:Math.atan2(p.y-y,p.x-x),size:o.s,angle:o.a}
}
function transformItem(g,p){
 const o=s.design[sel],dx=p.x-g.x,dy=p.y-g.y
 const angle=g.angle+Math.atan2(dy,dx)-g.start
 const turning=g.type==='rotate'
 const value=turning?Math.round(Math.atan2(Math.sin(angle),Math.cos(angle))*180/Math.PI):clamp(Math.round(g.size*100*Math.hypot(dx,dy)/g.dist),40,160)
 const target=turning?'angle':'size'
 if(+$('#'+target).value===value)return
 if(!g.changed){checkpoint();g.changed=true}
 $('#'+target).value=value
 $('#'+target+'Text').textContent=value+(turning?'°':'%')
 if(turning)o.a=value*Math.PI/180
 else o.s=value/100
 requestEditFrame()
}
let editFrame=0
function requestEditFrame(){
 if(!editFrame)editFrame=requestAnimationFrame(()=>{
  editFrame=0
  if(!outside&&step()===3)draw()
 })
}

const stock=[
 {id:5,cost:25,name:'糖霜珍珠',en:'Sugar pearl'},
 {id:6,cost:25,name:'黄油曲奇',en:'Butter cookie'},
 {id:'r3',cost:40,name:'藤花紫丝带',en:'Lilac ribbon'},
 {id:'r4',cost:50,name:'莓果红丝带',en:'Berry ribbon'}
]
function ribbonOptions(){
 return '<div class="choice ribbons">'+ribbons.map((name,i)=>{
  const item=stock.find(a=>a.id==='r'+i)
  const locked=item&&!s.free&&!db.extras.includes(item.id)
  return btn('box'+i,'<span style="background:'+wrap[i]+';border-radius:8px;width:65%;height:13px"></span><span>'+name+'</span>'+(locked?'<small>'+icon('coin')+item.cost+'</small>':''),i===s.box?'selected':'')
 }).join('')+'</div>'
}
