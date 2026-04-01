/**
 * app.js — Routing, Navigation, Search, Sidebar & Section Collapse
 * Transformation Engine™ Guide
 */

(function () {
  'use strict';

  // ── Storage keys ────────────────────────────────────────────
  const STORAGE_SIDEBAR   = 'te-guide-sidebar-open';
  const STORAGE_SECTIONS  = 'te-guide-sections';

  // ── Section config ───────────────────────────────────────────
  // Lists all collapsible section label targets and their default (open = true)
  const SECTIONS = [
    { target: 'body-strategy', defaultOpen: true },
    { target: 'body-guides',   defaultOpen: true },
    { target: 'body-ref',      defaultOpen: true },
  ];

  // ── Page metadata ────────────────────────────────────────────
  const SECTION_LABELS = {
    strategy: 'Strategy',
    guide:    'Platform Guide',
    ref:      'Reference',
    home:     ''
  };

  const SECTION_BADGE_CLASS = {
    strategy: 'badge-strategy',
    guide:    'badge-guide',
    ref:      'badge-ref',
    home:     ''
  };

  function getPage(id) {
    return window.PAGES.find(p => p.id === id) || null;
  }

  // ── Render a page ────────────────────────────────────────────
  function renderPage(id) {
    const page = getPage(id);
    if (!page) { renderPage('home'); return; }

    const order  = window.PAGE_ORDER;
    const idx    = order.indexOf(id);
    const prevId = idx > 0 ? order[idx - 1] : null;
    const nextId = idx < order.length - 1 ? order[idx + 1] : null;
    const prevPage = prevId ? getPage(prevId) : null;
    const nextPage = nextId ? getPage(nextId) : null;

    // Breadcrumb
    let breadcrumb = '';
    if (page.id !== 'home') {
      const sectionName = page.section === 'strategy' ? 'Strategic Guides'
                        : page.section === 'guide'    ? 'Platform Guides'
                        : 'Reference';
      breadcrumb = `
        <div class="breadcrumb">
          <a href="#home">Home</a>
          <span class="sep">›</span>
          <span>${sectionName}</span>
          <span class="sep">›</span>
          <span>${page.title}</span>
        </div>
      `;
    }

    // Badge
    let badge = '';
    if (page.section && page.section !== 'home') {
      badge = `<div class="page-badge ${SECTION_BADGE_CLASS[page.section]}">${SECTION_LABELS[page.section]}</div>`;
    }

    // Header
    let header = '';
    if (page.id !== 'home') {
      header = `
        <div class="page-header">
          ${breadcrumb}
          ${badge}
          <h1 class="page-title">${page.title}</h1>
          ${page.desc ? `<p class="page-desc">${page.desc}</p>` : ''}
        </div>
      `;
    }

    // Prev / Next nav
    let pageNav = '';
    if (page.id !== 'home') {
      const prevBtn = prevPage
        ? `<a class="page-nav-btn prev" href="#${prevPage.id}">
             <span style="font-size:18px;color:#667085">←</span>
             <div>
               <div class="nav-label">Previous</div>
               <div class="nav-title">${prevPage.title}</div>
             </div>
           </a>`
        : `<div class="page-nav-btn prev" style="opacity:0.3;pointer-events:none">
             <span style="font-size:18px;color:#667085">←</span>
             <div><div class="nav-label">Previous</div><div class="nav-title">—</div></div>
           </div>`;

      const nextBtn = nextPage
        ? `<a class="page-nav-btn next" href="#${nextPage.id}">
             <div>
               <div class="nav-label">Next</div>
               <div class="nav-title">${nextPage.title}</div>
             </div>
             <span style="font-size:18px;color:#667085">→</span>
           </a>`
        : `<div class="page-nav-btn next" style="opacity:0.3;pointer-events:none">
             <div><div class="nav-label">Next</div><div class="nav-title">—</div></div>
             <span style="font-size:18px;color:#667085">→</span>
           </div>`;

      pageNav = `<div class="page-nav">${prevBtn}${nextBtn}</div>`;
    }

    document.getElementById('page-content').innerHTML = header + page.html + pageNav;

    // Scroll to top
    window.scrollTo(0, 0);

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.page === id);
    });

    // Auto-expand the section containing the active item
    autoExpandSection(id);

    // Update document title
    document.title = page.id === 'home'
      ? 'Transformation Engine™ Guide — Frost & Sullivan'
      : `${page.title} — TE Guide`;
  }

  // ── Auto-expand section containing active page ───────────────
  function autoExpandSection(pageId) {
    const activeItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
    if (!activeItem) return;

    const body = activeItem.closest('.nav-section-body');
    if (!body || !body.classList.contains('collapsed')) return;

    // Find the label controlling this body
    const label = document.querySelector(`[data-target="${body.id}"]`);
    if (label) openSection(label, body);
  }

  // ── Routing ──────────────────────────────────────────────────
  function getHashId() {
    return (window.location.hash.replace('#', '').trim()) || 'home';
  }

  function handleRoute() {
    renderPage(getHashId());
  }

  // ── Sidebar collapse ─────────────────────────────────────────
  function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const main    = document.getElementById('main');
    const toggle  = document.getElementById('sidebar-toggle');

    // Restore saved state (default: open)
    const savedOpen = localStorage.getItem(STORAGE_SIDEBAR);
    const isOpen    = savedOpen === null ? true : savedOpen === 'true';

    if (!isOpen) {
      sidebar.classList.add('collapsed');
      main.classList.add('sidebar-hidden');
    }

    toggle.addEventListener('click', () => {
      const nowCollapsed = sidebar.classList.toggle('collapsed');
      main.classList.toggle('sidebar-hidden', nowCollapsed);
      localStorage.setItem(STORAGE_SIDEBAR, String(!nowCollapsed));
    });
  }

  // ── Section collapse ─────────────────────────────────────────
  function openSection(label, body) {
    body.classList.remove('collapsed');
    label.classList.remove('section-closed');
    saveSectionState(body.id, true);
  }

  function closeSection(label, body) {
    body.classList.add('collapsed');
    label.classList.add('section-closed');
    saveSectionState(body.id, false);
  }

  function saveSectionState(bodyId, open) {
    const saved = getSectionStates();
    saved[bodyId] = open;
    localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(saved));
  }

  function getSectionStates() {
    try { return JSON.parse(localStorage.getItem(STORAGE_SECTIONS)) || {}; }
    catch { return {}; }
  }

  function initSections() {
    const saved = getSectionStates();

    SECTIONS.forEach(({ target, defaultOpen }) => {
      const body  = document.getElementById(target);
      const label = document.querySelector(`[data-target="${target}"]`);
      if (!body || !label) return;

      // Determine open/closed state — use saved preference, else default
      const isOpen = target in saved ? saved[target] : defaultOpen;

      if (!isOpen) {
        body.classList.add('collapsed');
        label.classList.add('section-closed');
      }

      // Click handler
      label.addEventListener('click', () => {
        const isNowCollapsed = body.classList.contains('collapsed');
        if (isNowCollapsed) {
          openSection(label, body);
        } else {
          closeSection(label, body);
        }
      });
    });
  }

  // ── Search ───────────────────────────────────────────────────
  function buildSearchIndex() {
    return window.PAGES.map(page => ({
      id:      page.id,
      title:   page.title,
      section: page.section,
      text:    (page.html + ' ' + page.desc)
                 .replace(/<[^>]+>/g, ' ')
                 .replace(/\s+/g, ' ')
                 .toLowerCase()
    }));
  }

  function highlight(text, query) {
    if (!query) return text;
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(re, '<mark style="background:#EEF6FB;color:#1A6FA4;border-radius:2px;padding:0 2px">$1</mark>');
  }

  function getExcerpt(text, query, len = 120) {
    const lower = text.toLowerCase();
    const idx   = lower.indexOf(query.toLowerCase());
    if (idx === -1) return text.slice(0, len) + '…';
    const start = Math.max(0, idx - 30);
    const end   = Math.min(text.length, start + len);
    return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  }

  function runSearch(query) {
    const container = document.getElementById('search-results');
    if (!query || query.length < 2) {
      container.innerHTML = '';
      container.classList.remove('open');
      return;
    }

    const index   = buildSearchIndex();
    const q       = query.toLowerCase().trim();
    const results = index.filter(p =>
      p.id !== 'home' &&
      (p.title.toLowerCase().includes(q) || p.text.includes(q))
    ).slice(0, 8);

    if (results.length === 0) {
      container.innerHTML = '<div class="search-no-results">No results found</div>';
      container.classList.add('open');
      return;
    }

    const SECTION_LABELS_SEARCH = {
      strategy: 'Strategic Guide',
      guide:    'Platform Guide',
      ref:      'Reference',
    };

    container.innerHTML = results.map(r => {
      const excerpt    = getExcerpt(r.text, q);
      const badgeClass = r.section === 'strategy' ? 'badge-strategy'
                       : r.section === 'guide'    ? 'badge-guide'
                       : r.section === 'ref'      ? 'badge-ref' : '';
      const badgeLabel = SECTION_LABELS_SEARCH[r.section] || '';
      return `
        <a class="search-result-item" href="#${r.id}">
          <div>
            <span class="sr-title">${highlight(r.title, query)}</span>
            ${badgeLabel ? `<span class="sr-badge ${badgeClass}">${badgeLabel}</span>` : ''}
          </div>
          <div class="sr-excerpt">${highlight(excerpt, query)}</div>
        </a>
      `;
    }).join('');

    container.classList.add('open');
  }

  // ── Init ─────────────────────────────────────────────────────
  function init() {
    // Sidebar toggle
    initSidebar();

    // Section collapse
    initSections();

    // Routing
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Search
    const searchInput   = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    searchInput.addEventListener('input', function () {
      runSearch(this.value);
    });

    document.addEventListener('click', function (e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('open');
      }
    });

    searchResults.addEventListener('click', function () {
      searchResults.classList.remove('open');
      searchInput.value = '';
    });

    // Keyboard: / = focus search, Escape = close
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === 'Escape') {
        searchResults.classList.remove('open');
        searchInput.blur();
      }
    });

    // TOC card click delegation
    document.getElementById('page-content').addEventListener('click', function (e) {
      const card = e.target.closest('.toc-card');
      if (card && card.getAttribute('href')) {
        e.preventDefault();
        window.location.hash = card.getAttribute('href');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);

})();
