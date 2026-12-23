flower.innerHTML=Array.from({length:6},(_,i)=>'<ellipse transform="rotate('+60*i+')" cy="-11" rx="8" ry="11" fill="#3874e7" stroke="none"/>').join('')+'<circle r="6" fill="#ffdf74" stroke="none"/>'
;[day,night,sound,plus,minus,reset].forEach((b,i)=>{b.ariaLabel=b.title;b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+['M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5L20 20M4 20l1.5-1.5m13-13L20 4','M21 14A9 9 0 0 1 10 3Q8 16 21 14Z','M9 17V6l11-3v12M9 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 15a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0','M5 12h14M12 5v14','M5 12h14','M3 11a9 9 0 1 1 2 7M3 4v7h7'][i]+'"/></svg>'})
let audio,loop,i=0
sound.onclick=()=>{if(loop){clearInterval(loop);loop=null;audio.close()}else{audio=new AudioContext;function note(){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=[392,493.88,587,740,659,587,440,329.63][i++%8];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.06);g.gain.exponentialRampToValueAtTime(.0001,t+2);o.connect(g).connect(audio.destination);o.start();o.stop(t+2)}note();loop=setInterval(note,620)}sound.classList.toggle("on",!!loop);sound.setAttribute("aria-pressed",!!loop)}
day.onclick=()=>{document.body.classList.remove('dark');day.classList.add('on');night.classList.remove('on')}
night.onclick=()=>{document.body.classList.add('dark');night.classList.add('on');day.classList.remove('on')}
let zh=false,refreshRoom=()=>{}
try{zh=localStorage.getItem('raorao-lang')==='zh'}catch{}
const focusWork=new URLSearchParams(location.search).get('focus')
const langParam=new URLSearchParams(location.search).get('lang')
if(localPreview && ['en','zh'].includes(langParam))zh=langParam==='zh';else if(['en','zh'].includes(langParam)){zh=langParam==='zh';try{localStorage.setItem('raorao-lang',langParam);if(!localPreview)history.replaceState(null,'',location.pathname+location.hash)}catch{}}
const tr=(en,cn)=>zh?cn:en
const portfolioRoot=localPreview?'https://raoraopage.com/':'./'
function boothURL(from){return portfolioRoot+'photo-booth/index.html?from='+from+'&lang='+(zh?'zh':'en')}
function openBoothCard(){
show(tr('Click! Photo Booth','咔嚓！电子大头贴机'),
tr('Pick a layout, take a few photos and write a little note on your print. Your photos stay on this device.','选个版式，拍一组照片，在相纸上写一句想留住的话。照片仅在本机处理。'),
'<a href="'+boothURL('room')+'">'+tr('Enter the booth →','进入拍照亭 →')+'</a>')
copy.insertAdjacentHTML('afterbegin','<img class="booth-cover" src="'+(localPreview?previewRoot+'booth.webp':'photo-booth/booth.webp')+'"  alt="">')
}
function beadURL(from){return (localPreview?'./bead-lab/index.html':'./bead-lab/')+'?from='+from+'&lang='+(zh?'zh':'en')}
function beadTitle(){return tr('Bead Lab','电子串珠工作室')}
function beadDescription(){return tr('Pair a moonstone with a glass heart, add a tiny charm, then turn your piece in 3D. Make a bracelet, necklace or phone strap and save it as a keepsake.','选一颗月光石，配一颗玻璃心，再挂上小吊坠。串成手链、项链或手机挂链，转一转，选个喜欢的角度保存成品卡。')}
function beadLink(from){return '<a href="'+beadURL(from)+'">'+tr('Open Bead Lab →','进入串珠工作室 →')+'</a>'}
function openBeadCard(){
 show(beadTitle(),beadDescription(),beadLink('room'))
 copy.insertAdjacentHTML('afterbegin','<img class="beadCover" src="./bead-lab/assets/table.webp" alt="">')
}
function work(){
return [tr('Indigo & Emotions','蓝绪共生'),tr('How blue are you today? Choose a mood and see how folds, knots and dips in indigo translate it into one of 13 scarf patterns. Meet the little guardian who comes with yours.','今天是什么蓝？选一种心情，看看折叠、扎结和浸染如何把情绪变成 13 款方巾纹样中的一款，再认识今天陪伴你的守护精灵。'),'<a href="'+portfolioRoot+'blue/index.html?lang='+(zh?'zh':'en')+'">'+tr('Explore Project →','进入体验 →')+'</a>']}
function show(t,p,a=""){copy.innerHTML="<h2>"+t+"</h2><p>"+p+"</p>"+a;info.showModal()}
function keyTitle(){return tr('Keycap Lab','键帽制造所')}
function keyURL(origin){return './keycap-lab/'+(localPreview?'index.html':'')+'?from='+origin+'&lang='+(zh?'zh':'en')}
function keyLink(origin){return '<a href="'+keyURL(origin)+'">'+tr('Open Keycap Lab','进入键帽制造所')+'</a>'}
function keyStory(){return tr('Tuck a blossom inside a clear keycap or perch a sleepy kitten on top. Give each key its own sound, then try your design on a one-, four- or nine-key pad.','把樱花藏进透明键帽，或让小猫趴在键面上。为每颗键选一种敲击声，拼成单键、四键或九键的小键盘。')}
function openKeycapCard(){
 show(keyTitle(),keyStory(),keyLink('room'))
 copy.insertAdjacentHTML('afterbegin','<div class="keyPicture"><img src="./keycap-lab/cover.webp" alt=""></div>')
}
function bakeryTitle(){return tr('Ichigo Biyori','莓日洋菓子店')}
function bakeryURL(from){return (localPreview?'./ichigo/index.html':'./ichigo/')+'?from='+from+'&lang='+(zh?'zh':'en')}
function bakeryLink(from){return '<a href="'+bakeryURL(from)+'">'+tr('Visit the pâtisserie →','去洋菓子店 →')+'</a>'}
function bakeryDescription(){
 return tr('A little pâtisserie under the cherry blossoms. Pipe the cream, add a strawberry or two and tie the ribbon. Spend your earnings on new toppings or a moonlit shopfront.','在樱花树下开一家洋菓子店。挤一圈奶油，摆上草莓，给客人的礼盒系好丝带。用赚来的金币添点新食材，也可以把小店换成蓝莓月夜。')
}
function openBakeryCard(){
 show(bakeryTitle(),bakeryDescription(),bakeryLink('room'))
 copy.insertAdjacentHTML('afterbegin','<div class="shopPicture"><img src="./ichigo/entrance.webp" alt=""></div>')
}
function profile(){
 show(tr('Hi, I’m Raorao.','你好，我是饶娆。'),
 tr('I design things you can play with. I love that two people can start with the same box of beads and make entirely different bracelets.','我喜欢做可以亲手玩的设计。给两个人同一盒珠子，最后会串出两条完全不同的手链。我最喜欢的，就是这种猜不到结果的时刻。'),
 '<p>'+tr('For me, life is about trying things for yourself. So I turned my portfolio into a house where you can dye a scarf to match your mood, take a photo, string a bracelet, design keycaps or run a bakery for a day.','对我来说，人生就是体验。所以我把作品集做成了一间小屋。你可以把今天的心情染成一块方巾，拍一组大头贴，串几颗珠子，做一枚键帽，或者当一天甜品店主。')+'</p><em class="motto">'+tr('I hope you leave with something you made.','希望你离开小屋时，能带走一件自己做的东西。')+'</em>')
 copy.insertAdjacentHTML('afterbegin','<div class="profileFlower" aria-hidden="true"><svg viewBox="-24 -24 48 48">'+flower.innerHTML+'</svg><small>'+tr('ABOUT ME','关于我')+'</small></div>')
}
function route(){
const list=location.hash==='#works'
if(info.open)info.close()
caption(zh)
const demo=location.hash==='#bloom'
splash.classList.toggle('demo',demo)
splash.classList.toggle('done',list||(!demo&&roomReady))
if(!list&&!demo)loadRoom()
document.body.classList.toggle('list',list)
for(let el of [worksTab,roomTab]){let active=(el===worksTab)===list;el.classList.toggle('on',active);el.setAttribute('aria-pressed',active)}
document.title=(list?tr('Works | ','作品 | '):'')+tr('Raorao — Design Portfolio','饶娆 — 个人设计作品集')
}
function translate(){
document.documentElement.lang=zh?'zh-CN':'en'
images.forEach((img,i)=>img.alt=tr("View indigo textile ","放大查看蓝染纹样 ")+(i+1))
document.querySelector('.brand small').textContent=tr('DESIGN PORTFOLIO','个人设计作品集')
document.querySelector('.brand span').textContent=tr("Raorao's House",'饶娆的小屋')
lang.textContent=tr('中','EN')
lang.title=tr('切换到中文','Switch to English')
roomTab.textContent=tr('House','小屋');worksTab.textContent=tr('Works','作品');aboutTab.textContent=tr('About','关于我')
document.querySelector('.help').textContent=tr(matchMedia('(pointer: coarse)').matches?'Drag to rotate · Pinch to zoom · Tap dots to explore':'Drag to rotate · Scroll to zoom · Click dots to explore','拖动旋转 · 滚轮或双指缩放 · 点击光点探索')
let [title,desc,url]=work()
project.innerHTML='<small>'+tr('01 / INTERACTIVE DESIGN','01 / 数字交互设计')+'</small><h1>'+title+'</h1><p>'+desc+'</p>'+url
const photoTitle=tr('Click! Photo Booth','咔嚓！电子大头贴机')
boothArt.href=boothURL('works');boothArt.ariaLabel=photoTitle
boothText.innerHTML='<small>'+tr('02 / INTERACTIVE DESIGN','02 / 数字交互设计')+'</small><h1>'+photoTitle+'</h1><p>'+tr('Step into the pink booth. Take a few photos or pick your own, try seven layouts and collect your print. Your photos stay on your device.','走进粉色拍照亭，拍一组照片，或者从相册里选几张。试试七种版式，挑个喜欢的相框，带走你的大头贴。照片仅在本机处理。')+'</p><a href="'+boothArt.href+'">'+tr('Enter the booth →','进入拍照亭 →')+'</a>'
const art=document.getElementById('beadArt')
art.href=beadURL('works');art.ariaLabel=beadTitle()
document.getElementById('beadText').innerHTML='<small>'+tr('03 / INTERACTIVE DESIGN','03 / 数字交互设计')+'</small><h1>'+beadTitle()+'</h1><p>'+beadDescription()+'</p>'+beadLink('works')
const bakeryArt=document.getElementById('shopArt')
bakeryArt.href=bakeryURL('works');bakeryArt.ariaLabel=bakeryTitle()
document.getElementById('shopText').innerHTML='<small>'+tr('04 / INTERACTIVE DESIGN','04 / 数字交互设计')+'</small><h1>'+bakeryTitle()+'</h1><p>'+bakeryDescription()+'</p>'+bakeryLink('works')
document.getElementById('keyArt').href=keyURL('works')
document.getElementById('keyArt').ariaLabel=keyTitle()
document.getElementById('keyText').innerHTML='<small>'+tr('05 / INTERACTIVE DESIGN','05 / 数字交互设计')+'</small><h1>'+keyTitle()+'</h1><p>'+keyStory()+'</p>'+keyLink('works')
info.querySelector('button').ariaLabel=tr('Close','关闭')
let labels=zh?['白天','夜晚','背景音乐']:['Day','Night','Music']
;[day,night,sound].forEach((b,i)=>b.title=b.ariaLabel=labels[i])
route();refreshRoom()
}
 aboutTab.onclick=profile
window.addEventListener('hashchange',route)
lang.onclick=()=>{zh=!zh;try{localStorage.setItem('raorao-lang',zh?'zh':'en')}catch{}translate()}
let failed=false,started=false,roomReady=false
function firstPaint(){
 if(roomReady)return
 roomReady=true
 requestAnimationFrame(()=>{if(location.hash!=='#bloom')splash.classList.add('done')})
}
function loadRoom(){
if(failed){location.hash='works';return}
if(started)return
started=true
function next(src){let script=document.createElement('script');script.async=false;script.src=src;script.onerror=unavailable;document.body.append(script);return script}
function unavailable(){failed=true;if(location.hash==='#bloom')return;toast.textContent=tr('3D unavailable · Open Works','暂时无法显示小屋，请点击作品');splash.classList.add('done');location.hash='works'}
view.addEventListener('webglcontextcreationerror',unavailable)
if(localPreview){next(previewRoot+'texture.js');next(previewRoot+'three.js');next(previewRoot+'round.js')}
else{next('three.js');next('round.js')}
next(localPreview?'room.js':'room.js?v=loft03').onload=()=>{
 if(!roomReady&&!document.body.classList.contains('list'))unavailable()
}
}
info.onclose=()=>info.classList.remove('image')
info.onclick=e=>{if(e.target===info)info.close()}
const images=[...document.querySelectorAll('.gallery img')]
images.forEach((img,i)=>{
img.tabIndex=0;img.role='button'
img.onclick=()=>{info.classList.add('image');copy.replaceChildren(new Image());const full=copy.firstChild;full.src=img.currentSrc||img.src
if(localPreview)return;const large=new Image();large.src=img.dataset.original
large.decode().then(()=>{if(full.isConnected)full.src=large.src}).catch(()=>{});copy.firstChild.alt=img.alt;info.showModal()}
img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
})
translate()

// Keep the portfolio in the language chosen during the visit.
window.addEventListener('pageshow', e=>{
 if(!e.persisted)return
 try{const code=localStorage.getItem('raorao-lang')
 if(code && zh!==(code==='zh')){zh=code==='zh';translate()}}catch{}
})

if(location.hash==='#works' && ['beads','ichigo','keys'].includes(focusWork)){
 requestAnimationFrame(()=>document.getElementById(focusWork==='keys'?'keyWork':focusWork==='ichigo'?'shopWork':'beadWork').scrollIntoView({block:'center'}))
 if(!localPreview)history.replaceState(null,'',location.pathname+location.hash)
}
