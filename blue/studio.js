function switchLanguage(){
 const open=!!app.querySelector('dialog[open]')
 const slider=stepNow===3?app.querySelector('input').value:null
 const offset=window.scrollY
 en=!en;language()
 ;[cover,pick,dye,texture,knot,result][stepNow+1]()
 if(slider!==null){let input=app.querySelector('input');input.value=slider;input.oninput()}
 if(open)app.querySelector('.bubu-link').click()
 window.scrollTo(0,offset)
}
function saveCard(event){
 const button=event.currentTarget,img=app.querySelector('img.result')
 if(!img.naturalWidth){button.textContent=tr('图片加载中，请稍后再试','Image loading · Try again');return}
 const canvas=document.createElement('canvas')
 canvas.width=1440;canvas.height=2050
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fafaf6';ctx.fillRect(0,0,1440,2050)
 ctx.drawImage(img,80,174,1280,1280)
 function line(t,y,size,font='serif',x=80,max=1280){
 ctx.fillStyle='#173961';ctx.font=size+'px '+font;ctx.fillText(t,x,y,max)
 }
 line(tr('蓝绪共生　／　情绪蓝染方巾','Indigo & Emotions   /   Scarf collection'),110,44)
 line('Nº '+String(id).padStart(2,'0'),110,40,'serif',1220)
 line(names[id-1],1580,83)
 line(tr('今日守护精灵 · '+g[0]+'布布','Today’s guardian · '+feeling(g[0])+' Bubu'),1660,40,'sans-serif')
 const pet=app.querySelector('.bubu-link img')
 if(pet?.naturalWidth){const k=188/Math.max(pet.naturalWidth,pet.naturalHeight);ctx.drawImage(pet,1250-pet.naturalWidth*k/2,1575-pet.naturalHeight*k/2,pet.naturalWidth*k,pet.naturalHeight*k)}
 ctx.fillStyle='#bed1e0';ctx.fillRect(80,1710,1280,3)
 let text='',y=1805;ctx.font='48px serif'
 for(const part of en?wishes[id-1].split(' '):[...wishes[id-1]]){
 let candidate=text+(text&&en?' ':'')+part
 if(ctx.measureText(candidate).width>1270){line(text,y,48);y+=66;text=part}else text=candidate
 }
 line(text,y,48)
 line('raoraopage.com/blue/',1980,32,'sans-serif')
 const a=document.createElement('a');a.download='Indigo-'+id+'-'+(en?'EN':'ZH')+'.png'
 try{
 const modal=document.createElement('dialog'),pic=new Image(),close=document.createElement('button')
 modal.className='export';a.href=pic.src=canvas.toDataURL();pic.alt=names[id-1]
 a.className='btn';a.textContent=tr('下载 PNG','Download PNG')
 close.className='back';close.textContent=tr('关闭','Close')
 close.onclick=()=>modal.close();modal.onclose=()=>modal.remove()
 const hint=document.createElement('div');hint.textContent=tr('也可以长按图片保存','You can also press and hold the image to save it.')
 modal.append(pic,hint,a,close);document.body.append(modal);modal.showModal()
 }catch{button.textContent=tr('请在网页中保存','Open online to save')}
}
restart.onclick=cover;toggle.onclick=switchLanguage;language();cover()
window.addEventListener('pageshow',e=>{if(e.persisted){try{if((localStorage.getItem('indigo-language')==='en')!==en)switchLanguage()}catch{}}})
