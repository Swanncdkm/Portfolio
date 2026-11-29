/* ==========================================================================
   PORTFOLIO — SCRIPT COMMUN
   Génère l'en-tête, le pied de page, les cartes de documents et le CV
   à partir de assets/js/config.js. Rien à modifier ici en temps normal.
   ========================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const DOCUMENTS = window.DOCUMENTS || {};
  const PAGE = document.body.dataset.page || "";

  const NAV = [
    { id: "accueil", label: "Accueil", href: "index.html" },
    { id: "projets", label: "Projets", href: "projets.html", desc: "Mes réalisations techniques, en formation et en entreprise." },
    { id: "competences", label: "Compétences", href: "competences.html", desc: "Compétences techniques, savoir-être et certifications." },
    { id: "veille", label: "Veille Techno", href: "veille.html", desc: "Mon sujet de veille, ma méthode et mes synthèses." },
    { id: "e5", label: "Épreuve E5", href: "e5.html", desc: "Support et mise à disposition de services informatiques." },
    { id: "e6", label: "Épreuve E6", href: "e6.html", desc: "Administration des systèmes et des réseaux (SISR)." },
    { id: "exposes", label: "Exposés", href: "exposes.html", desc: "Supports des présentations réalisées en formation." },
  ];

  /* ---------- Icônes ---------- */
  const ICON_PATHS = {
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  };

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
  }

  /* ---------- Utilitaires ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function extOf(path) {
    const m = /\.([a-z0-9]+)$/i.exec(String(path || "").split(/[?#]/)[0]);
    return m ? m[1].toLowerCase() : "";
  }

  function fileName(path) {
    const name = String(path).split(/[?#]/)[0].split("/").pop();
    try { return decodeURIComponent(name); } catch (e) { return name; }
  }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; }
  }

  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} o`;
    const units = ["Ko", "Mo", "Go"];
    let value = bytes / 1024;
    let i = 0;
    while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
    return `${value.toLocaleString("fr-FR", { maximumFractionDigits: value < 10 ? 1 : 0 })} ${units[i]}`;
  }

  const FILE_TYPES = {
    pdf: "Document PDF", doc: "Document Word", docx: "Document Word", odt: "Document texte",
    ppt: "Présentation PowerPoint", pptx: "Présentation PowerPoint", odp: "Présentation",
    xls: "Tableur Excel", xlsx: "Tableur Excel", ods: "Tableur", csv: "Fichier CSV",
    zip: "Archive ZIP", rar: "Archive RAR", "7z": "Archive 7z",
    png: "Image", jpg: "Image", jpeg: "Image", gif: "Image", webp: "Image", svg: "Image",
    txt: "Fichier texte", md: "Fichier texte", mp4: "Vidéo", pkt: "Fichier Packet Tracer",
  };
  const VIEWABLE = ["pdf", "png", "jpg", "jpeg", "gif", "webp", "svg", "txt", "mp4"];

  function countDocs(key) {
    return (DOCUMENTS[key] || []).reduce((n, g) => n + (g.items || []).filter((d) => d.fichier || d.lien).length, 0);
  }

  /* ---------- En-tête ---------- */
  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    header.innerHTML = `
      <a class="skip-link" href="#contenu">Aller au contenu</a>
      <div class="nav-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark" aria-hidden="true">${esc(SITE.initiales)}</span>
          <span class="brand-name">${esc(SITE.nom)}</span>
          <span class="brand-sub">${esc(SITE.formation)}</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Ouvrir le menu">
          <span class="when-closed">${icon("menu")}</span><span class="when-open">${icon("close")}</span>
        </button>
        <nav class="nav" id="site-nav" aria-label="Navigation principale">
          ${NAV.map((n) => `<a href="${n.href}"${n.id === PAGE ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("")}
        </nav>
      </div>`;

    const toggle = header.querySelector(".nav-toggle");
    const setOpen = (open) => {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    };
    toggle.addEventListener("click", () => setOpen(!header.classList.contains("is-open")));
    header.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });
  }

  /* ---------- Pied de page ---------- */
  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const c = SITE.contact || {};
    const contacts = [
      c.email && `<a href="mailto:${esc(c.email)}">${icon("mail")}${esc(c.email)}</a>`,
      c.linkedin && `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">${icon("linkedin")}LinkedIn</a>`,
      c.github && `<a href="${esc(c.github)}" target="_blank" rel="noopener">${icon("github")}GitHub</a>`,
    ].filter(Boolean);

    const entreprise = SITE.entreprise || {};
    const orgLine = (org) => org.url
      ? `<a href="${esc(org.url)}" target="_blank" rel="noopener">${esc(org.nom)}</a>`
      : `<span>${esc(org.nom)}</span>`;

    footer.innerHTML = `
      <div class="container footer-grid">
        <div>
          <p class="footer-name">${esc(SITE.nom)}</p>
          <p class="muted">${esc(SITE.formation)} · ${esc(SITE.promo)}</p>
          ${contacts.length ? `<div class="footer-contacts">${contacts.join("")}</div>` : ""}
        </div>
        <div>
          <p class="footer-title">Navigation</p>
          <ul class="footer-links footer-links-cols">
            ${NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <p class="footer-title">Parcours</p>
          <ul class="footer-links">
            ${entreprise.nom ? `<li><span class="muted">Alternance :</span> ${orgLine(entreprise)}</li>` : ""}
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">© ${new Date().getFullYear()} ${esc(SITE.nom)} · Portfolio ${esc(SITE.formation)}</div>`;
  }

  /* ---------- Identité (accueil) ---------- */
  function orgLink(org) {
    if (!org || !org.nom) return "";
    return org.url
      ? `<a href="${esc(org.url)}" target="_blank" rel="noopener" title="Visiter ${esc(hostOf(org.url))}">${esc(org.nom)}</a>`
      : esc(org.nom);
  }

  function renderIdentity() {
    document.querySelectorAll("[data-draft]").forEach((el) => { el.hidden = !SITE.enRedaction; });

    const facts = document.querySelector("[data-facts]");
    if (facts) {
      const entreprise = SITE.entreprise || {};
      facts.innerHTML = [
        ["Formation", esc(SITE.formation)],
        [entreprise.role || "Alternance", orgLink(entreprise)],
        ["Promotion", esc(SITE.promo)],
      ]
        .filter(([, value]) => value)
        .map(([label, value]) => `<div class="fact"><dt>${esc(label)}</dt><dd>${value}</dd></div>`)
        .join("");
    }
  }

  function renderQuickLinks() {
    const el = document.querySelector("[data-quicklinks]");
    if (!el) return;
    el.innerHTML = NAV.filter((n) => n.desc).map((n) => {
      const count = countDocs(n.id);
      const meta = count
        ? `${count} document${count > 1 ? "s" : ""} disponible${count > 1 ? "s" : ""}`
        : "Documents à venir";
      return `
        <a class="quick-card" href="${n.href}">
          <h3>${esc(n.label)}${icon("arrow")}</h3>
          <p>${esc(n.desc)}</p>
          <span class="quick-meta${count ? "" : " is-pending"}">${meta}</span>
        </a>`;
    }).join("");
  }

  /* ---------- Documents téléchargeables ---------- */
  function docCard(d) {
    const file = d.fichier || "";
    const ext = extOf(file);
    const pending = !file && !d.lien;
    const href = file ? esc(encodeURI(file)) : "";

    let badge;
    let kind;
    if (pending) { badge = icon("clock"); kind = "none"; }
    else if (file) { badge = esc((ext || "fichier").toUpperCase()); kind = ext || "file"; }
    else { badge = icon("external"); kind = "link"; }

    const typeLabel = pending ? "À venir" : file ? (FILE_TYPES[ext] || "Fichier") : "Lien externe";

    const actions = [];
    if (file && VIEWABLE.includes(ext)) {
      actions.push(`<a class="btn btn-ghost btn-sm" href="${href}" target="_blank" rel="noopener">${icon("eye")}Ouvrir</a>`);
    }
    if (file) {
      actions.push(`<a class="btn btn-primary btn-sm" href="${href}" download="${esc(fileName(file))}">${icon("download")}Télécharger</a>`);
    }
    if (d.lien) {
      actions.push(`<a class="btn btn-ghost btn-sm" href="${esc(d.lien)}" target="_blank" rel="noopener">${icon("external")}Voir le lien</a>`);
    }

    const tags = (d.tags || []).length
      ? `<div class="tags">${d.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`
      : "";

    return `
      <article class="doc-card${pending ? " is-pending" : ""}"${file ? ` data-file="${href}"` : ""}>
        <div class="doc-head">
          <span class="doc-type doc-type-${esc(kind)}">${badge}</span>
          <div>
            <h4 class="doc-title">${esc(d.titre)}</h4>
            <p class="doc-meta"><span>${esc(typeLabel)}</span><span>${d.pages ? `${esc(d.pages)} pages` : ""}</span><span>${esc(d.date || "")}</span><span data-size></span></p>
          </div>
        </div>
        ${d.description ? `<p class="doc-desc">${esc(d.description)}</p>` : ""}
        ${tags}
        <div class="doc-actions">
          ${pending ? `<span class="pending-chip">${icon("clock")}Bientôt disponible</span>` : actions.join("")}
        </div>
      </article>`;
  }

  function renderDocs() {
    document.querySelectorAll("[data-docs]").forEach((el) => {
      const groups = DOCUMENTS[el.dataset.docs] || [];
      el.innerHTML = groups.length
        ? groups.map((g) => `
            <div class="doc-group">
              ${g.groupe ? `<h3 class="doc-group-title">${esc(g.groupe)}</h3>` : ""}
              ${g.description ? `<p class="doc-group-desc">${esc(g.description)}</p>` : ""}
              ${(g.items || []).length
                ? `<div class="doc-grid">${g.items.map(docCard).join("")}</div>`
                : `<p class="empty">Aucun document pour le moment.</p>`}
            </div>`).join("")
        : `<p class="empty">Aucun document pour le moment.</p>`;
      checkFiles(el);
    });
  }

  // Accueil : documents marqués « une: true » dans la configuration.
  function renderFeatured() {
    const el = document.querySelector("[data-featured]");
    if (!el) return;
    const featured = new Set();
    Object.values(DOCUMENTS).forEach((groups) => groups.forEach((g) => (g.items || []).forEach((d) => {
      if (d.une) featured.add(d);
    })));
    const section = el.closest(".section");
    if (!featured.size) { if (section) section.hidden = true; return; }
    el.innerHTML = [...featured].map(docCard).join("");
    checkFiles(el);
  }

  // Une fois le site en ligne : affiche la taille des fichiers et signale ceux qui sont introuvables.
  function checkFiles(root) {
    if (!/^https?:$/.test(location.protocol) || !window.fetch) return;
    root.querySelectorAll(".doc-card[data-file]").forEach((card) => {
      const sizeEl = card.querySelector("[data-size]");
      fetch(card.dataset.file, { method: "HEAD", cache: "no-store" })
        .then((res) => {
          if (!res.ok) {
            card.classList.add("is-missing");
            sizeEl.textContent = "Fichier introuvable";
            return;
          }
          const len = Number(res.headers.get("content-length"));
          if (len) sizeEl.textContent = formatSize(len);
        })
        .catch(() => {});
    });
  }

  /* ---------- CV FR / EN ---------- */
  function renderCV() {
    const el = document.querySelector("[data-cv]");
    if (!el) return;

    const cv = SITE.cv || {};
    const langs = [
      { key: "fr", code: "FR", label: "Français", empty: "en français" },
      { key: "en", code: "EN", label: "English", empty: "en anglais" },
    ];

    el.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">Mon Curriculum Vitae</h2>
        <div class="segmented" role="tablist" aria-label="Langue du CV">
          ${langs.map((l, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-lang="${l.key}"><span class="lang-code">${l.code}</span>${l.label}</button>`).join("")}
        </div>
      </div>
      <div class="card cv-card" role="tabpanel" data-cv-panel></div>`;

    const panel = el.querySelector("[data-cv-panel]");
    const buttons = el.querySelectorAll("[data-lang]");

    function show(key) {
      buttons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lang === key)));
      const lang = langs.find((l) => l.key === key);
      const file = cv[key];
      if (!file) {
        panel.innerHTML = `
          <div class="cv-empty">
            ${icon("file")}
            <p><strong>CV ${lang.empty} bientôt disponible</strong><br>Il sera consultable et téléchargeable ici.</p>
          </div>`;
        return;
      }
      const href = esc(encodeURI(file));
      panel.innerHTML = `
        <div class="cv-toolbar">
          <span class="cv-name">${icon("file")}${esc(fileName(file))}</span>
          <div class="cv-actions">
            <a class="btn btn-ghost btn-sm" href="${href}" target="_blank" rel="noopener">${icon("eye")}Ouvrir</a>
            <a class="btn btn-primary btn-sm" href="${href}" download="${esc(fileName(file))}">${icon("download")}Télécharger</a>
          </div>
        </div>
        <iframe class="cv-frame" src="${href}#view=FitH" title="CV ${esc(lang.empty)}" loading="lazy"></iframe>`;
    }

    buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.lang)));
    show("fr");
  }

  renderHeader();
  renderFooter();
  renderIdentity();
  renderQuickLinks();
  renderFeatured();
  renderDocs();
  renderCV();
})();
