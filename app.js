/**
 * ============================================================================
 *  ANURAG SINGH — PORTFOLIO RENDERER & INTERACTION ENGINE
 *  Reads all content from window.PORTFOLIO_DATA (data/portfolio-data.js)
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA not found. Check data/portfolio-data.js.");
    return;
  }

  // --------------------------------------------------------------------------
  // Crisp inline SVG icon library (zero external icon font dependency)
  // --------------------------------------------------------------------------
  const ICONS = {
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    externalLink:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    wrench:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    graduation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    briefcase:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    terminal:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    zap:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || ICONS.code;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  // --------------------------------------------------------------------------
  // Toast helper
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    toast.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.setAttribute("aria-hidden", "true");
    }, 2800);
  }

  // --------------------------------------------------------------------------
  // Populate Static Chrome & Hero
  // --------------------------------------------------------------------------
  function renderHeroAndChrome() {
    const p = DATA.personal;
    document.getElementById("nav-brand-mark").textContent = p.brandMark;
    document.getElementById("nav-brand-name").innerHTML =
      `${escapeHtml(p.firstName)}<span class="accent-dot">.</span>`;

    document.getElementById("hero-status-text").textContent = p.statusBadge;
    document.getElementById("hero-name").innerHTML =
      `${escapeHtml(p.firstName)} <span class="gradient-text">${escapeHtml(p.lastName)}</span>`;
    document.getElementById("hero-headline").innerHTML =
      `${escapeHtml(p.headlinePrefix)} <span class="gradient-text-soft">${escapeHtml(p.headlineHighlight)}</span> ${escapeHtml(p.headlineSuffix)}`;
    document.getElementById("hero-intro").textContent = p.intro;

    // Icons
    document.getElementById("hero-explore-icon").innerHTML = icon("arrowRight");
    document.getElementById("hero-resume-icon").innerHTML = icon("download");
    document.getElementById("contact-submit-icon").innerHTML = icon("send");
    document.getElementById("back-to-top-arrow").innerHTML = icon("arrowUp");
    document.querySelector(".theme-icon-sun").innerHTML = icon("sun");
    document.querySelector(".theme-icon-moon").innerHTML = icon("moon");

    // Resume download links
    ["nav-resume-btn", "mobile-resume-btn", "hero-resume-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.href = p.resumePath;
        el.setAttribute("download", p.resumeDownloadName);
      }
    });

    // Photos
    const heroPhoto = document.getElementById("hero-photo");
    heroPhoto.src = p.heroPhoto;
    heroPhoto.alt = p.heroPhotoAlt;

    const aboutPhoto = document.getElementById("about-photo");
    aboutPhoto.src = p.aboutPhoto;
    aboutPhoto.alt = p.aboutPhotoAlt;
    document.getElementById("about-photo-caption").textContent = p.aboutPhotoCaption;

    // Floating badges around hero portrait
    const badgesEl = document.getElementById("portrait-badges");
    badgesEl.innerHTML = (p.portraitBadges || [])
      .map(
        (b) => `
        <div class="float-badge pos-${escapeHtml(b.position)}">
          <span class="float-badge-icon" aria-hidden="true">${icon(b.icon)}</span>
          <span class="float-badge-meta">
            <span class="float-badge-label">${escapeHtml(b.label)}</span>
            <span class="float-badge-value">${escapeHtml(b.value)}</span>
          </span>
        </div>`
      )
      .join("");

    // Hero socials
    document.getElementById("hero-socials").innerHTML = DATA.socials
      .map((s) => {
        const ext = isExternal(s.url) ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${escapeHtml(s.url)}" class="social-pill" ${ext} aria-label="${escapeHtml(s.label)}">
            ${icon(s.icon)}
            <span>${escapeHtml(s.label)}</span>
          </a>`;
      })
      .join("");

    // Visible direct contact details (email + phone) in Hero
    const heroContactEl = document.getElementById("hero-contact-inline");
    if (heroContactEl) {
      const telHref = `tel:${p.phone.replace(/\s+/g, "")}`;
      heroContactEl.innerHTML = `
        <a href="mailto:${escapeHtml(p.email)}" class="hero-contact-link" aria-label="Email ${escapeHtml(p.email)}">
          ${icon("mail")}
          <span>${escapeHtml(p.email)}</span>
        </a>
        <span class="hero-contact-sep" aria-hidden="true">•</span>
        <a href="${escapeHtml(telHref)}" class="hero-contact-link" aria-label="Call ${escapeHtml(p.phone)}">
          ${icon("phone")}
          <span>${escapeHtml(p.phone)}</span>
        </a>`;
    }

    // Hero stats strip
    document.getElementById("hero-stats").innerHTML = DATA.stats
      .map((st, idx) => {
        const isNumeric = !st.displayValue;
        const initialText = isNumeric
          ? `${st.prefix || ""}0${st.suffix || ""}`
          : `${st.prefix || ""}${st.displayValue}`;
        return `
          <div class="stat-card spotlight-card" data-stat-index="${idx}">
            <div
              class="stat-value"
              ${isNumeric ? `data-count="${st.value}" data-decimals="${st.decimals || 0}" data-prefix="${escapeHtml(st.prefix || "")}" data-suffix="${escapeHtml(st.suffix || "")}"` : ""}
            >${escapeHtml(initialText)}</div>
            <div class="stat-label">${escapeHtml(st.label)}</div>
            <div class="stat-detail">${escapeHtml(st.detail)}</div>
          </div>`;
      })
      .join("");

    // Footer
    document.getElementById("footer-brand-mark").textContent = p.brandMark;
    document.getElementById("footer-name").textContent = p.fullName;
    document.getElementById("footer-year").textContent = new Date().getFullYear();
    const footerContactEl = document.getElementById("footer-contact");
    if (footerContactEl) {
      const telHref = `tel:${p.phone.replace(/\s+/g, "")}`;
      footerContactEl.innerHTML = `
        <a href="mailto:${escapeHtml(p.email)}" class="footer-contact-link">${icon("mail")}<span>${escapeHtml(p.email)}</span></a>
        <a href="${escapeHtml(telHref)}" class="footer-contact-link">${icon("phone")}<span>${escapeHtml(p.phone)}</span></a>`;
    }
    document.getElementById("footer-socials").innerHTML = DATA.socials
      .map((s) => {
        const ext = isExternal(s.url) ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${escapeHtml(s.url)}" class="footer-icon-link" ${ext} aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}">
            ${icon(s.icon)}
          </a>`;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render About Me
  // --------------------------------------------------------------------------
  function renderAbout() {
    const a = DATA.about;
    document.getElementById("about-eyebrow").textContent = a.eyebrow;
    document.getElementById("about-title").textContent = a.title;
    document.getElementById("about-paragraphs").innerHTML = a.paragraphs
      .map((txt) => `<p>${escapeHtml(txt)}</p>`)
      .join("");

    document.getElementById("about-highlights").innerHTML = a.highlights
      .map(
        (h) => `
        <div class="highlight-item">
          <span class="highlight-icon" aria-hidden="true">${icon(h.icon)}</span>
          <div>
            <span class="highlight-label">${escapeHtml(h.label)}</span>
            <span class="highlight-value">${escapeHtml(h.value)}</span>
          </div>
        </div>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render Skills with Category Filter Tabs
  // --------------------------------------------------------------------------
  function renderSkills(activeFilter = "all") {
    const filterBar = document.getElementById("skills-filter-bar");
    const grid = document.getElementById("skills-grid");

    const tabs = [
      { id: "all", label: "All Categories" },
      ...DATA.skillCategories.map((c) => ({ id: c.id, label: c.shortLabel || c.title }))
    ];

    filterBar.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="filter-btn ${t.id === activeFilter ? "active" : ""}"
          role="tab"
          aria-selected="${t.id === activeFilter}"
          data-filter="${escapeHtml(t.id)}"
        >${escapeHtml(t.label)}</button>`
      )
      .join("");

    const filtered =
      activeFilter === "all"
        ? DATA.skillCategories
        : DATA.skillCategories.filter((c) => c.id === activeFilter);

    grid.innerHTML = filtered
      .map(
        (cat, idx) => `
        <article class="glass-card spotlight-card skill-card reveal is-visible" style="--delay: ${idx * 60}ms">
          <div class="skill-card-head">
            <span class="skill-icon-box" aria-hidden="true">${icon(cat.icon)}</span>
            <h3 class="skill-card-title">${escapeHtml(cat.title)}</h3>
          </div>
          <p class="skill-card-desc">${escapeHtml(cat.description)}</p>
          <div class="skill-chips">
            ${cat.skills
              .map(
                (s) => `
                <span class="skill-chip">
                  <span>${escapeHtml(s.name)}</span>
                  ${s.tag ? `<span class="skill-chip-tag">${escapeHtml(s.tag)}</span>` : ""}
                </span>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderSkills(btn.dataset.filter);
        bindSpotlightCards();
      });
    });
  }

  // --------------------------------------------------------------------------
  // Render Projects Showcase + Interactive Modal
  // --------------------------------------------------------------------------
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = DATA.projects
      .map((proj, idx) => {
        const liveBtn = proj.liveDemoUrl
          ? `<a href="${escapeHtml(proj.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary stop-modal">
               <span class="btn-icon">${icon("externalLink")}</span>
               <span>Live Demo</span>
             </a>`
          : "";

        return `
          <article class="glass-card spotlight-card project-card reveal" style="--delay: ${idx * 100}ms" data-project-id="${escapeHtml(proj.id)}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(proj.title)}">
            <div class="project-media">
              <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.imageAlt)}" loading="lazy" />
              <span class="project-category-badge">${escapeHtml(proj.category)}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-summary">${escapeHtml(proj.summary)}</p>
              <div class="project-tech">
                ${proj.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-actions">
                ${
                  proj.githubUrl
                    ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline stop-modal">
                         <span class="btn-icon">${icon("github")}</span>
                         <span>GitHub</span>
                       </a>`
                    : ""
                }
                ${liveBtn}
                <button type="button" class="project-details-link" data-open-modal="${escapeHtml(proj.id)}">
                  <span>Details</span>
                  ${icon("arrowRight")}
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".stop-modal").forEach((el) => {
      el.addEventListener("click", (e) => e.stopPropagation());
    });

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      });
    });

    grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectModal(btn.dataset.openModal);
      });
    });
  }

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;

    const modal = document.getElementById("project-modal");
    const body = document.getElementById("modal-body");
    lastFocusedEl = document.activeElement;

    const liveBtn = proj.liveDemoUrl
      ? `<a href="${escapeHtml(proj.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
           <span class="btn-icon">${icon("externalLink")}</span>
           <span>Open Live Demo</span>
         </a>`
      : "";

    body.innerHTML = `
      <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.imageAlt)}" class="modal-hero-img" />
      <div class="modal-content">
        <span class="eyebrow">${escapeHtml(proj.category)}</span>
        <h2 class="modal-title" id="modal-title">${escapeHtml(proj.title)}</h2>
        <p class="modal-summary">${escapeHtml(proj.summary)}</p>

        <div class="project-tech">
          ${proj.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
        </div>

        <h3 class="modal-section-heading">Key Implementation Highlights</h3>
        <ul class="modal-highlights">
          ${(proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>

        ${proj.outcome ? `<div class="modal-outcome"><strong>Impact:</strong> ${escapeHtml(proj.outcome)}</div>` : ""}

        <div class="modal-actions">
          ${
            proj.githubUrl
              ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                   <span class="btn-icon">${icon("github")}</span>
                   <span>View Source on GitHub</span>
                 </a>`
              : ""
          }
          ${liveBtn}
        </div>
      </div>`;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("modal-close").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function setupModalEvents() {
    const modal = document.getElementById("project-modal");
    document.getElementById("modal-close").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  // --------------------------------------------------------------------------
  // Render Education & Certification Timeline
  // --------------------------------------------------------------------------
  function renderTimeline(activeFilter = "all") {
    const filterBar = document.getElementById("timeline-filter-bar");
    const list = document.getElementById("timeline-list");

    const typesPresent = Array.from(new Set(DATA.timeline.map((item) => item.type)));
    const labelMap = {
      education: "Education",
      certification: "Certifications",
      experience: "Experience"
    };

    const tabs = [
      { id: "all", label: "All Milestones" },
      ...typesPresent.map((type) => ({ id: type, label: labelMap[type] || type }))
    ];

    filterBar.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="filter-btn ${t.id === activeFilter ? "active" : ""}"
          role="tab"
          aria-selected="${t.id === activeFilter}"
          data-filter="${escapeHtml(t.id)}"
        >${escapeHtml(t.label)}</button>`
      )
      .join("");

    const filtered =
      activeFilter === "all"
        ? DATA.timeline
        : DATA.timeline.filter((item) => item.type === activeFilter);

    list.innerHTML = filtered
      .map(
        (item, idx) => `
        <div class="timeline-item type-${escapeHtml(item.type)} reveal is-visible" style="--delay: ${idx * 70}ms">
          <span class="timeline-dot" aria-hidden="true"></span>
          <article class="glass-card spotlight-card timeline-card">
            <div class="timeline-meta">
              <span class="timeline-type-badge">${escapeHtml(labelMap[item.type] || item.type)}</span>
              <span class="timeline-period">${escapeHtml(item.period)}</span>
              ${item.scoreBadge ? `<span class="timeline-score">${escapeHtml(item.scoreBadge)}</span>` : ""}
            </div>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <p class="timeline-org">${escapeHtml(item.organization)}</p>
            <p class="timeline-desc">${escapeHtml(item.description)}</p>
          </article>
        </div>`
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderTimeline(btn.dataset.filter);
        bindSpotlightCards();
      });
    });
  }

  // --------------------------------------------------------------------------
  // Render Achievements & Certifications
  // --------------------------------------------------------------------------
  function renderRecognition() {
    document.getElementById("certifications-container").innerHTML = DATA.certifications
      .map(
        (c) => `
        <article class="glass-card spotlight-card cert-card reveal">
          <div class="cert-top">
            <span class="cert-badge-icon" aria-hidden="true">${icon("award")}</span>
            ${c.code ? `<span class="cert-code-pill">${escapeHtml(c.code)}</span>` : ""}
          </div>
          <p class="cert-issuer">${escapeHtml(c.issuer)} Certification</p>
          <h3 class="cert-title">${escapeHtml(c.title)}</h3>
          ${c.environment ? `<p class="cert-env">${escapeHtml(c.environment)}</p>` : ""}
          <p class="cert-desc">${escapeHtml(c.description)}</p>
          <div class="cert-topics">
            ${(c.topics || []).map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          ${c.summaryMention ? `<p class="cert-summary-note">${escapeHtml(c.summaryMention)}</p>` : ""}
        </article>`
      )
      .join("");

    document.getElementById("achievements-container").innerHTML = DATA.achievements
      .map(
        (a, idx) => `
        <article class="glass-card spotlight-card achievement-card reveal" style="--delay: ${idx * 90}ms">
          <div class="achievement-metric-wrap">
            <span class="achievement-icon" aria-hidden="true">${icon(a.icon)}</span>
            <span class="achievement-metric">${escapeHtml(a.metric)}</span>
          </div>
          <div>
            <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
            <p class="achievement-desc">${escapeHtml(a.description)}</p>
            <div class="platform-tags">
              ${(a.platforms || []).map((pl) => `<span class="platform-tag">${escapeHtml(pl)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render Contact Section & Working Form
  // --------------------------------------------------------------------------
  function renderContact() {
    const c = DATA.contact;
    const p = DATA.personal;
    document.getElementById("contact-eyebrow").textContent = c.eyebrow;
    document.getElementById("contact-heading").textContent = c.heading;
    document.getElementById("contact-subheading").textContent = c.subheading;
    document.getElementById("contact-response-note").textContent = c.responseNote || "";

    const linkedIn = DATA.socials.find((s) => s.icon === "linkedin");
    const github = DATA.socials.find((s) => s.icon === "github");

    const items = [
      { label: "Email", value: p.email, href: `mailto:${p.email}`, icon: "mail", copy: p.email },
      { label: "Phone", value: p.phone, href: `tel:${p.phone.replace(/\s+/g, "")}`, icon: "phone", copy: p.phone },
      ...(linkedIn
        ? [{ label: "LinkedIn", value: linkedIn.handle, href: linkedIn.url, icon: "linkedin" }]
        : []),
      ...(github
        ? [{ label: "GitHub", value: github.handle, href: github.url, icon: "github" }]
        : []),
      { label: "Location", value: p.location, href: "", icon: "mapPin" }
    ];

    document.getElementById("contact-cards").innerHTML = items
      .map((item) => {
        const inner = `
          <span class="contact-card-icon" aria-hidden="true">${icon(item.icon)}</span>
          <span class="contact-card-meta">
            <span class="contact-card-label">${escapeHtml(item.label)}</span>
            <span class="contact-card-value">${escapeHtml(item.value)}</span>
          </span>
          ${item.copy ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(item.copy)}" aria-label="Copy ${escapeHtml(item.label)}">Copy</button>` : ""}`;

        if (!item.href) {
          return `<div class="contact-link-card">${inner}</div>`;
        }
        const ext = isExternal(item.href) ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHtml(item.href)}" class="contact-link-card" ${ext}>${inner}</a>`;
      })
      .join("");

    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const text = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(() => showToast(`Copied ${text} to clipboard`))
            .catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      });
    });

    setupContactForm();
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${text} to clipboard`);
    } catch {
      showToast("Select and copy manually: " + text);
    }
    document.body.removeChild(temp);
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    const submitText = document.getElementById("contact-submit-text");

    const fields = {
      name: { el: document.getElementById("contact-name"), err: document.getElementById("error-name") },
      email: { el: document.getElementById("contact-email"), err: document.getElementById("error-email") },
      subject: { el: document.getElementById("contact-subject"), err: document.getElementById("error-subject") },
      message: { el: document.getElementById("contact-message"), err: document.getElementById("error-message") }
    };

    function setError(key, msg) {
      const f = fields[key];
      f.err.textContent = msg;
      f.el.closest(".form-group").classList.toggle("invalid", Boolean(msg));
    }

    function validate() {
      let valid = true;
      const nameVal = fields.name.el.value.trim();
      const emailVal = fields.email.el.value.trim();
      const subjectVal = fields.subject.el.value.trim();
      const messageVal = fields.message.el.value.trim();

      if (nameVal.length < 2) {
        setError("name", "Please enter your name.");
        valid = false;
      } else setError("name", "");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      } else setError("email", "");

      if (subjectVal.length < 3) {
        setError("subject", "Please add a brief subject.");
        valid = false;
      } else setError("subject", "");

      if (messageVal.length < 10) {
        setError("message", "Please write at least 10 characters.");
        valid = false;
      } else setError("message", "");

      return valid;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener("input", () => setError(key, ""));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      if (!validate()) return;

      const payload = {
        name: fields.name.el.value.trim(),
        email: fields.email.el.value.trim(),
        subject: fields.subject.el.value.trim(),
        message: fields.message.el.value.trim()
      };

      const endpoint = (DATA.contact.formEndpoint || "").trim();

      if (endpoint) {
        submitBtn.disabled = true;
        submitText.textContent = "Sending...";
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error("Request failed");
          status.textContent = "Message sent successfully! Thank you for reaching out.";
          status.classList.add("success");
          showToast("Message sent to Anurag!");
          form.reset();
        } catch {
          status.textContent =
            "Could not send directly right now. Opening your email client as a backup...";
          status.classList.add("error");
          openMailtoFallback(payload);
        } finally {
          submitBtn.disabled = false;
          submitText.textContent = "Send Message";
        }
      } else {
        openMailtoFallback(payload);
        status.textContent =
          "Opening your email client with your message ready to send to " + DATA.personal.email + ".";
        status.classList.add("success");
        showToast("Email draft opened!");
      }
    });
  }

  function openMailtoFallback(payload) {
    const body = `Hi ${DATA.personal.firstName},\n\n${payload.message}\n\n---\nFrom: ${payload.name}\nReply-To: ${payload.email}`;
    const mailtoUrl = `mailto:${encodeURIComponent(DATA.personal.email)}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }

  // --------------------------------------------------------------------------
  // Theme Toggle (Dark Default + Light Mode)
  // --------------------------------------------------------------------------
  function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#f8fafc" : "#07080d");
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch {}
    }

    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);

    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });
  }

  // --------------------------------------------------------------------------
  // Navigation, Mobile Drawer, Scroll Spy & Progress Ring
  // --------------------------------------------------------------------------
  function setupNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");
    const ringFill = document.getElementById("progress-ring-fill");
    const circumference = 2 * Math.PI * 21; // 131.95

    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");

    function closeDrawer() {
      menuBtn.setAttribute("aria-expanded", "false");
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }

    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Scroll-spy nav highlighting
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      header.classList.toggle("scrolled", scrollY > 18);
      progressBar.style.width = `${(pct * 100).toFixed(2)}%`;

      backToTop.classList.toggle("visible", scrollY > 360);
      ringFill.style.strokeDashoffset = String((circumference * (1 - pct)).toFixed(2));

      let currentId = "hero";
      for (const sec of sections) {
        if (scrollY + 180 >= sec.offsetTop) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  // --------------------------------------------------------------------------
  // Reveal Animations & Number Counter Animation
  // --------------------------------------------------------------------------
  function setupScrollReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      animateCounters();
      return;
    }

    // Immediately reveal anything already in (or above) the initial viewport
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add("is-visible");
        if (el.id === "hero-stats") animateCounters();
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "hero-stats") animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    elements.forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });
  }

  let countersRan = false;
  function animateCounters() {
    if (countersRan) return;
    countersRan = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";

      if (prefersReduced) {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 1250;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // --------------------------------------------------------------------------
  // Subtle Cursor Spotlight Hover Effect on Glass Cards
  // --------------------------------------------------------------------------
  function bindSpotlightCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "true";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  // --------------------------------------------------------------------------
  // Subtle Ambient Constellation Particles
  // --------------------------------------------------------------------------
  function setupParticles() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let particles = [];
    const COUNT = window.innerWidth < 768 ? 22 : 42;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function init() {
      resize();
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.6
      }));
    }

    function getRgb() {
      return getComputedStyle(document.documentElement)
        .getPropertyValue("--particle-rgb")
        .trim() || "120, 160, 255";
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      const rgb = getRgb();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 135) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize, { passive: true });
    init();
    frame();
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    renderHeroAndChrome();
    renderAbout();
    renderSkills();
    renderProjects();
    renderTimeline();
    renderRecognition();
    renderContact();
    setupModalEvents();
    setupThemeToggle();
    setupNavigationAndScroll();
    bindSpotlightCards();
    setupScrollReveals();
    setupParticles();
  });
})();
