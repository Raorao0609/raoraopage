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

function readLocalJSON(key,fallback){
  try{
    const raw=localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  }catch(err){
    console.warn(`Resetting invalid local data for ${key}.`,err);
    localStorage.removeItem(key);
    return fallback;
  }
}

const state = {
  assets:[...defaultAssets],
  items:[],
  collections:readLocalJSON("flowerLab.collections",[]),
  customAssets:readLocalJSON("flowerLab.assets",[]),
  labKey:localStorage.getItem("flowerLab.key") || "",
  activeCat:"flower"
};

state.assets.push(...state.customAssets);

let selected = null;
let activeCollection = null;
let activeMode = "select";
let clickCycle = {signature:"",index:0};

function save(){
  localStorage.setItem("flowerLab.collections",JSON.stringify(state.collections));
  localStorage.setItem("flowerLab.assets",JSON.stringify(state.customAssets));
  if(state.labKey) localStorage.setItem("flowerLab.key",state.labKey);
}

function makeKey(){
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out="";
  for(let i=0;i<8;i++){
    if(i===4) out+="-";
    out+=chars[Math.floor(Math.random()*chars.length)];
  }
  return out;
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g,m=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

function assetMarkup(a){
  return `<img src="${a.src}" alt="${escapeHtml(a.name)}" draggable="false">`;
}

function transform(item){
  return `translate(-50%,-50%) rotate(${item.rotation||0}deg) scale(${(item.scale||1)*(item.flipX||1)},${(item.scale||1)*(item.flipY||1)})`;
}

/* -----------------------------
   V6 site navigation
----------------------------- */
function setSiteView(view){
  $$(".site-view").forEach(v=>v.classList.toggle("active",v.id===`${view}View`));
  $$(".site-nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.siteView===view));
  if(view==="flowerlab"){
    $("#siteKeyBtn").classList.add("hidden");
  }else{
    $("#siteKeyBtn").classList.remove("hidden");
  }
  window.scrollTo({top:0,behavior:"smooth"});
}

$$("[data-site-view]").forEach(btn=>{
  btn.addEventListener("click",e=>{
    const view=btn.dataset.siteView;
    if(!view) return;
    e.preventDefault();
    setSiteView(view);
  });
});

function openFlowerLab(e){
  if(e) e.preventDefault();
  setSiteView("flowerlab");
  showLabView("studio");
}

$$('[data-open-flowerlab]').forEach(btn=>{
  btn.addEventListener("click",openFlowerLab);
});

// Delegated fallback: keeps Flower Lab links working even if the homepage is re-rendered.
document.addEventListener("click",e=>{
  const trigger=e.target.closest?.('[data-open-flowerlab]');
  if(trigger){
    openFlowerLab(e);
  }
});

/* -----------------------------
   Flower Lab
----------------------------- */
function normalizeLayers(){
  state.items.sort((a,b)=>a.z-b.z);
  state.items.forEach((item,index)=>item.z=index);
}

function renderAssets(){
  const grid=$("#assetGrid");
  if(!grid) return;
  grid.innerHTML="";
  state.assets.filter(a=>a.cat===state.activeCat).forEach(a=>{
    const el=document.createElement("button");
    el.className="asset-card";
    el.innerHTML=`<div class="asset-thumb">${assetMarkup(a)}</div><div class="asset-name">${escapeHtml(a.name)}</div>`;
    el.addEventListener("click",()=>addItem(a.id));
    grid.appendChild(el);
  });
}

function addItem(id){
  const a=state.assets.find(x=>x.id===id);
  if(!a)return;
  const item={
    uid:crypto.randomUUID(),
    assetId:id,
    x:50,
    y:a.cat==="vase"?78:45+Math.random()*15,
    scale:a.cat==="vase"?0.9:0.7+Math.random()*.25,
    rotation:0,
    flipX:1,
    flipY:1,
    z:state.items.length
  };
  state.items.push(item);
  normalizeLayers();
  selected=item.uid;
  renderStage();
  save();
}

function renderStage(){
  const stage=$("#stage");
  if(!stage)return;
  stage.querySelectorAll(".stage-item").forEach(x=>x.remove());
  $("#emptyHint").style.display=state.items.length?"none":"grid";

  [...state.items].sort((a,b)=>a.z-b.z).forEach(item=>{
    const a=state.assets.find(x=>x.id===item.assetId);
    if(!a)return;
    const el=document.createElement("div");
    el.className="stage-item"+(selected===item.uid?" selected":"");
    el.dataset.uid=item.uid;
    el.style.left=item.x+"%";
    el.style.top=item.y+"%";
    el.style.transform=transform(item);
    el.style.zIndex=20+item.z;
    el.innerHTML=assetMarkup(a);
    el.addEventListener("pointerdown",e=>pointerSelect(e,item));
    stage.appendChild(el);
  });

  renderControls();
  renderLayers();
}

function pointerSelect(e,item){
  e.preventDefault();
  e.stopPropagation();

  const candidates=itemsUnderPoint(e.clientX,e.clientY);
  if(activeMode==="select" && candidates.length>1){
    const sig=candidates.map(i=>i.uid).join("|");
    if(clickCycle.signature!==sig){
      clickCycle={signature:sig,index:0};
    }else{
      const currentIndex=candidates.findIndex(i=>i.uid===selected);
      clickCycle.index=(currentIndex+1+candidates.length)%candidates.length;
    }
    selected=candidates[clickCycle.index].uid;
  }else{
    selected=item.uid;
    clickCycle={signature:"",index:0};
  }

  renderStage();

  if(activeMode!=="select"){
    dragItem(e,state.items.find(i=>i.uid===selected));
  }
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
  const sx=e.clientX,sy=e.clientY;
  const ox=item.x,oy=item.y,or=item.rotation,os=item.scale;

  const move=ev=>{
    const dx=(ev.clientX-sx)/stage.width*100;
    const dy=(ev.clientY-sy)/stage.height*100;

    if(activeMode==="move" || activeMode==="select"){
      item.x=Math.max(1,Math.min(99,ox+dx));
      item.y=Math.max(2,Math.min(98,oy+dy));
    }
    if(activeMode==="rotate") item.rotation=or+dx*2;
    if(activeMode==="scale") item.scale=Math.max(.2,Math.min(2.5,os+dy*-0.012));

    renderStage();
  };

  const up=()=>{
    window.removeEventListener("pointermove",move);
    window.removeEventListener("pointerup",up);
    save();
  };

  window.addEventListener("pointermove",move);
  window.addEventListener("pointerup",up);
}

function renderControls(){
  const panel=$("#controlsPanel");
  const item=state.items.find(x=>x.uid===selected);
  panel.classList.toggle("hidden",!item);
  if(!item)return;

  const a=state.assets.find(x=>x.id===item.assetId);
  $("#selectedName").textContent=a?.name||"ASSET";
  $("#scaleRange").value=item.scale;
  $("#scaleOut").textContent=Math.round(item.scale*100)+"%";
  $("#rotateRange").value=item.rotation;
  $("#rotateOut").textContent=Math.round(item.rotation)+"°";
}

function renderLayers(){
  const box=$("#layerStack");
  if(!box)return;
  box.innerHTML="";

  /* #1 is always the top layer */
  const ordered=[...state.items].sort((a,b)=>b.z-a.z);

  ordered.forEach((item,index)=>{
    const a=state.assets.find(x=>x.id===item.assetId);
    if(!a)return;

    const row=document.createElement("div");
    row.className="layer-row"+(item.uid===selected?" active":"");
    row.innerHTML=`
      <button class="layer-main" type="button">
        <span class="layer-dot"></span>
        <span class="layer-name">${escapeHtml(a.name)}</span>
        <span class="layer-number">#${index+1}</span>
      </button>
      <span class="layer-actions">
        <button class="layer-arrow" type="button" title="Move up one layer" ${index===0?"disabled":""}>↑</button>
        <button class="layer-arrow" type="button" title="Move down one layer" ${index===ordered.length-1?"disabled":""}>↓</button>
      </span>`;

    row.querySelector(".layer-main").addEventListener("click",()=>{
      selected=item.uid;
      renderStage();
    });

    const arrows=row.querySelectorAll(".layer-arrow");
    arrows[0].addEventListener("click",e=>{
      e.stopPropagation();
      swapLayer(item.uid,1);
    });
    arrows[1].addEventListener("click",e=>{
      e.stopPropagation();
      swapLayer(item.uid,-1);
    });

    box.appendChild(row);
  });
}

function swapLayer(uid,dir){
  const ordered=[...state.items].sort((a,b)=>a.z-b.z);
  const idx=ordered.findIndex(x=>x.uid===uid);
  const target=idx+dir;

  if(idx<0 || target<0 || target>=ordered.length)return;

  [ordered[idx],ordered[target]]=[ordered[target],ordered[idx]];
  ordered.forEach((item,index)=>item.z=index);
  state.items=ordered;
  selected=uid;

  renderStage();
  save();
}

function moveLayer(uid,dir){
  const ordered=[...state.items].sort((a,b)=>a.z-b.z);
  const idx=ordered.findIndex(x=>x.uid===uid);
  if(idx<0)return;

  const target=dir>0 ? ordered.length-1 : 0;
  const [item]=ordered.splice(idx,1);
  ordered.splice(target,0,item);
  ordered.forEach((x,i)=>x.z=i);
  state.items=ordered;
  selected=uid;
  renderStage();
  save();
}

function deleteSelected(){
  if(!selected)return;
  state.items=state.items.filter(x=>x.uid!==selected);
  normalizeLayers();
  selected=null;
  renderStage();
  save();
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
  const options=[
    `${main} Study`,
    `${main} & ${second||"Leaf"} Arrangement`,
    `Quiet ${main}`,
    `Garden No. ${state.collections.length+1}`
  ];
  return options[state.collections.length%options.length];
}

function finish(){
  if(!state.items.length){
    alert("Add at least one asset first.");
    return;
  }

  const snapshot=JSON.parse(JSON.stringify(state.items));
  const assetsSnapshot=state.assets.filter(a=>snapshot.some(i=>i.assetId===a.id));
  const card={
    id:crypto.randomUUID(),
    name:autoName(snapshot),
    date:new Date().toISOString(),
    items:snapshot,
    assets:assetsSnapshot
  };

  state.collections.unshift(card);
  save();
  renderCollection();
  openCard(card);
  showLabView("collection");
}

function renderCollection(){
  const grid=$("#collectionGrid");
  if(!grid)return;
  $("#collectionCount").textContent=`${state.collections.length} ${state.collections.length===1?"CARD":"CARDS"}`;

  if(!state.collections.length){
    grid.innerHTML=`
      <div class="panel collection-empty">
        <strong>NO CARDS YET</strong>
        <p>Finish an arrangement to create your first card.</p>
      </div>`;
    return;
  }

  grid.innerHTML="";
  state.collections.forEach(c=>{
    const el=document.createElement("article");
    el.className="collection-card";
    el.innerHTML=`
      <div class="card-canvas">${cardVisual(c)}</div>
      <div class="card-caption">
        <strong>${escapeHtml(c.name)}</strong>
        <span>${new Date(c.date).toLocaleDateString()}</span>
      </div>`;
    el.addEventListener("click",()=>openCard(c));
    grid.appendChild(el);
  });
}

function openCard(c){
  activeCollection=c;
  $("#cardPreview").innerHTML=cardVisual(c);
  $("#cardName").value=c.name;
  $("#cardDate").textContent=new Date(c.date).toLocaleString();
  showModal("#cardModal");
}

function showModal(selector){
  const modal=$(selector);
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden","false");
}

function hideModal(selector){
  const modal=$(selector);
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden","true");
}

function showLabView(view){
  $$(".lab-nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.labView===view));
  $$(".lab-view").forEach(v=>v.classList.toggle("active",v.id===`${view}View`));
  if(view==="collection")renderCollection();
  window.scrollTo({top:0,behavior:"smooth"});
}

/* -----------------------------
   Card image / PDF downloads
----------------------------- */
function getCardItems(c){
  return c.items.map(i=>{
    const a=state.assets.find(x=>x.id===i.assetId) || c.assets?.find(x=>x.id===i.assetId);
    return {item:i,asset:a};
  }).filter(x=>x.asset);
}

function loadImage(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=reject;
    img.src=src;
  });
}

async function renderCardToCanvas(c){
  const width=1200, height=1400;
  const canvas=document.createElement("canvas");
  canvas.width=width;
  canvas.height=height;
  const ctx=canvas.getContext("2d");

  ctx.fillStyle="#f1eee6";
  ctx.fillRect(0,0,width,height);

  const entries=getCardItems(c);

  for(const {item,asset} of entries.sort((a,b)=>a.item.z-b.item.z)){
    const img=await loadImage(asset.src);
    const size=300;
    const x=item.x/100*width;
    const y=item.y/100*height;

    ctx.save();
    ctx.translate(x,y);
    ctx.rotate((item.rotation||0)*Math.PI/180);
    ctx.scale((item.flipX||1)*(item.scale||1),(item.flipY||1)*(item.scale||1));

    const ratio=Math.min(size/img.width,size/img.height);
    const w=img.width*ratio;
    const h=img.height*ratio;
    ctx.drawImage(img,-w/2,-h/2,w,h);
    ctx.restore();
  }

  return canvas;
}

async function downloadImage(){
  if(!activeCollection)return;
  try{
    const canvas=await renderCardToCanvas(activeCollection);
    const a=document.createElement("a");
    a.download=`${activeCollection.name.replace(/[^\w\-]+/g,"-").toLowerCase()}.png`;
    a.href=canvas.toDataURL("image/png");
    a.click();
  }catch(err){
    console.error(err);
    alert("The image could not be generated. Please try again.");
  }
}

async function downloadPdf(){
  if(!activeCollection)return;

  try{
    if(!window.PDFLib){
      await new Promise((resolve,reject)=>{
        const script=document.createElement("script");
        script.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
        script.onload=resolve;
        script.onerror=reject;
        document.head.appendChild(script);
      });
    }

    const canvas=await renderCardToCanvas(activeCollection);
    const pngData=canvas.toDataURL("image/png");
    const pngBytes=Uint8Array.from(atob(pngData.split(",")[1]),c=>c.charCodeAt(0));

    const pdfDoc=await PDFLib.PDFDocument.create();
    const page=pdfDoc.addPage([600,700]);
    const png=await pdfDoc.embedPng(pngBytes);
    page.drawImage(png,{x:0,y:0,width:600,height:700});

    const bytes=await pdfDoc.save();
    const blob=new Blob([bytes],{type:"application/pdf"});
    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");
    a.href=url;
    a.download=`${activeCollection.name.replace(/[^\w\-]+/g,"-").toLowerCase()}.pdf`;
    a.click();

    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(err){
    console.error(err);
    alert("Direct PDF generation was unavailable. The print dialog will open so you can choose Save as PDF.");
    window.print();
  }
}

/* -----------------------------
   Event bindings
----------------------------- */
$$(".tab").forEach(b=>{
  b.addEventListener("click",()=>{
    $$(".tab").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    state.activeCat=b.dataset.cat;
    renderAssets();
  });
});

$$(".mode").forEach(b=>{
  b.addEventListener("click",()=>{
    $$(".mode").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    activeMode=b.dataset.mode;
  });
});

$$(".lab-nav-btn").forEach(b=>{
  b.addEventListener("click",()=>showLabView(b.dataset.labView));
});

$("#clearBtn").addEventListener("click",()=>{
  if(confirm("Clear the entire workbench?")){
    state.items=[];
    selected=null;
    renderStage();
    save();
  }
});

$("#finishBtn").addEventListener("click",finish);

$("#scaleRange").addEventListener("input",e=>{
  const i=state.items.find(x=>x.uid===selected);
  if(i){
    i.scale=+e.target.value;
    renderStage();
    save();
  }
});

$("#rotateRange").addEventListener("input",e=>{
  const i=state.items.find(x=>x.uid===selected);
  if(i){
    i.rotation=+e.target.value;
    renderStage();
    save();
  }
});

$("#flipH").addEventListener("click",()=>{
  const i=state.items.find(x=>x.uid===selected);
  if(i){i.flipX*=-1;renderStage();save();}
});

$("#flipV").addEventListener("click",()=>{
  const i=state.items.find(x=>x.uid===selected);
  if(i){i.flipY*=-1;renderStage();save();}
});

$("#bringFront").addEventListener("click",()=>moveLayer(selected,1));
$("#bringBack").addEventListener("click",()=>moveLayer(selected,-1));

$("#deleteSelected").addEventListener("click",()=>{
  if(confirm("Delete selected asset?")) deleteSelected();
});

$("#stage").addEventListener("keydown",e=>{
  const i=state.items.find(x=>x.uid===selected);
  if(!i)return;

  const step=e.shiftKey?10:1;
  let used=true;

  if(e.key==="ArrowLeft")i.x-=step/10;
  else if(e.key==="ArrowRight")i.x+=step/10;
  else if(e.key==="ArrowUp")i.y-=step/10;
  else if(e.key==="ArrowDown")i.y+=step/10;
  else if(e.key==="Delete" || e.key==="Backspace"){deleteSelected();return;}
  else used=false;

  if(used){
    e.preventDefault();
    i.x=Math.max(1,Math.min(99,i.x));
    i.y=Math.max(2,Math.min(98,i.y));
    renderStage();
    save();
  }
});

$("#stage").addEventListener("click",e=>{
  if(e.target.id==="stage"){
    selected=null;
    clickCycle={signature:"",index:0};
    renderStage();
  }
});

/* Modal close: click anywhere outside the white content card */
$("#cardModal").addEventListener("click",e=>{
  if(!e.target.closest(".modal-card")){
    hideModal("#cardModal");
    activeCollection=null;
  }
});

$("#keyModal").addEventListener("click",e=>{
  if(!e.target.closest(".key-modal")) hideModal("#keyModal");
});

$("#closeCard").addEventListener("click",()=>{
  hideModal("#cardModal");
  activeCollection=null;
});

$("#saveName").addEventListener("click",()=>{
  if(activeCollection){
    activeCollection.name=$("#cardName").value.trim()||activeCollection.name;
    save();
    renderCollection();
    openCard(activeCollection);
  }
});

$("#deleteCard").addEventListener("click",()=>{
  if(!activeCollection)return;
  if(confirm("Delete this card from your collection?")){
    state.collections=state.collections.filter(c=>c.id!==activeCollection.id);
    save();
    activeCollection=null;
    hideModal("#cardModal");
    renderCollection();
  }
});

$("#downloadImage").addEventListener("click",downloadImage);
$("#downloadPdf").addEventListener("click",downloadPdf);

/* Lab Key */
$("#siteKeyBtn").addEventListener("click",()=>{
  setSiteView("flowerlab");
  showLabView("studio");
  showModal("#keyModal");
  $("#keyDisplay").textContent=state.labKey||"NO KEY YET";
});

$("#keyBtn").addEventListener("click",()=>{
  $("#keyDisplay").textContent=state.labKey||"NO KEY YET";
  showModal("#keyModal");
});

$("#closeKey").addEventListener("click",()=>hideModal("#keyModal"));

$("#newKey").addEventListener("click",()=>{
  state.labKey=makeKey();
  $("#keyDisplay").textContent=state.labKey;
  $("#keyInput").value=state.labKey;
  $("#keyStatus").textContent="New local lab key created.";
  save();
});

$("#copyKey").addEventListener("click",async()=>{
  if(!state.labKey){
    $("#keyStatus").textContent="Create a key first.";
    return;
  }
  try{
    await navigator.clipboard.writeText(state.labKey);
    $("#keyStatus").textContent="Key copied.";
  }catch{
    $("#keyStatus").textContent="Copy is unavailable in this browser.";
  }
});

$("#enterKey").addEventListener("click",()=>{
  const k=$("#keyInput").value.trim().toUpperCase();
  if(!k){
    $("#keyStatus").textContent="Enter a key first.";
    return;
  }
  state.labKey=k;
  save();
  $("#keyDisplay").textContent=k;
  $("#keyStatus").textContent="Lab key loaded on this device.";
});

$("#assetUpload").addEventListener("change",e=>{
  [...e.target.files].forEach(file=>{
    const url=URL.createObjectURL(file);
    const cat=state.activeCat;
    const a={
      id:crypto.randomUUID(),
      cat,
      name:file.name.replace(/\.[^.]+$/,""),
      src:url
    };
    state.assets.push(a);
    state.customAssets.push(a);
  });
  save();
  renderAssets();
  e.target.value="";
});

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    hideModal("#cardModal");
    hideModal("#keyModal");
    activeCollection=null;
  }
});

renderAssets();
renderStage();
renderCollection();
