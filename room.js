const T=THREE,V=T.Vector3,pi=Math.PI,S=new T.Scene,C=new T.OrthographicCamera(-6,6,6,-6,.1,90),R=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,preserveDrawingBuffer:true})
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const milk=0xfffaf2,wood=0xe9a971,blue=0x467ce0,pink=0xff879d,gold=0xffbc41,ink=0x223661,leaf=0x459b76
function group(x,y,z,parent=S){let g=new T.Group;g.position.set(x,y,z);parent.add(g);return g}
function mesh(p,g,c,x,y,z){let m=new T.Mesh(g,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const unitBall=new T.SphereGeometry(1,24,16),geometries=new Map()
function shared(key,make){if(!geometries.has(key))geometries.set(key,make());return geometries.get(key)}
function box(p,c,x,y,z,w,h,d,r=.035){return mesh(p,shared([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),c,x,y,z)}
function ball(p,c,x,y,z,a,b=a,d=a){let m=mesh(p,unitBall,c,x,y,z);m.scale.set(a,b,d);return m}
function cyl(p,c,x,y,z,r,h,b=r){return mesh(p,shared([r,b,h].join(),()=>new T.CylinderGeometry(r,b,h,32)),c,x,y,z)}
function paint(draw){let e=document.createElement('canvas');e.width=e.height=512;let a=e.getContext('2d');draw(a);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t})}
const hemi=new T.HemisphereLight(0xfffaff,0xffe3dc,1.85),sun=new T.DirectionalLight(0xfff0dc,2.05)
S.add(hemi,sun);sun.position.set(3,10,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.019;sun.shadow.bias=-.0002
let floor=group(0,0,0),left=group(-4,0,0),back=group(0,0,-3.5);left.rotation.y=pi/2
box(floor,0x6995d4,0,-.32,0,8.48,.55,7.48,.16)
for(let i=0;i<14;i++)box(floor,[0xf4cca6,0xf9d6b1,0xf8d0a7][i%3],0,-.075,i*.5-3.25,8,.15,.499,.018)
for(let [p,w] of [[left,7.4],[back,8.4]]){
box(p,0x85afe8,0,2.49,-.16,w,5.18,.36,.1);box(p,p===left?0xb2d7ff:0xd0e6ff,0,2.48,.018,w-.36,5,.06);box(p,milk,0,.13,.08,w-.35,.24,.1)}
function shade(p,x,z,w,d,opacity=.24,y=.009){let mat=paint(a=>{let g=a.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'#492945');g.addColorStop(1,'#45294b00');a.fillStyle=g;a.fillRect(0,0,512,512)});let m=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:mat.map,transparent:true,opacity,depthWrite:false}),x,y,z);m.rotation.x=-pi/2;m.castShadow=false}
shade(S,0,0,15,13,.4,-.72)
function plant(p,x,y,z,s=1){let g=group(x,y,z,p);g.scale.setScalar(s);cyl(g,milk,0,.27,0,.35,.54,.25);cyl(g,wood,0,.54,0,.31,.03);for(let i=0;i<10;i++){let t=group(0,.53,0,g);t.rotation.y=i*2.4;t.rotation.z=.25+i*.104;ball(t,[leaf,0x81c566,0x27977a][i%3],0,.41,0,.14,.48,.082)}}
let win=group(-.45,3.18,.12,left)
let sky=new T.MeshBasicMaterial({color:0x79ceff})
box(win,sky,0,0,0,3.45,2.44,.12);
for(let x of [-1.72,0,1.72])box(win,milk,x,0,.16,.12,2.6,.14)
for(let y of [-1.25,.03,1.25])box(win,milk,0,y,.16,3.58,.12,.13)
box(win,wood,0,-1.35,.22,3.95,.14,.52)
for(let i of [-1,1])for(let k=0;k<4;k++)box(win,k%2?0xffbccb:0xffd2df,i*(1.42+.17*k),0,.32+.045*(k%2),.24,2.87,.19,.09).rotation.z=.036*i
const desk=group(-3.08,0,.32);desk.rotation.y=pi/2
shade(desk,0,0,5,2);box(desk,wood,0,1.32,0,4.38,.19,1.59,.075)
for(let x of [-1.75,1.75]){box(desk,milk,x,.63,0,.69,1.26,1.32);for(let i=0;i<3;i++){box(desk,0xffe8cd,x,.24+i*.39,.68,.64,.35,.06);ball(desk,wood,x,.25+i*.39,.74,.07)}}
let pc=group(-.12,1.43,0,desk)
box(pc,milk,0,.28,0,.19,.55,.2);box(pc,milk,0,.04,0,.81,.08,.45)
box(pc,milk,0,.95,0,1.94,1.27,.18,.084)
let greeting=a=>{a.fillStyle='#376bee';a.fillRect(0,0,512,512);a.fillStyle='white';a.font='italic bold 116px Georgia';a.textAlign='center';a.fillText('Hello!',256,287);a.fillStyle='#ffe182';a.font='60px Arial';a.fillText('✦',411,163)};let display=paint(greeting)
box(pc,display,0,1,.1,1.78,1.01,.02,0);box(pc,0xb6d1ff,0,.05,.52,1.25,.08,.36)
for(let i=0;i<11;i++)for(let j=0;j<3;j++)box(pc,milk,i*.108-.54,.105,.41+j*.106,.092,.034,.088,.008)
plant(desk,-1.62,1.42,0,.72)
let lamp=group(1.54,1.45,.04,desk);cyl(lamp,gold,0,.04,0,.29,.1);cyl(lamp,gold,0,.47,0,.046,.87);let cap=cyl(lamp,0xffa22b,0,1,0,.18,.45,.4)
let light=new T.PointLight(0xffab50,0,4);light.position.set(0,.74,.08);lamp.add(light);ball(lamp,milk,0,.79,0,.17).castShadow=false
let chair=group(-1.67,0,.33);chair.rotation.y=-1.17;shade(chair,0,0,2,2)
for(let x of [-.37,.37])for(let z of [-.33,.33])cyl(chair,wood,x,.36,z,.06,.74).rotation.z=-x*.32
box(chair,blue,0,.79,0,1.15,.25,1.04,.12);box(chair,0x619af8,0,1.31,-.43,1.16,1,.23,.115).rotation.x=-.17
let scarf=group(-1.76,2.98,.18,back)
let dye=paint(a=>{a.fillStyle='#114396';a.fillRect(0,0,512,512);a.strokeStyle='#d5f6ff';a.lineWidth=5;a.strokeRect(16,16,480,480)
for(let i=0;i<5;i++)for(let j=0;j<5;j++){a.save();a.translate(72+i*92,72+j*92);for(let k=0;k<8;k++){a.rotate(pi/4);a.fillStyle=k%2?'#7abff9':'#effaff';a.beginPath();a.ellipse(0,23,6,19,0,0,7);a.fill()}a.restore()}
for(let i=0;i<33000;i++){a.fillStyle=Math.random()>.5?'#ffffff26':'#062a6445';a.fillRect(Math.random()*512,Math.random()*512,3,2)}})
 box(scarf,wood,0,1.22,0,2.75,.1,.1);for(let i=-10;i<=10;i++)box(scarf,milk,i*.108,-1.22,.04,.049,.14,.04)
let shelf=group(1.79,3.52,.36,back);box(shelf,wood,0,0,0,3.7,.15,.66)
for(let i=0;i<6;i++)box(shelf,[pink,gold,blue,milk][i%4],-1.5+i*.17,.41,0,.15,.57+i%3*.09,.44).rotation.z=i===5?-.22:0
plant(shelf,1.25,.08,0,.86);
let snapCam=group(.07,.48,.03,shelf)
box(snapCam,0xff72a5,0,0,0,1.16,.79,.43,.12)
box(snapCam,milk,0,-.15,.205,1.10,.42,.055,.025)
box(snapCam,0xff5094,-.31,.423,0,.23,.10,.19)
box(snapCam,milk,.32,.239,.226,.29,.14,.06)
for(let [r,z,col] of [[.32,.24,milk],[.265,.29,ink],[.18,.34,blue],[.137,.37,0x192449]])cyl(snapCam,col,-.075,0,z,r,.067).rotation.x=pi/2
ball(snapCam,milk,-.13,.066,.414,.05,.05,.015)

let bed=group(2.18,0,-1.71)
shade(bed,0,0,4,5);box(bed,wood,0,.36,0,2.62,.54,3.38,.13);box(bed,wood,0,.87,-1.51,2.64,1.66,.3,.15);box(bed,milk,0,.76,0,2.6,.47,3.26,.2)
let quilt=paint(a=>{a.fillStyle='#fff1ef';a.fillRect(0,0,512,512);a.fillStyle='#ff69898c';for(let i=0;i<6;i++){a.fillRect(i*86,0,43,512);a.fillRect(0,i*86,512,43)}})
box(bed,quilt,0,.94,.57,2.72,.43,2.26,.2);box(bed,0xffa6bb,0,1.12,-.45,2.74,.25,.44,.12)
for(let x of [-.59,.59])box(bed,milk,x,1.21,-1,1.16,.42,.79,.2).rotation.x=.42
plant(S,-3.16,0,2.72,1.28);plant(S,.15,0,-2.85,1.25)
let rug=group(.67,.04,1.27);shade(rug,0,0,5.5,5,.25,-.03)
for(let i=0;i<12;i++)ball(rug,0x689ef1,1.43*Math.sin(i*pi/6),0,1.43*Math.cos(i*pi/6),.59,.065,.59)
cyl(rug,0x689ef1,0,0,0,1.54,.1);cyl(rug,0xfff9e7,0,.06,0,1.38,.05)
let cat=group(.55,.14,1.34);cat.rotation.y=.4;shade(cat,0,0,2.38,1.55,.4)
let fur=0xffa04a;ball(cat,fur,.13,.32,0,.74,.39,.51)
let head=group(-.36,.44,.27,cat)
for(let i of [-1,1]){cyl(head,fur,.26*i,.31,0,.018,.37,.18).rotation.z=-i*.28;ball(cat,milk,i*.16-.3,.11,.64,.14,.105,.17)}
ball(head,fur,0,0,0,.47,.39,.39)
for(let i of [-1,1]){ball(head,ink,i*.176,.014,.36,.06,.019,.024);ball(head,milk,i*.066,-.102,.373,.096,.075,.035)}
ball(head,0x703e36,0,-.061,.409,.042,.03,.02)
for(let i=-1;i<=1;i++)ball(head,0xcb652a,i*.094,.261,.269,.029,.097,.023).rotation.x=-.7
for(let i=0;i<18;i++)ball(cat,i>13?milk:fur,.43+.5*Math.cos(i*.14),.14,.51*Math.sin(i*.14),.126)
function bloom(p,x,y,z,s){for(let i=0;i<5;i++)ball(p,milk,x+.16*Math.cos(i*1.257)*s,y+.16*Math.sin(i*1.257)*s,z,.125*s);ball(p,gold,x,y,z+.05,.13*s)}
let vase=group(3.15,0,1.13);shade(vase,0,0,1.6,1.6);cyl(vase,wood,0,.38,0,.24,.73,.35);cyl(vase,wood,0,.78,0,.69,.14);ball(vase,blue,0,1.13,0,.32,.36,.32);cyl(vase,blue,0,1.45,0,.16,.27)
for(let i=-1;i<=1;i++){cyl(vase,leaf,.14*i,1.75,0,.023,.78).rotation.z=-i*.41;bloom(vase,i*.32,i?1.98:2.29,0,.8)}
let clouds=[]
for(let [x,y,z] of [[-6.5,3,3],[6.6,4.8,-2.3]]){let g=group(x,y,z);clouds.push(g);for(let i=-1;i<=1;i++)ball(g,milk,i*.48,0,-i*.32,.49,i?.3:.54,.43).castShadow=false}
let yaw=.72,pitch=.52,zoom=1,dirty=true,lit=false,dark=false,wake=0,timer
function say(t){toast.textContent=t;clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',2200)}
function lighting(){document.body.classList.toggle('dark',dark);day.classList.toggle('on',!dark);night.classList.toggle('on',dark);sky.color.set(0xffffff);sky.map=dark?evening:morning;sky.needsUpdate=true;sun.intensity=dark?.5:2.05;sun.color.set(dark?0x7186ff:0xfff0dc);hemi.intensity=dark?.8:1.85;hemi.color.set(dark?0x8796fe:0xfffaff);light.intensity=lit?5:0;cap.material.emissive.set(lit?0xff8a10:0);dirty=true}
function mode(v){dark=v;lit=v;lighting()}
day.onclick=()=>mode(false);night.onclick=()=>mode(true)
let spots=[]
function pin(g,x,y,z,title,fn){let b=document.createElement('button');b.className='pin';b.innerHTML='<span>'+title+'</span>';b.ariaLabel=title;pins.append(b);b.onclick=fn;spots.push({b,g,v:g.localToWorld(new V(x,y,z)),fn})}
pin(scarf,0,.81,.14,"",()=>{show(...work());copy.insertAdjacentHTML("afterbegin",'<img src="'+(localPreview?previewRoot+'01.webp':'blue/preview/01.webp')+'" alt=Indigo>')})
pin(pc,-.65,1.32,.16,"",profile)
pin(lamp,0,1.3,0,'开关台灯',()=>{lit=!lit;lighting()})
pin(cat,0,1.1,0,'摸摸小猫',()=>{wake=performance.now()+1900;say(tr('Meow ~','喵 ～'))})
pin(win,0,.86,.3,'切换昼夜',()=>mode(!dark))
pin(snapCam,0,.68,.16,'Photo Booth',openBoothCard)
spots[spots.length-1].b.classList.add('photoPin')
// A lavender beading tray on the end of the bed.
const beadTray=group(1.98,1.19,-.27)
beadTray.rotation.y=-.15
box(beadTray,0xa592ed,0,.016,0,1.58,.105,1.02,.052)
box(beadTray,0xe2dbff,0,.072,0,1.47,.036,.92,.017)
for(let j=0;j<16;j++){
 const a=j*pi/8
 ball(beadTray,[milk,blue,0x85e3f0,milk,gold,pink,0x965ada,milk][j%8],-.18+.36*Math.sin(a),.166,.32*Math.cos(a),.074)
}
for(let j=0;j<6;j++)ball(beadTray,[gold,blue,pink,0xea2a4b,milk,0x75e7ce][j],.4+.153*(j%2),.164,-.19+.18*Math.floor(j/2),.073)
pin(beadTray,0,.21,.4,'Bead Lab',openBeadCard)
spots[spots.length-1].b.classList.add('beadPin')

function scale(k){zoom=T.MathUtils.clamp(zoom*k,.74,2.2);dirty=true}
plus.onclick=()=>scale(1.18);minus.onclick=()=>scale(.85);reset.onclick=()=>{yaw=.72;pitch=.52;zoom=1;dirty=true}
let pts=new Map,moved=0
function dist(){let [a,b]=pts.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);moved=pts.size>1?10:0}
view.onpointermove=e=>{let a=pts.get(e.pointerId);if(!a)return;let d=dist();pts.set(e.pointerId,e);let dx=e.x-a.x,dy=e.y-a.y;moved+=Math.abs(dx)+Math.abs(dy);if(d)scale(dist()/d);else{yaw=T.MathUtils.clamp(yaw-dx*.007,.04,1.53);pitch=T.MathUtils.clamp(pitch+dy*.006,.19,1.19)}dirty=true}
view.onpointercancel=e=>pts.delete(e.pointerId)
view.onpointerup=e=>{pts.delete(e.pointerId);if(moved>5)return;let ray=new T.Raycaster;ray.setFromCamera({x:e.x/innerWidth*2-1,y:1-e.y/innerHeight*2},C);let m=ray.intersectObjects(S.children,true)[0]?.object;while(m){let s=spots.find(o=>o.g===m);if(s)return s.fn();m=m.parent}}
view.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
onresize=()=>{R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.setSize(innerWidth,innerHeight);dirty=true};onresize()
function draw(){requestAnimationFrame(draw);let n=performance.now();if(wake){head.position.y=.44+.29*Math.min(1,Math.max(0,(wake-n)/400),Math.max(0,(n-wake+1900)/300));head.rotation.z=(head.position.y-.44)*.65;if(n>wake)wake=0;dirty=true}
if(!dirty||document.body.classList.contains("list"))return;dirty=false;let ratio=innerWidth/innerHeight,w=Math.max(12.6,ratio*(innerHeight<540?17:innerWidth<=960?15.8:13.9))/zoom
C.position.set(Math.sin(yaw)*Math.cos(pitch)*25,2+Math.sin(pitch)*25,Math.cos(yaw)*Math.cos(pitch)*25);C.lookAt(0,2,0);Object.assign(C,{left:-w/2,right:w/2,top:w/ratio/2,bottom:-w/ratio/2});C.updateProjectionMatrix();stars.forEach((s,i)=>{s.position.set(((i*.618)%1-.5)*w,((i*.279)%1-.5)*w/ratio,-38).applyQuaternion(C.quaternion).add(C.position)});R.render(S,C);firstPaint()
for(let {b,v} of spots){let p=v.clone().project(C);b.style.left=(p.x+1)*50+'%';b.style.top=(1-p.y)*50+'%'}}
// start below
// Draped cotton, with the original indigo textile from the project
let cloth=new T.PlaneGeometry(2.33,2.33,72,36),pos=cloth.attributes.position
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),y=pos.getY(i)
 pos.setZ(i,(1.3-y)*(.026*Math.sin(14*x+y*.4)+.018*Math.sin(7*x)))
 pos.setY(i,y+.02*Math.cos(14*x)*(1-y))
}
cloth.computeVertexNormals()
let fabric=mesh(scarf,cloth,dye,0,0,.08)
new T.TextureLoader().load(localPreview?window.previewIndigo:'blue/preview/01.webp',map=>{map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;fabric.material=new T.MeshStandardMaterial({map,side:T.DoubleSide});dirty=true})
function cord(p,pts,c,r){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new V(...v))),36,r,8,false),c,0,0,0)}
for(let i of [-1,1]){
box(scarf,wood,i*.85,1.22,.108,.09,.27,.07).rotation.z=i*.11
ball(scarf,0xa36539,i*.85,1.23,.148,.024)
}
let lights=[]
function garland(p,w,y,drop,count){
let points=[]
for(let i=0;i<=count;i++){
let x=i/count,h=y-drop*Math.sin(x*pi)
points.push([(x-.5)*w,h,.24])
if(i%2===1){let bulb=ball(p,0xffdd8a,(x-.5)*w,h-.09,.24,.083,.1,.083);bulb.castShadow=false;lights.push(bulb);cyl(p,wood,(x-.5)*w,h,.24,.038,.08)}
}
cord(p,points,0xba8756,.014)}
garland(back,7.65,4.93,.43,24)
garland(left,6.52,4.95,.25,20)
let glow=new T.PointLight(0xff9975,0,5);glow.position.set(2,3.7,-2.6);S.add(glow)
let moonlight=new T.PointLight(0x75cbff,0,5);moonlight.position.set(-3.35,3.55,.2);S.add(moonlight)
for(let j=0;j<3;j++){
let vine=group(1.38+j*.13,.31,.34,shelf),n=5+j*2
cord(vine,[[0,0,0],[.05,-.33,.07],[.08,-n*.15,.1]],leaf,.014)
for(let i=0;i<n;i++)ball(vine,i%2?0x59aa64:0x81c665,.06+(i%2?-.07:.07),-i*.15,.1,.074,.115,.043).rotation.z=i%2?-.7:.7
}
for(let i=0;i<48;i++){
let a=i*pi/24
box(rug,0xe0ecff,1.53*Math.cos(a),.066,1.53*Math.sin(a),.038,.012,.115,.006).rotation.y=-a
}
for(let i=0;i<9;i++)bloom(rug,1.17*Math.cos(i*pi*2/9),.096,1.17*Math.sin(i*pi*2/9),.28)
for(let i=0;i<3;i++){
box(desk,[pink,blue,0xffc85e][i],-1.54,1.475+i*.11,.47,.67,.104,.41,.02).rotation.y=i*.046
box(desk,milk,-1.51,1.475+i*.11,.68,.57,.064,.012)
}
let cup=group(1.06,1.42,.39,desk)
cyl(cup,pink,0,.16,0,.167,.31,.14);cyl(cup,0x8b5033,0,.319,0,.146,.01)
mesh(cup,new T.TorusGeometry(.09,.025,10,24),pink,.174,.18,0)
for(let i of [-1,1]){
ball(head,0xff8e79,.31*i,-.054,.278,.066,.036,.032)
for(let j of [-1,1])cord(head,[[.23*i,-.1,.34],[.39*i,-.093+j*.033,.33],[.53*i,-.09+j*.067,.315]],0x804d37,.008)
}
for(let i=0;i<3;i++)ball(cat,0xe37c2c,.08+i*.15,.635,.059,.037,.079,.22).rotation.x=-.22
let pillow=group(.13,1.44,-.73,bed);pillow.rotation.x=-.26
for(let i=0;i<6;i++)ball(pillow,0xffc444,.27*Math.cos(i*pi/3),.27*Math.sin(i*pi/3),0,.191,.19,.14)
ball(pillow,milk,0,0,.087,.216,.216,.132)
for(let i of [-1,1])ball(pillow,ink,i*.068,.023,.215,.018,.029,.016)
cord(pillow,[[-.043,-.04,.213],[0,-.065,.216],[.043,-.04,.213]],ink,.01)
for(let j=0;j<2;j++){
let card=group(-.18+j*.62,2.33+j*.16,.12,back)
card.rotation.z=j?.16:-.1
box(card,milk,0,0,0,.5,.66,.06)
box(card,j?0xff9bab:0x6495ff,0,.035,.038,.428,.481,.015)
bloom(card,0,.04,.06,.55)
box(card,0xfbd883,0,.32,.054,.21,.105,.026)
}
let stars=[]
for(let i=0;i<34;i++){
let s=ball(S,new T.MeshBasicMaterial({color:0xffefad}),0,0,0,i%3?.018:.034)
s.castShadow=false;stars.push(s)
}
const oldLight=lighting
lighting=()=>{oldLight();for(let bulb of lights)bulb.material.emissive.set(dark?0xffb13f:0x402000)
glow.intensity=dark?4:0;moonlight.intensity=dark?2.2:0
for(let s of stars)s.visible=dark
for(let c of clouds)c.visible=!dark
day.setAttribute('aria-pressed',!dark);night.setAttribute('aria-pressed',dark)}
refreshRoom=()=>{
let titles=zh?['白天','夜晚','背景音乐','放大','缩小','初始视角']:['Day','Night','Music','Zoom in','Zoom out','Reset view']
;[day,night,sound,plus,minus,reset].forEach((b,i)=>b.title=b.ariaLabel=titles[i])
let words=zh?['蓝绪共生','关于我','开关台灯','摸摸小猫','切换昼夜']:['Indigo & Emotions','About me','Desk lamp','Pet the cat','Day / Night']
words.push(tr("Photo Booth","电子大头贴机"),tr("Bead Lab","电子串珠"))
spots.forEach(({b},i)=>b.firstChild.textContent=b.ariaLabel=words[i])
let a=display.map.image.getContext('2d');greeting(a)
if(zh){a.fillStyle='#376bee';a.fillRect(0,0,512,512);a.fillStyle='white';a.font='bold 118px sans-serif';a.fillText('你好！',278,293)}
display.map.needsUpdate=true;display.emissiveMap=display.map;display.emissive.set(0x888888);display.needsUpdate=true;dirty=true
}

// Two tiny landscapes for the window
function landscape(n){
return paint(a=>{
let g=a.createLinearGradient(0,0,0,512)
g.addColorStop(0,n?'#172568':'#58aeff');g.addColorStop(1,n?'#b28dfa':'#fff8e7')
a.fillStyle=g;a.fillRect(0,0,512,512)
function circle(x,y,r,c){a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,7);a.fill()}
if(n){for(let j=1;j<46;j++)circle(j*137%512,j*89%320,j%3+1,'#fff6db');circle(358,132,50,'#ffedaa');circle(381,111,45,'#404192')}
else{circle(357,121,54,'#ffec95');for(let j=0;j<3;j++){for(let i=-1;i<=1;i++)circle(110+j*161+i*32,140+j*29,i?22:37,'white')}}
for(let j=0;j<3;j++){a.fillStyle=(n?['#6866b4','#434c97','#283972']:['#85c6cd','#60b5a0','#40937d'])[j];a.beginPath();a.moveTo(0,512);for(let i=0;i<=512;i++)a.lineTo(i,320+j*63+42*Math.sin(i*.014+j*2));a.lineTo(512,512);a.fill()}
for(let j=0;j<12;j++){let x=j*43,h=45+(j*73)%106;a.fillStyle=n?'#1d2e69':'#25796e';a.beginPath();a.moveTo(x-36,512);a.lineTo(x,512-h);a.lineTo(x+36,512);a.fill()}
}).map}
const morning=landscape(false),evening=landscape(true)
let haloMap=paint(a=>{let g=a.createRadialGradient(256,256,0,256,256,253);g.addColorStop(0,'#fff6ba');g.addColorStop(.22,'#ffbc5799');g.addColorStop(1,'#ff8c3000');a.fillStyle=g;a.fillRect(0,0,512,512)}).map
let halos=lights.map(b=>{let s=new T.Sprite(new T.SpriteMaterial({map:haloMap,blending:T.AdditiveBlending,depthWrite:false,opacity:.68}));s.position.copy(b.position);s.position.z+=.13;s.scale.setScalar(.63);b.parent.add(s);return s})
let glowLight=lighting
lighting=()=>{glowLight();halos.forEach(s=>s.visible=dark);spots[2].b.setAttribute('aria-pressed',lit)}
// Stitched chair and painted ceramic vase
for(let i of [-1,1])ball(chair,0x346ac6,i*.25,1.49,-.332,.052,.052,.046)
for(let j=0;j<10;j++){let a=2*pi*j/10;ball(vase,milk,.314*Math.sin(a),1.13,.314*Math.cos(a),.038)}
for(let y of [1.34,1.39,1.55])mesh(vase,new T.TorusGeometry(y===1.34?.257:y===1.39?.221:.159,.016,8,36),milk,0,y,0).rotation.x=pi/2
for(let i=0;i<6;i++){let x=-1.5+i*.17;for(let y of [.28,.34])box(shelf,0xffe4a9,x+(i===5?(y-.41)*.22:0),y,.225,.127,.02,.009,.004)}
// Fine grain along each floorboard
let grain=paint(a=>{a.fillStyle='#fffaf6';a.fillRect(0,0,512,512);for(let i=0;i<155;i++){let y=i*3.4;a.strokeStyle=i%3?'#b068381a':'#ffffffcc';a.lineWidth=1+i%4;a.beginPath();for(let x=0;x<=512;x+=4)a.lineTo(x,y+Math.sin(x*.018+i*.17)*6+Math.sin(x*.043)*2);a.stroke()}}).map
floor.children.slice(1,15).forEach(m=>{m.material.map=grain})
for(let i of [-1,1]){for(let j=0;j<3;j++)box(win,0xfff6ee,i*(1.44+j*.17),-.42,.46,.2,.11,.053).rotation.z=i*.075}
mode(document.body.classList.contains('dark'));refreshRoom();draw()
