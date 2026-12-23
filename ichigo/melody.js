const bgm=new Audio('spring.mp3')
bgm.loop=true
bgm.preload='auto'
bgm.volume=.59
let musicStarted=false
icons.music='<path d="M24 47V16L53 9V40" stroke-width="5"/><path fill="#fa92ac" d="M24 26V15L53 8V19Z"/><g fill="#ff93ab"><ellipse cx="16" cy="48" rx="10" ry="8"/><ellipse cx="45" cy="41" rx="10" ry="8"/></g>'
icons.quiet=icons.music+'<path d="M9 7L57 55" stroke="white" stroke-width="10"/><path d="M9 7L57 55" stroke-width="5"/>'
Object.assign(dict,{'开启背景音乐':'Play music','关闭背景音乐':'Pause music','春日音乐已开启':'Music on','背景音乐已关闭':'Music off','点音符重新播放':'Tap the music note to play again.'})
function musicButton(){
 const label=db.musicOff||!musicStarted?'开启背景音乐':'关闭背景音乐'
 return btn('music',icon(db.musicOff?'quiet':'music'),'circle '+(db.musicOff?'musicOff':''),false,'title="'+label+'" aria-label="'+label+'" aria-pressed="'+(musicStarted&&!db.musicOff)+'"')
}
function startMusic(){
 if(db.musicOff||document.hidden||!bgm.paused)return
 const initial=!musicStarted
 musicStarted=true
 if(initial)head()
 bgm.play().catch(e=>{
   if(e.name==='AbortError'||document.hidden||db.musicOff)return
   db.musicOff=true;head();toast('点音符重新播放')
 })
}
function toggleMusic(){
 db.musicOff=musicStarted&&!db.musicOff
 if(db.musicOff)bgm.pause()
 else startMusic()
 head();save();toast(db.musicOff?'背景音乐已关闭':'春日音乐已开启')
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)bgm.pause()
 else if(musicStarted)startMusic()
})
