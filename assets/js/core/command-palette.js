import {
  EARLY_BIRD_COHORTS,
  EARLY_BIRD_RULE,
  ELO_ARCHITECTURE,
  LEGACY_MEDALS,
  NAV_ROUTES,
  PORTAL_MAP_14,
  RELEASE_NOTICES,
  RELEASES,
  SPIN_OFF_COMPANIES,
} from './data.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getRootPath() {
  const meta = document.querySelector('meta[name="root-path"]');
  const content = meta ? meta.getAttribute('content') : './';
  if (!content) return './';
  return content.endsWith('/') ? content : `${content}/`;
}

function resolveRoute(routePath) {
  const root = getRootPath();
  if (!routePath) return root;
  return `${root}${routePath}`;
}

function getTypeAccentClass(accent) {
  switch (accent) {
    case 'emerald':
      return 'text-emerald';
    case 'violet':
      return 'text-violet';
    case 'amber':
      return 'text-amber';
    default:
      return 'text-cyan';
  }
}

/**
 * Builds the global searchable index covering:
 * - All 5 extensionless portal routes
 * - All 20 decimal releases (Phase 0, V1.0–V10.3, V11.0+)
 * - All 8 Official Release Notices (NOTICE-2026-01 to NOTICE-2026-08)
 * - Weighted (70/30) Arena ELO, TRK-16 RMS (Seed 240.00), & Non-Monotonic 20-Track Seeds
 * - Early-Bird 2x2 Anti-Squatting rule, 4 Cohorts & Legacy Medals
 * - All 8 Autonomous Spin-Off verticals & 14 Federated Portals (1 Core + 13 Subsites)
 */
export function buildCommandPaletteIndex() {
  const items = [];

  for (const route of NAV_ROUTES) {
    items.push({
      type: `Route ${route.index}`,
      accent: 'cyan',
      title: route.label,
      subtitle: route.description,
      href: resolveRoute(route.path),
      keywords: `route page ${route.label} ${route.description} ${route.path}`.toLowerCase(),
    });
  }

  for (const rel of RELEASES) {
    items.push({
      type: `${rel.series} · ${rel.version}`,
      accent: rel.accent || 'cyan',
      title: `${rel.version} · ${rel.title}`,
      subtitle: `${rel.window} — ${rel.summary}`,
      href: resolveRoute(`rollout/#${encodeURIComponent(rel.id)}`),
      keywords: `${rel.version} ${rel.series} ${rel.title} ${rel.window} ${rel.status} ${rel.summary} ${rel.deliverables.join(' ')} ${rel.checklist.join(' ')}`.toLowerCase(),
    });
  }

  for (const notice of RELEASE_NOTICES) {
    items.push({
      type: notice.code,
      accent: notice.accent || 'emerald',
      title: notice.title,
      subtitle: `${notice.date} · ${notice.category} · ${notice.versionTag}`,
      href: resolveRoute(`notices/#${encodeURIComponent(notice.id)}`),
      keywords: `${notice.code} ${notice.title} ${notice.category} ${notice.windowTag} ${notice.versionTag} ${notice.summary} ${notice.details.join(' ')} ${notice.signoff}`.toLowerCase(),
    });
  }

  items.push({
    type: 'ELO Formula & Seeds (Non-Monotonic)',
    accent: 'cyan',
    title: `${ELO_ARCHITECTURE.formula} · TRK-16 RMS Seed ${ELO_ARCHITECTURE.overallAllRounderSeed}.00`,
    subtitle: `General Seed ${ELO_ARCHITECTURE.generalSeed} · Expert Seed ${ELO_ARCHITECTURE.expertSeed} · Core Arena Seed ${ELO_ARCHITECTURE.arenaAverageSeed} · TRK-16 RMS Seed ${ELO_ARCHITECTURE.overallAllRounderSeed}.00 · TRK-17 Seed ${ELO_ARCHITECTURE.championshipActualSeed} (${ELO_ARCHITECTURE.championshipProvisionalBaseline}-baseline 6-contest provisional)`,
    href: resolveRoute('#portal-governance'),
    keywords: `weighted 70/30 arena elo rms formula seed 60 seed 240 240.00 seed 200 seed 0 500-baseline provisional non-monotonic 100 canonical ranks 60 arena tiers 40 non-arena tiers mutual exclusion trk-01 trk-05 trk-10 trk-11 trk-15 trk-16 trk-17 trk-18 trk-19 trk-20 0.075`.toLowerCase(),
  });

  items.push({
    type: 'Governance Rule',
    accent: 'amber',
    title: EARLY_BIRD_RULE.headline,
    subtitle: `${EARLY_BIRD_RULE.eligibleStartingWith} — >=2 Rated contests & >=2 solves each`,
    href: resolveRoute('genesis/#activation-gate'),
    keywords: `${EARLY_BIRD_RULE.headline} ${EARLY_BIRD_RULE.requirement} anti-squatting 2x2 rule`.toLowerCase(),
  });

  for (const cohort of EARLY_BIRD_COHORTS) {
    items.push({
      type: cohort.cohortLabel,
      accent: cohort.accent || 'emerald',
      title: `${cohort.name} (${cohort.ranks})`,
      subtitle: `${cohort.activationRule} — ${cohort.tierReward}`,
      href: resolveRoute(`genesis/#${encodeURIComponent(cohort.id)}`),
      keywords: `cohort early-bird ${cohort.name} ${cohort.ranks} ${cohort.activationRule} ${cohort.reward}`.toLowerCase(),
    });
  }

  for (const medal of LEGACY_MEDALS) {
    items.push({
      type: 'Legacy Medal',
      accent: medal.accent || 'amber',
      title: medal.name,
      subtitle: `${medal.category} — ${medal.criteria}`,
      href: resolveRoute(`genesis/#${encodeURIComponent(medal.id)}`),
      keywords: `medal badge ${medal.name} ${medal.category} ${medal.criteria}`.toLowerCase(),
    });
  }

  for (const spinoff of SPIN_OFF_COMPANIES) {
    items.push({
      type: `Spin-Off ${spinoff.index}`,
      accent: spinoff.accent || 'violet',
      title: spinoff.name,
      subtitle: `${spinoff.horizon} — ${spinoff.focus}`,
      href: resolveRoute('vision/#spinoffs'),
      keywords: `spinoff holding ${spinoff.name} ${spinoff.focus} ${spinoff.horizon} ${spinoff.activationTrigger} ${spinoff.commercialEngine}`.toLowerCase(),
    });
  }

  for (const portal of PORTAL_MAP_14) {
    items.push({
      type: `Portal #${portal.id}`,
      accent: portal.accent || 'cyan',
      title: `Portal #${portal.id} · ${portal.name}`,
      subtitle: `${portal.series} (${portal.category}) — ${portal.role}`,
      href: resolveRoute(`vision/#portal-${encodeURIComponent(portal.id)}`),
      keywords: `portal #${portal.id} ${portal.name} ${portal.series} ${portal.category} ${portal.role}`.toLowerCase(),
    });
  }

  return items;
}

/**
 * Wires the global Ctrl+K / Cmd+K Command Palette modal across all 5 routes.
 */
export function initCommandPalette() {
  const openBtn = document.getElementById('ae-open-search');
  const modal = document.getElementById('ae-search-modal');
  const closeBtn = document.getElementById('ae-search-close');
  const input = document.getElementById('ae-search-input');
  const resultsEl = document.getElementById('ae-search-results');

  if (!openBtn || !modal || !closeBtn || !input || !resultsEl) return;

  const searchIndex = buildCommandPaletteIndex();
  let activeIndex = 0;
  let currentMatches = [];

  const updateHighlight = () => {
    const itemEls = resultsEl.querySelectorAll('.ae-search-item');
    itemEls.forEach((el, idx) => {
      el.classList.toggle('is-selected', idx === activeIndex);
    });
  };

  const renderResults = (query) => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    currentMatches = tokens.length
      ? searchIndex.filter((item) => tokens.every((tok) => item.keywords.includes(tok)))
      : searchIndex.slice(0, 10);

    activeIndex = 0;

    if (currentMatches.length === 0) {
      resultsEl.innerHTML = `
        <div class="ae-card" style="padding: 16px;">
          <p class="ae-card-body">No matching roadmap releases, notices, cohorts, portals, or spin-offs found for "${escapeHtml(query)}".</p>
        </div>
      `;
      return;
    }

    const visibleMatches = currentMatches.slice(0, 14);
    resultsEl.innerHTML = visibleMatches
      .map((item, idx) => {
        const cls = getTypeAccentClass(item.accent);
        return `
          <a href="${escapeHtml(item.href)}" class="ae-search-item ${idx === 0 ? 'is-selected' : ''}" data-index="${idx}">
            <div class="ae-card-meta">
              <span class="${cls}">${escapeHtml(item.type)}</span>
            </div>
            <strong style="font-family: var(--font-display); font-size: 0.96rem; color: var(--text-primary);">${escapeHtml(item.title)}</strong>
            <span style="font-size: 0.84rem; color: var(--text-muted);">${escapeHtml(item.subtitle)}</span>
          </a>
        `;
      })
      .join('');
  };

  const setSearchOpen = (open) => {
    modal.classList.toggle('is-open', open);
    if (open) {
      renderResults(input.value);
      setTimeout(() => input.focus(), 10);
    }
  };

  openBtn.addEventListener('click', () => setSearchOpen(true));
  closeBtn.addEventListener('click', () => {
    setSearchOpen(false);
    openBtn.focus();
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      setSearchOpen(false);
    }
  });

  resultsEl.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a.ae-search-item') : null;
    if (link) {
      setSearchOpen(false);
    }
  });

  input.addEventListener('input', () => renderResults(input.value));

  input.addEventListener('keydown', (event) => {
    const itemEls = resultsEl.querySelectorAll('.ae-search-item');
    if (itemEls.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      activeIndex = (activeIndex + 1) % itemEls.length;
      updateHighlight();
      itemEls[activeIndex]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      activeIndex = (activeIndex - 1 + itemEls.length) % itemEls.length;
      updateHighlight();
      itemEls[activeIndex]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      const selected = itemEls[activeIndex];
      if (selected instanceof HTMLAnchorElement) {
        event.preventDefault();
        setSearchOpen(false);
        window.location.href = selected.href;
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setSearchOpen(!modal.classList.contains('is-open'));
    } else if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      setSearchOpen(false);
      openBtn.focus();
    }
  });
}
