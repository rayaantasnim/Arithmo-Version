import { RELEASES } from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
} from '../core/layout.js';

let activeSeriesFilter = 'all';
let scrollObserver = null;

const SERIES_FILTER_OPTIONS = [
  { id: 'all', label: 'All Releases (Phase 0 – V11.0+ · 20 Versions)' },
  { id: 'phase-0', label: 'Phase 0 (Dec 4 – Dec 15, 2026)' },
  { id: 'series-1', label: 'Series 1 · V1.0–V1.4 (Dec 16–19 General+Mixed · Dec 20 Expert+Forge)' },
  { id: 'series-2', label: 'Series 2 · V2.0–V2.2 (Dec 21 – Dec 31, 2026 · BdMO & Seasonal Mixed)' },
  { id: 'series-3', label: 'Series 3 · V3.0–V3.2 (Jan – Mar 2027 · #01–#04 Unlock & QPRT-4)' },
  { id: 'series-4', label: 'Series 4 · V4.0–V7.0 (Feb 2027)' },
  { id: 'series-5', label: 'Series 5 · V8.0–V10.3 (March 2027 World Cup & PWA)' },
  { id: 'horizon', label: 'Horizon · V11.0+ (Post-March 2027)' },
];

function getHeaderVariantClass(accent) {
  switch (accent) {
    case 'emerald':
      return 'ae-version-header ae-version-header--emerald';
    case 'violet':
      return 'ae-version-header ae-version-header--violet';
    case 'amber':
      return 'ae-version-header ae-version-header--amber';
    default:
      return 'ae-version-header';
  }
}

function getFilteredReleases(seriesId) {
  if (seriesId === 'all') return RELEASES;
  return RELEASES.filter((r) => r.seriesId === seriesId);
}

function renderJumpIndexHtml(releases) {
  return releases
    .map(
      (rel, idx) => `
      <li>
        <a
          href="#${escapeHtml(rel.id)}"
          class="ae-jump-link ${idx === 0 ? 'is-active' : ''}"
          data-jump-target="${escapeHtml(rel.id)}"
        >
          <span class="ae-jump-ver">${escapeHtml(rel.version)}</span>
          <span class="ae-jump-date">${escapeHtml(rel.shortDate)}</span>
        </a>
      </li>
    `
    )
    .join('');
}

function renderStandaloneSectionsHtml(releases) {
  return releases
    .map((rel) => {
      const accentCls = getAccentClass(rel.accent);
      const headerCls = getHeaderVariantClass(rel.accent);
      const deliverablesHtml = rel.deliverables
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');
      const checklistHtml = (rel.checklist || [])
        .map(
          (item) => `
          <li>
            <span class="ae-check-mark ${accentCls}" aria-hidden="true">[&#10003;]</span>
            <span>${escapeHtml(item)}</span>
          </li>
        `
        )
        .join('');

      return `
        <section id="${escapeHtml(rel.id)}" class="ae-version-section" aria-labelledby="${escapeHtml(rel.id)}-heading">
          <div class="${headerCls}">
            <div class="ae-version-meta">
              <span class="${accentCls}">${escapeHtml(rel.version)}</span>
              <span aria-hidden="true">&middot;</span>
              <span class="mono-tabular">${escapeHtml(rel.window)}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${escapeHtml(rel.series)}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${escapeHtml(rel.status)}</span>
            </div>
            <h2 id="${escapeHtml(rel.id)}-heading" class="ae-version-title">
              ${escapeHtml(rel.title)}<a class="ae-anchor-badge" href="#${escapeHtml(rel.id)}" aria-label="Anchor link for ${escapeHtml(rel.version)}">#</a>
            </h2>
            <p class="ae-version-lead">${escapeHtml(rel.summary)}</p>
          </div>

          <div class="ae-version-body">
            <div class="grid-2x2">
              <article class="ae-card">
                <div class="ae-card-meta">
                  <span class="${accentCls}">Architectural Deliverable Breakdown</span>
                </div>
                <h3 class="ae-card-title">Committed Scope &amp; Mechanics</h3>
                <ul class="ae-card-list">
                  ${deliverablesHtml}
                </ul>
              </article>

              <article class="ae-card">
                <div class="ae-card-meta">
                  <span class="text-emerald">Verified Engineering Checklist</span>
                </div>
                <h3 class="ae-card-title">Release Gate Criteria</h3>
                <ul class="ae-checklist">
                  ${checklistHtml}
                </ul>
              </article>
            </div>
          </div>
        </section>
      `;
    })
    .join('');
}

function renderRolloutMain() {
  const initialReleases = getFilteredReleases(activeSeriesFilter);
  const optionsHtml = SERIES_FILTER_OPTIONS.map(
    (opt) =>
      `<option value="${escapeHtml(opt.id)}" ${opt.id === activeSeriesFilter ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`
  ).join('');

  return `
    <section class="ae-hero" aria-labelledby="rollout-hero-title">
      <div class="ae-kicker">02. Rollout Timeline &middot; Phase 0 through V11.0+ &middot; 20 Standalone Releases</div>
      <h1 id="rollout-hero-title" class="ae-hero-title">Decimal Rollout Timeline (Dec 2026 &ndash; March 2027)</h1>
      <p class="ae-hero-lead">
        Staged release specification enforcing Weighted (70/30) Arena ELO (Seed 60) &amp; TRK-16 RMS (Seed 240.00) across all 20 non-monotonic tracks: Dec 16&ndash;19
        v1.0 Core Pure General + Mixed Olympiad (#05), Dec 20 Expert Mode (TRK-10) + Arithmo Forge (#10), Dec 21&ndash;31
        BdMO &amp; Seasonal Mixed contests, Mid-Jan&ndash;Mar sequential unlock of Arenas #01&ndash;#04, and the March 31 World Cup.
      </p>
    </section>

    <div class="ae-rollout-layout">
      <aside class="ae-rollout-sidebar" aria-label="Series Filter and Decimal Version Jump Index">
        <div class="ae-sidebar-block">
          <label for="ae-series-select" class="ae-sidebar-heading">Filter by Rollout Series</label>
          <select
            id="ae-series-select"
            class="ae-select"
            style="min-width: 0; width: 100%; flex: none;"
          >
            ${optionsHtml}
          </select>
        </div>

        <div class="ae-sidebar-block">
          <div class="ae-sidebar-heading">Decimal Version Jump Index</div>
          <ul class="ae-jump-list" id="ae-jump-list">
            ${renderJumpIndexHtml(initialReleases)}
          </ul>
        </div>
      </aside>

      <div class="ae-rollout-main" id="ae-rollout-sections">
        ${renderStandaloneSectionsHtml(initialReleases)}
      </div>
    </div>
  `;
}

function setupScrollSpy() {
  if (scrollObserver) {
    scrollObserver.disconnect();
    scrollObserver = null;
  }

  const sections = Array.from(document.querySelectorAll('.ae-version-section'));
  const jumpLinks = Array.from(document.querySelectorAll('.ae-jump-link'));
  const sidebar = document.querySelector('.ae-rollout-sidebar');
  if (!sections.length || !jumpLinks.length) return;

  let currentActiveId = '';

  const setActiveJump = (id) => {
    if (!id || id === currentActiveId) return;
    currentActiveId = id;

    let activeLink = null;
    for (const link of jumpLinks) {
      const isMatch = link.getAttribute('data-jump-target') === id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
        activeLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    }

    if (activeLink && sidebar && window.innerWidth >= 1024) {
      const linkRect = activeLink.getBoundingClientRect();
      const sideRect = sidebar.getBoundingClientRect();
      const pad = 16;
      if (linkRect.top < sideRect.top + pad || linkRect.bottom > sideRect.bottom - pad) {
        const targetTop =
          linkRect.top -
          sideRect.top +
          sidebar.scrollTop -
          sidebar.clientHeight / 2 +
          activeLink.offsetHeight / 2;
        sidebar.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth',
        });
      }
    }
  };

  if ('IntersectionObserver' in window) {
    scrollObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveJump(visible[0].target.id);
        }
      },
      {
        rootMargin: '-12% 0px -65% 0px',
        threshold: 0.01,
      }
    );

    for (const sec of sections) {
      scrollObserver.observe(sec);
    }
  }
}

function applySeriesFilter(seriesId) {
  activeSeriesFilter = seriesId;
  const filtered = getFilteredReleases(seriesId);
  const jumpListEl = document.getElementById('ae-jump-list');
  const sectionsEl = document.getElementById('ae-rollout-sections');
  const selectEl = document.getElementById('ae-series-select');

  if (selectEl) {
    selectEl.value = seriesId;
  }
  if (jumpListEl) {
    jumpListEl.innerHTML = renderJumpIndexHtml(filtered);
  }
  if (sectionsEl) {
    sectionsEl.innerHTML = renderStandaloneSectionsHtml(filtered);
  }
  setupScrollSpy();
}

function handleInitialHashNavigation() {
  const hash = window.location.hash ? window.location.hash.slice(1) : '';
  if (!hash) return;

  // If hash matches a series filter ID (like #series-2), filter to it or scroll to its first version
  const seriesMatch = SERIES_FILTER_OPTIONS.find((opt) => opt.id === hash);
  if (seriesMatch && hash !== 'phase-0' && hash !== 'all') {
    applySeriesFilter(hash);
    const firstInSeries = getFilteredReleases(hash)[0];
    if (firstInSeries) {
      const target = document.getElementById(firstInSeries.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    return;
  }

  // Otherwise scroll to specific version ID anchor
  const target = document.getElementById(hash);
  if (target) {
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }
}

function wireRolloutExplorer() {
  const selectEl = document.getElementById('ae-series-select');
  if (selectEl) {
    selectEl.addEventListener('change', () => {
      applySeriesFilter(selectEl.value || 'all');
    });
  }

  setupScrollSpy();
  handleInitialHashNavigation();
}

mountPortalLayout({
  activeRouteId: 'rollout',
  pageTitle: 'Rollout Timeline (Phase 0 to V11.0+): Dec 2026 – March 2027 | Arithmo-Edge',
  renderMain: renderRolloutMain,
});

wireRolloutExplorer();
