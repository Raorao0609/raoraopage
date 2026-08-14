(() => {
  const $ = (s) => document.querySelector(s);
  const pages = ["home","work","ideas","about","flowerLab"];

  function showPage(id){
    pages.forEach(p => {
      const el = document.getElementById(p);
      if(el) el.classList.toggle("active", p === id);
    });
    window.scrollTo({top:0,behavior:"instant"});
  }

  function routeFromHash(){
    const hash = location.hash.replace("#","");
    showPage(pages.includes(hash) ? hash : "home");
  }

  // Robust navigation: both normal links and explicit Flower Lab controls.
  document.addEventListener("click", (e) => {
    const routeEl = e.target.closest("[data-route]");
    if(routeEl){
      e.preventDefault();
      const id = routeEl.getAttribute("data-route");
      history.pushState({}, "", "#" + id);
      showPage(id);
      return;
    }

    const flower = e.target.closest("#openFlowerLab, #flowerLabCard");
    if(flower){
      e.preventDefault();
      e.stopPropagation();
      history.pushState({}, "", "#flowerLab");
      showPage("flowerLab");
      return;
    }

    const back = e.target.closest("#labBack");
    if(back){
      e.preventDefault();
      history.pushState({}, "", "#ideas");
      showPage("ideas");
    }
  });

  window.addEventListener("hashchange", routeFromHash);
  window.addEventListener("popstate", routeFromHash);

  const keyBtn = $("#keyBtn");
  const keyModal = $("#keyModal");
  const keyValue = $("#keyValue");
  const closeKey = $("#closeKey");

  keyBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    keyValue.textContent = localStorage.getItem("flowerLabKey") || "NO KEY YET";
    keyModal.classList.remove("hidden");
  });

  closeKey?.addEventListener("click", () => keyModal.classList.add("hidden"));
  keyModal?.addEventListener("click", (e) => {
    if(e.target === keyModal || e.target.classList.contains("modal-backdrop")) {
      keyModal.classList.add("hidden");
    }
  });
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") keyModal?.classList.add("hidden");
  });

  // Default route.
  routeFromHash();
})();