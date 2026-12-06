import { initCommandPalette } from './command-palette.js';
import { NAV_ROUTES, PORTAL_META } from './data.js';
import { initCosmicWebGLBackground } from './three-bg.js';

/**
 * Escapes HTML special characters to ensure safe DOM rendering.
 */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Resolves the root path from <meta name="root-path" content="./"> or "../".
 */
export function getRootPath() {
  const meta = document.querySelector('meta[name="root-path"]');
  const content = meta ? meta.getAttribute('content') : './';
  if (!content) return './';
  return content.endsWith('/') ? content : `${content}/`;
}

/**
 * Resolves a portal route relative to rootPath.
 */
export function resolveRoute(routePath) {
  const root = getRootPath();
  if (!routePath) return root;
  return `${root}${routePath}`;
}

/**
 * Renders an H2 section title with an inline # anchor badge.
 */
export function renderSectionHeading(id, title, subtitle = '') {
  const safeId = escapeHtml(id);
  const safeTitle = escapeHtml(title);
  const subHtml = subtitle
    ? `<p class="ae-section-sub">${escapeHtml(subtitle)}</p>`
    : '';

  return `
    <div class="ae-section-header">
      <h2 id="${safeId}" class="ae-section-title">
        ${safeTitle}<a class="ae-anchor-badge" href="#${safeId}" aria-label="Anchor link for ${safeTitle}">#</a>
      </h2>
      ${subHtml}
    </div>
  `;
}

/**
 * Accent color CSS class helper.
 */
export function getAccentClass(accent) {
  switch (accent) {
    case 'cyan':
      return 'text-cyan';
    case 'violet':
      return 'text-violet';
    case 'amber':
      return 'text-amber';
    case 'emerald':
      return 'text-emerald';
    default:
      return 'text-cyan';
  }
}


/**
 * Mounts the shared Enterprise Portal Layout:
 * - Scroll progress indicator
 * - Minimalist Brand + Search (Ctrl+K) + Toggler Dropdown Header
 * - Glassmorphic 5-Route Dropdown Panel (z-index: 10000)
 * - Global Command Search Modal
 * - Breadcrumbs, Main Content Slot, Back-to-Top, and Footer
 */
export function mountPortalLayout({ activeRouteId, pageTitle, renderMain }) {
  const root = document.getElementById('app-root');
  if (!root) return;

  const rootPath = getRootPath();
  const faviconHref = `${rootPath}assets/img/favicon.ico`;
  const activeRoute = NAV_ROUTES.find((r) => r.id === activeRouteId) || NAV_ROUTES[0];

  const compactMenuLabels = {
    home: '01. Home',
    rollout: '02. Rollout Timeline',
    notices: '03. Release Notices',
    genesis: '04. Early-Bird & Dual-Domain',
    vision: '05. Vision & 8 Spin-Offs',
  };

  const drawerLinksHtml = NAV_ROUTES.map((route) => {
    const isActive = route.id === activeRouteId;
    const href = resolveRoute(route.path);
    const displayPath = route.path ? `/${route.path}` : '/';
    return `
      <li>
        <a href="${escapeHtml(href)}" class="ae-drawer-link ${isActive ? 'is-active' : ''}" ${isActive ? 'aria-current="page"' : ''}>
          <span class="ae-drawer-route-main">
            <span class="ae-drawer-route-name">${escapeHtml(route.label)}</span>
            <span class="ae-drawer-route-path">${escapeHtml(displayPath)}</span>
          </span>
          <span class="ae-drawer-route-arrow" aria-hidden="true">&rarr;</span>
        </a>
      </li>
    `;
  }).join('');

  const breadcrumbHtml =
    activeRouteId === 'home'
      ? `
        <nav class="ae-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><span>${escapeHtml(PORTAL_META.shortBrand)}</span></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page"><span>01. Home</span></li>
          </ol>
        </nav>
      `
      : `
        <nav class="ae-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="${escapeHtml(resolveRoute(''))}">01. Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page"><span>${escapeHtml(activeRoute.label)}</span></li>
          </ol>
        </nav>
      `;

  const footerLinksHtml = NAV_ROUTES.map((route) => {
    const compactLabel = compactMenuLabels[route.id] || route.label;
    return `<li><a href="${escapeHtml(resolveRoute(route.path))}">${escapeHtml(compactLabel)}</a></li>`;
  }).join('');

  root.innerHTML = `
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-fill" id="ae-scroll-progress"></div>
    </div>

    <header class="ae-header">
      <div class="ae-container ae-header-inner">
        <a href="${escapeHtml(resolveRoute(''))}" class="ae-brand" aria-label="${escapeHtml(PORTAL_META.portalTitle)}">
          <img class="ae-brand-mark" src="${escapeHtml(faviconHref)}" alt="" width="30" height="30" />
          <span class="ae-brand-text">
            <span class="brand-primary">ARITHMO-EDGE<span class="brand-dot" aria-hidden="true"> &middot;</span></span>
            <span class="brand-sub">ROADMAP &amp; RELEASES</span>
          </span>
        </a>

        <div class="ae-header-actions">
          <button
            type="button"
            class="ae-search-trigger"
            id="ae-open-search"
            aria-label="Search roadmap and notices (Ctrl+K)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Search</span>
            <span class="ae-kbd">Ctrl+K</span>
          </button>

          <button
            type="button"
            class="ae-nav-toggler"
            id="ae-nav-toggler"
            aria-expanded="false"
            aria-controls="ae-nav-drawer"
            aria-label="Open portal navigation menu"
          >
            <span aria-hidden="true">&#9776;</span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>

    <div class="ae-nav-drawer-backdrop" id="ae-nav-backdrop" aria-hidden="true"></div>

    <nav
      class="ae-nav-drawer"
      id="ae-nav-drawer"
      aria-label="Primary portal navigation"
      aria-hidden="true"
    >
      <div class="ae-drawer-header">
        <span class="ae-drawer-title">PORTAL NAVIGATION</span>
        <button
          type="button"
          class="ae-drawer-close"
          id="ae-drawer-close"
          aria-label="Close portal navigation"
        >
          &times;
        </button>
      </div>

      <div class="ae-drawer-search-wrap">
        <button
          type="button"
          class="ae-drawer-search-btn"
          id="ae-drawer-open-search"
          aria-label="Search releases and versions (Ctrl+K)"
        >
          <span aria-hidden="true">&#128269;</span>
          <span>Search Releases &amp; Versions</span>
        </button>
      </div>

      <ul class="ae-drawer-list">
        ${drawerLinksHtml}
      </ul>
    </nav>

    <div class="ae-modal-backdrop" id="ae-search-modal" role="dialog" aria-modal="true" aria-labelledby="ae-search-title">
      <div class="ae-modal-dialog">
        <div class="ae-modal-search-bar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <label for="ae-search-input" id="ae-search-title" class="sr-only">Search releases, notices, cohorts, and spin-offs</label>
          <input
            id="ae-search-input"
            class="ae-modal-input"
            type="search"
            placeholder="Search V0–V11 releases, BdMO Warm-Up, Early-Bird rules, notices..."
            autocomplete="off"
          />
          <button type="button" class="ae-drawer-close" id="ae-search-close" aria-label="Close search">Esc</button>
        </div>
        <div class="ae-modal-results" id="ae-search-results"></div>
      </div>
    </div>

    <div class="ae-container">
      ${breadcrumbHtml}
    </div>

    <main id="ae-main" class="ae-container" tabindex="-1">
      ${renderMain()}
    </main>

    <button type="button" class="ae-back-to-top" id="ae-back-to-top" aria-label="Back to top">
      Top &uarr;
    </button>

    <footer class="ae-footer">
      <div class="ae-container">
        <div class="ae-footer-grid">
          <div class="ae-footer-col">
            <a href="${escapeHtml(resolveRoute(''))}" class="ae-footer-brand">
              <img class="ae-footer-brand-mark" src="${escapeHtml(faviconHref)}" alt="" width="32" height="32" />
              <span class="ae-footer-brand-title">${escapeHtml(PORTAL_META.brandName)}</span>
            </a>
            <p class="ae-card-body" style="max-width: 48ch;">
              Canonical rollout ledger (Phase 0 to V11.0+), Early-Bird cohort activation rules,
              and sovereign governance bulletins powered by ${escapeHtml(PORTAL_META.poweredBy)}.
            </p>
            <div class="ae-footer-status">
              <span aria-hidden="true">&#9679;</span>
              <span>GENESIS BUILD ACTIVE</span>
            </div>
            <p class="ae-card-meta" style="margin-top: 2px;">
              <span>Co-Founded by ${escapeHtml(PORTAL_META.cofounders[0].name)} (${escapeHtml(PORTAL_META.cofounders[0].handle)}) &amp; ${escapeHtml(PORTAL_META.cofounders[1].name)} (${escapeHtml(PORTAL_META.cofounders[1].handle)})</span>
            </p>
          </div>

          <div class="ae-footer-col">
            <h2 class="ae-footer-heading">Portal Routes</h2>
            <ul class="ae-footer-links">
              ${footerLinksHtml}
            </ul>
          </div>

          <div class="ae-footer-col">
            <h2 class="ae-footer-heading">Ecosystem &amp; Source</h2>
            <ul class="ae-footer-links">
              <li>
                <a href="${escapeHtml(PORTAL_META.repoUrl)}" target="_blank" rel="noopener noreferrer">
                  GitHub Source (${escapeHtml(PORTAL_META.repoSlug)})
                </a>
              </li>
              <li>
                <a href="https://arithmo-edge.github.io/Contest-Portal/" target="_blank" rel="noopener noreferrer">
                  Contest Mechanisms &amp; Forge Rulebook
                </a>
              </li>
              <li>
                <a href="https://arithmo-edge.github.io/" target="_blank" rel="noopener noreferrer">
                  Master Showcase (Arithmo-Edge)
                </a>
              </li>
            </ul>
            <button
              type="button"
              class="ae-footer-search-btn"
              id="ae-footer-open-search"
              aria-label="Open global command search (Ctrl+K)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span>Open Search</span>
              <span class="ae-kbd">Ctrl+K</span>
            </button>
          </div>
        </div>

        <div class="ae-footer-bottom">
          <span>&copy; 2026&ndash;2027 Arithmo-Edge &middot; Powered by ${escapeHtml(PORTAL_META.poweredBy)}</span>
          <span class="mono-tabular">Dual-Edge: Custom .com + 14 Federated Portals (1 Core + 13 Subsites) Live Dec 2026 &middot; World Cup Finale: Mar 31, 2027</span>
        </div>
      </div>
    </footer>
  `;

  if (pageTitle) {
    document.title = pageTitle;
  }

  wireDrawerNavigation();
  initCommandPalette();
  wireScrollFeatures();
  wireCardSpotlight();

  const footerSearchBtn = document.getElementById('ae-footer-open-search');
  const headerSearchBtn = document.getElementById('ae-open-search');
  if (footerSearchBtn && headerSearchBtn) {
    footerSearchBtn.addEventListener('click', () => {
      headerSearchBtn.click();
    });
  }

  // Launch non-blocking 3D WebGL cosmic polyhedron canvas after main DOM mount
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => {
      initCosmicWebGLBackground();
    }, { timeout: 300 });
  } else {
    setTimeout(() => {
      initCosmicWebGLBackground();
    }, 30);
  }
}

function wireDrawerNavigation() {
  const toggler = document.getElementById('ae-nav-toggler');
  const drawer = document.getElementById('ae-nav-drawer');
  const backdrop = document.getElementById('ae-nav-backdrop');
  const closeBtn = document.getElementById('ae-drawer-close');
  const drawerSearchBtn = document.getElementById('ae-drawer-open-search');
  const headerSearchBtn = document.getElementById('ae-open-search');

  if (!toggler || !drawer || !backdrop) return;

  const setDrawerOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('ae-drawer-open', open);
    document.body.classList.toggle('ae-drawer-open', open);
    toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      const targetLink = drawer.querySelector('.ae-drawer-link.is-active') || drawer.querySelector('.ae-drawer-link');
      if (targetLink instanceof HTMLElement) {
        targetLink.focus();
      }
    }
  };

  toggler.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setDrawerOpen(!currentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      setDrawerOpen(false);
      toggler.focus();
    });
  }

  if (drawerSearchBtn && headerSearchBtn) {
    drawerSearchBtn.addEventListener('click', () => {
      setDrawerOpen(false);
      headerSearchBtn.click();
    });
  }

  backdrop.addEventListener('click', () => setDrawerOpen(false));

  drawer.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a.ae-drawer-link') : null;
    if (link) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!drawer.classList.contains('is-open')) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!drawer.contains(target) && !toggler.contains(target)) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      toggler.focus();
    }
  });
}

function wireCardSpotlight() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.addEventListener(
    'pointermove',
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const surface = target.closest('.ae-card, .ae-version-section');
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      surface.style.setProperty('--mx', `${x.toFixed(1)}%`);
      surface.style.setProperty('--my', `${y.toFixed(1)}%`);
    },
    { passive: true }
  );
}

function wireScrollFeatures() {
  const progressBar = document.getElementById('ae-scroll-progress');
  const backToTop = document.getElementById('ae-back-to-top');

  const updateScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const ratio = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 360);
    }
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
