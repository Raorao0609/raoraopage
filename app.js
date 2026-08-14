const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const defaultAssets = [
  {id:"rose",cat:"flower",name:"Rose",src:"assets/flowers/rose.svg"},
  {id:"daisy",cat:"flower",name:"Daisy",src:"assets/flowers/daisy.svg"},
  {id:"peony",cat:"flower",name:"Peony",src:"assets/flowers/peony.svg"},
  {id:"tulip",cat:"flower",name:"Tulip",src:"assets/flowers/tulip.svg"},
  {id:"eucalyptus",cat:"leaf",name:"Eucalyptus",src:"assets/leaves/eucalyptus.svg"},
  {id:"olive",cat:"leaf",name:"Olive Leaf",src:"assets/leaves/olive.svg"},
  {id:"fern",cat:"leaf",name:"Fern",src:"assets/leaves/fern.svg"},
  {id:"vase01",cat:"vase",name:"Ceramic Vase",src:"assets/vases/vase01.svg"},
  {id:"vase02",cat:"vase",name:"Round Vase",src:"assets/vases/vase02.svg"}
];

const state = {
  assets: [...defaultAssets],
  items: [],
  collections: JSON.parse(localStorage.getItem("flowerLab.collections") || "[]"),
  customAssets: JSON.parse(localStorage.getItem("flowerLab.assets") || "[]"),
  labKey: localStorage.getItem("flowerLab.key") || "",
  activeCat: "flower"
};
state.assets.push(...state.customAssets);

let selected = null;
let activeCollection = null;
let activeMode = "select";
let clickCycle = {signature:"", index:0};

function save(){
  localStorage.setItem("flowerLab.collections", JSON.stringify(state.collections));
  localStorage.setItem("flowerLab.assets", JSON.stringify(state.customAssets));
  if(state.labKey) localStorage.setItem("flowerLab.key", state.labKey);
}

function makeKey(){
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out="";
  for(let i=0;i<8;i++){ if(i===4) out+="-"; out+=chars[Math.floor(Math.random()*chars.length)]; }
  return out;
}

function assetMarkup(a){ return `<img src="${a.src}" alt="${a.name}" draggable="false">`; }
function transform(item){
  return `translate(-50%,-50%) rotate(${item.rotation||0}deg) scale(${(item.scale||1)*(item.flipX||1)},${(item.scale||1)*(item.flipY||1)})`;
}
function normalizeLayers(){
  state.items.forEach((x,i)=>x.z=i);
}

function renderAssets(){
  const grid=$("#assetGrid"); grid.innerHTML="";
  state.assets.filter(a=>a.cat===state.activeCat).forEach(a=>{
    const el=document.createElement("button"); el.className="asset-card";
    el.innerHTML=`<div class="asset-thumb">${assetMarkup(a)}</div><div class="asset-name">${a.name}</div>`;
    el.onclick=()=>addItem(a.id); grid.appendChild(el);
  });
}

function addItem(id){
  const a=state.assets.find(x=>x.id===id); if(!a)return;
  const item={uid:crypto.randomUUID(),assetId:id,x:50,y:a.cat==="vase"?78:45+Math.random()*15,scale:a.cat==="vase"?0.9:0.7+Math.random()*.25,rotation:0,flipX:1,flipY:1,z:state.items.length};
  state.items.push(item); normalizeLayers(); selected=item.uid; renderStage(); save();
}

function renderStage(){
  const stage=$("#stage");
  stage.querySelectorAll(".stage-item").forEach(x=>x.remove());
  $("#emptyHint").style.display=state.items.length?"none":"grid";
  [...state.items].sort((a,b)=>a.z-b.z).forEach(item=>{
    const a=state.assets.find(x=>x.id===item.assetId); if(!a)return;
    const el=document.createElement("div");
    el.className="stage-item"+(selected===item.uid?" selected":"");
    el.dataset.uid=item.uid;
    el.style.left=item.x+"%"; el.style.top=item.y+"%"; el.style.transform=transform(item); el.style.zIndex=20+item.z;
    el.innerHTML=assetMarkup(a);
    el.addEventListener("pointerdown",e=>pointerSelect(e,item));
    stage.appendChild(el);
  });
  renderControls(); renderLayers();
}

function pointerSelect(e,item){
  e.preventDefault(); e.stopPropagation();
  const candidates=itemsUnderPoint(e.clientX,e.clientY);
  if(activeMode==="select" && candidates.length>1){
    const sig=candidates.map(i=>i.uid).join("|");
    if(clickCycle.signature!==sig || selected!==candidates[clickCycle.index]?.uid){clickCycle={signature:sig,index:Math.max(0,candidates.findIndex(i=>i.uid===selected))};}
    else clickCycle.index=(clickCycle.index+1)%candidates.length;
    selected=candidates[clickCycle.index].uid;
  }else{
    selected=item.uid;
    clickCycle={signature:"",index:0};
  }
  renderStage();
  if(activeMode!=="select") dragItem(e,state.items.find(i=>i.uid===selected));
}

function itemsUnderPoint(cx,cy){
  return document.elementsFromPoint(cx,cy)
    .filter(el=>el.classList?.contains("stage-item"))
    .map(el=>state.items.find(i=>i.uid===el.dataset.uid))
    .filter(Boolean)
    .sort((a,b)=>b.z-a.z);
}

function dragItem(e,item){
  if(!item)return;
  const stage=$("#stage").getBoundingClientRect();
  const sx=e.clientX, sy=e.clientY, ox=item.x, oy=item.y, or=item.rotation, os=item.scale;
  const move=ev=>{
    const dx=(ev.clientX-sx)/stage.width*100, dy=(ev.clientY-sy)/stage.height*100;
    if(activeMode==="move" || activeMode==="select"){item.x=Math.max(1,Math.min(99,ox+dx));item.y=Math.max(2,Math.min(98,oy+dy));}
    if(activeMode==="rotate"){item.rotation=or+dx*2;}
    if(activeMode==="scale"){item.scale=Math.max(.2,Math.min(2.5,os+dy*-0.012));}
    renderStage();
  };
  const up=()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);save()};
  window.addEventListener("pointermove",move); window.addEventListener("pointerup",up);
}

function renderControls(){
  const panel=$("#controlsPanel"), item=state.items.find(x=>x.uid===selected);
  panel.classList.toggle("hidden",!item); if(!item)return;
  const a=state.assets.find(x=>x.id===item.assetId);
  $("#selectedName").textContent=a?.name||"ASSET";
  $("#scaleRange").value=item.scale; $("#scaleOut").textContent=Math.round(item.scale*100)+"%";
  $("#rotateRange").value=item.rotation; $("#rotateOut").textContent=Math.round(item.rotation)+"°";
}

function renderLayers(){
  const box=$("#layerStack"); box.innerHTML="";
  const ordered=[...state.items].sort((a,b)=>b.z-a.z);
  ordered.forEach((item,index)=>{
    const a=state.assets.find(x=>x.id===item.assetId); if(!a)return;
    const row=document.createElement("div"); row.className="layer-row"+(item.uid===selected?" active":"");
    row.innerHTML=`<button class="layer-main" type="button"><span class="layer-dot"></span><span class="layer-name">${escapeHtml(a.name)}</span><span class="layer-number">#${item.z+1}</span></button><span class="layer-actions"><button class="layer-arrow" type="button" title="Move up one layer" ${index===0?'disabled':''}>↑</button><button class="layer-arrow" type="button" title="Move down one layer" ${index===ordered.length-1?'disabled':''}>↓</button></span>`;
    row.querySelector('.layer-main').onclick=()=>{selected=item.uid;renderStage();};
    const arrows=row.querySelectorAll('.layer-arrow');
    arrows[0].onclick=(e)=>{e.stopPropagation();swapLayer(item.uid,1);};
    arrows[1].onclick=(e)=>{e.stopPropagation();swapLayer(item.uid,-1);};
    box.appendChild(row);
  });
}

function swapLayer(uid,dir){
  const ordered=[...state.items].sort((a,b)=>a.z-b.z);
  const idx=ordered.findIndex(x=>x.uid===uid);
  const target=idx+dir;
  if(idx<0 || target<0 || target>=ordered.length)return;
  const z=ordered[idx].z; ordered[idx].z=ordered[target].z; ordered[target].z=z;
  normalizeLayers(); renderStage(); save();
}

function renderCollection(){
  const grid=$("#collectionGrid"); grid.innerHTML="";
  $("#collectionCount").textContent=`${state.collections.length} ${state.collections.length===1?"CARD":"CARDS"}`;
  if(!state.collections.length){
    grid.innerHTML=`<div class="panel" style="padding:30px;grid-column:1/-1"><strong>NO CARDS YET</strong><p style="color:#706b62;font-size:12px;font-weight:600">Finish an arrangement to create your first card.</p></div>`;
    return;
  }
  state.collections.forEach(c=>{
    const el=document.createElement("article"); el.className="collection-card";
    el.innerHTML=`<div class="card-canvas">${cardVisual(c)}</div><div class="card-caption"><strong>${escapeHtml(c.name)}</strong><span>${new Date(c.date).toLocaleDateString()}</span></div>`;
    el.onclick=()=>openCard(c); grid.appendChild(el);
  });
}

function cardVisual(c){
  return c.items.map(i=>{
    const a=state.assets.find(x=>x.id===i.assetId) || c.assets?.find(x=>x.id===i.assetId);
    if(!a)return "";
    return `<div style="position:absolute;width:150px;height:150px;left:${i.x}%;top:${i.y}%;transform:${transform(i)};z-index:${20+i.z}">${assetMarkup(a)}</div>`;
  }).join("");
}

function autoName(items){
  const names=items.map(i=>state.assets.find(a=>a.id===i.assetId)?.name||"Bloom");
  const main=names[0]||"Bloom";
  const second=names[1]||"";
  const options=[`${main} Study`,`${main} & ${second||"Leaf"} Arrangement`,`Quiet ${main}`,`Garden No. ${state.collections.length+1}`];
  return options[state.collections.length%options.length];
}

function finish(){
  if(!state.items.length){alert("Add at least one asset first.");return;}
  const snapshot=JSON.parse(JSON.stringify(state.items));
  const assetsSnapshot=state.assets.filter(a=>snapshot.some(i=>i.assetId===a.id));
  const card={id:crypto.randomUUID(),name:autoName(snapshot),date:new Date().toISOString(),items:snapshot,assets:assetsSnapshot};
  state.collections.unshift(card); save(); renderCollection(); openCard(card);
  $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view==="collection"));
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="collectionView"));
}

function openCard(c){
  activeCollection=c; $("#cardPreview").innerHTML=cardVisual(c);
  $("#cardName").value=c.name; $("#cardDate").textContent=new Date(c.date).toLocaleString();
  $("#cardModal").classList.remove("hidden");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}

function deleteSelected(){
  if(!selected)return;
  state.items=state.items.filter(x=>x.uid!==selected); normalizeLayers(); selected=null; renderStage(); save();
}
function moveLayer(uid,dir){
  const i=state.items.find(x=>x.uid===uid); if(!i)return;
  if(dir>0)i.z=state.items.length-1; else i.z=0; normalizeLayers(); renderStage(); save();
}

$$(".tab").forEach(b=>b.onclick=()=>{$$(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.activeCat=b.dataset.cat;renderAssets();});
$$(".mode").forEach(b=>b.onclick=()=>{$$(".mode").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeMode=b.dataset.mode;});
$$(".nav-btn").forEach(b=>b.onclick=()=>{$$(".nav-btn").forEach(x=>x.classList.toggle("active",x===b));$$(".view").forEach(v=>v.classList.toggle("active",v.id===b.dataset.view+"View"));if(b.dataset.view==="collection")renderCollection();});
$("#clearBtn").onclick=()=>{if(confirm("Clear the entire workbench?")){state.items=[];selected=null;renderStage();save();}};
$("#finishBtn").onclick=finish;
$("#scaleRange").oninput=e=>{const i=state.items.find(x=>x.uid===selected);if(i){i.scale=+e.target.value;renderStage();save();}};
$("#rotateRange").oninput=e=>{const i=state.items.find(x=>x.uid===selected);if(i){i.rotation=+e.target.value;renderStage();save();}};
$("#flipH").onclick=()=>{const i=state.items.find(x=>x.uid===selected);if(i){i.flipX*=-1;renderStage();save();}};
$("#flipV").onclick=()=>{const i=state.items.find(x=>x.uid===selected);if(i){i.flipY*=-1;renderStage();save();}};
$("#bringFront").onclick=()=>moveLayer(selected,1);
$("#bringBack").onclick=()=>moveLayer(selected,-1);
$("#deleteSelected").onclick=()=>{if(confirm("Delete selected asset?"))deleteSelected();};

$("#stage").addEventListener("keydown",e=>{
  const i=state.items.find(x=>x.uid===selected); if(!i)return;
  const step=e.shiftKey?10:1;
  let used=true;
  if(e.key==="ArrowLeft")i.x-=step/10;
  else if(e.key==="ArrowRight")i.x+=step/10;
  else if(e.key==="ArrowUp")i.y-=step/10;
  else if(e.key==="ArrowDown")i.y+=step/10;
  else if(e.key==="Delete" || e.key==="Backspace"){deleteSelected();return;}
  else used=false;
  if(used){e.preventDefault();i.x=Math.max(1,Math.min(99,i.x));i.y=Math.max(2,Math.min(98,i.y));renderStage();save();}
});

$("#stage").addEventListener("click",e=>{if(e.target.id==="stage"){selected=null;clickCycle={signature:"",index:0};renderStage();}});
$("#cardModal").addEventListener("click",e=>{if(e.target.id==="cardModal"){$("#cardModal").classList.add("hidden");activeCollection=null;}});
$("#keyModal").addEventListener("click",e=>{if(e.target.id==="keyModal")$("#keyModal").classList.add("hidden");});
$(document).addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    $("#cardModal").classList.add("hidden");
    $("#keyModal").classList.add("hidden");
    activeCollection=null;
  }
});
$("#closeCard").onclick=()=>{$("#cardModal").classList.add("hidden");activeCollection=null;};
$("#saveName").onclick=()=>{if(activeCollection){activeCollection.name=$("#cardName").value.trim()||activeCollection.name;save();renderCollection();openCard(activeCollection);}};
$("#deleteCard").onclick=()=>{if(!activeCollection)return;if(confirm("Delete this card from your collection?")){state.collections=state.collections.filter(c=>c.id!==activeCollection.id);save();activeCollection=null;$("#cardModal").classList.add("hidden");renderCollection();}};
$("#downloadPdf").onclick=()=>window.print();

$("#keyBtn").onclick=()=>{$("#keyDisplay").textContent=state.labKey||"NO KEY YET";$("#keyModal").classList.remove("hidden");};
$("#closeKey").onclick=()=>$("#keyModal").classList.add("hidden");
$("#newKey").onclick=()=>{state.labKey=makeKey();$("#keyDisplay").textContent=state.labKey;$("#keyInput").value=state.labKey;$("#keyStatus").textContent="New local lab key created.";save();};
$("#copyKey").onclick=async()=>{if(!state.labKey)return;await navigator.clipboard.writeText(state.labKey);$("#keyStatus").textContent="Key copied.";};
$("#enterKey").onclick=()=>{const k=$("#keyInput").value.trim().toUpperCase();if(!k){$("#keyStatus").textContent="Enter a key first.";return;}state.labKey=k;save();$("#keyDisplay").textContent=k;$("#keyStatus").textContent="Lab key loaded on this device. Cloud sync will use this key after the database is connected.";};

$("#assetUpload").onchange=e=>{
  [...e.target.files].forEach(file=>{
    const url=URL.createObjectURL(file);
    const cat=state.activeCat;
    const a={id:crypto.randomUUID(),cat,name:file.name.replace(/\.[^.]+$/,""),src:url};
    state.assets.push(a); state.customAssets.push(a);
  });
  save();renderAssets();e.target.value="";
};

renderAssets(); renderStage(); renderCollection();
