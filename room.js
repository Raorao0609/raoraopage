const T=THREE,V=T.Vector3,pi=Math.PI,S=new T.Scene,C=new T.OrthographicCamera(-6,6,6,-6,.1,90),R=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,preserveDrawingBuffer:true})
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const milk=0xfffaf2,wood=0xe9a971,blue=0x467ce0,pink=0xff879d,gold=0xffbc41,ink=0x223661,leaf=0x459b76
function group(x,y,z,parent=S){let g=new T.Group;g.position.set(x,y,z);parent.add(g);return g}
function mesh(p,g,c,x,y,z){let m=new T.Mesh(g,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const unitBall=new T.SphereGeometry(1,16,11),geometries=new Map()
function shared(key,make){if(!geometries.has(key))geometries.set(key,make());return geometries.get(key)}
function box(p,c,x,y,z,w,h,d,r=.035){return mesh(p,shared([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,Math.max(w,h,d)<1.5||r<.05?1:2,r):new T.BoxGeometry(w,h,d)),c,x,y,z)}
function ball(p,c,x,y,z,a,b=a,d=a){let m=mesh(p,unitBall,c,x,y,z);m.scale.set(a,b,d);return m}
function cyl(p,c,x,y,z,r,h,b=r){return mesh(p,shared([r,b,h].join(),()=>new T.CylinderGeometry(r,b,h,32)),c,x,y,z)}
function paint(draw){let e=document.createElement('canvas');e.width=e.height=512;let a=e.getContext('2d');draw(a);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t})}
const hemi=new T.HemisphereLight(0xfffaff,0xffe3dc,1.85),sun=new T.DirectionalLight(0xfff0dc,2.05)
S.add(hemi,sun);sun.position.set(6,21,17);sun.target.position.set(0,5,0);S.add(sun.target);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-15,right:15,top:13,bottom:-13});sun.shadow.mapSize.setScalar(innerWidth<=680?1024:1536);sun.shadow.normalBias=.019;sun.shadow.bias=-.0002
let floor=group(0,0,0),left=group(-5.3,0,0),back=group(0,0,-4.5);left.rotation.y=pi/2
box(floor,0x6995d4,0,-.32,0,11.08,.55,9.48,.16)
for(let i=0;i<18;i++)box(floor,[0xf4cca6,0xf9d6b1,0xf8d0a7][i%3],0,-.075,i*.5-4.25,10.6,.15,.499,.018)
for(let [p,w] of [[left,9.4],[back,11]]){
box(p,0x85afe8,0,2.49,-.16,w,5.18,.36,.1);box(p,p===left?0xb2d7ff:0xd0e6ff,0,2.48,.018,w-.36,5,.06);box(p,milk,0,.13,.08,w-.35,.24,.1)}
function shade(p,x,z,w,d,opacity=.24,y=.009){let mat=shared("shade",()=>paint(a=>{let g=a.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'#492945');g.addColorStop(1,'#45294b00');a.fillStyle=g;a.fillRect(0,0,512,512)}));let m=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:mat.map,transparent:true,opacity,depthWrite:false}),x,y,z);m.rotation.x=-pi/2;m.castShadow=false}
function plant(p,x,y,z,s=1){let g=group(x,y,z,p);g.scale.setScalar(s);cyl(g,milk,0,.27,0,.35,.54,.25);cyl(g,wood,0,.54,0,.31,.03);for(let i=0;i<10;i++){let t=group(0,.53,0,g);t.rotation.y=i*2.4;t.rotation.z=.25+i*.104;ball(t,[leaf,0x81c566,0x27977a][i%3],0,.41,0,.14,.48,.082)}}
let win=group(-.45,3.18,.12,left)
let sky=new T.MeshBasicMaterial({color:0x79ceff})
box(win,sky,0,0,0,3.45,2.44,.12);
for(let x of [-1.72,0,1.72])box(win,milk,x,0,.16,.12,2.6,.14)
for(let y of [-1.25,.03,1.25])box(win,milk,0,y,.16,3.58,.12,.13)
box(win,wood,0,-1.35,.22,3.95,.14,.52)
for(let i of [-1,1])for(let k=0;k<4;k++)box(win,k%2?0xffbccb:0xffd2df,i*(1.42+.17*k),0,.32+.045*(k%2),.24,2.87,.19,.09).rotation.z=.036*i
const desk=group(-4.38,0,.32);desk.rotation.y=pi/2
shade(desk,0,0,5,2);box(desk,wood,0,1.32,0,4.38,.19,1.59,.075)
for(let x of [-1.75,1.75]){box(desk,milk,x,.63,0,.69,1.26,1.32);for(let i=0;i<3;i++){box(desk,0xffe8cd,x,.24+i*.39,.68,.64,.35,.06);ball(desk,wood,x,.25+i*.39,.74,.07)}}
let pc=group(-.12,1.43,0,desk)
box(pc,milk,0,.28,0,.19,.55,.2);box(pc,milk,0,.04,0,.81,.08,.45)
box(pc,milk,0,.95,0,1.94,1.27,.18,.084)
let greeting=a=>{a.fillStyle='#376bee';a.fillRect(0,0,512,512);a.fillStyle='white';a.font='italic bold 116px Georgia';a.textAlign='center';a.fillText('Hello!',256,287);a.fillStyle='#ffe182';a.font='60px Arial';a.fillText('✦',411,163)};let display=paint(greeting)
box(pc,display,0,1,.1,1.78,1.01,.02,0);const keyPad=group(0,.05,.52,pc)
box(keyPad,0xf495ba,0,0,0,1.34,.08,.44,.035)
for(let i=0;i<11;i++)for(let j=0;j<3;j++)box(keyPad,[0xffc7dd,milk,0xe1d4ff,milk,0xfaaaC5][(i+j*3)%5],i*.111-.555,.073,(j-1)*.125,.101,.074,.11,.018)
plant(desk,-1.62,1.42,0,.72)
let lamp=group(1.54,1.45,.04,desk);cyl(lamp,gold,0,.04,0,.29,.1);cyl(lamp,gold,0,.47,0,.046,.87);let cap=cyl(lamp,0xffa22b,0,1,0,.18,.45,.4)
let light=new T.PointLight(0xffab50,0,4);light.position.set(0,.74,.08);lamp.add(light);ball(lamp,milk,0,.79,0,.17).castShadow=false
let chair=group(-2.91,0,.33);chair.rotation.y=-1.17;shade(chair,0,0,2,2)
for(let x of [-.37,.37])for(let z of [-.33,.33])cyl(chair,wood,x,.36,z,.06,.74).rotation.z=-x*.32
box(chair,blue,0,.79,0,1.15,.25,1.04,.12);box(chair,0x619af8,0,1.31,-.43,1.16,1,.23,.115).rotation.x=-.17
let scarf=group(-2.08,2.98,.18,back)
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

let bed=group(2.01,0,-2.64)
shade(bed,0,0,4,5);box(bed,wood,0,.36,0,2.62,.54,3.38,.13);box(bed,wood,0,.87,-1.51,2.64,1.66,.3,.15);box(bed,milk,0,.76,0,2.6,.47,3.26,.2)
let quilt=paint(a=>{a.fillStyle='#fff1ef';a.fillRect(0,0,512,512);a.fillStyle='#ff69898c';for(let i=0;i<6;i++){a.fillRect(i*86,0,43,512);a.fillRect(0,i*86,512,43)}})
box(bed,quilt,0,.94,.57,2.72,.43,2.26,.2);box(bed,0xffa6bb,0,1.12,-.45,2.74,.25,.44,.12)
for(let x of [-.59,.59])box(bed,milk,x,1.21,-1,1.16,.42,.79,.2).rotation.x=.42
plant(S,-4.32,0,3.4,1.56);plant(S,-.03,0,-3.68,1.46)
let rug=group(-.63,.04,1.69);shade(rug,0,0,5.5,5,.25,-.03)
for(let i=0;i<12;i++)ball(rug,0x689ef1,1.43*Math.sin(i*pi/6),0,1.43*Math.cos(i*pi/6),.59,.065,.59)
cyl(rug,0x689ef1,0,0,0,1.54,.1);cyl(rug,0xfff9e7,0,.06,0,1.38,.05)
let cat=group(-.8,.14,1.8);cat.rotation.y=.4;shade(cat,0,0,2.38,1.55,.4)
let fur=0xffa04a;ball(cat,fur,.13,.32,0,.74,.39,.51)
let head=group(-.36,.44,.27,cat)
for(let i of [-1,1]){cyl(head,fur,.26*i,.31,0,.018,.37,.18).rotation.z=-i*.28;ball(cat,milk,i*.16-.3,.11,.64,.14,.105,.17)}
ball(head,fur,0,0,0,.47,.39,.39)
for(let i of [-1,1]){ball(head,ink,i*.176,.014,.36,.06,.019,.024);ball(head,milk,i*.066,-.102,.373,.096,.075,.035)}
ball(head,0x703e36,0,-.061,.409,.042,.03,.02)
for(let i=-1;i<=1;i++)ball(head,0xcb652a,i*.094,.261,.269,.029,.097,.023).rotation.x=-.7
for(let i=0;i<18;i++)ball(cat,i>13?milk:fur,.43+.5*Math.cos(i*.14),.14,.51*Math.sin(i*.14),.126)
function bloom(p,x,y,z,s){for(let i=0;i<5;i++)ball(p,milk,x+.16*Math.cos(i*1.257)*s,y+.16*Math.sin(i*1.257)*s,z,.125*s);ball(p,gold,x,y,z+.05,.13*s)}
let vase=group(4.29,0,-2.59);shade(vase,0,0,1.6,1.6);cyl(vase,wood,0,.38,0,.24,.73,.35);cyl(vase,wood,0,.78,0,.69,.14);ball(vase,blue,0,1.13,0,.32,.36,.32);cyl(vase,blue,0,1.45,0,.16,.27)
for(let i=-1;i<=1;i++){cyl(vase,leaf,.14*i,1.75,0,.023,.78).rotation.z=-i*.41;bloom(vase,i*.32,i?1.98:2.29,0,.8)}
let clouds=[]
for(let [x,y,z] of [[-8.2,3,3.65],[8.5,4.8,-3.5]]){let g=group(x,y,z);clouds.push(g);for(let i=-1;i<=1;i++)ball(g,milk,i*.48,0,-i*.32,.49,i?.3:.54,.43).castShadow=false}
let yaw=.72,pitch=.52,zoom=1,dirty=true,lit=false,dark=false,wake=0,timer
function say(t){toast.textContent=t;clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',2200)}
function lighting(){document.body.classList.toggle('dark',dark);day.classList.toggle('on',!dark);night.classList.toggle('on',dark);sky.color.set(0xffffff);sky.map=dark?evening:morning;sky.needsUpdate=true;sun.intensity=dark?.5:2.05;sun.color.set(dark?0x7186ff:0xfff0dc);hemi.intensity=dark?1.02:1.85;hemi.color.set(dark?0x8796fe:0xfffaff);light.intensity=lit?5:0;cap.material.emissive.set(lit?0xff8a10:0);dirty=true}
function mode(v){dark=v;lit=v;lighting()}
day.onclick=()=>mode(false);night.onclick=()=>mode(true)
let spots=[]
// Jewellery bench. Its local origin sits on the maple worktop.
const bench=group(3.15,1.39,2.34)
bench.rotation.y=.11
const lilac=0xa399ee, iris=0x7162cb,blush=0xff9dbd,peach=0xffcca3,brass=0xe89e39
shade(bench,0,0,5,3,.47,-1.37)
box(bench,wood,0,-.12,0,3.72,.24,1.98,.115)
box(bench,0xffdbb7,0,-.04,0,3.74,.10,2,.05)
for(let side of [-1,1]){
 let x=side*1.37
 box(bench,0xfffaf9,x,-.79,0,.74,1.18,1.52,.075)
 for(let j=0;j<3;j++){
  box(bench,[0xe1d9ff,0xc7bffa,lilac][j],x,-.41-.358*j,.766,.67,.326,.08,.038)
  ball(bench,brass,x,-.405-.358*j,.831,.062,.062,.042)
 }
}
let stool=group(.08,-1.39,1.48,bench)
shade(stool,0,0,1.65,1.65,.31)
for(let x of [-.29,.29])for(let z of [-.29,.29])cyl(stool,wood,x,.35,z,.056,.7,.072).rotation.z=-x*.34
cyl(stool,wood,0,.68,0,.47,.11)
ball(stool,lilac,0,.78,0,.525,.15,.525)
function hoop(g,c,x,y,z,r,t,flat=true){
 let m=mesh(g,shared('ring'+r+'-'+t,()=>new T.TorusGeometry(r,t,8,48)),c,x,y,z)
 if(flat)m.rotation.x=Math.PI/2
 return m
}
hoop(stool,0xe3daff,0,.78,0,.52,.013)
for(let i=0;i<6;i++)ball(stool,milk,.14*Math.cos(i*pi/3),.926,.14*Math.sin(i*pi/3),.105,.019,.105)
ball(stool,gold,0,.94,0,.077,.017,.077)
// Suede work mat, scalloped edging and guide
box(bench,iris,0,.037,.14,3.48,.062,1.49,.03)
box(bench,0xddd5ff,0,.072,.14,3.42,.02,1.43,.01)
box(bench,0xfff9ff,-.02,.093,.115,1.66,.045,1.28,.022)
const gemPalette=[0xf9f5ed,0x6fcaf7,0xff80ac,0xa48aff,0x62dac2,0xffc747,0x536bda,0xfe8569]
const drops=[]
function gem(x,y,z,r,k){
 drops.push([x,y,z,r,k])
}
// Two open ends, a golden clasp and a loose end of silk
let thread=[]
for(let j=0;j<21;j++){
 let a=-2.69+j*.269
 let x=.548*Math.sin(a),z=.105+.492*Math.cos(a)
 let y=.193
 thread.push([x,y,z]);gem(x,y,z,j%4===2?.062:.076,[0,1,5,0,2,3,5,4][j%8])
}
cord(bench,[[-.59,.128,-.44],...thread,[.62,.122,-.39],[.69,.124,.23],[.51,.125,.6]],brass,.009)
hoop(bench,brass,-.35,.136,-.391,.047,.012)
for(let i=0;i<5;i++)gem(.084*Math.cos(i*pi*.4),.19,.64+.084*Math.sin(i*pi*.4),.048,2)
gem(0,.229,.64,.052,5)
// Divided sorting tray
box(bench,lilac,-1.278,.134,.125,.842,.119,1.337,.055)
for(let j=0;j<6;j++){
 let x=-1.46+.368*(j%2),z=-.29+.421*Math.floor(j/2)
 box(bench,milk,x,.197,z,.345,.047,.392,.022)
 for(let i=0;i<4;i++)gem(x+(i%2-.5)*.151,.293,z+(Math.floor(i/2)-.5)*.17,.074,[2,3,1,4,5,0][j])
}
// A rack of coloured spools, a hanging chain and jewellery stand
for(let x of [-1.57,.23])cyl(bench,brass,x,.41,-.785,.035,.83)
cyl(bench,brass,-.67,.709,-.785,.032,1.94).rotation.z=pi/2
for(let j=0;j<5;j++){
 let x=-1.32+.325*j
 cyl(bench,gemPalette[[2,5,4,1,3][j]],x,.71,-.785,.16,.248).rotation.z=pi/2
 for(let k=-3;k<=3;k++)hoop(bench,gemPalette[[2,5,4,1,3][j]],x+k*.031,.71,-.785,.16,.007,false).rotation.y=pi/2
 for(let a of [-1,1])cyl(bench,0xffe5c5,x+.127*a,.71,-.785,.195,.03).rotation.z=pi/2
}
box(bench,wood,-.66,.13,-.79,2.04,.19,.34,.06)
for(let j=0;j<6;j++){
 const x=-1.47+j*.321
 cyl(bench,gemPalette[j],x,.335,-.79,.126,.23)
 cyl(bench,milk,x,.468,-.79,.135,.046)
}
cyl(bench,brass,1.04,.107,-.759,.29,.14)
cyl(bench,brass,1.04,.72,-.759,.032,1.16)
cyl(bench,brass,1.04,1.287,-.759,.038,1.28).rotation.z=pi/2
for(let side of [-1,1]){
 ball(bench,brass,1.04+.64*side,1.287,-.759,.064)
 let chain=[]
 for(let j=0;j<=18;j++){
  let angle=pi*j/18
  let x=1.04+.32*side-.215*Math.cos(angle),y=1.32-(side===1?.61:.83)*Math.sin(angle)
  chain.push([x,y,-.705])
  if(j>3&&j<15)gem(x,y,-.705,.049,j%2?0:side===1?2:1)
 }
 cord(bench,chain,brass,.012)
 hoop(bench,brass,1.04+.32*side,side===1?.594:.372,-.705,.074,.016,false)
}
// Wire cutters and two sample strands
for(let j=0;j<13;j++)box(bench,0xb3a3ed,-.71+.116*j,.119,-.472,.009,.005,j%3===0?.068:.034,0)
let tool=group(1.338,.143,-.138,bench);tool.rotation.y=-.29
for(let side of [-1,1]){
 cord(tool,[[0,0,0],[side*.105,0,.157],[side*.121,0,.4]],0xff71a4,.045)
 ball(tool,0xff71a4,side*.121,0,.4,.045)
 box(tool,0x7786a1,side*.05,0,-.12,.054,.046,.31,.02).rotation.y=side*.21
}
ball(tool,brass,0,.025,0,.062,.032,.062)
for(let i=0;i<5;i++)gem(.98+(i%3)*.18,.167,.49+.18*Math.floor(i/3),.078,[2,1,0,5,3][i])
const profilePoints=[]
for(let i=0;i<=16;i++){
 const theta=.205+(pi-.41)*i/16
 profilePoints.push(new T.Vector2(Math.sin(theta),-Math.cos(theta)))
}
profilePoints.push(profilePoints[0].clone())
const drilled=new T.LatheGeometry(profilePoints,24)
const jewel=new T.InstancedMesh(drilled,new T.MeshStandardMaterial({roughness:.18,metalness:.115}),drops.length)
let transform=new T.Object3D()
drops.forEach(([x,y,z,r,k],i)=>{transform.position.set(x,y,z);transform.rotation.set(i<21?0:i<27?.1:i<51?.18+i%3*.12:1.55,0,i<21?pi/2:0)
 if(i<21)transform.rotation.y=-2.69+i*.269
 if(i>=73)transform.rotation.x=.2+i%3*.19
 transform.scale.setScalar(r);transform.updateMatrix();jewel.setMatrixAt(i,transform.matrix);jewel.setColorAt(i,new T.Color(gemPalette[k]))})
jewel.castShadow=jewel.receiveShadow=true;bench.add(jewel)
let detailLamp=new T.PointLight(0xffe4cd,1.65,4)
detailLamp.position.set(-.22,2.45,.74);bench.add(detailLamp)
// The pastry cart in the kitchen. Keep its anchor in the same space as the model.
const cart=group(-2.23,0,3.70)
cart.rotation.y=.26
{
 const rose=0xf75171, cream=0xfff9ed, berry=0xdb2442, pastel=0xffacc0
 shade(cart,0,0,3.1,1.75,.48)
 box(cart,pastel,0,.61,0,1.95,.65,.92,.09)
 box(cart,cream,0,.91,0,2.1,.115,1.08,.045)
 box(cart,rose,0,.96,0,2.12,.056,1.1,.027)
 box(cart,cream,0,.994,0,2.04,.04,1.03,.02)
 for(let i=-5;i<=5;i++){
  const col=i%2?cream:rose
  box(cart,col,i*.182,.831,.475,.184,.153,.075,.023)
  ball(cart,col,i*.182,.76,.474,.092,.087,.04)
 }
 for(let d of [-1,1]){
  for(let z of [-.47,.47]){
   const wheel=group(.70*d,.294,z,cart)
   mesh(wheel,new T.TorusGeometry(.256,.041,8,26),rose,0,0,0)
   for(let j=0;j<4;j++)box(wheel,milk,0,0,0,.034,.48,.035,.008).rotation.z=j*pi/4
   ball(wheel,brass,0,0,.025,.072,.072,.062)
  }
  box(cart,brass,-1.077,.91,d*.355,.043,.51,.043,.018).rotation.z=.72
 }
 cyl(cart,wood,-1.235,1.095,0,.052,.8).rotation.x=pi/2
 // Fluted cake stand, two sponge layers, piped cream and berries.
 const plate=group(-.34,1.013,0,cart)
 cyl(plate,brass,0,.025,0,.19,.05,.26)
 cyl(plate,cream,0,.107,0,.074,.18,.11)
 cyl(plate,cream,0,.205,0,.486,.07,.43)
 cyl(plate,brass,0,.222,0,.49,.018)
 for(let [y,h,r,col] of [[.309,.14,.406,0xffc581],[.414,.083,.411,cream],[.512,.127,.406,0xffc581],[.598,.089,.421,cream]])cyl(plate,col,0,y,0,r,h)
 for(let i=0;i<12;i++){
  const a=i*pi/6,x=Math.cos(a),z=Math.sin(a)
  ball(plate,rose,x*.393,.414,z*.393,.045,.043,.045)
  ball(plate,cream,x*.365,.605,z*.365,.072,.068+(i%3)*.023,.072)
  if(i%2)ball(plate,cream,x*.30,.694,z*.30,.09,.095,.09)
  else{
   const fruit=group(x*.29,.73,z*.29,plate)
   fruit.rotation.y=pi/2-a;fruit.rotation.x=.22
   ball(fruit,berry,0,0,0,.085,.117,.085)
   for(let d of [-1,1])ball(fruit,leaf,.041*d,.095,0,.066,.023,.045).rotation.z=.3*d
  }
 }
 ball(plate,cream,0,.705,0,.156,.099,.156)
 ball(plate,rose,0,.851,0,.119,.155,.119)
 for(let i=0;i<3;i++)ball(plate,leaf,0,.979,0,.139,.027,.046).rotation.y=i*pi/3
 let sweets=group(.581,1.04,0,cart)
 cyl(sweets,cream,0,.007,0,.313,.059)
 for(let i=0;i<3;i++){
  let mac=group((i-1)*.025,.114+.159*i,0,sweets),col=[lilac,0x89d6bd,pastel][i]
  mac.rotation.y=i*.8
  cyl(mac,milk,0,0,0,.188,.046)
  for(let d of [-1,1])ball(mac,col,0,d*.044,0,.208,.051,.208)
 }
 bloom(cart,0,.498,.48,.62)
}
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
garland(back,10.1,4.93,.43,32)
garland(left,8.5,4.95,.25,26)
let glow=new T.PointLight(0xff9975,0,5);glow.position.set(2,3.7,-3.6);S.add(glow)
let moonlight=new T.PointLight(0x75cbff,0,5);moonlight.position.set(-4.65,3.55,.2);S.add(moonlight)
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
inside.intensity=dark?6.8:.73;bakeLight.intensity=dark?6.7:0;fillLamp.intensity=dark?7.7:0;detailLamp.intensity=dark?5.1:1.65;glow.intensity=dark?4:0;moonlight.intensity=dark?2.2:0
for(let s of stars)s.visible=dark
for(let c of clouds)c.visible=!dark
day.setAttribute('aria-pressed',!dark);night.setAttribute('aria-pressed',dark)}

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
// Stitched chair and painted ceramic vase
for(let i of [-1,1])ball(chair,0x346ac6,i*.25,1.49,-.332,.052,.052,.046)
for(let j=0;j<10;j++){let a=2*pi*j/10;ball(vase,milk,.314*Math.sin(a),1.13,.314*Math.cos(a),.038)}
for(let y of [1.34,1.39,1.55])mesh(vase,new T.TorusGeometry(y===1.34?.257:y===1.39?.221:.159,.016,8,36),milk,0,y,0).rotation.x=pi/2
for(let i=0;i<6;i++){let x=-1.5+i*.17;for(let y of [.28,.34])box(shelf,0xffe4a9,x+(i===5?(y-.41)*.22:0),y,.225,.127,.02,.009,.004)}
// Fine grain along each floorboard
let grain=paint(a=>{a.fillStyle='#fffaf6';a.fillRect(0,0,512,512);for(let i=0;i<155;i++){let y=i*3.4;a.strokeStyle=i%3?'#b068381a':'#ffffffcc';a.lineWidth=1+i%4;a.beginPath();for(let x=0;x<=512;x+=4)a.lineTo(x,y+Math.sin(x*.018+i*.17)*6+Math.sin(x*.043)*2);a.stroke()}}).map
floor.children.slice(1,19).forEach(m=>{m.material.map=grain})
for(let i of [-1,1]){for(let j=0;j<3;j++)box(win,0xfff6ee,i*(1.44+j*.17),-.42,.46,.2,.11,.053).rotation.z=i*.075}

// Reading nook, flower clock and a miniature textile sampler
let library=group(-4.14,.02,-3.8)
shade(library,0,0,2.4,1.7,.41)
for(let x of [-.79,.79])box(library,wood,x,1.06,0,.105,2.12,.89)
for(let y of [.15,.8,1.46,2.1])box(library,wood,0,y,0,1.71,.107,.9)
box(library,0xb77653,0,1.13,-.404,1.58,1.93,.085)
for(let j=0;j<2;j++)for(let i=0;i<8;i++){
 let x=-.632+i*.173,height=.4+((i*7+j)%5)*.035
 box(library,[milk,blue,pink,leaf,0xffbe49,lilac][(i+3*j)%6],x,.86+.66*j+height/2,.133,.154,height,.536,.018)
 box(library,milk,x,.97+.66*j,.408,.104,.023,.012)
}
for(let i of [-1,1]){
 box(library,0xffd5ac,.36*i,.476,.079,.67,.49,.66,.04)
 box(library,milk,.36*i,.5,.426,.32,.159,.042)
 box(library,wood,.36*i,.5,.451,.18,.045,.014)
}
plant(library,-.21,2.16,0,1.04)
let clock=group(4.34,3.07,.18,back)
for(let i=0;i<12;i++){
 let a=i*pi/6
 ball(clock,0xffb044,.55*Math.sin(a),.55*Math.cos(a),0,.178,.178,.09)
 ball(clock,ink,.435*Math.sin(a),.435*Math.cos(a),.17,.026)
}
cyl(clock,milk,0,0,.067,.51,.193).rotation.x=pi/2
cord(clock,[[-.22,.138,.183],[0,0,.183],[.28,.18,.183]],ink,.022)
ball(clock,pink,0,0,.195,.057)
let frame=group(-3.44,3.11,.103,left)
box(frame,wood,0,0,0,1.29,1.64,.13)
box(frame,milk,0,0,.072,1.15,1.5,.054)
box(frame,0x5f93e9,0,0,.111,.992,1.32,.031)
for(let j=0;j<3;j++)bloom(frame,(j-1)*.261,.33-.34*j,.154,.81)
// The stair, landing and both storeys share one world coordinate system.
const rooms=[group(-6.35,5.64,0),group(-6.35,0,0),group(6.35,0,0)]
const [bedroom,studio,kitchen]=rooms
for(const child of [...S.children]){
 if(child!==sun.target&&!rooms.includes(child)&&!child.isLight&&!clouds.includes(child)&&!stars.includes(child))bedroom.add(child)
}
studio.add(bench);bench.position.set(-2.62,1.39,1.11);bench.rotation.y=.27
kitchen.add(cart);cart.position.set(.8,.018,2.32);cart.scale.setScalar(1.42);cart.rotation.y=.13
rug.position.set(-.01,.04,1.11);cat.position.set(-.1,.14,1.25)
const mint=0x79d9c3,rosePink=0xf06488,creamWhite=0xfffbfd,skyBlue=0x7dbbff
const colors=[rosePink,lilac,mint,gold,skyBlue,blush]
const shell=group(0,0,0),stairs=group(0,0,0,shell)
const denim=0x476ec4,skyTrim=0x83acf4,cedar=0xbd7043,biscuit=0xffdfb6
const workWall=group(0,0,-4.5,studio),cookWall=group(0,0,-4.5,kitchen)
function barBetween(p,c,a,b,w,d=w){
 const v=new V(...a),u=new V(...b),m=v.clone().lerp(u,.5)
 let o=box(p,c,m.x,m.y,m.z,w,v.distanceTo(u),d,Math.min(.035,w*.45))
 o.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return o
}
function panel(p,pts,c,x,y,z,d=.14){
 const sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)))
 sh.closePath()
 return mesh(p,new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}),c,x,y,z)
}
function flowerBox(p,x,y,z,w,col){
 const g=group(x,y,z,p)
 box(g,col,0,0,0,w,.42,.51,.07)
 box(g,milk,0,.21,0,w+.08,.086,.59)
 for(let i=0;i<Math.floor(w/.39);i++){
  let t=-w/2+.26+i*.39,h=.4+.17*Math.cos(i*4)
  ball(g,i%2?0x3d9c79:0x83bd50,t,.36,0,.237,.237,.205)
  for(let d of [-1,1])ball(g,leaf,t+d*.11,h+.03,.04,.082,.26,.092).rotation.z=d*.7
  let flower=group(t,h+.171,.17,g);flower.rotation.x=-.22
  for(let j=0;j<5;j++)ball(flower,[milk,0xff6793,gold][i%3],.101*Math.sin(j*1.257),.101*Math.cos(j*1.257),0,.088)
  ball(flower,gold,0,0,.065,.07)
 }
}
function gardenDoor(parent,x,y,z,w,h){
 const g=group(x,y,z,parent),r=w/2
 const shape=new T.Shape()
 shape.moveTo(-r,0);shape.lineTo(r,0);shape.lineTo(r,h)
 shape.absarc(0,h,r,0,pi,false);shape.closePath()
 const panes=new T.ShapeGeometry(shape,24)
 const v=panes.attributes.position,uv=panes.attributes.uv
 for(let j=0;j<v.count;j++)uv.setXY(j,(v.getX(j)+r)/w,v.getY(j)/(h+r))
 mesh(g,panes,sky,0,0,.054).castShadow=false
 const points=[]
 for(let j=0;j<=22;j++)points.push([r*Math.cos(pi*j/22),h+r*Math.sin(pi*j/22),.119])
 cord(g,points,milk,.101)
 for(const d of [-1,0,1])box(g,milk,d*r,h/2,.106,.136,h,.127)
 box(g,milk,0,h,.096,w,.117,.13)
 for(let j=1;j<4;j++)barBetween(g,milk,[0,h,.11],[r*Math.cos(j*pi/4),h+r*Math.sin(j*pi/4),.11],.08)
 box(g,milk,0,.02,.1,w+.23,.14,.24)
 box(g,milk,0,h*.41,.109,w,.092,.12)
 return g
}
// One continuous foundation, open on the visitor's side.
box(shell,0x577cc9,0,-.46,0,24.12,.74,10.18,.23)
box(shell,biscuit,0,-.164,0,23.98,.19,10.04,.089)
for(let j=0;j<19;j++){
 const plank=box(shell,[0xf5c99c,0xffd6ad,0xf3be93][j%3],-5.37,-.07,j*.5-4.25,12.85,.137,.498,.012)
 plank.material.map=grain
}
shade(shell,0,.45,38,17,.41,-.91)
const tiles=paint(a=>{
 a.fillStyle='#fff7fa';a.fillRect(0,0,512,512)
 a.fillStyle='#ffcad6'
 for(let i=0;i<12;i++)for(let j=0;j<11;j++)if((i+j)%2)a.fillRect(i*512/12,j*512/11,512/12,512/11)
})
box(kitchen,tiles,0,-.038,.25,10.72,.093,9.5,0)
box(shell,wood,1.014,.018,.25,.128,.06,9.48)
box(workWall,0xded8ff,0,2.56,-.103,10.86,5.18,.33)
box(workWall,milk,0,.155,.095,10.65,.31,.13)
// Corner support for the exposed edge of the loft, and a carved bracket.
box(studio,wood,5.209,2.531,4.368,.24,5.127,.266,.056)
for(let y of [.214,4.859])box(studio,biscuit,5.209,y,4.368,.408,.35,.44,.063)
barBetween(studio,wood,[5.18,4.35,4.368],[4.72,5.046,4.368],.156)
const sideStudio=group(-5.3,0,.25,studio);sideStudio.rotation.y=pi/2
box(sideStudio,0xbca9ed,0,2.56,-.14,9.74,5.21,.37)
box(sideStudio,0xe6dfff,0,2.56,.008,9.37,5.04,.097)
box(sideStudio,wood,0,.159,.105,9.49,.321,.102)
for(let x of [-1.83,1.83])gardenDoor(sideStudio,x,.82,.092,3.24,2.28)
flowerBox(sideStudio,1.81,.63,.335,3.24,lilac)
for(let x of [-5.29,5.29]){
 box(studio,wood,x,2.56,-4.31,.216,5.24,.22)
 box(studio,milk,x,2.56,-4.26,.116,5.24,.26)
}
box(studio,lilac,-5.3,2.58,4.89,.45,5.23,.29,.09)
box(studio,wood,-5.3,5.115,4.61,.54,.241,1.003)
box(studio,wood,-5.3,5.059,.25,.5,.198,9.69)
garland(workWall,10.19,4.92,.33,24)
plant(studio,-4.58,0,4.035,1.02)
// Front-open gable. The cut edges are finished in maple and cornflower-blue tiles.
{
 const end=group(0,0,0,back)
 panel(end,[[-5.5,5],[0,8.35],[5.5,5]],0xcce9ff,0,0,-.27,.31)
 const oculus=group(0,6.128,.154,end)
 mesh(oculus,new T.CircleGeometry(.865,48),sky,0,0,.07)
 hoop(oculus,wood,0,0,.085,.92,.101,false)
 hoop(oculus,milk,0,0,.13,.836,.061,false)
 for(let j=0;j<2;j++)box(oculus,milk,0,0,.166,.08,1.63,.083).rotation.z=j*pi/2
 for(let d of [-1,1]){
  const eave=group(0,8.37,-3.728,bedroom)
  eave.rotation.z=-d*Math.atan(.6)
  box(eave,denim,d*3.51,0,0,7.16,.34,2.64,.133)
  box(eave,milk,d*3.49,-.18,1.247,7.03,.116,.143)
  for(let j=0;j<4;j++)box(eave,[skyTrim,0x6894ee][j%2],d*(.92+1.725*j),.183,.037,1.717,.183,2.73,.078)
  for(let j=0;j<16;j++)ball(eave,0x527dd9,d*(.22+.432*j),.004,1.277,.223,.174,.222)
  box(end,wood,d*3.431,4.56,.156,.14,.97,.16)
  barBetween(end,biscuit,[d*5.21,4.924,.28],[d*3.48,4.075,.28],.134)
 }
 cyl(bedroom,denim,0,8.486,-3.715,.251,2.897).rotation.x=pi/2
 box(bedroom,skyTrim,-5.369,5.068,-.17,.556,.26,9.14,.105)
 box(bedroom,wood,0,-.211,4.493,10.91,.368,.181,.07)
 box(bedroom,milk,0,-.147,4.596,10.84,.076,.053)
 // Low reading seat and upstairs balustrade, with the entry open at the landing.
 const nook=group(3.801,0,1.366,bedroom);nook.rotation.y=-.47
 for(let x of [-.65,.65])for(let z of [-.36,.36])cyl(nook,wood,x,.22,z,.092,.424)
 box(nook,0x91befb,0,.53,0,1.83,.462,1.21,.214)
 box(nook,0x739fe6,0,.964,-.454,1.831,.994,.348,.161)
 box(nook,blush,-.29,1,-.13,.688,.644,.302,.14).rotation.z=-.26
 for(let i=0;i<2;i++)box(nook,i?milk:iris,.368,.782+i*.056,.11,.49,.051,.496,.018).rotation.y=.124*i
 for(let j=0;j<10;j++)cyl(bedroom,milk,5.178,.505,-2.16+.714*j,.051,1.002)
 box(bedroom,wood,5.178,1.051,1.044,.181,.156,6.707,.069)
 for(let j=0;j<2;j++)ball(bedroom,brass,5.178,1.143,j?4.264:-2.169,.119)
 vase.position.set(4.264,0,-1.15)
}
// The top landing opens directly into the attic. Below it is a walk-through arch.
{
 const count=16,rise=5.64/count,run=6.74/count
 box(stairs,0xffd69d,0,5.43,-3.513,2.35,.404,2.066)
 box(stairs,0x92b8ff,0,4.702,-4.578,2.205,9.45,.32)
 gardenDoor(stairs,0,5.804,-4.38,1.52,2.126)
 box(stairs,denim,0,9.38,-4.384,2.587,.222,.899)
 for(let i=0;i<count;i++){
  let z=4.243-(i+.5)*run,y=(i+1)*rise
  box(stairs,0xffebcd,0,y-rise*.62,z,2.013,rise*1.24,run+.012)
  box(stairs,wood,0,y-.037,z,2.073,.1,run+.082)
  box(stairs,0x628be5,0,y+.017,z+.012,1.071,.022,run+.031,.009)
  box(stairs,0x527ad5,0,y-rise*.5,z+run*.5+.013,1.071,rise-.068,.026,.009)
  for(let d of [-1,1]){
   if(i%2===0||i===15)cyl(stairs,milk,d*.919,y+.482,z,.048,.981)
   if(i===0||i===15)ball(stairs,brass,d*.92,y+1.01,z,.124)
  }
 }
 for(let d of [-1,1]){
  barBetween(stairs,wood,[d*.919,1.29,4.113],[d*.919,6.643,-2.32],.143)
  barBetween(stairs,cedar,[d*.855,.016,3.726],[d*.855,5.227,-2.535],.19,.209)
  let post=group(d*1.043,0,-3.22,stairs);post.rotation.y=pi/2
  for(let k of [-1,1])box(post,wood,k*1.065,2.618,0,.232,5.236,.25)
  let arc=[]
  for(let k=0;k<=20;k++)arc.push([1.078*Math.cos(k*pi/20),3.86+1.078*Math.sin(k*pi/20),0])
  cord(post,arc,wood,.141)
 }
 for(let j=0;j<4;j++)cyl(stairs,milk,1.014,6.154,-2.602-j*.552,.052,1.018)
 box(stairs,wood,1.014,6.65,-3.43,.142,.154,1.956)
}
// Single-storey pastry wing, with a tiled backsplash and a projecting striped awning.
{
 const glaze=paint(a=>{
  a.fillStyle='#ffe2df';a.fillRect(0,0,512,512)
  for(let x=0;x<12;x++)for(let y=0;y<6;y++){
   a.fillStyle=(x+y)%3?'#fff9fa':'#fff0f5';a.fillRect(x*42.67+1,y*85.33+2,40.67,81.33)
  }
 })
 box(cookWall,0xf692a4,0,2.94,-.145,10.887,5.963,.39,.103)
 box(cookWall,glaze,0,2.66,.05,10.577,5.23,.075,.032)
 box(cookWall,0xdd677b,0,5.848,-.068,11.228,.33,1.36,.136)
 box(cookWall,milk,0,5.665,.57,11.14,.121,.218)
 for(let i=0;i<23;i++){
  let x=(i-11)*.473,c=i%2?milk:0xf4587b
  box(cookWall,c,x,5.201,.713,.474,.135,1.526,.058).rotation.x=.38
  ball(cookWall,c,x,4.87,1.418,.241,.25,.089)
 }
 const chimney=group(3.861,5.91,-4.565,kitchen)
 box(chimney,0xe69181,0,.706,0,.986,1.61,.92,.092)
 for(let i=0;i<4;i++)box(chimney,0xffc499,i%2?.143:-.175,.306+.282*i,.461,.449,.183,.025)
 box(chimney,0xc15b69,0,1.57,0,1.185,.255,1.158,.091)
 box(chimney,ink,0,1.702,0,.756,.025,.772)
 const rail=group(5.309,0,.25,kitchen);rail.rotation.y=-pi/2
 box(rail,0xffb1c1,0,.663,0,9.582,1.318,.231,.094)
 box(rail,milk,0,1.319,0,9.64,.161,.364,.067)
 flowerBox(rail,2.058,1.591,-.012,3.739,0xf7819a)
 flowerBox(kitchen,3.788,.277,4.587,2.801,0xff8a9d)
 plant(kitchen,-4.502,.011,3.796,1.21)
}
clouds[0].position.set(-13.458,8.126,-2.026)
clouds[1].position.set(6.98,10.614,-3.968)
clouds.forEach(o=>o.scale.setScalar(1.375))
glow.position.set(-4.6,8.764,-2.95);moonlight.position.set(-10.25,9.201,.036)
function drawers(p,x,z,w,h,d,col,n){
 let unit=group(x,0,z,p)
 shade(unit,0,0,w+1,d+1,.43,.02)
 box(unit,milk,0,h/2,0,w,h,d,.07)
 box(unit,wood,0,h,0,w+.11,.13,d+.12,.053)
 for(let k=0;k<n;k++)for(let j=0;j<2;j++){
  let u=w/n*(k-(n-1)/2),v=h*(.28+.45*j)
  box(unit,col,u,v,d*.5,w/n-.073,.42*h,.11,.05)
  box(unit,brass,u,v,d*.5+.084,.32,.063,.08,.03)
 }
 return unit
}
function sign(p,x,y,z,label,c,sz=1){
 let paper=paint(a=>{
  a.fillStyle=c;a.fillRect(0,0,512,512);a.strokeStyle='white';a.lineWidth=6
  a.strokeRect(18,23,476,466);a.fillStyle='white';a.textAlign='center'
  a.scale(1,2.4);a.font='italic bold 82px Georgia';a.fillText(label,256,133,435)
 })
 box(p,paper,x,y,z,sz*1.98,sz*.74,.08,.025)
}
function jar(p,x,y,z,c,s=1){
 let g=group(x,y,z,p);g.scale.setScalar(s)
 cyl(g,c,0,.28,0,.222,.48);cyl(g,milk,0,.544,0,.243,.088)
 ball(g,brass,0,.61,0,.065);box(g,milk,0,.283,.215,.24,.148,.025,.012)
}
// A ribbon rail, peg board and shallow drawers for the small parts.
{
 const storage=drawers(studio,-2.74,-3.69,4.41,1.48,1.17,0xc6b9ff,4)
 const board=group(-2.74,3.08,.18,workWall)
 box(board,wood,0,0,0,4.4,2.5,.17,.081)
 const peg=paint(a=>{
  a.fillStyle='#fff8f3';a.fillRect(0,0,512,512);a.fillStyle='#dcb997'
  for(let i=0;i<17;i++)for(let j=0;j<9;j++){a.beginPath();a.ellipse(15+i*30,27+j*57,4,7,0,0,2*pi);a.fill()}
 })
 box(board,peg,0,0,.086,4.18,2.31,.04,0)
 box(board,wood,-.71,-.28,.33,2.34,.12,.48)
 for(let i=0;i<6;i++){
  let x=-1.65+.37*i
  cyl(board,colors[i],x,.073,.36,.138,.48)
  for(let y of [-.17,.316])cyl(board,wood,x,y,.36,.163,.076)
  jar(storage,-1.79+i*.54,1.53,.13,colors[5-i],.81)
 }
 for(let d of [-1,1]){
  hoop(board,rosePink,1.15+.19*d,.65,.24,.179,.049,false)
  box(board,0x95b3d9,1.15-.12*d,-.071,.24,.091,1.2,.065).rotation.z=-.32*d
 }
 ball(board,brass,1.15,.12,.3,.086)
 plant(storage,1.57,1.56,0,1.14)
 const drawers2=library.clone();drawers2.position.set(4.01,0,-3.78);studio.add(drawers2)
 sign(workWall,.86,3.79,.19,'Studio','#9370df',1.16)
 for(let j=0;j<5;j++){
  const g=group(.82+(j-2)*.51,2.68+.14*Math.sin(3*j),.22,workWall);g.rotation.z=Math.sin(j*4)*.17
  box(g,milk,0,0,0,.46,.64,.061);box(g,colors[j],0,.036,.04,.385,.447,.03)
  ball(g,gold,0,.286,.067,.051)
 }
 let mat=group(1.58,.047,1.16,studio)
 box(mat,0xe5dcff,0,0,0,5.02,.078,4.34,.035)
 for(let i=0;i<17;i++)for(let d of [-1,1])box(mat,milk,(i-8)*.28,.005,2.22*d,.19,.04,.16)
}
const keysDesk=group(2.38,1.49,.436,studio),pressKeys=[]
{
 const p=keysDesk
 p.rotation.y=-.115
 shade(p,0,0,5.5,3,.4,-1.39)
 for(let d of [-1,1]){
  for(let z of [-.71,.71])cyl(p,wood,d*1.58,-.8,z,.1,1.38,.081)
  box(p,blush,d*1.58,-.91,0,.14,.14,1.54)
 }
 box(p,0xe77ba4,0,-.149,0,4.15,.26,2.17,.12)
 box(p,creamWhite,0,-.026,0,4.18,.126,2.18,.06)
 box(p,0xffd4e8,0,.063,.14,3.83,.044,1.57,.02)
 let board=group(-.08,.121,.211,p)
 box(board,0xe170a0,0,.04,0,2.97,.17,1.14,.084)
 box(board,creamWhite,0,.126,0,2.89,.12,1.08,.059)
 for(let j=0;j<4;j++)for(let i=0;i<11;i++){
  if(j===3&&i>2&&i<8&&i!==5)continue
  let key=group((i-5)*.251,.257,(j-1.5)*.249,board)
  pressKeys.push(key)
  box(key,j===3&&i===5?blush:!i||i===10?lilac:[0xffc2d7,creamWhite,0xffeaf1,0xb2ede5][(i+3*j)%4],0,0,0,j===3&&i===5?1.234:.231,.162,.232,.044)
  if(j===3&&i===5)box(key,milk,0,.083,0,.54,.009,.018,.004)
  else if(!(i%3)&&j%2===0)ball(key,milk,0,.083,0,.033,.007,.033)
 }
 box(p,wood,0,.22,-.83,2.84,.37,.44,.072)
 for(let k=0;k<5;k++){
  let g=group((k-2)*.545,.52,-.812,p)
  box(g,colors[k],0,0,0,.423,.269,.409,.061)
  if(k===2||k===4){
   ball(g,milk,0,.248,0,.193,.149,.166)
   for(let d of [-1,1]){
    ball(g,milk,d*.108,.381,0,.054,k===2?.154:.078,.069).rotation.z=-d*.24
    ball(g,ink,d*.07,.245,.152,.018,.024,.012)
   }
   ball(g,pink,0,.213,.161,.026,.014,.014)
  }else{let f=group(0,.131,0,g);f.rotation.x=-pi/2;bloom(f,0,0,0,.57)}
 }
 for(let d of [-1,1]){
  cyl(p,d<0?lilac:mint,d*1.724,.304,-.63,.216,.51,.176)
  for(let i=0;i<4;i++)cyl(p,colors[i],d*1.72+.062*(i-1.5),.682,-.634+.05*(i%2),.031,.66+i*.046).rotation.z=(i-1.5)*.159
 }
 const seat=stool.clone();seat.position.set(.12,-1.41,1.74);p.add(seat)
}
const fillLamp=new T.PointLight(0xffcc99,0,6.25)
fillLamp.position.set(7.8,4.08,3.13)
S.add(fillLamp)
const dome=group(-.34,1.25,0,cart)
{
 const glass=new T.MeshStandardMaterial({color:0xcdebff,transparent:true,opacity:.265,roughness:.15,depthWrite:false})
 mesh(dome,new T.SphereGeometry(.516,34,18,0,2*pi,0,pi/2),glass,0,.423,0).castShadow=false
 mesh(dome,new T.CylinderGeometry(.516,.516,.423,40,1,true),glass,0,.212,0).castShadow=false
 hoop(dome,brass,0,.021,0,.517,.016)
 ball(dome,brass,0,.993,0,.096)
 cord(dome,[[.025,.883,.225],[.128,.78,.347],[.189,.632,.431]],milk,.016)
 // Glazed cabinets, strawberry fridge, oven and sink.
 const fridge=group(-3.82,.03,-3.36,kitchen)
 shade(fridge,0,0,3.3,2.9,.4,.003)
 box(fridge,rosePink,0,1.97,0,2.18,3.82,1.65,.198)
 for(let [y,h] of [[1.29,2.34],[3.19,1.35]]){
  box(fridge,0xffa4b9,0,y,.816,2.14,h,.31,.151)
  box(fridge,brass,.809,y,.991,.094,.69,.135,.044)
 }
 bloom(fridge,-.31,3.26,.986,1.24)
 for(let k=0;k<2;k++){
  let g=group(-.36+.56*k,1.76-k*.25,.977,fridge);g.rotation.z=k?.14:-.12
  box(g,milk,0,0,0,.53,.649,.03);box(g,colors[k],0,.047,.035,.448,.446,.024)
  ball(g,gold,0,.32,.052,.06)
 }
 const counter=drawers(kitchen,1.31,-3.612,7.17,1.68,1.42,0xffb8c7,5)
 box(counter,milk,0,1.75,0,7.32,.13,1.56)
 let oven=group(-.02,.891,.809,counter)
 box(oven,rosePink,0,0,0,1.92,1.56,.14,.068)
 box(oven,ink,0,-.117,.078,1.68,1.012,.059)
 box(oven,0x79536c,0,-.13,.11,1.43,.77,.029)
 for(let k=-1;k<=1;k++){
  ball(oven,wood,.413*k,-.283,.139,.194,.133,.029)
  cyl(oven,milk,k*.51,.574,.13,.111,.101).rotation.x=pi/2
 }
 box(oven,brass,0,.331,.153,1.51,.085,.11)
 for(let k of [-1,1])hoop(counter,ink,.51*k,1.835,0,.292,.037)
 for(let k=0;k<3;k++)jar(counter,-3.09+k*.56,1.817,0,colors[k],1.13-k*.139)
 plant(counter,2.99,1.814,0,1.21)
 for(let k=0;k<2;k++){
  let rack=group(k?3.65:-.91,3.14,.175,cookWall)
  box(rack,wood,0,0,.188,2.45,.123,.64)
  for(let i=0;i<4;i++)jar(rack,-.846+i*.56,.059,.17,colors[(k*2+i)%6],.951)
  for(let i=-1;i<=1;i++){
   cyl(rack,brass,.591*i,-.178,.256,.036,.28)
   cyl(rack,i===0?mint:creamWhite,.591*i,-.471,.256,.186,.361,.146)
   hoop(rack,rosePink,.591*i+.184,-.482,.256,.088,.027,false)
  }
 }
 sign(cookWall,1.327,3.705,.183,'Ichigo','#ef6385',1.005)
 const sink=drawers(kitchen,4.49,-.645,4.22,1.54,1.39,mint,3)
 sink.rotation.y=-pi/2
 box(sink,milk,0,1.61,0,1.98,.096,.952);box(sink,skyBlue,0,1.66,0,1.76,.046,.763)
 cord(sink,[[0,1.58,-.51],[0,2.151,-.486],[0,2.221,-.01],[0,2.001,.078]],brass,.052)
 plant(sink,-1.59,1.61,.108,.77)
 const table=group(-2.41,.01,.264,kitchen)
 shade(table,0,0,3.12,3.12,.29,.012)
 cyl(table,wood,0,.68,0,.141,1.33,.268);cyl(table,wood,0,.062,0,.693,.113)
 cyl(table,quilt,0,1.36,0,1.185,.138)
 for(let d of [-1,1]){
  cyl(table,milk,d*.572,1.451,0,.335,.061)
  hoop(table,d<0?peach:rosePink,d*.572,1.572,0,.189,.096)
  let seat=stool.clone();seat.position.set(0,0,d*1.57);table.add(seat)
 }
 let stand=group(3.78,0,2.797,kitchen)
 cyl(stand,wood,0,.581,0,.213,1.147,.33);cyl(stand,milk,0,.081,0,.559,.142)
 for(let j=0;j<2;j++){
  cyl(stand,milk,0,1.214+j*.61,0,.86-j*.185,.097)
  cyl(stand,brass,0,1.51+j*.591,0,.056,.63)
  for(let i=0;i<5;i++){
   let r=.542-j*.138,x=r*Math.sin(1.257*i),z=r*Math.cos(1.257*i)
   cyl(stand,colors[i],x,1.37+j*.61,z,.187,.22,.139)
   ball(stand,milk,x,1.497+j*.61,z,.197,.162,.197);ball(stand,rosePink,x,1.665+j*.61,z,.067)
  }
 }
 hoop(stand,brass,0,2.5,0,.128,.032,false)
}
// A tiny instant print slides out as the lens advances.
const photoSlip=group(0,0,-.017,snapCam)
box(photoSlip,milk,0,0,0,.671,.79,.026,.012)
let photoArt=paint(a=>{
 a.fillStyle='#ffb9d5';a.fillRect(0,0,512,512)
 const dot=(x,y,r,c)=>{a.beginPath();a.arc(x,y,r,0,pi*2);a.fillStyle=c;a.fill()}
 for(let i=0;i<7;i++)dot(256+142*Math.sin(i*.898),256+142*Math.cos(i*.898),87,'white')
 dot(256,256,109,'#ffbd27');for(let d of [-1,1])dot(256+38*d,243,10,'#32235f')
 a.lineWidth=9;a.strokeStyle='#32235f';a.beginPath();a.arc(256,258,39,.25,2.89);a.stroke()
})
box(photoSlip,photoArt,0,.044,.019,.578,.563,.016,0)
// Warm, low lights trace the route between the two storeys.
function marker(p,x,y,z,size){
 const b=ball(p,0xffeab0,x,y,z,size)
 b.castShadow=false;lights.push(b)
}
for(let j=0;j<8;j++){
 const x=-4.578+j*1.301
 cyl(cookWall,brass,x,4.66,1.419,.048,.152)
 marker(cookWall,x,4.549,1.419,.093)
}
for(let j=0;j<5;j++){
 const i=j*3
 marker(stairs,.923,1.333+i*.3525,4.025-i*.42125,.073)
}
const inside=new T.PointLight(0xffb364,0,6.4)
inside.position.set(-4.523,3.51,.902)
const bakeLight=new T.PointLight(0xffbd83,0,6.6)
bakeLight.position.set(7.157,3.724,-2.45)
S.add(inside,bakeLight)
const lenses=snapCam.children.slice(4,9).map(o=>[o,o.position.z])
// Static repeats share draw calls, maintaining a separate hit region per project.
function batchProps(root){
 const keep=new Set([head,photoSlip,...pressKeys,...lenses.map(p=>p[0]),dome,cap,fabric,...lights])
 const groups=new Map()
 function collect(o){
  if(keep.has(o)||o!==root&&(spots.some(s=>s.g===o)||o===stairs))return
  if(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent&&!o.material.map&&o.castShadow){
   const key=o.geometry.uuid
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(o)
  }
  o.children.forEach(collect)
 }
 collect(root)
 const inverse=root.matrixWorld.clone().invert()
 for(let objects of groups.values()){
  if(objects.length<3)continue
  const mat=new T.MeshStandardMaterial({roughness:1})
  if(root===bedroom||rooms[0].getObjectById(root.id))mat.clippingPlanes=[cut]
  let batch=new T.InstancedMesh(objects[0].geometry,mat,objects.length)
  objects.forEach((obj,j)=>{
   batch.setMatrixAt(j,new T.Matrix4().multiplyMatrices(inverse,obj.matrixWorld))
   batch.setColorAt(j,obj.material.color);obj.removeFromParent()
  })
  batch.castShadow=batch.receiveShadow=true
  root.add(batch)
 }
}
let halos=lights.map(b=>{let s=new T.Sprite(new T.SpriteMaterial({map:haloMap,blending:T.AdditiveBlending,depthWrite:false,opacity:.68}));s.position.copy(b.position);s.position.z+=.13;s.scale.setScalar(.63);b.parent.add(s);return s})
let glowLight=lighting
lighting=()=>{glowLight();halos.forEach(s=>s.visible=dark);spots[2].b.setAttribute('aria-pressed',lit)}
// Project spots and smaller, optional interactions.
const names=[['Attic Bedroom','阁楼卧室'],['Creative Studio','创作室'],['Sweet Kitchen','甜品厨房']]
const slugs=['room','studio','kitchen']
let current=0,overview=false,closeup=null,transition=null,labels=matchMedia('(pointer:coarse)').matches
const homeDock=document.createElement('div'),detailDock=document.createElement('div')
homeDock.id='homeDock';detailDock.id='detailDock'
homeDock.innerHTML='<button id="allRooms"><svg viewBox="0 0 24 24"><path d="M3 10 12 3 21 10V21H15V14H9V21H3Z"/></svg></button><button id="goPrev">‹</button><div id="roomNames"></div><button id="goNext">›</button><button id="nameTags"><svg viewBox="0 0 24 24"><path d="M3 3H12L22 13 13 22 3 12Z"/><circle cx="8" cy="8" r="1.3"/></svg></button>'
detailDock.innerHTML='<button></button><a></a>'
document.body.append(homeDock,detailDock)
const enterLink=detailDock.lastChild,leaveDetail=detailDock.firstChild
const [showAll,prevRoom,nextRoom,tagToggle]=homeDock.querySelectorAll('button')
const roomButtons=[],overviewButtons=[]
function mountButton(parent,fn){
 let b=document.createElement('button');b.onclick=fn;parent.append(b);return b
}
names.forEach((name,i)=>{
 roomButtons.push(mountButton(homeDock.querySelector('div'),()=>navigate(i)))
 const b=mountButton(document.body,()=>navigate(i));b.className='overviewRoom';b.append(document.createElement('span'));overviewButtons.push(b)
})
function item(i,g,xyz,en,cn,color,action,frame){
 let s={i,g,anchor:new V(...xyz),en,cn,color,action,frame}
 const b=mountButton(pins,()=>activate(s))
 b.className='houseDot'+(frame?'':' smallDot')
 b.style.setProperty('--tone',color);b.append(document.createElement('span'))
 if(g===snapCam||g===pc)b.classList.add('labelBelow')
 s.b=b;spots.push(s)
}
item(0,scarf,[0,.6,.21],'Indigo & Emotions','蓝绪共生','#264dc1',()=>portfolioRoot+'blue/index.html?lang='+(zh?'zh':'en'),[0,0,.1,.145,.14,3.77,4.25])
item(0,pc,[-.28,.84,.16],'About me','关于我','#397bdc',profile,[0,.77,.11,1.32,.235,3.12,3.13])
item(0,lamp,[.135,1.45,.071],'Desk lamp','开关台灯','#ffaa33',()=>{lit=!lit;lighting()})
item(0,cat,[0,1.17,0],'Pet the cat','摸摸小猫','#ff9b48',()=>{wake=performance.now()+1900;say(tr('Meow ~','喵 ～'))})
item(0,win,[1.18,.86,.33],'Day / Night','切换昼夜','#eab329',()=>mode(!dark))
item(0,snapCam,[0,.59,.21],'Photo Booth','大头贴机','#e93582',()=>boothURL('room'),[0,.22,.1,.23,.145,2.33,2.53])
item(1,bench,[0,1.07,-.58],'Bead Lab','电子串珠','#8851d4',()=>beadURL('room'),[0,-.15,.06,.44,.79,4.96,5.06])
item(1,keysDesk,[0,.76,-.16],'Keycap Lab','键帽制造所','#e44081',()=>keyURL('room'),[0,.095,0,.028,.82,5.03,4.55])
item(2,cart,[-.325,2.025,.084],'Ichigo Biyori','莓日洋菓子店','#dd2043',()=>bakeryURL('room'),[-.045,1.37,0,.3,.38,4.78,5.69])
function activate(s){if(s.go)return s.go();if(s.frame)navigate(s.i,s);else s.action()}
function labelButton(b,label){b.ariaLabel=b.title=label}
function updateButtons(){
 const within=!!closeup
 document.body.classList.toggle('inspecting',within)
 document.body.classList.toggle('overview',overview)
 pins.classList.toggle('tagged',labels)
 showAll.classList.toggle('on',overview);tagToggle.classList.toggle('on',labels)
 tagToggle.setAttribute('aria-pressed',labels);showAll.setAttribute('aria-pressed',overview)
 labelButton(showAll,tr('House overview','小屋全景'));labelButton(tagToggle,tr('Project names','作品名称'))
 labelButton(prevRoom,tr('Previous room','上一间'));labelButton(nextRoom,tr('Next room','下一间'))
 roomButtons.forEach((b,i)=>{
  b.classList.toggle('on',!overview&&current===i);b.setAttribute('aria-pressed',!overview&&current===i)
  b.textContent=innerWidth<690?tr(...[['Bedroom','卧室'],['Studio','创作室'],['Kitchen','厨房']][i]):tr(...names[i])
  overviewButtons[i].firstChild.textContent=(innerWidth<690?tr(...[['Attic','阁楼卧室'],['Studio','创作室'],['Kitchen','甜品厨房']][i]):tr(...names[i]))+'  ↗'
 })
 spots.forEach(s=>{
  s.b.hidden=within||overview||current!==s.i
  s.b.firstChild.textContent=s.b.ariaLabel=tr(s.en,s.cn)
 })
 if(within){
  leaveDetail.textContent='← '+(innerWidth<500?tr('Back','返回'):tr(...names[current]))
  enterLink.textContent=(closeup.g===pc?tr('About me','关于我'):(innerWidth<500&&!zh?'':tr('Open ','进入'))+tr(closeup.en,closeup.cn))+'  →'
  enterLink.href=closeup.g===pc?'#about':closeup.action()
  enterLink.style.background=closeup.color
 }
 dirty=true
}
enterLink.onclick=e=>{
 if(closeup.g===pc){e.preventDefault();profile();return}
 try{sessionStorage.setItem('returnHouse',String(current))}catch{}
}
leaveDetail.onclick=()=>navigate(current)
tagToggle.onclick=()=>{labels=!labels;updateButtons()}
showAll.onclick=()=>navigate(overview?current:-1)
prevRoom.onclick=()=>navigate((current+2)%3)
nextRoom.onclick=()=>navigate((current+1)%3)
const lowMotion=matchMedia('(prefers-reduced-motion:reduce)')
// A single orthographic camera tracks points in the house, never the other way round.
const roomCentres=[new V(-6.22,9.08,-.36),new V(-6.05,2.63,.07),new V(6.18,3.31,.09)]
const angleSet=[[.39,.417],[.255,.455],[-.197,.457],[.245,.305]]
const landing=new V(.16,4.1,-.86), tags=[new V(-6.27,5.452,4.622),new V(-6.35,-.21,5.056),new V(6.34,-.21,5.056)]
const cut=new T.Plane(new V(0,-1,0),20)
R.localClippingEnabled=true
// Retract only the loft. The open stair and the roof of the single-storey wing stay intact.
bedroom.traverse(o=>{
 if(o.material&&o.material!==sky)o.material.clippingPlanes=[cut]
})

S.updateMatrixWorld(true)
S.attach(light)
for(const g of [...rooms,stairs,shell,...spots.map(s=>s.g)])batchProps(g)
let lastFrame=null
function destination(){
 const width=innerWidth,height=innerHeight,short=height<540
 const top=short?(width<=830?97:53):width<=960?129:83
 const bottom=short?59:width<=690&&!overview&&!closeup?131:92
 const avail=Math.max(height-top-bottom,height*.47)
 let h=yaw,v=pitch,centre=overview?new V(0,6.45,0):roomCentres[current].clone()
 let w=overview?Math.max(27.77,18.65*width/avail):Math.max(14.16,[13.28,11.46,12.72][current]*width/avail)
 let ceiling=overview||current!==1?22:5.03
 if(closeup){
  let [a,b,c,az,el,minw,minh]=closeup.frame
  centre=closeup.g.localToWorld(new V(a,b,c));h=az;v=el
  w=Math.max(minw,minh*width/avail)
 }
 return {h,v,w:w/zoom,centre,ceiling,dy:(top-bottom)/(2*height)}
}
function navigate(i,spot=null,instant=false,write=true){
 const was=current,wide=overview,prior=closeup
 if(i>=0)current=i
 if(i>0)lowerFloor=i
 overview=i<0;closeup=spot
 ;[yaw,pitch]=angleSet[overview?3:current];zoom=1
 if(write)try{history.replaceState(null,'',overview?'#house':spot===spots[6]?'#bench':'#'+slugs[current])}catch{}
 spots.forEach(s=>s.b.classList.remove('hovered'))
 const viaStairs=!overview&&!wide&&current!==was&&(was===0||current===0)
 const cross=!overview&&!wide&&current!==was
 if(!instant&&lastFrame&&!lowMotion.matches){
  transition={from:lastFrame,to:destination(),start:performance.now(),time:viaStairs?1300:cross?1070:spot||prior?730:930,viaStairs,cross}
 }else transition=null
 pins.style.visibility=transition?'hidden':''
 document.body.classList.toggle('movingHouse',!!transition)
 updateButtons()
}
function traverseHouse(n){
 if(!transition)return [destination(),1]
 const {from:a,to:b,start,time,viaStairs,cross}=transition
 const u=Math.min(1,(n-start)/time),t=u*u*(3-2*u)
 if(t===1){
  transition=null;pins.style.visibility='';document.body.classList.remove('movingHouse')
  return [b,1]
 }
 dirty=true
 const f={centre:a.centre.clone().lerp(b.centre,t)}
 for(const k of ['h','v','w','dy','ceiling'])f[k]=a[k]+(b[k]-a[k])*t
 if(cross){
  const k=4*t*(1-t)
  f.w+=k*(viaStairs?4.1:2.45)
  if(viaStairs){f.centre.lerp(landing,k*.57);f.v-=.121*k}
  else f.centre.z+=k*.82
 }
 // Open the cutaway along the stair as the camera descends.
 if(a.ceiling!==b.ceiling){
  const down=a.ceiling>b.ceiling
  const phase=T.MathUtils.smoothstep(down?t:1-t,.21,.87)
  f.ceiling=down?a.ceiling+(b.ceiling-a.ceiling)*phase:b.ceiling+(a.ceiling-b.ceiling)*phase
 }
 return [f,t]
}
function followHash(initial){
 const hash=location.hash.slice(1)
 if(hash==='works'||hash==='bloom')return
 let i=slugs.indexOf(hash)
 if(initial&&(!hash||hash==='room')){
  try{
   let previous=sessionStorage.getItem('returnHouse');sessionStorage.removeItem('returnHouse')
   if(previous&&/^[0-2]$/.test(previous)&&/\/(keycap-lab|ichigo|bead-lab|photo-booth|blue)\//.test(document.referrer))i=Number(previous)
  }catch{}
 }
 navigate(hash==='bench'?1:i,hash==='bench'?spots[6]:null,initial,false)
}
addEventListener('hashchange',()=>followHash(false))
roomTab.addEventListener('click',e=>{
 if(!document.body.classList.contains('list')){e.preventDefault();navigate(closeup?current:-1)}
})
addEventListener('keydown',e=>{
 if(info.open||document.body.classList.contains('list'))return
 if(e.key==='Escape')navigate(closeup?current:-1)
 if(!closeup&&e.key==='ArrowRight')nextRoom.click()
 if(!closeup&&e.key==='ArrowLeft')prevRoom.click()
})
function scale(k){if(!transition&&!overview&&!closeup){zoom=T.MathUtils.clamp(zoom*k,.72,2.22);dirty=true}}
plus.onclick=()=>scale(1.18);minus.onclick=()=>scale(.85);reset.onclick=()=>navigate(current)
let pts=new Map,moved=0
function dist(){let [a,b]=pts.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
const ray=new T.Raycaster()
let lowerFloor=1
const stairLink={go:()=>navigate(overview||current!==0?0:lowerFloor)}
function pick(e){
 if(transition||closeup)return null
 ray.setFromCamera({x:e.x/innerWidth*2-1,y:1-e.y/innerHeight*2},C)
 const objects=rooms.filter(o=>o.visible).concat(shell)
 let hit=ray.intersectObjects(objects,true).find(o=>o.object.visible&&!o.object.isSprite&&o.object.material.depthWrite!==false)
 if(!hit)return null
 let index=hit.point.x<0?1:2
 for(let m=hit.object;m;m=m.parent){
  if(m===stairs)return stairLink
  if(rooms.includes(m)){index=rooms.indexOf(m);break}
  if(!overview){
   const spot=spots.find(s=>s.g===m&&s.i===current);if(spot)return spot
  }
 }
 if(overview||index!==current)return {go:()=>navigate(index)}
}
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);moved=pts.size>1?10:0}
view.onpointermove=e=>{
 let a=pts.get(e.pointerId)
 if(!a){
  if(e.pointerType==='mouse'&&!hoverTick)hoverTick=requestAnimationFrame(()=>{
   hoverTick=0;const s=pick(e);view.style.cursor=s?'pointer':closeup?'default':'grab'
   for(let p of spots)p.b.classList.toggle('hovered',p===s)
  })
  return
 }
 let d=dist();pts.set(e.pointerId,e);let dx=e.x-a.x,dy=e.y-a.y;moved+=Math.abs(dx)+Math.abs(dy)
 if(transition||closeup)return
 if(d)scale(dist()/d)
 else{yaw=T.MathUtils.clamp(yaw-dx*.006,overview?-.42:current===2?-.81:-.25,overview?.66:current===2?.46:1.18);pitch=T.MathUtils.clamp(pitch+dy*.005,.16,overview?.442:.94)}
 dirty=true
}
let hoverTick=0
view.onpointercancel=e=>pts.delete(e.pointerId)
view.onpointerup=e=>{pts.delete(e.pointerId);if(moved>6)return;let spot=pick(e);if(spot)activate(spot)}
view.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
onresize=()=>{
 R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.5:1.33));R.setSize(innerWidth,innerHeight)
 transition=null;document.body.classList.remove('movingHouse');pins.style.visibility=''
 updateButtons()
}
// The room stays still while the camera moves. Reuse its shadow map.
R.autoClear=true
R.shadowMap.autoUpdate=false
let shadowRoom=-1

const clothShape=pos.array.slice()
function animateDetails(n,t){
 const amount=closeup?Math.min(1,t*1.35):0
 const cameraMix=closeup?.g===snapCam?amount:0
 photoSlip.position.y=cameraMix*.771
 for(let [lens,z] of lenses)lens.position.z=z+.075*cameraMix
 dome.position.y=1.25+(closeup?.g===cart?amount*1.055:0)
 dome.rotation.z=closeup?.g===cart?-.25*amount:0
 pressKeys.forEach((key,i)=>key.position.y=.257+(closeup?.g===keysDesk?Math.max(0,Math.sin(t*7-i%11*.3))*.112:0))
 if(closeup?.g===scarf||fabric.userData.moving){
  const amplitude=closeup?.g===scarf?Math.sin(pi*t)*.093:0
  for(let i=0;i<pos.count;i++)pos.setZ(i,clothShape[3*i+2]+amplitude*(1.2-pos.getY(i))*Math.sin(5*pos.getX(i)+n*.009))
  pos.needsUpdate=true;cloth.computeVertexNormals();fabric.userData.moving=amplitude>.0001
 }
}
function renderHouse(n){
 if(!dirty||document.body.classList.contains('list'))return
 dirty=false
 const [f,t]=traverseHouse(n)
 lastFrame=f
 const {h,v,w,centre,ceiling,dy}=f,H=w*innerHeight/innerWidth
 C.position.set(Math.sin(h)*Math.cos(v)*39,Math.sin(v)*39,Math.cos(h)*Math.cos(v)*39).add(centre)
 C.lookAt(centre)
 Object.assign(C,{left:-w/2,right:w/2,top:H*(.5+dy),bottom:H*(-.5+dy)})
 C.updateProjectionMatrix()
 cut.constant=ceiling
 bedroom.visible=ceiling>5.04
 clouds.forEach(c=>c.visible=!dark&&!closeup&&ceiling>13)
 stars.forEach((s,j)=>{s.position.set(((j*.618)%1-.5)*w,((j*.279)%1-.5+dy)*H,-60).applyQuaternion(C.quaternion).add(C.position)})
 animateDetails(n,t)
 R.shadowMap.needsUpdate=shadowRoom<0||!!wake||shadowRoom!==Number(bedroom.visible)
 shadowRoom=Number(bedroom.visible)
 R.render(S,C)
 if(!transition&&!closeup){
  if(overview)overviewButtons.forEach((b,i)=>{
   let p=tags[i].clone().project(C)
   b.style.left=(p.x+1)*50+'%';b.style.top=(1-p.y)*50+'%'
  })
  else for(let s of spots){
   if(s.i!==current)continue
   let p=s.g.localToWorld(s.anchor.clone()).project(C),px=(p.x+1)*innerWidth/2,py=(1-p.y)*innerHeight/2
   s.b.style.left=px+'px';s.b.style.top=py+'px'
   s.b.firstChild.style.left=(22+Math.max(0,83-px)-Math.max(0,px-innerWidth+83))+'px'
  }
 }
 firstPaint()
}
refreshRoom=()=>{
updateButtons();let titles=zh?['白天','夜晚','背景音乐','放大','缩小','初始视角']:['Day','Night','Music','Zoom in','Zoom out','Reset view']
;[day,night,sound,plus,minus,reset].forEach((b,i)=>b.title=b.ariaLabel=titles[i])
let a=display.map.image.getContext('2d');greeting(a)
if(zh){a.fillStyle='#376bee';a.fillRect(0,0,512,512);a.fillStyle='white';a.font='bold 118px sans-serif';a.fillText('你好！',278,293)}
display.map.needsUpdate=true;display.emissiveMap=display.map;display.emissive.set(0x888888);display.needsUpdate=true;dirty=true
}
function draw(){requestAnimationFrame(draw);let n=performance.now();if(wake){head.position.y=.44+.29*Math.min(1,Math.max(0,(wake-n)/400),Math.max(0,(n-wake+1900)/300));head.rotation.z=(head.position.y-.44)*.65;if(n>wake){wake=0;shadowRoom=-1}dirty=true}
renderHouse(n)
}
mode(document.body.classList.contains('dark'));refreshRoom()
onresize();followHash(true);draw()
