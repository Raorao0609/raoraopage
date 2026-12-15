const query=new URLSearchParams(location.search)
let en=query.get('lang')==='en'
try{if(!['en','zh'].includes(query.get('lang')))en=localStorage.getItem('indigo-language')==='en'}catch{}
const tr=(zh,english)=>en?english:zh
const moods=['心动','焦虑','放空','专注','疗愈','上头','摆烂','社恐']
const labels=['Smitten','Anxious','Daydreaming','Focused','Healing','Fired Up','Off Duty','Shy']
const moodsEN=['Thinking of someone makes me smile.','Something’s weighing on my mind.','My mind could use a break.','I want to keep working on this.','I can finally breathe a little easier.','I can’t wait to get started.','I just want to lie down for a bit.','It’s a little loud. I need some time alone.']
const feeling=m=>tr(m,labels[moods.indexOf(m)])
const phrases=['A little crush','Can’t hide my smile','Butterflies','Thoughts on repeat','Just drifting','Miles away','Finding my rhythm','In the zone','A deep breath','Feeling better','Full of energy','Let’s go','Time out','A lazy day','A little shy','Time alone']
const captions=['Bubu hugs an indigo heart and smiles.','Caught in a tangle of knots, Bubu breaks a tiny sweat.','Bubu settles into a cloud and lets the mind wander.','Bubu opens a notebook to capture a thought.','Eyes closed, Bubu holds a mended heart close.','Bubu leaps for joy, arms wide open.','Bubu curls up under a checked blanket.','Bubu peeks out from behind an indigo scarf.']
const titlesEN=['Heart Aflutter','A Quiet Crush','Finding a Rhythm','Restless Feet','A Blank Space','Letting Go','In My Bubble','A Burst of Energy','Taking Five','Tangled Thoughts','Deep Focus','At Ease','Wandering Thoughts']
const detailsEN=['Bright blue blooms spill out from the centre. You can’t hide that smile any longer.','Tiny flowers skip across a diagonal of white, like the first flutter of a crush.','Soft squares guide you gently into your own rhythm.','Short marks sweep along a curve like toes tapping under a chair.','A few fine lines leave a generous patch of white for daydreams.','Follow the lines out from the tightly bound centre and feel them loosen.','Between the pale circles, a pool of deep indigo gives you a little room of your own.','A fan of long streaks bursts from the centre, carrying a rush of energy across the cloth.','Diamonds soften into hanging drops. Let yourself unwind a little today.','Before one curve ends, another thought loops back around.','Layer upon layer of mirrored lines draws your gaze to a single point.','One stripe follows another, as steady as your breathing.','Blue flecks drift freely across the cloth. Let your thoughts go with them.']
const wishesEN=['When something makes you smile, let that smile linger.','You can keep that little crush to yourself for now.','Enjoy the moment when everything starts to flow.','If you can’t sit still, a short walk counts too.','Leave a little space in your day for doing nothing.','Take your time finishing that long sigh of relief.','You get to choose how close to the crowd you want to be.','Write down what you most want to do while the spark is fresh.','Let your shoulders drop. Take a break.','Pick one small thing in front of you. The other thoughts can wait.','May you find a quiet stretch of time for what holds your attention.','Remember how this pace feels. You can come back to it.','Let your mind wander and see where it settles.']
function chromeText(){
const code=en?'en':'zh'
document.documentElement.lang=en?'en':'zh-CN'
try{localStorage.setItem('indigo-language',code)}catch{}
if(query.has('lang')){query.delete('lang');try{history.replaceState(null,'',location.pathname+(query.size?'?'+query:'')+location.hash)}catch{}}
document.title=tr('蓝染心事 · '+(atlas?'纹样图鉴':'方巾染坊'),'Indigo & Emotions · '+(atlas?'Pattern Gallery':'Dye Studio'))
document.querySelector('.brand').innerHTML='<i class="mark"></i>'+tr('蓝染心事','Indigo & Emotions')
toggle.textContent=tr('EN','中');toggle.ariaLabel=tr('Switch to English','切换到中文')
restart.textContent=tr('回到染坊','Studio home')
portfolio.textContent=tr('← 作品集','← Portfolio')
portfolio.href='../index.html?lang='+code+'#works'
if(atlas)restart.href='index.html?lang='+code
else document.querySelector('footer').textContent=tr('蓝染情绪方巾集　／　十三款布样','Indigo & Emotions　/　13 scarf patterns')
}
