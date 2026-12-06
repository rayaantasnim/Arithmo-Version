import {
  PORTAL_MAP_14,
  SPIN_OFF_COMPANIES,
  VISION_ECONOMICS,
} from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

let selectedSpinoffId = SPIN_OFF_COMPANIES[0].id;
let portalFilterState = {
  category: 'All Portals',
  query: '',
};

const PORTAL_CATEGORIES = [
  'All Portals',
  'Core Infrastructure',
  '5 Core Arenas',
  'Competition & Standings',
  'AI, Forge & Academy',
  'Governance & Archive',
];

function renderSpinoffSpotlight(spinoff) {
  const accentCls = getAccentClass(spinoff.accent);
  return `
    <div class="ae-card ae-card--full">
      <div class="ae-card-meta">
        <span class="${accentCls}">Spin-Off ${escapeHtml(spinoff.index)} Spotlight</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono-tabular">${escapeHtml(spinoff.horizon)}</span>
      </div>
      <h3 class="ae-card-title">${escapeHtml(spinoff.name)}</h3>
      <p class="ae-card-body">${escapeHtml(spinoff.focus)}</p>
      <div class="grid-2x2" style="margin-top: 8px;">
        <div class="ae-notice-diff-panel" style="margin-top: 0;">
          <div class="ae-card-meta" style="margin-bottom: 6px;">
            <span class="${accentCls}">Activation Trigger</span>
          </div>
          <p class="ae-card-body" style="font-size: 0.9rem;">${escapeHtml(spinoff.activationTrigger)}</p>
        </div>
        <div class="ae-notice-diff-panel" style="margin-top: 0;">
          <div class="ae-card-meta" style="margin-bottom: 6px;">
            <span class="text-emerald">Commercial Engine</span>
          </div>
          <p class="ae-card-body" style="font-size: 0.9rem;">${escapeHtml(spinoff.commercialEngine)}</p>
        </div>
      </div>
      <div class="ae-notice-diff-panel" style="margin-top: 6px;">
        <div class="ae-card-meta" style="margin-bottom: 6px;">
          <span class="text-violet">Federation Synergy</span>
        </div>
        <p class="ae-card-body" style="font-size: 0.9rem;">${escapeHtml(spinoff.federationSynergy)}</p>
      </div>
    </div>
  `;
}

function renderSpinoffGridCards(activeId) {
  return SPIN_OFF_COMPANIES.map((co) => {
    const accentCls = getAccentClass(co.accent);
    const isSelected = co.id === activeId;
    return `
      <article
        class="ae-card"
        style="${isSelected ? 'border-color: var(--accent-cyan); background: rgba(0, 240, 255, 0.06);' : ''}"
      >
        <div class="ae-card-meta">
          <span class="${accentCls}">Spin-Off ${escapeHtml(co.index)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">${escapeHtml(co.horizon)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(co.name)}</h3>
        <p class="ae-card-body">${escapeHtml(co.focus)}</p>
        <div class="ae-notice-actions">
          <button
            type="button"
            class="ae-btn-compact ${isSelected ? 'ae-btn-compact--primary' : ''}"
            data-select-spinoff="${escapeHtml(co.id)}"
            aria-pressed="${isSelected ? 'true' : 'false'}"
          >
            ${isSelected ? 'Inspecting in Spotlight' : 'Inspect Trigger & Engine'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function getFilteredPortals() {
  const q = portalFilterState.query.trim().toLowerCase();
  return PORTAL_MAP_14.filter((portal) => {
    const matchCategory =
      portalFilterState.category === 'All Portals' || portal.category === portalFilterState.category;
    const matchQuery =
      !q ||
      `#${portal.id} ${portal.name} ${portal.role} ${portal.series} ${portal.status} ${portal.category}`
        .toLowerCase()
        .includes(q);
    return matchCategory && matchQuery;
  });
}

function renderPortalDirectoryCards(portals) {
  if (!portals.length) {
    return `
      <article class="ae-card ae-card--full">
        <div class="ae-card-meta">
          <span class="text-amber">No Matching Portals</span>
        </div>
        <h3 class="ae-card-title">No federated portals match your filter</h3>
        <p class="ae-card-body">Reset the portal group or search query to inspect all 14 Federated Portals (1 Core + 13 Subsites) (#00 to #13).</p>
        <div>
          <button type="button" class="ae-btn-compact ae-btn-compact--primary" id="ae-portal-empty-reset">
            Reset Portal Filter
          </button>
        </div>
      </article>
    `;
  }

  return portals
    .map((portal) => {
      const accentCls = getAccentClass(portal.accent);
      return `
        <article id="portal-${escapeHtml(portal.id)}" class="ae-card">
          <div class="ae-card-meta">
            <span class="${accentCls}">Portal #${escapeHtml(portal.id)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(portal.series)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHtml(portal.status)}</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(portal.name)}</h3>
          <p class="ae-card-body">${escapeHtml(portal.role)}</p>
          <div class="ae-card-meta" style="margin-top: auto; padding-top: 8px; border-top: 1px solid var(--border-hairline);">
            <span>Group: ${escapeHtml(portal.category)}</span>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderVisionMain() {
  const economicsHtml = VISION_ECONOMICS.map((item) => {
    const accentCls = getAccentClass(item.accent);
    const pointsHtml = (item.points || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('');
    return `
      <article id="${escapeHtml(item.id)}" class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(item.badge)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(item.title)}</h3>
        <div class="ae-card-meta">
          <span class="mono-tabular text-cyan">${escapeHtml(item.metric)}</span>
        </div>
        <p class="ae-card-body">${escapeHtml(item.description)}</p>
        <ul class="ae-card-list">
          ${pointsHtml}
        </ul>
      </article>
    `;
  }).join('');

  const spinoffOptionsHtml = SPIN_OFF_COMPANIES.map(
    (co) =>
      `<option value="${escapeHtml(co.id)}" ${co.id === selectedSpinoffId ? 'selected' : ''}>Spin-Off ${escapeHtml(co.index)} · ${escapeHtml(co.name)}</option>`
  ).join('');

  const portalCatOptionsHtml = PORTAL_CATEGORIES.map(
    (cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`
  ).join('');

  const activeSpinoff =
    SPIN_OFF_COMPANIES.find((c) => c.id === selectedSpinoffId) || SPIN_OFF_COMPANIES[0];

  return `
    <section class="ae-hero" aria-labelledby="vision-hero-title">
      <div class="ae-kicker">05. Vision &amp; 8 Spin-Offs &middot; Year-1 Zero-Burn to 20-Year Holding Group</div>
      <h1 id="vision-hero-title" class="ae-hero-title">20-Year Holding Vision, 8 Spin-Off Verticals &amp; 14 Federated Portals (1 Core + 13 Subsites)</h1>
      <p class="ae-hero-lead">
        Zero-burn Year-1 unit economics ($0 VC Debt on GitHub Pages + Cloudflare Workers Secret Vault + Firebase 98% Read-Shield with Zero GitHub Actions in Live Flow, plus client-side Miller-Rabin &amp; BigInt)
        scaling into the Olympiad Edge 20-Year Holding Group ($1.5B&ndash;$3.0B valuation target across 8 spin-offs)
        while keeping student rated competitions 100% Free Forever.
      </p>
    </section>

    <section class="ae-section" aria-labelledby="economics">
      ${renderSectionHeading(
        'economics',
        'Year-1 Bootstrapped Economics vs. 20-Year Olympiad Edge Holding Group',
        'Profitable unit economics from Day 1 compounding across two decades without external venture dilution.'
      )}
      <div class="grid-2x2">
        ${economicsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="spinoffs">
      ${renderSectionHeading(
        'spinoffs',
        'Interactive Explorer: All 8 Canonical Spin-Off Companies (V11.0+)',
        'Select any spin-off vertical via the dropdown or cards below to inspect its Activation Trigger, Commercial Engine, and Federation Synergy.'
      )}

      <div class="ae-toolbar">
        <div class="ae-select-wrap">
          <label for="ae-spinoff-select" class="ae-label">Inspect Spin-Off Vertical:</label>
          <select id="ae-spinoff-select" class="ae-select">
            ${spinoffOptionsHtml}
          </select>
        </div>
      </div>

      <div class="grid-2x2" id="ae-spinoff-spotlight" aria-live="polite" style="margin-bottom: 24px;">
        ${renderSpinoffSpotlight(activeSpinoff)}
      </div>

      <div class="grid-2x2" id="ae-spinoff-grid">
        ${renderSpinoffGridCards(selectedSpinoffId)}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="portal-map">
      ${renderSectionHeading(
        'portal-map',
        '14 Federated Portals (1 Core + 13 Subsites) Matrix (Portal #00 to Portal #13)',
        'Filter across all 14 Federated Portals (1 Core + 13 Subsites) (#00 v1.0 Core & #05 Day-1 Dec 16, #10 Forge Dec 20, #01–#04 sequential Mid-Jan–Mar 2027) unified via Arithmo-Core-SDK.'
      )}

      <div class="ae-notice-filter-grid" style="margin-top: 0; margin-bottom: 24px;">
        <div class="ae-filter-field">
          <label for="ae-portal-category" class="ae-label">Filter by Portal Group</label>
          <select id="ae-portal-category" class="ae-select" style="min-width: 0; width: 100%; flex: none;">
            ${portalCatOptionsHtml}
          </select>
        </div>

        <div class="ae-filter-field">
          <label for="ae-portal-search" class="ae-label">Search 14 Federated Portals (#00 – #13)</label>
          <input
            id="ae-portal-search"
            class="ae-input"
            type="search"
            placeholder="Search Geometry, Forge, Database, War-Room, Personal AI..."
            autocomplete="off"
          />
        </div>
      </div>

      <div class="ae-card-meta" id="ae-portal-count" style="margin-bottom: 16px;" aria-live="polite">
        Showing 14 of 14 Federated Portals (1 Core + 13 Subsites)
      </div>

      <div class="grid-2x2" id="ae-portal-grid">
        ${renderPortalDirectoryCards(PORTAL_MAP_14)}
      </div>
    </section>
  `;
}

function wireVisionInteractions() {
  const spinoffSelect = document.getElementById('ae-spinoff-select');
  const spotlightEl = document.getElementById('ae-spinoff-spotlight');
  const spinoffGridEl = document.getElementById('ae-spinoff-grid');

  const selectSpinoff = (id, scrollToSpotlight = false) => {
    const found = SPIN_OFF_COMPANIES.find((c) => c.id === id) || SPIN_OFF_COMPANIES[0];
    selectedSpinoffId = found.id;
    if (spinoffSelect) spinoffSelect.value = found.id;
    if (spotlightEl) spotlightEl.innerHTML = renderSpinoffSpotlight(found);
    if (spinoffGridEl) spinoffGridEl.innerHTML = renderSpinoffGridCards(found.id);
    if (scrollToSpotlight && spotlightEl) {
      spotlightEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  if (spinoffSelect) {
    spinoffSelect.addEventListener('change', () => {
      selectSpinoff(spinoffSelect.value, false);
    });
  }

  if (spinoffGridEl) {
    spinoffGridEl.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest('[data-select-spinoff]');
      if (!btn) return;
      const id = btn.getAttribute('data-select-spinoff');
      if (id) selectSpinoff(id, true);
    });
  }

  const portalCatSelect = document.getElementById('ae-portal-category');
  const portalSearchInput = document.getElementById('ae-portal-search');
  const portalCountEl = document.getElementById('ae-portal-count');
  const portalGridEl = document.getElementById('ae-portal-grid');

  const refreshPortals = () => {
    const filtered = getFilteredPortals();
    if (portalGridEl) {
      portalGridEl.innerHTML = renderPortalDirectoryCards(filtered);
    }
    if (portalCountEl) {
      portalCountEl.textContent = `Showing ${filtered.length} of ${PORTAL_MAP_14.length} Federated Portals`;
    }
    const emptyReset = document.getElementById('ae-portal-empty-reset');
    if (emptyReset) {
      emptyReset.addEventListener('click', () => {
        portalFilterState = { category: 'All Portals', query: '' };
        if (portalCatSelect) portalCatSelect.value = 'All Portals';
        if (portalSearchInput) portalSearchInput.value = '';
        refreshPortals();
      });
    }
  };

  if (portalCatSelect) {
    portalCatSelect.addEventListener('change', () => {
      portalFilterState.category = portalCatSelect.value || 'All Portals';
      refreshPortals();
    });
  }

  if (portalSearchInput) {
    portalSearchInput.addEventListener('input', () => {
      portalFilterState.query = portalSearchInput.value || '';
      refreshPortals();
    });
  }
}

mountPortalLayout({
  activeRouteId: 'vision',
  pageTitle: '20-Year Holding Vision, 8 Spin-Off Verticals & 14-Portal Architecture | Arithmo-Edge',
  renderMain: renderVisionMain,
});

wireVisionInteractions();
