/* ==========================================================================
   PRÉSENTATIONS INTÉGRÉES (pages E5 et Exposés)
   Navigation : boutons, flèches du clavier, balayage, barre de progression,
   sommaire cliquable, plein écran et zoom sur les captures.
   Une page peut contenir plusieurs présentations ([data-deck]).
   ========================================================================== */
(function () {
  "use strict";

  const decks = [...document.querySelectorAll("[data-deck]")];
  if (!decks.length) return;

  const ICONS = {
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    id: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    cycle: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    project: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    support: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    rss: '<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    left: '<polyline points="15 18 9 12 15 6"/>',
    right: '<polyline points="9 18 15 12 9 6"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    shrink: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    satellite: '<path d="M4 10a7.31 7.31 0 0 0 10 10Z"/><path d="m9 15 3-3"/><path d="M17 13a6 6 0 0 0-6-6"/><path d="M21 13A10 10 0 0 0 11 3"/>',
    sparkles: '<path d="m12 3-1.9 5.8L4.3 10.7l5.8 1.9L12 18.4l1.9-5.8 5.8-1.9-5.8-1.9Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  };
  const svg = (name) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Agrandissement des captures (partagé) ---------- */
  const lightbox = document.createElement("dialog");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="deck-btn lightbox-close" type="button" aria-label="Fermer">${svg("x")}</button>
    <img alt="">
    <p class="lightbox-caption"></p>`;
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector("img");
  const lbCap = lightbox.querySelector(".lightbox-caption");
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });

  const controllers = decks.map(setup);

  /* ---------- Clavier : pilote la présentation visible ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || lightbox.open) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    if (document.activeElement && document.activeElement.getAttribute("role") === "tab") return;
    const c = controllers.find((k) => document.fullscreenElement === k.deck) || controllers.find((k) => k.isVisible());
    if (!c) return;
    const map = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 };
    if (e.key in map) { e.preventDefault(); c.go(c.current() + map[e.key]); }
    else if (e.key === "Home") { e.preventDefault(); c.go(0); }
    else if (e.key === "End") { e.preventDefault(); c.go(Infinity); }
  });

  document.addEventListener("fullscreenchange", () => {
    controllers.forEach((c) => c.syncFullscreen());
  });

  function setup(deck) {
    deck.querySelectorAll("i[data-ico]").forEach((el) => { el.outerHTML = svg(el.dataset.ico); });

    const slides = [...deck.querySelectorAll(".slide")];
    const total = slides.length;

    const bar = document.createElement("div");
    bar.className = "deck-bar";
    bar.innerHTML = `
      <button class="deck-btn" type="button" data-prev aria-label="Diapositive précédente">${svg("left")}</button>
      <p class="deck-status" aria-live="polite"><span class="deck-count"></span><span class="deck-name"></span></p>
      <button class="deck-btn" type="button" data-next aria-label="Diapositive suivante">${svg("right")}</button>
      <button class="deck-btn deck-btn-label" type="button" data-full>${svg("expand")}<span>Plein écran</span></button>`;

    const progress = document.createElement("div");
    progress.className = "deck-progress";
    progress.innerHTML = slides
      .map((s, i) => `<button type="button" aria-label="Diapositive ${i + 1} : ${s.dataset.titre || ""}" title="${i + 1}. ${s.dataset.titre || ""}"></button>`)
      .join("");

    const notes = document.createElement("details");
    notes.className = "deck-notes";
    notes.open = true;
    notes.innerHTML = `<summary>Commentaire de la diapositive</summary><div class="deck-notes-body"></div>`;

    deck.append(bar, progress, notes);

    const stage = deck.querySelector(".deck-stage");
    const countEl = bar.querySelector(".deck-count");
    const nameEl = bar.querySelector(".deck-name");
    const notesBody = notes.querySelector(".deck-notes-body");
    const dots = [...progress.children];
    const fullBtn = bar.querySelector("[data-full]");

    slides.forEach((s, i) => {
      s.setAttribute("role", "group");
      s.setAttribute("aria-roledescription", "diapositive");
      s.setAttribute("aria-label", `${i + 1} sur ${total} : ${s.dataset.titre || ""}`);
    });

    let current = 0;
    function go(index) {
      current = Math.max(0, Math.min(total - 1, index));
      slides.forEach((s, i) => {
        const active = i === current;
        s.classList.toggle("is-active", active);
        s.hidden = !active;
      });
      dots.forEach((d, i) => {
        d.classList.toggle("is-done", i < current);
        d.classList.toggle("is-current", i === current);
      });
      countEl.textContent = `${pad(current + 1)} / ${pad(total)}`;
      nameEl.textContent = slides[current].dataset.titre || "";
      const n = slides[current].querySelector(".slide-notes");
      notesBody.innerHTML = n ? n.innerHTML : "";
      notes.hidden = !n;
      bar.querySelector("[data-prev]").disabled = current === 0;
      bar.querySelector("[data-next]").disabled = current === total - 1;
    }

    bar.querySelector("[data-prev]").addEventListener("click", () => go(current - 1));
    bar.querySelector("[data-next]").addEventListener("click", () => go(current + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    deck.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.goto) - 1)));

    let visible = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.5 }).observe(stage);
    }

    let startX = null;
    let startY = null;
    stage.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
      startX = null;
    });

    if (!document.fullscreenEnabled) fullBtn.hidden = true;
    fullBtn.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else deck.requestFullscreen().catch(() => {});
    });

    deck.querySelectorAll(".sl-shot img").forEach((img) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sl-zoom";
      btn.setAttribute("aria-label", `Agrandir : ${img.alt}`);
      img.replaceWith(btn);
      btn.append(img);
      btn.insertAdjacentHTML("beforeend", `<span class="sl-zoom-hint">${svg("zoom")}</span>`);
      btn.addEventListener("click", () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        const cap = img.closest("figure").querySelector("figcaption");
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lightbox.showModal();
      });
    });

    // Lien direct : #diapo-7 (présentation sans identifiant) ou #<id>-diapo-7
    const prefix = deck.dataset.deck ? `${deck.dataset.deck}-` : "";
    const m = new RegExp(`^#${prefix}diapo-(\\d+)$`).exec(location.hash);
    go(m ? Number(m[1]) - 1 : 0);
    if (m) setTimeout(() => stage.scrollIntoView({ block: "start", behavior: "instant" }), 0);

    return {
      deck,
      go,
      current: () => current,
      isVisible: () => visible && !deck.closest("[hidden]"),
      syncFullscreen() {
        const on = document.fullscreenElement === deck;
        fullBtn.innerHTML = `${svg(on ? "shrink" : "expand")}<span>${on ? "Quitter" : "Plein écran"}</span>`;
      },
    };
  }
})();
