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
  // Keep z values contiguous while preserving the current bottom-to-top order.
  const ordered=[...state.items].sort((a,b)=>a.z-b.z);
  ordered.forEach((item,i)=>item.z=i);
  state.items=ordered;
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
  // #1 is the visual TOP layer. The last row is the BACK layer.
  const ordered=[...state.items].sort((a,b)=>b.z-a.z);
  ordered.forEach((item,index)=>{
    const a=state.assets.find(x=>x.id===item.assetId); if(!a)return;
    const row=document.createElement("div"); row.className="layer-row"+(item.uid===selected?" active":"");
    const number=index+1;
    row.innerHTML=`<button class="layer-main" type="button"><span class="layer-dot"></span><span class="layer-name">${escapeHtml(a.name)}</span><span class="layer-number">#${number}</span></button><span class="layer-actions"><button class="layer-arrow" type="button" title="Move up one layer" ${index===0?'disabled':''}>↑</button><button class="layer-arrow" type="button" title="Move down one layer" ${index===ordered.length-1?'disabled':''}>↓</button></span>`;
    row.querySelector('.layer-main').onclick=()=>{selected=item.uid;renderStage();};
    const arrows=row.querySelectorAll('.layer-arrow');
    arrows[0].onclick=(e)=>{e.stopPropagation();swapLayer(item.uid,1);};
    arrows[1].onclick=(e)=>{e.stopPropagation();swapLayer(item.uid,-1);};
    box.appendChild(row);
  });
}

function swapLayer(uid,dir){
  // z=0 is back, higher z is front. Swap the selected item with the
  // immediately adjacent z value so the visual order really changes.
  const item=state.items.find(x=>x.uid===uid);
  if(!item)return;
  const targetZ=item.z+dir;
  if(targetZ<0 || targetZ>=state.items.length)return;
  const other=state.items.find(x=>x.z===targetZ);
  if(!other)return;
  [item.z,other.z]=[other.z,item.z];
  selected=uid;
  normalizeLayers();
  renderStage();
  save();
}

function fitExactCardFrames(){
  $$(".card-exact-frame").forEach(frame=>{
    const parent=frame.parentElement;
    if(!parent)return;
    const w=parseFloat(frame.style.width)||1, h=parseFloat(frame.style.height)||1;
    const sx=parent.clientWidth/w, sy=parent.clientHeight/h;
    const s=Math.min(sx,sy);
    frame.style.transform=`scale(${s})`;
  });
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
  requestAnimationFrame(fitExactCardFrames);
}

function cardVisual(c){
  // New cards use the exact workbench coordinate system captured at Finish.
  // The whole composition is uniformly scaled into the card, so item-to-item
  // distances, positions, rotations, flips and layer order remain identical.
  const W=Number(c.stageWidth)||1000;
  const H=Number(c.stageHeight)||680;
  const box=Number(c.itemBoxSize)||150;
  const items=(c.items||[]).map(i=>{
    const a=state.assets.find(x=>x.id===i.assetId) || c.assets?.find(x=>x.id===i.assetId);
    if(!a)return "";
    const px=W*(Number(i.x)||0)/100;
    const py=H*(Number(i.y)||0)/100;
    return `<div class="card-item-exact" style="position:absolute;width:${box}px;height:${box}px;left:${px}px;top:${py}px;transform:${transform(i)};z-index:${20+i.z}">${assetMarkup(a)}</div>`;
  }).join("");
  return `<div class="card-exact-frame" style="width:${W}px;height:${H}px;position:absolute;left:0;top:0">${items}</div>`;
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
  // Capture the exact workbench coordinate system at the moment the card is created.
  // The card is later rendered from these exact pixel coordinates and uniformly scaled,
  // rather than re-positioning items against a different-sized card container.
  const stage=$("#stage");
  const rect=stage.getBoundingClientRect();
  const snapshot=JSON.parse(JSON.stringify(state.items));
  const assetsSnapshot=state.assets.filter(a=>snapshot.some(i=>i.assetId===a.id));
  const card={
    id:crypto.randomUUID(),
    name:autoName(snapshot),
    date:new Date().toISOString(),
    stageWidth:Math.round(rect.width),
    stageHeight:Math.round(rect.height),
    itemBoxSize:150,
    items:snapshot,
    assets:assetsSnapshot
  };
  state.collections.unshift(card); save(); renderCollection(); openCard(card);
  $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view==="collection"));
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="collectionView"));
}

function openCard(c){
  activeCollection=c; $("#cardPreview").innerHTML=cardVisual(c);
  $("#cardName").value=c.name; $("#cardDate").textContent=new Date(c.date).toLocaleString();
  $("#cardModal").classList.remove("hidden");
  requestAnimationFrame(fitExactCardFrames);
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

// Robust modal controls: use delegated clicks so buttons keep working even
// after the modal contents are re-rendered.
document.addEventListener("click", async (e)=>{
  const closeCard=e.target.closest("#closeCard");
  if(closeCard){ e.preventDefault(); $("#cardModal").classList.add("hidden"); activeCollection=null; return; }

  const closeKey=e.target.closest("#closeKey");
  if(closeKey){ e.preventDefault(); $("#keyModal").classList.add("hidden"); return; }

  const deleteCardBtn=e.target.closest("#deleteCard");
  if(deleteCardBtn){
    e.preventDefault();
    if(!activeCollection)return;
    const id=activeCollection.id;
    state.collections=state.collections.filter(c=>c.id!==id);
    save(); activeCollection=null; $("#cardModal").classList.add("hidden"); renderCollection();
    return;
  }

  const saveName=e.target.closest("#saveName");
  if(saveName){
    e.preventDefault();
    if(activeCollection){
      activeCollection.name=$("#cardName").value.trim()||activeCollection.name;
      save(); renderCollection(); openCard(activeCollection);
    }
    return;
  }

  const downloadImage=e.target.closest("#downloadImage");
  if(downloadImage){
    e.preventDefault();
    await downloadCardImage();
    return;
  }

  const downloadPdf=e.target.closest("#downloadPdf");
  if(downloadPdf){
    e.preventDefault();
    await downloadCardPdf();
    return;
  }

  const keyBtn=e.target.closest("#keyBtn");
  if(keyBtn){ e.preventDefault(); openKeyModal(); return; }

  const newKey=e.target.closest("#newKey");
  if(newKey){
    e.preventDefault();
    state.labKey=makeKey(); save();
    $("#keyDisplay").textContent=state.labKey;
    $("#keyInput").value=state.labKey;
    $("#keyStatus").textContent="New local lab key created.";
    return;
  }

  const copyKey=e.target.closest("#copyKey");
  if(copyKey){
    e.preventDefault();
    if(!state.labKey){ $("#keyStatus").textContent="Create or enter a key first."; return; }
    try{
      await navigator.clipboard.writeText(state.labKey);
      $("#keyStatus").textContent="Key copied.";
    }catch{
      $("#keyInput").focus(); $("#keyInput").select();
      $("#keyStatus").textContent="Select the key and copy it manually.";
    }
    return;
  }

  const enterKey=e.target.closest("#enterKey");
  if(enterKey){
    e.preventDefault();
    const k=$("#keyInput").value.trim().toUpperCase();
    if(!k){ $("#keyStatus").textContent="Enter a key first."; return; }
    state.labKey=k; save();
    $("#keyDisplay").textContent=k;
    $("#keyStatus").textContent="Lab key saved on this device.";
  }
});

// Modal backdrop + keyboard close.
document.addEventListener("click",(e)=>{
  if(e.target===document.getElementById("cardModal")){
    $("#cardModal").classList.add("hidden"); activeCollection=null;
  }
  if(e.target===document.getElementById("keyModal")){
    $("#keyModal").classList.add("hidden");
  }
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    $("#cardModal").classList.add("hidden");
    $("#keyModal").classList.add("hidden");
    activeCollection=null;
  }
});

function cardFileName(ext){
  const base=(activeCollection?.name||"flower-lab-card")
    .replace(/[^a-z0-9-_]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"flower-lab-card";
  return `${base}.${ext}`;
}

async function loadImage(src){
  return await new Promise((resolve,reject)=>{
    const im=new Image();
    im.onload=()=>resolve(im);
    im.onerror=reject;
    im.src=src;
  });
}

// Build the exact card from the stored arrangement snapshot instead of
// re-composing or "optimizing" it.
async function exactCardCanvas(){
  if(!activeCollection) return null;

  // Render the exact saved workbench coordinate system.
  // Do NOT use the current card-preview dimensions: that was the source of
  // the old position/scale mismatch.
  const W=Math.max(1,Math.round(Number(activeCollection.stageWidth)||1000));
  const H=Math.max(1,Math.round(Number(activeCollection.stageHeight)||680));
  const BOX=Math.max(1,Number(activeCollection.itemBoxSize)||150);

  const canvas=document.createElement("canvas");
  const pixelRatio=2;
  canvas.width=W*pixelRatio;
  canvas.height=H*pixelRatio;
  const ctx=canvas.getContext("2d");
  ctx.scale(pixelRatio,pixelRatio);
  ctx.fillStyle="#fbfaf6";
  ctx.fillRect(0,0,W,H);

  const items=[...(activeCollection.items||[])].sort((a,b)=>a.z-b.z);

  for(const item of items){
    const a=state.assets.find(x=>x.id===item.assetId) ||
            activeCollection.assets?.find(x=>x.id===item.assetId);
    if(!a) continue;

    try{
      const im=await loadImage(a.src);

      // Match the browser's stage-item <img> behavior: contain the asset
      // inside the same 150x150 box without distorting its aspect ratio.
      const naturalW=im.naturalWidth||im.width||BOX;
      const naturalH=im.naturalHeight||im.height||BOX;
      const containScale=Math.min(BOX/naturalW,BOX/naturalH);
      const drawW=naturalW*containScale*(item.scale||1);
      const drawH=naturalH*containScale*(item.scale||1);

      const x=(Number(item.x)||0)/100*W;
      const y=(Number(item.y)||0)/100*H;

      ctx.save();
      ctx.translate(x,y);
      ctx.rotate((item.rotation||0)*Math.PI/180);
      ctx.scale(item.flipX||1,item.flipY||1);
      ctx.drawImage(im,-drawW/2,-drawH/2,drawW,drawH);
      ctx.restore();
    }catch(err){
      console.warn("Could not load asset",a.src,err);
    }
  }
  return canvas;
}

async function downloadCardImage(){
  try{
    const canvas=await exactCardCanvas();
    if(!canvas) return;
    const a=document.createElement("a");
    a.download=cardFileName("png");
    a.href=canvas.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  }catch(err){
    console.error(err);
    alert("The image could not be downloaded.");
  }
}

async function downloadCardPdf(){
  try{
    const canvas=await exactCardCanvas();
    if(!canvas) return;

    // Generate a real PDF locally from the exact card canvas.
    // This does not depend on jsPDF/CDN access, so it also works from
    // a local index.html and on GitHub Pages.
    const jpegData=canvas.toDataURL("image/jpeg",0.96);
    const pdfBlob=jpegDataUrlToPdf(jpegData, canvas.width, canvas.height);
    const url=URL.createObjectURL(pdfBlob);
    const a=document.createElement("a");
    a.href=url;
    a.download=cardFileName("pdf");
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  }catch(err){
    console.error("PDF generation failed:",err);
    alert("The PDF could not be generated. Please try again.");
  }
}

function jpegDataUrlToPdf(dataUrl, pixelW, pixelH){
  const base64=dataUrl.split(",")[1];
  const bin=atob(base64);
  const imgBytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) imgBytes[i]=bin.charCodeAt(i);

  // Use a custom PDF page sized to the card's aspect ratio.
  // The longer edge is 612pt (US Letter width), preserving the artwork ratio.
  const maxPt=612;
  const scale=maxPt/Math.max(pixelW,pixelH);
  const pageW=Math.max(1,Math.round(pixelW*scale*1000)/1000);
  const pageH=Math.max(1,Math.round(pixelH*scale*1000)/1000);

  const objects=[];
  objects.push("<< /Type /Catalog /Pages 2 0 R >>");
  objects.push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /ProcSet [/PDF /ImageC] /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>`);
  objects.push(`<< /Type /XObject /Subtype /Image /Width ${pixelW} /Height ${pixelH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nSTREAM\n${bin}\nENDSTREAM`);
  const content=`q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im1 Do\nQ\n`;
  objects.push(`<< /Length ${content.length} >>\nSTREAM\n${content}ENDSTREAM`);

  let pdf="%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets=[0];
  for(let i=0;i<objects.length;i++){
    offsets[i+1]=pdf.length;
    pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref=pdf.length;
  pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  for(let i=1;i<=objects.length;i++){
    pdf+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
  }
  pdf+=`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;

  // The PDF contains binary JPEG bytes, so assemble it with Uint8Array.
  const encoder=new TextEncoder();
  const headerBytes=encoder.encode(pdf);
  const pdfParts=[];
  // Replace the JPEG placeholder inside object 4 with actual bytes.
  // Rebuild safely as byte chunks instead of relying on UTF-8 conversion.
  const prefixParts=[];
  let cursor=0;
  const marker="\nSTREAM\n";
  const markerPos=pdf.indexOf(marker, pdf.indexOf("/Subtype /Image"));
  const endMarker="\nENDSTREAM";
  const endPos=pdf.indexOf(endMarker, markerPos);
  const before=pdf.slice(0,markerPos+marker.length);
  const after=pdf.slice(endPos);
  const beforeBytes=encoder.encode(before);
  const afterBytes=encoder.encode(after);
  const result=new Uint8Array(beforeBytes.length+imgBytes.length+afterBytes.length);
  result.set(beforeBytes,0);
  result.set(imgBytes,beforeBytes.length);
  result.set(afterBytes,beforeBytes.length+imgBytes.length);
  return new Blob([result],{type:"application/pdf"});
}

function openKeyModal(){
  $("#keyDisplay").textContent=state.labKey||"NO KEY YET";
  $("#keyInput").value=state.labKey||"";
  $("#keyModal").classList.remove("hidden");
}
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

window.addEventListener("resize",()=>requestAnimationFrame(fitExactCardFrames));
