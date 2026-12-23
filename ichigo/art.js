const icons={
berry:'<path fill="#ff5563" stroke="#aa3945" d="M5 15C-3 33 15 59 31 60S68 30 58 15Q32 2 5 15Z"/><path fill="#7dc776" stroke="#52874b" d="M30 8Q18 0 9 5L20 13 6 19 24 20 29 29 36 19 54 21 44 12 53 5Q42 1 36 8L36 2 30 2Z"/><path stroke="#fff5c6" stroke-width="4" d="M13 28l1 2m7 10 1 2m8 7 1 1m1-15v2m11 4 1-2m5-10 1-2"/>',
coin:'<circle cx="32" cy="32" r="29" fill="#ffd653" stroke="#c47931" stroke-width="4"/><circle cx="32" cy="32" r="22" fill="#ffb53d" stroke="#ffed8e"/><path fill="#fff196" stroke="#e89b39" d="M32 13l6 12 13 2-10 10 3 13-12-7-12 7 3-13-10-10 13-2Z"/>',
day:'<rect x="7" y="12" width="50" height="45" rx="10" fill="#fff3ec"/><path d="M7 28V18Q7 12 14 12H50Q57 12 57 18V28Z" fill="#fa788a"/><path stroke-width="6" d="M19 6V18M45 6V18"/><path fill="#ec6175" stroke="none" d="M32 51Q13 37 25 34Q30 33 32 38Q38 30 43 36Q47 42 32 51"/>',
book:'<path fill="#fd8796" d="M9 11Q9 5 16 5H51Q55 5 55 10V56H16Q9 56 9 50Z"/><path fill="#fff5e8" d="M54 46H16Q5 51 16 57H54Z"/><path fill="white" stroke="none" d="M32 38Q12 22 24 19Q29 18 32 23Q38 14 43 21Q47 28 32 38"/><path fill="#8bccb4" d="M38 52V63L44 60 49 63V52"/>',
sound:'<path fill="#ff97a5" d="M6 23H17L32 10V54L17 41H6Z"/><path stroke-width="5" d="M42 22Q52 32 42 42M49 12Q66 32 49 52"/>',
mute:'<path fill="#ffc1ca" d="M6 23H17L32 10V54L17 41H6Z"/><path stroke-width="5" d="M42 25L56 39M56 25L42 39"/>',
heart:'<path fill="#fff6e5" stroke="none" d="M32 57Q-7 29 7 14Q19 2 32 18Q44 2 57 14Q71 29 32 57Z"/>',
bag:'<path fill="#ffb7c3" d="M10 42L28 9Q45 10 53 34L21 53Z"/><path fill="#fffaf4" d="M10 42L21 53 4 60ZM38 13L39 3 61 22 51 26Z"/><path d="M20 32L28 23M42 26L36 19"/>',
cake:'<path fill="#ffe1a8" d="M6 26H58V54H6Z"/><path stroke="currentColor" d="M6 43H58"/><path fill="#fff" d="M6 35Q12 40 20 34Q26 40 32 34Q39 40 46 34Q54 39 58 35V26Q57 20 52 20H12Q6 20 6 26Z"/><path d="M32 19V5M25 5H39"/>',
egg:'<path fill="#ffdab1" d="M32 4C16 4 -7 57 32 59C71 57 48 4 32 4Z"/><path stroke="#fff" stroke-width="6" d="M26 18Q19 25 19 34"/>',
flour:'<path fill="#ffe4b5" d="M16 6H48L44 15Q61 43 53 56H11Q3 43 20 15Z"/><path d="M18 16H45"/><ellipse cx="32" cy="36" rx="13" ry="12" fill="#fffdf2"/><path stroke="#d49f58" d="M32 43V29M26 32L32 37 38 32"/>',
milk:'<path fill="#fffdf3" d="M13 19L21 8H44L51 19V56H13Z"/><path fill="#8bc5ea" d="M13 19H51V28H13ZM21 4H44V9H21ZM13 47H51V56H13Z"/><path d="M34 19L44 8M35 28V47"/>',
sugar:'<path fill="#fee9ef" d="M10 23H54V51Q54 58 47 58H17Q10 58 10 51Z"/><path d="M6 23Q8 12 25 12Q23 3 32 3Q41 3 39 12Q56 12 58 23Z" fill="#ff97ad"/><path fill="#f57889" stroke="none" d="M32 51Q13 37 25 34Q30 33 32 38Q38 30 43 36Q47 42 32 51"/>',
x:'<path d="M16 16L48 48M48 16L16 48" stroke-width="6"/>',
gift:'<path fill="#ffc6cf" d="M9 27H55V57H9Z"/><path fill="#fff0ef" d="M5 19H59V31H5Z"/><path fill="#f5546f" d="M27 19Q3 15 15 5Q26 1 32 18Q39 0 49 5Q61 15 37 19V57H27Z"/>',
home:'<path fill="#ffe2da" d="M10 29V56H24V39H40V56H54V29L32 9Z"/><path stroke-width="7" stroke="#da6070" d="M5 30L32 7 59 30"/>'
}
function icon(n){return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>'}
const TAU=Math.PI*2,clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
function disc(c,x,y,r,color,b,w=1,ry=r,ang=0){c.beginPath();c.ellipse(x,y,r,ry,ang,0,TAU);paint(c,color,b,w)}
function paint(c,f,b,w=1){if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function path(c,d,f,b,w){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(b){c.strokeStyle=b;c.lineWidth=w||1;c.stroke(p)}}
function grad(c,x,y,r,...colors){let g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function at(c,x,y,a,s,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
function shadow(c,b,y){c.shadowColor='#722e3540';c.shadowBlur=b;c.shadowOffsetY=y}
function plate(c){c.save();shadow(c,20,17);disc(c,300,300,275,'#fff','#cc8b83',3);c.restore()
disc(c,300,300,268,grad(c,266,213,357,'#fff','#fff8f9','#ffced3'),'#efabb1',2)
disc(c,300,300,259,null,'#eb9a9f',1.3)
for(let i=0;i<64;i++)at(c,300,300,TAU*i/64,1,()=>{disc(c,0,-247,4,'#ef9a9e');disc(c,0,-247,2,'#fffef0')})
disc(c,300,300,235,grad(c,333,365,310,'white','#fffdfd','#f0cccc'),'#f1aba9',2)}
const shades=[['#fffcf1','#edcdb7','#fff'],['#ffb4cb','#df7399','#ffe5ea'],['#ad694c','#74332a','#e6ac84'],['#b0dfaf','#62a47e','#edf9ce'],['#c8b8fb','#9780cf','#f3e8ff']]
const fruits=['草莓','蓝莓','小花','薄荷','爱心','珍珠','曲奇','樱桃']
function fruit(c,t){
if(t===0){
path(c,'M0 -27C-57 -40 -29 17 -7 34Q1 40 8 34C32 12 54 -39 0 -27Z',grad(c,-12,-14,53,'#ff9584','#ff3741','#be1130'),'#a52c30',1.7)
for(let j=0;j<5;j++){let n=5-j;for(let k=0;k<n;k++)disc(c,(k-(n-1)/2)*10,-13+j*10,1.55,'#fff3ae','#e65b38',.7,2.6,-.15)}
path(c,'M0 -26Q-10 -40 -22 -36L-13 -27Q-26 -29 -33 -19Q-19 -15 -8 -22Q-6 -13 0 -10L8 -22Q21 -16 32 -21L13 -28 22 -37Q6 -39 3 -27Z',grad(c,-11,-27,38,'#b7d660','#55953e'),'#487429',1.5)
disc(c,-24,-7,2.8,'#ffffffb5',null,0,6,.3)
}else if(t===1){disc(c,0,0,28,grad(c,-10,-15,41,'#c9d7f9','#6968aa','#373161'),'#3e3257',2);path(c,'M1 -15L5 -9 14 -10 11 -3 17 2 8 4 5 11 0 5 -9 6 -7 -3 -13 -9 -4 -8Z','#393461','#9093ca',1.5);disc(c,-13,-16,6,'#ffffff9e',null,0,3,-.6)}
else if(t===2){for(let i=0;i<7;i++)at(c,0,0,i*TAU/7,1,()=>disc(c,0,-17,11,'#fffdf6','#ecc495',1.4,17));disc(c,0,0,12,grad(c,-3,-6,19,'#fff48c','#ffaf25'),'#dd8935',1.5)}
else if(t===3){for(let i of [-1,1])at(c,0,22,i*.76,i===1?.95:1.12,()=>{path(c,'M0 0Q-32 -22 0 -48Q32 -23 0 0Z',grad(c,-7,-28,35,'#cbeb7e','#59a04d'),'#478348',1.4);path(c,'M0 4V-39M-9 -28L0 -19 9 -28M-9 -18L0 -10 9 -18',null,'#549844',1.6)})}
else if(t===4){path(c,'M0 31C-65 -8 -18 -49 0 -21C21 -49 62 -8 0 31Z',grad(c,-11,-13,42,'#ffb8c7','#f33b64','#ca1b3e'),'#c3364a',2);disc(c,-16,-15,6,'#fff9',null,0,3,-.48)}
else if(t===5){disc(c,0,0,14,grad(c,-5,-6,19,'white','#fffff2','#d9abb5','#fff3d9'),'#c18f7b',1)}
else if(t===6){disc(c,0,0,32,'#ecac61','#bc7445',2);disc(c,0,-3,30,'#ffd89b','#e79f51',2);for(let i=0;i<7;i++)disc(c,19*Math.cos(i*TAU/7),-3+19*Math.sin(i*TAU/7),4,'#92513b');disc(c,-1,0,5,'#99513c')}
else{disc(c,0,10,25,grad(c,-10,-4,40,'#ff766a','#da0d3f','#82112d'),'#a63238',2);path(c,'M0 3Q1 -26 21 -39',null,'#6d763d',4);disc(c,-12,1,6,'#ffefec',null,0,3,-.8);disc(c,-1,-25,14,'#78bc66','#4b8841',1,6,.46)}
}
function cream(c,color,star){
let [body,low,high]=shades[color]
disc(c,0,0,29,grad(c,-6,-11,41,high,body,low),low,1)
if(star)for(let j=0;j<8;j++)at(c,0,0,j*TAU/8,1,()=>{path(c,'M0 0Q-20 -13 -8 -29Q-2 -35 7 -29Q2 -17 0 0Z',grad(c,-9,-21,23,high,body,low),low,.6);path(c,'M-9 -25Q-12 -17 -6 -9',null,high,2.3)})
disc(c,-1,-2,star?9:19,grad(c,-4,-8,star?16:27,high,body,body))}
const creams=new Map()
function stamp(c,color,star){
let id=color*2+Number(star)
if(!creams.has(id)){
 let pic=document.createElement('canvas');pic.width=pic.height=200
 let ctx=pic.getContext('2d');ctx.translate(100,100);ctx.scale(2.8,2.8);cream(ctx,color,star);creams.set(id,pic)
}
c.drawImage(creams.get(id),-35.714,-35.714,71.428,71.428)
}
function cake(c,d,selected=-1,k=s?.kind||0){pastry(c,d,selected,k)}
function drawTo(canvas,fn){let c=canvas.getContext('2d');c.setTransform(canvas.width/600,0,0,canvas.width/600,0,0);c.clearRect(0,0,600,600);c.lineCap='round';c.lineJoin='round';fn(c)}
function bowl(c,s,whisk){
c.save();shadow(c,19,15);disc(c,300,300,242,'#ff96ab','#ba706e',4);c.restore()
disc(c,300,293,237,grad(c,338,383,329,'#fff','#ffdfe0','#f5afb1','#fff6f4'),'#fff',6)
disc(c,300,299,214,grad(c,343,356,283,'#fffdfa','#fff4f1','#de979a'),'#d58e8a',3)
if(s.add.length){let q=s.mix/100;disc(c,300,312,140+s.add.length*13,grad(c,244,240,274,'#fffbd4','#ffe39c','#e7a25e'),'#f4c688',3)
for(let i=0;i<8;i++)at(c,300,312,i*TAU/8+q*8,1,()=>path(c,'M-13 -164Q79 -168 112 -62Q76 -140 -13 -164','#fff9d698'))
c.save();c.globalAlpha=1-q
if(s.add.includes(0)){disc(c,252,251,89,'#fffdf2','#efcfad',2);for(let i=0;i<20;i++)disc(c,240+Math.cos(i*31)*89,260+Math.sin(i*29)*74,i%8+3,'#fffef5')}
if(s.add.includes(1)){disc(c,340,354,105,'#fff7d49c');disc(c,356,373,52,grad(c,341,349,79,'#fff57c','#ffb01b','#f37319'),'#e8953f',3);disc(c,336,349,12,'#fff9',null,0,6,-.53)}
if(s.add.includes(2))disc(c,397,252,57,'#fffef5','#f7dcc1',2,77,.48)
if(s.add.includes(3))for(let i=0;i<320;i++)disc(c,228+Math.sin(i*28)*48,401+Math.cos(i*9)*45,4,'#fff','#faefdb')
c.restore()}
if(s.add.length===4)at(c,whisk.x,whisk.y,.77,1,()=>{
c.save();shadow(c,8,5);for(let i of [68,44,17]){let d='M0 -88C-'+i+' -28 -'+i+' 55 0 55C'+i+' 55 '+i+' -28 0 -88';path(c,d,null,'#8b7f84',7);path(c,d,null,'#fcf8fa',3)}
path(c,'M-14 -82L-16 -219Q0 -246 16 -219L14 -82Z','#ff96aa','#ad5e5c',3);path(c,'M-9 -103L-10 -210',null,'#ffccd5',5);disc(c,0,-210,7,'#fff4ef','#ae655d',2);path(c,'M-14 -89H14V-73H-14Z','#eddfd7','#ab8381',2);c.restore()})
}
function pan(c,s){
let r=clamp(s.pour/100,0,1),b=s.bake/100;c.save();shadow(c,15,15);disc(c,300,300,249,'#af9fa2','#8b767a',4);c.restore()
disc(c,300,295,243,'#eee7e5','#fff',4);disc(c,300,295,228,grad(c,342,373,305,'#fffaf7','#d3bdba','#876e73'),'#99797a',4)
if(r){let R=218*Math.sqrt(Math.min(r*1.15,1));c.save();disc(c,300,297,R,grad(c,264,222,300,b>.84?'#d99755':'#fff1b6',b>.84?'#ad582f':b>.58?'#ebb465':'#ffdf8c',b>.84?'#69351f':b>.58?'#bc692f':'#e9aa63'),'#d69259',3);c.clip()
for(let i=0;i<260;i++)disc(c,300+Math.cos(i*7)*Math.sqrt(i)*14,297+Math.sin(i*7)*Math.sqrt(i)*14,i%4+1,b>.55?'#a45a2233':'#fff5d9a1')
c.restore()}
if(!s.bake&&r>0&&r<1)path(c,'M295 302L377 52Q393 40 420 59L319 310Z','#ffe4a8','#e8b57e',2)
if(s.bake>0){c.save();c.globalAlpha=.28*b;disc(c,300,296,240,'#ff8023');c.restore()}
}
