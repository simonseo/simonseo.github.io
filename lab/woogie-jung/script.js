(() => {
  "use strict";

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Appearance Controls (Text Size, Width, Color Theme)
     ------------------------------------------------------------------------ */
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(mode) {
    if (mode === "auto") {
      root.setAttribute("data-theme", mediaDark.matches ? "dark" : "light");
    } else {
      root.setAttribute("data-theme", mode);
    }
  }

  document.querySelectorAll('input[name="text-size"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      root.setAttribute("data-text-size", e.target.value);
    });
  });

  document.querySelectorAll('input[name="page-width"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      root.setAttribute("data-width", e.target.value);
    });
  });

  let selectedColorMode = "light";
  document.querySelectorAll('input[name="color-theme"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      selectedColorMode = e.target.value;
      applyTheme(selectedColorMode);
    });
  });

  mediaDark.addEventListener("change", () => {
    if (selectedColorMode === "auto") applyTheme("auto");
  });

  /* ------------------------------------------------------------------------
     2. Sidebar Pin / Hide Toggles (TOC & Appearance)
     ------------------------------------------------------------------------ */
  const grid = document.querySelector(".mw-page-container-inner");
  const tocSidebar = document.getElementById("toc-sidebar");
  const tocHideBtn = document.getElementById("toc-hide-btn");
  const tocRestoreBtn = document.getElementById("toc-restore-btn");

  const appearanceSidebar = document.getElementById("appearance-sidebar");
  const appearanceHideBtn = document.getElementById("appearance-hide-btn");
  const appearanceRestoreBtn = document.getElementById("appearance-restore-btn");

  tocHideBtn?.addEventListener("click", () => {
    if (window.innerWidth <= 860) {
      tocSidebar.classList.remove("mobile-open");
      return;
    }
    tocSidebar.hidden = true;
    tocRestoreBtn.hidden = false;
    grid.classList.add("toc-hidden");
  });

  tocRestoreBtn?.addEventListener("click", () => {
    if (window.innerWidth <= 860) {
      tocSidebar.hidden = false;
      tocSidebar.classList.toggle("mobile-open");
      return;
    }
    tocSidebar.hidden = false;
    tocRestoreBtn.hidden = true;
    grid.classList.remove("toc-hidden");
  });

  document.querySelectorAll(".vector-toc-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        tocSidebar.classList.remove("mobile-open");
      }
    });
  });

  appearanceHideBtn?.addEventListener("click", () => {
    appearanceSidebar.hidden = true;
    appearanceRestoreBtn.hidden = false;
    grid.classList.add("appearance-hidden");
  });

  appearanceRestoreBtn?.addEventListener("click", () => {
    appearanceSidebar.hidden = false;
    appearanceRestoreBtn.hidden = true;
    grid.classList.remove("appearance-hidden");
  });

  /* ------------------------------------------------------------------------
     3. Header Dropdowns (Main Menu & Languages)
     ------------------------------------------------------------------------ */
  const mainMenuBtn = document.getElementById("main-menu-btn");
  const mainMenuDropdown = document.getElementById("main-menu-dropdown");
  const langBtn = document.getElementById("lang-btn");
  const langDropdown = document.getElementById("lang-dropdown");

  function toggleDropdown(btn, menu) {
    const isHidden = menu.hidden;
    mainMenuDropdown.hidden = true;
    langDropdown.hidden = true;
    mainMenuBtn.setAttribute("aria-expanded", "false");
    langBtn.setAttribute("aria-expanded", "false");
    if (isHidden) {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }
  }

  mainMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDropdown(mainMenuBtn, mainMenuDropdown);
  });

  langBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDropdown(langBtn, langDropdown);
  });

  document.addEventListener("click", (e) => {
    if (!mainMenuDropdown.contains(e.target) && e.target !== mainMenuBtn) {
      mainMenuDropdown.hidden = true;
      mainMenuBtn.setAttribute("aria-expanded", "false");
    }
    if (!langDropdown.contains(e.target) && e.target !== langBtn) {
      langDropdown.hidden = true;
      langBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------------------
     4. Namespace & View Tabs (Article, Talk, Read, View source, View history)
     ------------------------------------------------------------------------ */
  const panels = document.querySelectorAll("[data-panel]");
  const allTabs = document.querySelectorAll(".vector-tab[data-view]");
  const headingSpan = document.querySelector(".mw-page-title-main");

  function switchView(viewName) {
    panels.forEach((p) => {
      p.hidden = p.dataset.panel !== viewName;
    });

    allTabs.forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (viewName === "talk") {
      headingSpan.textContent = "Talk:Woogie Jung";
    } else if (viewName === "source") {
      headingSpan.textContent = "View source for Woogie Jung";
    } else if (viewName === "history") {
      headingSpan.textContent = "Woogie Jung: Revision history";
    } else {
      headingSpan.textContent = "Woogie Jung";
    }
  }

  allTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  document.querySelectorAll(".section-edit-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("source");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     5. Table of Contents Scroll-Spy
     ------------------------------------------------------------------------ */
  const tocItems = document.querySelectorAll(".vector-toc-item");
  const sectionIds = [
    "Early_life_and_education",
    "Career",
    "Stage_acting",
    "Film_and_voice",
    "Directing_and_dramaturgy",
    "Credits",
    "Stage",
    "Film_and_voice_credits",
    "Reception",
    "References",
    "External_links",
  ];
  const sectionEls = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveToc(id) {
    tocItems.forEach((item) => {
      const link = item.querySelector(".vector-toc-link");
      item.classList.toggle("active", link?.dataset.section === id);
    });
  }

  function onScrollSpy() {
    if (window.scrollY < 140) {
      setActiveToc("top");
      return;
    }
    let current = "top";
    for (const el of sectionEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 130) {
        current = el.id;
      }
    }
    setActiveToc(current);
  }

  window.addEventListener("scroll", onScrollSpy, { passive: true });
  onScrollSpy();

  /* ------------------------------------------------------------------------
     6. Reference Preview Tooltips & Target Highlighting
     ------------------------------------------------------------------------ */
  const refTooltip = document.getElementById("ref-tooltip");
  const refTooltipBody = document.getElementById("ref-tooltip-body");
  let hideTooltipTimer = null;

  function showRefTooltip(anchorEl, noteId) {
    const noteEl = document.getElementById(noteId);
    if (!noteEl) return;
    const textEl = noteEl.querySelector(".reference-text");
    if (!textEl) return;

    clearTimeout(hideTooltipTimer);
    refTooltipBody.innerHTML = textEl.innerHTML;
    refTooltip.hidden = false;

    const rect = anchorEl.getBoundingClientRect();
    const tooltipRect = refTooltip.getBoundingClientRect();

    let top = rect.top - tooltipRect.height - 8;
    if (top < 12) top = rect.bottom + 8;

    let left = rect.left - tooltipRect.width / 2 + rect.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - tooltipRect.width - 12));

    refTooltip.style.top = `${top}px`;
    refTooltip.style.left = `${left}px`;
  }

  function scheduleHideTooltip() {
    clearTimeout(hideTooltipTimer);
    hideTooltipTimer = setTimeout(() => {
      refTooltip.hidden = true;
    }, 220);
  }

  document.querySelectorAll("sup.reference a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("#cite_note-")) return;
    const noteId = href.slice(1);

    link.addEventListener("mouseenter", () => showRefTooltip(link, noteId));
    link.addEventListener("focus", () => showRefTooltip(link, noteId));
    link.addEventListener("mouseleave", scheduleHideTooltip);
    link.addEventListener("blur", scheduleHideTooltip);

    link.addEventListener("click", () => {
      document
        .querySelectorAll(".references li.citation-target")
        .forEach((li) => li.classList.remove("citation-target"));
      const target = document.getElementById(noteId);
      if (target) target.classList.add("citation-target");
      refTooltip.hidden = true;
    });
  });

  refTooltip.addEventListener("mouseenter", () => clearTimeout(hideTooltipTimer));
  refTooltip.addEventListener("mouseleave", scheduleHideTooltip);

  /* ------------------------------------------------------------------------
     7. Sortable Wikitable (MediaWiki jquery.tablesorter behavior)
     ------------------------------------------------------------------------ */
  const creditsTable = document.getElementById("credits-table");
  if (creditsTable) {
    const headers = creditsTable.querySelectorAll("th.sortable-header");
    const tbody = creditsTable.querySelector("tbody");

    headers.forEach((th, colIdx) => {
      th.addEventListener("click", () => {
        const type = th.dataset.sort || "string";
        const isAsc = !th.classList.contains("sort-asc");

        headers.forEach((h) => h.classList.remove("sort-asc", "sort-desc"));
        th.classList.add(isAsc ? "sort-asc" : "sort-desc");

        const rows = Array.from(tbody.querySelectorAll("tr"));
        rows.sort((a, b) => {
          const valA = a.children[colIdx].textContent.trim();
          const valB = b.children[colIdx].textContent.trim();
          if (type === "number") {
            return isAsc
              ? Number(valA) - Number(valB)
              : Number(valB) - Number(valA);
          }
          return isAsc
            ? valA.localeCompare(valB, "en")
            : valB.localeCompare(valA, "en");
        });

        rows.forEach((r) => tbody.appendChild(r));
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Search Box (In-Page Sections + Real Wikipedia Search)
     ------------------------------------------------------------------------ */
  const headerEl = document.querySelector(".vector-header");
  const mobileSearchBtn = document.getElementById("mobile-search-btn");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const suggestionsBox = document.getElementById("search-suggestions");

  mobileSearchBtn?.addEventListener("click", () => {
    const isOpen = headerEl.classList.toggle("search-open");
    mobileSearchBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      searchInput.focus();
    } else {
      suggestionsBox.hidden = true;
    }
  });

  const localIndex = [
    { title: "Woogie Jung", sub: "Current article", href: "#top", local: true },
    { title: "Early life and education", sub: "Section in Woogie Jung", href: "#Early_life_and_education", local: true },
    { title: "Stage acting", sub: "Section in Woogie Jung", href: "#Stage_acting", local: true },
    { title: "Film and voice", sub: "Section in Woogie Jung", href: "#Film_and_voice", local: true },
    { title: "Directing and dramaturgy", sub: "Section in Woogie Jung", href: "#Directing_and_dramaturgy", local: true },
    { title: "Credits", sub: "Stage, film, and voice tables in Woogie Jung", href: "#Credits", local: true },
    { title: "Reception", sub: "Reviews in Woogie Jung", href: "#Reception", local: true },
    { title: "CheongShim International Academy", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/CheongShim_International_Academy", local: false },
    { title: "Williams College", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/Williams_College", local: false },
    { title: "East 15 Acting School", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/East_15_Acting_School", local: false },
    { title: "Reduced Shakespeare Company", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/Reduced_Shakespeare_Company", local: false },
    { title: "The Complete Works of William Shakespeare (Abridged)", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/The_Complete_Works_of_William_Shakespeare_(Abridged)", local: false },
    { title: "Camden Fringe", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/Camden_Fringe", local: false },
    { title: "Dream of the Red Chamber", sub: "Wikipedia article", href: "https://en.wikipedia.org/wiki/Dream_of_the_Red_Chamber", local: false },
  ];

  function renderSuggestions(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      suggestionsBox.hidden = true;
      suggestionsBox.innerHTML = "";
      return;
    }

    const matches = localIndex.filter((item) =>
      item.title.toLowerCase().includes(q)
    );

    const wikiSearchUrl = `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query.trim())}`;

    let html = matches
      .slice(0, 5)
      .map(
        (m) =>
          `<a class="search-suggestion-item" href="${m.href}" ${
            m.local ? "" : 'target="_blank" rel="noopener noreferrer"'
          }><strong>${m.title}</strong><span class="search-suggestion-sub">${m.sub}</span></a>`
      )
      .join("");

    html += `<a class="search-suggestion-item" href="${wikiSearchUrl}" target="_blank" rel="noopener noreferrer">Search Wikipedia for <strong>"${query.trim().replace(/"/g, "&quot;")}"</strong></a>`;

    suggestionsBox.innerHTML = html;
    suggestionsBox.hidden = false;

    suggestionsBox.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => {
        switchView("article");
        suggestionsBox.hidden = true;
      });
    });
  }

  searchInput?.addEventListener("input", (e) => renderSuggestions(e.target.value));
  searchInput?.addEventListener("focus", (e) => renderSuggestions(e.target.value));

  document.addEventListener("click", (e) => {
    if (!searchForm.contains(e.target)) {
      suggestionsBox.hidden = true;
    }
  });

  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) return;
    window.open(
      `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`,
      "_blank",
      "noopener,noreferrer"
    );
    suggestionsBox.hidden = true;
  });

  /* ------------------------------------------------------------------------
     9. Wikipedia Page Previews (live REST summary + thumbnail on hover)
     ------------------------------------------------------------------------ */
  const wikiPreview = document.getElementById("wiki-preview");
  const supportsHover = window.matchMedia("(hover: hover)").matches;

  if (wikiPreview && supportsHover) {
    const summaryCache = new Map();
    const ignoredNamespaces = /^(Category|Help|Wikipedia|Portal|Special|File|Talk):/i;
    let openTimer = null;
    let closeTimer = null;
    let activeLink = null;

    function getWikiTitle(href) {
      try {
        const u = new URL(href);
        if (u.hostname !== "en.wikipedia.org" || !u.pathname.startsWith("/wiki/")) {
          return null;
        }
        const raw = decodeURIComponent(u.pathname.slice("/wiki/".length));
        if (!raw || ignoredNamespaces.test(raw)) return null;
        return raw;
      } catch {
        return null;
      }
    }

    async function fetchSummary(title) {
      if (summaryCache.has(title)) return summaryCache.get(title);
      const promise = fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
      )
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);
      summaryCache.set(title, promise);
      return promise;
    }

    function positionPreview(anchorEl) {
      const rect = anchorEl.getBoundingClientRect();
      const cardRect = wikiPreview.getBoundingClientRect();
      const gap = 10;

      let top = rect.top - cardRect.height - gap;
      if (top < 12) top = rect.bottom + gap;
      if (top + cardRect.height > window.innerHeight - 12) {
        top = Math.max(12, window.innerHeight - cardRect.height - 12);
      }

      let left = rect.left + rect.width / 2 - cardRect.width / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - cardRect.width - 12));

      wikiPreview.style.top = `${top}px`;
      wikiPreview.style.left = `${left}px`;
    }

    function renderPreview(data, anchorEl) {
      if (!data || !data.extract) return;

      wikiPreview.innerHTML = "";
      const hasThumb = Boolean(data.thumbnail && data.thumbnail.source);
      wikiPreview.classList.toggle("has-thumb", hasThumb);

      const textCol = document.createElement("div");
      textCol.className = "wiki-preview-text";

      const p = document.createElement("p");
      p.className = "wiki-preview-extract";
      p.textContent = data.extract;
      textCol.appendChild(p);

      const meta = document.createElement("div");
      meta.className = "wiki-preview-meta";
      meta.textContent = "Wikipedia";
      textCol.appendChild(meta);

      wikiPreview.appendChild(textCol);

      if (hasThumb) {
        const thumbCol = document.createElement("div");
        thumbCol.className = "wiki-preview-thumb";
        const img = document.createElement("img");
        img.src = data.thumbnail.source;
        img.alt = data.title || "";
        thumbCol.appendChild(img);
        wikiPreview.appendChild(thumbCol);
      }

      wikiPreview.hidden = false;
      positionPreview(anchorEl);
    }

    function scheduleClose() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        wikiPreview.hidden = true;
        activeLink = null;
      }, 180);
    }

    document
      .querySelectorAll('#bodyContent a[href^="https://en.wikipedia.org/wiki/"]')
      .forEach((link) => {
        const title = getWikiTitle(link.href);
        if (!title) return;

        link.addEventListener("mouseenter", () => {
          clearTimeout(closeTimer);
          clearTimeout(openTimer);
          activeLink = link;
          openTimer = setTimeout(async () => {
            const data = await fetchSummary(title);
            if (activeLink === link && data) {
              renderPreview(data, link);
            }
          }, 280);
        });

        link.addEventListener("mouseleave", scheduleClose);
      });

    wikiPreview.addEventListener("mouseenter", () => clearTimeout(closeTimer));
    wikiPreview.addEventListener("mouseleave", scheduleClose);
    window.addEventListener(
      "scroll",
      () => {
        if (!wikiPreview.hidden) wikiPreview.hidden = true;
      },
      { passive: true }
    );
  }
})();
