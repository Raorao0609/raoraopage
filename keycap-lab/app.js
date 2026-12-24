'use strict';
const $=s=>document.querySelector(s), letters=['Q','W','E','A','S','D','Z','X','C'];
const colors=[['#f3a9ca','#ffe7f2','樱花粉','Sakura'],['#ae9bea','#e9dcff','薰衣草','Lavender'],['#9edbd8','#ddfff6','薄荷绿','Mint'],['#99c7f2','#e4f4ff','冰湖蓝','Ice blue'],['#f7c38a','#fff1cf','杏桃橘','Apricot'],['#f5dd88','#fff8d5','蜂蜜黄','Honey'],['#ef93af','#ffe0ec','莓果红','Berry'],['#f3edf9','#ffffff','珍珠白','Pearl'],['#a5e2af','#e4ffe4','青苹果','Apple'],['#b3acdb','#f2ebff','雾紫','Lilac']];
const materials=[['crystal','水晶','Crystal'],['jelly','果冻','Jelly'],['ceramic','陶瓷','Ceramic'],['pearl','珠光','Pearl'],['matte','磨砂','Matte']];
const shapes=[['square','方形','Square'],['soft','圆方','Soft square'],['round','圆形','Round'],['heart','爱心','Heart'],['flower','花朵','Flower'],['cat','猫咪','Cat']];
const inside=[['none','无','None','—'],['glitter','亮片','Glitter','✦'],['stars','星光','Stars','✧'],['petals','花瓣','Petals','✿'],['bubbles','泡泡','Bubbles','○']];
let layer='charm';
const toys='kitten rabbit teddy duck sakura strawberry ribbon butterfly cake flan donut macaron paw star shell cherry'.split(' ').map((id,i)=>[id,'奶猫 小兔 小熊 小鸭 樱花 草莓 蝴蝶结 蝴蝶 蛋糕 布丁 甜甜圈 马卡龙 猫爪 星星 贝壳 樱桃'.split(' ')[i],'Kitten Bunny Bear Duck Sakura Berry Bow Butterfly Cake Flan Donut Macaron Paw Star Shell Cherries'.split(' ')[i]]);
toys.push(...'heartcharm pearlcharm flowercharm rose biscuit whale octopus axolotl peach mushroom cloud moon rainbow mermaid seal planet'.split(' ').map((id,i)=>[id,'玻璃心 珍珠 雏菊 玫瑰 熊饼干 鲸鱼 小章鱼 六角恐龙 蜜桃 蘑菇 云朵 月亮 彩虹 鱼尾 小海豹 星球'.split(' ')[i],'Heart Pearl Daisy Rose Cookie Whale Octopus Axolotl Peach Mushroom Cloud Moon Rainbow Mermaid Seal Saturn'.split(' ')[i]]));
inside.push(...toys);const charms=[...toys,['none','无','None','—']];
const dict={home:['返回封面','Back to cover'],startText:['挑选键帽，给每一颗配上喜欢的声音。','Pick your keycaps and give each one its own sound.'],enter:['进入制造所','Enter studio'],listen:['试听','Test'],subtitle:['键帽制造所','KEYCAP STUDIO'],diy:['DIY 工作台','DIY Studio'],play:['沉浸敲击','ASMR Play'],heading:['把喜欢，装进指尖。','Little keys, big joy.'],intro:['打造属于你的九颗小小键帽。轻轻一按，听见快乐。','Make nine little keys of your own. Tap to hear the joy.'],random:['✦ 随机搭配','✦ Shuffle'],live:['实时工作台','Live workbench'],guide:['键盘也可以敲哦','Try your keyboard'],switch:['单键音色','Key sound'],soundDesc:['戴上耳机，享受声音细节','Headphones recommended'],taps:['次敲击','taps'],editorTitle:['键帽定制','Keycap design'],selectTip:['点击工作台的任意键帽进行编辑','Tap any keycap to customize it'],material:['材质','Material'],shape:['造型','Shape'],decor:['装饰','Charms'],apply:['应用到全部','Apply to all'],reset:['重置','Reset'],swap:['交换位置','Swap keys'],saved:['设计自动保存在此浏览器','Design saved in this browser']};
let swapPending=false;let lang=0,active=0,tab='decor',mode='diy',count=0,sound=true,axis='thock';
const base=(i)=>({color:colors[[0,1,2,3,4,5,7,6,9][i]][0],color2:colors[[0,1,2,3,4,5,7,6,9][i]][1],material:['crystal','jelly','crystal','pearl','ceramic','jelly','pearl','crystal','ceramic'][i],shape:['soft','square','square','square','round','soft','square','soft','square'][i],inside:['glitter','stars','bubbles','none','none','petals','none','glitter','none'][i],charm:['none','heartcharm','none','pearlcharm','flowercharm','none','bowcharm','starcharm','none'][i],legend:true,custom:''});
let keys=letters.map((_,i)=>base(i));try{let d=JSON.parse(localStorage.getItem('keycap-lab-1'));if(d&&Array.isArray(d.keys)&&d.keys.length===9){keys=d.keys.map((k,i)=>({...base(i),...k}));lang=d.lang===1?1:0;axis=d.axis||'thock';sound=d.sound!==false;}}catch{}

const tones=['thock','pop','click','soft','bubble','wood','glass','snap','deep'];
const namesCN=['奶油轴','果冻轴','青轴','静音轴','气泡','木块','玻璃珠','响指','低沉轴'],namesEN=['Creamy','Jelly','Clicky','Soft','Bubble','Wood','Glass','Snap','Deep'];
const fresh=i=>({...base(i),shape:'soft',material:['ceramic','crystal','jelly','crystal','ceramic','pearl','jelly','crystal','ceramic'][i],color:['#f49bbb','#f8a1c0','#ffcedd','#ffa4c0','#fff5fb','#f8c5d8','#f59ab0','#e7aece','#fff4fc'][i],color2:'#fff6fc',charm:['kitten','none','cake','none','paw','heartcharm','flowercharm','none','rabbit'][i],inside:['none','sakura','none','rabbit','none','glitter','none','kitten','none'][i],tone:tones[i],legend:false});
let layouts={1:[fresh(0)],4:[0,1,3,4].map(fresh),9:letters.map((_,i)=>fresh(i))},size=4;
if(localStorageSafe('keycap-lab-1'))layouts[9]=keys.map((k,i)=>({...k,tone:tones[i]}));
function localStorageSafe(name){try{return JSON.parse(localStorage.getItem(name))}catch{return null}}
const prior=localStorageSafe('caps2');if(prior){layouts=prior.layouts;lang=prior.lang;sound=prior.sound;size=prior.size}
keys=layouts[size];

function sizes(){
 document.body.dataset.size=size;
 letters.splice(0,letters.length,...(size===1?'Q':size===4?'QWAS':'QWEASDZXC'));
 $('.mini-keys').replaceChildren(...letters.map(l=>el('kbd','',l)));
 document.querySelectorAll('.sizes').forEach(node=>{node.replaceChildren();[1,4,9].forEach((n,i)=>{let b=el('button',n===size?'chosen':'',lang?['Single','4 keys','9 keys'][i]:['单键','四键','九键'][i]);let grid=el('i');grid.style.setProperty('--n',Math.sqrt(n));for(let j=0;j<n;j++)grid.append(el('b'));b.prepend(grid);b.onclick=()=>{if(document.body.classList.contains('closed'))playAudio(['pop','thock','click'][i]);[...down].forEach(release);save();size=n;keys=layouts[n];active=0;swapPending=false;$('#swap').classList.remove('active');save();translate()};node.append(b)})})
}
const tr=(a,b)=>lang?b:a;
const label=(arr,value)=>{let row=arr.find(x=>x[0]===value);return row?row[lang+1]:''};
function el(tag,className,text){const o=document.createElement(tag);if(className)o.className=className;if(text!==undefined)o.textContent=text;return o}
function legacy(k,i,mini=false){let d=el('span','cap '+k.material+' '+k.shape);d.style.setProperty('--c',k.color);d.style.setProperty('--c2',k.color2);let face=el('span','cap-face');d.append(el('span','wall'));if(k.inside!=='none'){let sym={glitter:'',stars:'✧',petals:'✿',bubbles:'○'}[k.inside];face.append(el('span','embedded '+k.inside,sym))}if(k.charm!=='none'){let sym={flowercharm:'',pearlcharm:'',heartcharm:'♥',starcharm:'★',bowcharm:'୨୧'}[k.charm];face.append(el('span','charm '+k.charm,sym))}if(k.legend&&!mini)face.append(el('span','legend',k.custom||letters[i]));d.append(face);if(toys.some(t=>t[0]===k.charm))d.append(el('span','toy '+k.charm));return d}

function art(id,cls){
 id=({petals:'sakura',bowcharm:'ribbon',starcharm:'star'})[id]||id;let n=toys.findIndex(t=>t[0]===id),o=el('span',cls);
 if(n>=0){o.classList.add('figurine');if(n>=16){o.classList.add('sweet');n-=16}o.style.backgroundPosition=(n%4)*100/3+'% '+Math.floor(n/4)*100/3+'%'}
 else {o.textContent=([...inside,...charms].find(t=>t[0]===id)||[])[3]||'';o.classList.add('symbol',id)}
 return o
}
const selected=new WeakMap();
function items(k,field){
 const prop=field+'List';
 if(!k[prop])k[prop]=k[field]==='none'?[]:[{id:k[field],x:50,y:field==='inside'?50:33,s:field==='inside'?72:73,r:0}];
 for(const p of k[prop])p.id=({starcharm:'star',bowcharm:'ribbon',petals:'sakura'})[p.id]||p.id;return k[prop]
}
function place(node,a){
 node.style.left=a.x+'%';node.style.top=a.y+'%';node.style.width=a.s+'%';
 node.style.transform='translate(-50%,-50%) rotate('+a.r+'deg)';
}
function drawPieces(parent,k,field){
 const arr=items(k,field);
 arr.forEach((a,n)=>{
 const part=el('span','piece');part.dataset.field=field;part.dataset.n=n;place(part,a);
 part.append(art(a.id,'miniature'));parent.append(part)
 })
}
let movingFrame=0;
function moveArt(){
 if(movingFrame)return;
 movingFrame=requestAnimationFrame(()=>{
 movingFrame=0;
 for(const root of [stage,$('#keys').children[active]]){
 for(const node of root.querySelectorAll('.piece')){
 const a=items(keys[active],node.dataset.field)[+node.dataset.n];
 if(a)place(node,a)
 }
 }
 })
}
function refreshArt(){
 let k=keys[active];
 $('#preview-cap').replaceChildren(cap(k,active));
 $('#keys').children[active].replaceChildren(cap(k,active));
 highlight();save()
}
function highlight(){
 const arr=items(keys[active],layer);
 $('#preview').querySelectorAll('.piece').forEach(p=>p.classList.toggle('picked',tab==='decor'&&p.dataset.field===layer&&+p.dataset.n===(selected.get(arr)??arr.length-1)));
}
function addPiece(field,id){
 const arr=items(keys[active],field),n=arr.length;
 let [x,y]=[[50,34],[74,52],[25,51],[69,19],[31,19],[50,55]][n%6];
 if(field==='inside')y+=13;
 if(n>=6){x=24+(n*37)%53;y=19+(n*23)%(field==='inside'?63:39)}
 arr.push({id,x,y,s:n?32:field==='charm'&&items(keys[active],'inside').length?42:63,r:0});
 selected.set(arr,n);refreshArt();pieceTools()
}
function pieceTools(){
 const host=$('#pieces');host.replaceChildren();host.hidden=tab!=='decor';if(host.hidden)return;
 let arr=items(keys[active],layer),idx=selected.get(arr)??arr.length-1;
 highlight();
 if(!arr.length){host.append(el('div','tip',tr('点选下方装饰，可连续添加多件','Choose decorations below to add them')));return}
 let strip=el('div','strip');
 arr.forEach((a,i)=>{let b=el('button',i===idx?'on':'');b.append(art(a.id,'trinket'));b.title=label(layer==='inside'?inside:charms,a.id)+' '+(i+1);b.setAttribute('aria-label',b.title);b.onclick=()=>{selected.set(arr,i);pieceTools()};strip.append(b)});
 let line=el('div','pieceLine');line.append(strip);
 for(let [title,action] of [[tr('置顶','Front'),()=>{arr.push(arr.splice(idx,1)[0]);selected.set(arr,arr.length-1)}],[tr('删除','Delete'),()=>{arr.splice(idx,1);selected.delete(arr)}]]){
 let b=el('button','editBtn',title);b.onclick=()=>{action();refreshArt();pieceTools()};line.append(b)}
 host.append(line);strip.scrollLeft=Math.max(0,strip.children[idx].offsetLeft-strip.clientWidth/2);
 let a=arr[idx];
 for(let [key,min,max,name,unit] of [['s',10,95,tr('大小','Size'),'%'],['r',-180,180,tr('旋转','Rotate'),'°']]){
 let row=el('label','tuner',name),inp=el('input'),out=el('output','',a[key]+unit);
 Object.assign(inp,{type:'range',min,max,value:a[key]});
 inp.oninput=()=>{a[key]=Number(inp.value);out.textContent=a[key]+unit;moveArt()};
 row.append(inp,out);host.append(row)}
}
let drag=null;
const stage=$('#preview');
stage.onpointerdown=e=>{
 const p=e.target.closest('.piece');if(!p||tab!=='decor'||drag)return;
 let field=p.dataset.field,arr=items(keys[active],field),idx=+p.dataset.n;
 selected.set(arr,idx);let a=arr[idx],rect=p.parentElement.getBoundingClientRect();
 drag={id:e.pointerId,a,rect,x:a.x,y:a.y,cx:e.clientX,cy:e.clientY,field};
 stage.setPointerCapture(e.pointerId);e.preventDefault();
 if(layer!==field){layer=field;renderEditor()}else pieceTools()
};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 let {a,rect,x,y,cx,cy,field}=drag;
 let margin=field==='inside'?a.s*.36:Math.max(13,a.s*.4);
 a.x=Math.round(Math.min(100-margin,Math.max(margin,x+100*(e.clientX-cx)/rect.width)));
 a.y=Math.round(Math.min(field==='inside'?100-margin:66-a.s*.14,Math.max(field==='inside'?margin:9,y+100*(e.clientY-cy)/rect.height)));
 moveArt()
};
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>{if(drag?.id===e.pointerId){drag=null;save()}};

const contours={};
for(const shape of ['flower','heart']){
 const pts=[];
 if(shape==='heart'){
 let start=[50,22];
 for(const [ax,ay,bx,by,cx,cy] of [[39,-1,3,5,5,34],[6,53,26,69,44,86],[48,90,52,90,56,86],[74,69,94,53,95,34],[97,5,61,-1,50,22]]){
 for(let i=0;i<32;i++){let t=i/32,u=1-t;pts.push([0,1].map(j=>u**3*start[j]+3*u*u*t*[ax,ay][j]+3*u*t*t*[bx,by][j]+t**3*[cx,cy][j]))}
 start=[cx,cy]
 }
 }else for(let i=0;i<200;i++){
 let t=i*Math.PI/100,q=Math.cos(5*t),r=39.5+6.4*q-.7*Math.cos(10*t);
 pts.push([50+r*1.06*Math.sin(t),48-r*Math.cos(t)])
 }
 contours[shape]=pts
}
function profile(shape,scale=1,y=0){
 let path=new Path2D();
 for(let [a,b] of contours[shape])path.lineTo(50+(a-50)*scale,37+(b-48)*scale*.8+y);
 path.closePath();return path
}
function sculpt(k,res){
 const node=el('canvas','sculpt');node.width=node.height=res;
 const ctx=node.getContext('2d');ctx.scale(res/100,res/100);
 const glass=k.material==='crystal',matte=k.material==='matte',pearl=k.material==='pearl',shine=matte?.15:glass?.98:.73;
 const blend=(x,y,X,Y,colors)=>{const g=ctx.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g};
 const coat=(path,c,opacity=1)=>{ctx.globalAlpha=opacity;ctx.fillStyle=c;ctx.fill(path)};
 const edge=(path,c,width,opacity=1)=>{ctx.globalAlpha=opacity;ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke(path)};
 const base=blend(0,5,0,95,[k.color2,k.color,k.color]);
 const side=blend(5,0,95,0,['#4f172752','#fff8','#fff2','#84294952','#fffd','#fff5','#53102a50','#fff6','#56263755']);
 for(let i=46;i>=0;i--){
 let t=i/46,p=profile(k.shape,.92+.075*t+.012*Math.sin(Math.PI*t),25*t);
 coat(p,base);coat(p,side,glass?1:.62);coat(p,'#5c102c',.04+.14*t+.22*Math.pow(t,16));
 if(glass)edge(p,'white',.55,.028+.57*Math.pow(t,26))
 }
 if(glass){
  const facets=blend(4,0,96,0,['#fff0','#fff9','#6c29434d','#fff3','#fffd','#ffcce944','#75284933','#fff9','#fff1','#ffffff86','#81324d55','#fffd','#fff0']);
  coat(profile(k.shape,.965,21),k.color2,.26);
  coat(profile(k.shape,.965,21),facets,.78);
  for(let [amount,dy,color,lw] of [[.97,22,'#fff9',1.2],[.91,20,'#71163a33',1],[.83,14,'#ffffff45',.7]]){
   edge(profile(k.shape,amount,dy),color,lw)
  }
  coat(profile(k.shape,.82,14),k.color2,.24)
 }
 const top=profile(k.shape,.92);
 coat(top,blend(25,5,62,72,[k.color2,k.color,k.color]));
 coat(top,'white',glass?.52:matte?.2:.13);
 ctx.save();ctx.clip(top);
 if(pearl)coat(top,blend(25,8,60,75,['#ffe4a1','#efffff','#94deff','#ee97ff','#fff1b4']),.41);
 const glow=ctx.createRadialGradient(46,26,6,50,37,42);
 glow.addColorStop(0,'#fff6');glow.addColorStop(.8,'#fff0');glow.addColorStop(1,'#ffffff94');coat(top,glow);
 const rim=blend(10,6,45,69,['#ffffff','#fff2','#71214340','#ffffff']);
 edge(top,rim,9,.42);edge(top,rim,4,shine);edge(top,'white',1.15,shine);
 if(glass){edge(profile(k.shape,.83),'#88355540',1.7);edge(profile(k.shape,.81),'#fff9',.85)}
 coat(top,blend(17,12,81,54,['#fff0','#fff6','#fff0','#fff0','#fff4','#fff0']),shine);
 ctx.restore();edge(top,'#fff9',.7,shine);
 ctx.globalAlpha=shine;ctx.fillStyle='white';
 for(let [X,Y,A,B,T] of k.shape==='heart'?[[17,19,6,1.5,-.85],[24,14,2,.9,-.2],[76,14,5,1,.48],[83,18,1,1,0],[53,66,3,.75,-.7]]:[[41,10,5,1,-.6],[47,8,1.5,.8,0],[15,28,5,1,-.8],[76,25,5,.9,.15],[32,61,4,1,.55]]){
 ctx.beginPath();ctx.ellipse(X,Y,A,B,T,0,Math.PI*2);ctx.fill()
 }
 return node
}
function cap(k,i,mini=false){
 let o=el('span','resin '+k.shape+' '+k.material);
 o.style.setProperty('--c',k.color);o.style.setProperty('--c2',k.color2);
 let body=el('span','bodycap');body.append(el('span','basecoat'),el('span','photo'),el('span','shade'));o.append(contours[k.shape]?sculpt(k,mini?104:480):body);
 let inset=!mini&&items(k,'inside').length;
 if(inset){
 let pocket=el('span','pocket');if(contours[k.shape])pocket.style.clipPath='polygon('+contours[k.shape].map(([x,y])=>(50+(x-50)*.79/0.68)+'% '+((25+(y-48)*.632)/.54)+'%').join(',')+')';
 drawPieces(pocket,k,'inside');
 for(let j=0;j<12;j++){let bead=el('i');bead.style.cssText='left:'+ (47+39*Math.cos(j*2.4))+'%;top:'+(48+38*Math.sin(j*2.4))+'%;width:'+(2+j%4)+'%';pocket.append(bead)}
 pocket.append(el('span','lens'));o.append(pocket)}
 if(!mini)drawPieces(o,k,'charm');
 if(k.legend&&!mini)o.append(el('span','letter',k.custom||letters[i]));
 return o
}
function renderKeys(){let node=$('#keys');node.replaceChildren();keys.forEach((k,i)=>{let b=el('button','key-slot'+(i===active?' selected':''));b.setAttribute('aria-label',letters[i]+' '+tr('键帽','keycap'));b.dataset.index=i;b.append(cap(k,i));b.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;b.setPointerCapture(e.pointerId);if(swapPending)selectKey(i);press(i);if(mode==='diy')selectKey(i);});b.addEventListener('pointerup',()=>release(i));b.addEventListener('pointercancel',()=>release(i));b.addEventListener('lostpointercapture',()=>release(i));b.addEventListener('click',e=>{if(e.detail===0){if(swapPending)selectKey(i);press(i);if(mode==='diy')selectKey(i);setTimeout(()=>release(i),110)}});node.append(b)});}
function selectKey(i){if(active===i&&!swapPending)return;if(swapPending){swapPending=false;$('#swap').classList.remove('active');if(i!==active){[keys[active],keys[i]]=[keys[i],keys[active]];active=i;save();document.querySelectorAll(".key-slot").forEach((b,n)=>b.replaceChildren(cap(keys[n],n)));toast(tr('已交换键帽位置','Keycaps swapped'))}else toast(tr('已取消交换','Swap cancelled'));}active=i;document.querySelectorAll('.key-slot').forEach((b,n)=>b.classList.toggle('selected',n===i));renderEditor();}
function update(k,v){let scroll=$('.decor-list')?.scrollTop;keys[active][k]=v;save();renderKeys();renderEditor();if(scroll&&$('.decor-list'))$('.decor-list').scrollTop=scroll}
function updateColor(c){keys[active].color=c[0];keys[active].color2=c[1];save();renderKeys();renderEditor()}
function group(container,cn,en){container.append(el('div','group-title',tr(cn,en)))}
function choices(container,arr,field,cls){const list=el('div',cls);arr.forEach(row=>{const b=el('button','choice'+(cls!=='decor-list'&&keys[active][field]===row[0]?' active':''));b.type='button';b.setAttribute('aria-pressed',String(cls!=='decor-list'&&keys[active][field]===row[0]));if(field==='shape'||field==='material'){let sample=el('span','sample');sample.append(cap({...keys[active],[field]:row[0],charm:'none',inside:'none',legend:false},active,true));b.append(sample)}else b.append(art(row[0],'trinket'));b.append(el('span','',row[lang+1]));b.onclick=()=>cls==='decor-list'?addPiece(field,row[0]):update(field,row[0]);list.append(b)});container.append(list)}
function renderEditor(){const k=keys[active];axis=k.tone;$('#switch-type').value=axis;$('#soundKey').textContent=letters[active];$('#key-label').textContent=letters[active];$('#preview-cap').replaceChildren(cap(k,active));let c=colors.find(c=>c[0]===k.color);$('#preview-name').textContent=label(materials,k.material)+' · '+(c?c[lang+2]:tr('自定义色','Custom color'));document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));let o=$('#options');o.replaceChildren();pieceTools();stage.classList.toggle('editing',tab==='decor');
if(tab==='material'){group(o,'选择材质','Choose a material');choices(o,materials,'material','material-list');group(o,'色彩配方','Color palette');let sw=el('div','swatches');colors.forEach(c=>{let b=el('button','swatch'+(k.color===c[0]?' active':''));b.style.background='linear-gradient(145deg,'+c[1]+','+c[0]+')';b.title=c[lang+2];b.setAttribute('aria-label',c[lang+2]);b.onclick=()=>updateColor(c);sw.append(b)});let picker=el('input','color-input');picker.type='color';picker.value=k.color;picker.title=tr('自定义主色','Custom color');picker.setAttribute('aria-label',picker.title);picker.oninput=e=>{k.color=e.target.value;recolor(k);$('#preview-cap').replaceChildren(cap(k,active));$('#preview-name').textContent=label(materials,k.material)+' · '+tr('自定义色','Custom color')};picker.onchange=renderEditor;sw.append(picker);o.append(sw);group(o,'渐变辅色','Gradient color');let p=el('input','color-input');p.type='color';p.value=k.color2;p.setAttribute('aria-label',tr('渐变辅色','Gradient color'));p.oninput=e=>{k.color2=e.target.value;recolor(k);$('#preview-cap').replaceChildren(cap(k,active))};o.append(p)}
else if(tab==='shape'){group(o,'选择帽型','Choose a shape');choices(o,shapes,'shape','shape-list');group(o,'自定义键面字符','Custom legend');let inp=el('input');inp.type='text';inp.maxLength=3;inp.placeholder=letters[active];inp.value=k.custom;inp.setAttribute('aria-label',tr('自定义字符','Custom legend'));inp.oninput=e=>{k.custom=e.target.value;save();renderKeys();$('#preview-cap').replaceChildren(cap(k,active))};let row=el('div','option-row');row.append(inp);o.append(row);let toggle=el('label','toggle-row',tr('显示字符','Show legend'));let check=el('input');check.type='checkbox';check.checked=k.legend;check.onchange=e=>update('legend',e.target.checked);toggle.append(check);o.append(toggle)}
else {
let bar=el('div','layers');for(const [id,cn,en] of [['charm','表面摆件','On top'],['inside','树脂内嵌','In resin']]){
let b=el('button',layer===id?'chosen':'',tr(cn,en));b.onclick=()=>{layer=id;renderEditor()};bar.append(b)}
o.append(bar);
let arr=layer==='inside'?inside:charms;
o.append(el('div','tip',tr('点击添加，可叠放多件；在上方拖动调整位置','Tap to add more. Drag in the preview to move.')));choices(o,[...toys,...arr.filter(x=>x[3]&&!['none','petals'].includes(x[0]))],layer,'decor-list');
}}
const noiseCache=new Map();let ctx;function playAudio(axis=keys[active].tone,up=false){if(!sound)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();const now=ctx.currentTime, p={bubble:[.14,2100,480,.18],wood:[.07,1150,345,.2],glass:[.18,6700,1360,.12],snap:[.085,4800,790,.21],deep:[.15,510,84,.28],thock:[.105,950,155,.19],click:[.07,3300,570,.13],pop:[.12,1400,250,.17],soft:[.052,570,90,.075]}[axis]||[.1,900,140,.15];let b=noiseCache.get(axis);if(!b){b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*p[0]),ctx.sampleRate);let data=b.getChannelData(0);for(let j=0;j<data.length;j++){let t=j/ctx.sampleRate;data[j]=(Math.random()*2-1)*Math.exp(-t/(p[0]*.14))*(1-.2*Math.sin(t*1700));}noiseCache.set(axis,b)}let source=ctx.createBufferSource();source.buffer=b;let filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=p[1]*(.9+Math.random()*.2);let gain=ctx.createGain();gain.gain.value=p[3]*(up?.34:1)*1.7;source.connect(filter).connect(gain).connect(ctx.destination);source.start(now);let osc=ctx.createOscillator(),g=ctx.createGain();osc.type=axis==='click'?'triangle':'sine';osc.frequency.setValueAtTime(p[2]*(axis==='bubble'?.4:axis==='glass'?1.01:1.7)*(up?1.5:1),now);osc.frequency.exponentialRampToValueAtTime(p[2]*(up?1.45:1),now+.025);g.gain.setValueAtTime(p[3]*(up?.13:.55),now);g.gain.exponentialRampToValueAtTime(.001,now+(axis==='glass'?.17:.055));osc.connect(g).connect(ctx.destination);osc.start(now);osc.stop(now+.18)}catch{}}
let starts={},down=new Set();function press(i){if(down.has(i))return;down.add(i);starts[i]=performance.now();let b=$('#keys').children[i];if(b)b.classList.add('pressed');count++;$('#press-count').textContent=count;playAudio(keys[i].tone);if(mode==='play'){active=i;$('#soundKey').textContent=letters[i];$('#switch-type').value=keys[i].tone}}function release(i){if(down.delete(i)&&keys[i])playAudio(keys[i].tone,true);let b=$('#keys').children[i];if(b)setTimeout(()=>{if(!down.has(i))b.classList.remove('pressed')},Math.max(0,78-(performance.now()-starts[i])))}
function keyIndex(e){if(e.code==='Space'&&size===1&&e.target===document.body)return 0;let n=Number(e.code.replace(/^(Digit|Numpad)/,''));if(n>=1&&n<=size)return n-1;return letters.findIndex(x=>'Key'+x===e.code)}
document.addEventListener('keydown',e=>{if($('#pop').open||document.body.classList.contains('closed')||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;let i=keyIndex(e);if(i<0)return;e.preventDefault();press(i)});document.addEventListener('keyup',e=>{let i=keyIndex(e);if(i>=0)release(i)});window.addEventListener('blur',()=>{[...down].forEach(release)});
function setMode(m){swapPending=false;$('#swap').classList.remove('active');if(m==='diy'){renderEditor();document.querySelectorAll('.key-slot').forEach((b,i)=>b.classList.toggle('selected',i===active))}mode=m;document.body.classList.toggle('immersion',m==='play');$('#play').classList.toggle('active',m==='play');$('#diy').classList.toggle('active',m==='diy');$('#play').setAttribute('aria-pressed',String(m==='play'));$('#diy').setAttribute('aria-pressed',String(m==='diy'))}
let timer;function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),1700)}
function recolor(k){if(contours[k.shape]){$("#keys").children[active].replaceChildren(cap(k,active));return}
 const face=$('#keys').children[active].firstChild;
 face.style.setProperty('--c',k.color);face.style.setProperty('--c2',k.color2)
}
function syncSound(){
 let icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="'+(sound?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')+'"/></svg>';
 for(const b of [$('#coverSound'),$('#sound')]){b.innerHTML=icon;b.title=sound?tr('关闭音效','Mute sound'):tr('开启音效','Enable sound');b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(sound))}
}
function translate(){syncSound();
 const returnWorks=entry.get('from')==='works'
 $('#portfolioBack').textContent=returnWorks?tr('返回作品列表','Back to works'):tr('返回小屋','Back to room')
 $('#portfolioBack').href='../'+(location.protocol==='file:'?'index.html':'')+'?lang='+(lang?'en':'zh')+(returnWorks?'&focus=keys#works':'')
 sizes();$('#lang2').textContent=lang?'中文':'EN';document.documentElement.lang=lang?'en':'zh-CN';document.querySelectorAll('[data-t]').forEach(x=>{let t=dict[x.dataset.t];if(t)x.textContent=t[lang]});$('#language').textContent=lang?'中文':'EN';$('#sound').classList.toggle('off',!sound);$('#sound').setAttribute('aria-pressed',String(sound));$('#sound').title=sound?tr('关闭音效','Mute sound'):tr('开启音效','Enable sound');if(document.body.classList.contains('closed'))return;trayUI();$('#switch-type').replaceChildren(...tones.map((t,i)=>new Option((lang?namesEN:namesCN)[i],t)));renderEditor();renderKeys()}
$('#language').onclick=()=>{lang=1-lang;save();translate()};$('#coverSound').onclick=$('#sound').onclick=()=>{sound=!sound;save();syncSound();$('#sound').classList.toggle('off',!sound);if(sound)playAudio()};$('#switch-type').onchange=e=>{keys[active].tone=axis=e.target.value;save();playAudio();e.target.blur()};$('#diy').onclick=()=>setMode('diy');$('#play').onclick=()=>setMode('play');$('#tabs').onclick=e=>{let b=e.target.closest('button');if(b){tab=b.dataset.tab;renderEditor()}};$('#swap').onclick=()=>{swapPending=!swapPending;$('#swap').classList.toggle('active',swapPending);toast(swapPending?tr('请选择要交换的另一颗键帽','Choose another keycap to swap'):tr('已取消交换','Swap cancelled'))};$('#reset').onclick=()=>{keys[active]=fresh(active);save();renderKeys();renderEditor();toast(tr('已重置此键帽','Keycap reset'))};$('#apply-all').onclick=()=>{keys=keys.map(k=>({...structuredClone(keys[active]),tone:k.tone}));save();renderKeys();renderEditor();toast(tr('已统一外观，保留各键声音','Applied look, kept sounds'))};$('#random').onclick=()=>{const pick=a=>a[Math.floor(Math.random()*a.length)];keys=keys.map((_,i)=>{let c=pick(colors);return {...fresh(i),tone:keys[i].tone,color:c[0],color2:c[1],material:pick(materials)[0],shape:pick(shapes)[0],inside:pick(inside)[0],charm:pick(charms)[0]}});save();renderKeys();renderEditor();toast(tr('换一套新搭配啦！','A fresh little set!'))};$('.switch-control strong').before(el('b','key-label'));$('.switch-control b').id='soundKey';$('#audioEdit').append($('.switch-control'));$('#listen').onclick=()=>playAudio();$('#lang2').onclick=()=>$('#language').click();
$('#enter').onclick=()=>{playAudio('thock');document.body.classList.remove('closed');translate();window.scrollTo(0,0)};
$('#home').onclick=()=>{document.body.classList.add('closed');window.scrollTo(0,0)};
for(let m of ['play','diy'])$('#'+m).onclick=()=>{setMode(m);$(m==='play'?'.studio-bottom':'#audioEdit').prepend($('.switch-control'))};

Object.assign(dict,{shelf:['我的收藏','Collection'],finish:['♡ 收藏与成品卡','♡ Save & card'],undo:['撤销','Undo'],redo:['重做','Redo']});
const trays=prior?.trays||{1:'#f3bece',4:'#f3bece',9:'#f3bece'},records={},pop=$('#pop'),content=$('#content');
function snapshot(){keys.forEach(k=>{items(k,'inside');items(k,'charm')});return JSON.stringify([keys,trays[size]])}
function record(){return records[size]??={prev:[],next:[],now:snapshot()}}
function indicators(){let h=record();$('#undo').disabled=!h.prev.length;$('#redo').disabled=!h.next.length}
function commit(){const h=record(),now=snapshot();if(h.now!==now){h.prev.push([h.now,active]);if(h.prev.length>80)h.prev.shift();h.now=now;h.next=[]}indicators()}
function persist(){layouts[size]=keys;try{localStorage.setItem('caps2',JSON.stringify({layouts,lang,sound,size,trays}))}catch{toast(tr('浏览器无法保存','Storage unavailable'))}}
function save(){if(drag||adjusting)return;persist();commit()}
let adjusting=false;
document.addEventListener('input',e=>{if(e.target.matches('input[type=range],input[type=color]'))adjusting=true},true);
window.addEventListener('pagehide',persist);function endInput(){if(adjusting){adjusting=false;save()}}
document.addEventListener('change',endInput);document.addEventListener('pointerup',endInput);document.addEventListener('focusout',endInput);
function travel(back){endInput();const h=record(),src=back?h.prev:h.next,dest=back?h.next:h.prev;if(!src.length)return;let [str,i]=src.pop();dest.push([h.now,i]);h.now=str;[keys,trays[size]]=JSON.parse(str);active=i;swapPending=false;$('#swap').classList.remove('active');persist();translate()}
$('#undo').onclick=()=>travel(true);$('#redo').onclick=()=>travel(false);
document.addEventListener('keydown',e=>{if(pop.open||document.body.classList.contains('closed')||e.target.matches('input[type=text]')||!(e.ctrlKey||e.metaKey))return;if(['KeyZ','KeyY'].includes(e.code)){e.preventDefault();travel(e.code==='KeyZ'&&!e.shiftKey)}});
function btn(text,fn,cls=''){let b=el('button',cls,text);b.onclick=fn;return b}
function trayUI(){
 indicators();let t=$('#tray');t.replaceChildren(el('span','',tr('底托','Base')));
 function paint(c){trays[size]=c;$('.device').style.setProperty('--tray',c);t.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.value===c))}
 let input=el('input','color-input');input.type='color';input.value=trays[size];input.setAttribute('aria-label',tr('自选底托颜色','Custom base color'));input.oninput=()=>{paint(input.value);save()};
 ['#f3bece','#fffafa','#cdb7ef','#a7d5fa','#9addcd','#ffd486','#9e7367','#433644'].forEach((c,i)=>{let b=btn('',()=>{input.value=c;paint(c);save()},'swatch');b.value=c;b.style.background=c;b.title=(lang?'Rose White Lavender Sky Mint Honey Cocoa Plum':'樱粉 奶白 淡紫 天蓝 薄荷 蜂蜜 可可 深梅').split(' ')[i];b.setAttribute('aria-label',b.title);t.append(b)});t.append(input);paint(trays[size])
}
let collection,drawId=0;
function dialog(title){drawId++;content.replaceChildren();$('#notice').textContent='';$('#popTitle').textContent=title;if(!pop.open)pop.showModal();pop.scrollTop=0}
$('#closePop').onclick=()=>pop.close();
function storeShelf(next){try{localStorage.setItem('labShelf',JSON.stringify(next));collection=next;return true}catch{$('#notice').textContent=tr('保存失败，请检查浏览器存储空间','Could not save. Check browser storage.');return false}}
function shelf(){collection=localStorageSafe('labShelf')||[];
 dialog(dict.shelf[lang]);content.append(el('p','tip',tr('收藏保存在当前浏览器。单颗可装到当前选中的键位。','Saved in this browser. A single cap fits the selected key.')));
 if(!collection.length)content.append(el('p','',tr('还没有收藏。用「收藏与成品卡」保存第一件作品吧。','Use Save & card to start your collection.')));
 collection.forEach(d=>{
 const row=el('div','savedItem'),mini=el('div','miniSet'),title=el('strong','',d.name);
 mini.style.background=d.tray;mini.style.setProperty('--n',Math.sqrt(d.list.length));d.list.forEach((k,i)=>{let w=el('div');w.append(cap(k,i));mini.append(w)});
 title.append(el('small','',d.list.length+tr(' 键',' key(s)')+' · '+d.date));
 row.append(mini,title,btn(d.one?tr('装上','Fit'):tr('编辑','Edit'),()=>{
 endInput();save();if(d.one){keys[active]=structuredClone(d.list[0])}else{size=d.list.length;keys=layouts[size];record();active=0;keys=structuredClone(d.list);trays[size]=d.tray}
 swapPending=false;$('#swap').classList.remove('active');save();translate();pop.close();if(document.body.classList.contains('closed')){$('#enter').click();$('#diy').click()}toast(tr('已装入，可撤销','Loaded. Undo available'))}),btn(tr('卡片','Card'),()=>card(d)),btn('×',()=>{if(confirm(tr('从收藏移除「','Remove “')+d.name+tr('」？','”?'))&&storeShelf(collection.filter(x=>x!==d)))shelf()}));
 row.lastChild.setAttribute('aria-label',tr('移除','Remove')+d.name);content.append(row)
 })
}
$('#coverShelf').onclick=$('#shelf').onclick=shelf;
const sheets=new Map();
function sheet(src){
 if(!sheets.has(src)){
  const im=new Image();im.decoding='async';im.src=src;
  sheets.set(src,im.decode().then(()=>im).catch(e=>{sheets.delete(src);throw e}))
 }
 return sheets.get(src)
}
window.addEventListener('load',()=>{
 const warm=()=>{if(!navigator.connection?.saveData)for(const s of ['caps.webp','collect.webp'])sheet(s).catch(()=>{})};
 if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:1200});else setTimeout(warm,250)
},{once:true});
async function boardImage(d){
 const modern=d.list.some(k=>['inside','charm'].some(f=>items(k,f).some(p=>toys.findIndex(t=>t[0]===p.id)>=16)));
 const [skins,fig,more]=await Promise.all([sheet('caps.webp'),sheet('collect.webp'),modern?sheet('sweets.webp'):null]);
 const out=el('canvas');out.width=out.height=1060;
 const c=out.getContext('2d'),n=Math.sqrt(d.list.length),w=n===1?746:n===2?850:894,x=(1060-w)/2,y=x-20;
 function rect(g,X,Y,W,H,r,color){g.beginPath();g.roundRect(X,Y,W,H,r);if(color){g.fillStyle=color;g.fill()}}
 function grad(g,X,Y,W,H,...stops){let a=g.createLinearGradient(X,Y,W,H);stops.forEach((s,i)=>a.addColorStop(i/(stops.length-1),s));return a}
 function shadow(g,blur,dy,color='#57243d55'){g.shadowColor=color;g.shadowBlur=blur;g.shadowOffsetY=dy}
 const tray=d.tray;
 c.save();shadow(c,44,29);rect(c,x,y+46,w,w,w*.104,tray);c.restore();
 for(let [h,t] of [[46,'#35122655'],[36,'#45143126'],[12,'#ffffff25'],[0,'#ffffff00']]){
 rect(c,x,y+h,w,w,w*.104,tray);rect(c,x,y+h,w,w,w*.104,t)}
 rect(c,x,y,w,w,w*.104,grad(c,x,y,x+w,y+w,'#fffd','#ffffff38','#ffffff05'));c.lineWidth=5;c.strokeStyle='#ffffffb0';c.stroke();
 let pad=w*.072,side=w-2*pad,step=side/n;
 rect(c,x+pad,y+pad,side,side,w*.063,tray);rect(c,x+pad,y+pad,side,side,w*.063,grad(c,0,y+pad,0,y+side,'#33132288','#66334422','#54253844'));
 const cuts={heart:[50,17,66,6,82,7,94,20,95,48,85,65,50,95,15,65,5,48,6,20,18,7,34,6],cat:[10,4,30,17,70,17,90,4,95,70,85,89,50,96,15,89,5,70],flower:[50,3,64,7,72,20,90,24,97,42,84,58,91,76,80,92,64,95,50,85,36,95,20,92,9,76,16,58,3,42,10,24,28,20,36,7]};
 const tmp=el('canvas'),s=Math.round(step);tmp.width=tmp.height=s;const a=tmp.getContext('2d');
 d.list.forEach((k,i)=>{
 a.clearRect(0,0,s,s);a.save();const cut=cuts[k.shape];
 if(cut){a.beginPath();for(let j=0;j<cut.length;j+=2)a.lineTo(s*cut[j]/100,s*cut[j+1]/100);a.closePath();a.clip()}
 if(k.shape==='round'){a.beginPath();a.arc(s/2,s/2,s*.45,0,Math.PI*2);a.clip()}
 if(k.shape==='square'){rect(a,s*.08,s*.06,s*.84,s*.89,s*.07);a.clip()}
 const m=k.material,idx={crystal:0,jelly:1,ceramic:2,matte:2,pearl:3}[m]||0,q=skins.width/2;
 const skin=()=>a.drawImage(skins,idx%2*q,Math.floor(idx/2)*q,q,q,0,0,s,s);
 a.fillStyle=grad(a,0,0,s*.35,s,k.color2,k.color,k.color);a.fillRect(0,0,s,s);
 a.globalCompositeOperation=m==='pearl'?'source-over':'luminosity';a.globalAlpha=({crystal:.98,matte:.34,pearl:.81})[m]||.83;skin();
 a.globalCompositeOperation='multiply';a.globalAlpha=m==='crystal'?.31:.54;a.fillRect(0,0,s,s);
 a.globalAlpha=1;a.globalCompositeOperation='destination-in';skin();a.restore();
 c.save();c.translate(x+pad+(i%n)*step,y+pad+Math.floor(i/n)*step-step*.025);
 c.save();shadow(c,step*.025,step*.035,'#48122c88');c.drawImage(contours[k.shape]?sculpt(k,s):tmp,0,0,step,step);c.restore();
 c.scale(step/100,step/100);
 function parts(field,X,Y,W,H){
 for(const p of items(k,field)){
 const id=({petals:'sakura',bowcharm:'ribbon',starcharm:'star'})[p.id]||p.id,j=toys.findIndex(t=>t[0]===id),b=W*p.s/100;
 c.save();c.translate(X+W*p.x/100,Y+H*p.y/100);c.rotate(p.r*Math.PI/180);shadow(c,step*.018,step*.019);
 if(j>=0){let atlas=j>=16?more:fig,z=atlas.width/4;c.drawImage(atlas,j%4*z,Math.floor(j%16/4)*z,z,z,-b/2,-b/2,b,b)}
 else if(['pearlcharm','bubbles'].includes(id)){
 let r=b*.37,g=c.createRadialGradient(-r*.35,-r*.55,0,0,0,r);g.addColorStop(0,'white');g.addColorStop(.7,id==='bubbles'?'#ffffff11':'#dec6e2');g.addColorStop(1,'#fffc');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill()}
 else{c.font=b*(id==='glitter'?.42:.74)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=id==='heartcharm'?'#ed5f87':'#fff5fb';c.fillText([...inside,...charms].find(t=>t[0]===id)?.[3]||'',0,0)}
 c.restore()
 }}
 if(items(k,'inside').length){
 c.save();if(contours[k.shape])c.clip(profile(k.shape,.79));rect(c,16,12,68,54,12,grad(c,0,12,0,66,'#80214a44','#fff9'));c.clip();parts('inside',16,12,68,54);
 for(let j=0;j<12;j++){c.beginPath();c.arc(48+26*Math.cos(j*2.4),39+20*Math.sin(j*2.4),.8+j%4*.32,0,7);c.fillStyle='#fff4da';c.fill()}
 rect(c,16,12,68,54,12,grad(c,16,12,84,55,'#fffc','#fff0','#fff1','#ffffff55','#fff0','#fff5'));c.strokeStyle='#fffa';c.lineWidth=2;if(!contours[k.shape])c.stroke();c.restore()}
 parts('charm',0,0,100,100);
 if(k.legend){c.font=contours[k.shape]?'bold 10px Arial':'bold 12px Arial';c.textAlign='right';c.fillStyle='#603447bf';c.fillText(k.custom||d.labels[i],contours[k.shape]?65:84,contours[k.shape]?78:87)}
 c.restore()
 });
 return out
}
function card(saved){collection=localStorageSafe('labShelf')||[];
 dialog(tr('键帽成品卡','Keycap card'));
 const scope=el('div','scope'),name=el('input'),canvas=el('canvas','cardImage'),actions=el('div','saveActions');
 canvas.width=1200;canvas.height=1500;name.type='text';name.maxLength=24;name.placeholder=tr('给作品起个名字','Name your design');name.setAttribute('aria-label',name.placeholder);
 let current,img,one=false;
 const saveBtn=btn(tr('加入收藏','Save'),()=>{let d={...current,name:name.value.trim()||name.placeholder};if(storeShelf([d,...collection])){$('#notice').textContent=tr('已收藏到此浏览器','Saved in this browser');saveBtn.disabled=true}},'mainBtn');
 const download=el('a','download',tr('下载 PNG','Download PNG')),picture=el('img','cardImage');
 picture.alt=tr('成品卡预览','Card preview');let revision=0,url;
 function cleanup(){if(url)URL.revokeObjectURL(url)}
 pop.addEventListener('close',cleanup,{once:true});
 function draw(){
 const c=canvas.getContext('2d'),g=c.createLinearGradient(0,0,1200,1500);g.addColorStop(0,'#fffafd');g.addColorStop(1,current.tray);c.fillStyle=g;c.fillRect(0,0,1200,1500);c.fillStyle='#ffffff94';c.fillRect(0,0,1200,1500);
 c.strokeStyle='#ffffff';c.lineWidth=5;c.beginPath();c.roundRect(32,32,1136,1436,64);c.stroke();
 c.fillStyle='#643149';c.textAlign='center';c.font='900 58px Arial';c.fillText('Keycap Lab.',600,147);
 if(img)c.drawImage(img,70,144,1060,1060);
 c.font='bold 68px sans-serif';c.fillText(name.value.trim()||name.placeholder,600,1260,1020);
 c.font='36px sans-serif';c.fillStyle='#87566c';let info=current.list.length===1?(lang?namesEN:namesCN)[tones.indexOf(current.list[0].tone)]:current.list.length+tr(' 键组合',' keys');
 c.fillText(info+'    ·    '+current.date,600,1364);
 let rev=++revision;download.removeAttribute('href');
 if(img)try{canvas.toBlob(blob=>{if(!blob||revision!==rev||!pop.open)return;cleanup();url=URL.createObjectURL(blob);picture.src=url;picture.style.visibility="visible";download.href=url;download.download=(name.value.trim()||'Keycap Lab')+'.png'},'image/png')}catch{$('#notice').textContent=tr('当前浏览器不能导出此图片','Image export is unavailable in this browser');picture.replaceWith(canvas)}
 }
 async function show(single){
 const id=++drawId;one=single;img=null;picture.style.visibility="hidden";picture.removeAttribute("src");current=saved||{one,list:structuredClone(one?[keys[active]]:keys),labels:one?[letters[active]]:[...letters],tray:trays[size],date:new Date().toLocaleDateString('sv-SE')};
 if(!name.value)name.value=current.name||tr('我的键帽','My keycaps');
 scope.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('chosen',i===Number(one)));
 download.disabled=true;saveBtn.disabled=false;$('#notice').textContent='';draw();
 try{const image=await boardImage(current);if(id!==drawId)return;img=image;draw();download.disabled=false}catch{if(id===drawId)$('#notice').textContent=tr('卡片渲染失败，仍可收藏','Preview failed. You can still save.')}
 }
 let pending;name.oninput=()=>{clearTimeout(pending);download.removeAttribute('href');revision++;pending=setTimeout(draw,120);saveBtn.disabled=false};
 if(!saved)scope.append(btn(tr('整套键盘','Full set'),()=>show(false)),btn(tr('当前单颗','Selected cap'),()=>show(true)));
 actions.append(saved?btn(tr('返回收藏','Collection'),shelf):saveBtn,download);
 content.append(scope,name,picture,actions);show(saved?.one||false)
}
$('#finish').onclick=()=>card();
const entry=new URLSearchParams(location.search)
if(['zh','en'].includes(entry.get('lang')))lang=entry.get('lang')==='zh'?0:1
translate();
