/* ==========================================================================
   LECTEUR DE DOCUMENTS (page E5)
   Onglets accessibles (clavier), sommaire qui suit la lecture,
   lien direct vers un document (e5.html#doc-cadrage), zoom sur les schémas.
   ========================================================================== */
(function () {
  "use strict";

  const reader = document.querySelector("[data-reader]");
  if (!reader) return;

  const tabs = [...reader.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));

  function select(index, focus) {
    tabs.forEach((t, i) => {
      const on = i === index;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
    tabs[index].scrollIntoView({ block: "nearest", inline: "nearest" });
    watch(panels[index]);
  }

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i, false));
    t.addEventListener("keydown", (e) => {
      let n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      if (n !== null) {
        e.preventDefault();
        select(n, true);
      }
    });
  });

  /* ---------- Sommaire : section en cours de lecture ---------- */
  let observer = null;
  function watch(panel) {
    if (observer) observer.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const links = [...panel.querySelectorAll(".doc-toc a")];
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove("is-active"));
        const a = byId.get(en.target.id);
        if (a) a.classList.add("is-active");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    panel.querySelectorAll(".doc-h1[id]").forEach((h) => observer.observe(h));
  }

  /* ---------- Sommaire repliable sur petit écran ---------- */
  const mq = window.matchMedia("(max-width: 900px)");
  function syncToc() {
    reader.querySelectorAll(".doc-toc details").forEach((d) => { d.open = !mq.matches; });
  }
  mq.addEventListener ? mq.addEventListener("change", syncToc) : mq.addListener(syncToc);
  syncToc();

  /* ---------- Zoom sur les schémas ---------- */
  const box = document.createElement("dialog");
  box.className = "doc-lightbox";
  box.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt=""><p></p>';
  document.body.appendChild(box);
  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  reader.addEventListener("click", (e) => {
    const img = e.target.closest(".doc-figure img");
    if (!img || !box.showModal) return;
    box.querySelector("img").src = img.src;
    box.querySelector("img").alt = img.alt;
    const cap = img.closest("figure").querySelector("figcaption");
    box.querySelector("p").textContent = cap ? cap.textContent : "";
    box.showModal();
  });

  /* ---------- Lien direct : e5.html#doc-cadrage ou #cadrage-s3 ---------- */
  function fromHash() {
    const id = location.hash.slice(1);
    if (!id) return false;
    let i = panels.findIndex((p) => p.id === id);
    if (i < 0) i = panels.findIndex((p) => p.querySelector("#" + CSS.escape(id)));
    if (i < 0) return false;
    select(i, false);
    const target = document.getElementById(id);
    if (target && target !== panels[i]) target.scrollIntoView({ behavior: "instant" });
    else reader.scrollIntoView({ behavior: "instant" });
    return true;
  }
  window.addEventListener("hashchange", fromHash);
  if (!fromHash()) watch(panels[tabs.findIndex((t) => t.getAttribute("aria-selected") === "true")] || panels[0]);
})();
