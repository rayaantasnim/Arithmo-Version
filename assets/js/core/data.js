/**
 * Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal
 * Centralized, 100% factual ecosystem data store.
 */

export const PORTAL_META = {
  brandName: 'ARITHMO-EDGE · ROADMAP & RELEASES',
  shortBrand: 'Arithmo-Edge',
  portalTitle: 'Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal',
  poweredBy: 'Olympiad Edge',
  liveBaseUrl: 'https://arithmo-edge.github.io/Arithmo-Version/',
  repoUrl: 'https://github.com/rayaantasnim/Arithmo-Version',
  repoSlug: 'rayaantasnim/Arithmo-Version',
  canonicalCustomDomain: 'arithmo-edge.com',
  worldCupDateIso: '2027-03-31T00:00:00+06:00',
  bdmoWarmupDateIso: '2026-12-21T18:00:00+06:00',
  cofounders: [
    {
      name: 'Rayaan Tasnim',
      handle: '@rayaantasnim',
      role: 'Co-Founder & Prime Sovereign Architect',
      github: 'https://github.com/rayaantasnim',
    },
    {
      name: 'Jalees Habib',
      handle: '@jaleeshabib',
      role: 'Co-Founder & Systems Architecture Lead',
      github: 'https://github.com/jaleeshabib',
    },
  ],
};

export function computeWeightedArenaElo(expertElo, generalElo) {
  return Math.round(0.7 * Number(expertElo) + 0.3 * Number(generalElo));
}

export function computeOverallAllRounderElo(
  arenaElos = [60, 60, 60, 60, 60],
  championshipElo = 0,
  activeMemberAcademyElo = 0
) {
  const sumSq = [0, 1, 2, 3, 4].reduce((acc, idx) => {
    const val = Number(arenaElos[idx] ?? 60);
    const diff = Math.max(0, val - 60);
    return acc + diff * diff;
  }, 0);
  const rms = Math.sqrt(sumSq / 5);
  const raw = 240 + rms + 0.075 * (Number(championshipElo) + Number(activeMemberAcademyElo));
  return Math.round(raw * 100) / 100;
}

export const ELO_ARCHITECTURE = {
  formula: 'Arena ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO))',
  formulaShort: 'Weighted (70/30)',
  overallFormula:
    'TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)',
  generalSeed: 200,
  expertSeed: 0,
  arenaAverageSeed: 60,
  overallAllRounderSeed: 240,
  championshipActualSeed: 0,
  championshipProvisionalBaseline: 500,
  canonicalRanksSummary:
    '100 Canonical ELO Ranks & Divisions across the 20-ELO Rating Ecosystem (60 Arena Tiers [12 tiers × 5 core arenas] + 40 Non-Arena Tiers)',
  nonMonotonicPolicy:
    'All 20 tracks (TRK-01 to TRK-20) are dynamic and non-monotonic — every rating can both increase and decrease based on performance, accuracy, or system audits.',
  tracks: [
    {
      range: 'TRK-01 – TRK-05',
      label: '5 Arena General ELOs (Subject Arenas #01–#04 + Mixed #05)',
      seed: 200,
      note: 'Non-monotonic. TRK-05 Mixed Olympiad General launches Dec 16, 2026 (v1.0 Core); TRK-01–TRK-04 unlock sequentially Mid-Jan – Mar 2027.',
    },
    {
      range: 'TRK-06 – TRK-10',
      label: '5 Arena Expert ELOs (Subject Arenas #01–#04 + Mixed #05)',
      seed: 0,
      note: 'Non-monotonic. TRK-10 Mixed Olympiad Expert unlocks Dec 20, 2026; TRK-06–TRK-09 unlock sequentially Mid-Jan – Mar 2027.',
    },
    {
      range: 'TRK-11 – TRK-15',
      label: '5 Arena Weighted (70/30) ELOs',
      seed: 60,
      note: 'Non-monotonic. Computed as Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) (e.g., General 1850 + Expert 2150 → 2060), with Codeforces-style Provisional Boost during first 3–4 contests & strict anti-smurfing protections.',
    },
    {
      range: 'TRK-16',
      label: 'Overall All-Rounder ELO (10 Tiers: 0–599 to 3000+)',
      seed: 240,
      note: 'Non-monotonic RMS formula: round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2). Governs global standings & Top 128 World Cup qualification.',
    },
    {
      range: 'TRK-17',
      label: 'Championship ELO (BdMO Warm-Up & Finals)',
      seed: 0,
      note: 'Non-monotonic. Actual starting seed is 0; backend applies Codeforces-style 500-baseline provisional calibration for the first 6 contests (reverting to standard rating deltas upon crossing 500+ or completing 6 contests) and feeds TRK-16 via 0.075.',
    },
    {
      range: 'TRK-18',
      label: 'Contribution ELO (General Members Only · Mutually Exclusive with TRK-19)',
      seed: 0,
      note: 'Non-monotonic (can increase or decrease). During contests/hack phases, Find-the-Flaw hacks affect contest points; post-contest outcomes increase TRK-18 on valid hacks and decrease it on failed hacks without triggering Blackhole flags.',
    },
    {
      range: 'TRK-19',
      label: 'HQ Merit ELO (HQ Staff Only · Mutually Exclusive with TRK-18)',
      seed: 0,
      note: 'Non-monotonic Dynamic HQ Governance. System can slash HQ Merit ELO for poor problem-setting or abuse of power; ONLY the Prime Sovereign holds authority to promote, demote, or expel HQ members. HQ contributions credit TRK-19 directly.',
    },
    {
      range: 'TRK-20',
      label: 'Dual-Layer Academy ELO (Group + Member)',
      seed: 0,
      note: 'Non-monotonic. Member Academy ELO contributes its 0.075 bonus to TRK-16 ONLY while academy membership is active, and freezes immediately upon leaving or removal.',
    },
  ],
};

export const NAV_ROUTES = [
  {
    id: 'home',
    index: '01',
    label: '01. Home',
    path: '',
    description: 'Master Roadmap Overview, Live Launch Countdowns & Portal Status',
  },
  {
    id: 'rollout',
    index: '02',
    label: '02. Rollout Timeline (V0–V11)',
    path: 'rollout/',
    description: 'Dedicated Section-by-Section Decimal Releases (Dec 2026 – March 2027)',
  },
  {
    id: 'notices',
    index: '03',
    label: '03. Release Notices & Changelog',
    path: 'notices/',
    description: 'Official Bulletins, Rulebook Amendments & Prime Sovereign Sign-Offs',
  },
  {
    id: 'genesis',
    index: '04',
    label: '04. Early-Bird & Dual-Domain',
    path: 'genesis/',
    description: 'First 500 Cohort Activation Rules, Referrals & Day-1 Dual-Edge Domain Architecture',
  },
  {
    id: 'vision',
    index: '05',
    label: '05. Vision & 8 Spin-Offs',
    path: 'vision/',
    description: 'Year-1 Bootstrapped Economics, 20-Year Holding Group & 14 Federated Portals (1 Core + 13 Subsites)',
  },
];

export const COUNTDOWNS = [
  {
    id: 'bdmo-warmup',
    title: 'BdMO Special Warm-Up Championship (V2.0)',
    targetIso: '2026-12-21T18:00:00+06:00',
    dateLabel: 'December 21, 2026 · 18:00 BST',
    accent: 'cyan',
    summary:
      'Series 2 inaugural BdMO Special Warm-Up Championship operating on Mixed Olympiad (#05) & custom seasonal divisions with TRK-17 Championship ELO (actual Seed 0, 500-baseline provisional calibration for first 6 contests, feeding TRK-16 Seed 240.00 via 0.075).',
    route: 'rollout/#v2-0',
  },
  {
    id: 'top-128-world-cup',
    title: 'Top 128 Annual World Cup & V10.3 Flagship Leap',
    targetIso: '2027-03-31T00:00:00+06:00',
    dateLabel: 'March 31, 2027 · 00:00 BST',
    accent: 'violet',
    summary:
      'Completion of the full V1.0–V10.3 rollout across 14 Federated Portals (1 Core + 13 Subsites) including the 2-month sequential unlock of Arenas #01–#04, Offline PWA, AI Smart Mistake Deck, and the 128 → 64 → 32 → 16 → 8 → Final 4 Annual World Cup Finals.',
    route: 'rollout/#v10-0-to-v10-3',
  },
];

export const SERIES_OVERVIEW = [
  {
    id: 'phase-0',
    code: 'Phase 0 · V0.0–V0.9',
    title: 'Core SDK, Cloudflare Workers Vault, Mixed #05 & Weighted (70/30) / RMS Baseline',
    window: 'Dec 4 – Dec 15, 2026',
    accent: 'cyan',
    status: 'Active Foundation',
    summary:
      'GitHub Pages + Cloudflare Workers (with Secret Vault & Zero GitHub Actions in Live Flow) + Firebase (98% Firestore Read-Shield), GitHub Actions strictly for offline CI & Zero-PII data lake archival, Core Portal (#00) & Mixed Olympiad (#05) provisioning, Weighted (70/30) Seed 60 & TRK-16 RMS Seed 240.00 calibration, and 5×4 Golden Vault audit.',
    highlights: [
      'GitHub Pages + Cloudflare Workers (Secret Vault) + Firebase (98% Read-Shield); Zero GitHub Actions in Live Flow',
      'Core (#00) + Flagship Mixed Olympiad (#05) provisioned; #01–#04 staged for Mid-Jan–Mar',
      'Weighted (70/30) Arena Seed 60, TRK-16 RMS Seed 240.00 & 5×4 Golden Vault audit',
    ],
  },
  {
    id: 'series-1',
    code: 'Series 1 · V1.0–V1.4',
    title: 'Dec 16–19 v1.0 Core Pure General + Mixed #05 & Dec 20 Expert + Forge #10',
    window: 'Dec 16 – Dec 20, 2026',
    accent: 'emerald',
    status: 'Scheduled Launch',
    summary:
      'Dec 16–19 launches v1.0 Core (#00) + Mixed Olympiad (#05) in General Mode only (TRK-05, Seed 200), 2–10p Arena Duels (1–120m), 15m URL Rival, 12 Shadow Bots, Public Standings (#07) & Guidebooks; Dec 20 unlocks Expert Mode (TRK-10, Seed 0; Weighted 70/30 Arena ELO Seed 60) + Arithmo Forge (#10).',
    highlights: [
      'Dec 16–19 (v1.0 Core – V1.3): Pure General + Mixed #05 (TRK-05, Seed 200), Duels, Bots & #07',
      'Dec 20 (V1.4): Expert Mode (TRK-10, Seed 0; Weighted 70/30 Seed 60) + Arithmo Forge (#10)',
      'First 500 Early-Bird Cohorts (2×2 anti-squatting gate) & KaTeX Guidebooks',
    ],
  },
  {
    id: 'series-2',
    code: 'Series 2 · V2.0–V2.2',
    title: 'BdMO Warm-Up, Portal #06 Velocity & December Mixed/Seasonal Only',
    window: 'Dec 21 – Dec 31, 2026',
    accent: 'cyan',
    status: 'Scheduled Launch',
    summary:
      'Throughout December (including the Dec 21–22 BdMO Special Warm-Up Championship with TRK-17 Seed 0 / 500-baseline 6-contest provisional calibration), only Mixed Olympiad (#05) and custom seasonal contests operate while Portal #06 Velocity Engine & T+12h adjudication stabilize.',
    highlights: [
      'V2.0 BdMO Warm-Up & TRK-17 (Seed 0; 500-baseline 6-contest provisional) (Dec 21–22)',
      'V2.1 Portal #06 Velocity Engine (+30s increment, T-30s lock) & Dec Mixed/Seasonal Calendar (Dec 26)',
      'V2.2 Year-End Seasonal Mixed Finale & T+12h Find-the-Flaw Non-Monotonic TRK-18 Calibration (Dec 31)',
    ],
  },
  {
    id: 'series-3',
    code: 'Series 3 · V3.0–V3.2',
    title: 'Socials, Dynamic HQ Governance, Sequential Arenas #01–#04 & QPRT-4',
    window: 'Early Jan – Mar 2027',
    accent: 'violet',
    status: 'Planned Milestone',
    summary:
      'Deploys Arithmo Socials (Portal #11) & Headquarters Core (Portal #12) with Dynamic HQ Merit ELO (TRK-19, non-monotonic, Prime Sovereign exclusive promotion/demotion/expulsion authority & mutual exclusion with TRK-18), 2-month sequential unlock of Arenas #01–#04, and Rolling Last-6 Biometric & QPRT-4 telemetry.',
    highlights: [
      'V3.0 Portal #11 Socials & Portal #12 Dynamic HQ Governance (TRK-19 / Prime Sovereign)',
      'V3.1 2-Month Sequential Unlock of Arenas #01–#04 (#01 NT → #02 Alg → #03 Geo → #04 Comb, Mid-Jan–Mar)',
      'V3.2 Rolling Last-6 Biometric & QPRT-4 Telemetry (Late Jan)',
    ],
  },
  {
    id: 'series-4',
    code: 'Series 4 · V4.0–V7.0',
    title: '42-Engine AI, PAYG Store, Academy TRK-20 & Sunday Mega #01',
    window: 'Feb 2027',
    accent: 'amber',
    status: 'Planned Milestone',
    summary:
      'Introduces the 42-Engine Hybrid AI Core (Portal #08), Subscriptions & Closed-Loop Wallet, Arithmo Academy (Portal #09) with TRK-20 Dual-Layer Academy ELO (0.075 active-membership bonus to TRK-16 Seed 240.00), and Periodic Sunday Mega #01: The Infinite Gauntlet.',
    highlights: [
      'V4.0 42-Engine Hybrid AI (Gemini + Qwen-Math-72B + SymPy)',
      'V5.0 Subscriptions ($2.99/$5.99/$12.99), Wallet & PAYG Store',
      'V6.0–V7.0 Portal #09 Academy TRK-20 (0.075 TRK-16 active bonus) & Sunday Mega #01',
    ],
  },
  {
    id: 'series-5',
    code: 'Series 5 · V8.0–V10.3',
    title: 'Arithmo Database, Offline PWA, Smart Mistake Deck & Top 128 World Cup',
    window: 'March 2027',
    accent: 'emerald',
    status: 'Championship Horizon',
    summary:
      'Completes the 2-month sequential unlock of Subject Arenas #01–#04 alongside Portal #13 Arithmo Database, Offline-First PWA across all 14 Federated Portals (1 Core + 13 Subsites), AI Smart Mistake Deck, and the March 31 Top 128 Annual World Cup.',
    highlights: [
      'V8.0 Portal #13 Arithmo Database & Virtual Practice (Early Mar)',
      'V9.0 14 Federated Portals (1 Core + 13 Subsites) Offline PWA & Smart Mistake Deck (Mid Mar)',
      'V10.0–V10.3 Top 128 Annual World Cup & V10.3 Flagship Leap (Mar 31)',
    ],
  },
];

export const RELEASES = [
  {
    id: 'phase-0',
    version: 'Phase 0',
    series: 'Phase 0',
    seriesId: 'phase-0',
    title: 'Core SDK, Cloudflare Workers Vault, Mixed #05 & Weighted (70/30) / RMS Baseline',
    window: 'Dec 4 – Dec 15, 2026',
    shortDate: 'Dec 4–15',
    status: 'Active Foundation',
    accent: 'cyan',
    summary:
      'Foundational platform spine establishing Arithmo-Core-SDK on GitHub Pages + Cloudflare Workers (Cloudflare Worker Secret Vault, Zero GitHub Actions in Live Flow) + Unified Firebase (98% Firestore Read-Shield; GitHub Actions strictly for offline CI & Zero-PII data lake archival), Core Portal (#00) & Mixed Olympiad (#05) provisioning, Weighted (70/30) Arena Seed 60 & TRK-16 RMS Seed 240.00 schema, and 5×4 Golden Question Bank Vault audit.',
    deliverables: [
      'Arithmo-Core-SDK shared runtime package & unified schema contracts across 14 Federated Portals (1 Core + 13 Subsites)',
      'Edge Stack: GitHub Pages + Cloudflare Workers (Cloudflare Worker Secret Vault) + Unified Firebase (98% Firestore Read-Shield) with Zero GitHub Actions in Live Flow (GitHub Actions strictly for offline CI & Zero-PII data lake archival)',
      'Core Portal (#00) + Flagship Mixed Olympiad (#05) staging; Arenas #01–#04 staged for Mid-Jan–Mar sequential unlock',
      '20-ELO Non-Monotonic Schema (100 Canonical Ranks: 60 Arena Tiers + 40 Non-Arena Tiers): Weighted (70/30) Arena Seed 60, TRK-16 RMS Seed 240.00, and TRK-17 Seed 0 (500-baseline 6-contest provisional)',
      'Co-Founders’ (@rayaantasnim & @jaleeshabib) 5×4 Golden Question Bank Vault manual audit',
    ],
    checklist: [
      'Freeze canonical subfolder-index routing and JSON-LD governance baseline',
      'Verify Zero GitHub Actions in Live Flow, Cloudflare Worker Secret Vault & 98% Firestore Read-Shield',
      'Validate Weighted (70/30) Seed 60, TRK-16 RMS Seed 240.00 & non-monotonic TRK-01–TRK-20 schemas',
      'Lock Early-Bird First 500 ledger schema ahead of Dec 16 v1.0 Core ignition',
    ],
  },
  {
    id: 'v1-0',
    version: 'V1.0',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'v1.0 Core Genesis (#00), Mixed Olympiad (#05 General Only) & Early-Bird Launch',
    window: 'Dec 16, 2026',
    shortDate: 'Dec 16',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Public launch of v1.0 Core Portal (#00) and Flagship Mixed Mathematical Olympiad (#05) running General Mode only (TRK-05, Seed 200; Weighted 70/30 TRK-15 Seed 60, TRK-16 RMS Seed 240.00), with a frictionless guest sandbox, custom @handle sign-up, and First 500 Early-Bird Cohorts.',
    deliverables: [
      'v1.0 Core Portal (#00) + Flagship Mixed Mathematical Olympiad (#05) live in General Mode only (TRK-05, Seed 200)',
      'Pure General + Mixed #05 Dec 16–19 launch window (Subject Arenas #01–#04 held for Mid-Jan–Mar 2027 sequential unlock)',
      'Frictionless guest sandbox mode & custom @handle sign-up with immutable cohort slot timestamping',
      'Early-Bird Cohorts: Founding Singularity 50, Founding Pro 100, and Genesis Wave 500',
    ],
    checklist: [
      'Enforce strict anti-idle activation: at least 2 Rated contests with at least 2 successful solves in each',
      'Initialize TRK-05 General Seed 200, TRK-10 Expert Seed 0, TRK-15 Weighted (70/30) Seed 60, and TRK-16 RMS Seed 240.00',
      'Verify unique @handle collision checks across Unified Firebase Auth',
      'Confirm zero-friction sandbox-to-account progress handoff on v1.0 Core #00 & Mixed #05',
    ],
  },
  {
    id: 'v1-1',
    version: 'V1.1',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Multiplayer Ranked Arena Duel & 15-Min URL Direct Rival Challenge',
    window: 'Dec 17, 2026',
    shortDate: 'Dec 17',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Real-time global pool matchmaking on Mixed Olympiad (#05 General Mode) across 1, 5, 15, 30, 60, or 120 minutes for 2 to 10 players with an infinite unseen/AI stream, paired with 15-minute shareable URL Direct Rival Challenges.',
    deliverables: [
      'Global pool matchmaking across 1, 5, 15, 30, 60, or 120 minutes for 2 to 10 players (Mixed #05 General Mode)',
      'Infinite unseen/AI problem stream awarding +5 to +50 pts with zero negative marks and a 3-level tie-breaker',
      'Pre-paid launch allocation of 50 free duels/month per competitor',
      '15-minute URL Direct Rival Challenge with zero quota deduction on expiry (default Unrated + mutual-consent Rated)',
    ],
    checklist: [
      'Validate 3-level tie-breaker determinism under simultaneous solve submissions',
      'Enforce zero negative marks and dynamic +5 to +50 pts problem weighting',
      'Verify 15-minute challenge link TTL refunds quota cleanly when unaccepted',
      'Require explicit mutual consent before toggling Direct Rival Challenges to Rated',
    ],
  },
  {
    id: 'v1-2',
    version: 'V1.2',
    series: 'Series 1',
    seriesId: 'series-1',
    title: '12 Shadow Bot Gauntlet & Public Standings (Portal #07)',
    window: 'Dec 18, 2026',
    shortDate: 'Dec 18',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Introduces all 12 calibrated Shadow Bot personas spanning 380 to 3140 ELO with human-like solve cadences, a continuous 0–3200+ ELO slider, and live Public Standings on Portal #07 across all 100 Canonical ELO Ranks & Divisions (60 Arena Tiers + 40 Non-Arena Tiers) and all 20 non-monotonic tracks.',
    deliverables: [
      'All 12 calibrated Shadow Bot personas from Spark BOT (380) to Apex BOT (3140) with human-like solve cadences',
      'Exact 0–3200+ ELO opponent slider separating Mandatory Unrated (below live ELO) from 100% Rated (at/above live ELO)',
      'Portal #07 Public Standings displaying 100 Canonical Ranks (60 Arena Tiers + 40 Non-Arena Tiers) across all 20 non-monotonic tracks: General (Seed 200), Expert (Seed 0), Weighted (70/30) Arena ELO (Seed 60), and TRK-16 RMS Overall (Seed 240.00)',
    ],
    checklist: [
      'Lock rating protection rule: matches below competitor live ELO stay Mandatory Unrated',
      'Confirm matches at or above competitor live ELO execute as 100% Rated',
      'Calibrate human-like solve cadence curves across all 12 Shadow Bot personas',
      'Publish Portal #07 Public Standings leaderboards with tabular Weighted (70/30) & TRK-16 RMS telemetry',
    ],
  },
  {
    id: 'v1-3',
    version: 'V1.3',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Free Printable KaTeX Guidebooks & Global Notification Bell',
    window: 'Dec 19, 2026',
    shortDate: 'Dec 19',
    status: 'Scheduled Launch',
    accent: 'emerald',
    summary:
      'Completes the Dec 16–19 Pure General + Mixed #05 launch sprint with free printable KaTeX-typeset Olympiad study guidebooks awarding +2 non-monotonic Contribution ELO (TRK-18, general members only; mutually exclusive with TRK-19) to authors, synchronized with the cross-portal Global Notification Bell.',
    deliverables: [
      'Free printable KaTeX-typeset Olympiad study guidebooks with clean print CSS layouts',
      '+2 Contribution ELO (TRK-18, non-monotonic; general members only) incentive awarded to verified guidebook authors',
      'Cross-portal real-time Global Notification Bell for Dec 20 Expert/Forge & Dec 21 BdMO alerts',
    ],
    checklist: [
      'Verify crisp PDF/print pagination for KaTeX equations and proof boxes',
      'Wire +2 TRK-18 Contribution ELO ledger credit (mutually exclusive with TRK-19 HQ Merit ELO)',
      'Test real-time bell alert synchronization across v1.0 Core #00, Mixed #05 & Standings #07',
    ],
  },
  {
    id: 'v1-4',
    version: 'V1.4',
    series: 'Series 1',
    seriesId: 'series-1',
    title: 'Expert Mode (TRK-10), Weighted (70/30) Arena ELO & Arithmo Forge (Portal #10) Launch',
    window: 'Dec 20, 2026',
    shortDate: 'Dec 20',
    status: 'Flagship Milestone',
    accent: 'cyan',
    summary:
      'Unlocks Expert Mode (TRK-10, Seed 0) on Dec 20—activating the full Weighted (70/30) formula Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) (Seed 60 per Core Arena with Codeforces-style Provisional Boost during first 3–4 contests & anti-smurfing protections; TRK-16 RMS Seed 240.00)—paired with Portal #10 Arithmo Forge.',
    deliverables: [
      'Expert Mode (TRK-10, Seed 0) Deductive Proof Arena: 4 proof segments (Apprentice to Apex), 5-Minute Pre-Contest Contract + T-30s Pre-Match Contract Lock (+1m read lock for latecomers), 2–5 submissions with attempt decay (100%, 50%, 33.3%), 10–50 dynamic pts, 0–7 rubric, +1m increment + upload clock pause, and T+12h Find-the-Flaw hacking (affects contest pts during hack phase; post-contest valid hacks raise TRK-18 & failed hacks lower TRK-18 without Blackhole flags)',
      'Full Weighted (70/30) Arena ELO activation: Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) — Seed 60 (TRK-11–TRK-15, Provisional Boost first 3–4 contests) and TRK-16 RMS Seed 240.00',
      'Portal #10 Arithmo Forge Studio launch (Dec 20): merit-unlocked authoring (1500+ Overall ELO + 6 clean matches) with 5-Pillar Validation (PlagioGuard >75% block, AdversarialRedTeam AI, SymPy Veritas, DifficultyCalibrator, and hardware-isolated COI locks)',
    ],
    checklist: [
      'Activate Weighted (70/30) engine & Provisional Boost (first 3–4 contests, anti-smurfing) across TRK-11–TRK-15 (Seed 60) and TRK-16 RMS (Seed 240.00)',
      'Enforce T-30s Pre-Match Contract Lock & 5-Min Contract (+1m read lock) + T+12h Find-the-Flaw non-monotonic TRK-18 settlement',
      'Open Portal #10 Arithmo Forge Studio on Dec 20 with PlagioGuard (>75% block), SymPy Veritas & COI locks',
      'Stage Dec 21–22 BdMO Special Warm-Up & December custom seasonal problem sets in Forge',
    ],
  },
  {
    id: 'v2-0',
    version: 'V2.0',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Inaugural BdMO Special Warm-Up Championship & Track #17 (Seed 0 / 500-Baseline Provisional)',
    window: 'Dec 21 – Dec 22, 2026',
    shortDate: 'Dec 21–22',
    status: 'Flagship Milestone',
    accent: 'cyan',
    summary:
      'Operates as a custom seasonal Mixed Olympiad (#05) championship across four standalone Bangladesh Mathematical Olympiad divisions, activating TRK-17 Championship ELO (actual starting seed 0, with Codeforces-style 500-baseline provisional calibration for the first 6 contests before standard deltas) contributing via 0.075 to TRK-16 RMS (Seed 240.00).',
    deliverables: [
      'Primary Division: 60m integer-answer format; Junior Division: 75m dual-mode (10/5 pts)',
      'Secondary Division: 100m hybrid checkpoints (5/3 pts) + proof + 2m upload grace; Higher Secondary: 120m hybrid checkpoints + proof + 2m grace',
      'Track #17 Championship ELO: actual starting seed 0 with Codeforces-style 500-baseline provisional calibration for first 6 contests (reverting to standard deltas once crossing 500+ or 6 contests), feeding TRK-16 RMS (Seed 240.00) via 0.075 coefficient',
      'Top-10 profile medals + verified printable digital certificates per division',
    ],
    checklist: [
      'Enforce strict 2-minute proof photo upload grace timer on Secondary & Higher Secondary clocks',
      'Count valid BdMO Warm-Up participation (2+ solves) toward Early-Bird 2×2 qualification',
      'Verify TRK-17 actual Seed 0 + 500-baseline 6-contest provisional calibration & 0.075 feed into TRK-16 RMS (Seed 240.00)',
      'Generate verifiable serial numbers on all Top-10 printable certificates',
    ],
  },
  {
    id: 'v2-1',
    version: 'V2.1',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Portal #06 Contest Engine Velocity & Canonical Rotational Cadence',
    window: 'Dec 26, 2026',
    shortDate: 'Dec 26',
    status: 'Scheduled Launch',
    accent: 'cyan',
    summary:
      'Deploys Portal #06 velocity mechanics (4 upper-capped divisions, T-30s Pre-Match Contract Lock, +30s server increment, Wrong/Skip conditional overtime loops, 3-Strike tab security, T+3h Answer-Key Appeals) running exclusively on Mixed Olympiad (#05) & custom seasonal contests in Dec 2026 before scaling into the full Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows, and Periodic Sunday Mega Arena Contests cadence.',
    deliverables: [
      '4 Codeforces-Div style upper-capped segments (<=1199, <=1799, <=2399, Unlimited) with +10 numeric / +5 MCQ scoring',
      'T-30s Pre-Match Contract Lock, conditional overtime loop (Wrong triggers 1 overtime vs Skip triggers 2 overtimes), and Chess-style +30s server increment',
      '3-Strike tab-focus security enforcement & T+3h Answer-Key Appeal window',
      'Canonical Rotational Cadence: Mixed #05 & custom seasonal rounds in Dec; Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows & Periodic Sunday Mega Arena Contests as #01–#04 unlock Mid-Jan–Mar 2027',
    ],
    checklist: [
      'Audit server-authoritative +30s increment timing, T-30s Pre-Match Contract Lock, and overtime queue routing',
      'Verify 3-Strike tab security auto-flagging and T+3h appeal lockouts',
      'Keep December calendar restricted strictly to Mixed Olympiad (#05) & custom seasonal contests',
      'Pre-wire Portal #06 rotation hooks for Mon–Thu Daily, Fri Flagship, Sat Special & Sunday Mega cadence',
    ],
  },
  {
    id: 'v2-2',
    version: 'V2.2',
    series: 'Series 2',
    seriesId: 'series-2',
    title: 'Year-End Custom Seasonal Mixed Finale & T+12h Adjudication Calibration',
    window: 'Dec 31, 2026',
    shortDate: 'Dec 31',
    status: 'Scheduled Launch',
    accent: 'cyan',
    summary:
      'Concludes the December Mixed-and-Seasonal-only schedule with a Year-End Custom Seasonal Mixed Olympiad (#05) showcase, calibrating 5-level tie-breaker precision and T+12h Find-the-Flaw non-monotonic TRK-18 settlement on the Dec 20 Expert Mode engine.',
    deliverables: [
      'Year-End Custom Seasonal Mixed Olympiad (#05) dual-mode event (General + Dec 20 Expert tracks)',
      'Full end-to-end audit of 5-level tie-breaker precision and 6h room-based Find-the-Flaw (+5 to +20 pts vs -5/+5 pts; valid hacks raise TRK-18, failed hacks lower TRK-18 without Blackhole flags) at T+12h',
      'Verified Weighted (70/30) Arena ELO (TRK-15 Seed 60) & TRK-16 RMS (Seed 240.00) year-end snapshot prior to Jan 2027 expansion',
    ],
    checklist: [
      'Confirm zero single-domain (#01–#04) contests ran during December 2026',
      'Validate T+12h automated proof & hack settlement latency under peak year-end load',
      'Verify Weighted (70/30) Arena ELO & TRK-17 (Seed 0 / 500-baseline) 0.075 feed into TRK-16 RMS (Seed 240.00)',
    ],
  },
  {
    id: 'v3-0',
    version: 'V3.0',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Arithmo Socials (Portal #11) & Dynamic Headquarters Governance (Portal #12)',
    window: 'Early Jan 2027',
    shortDate: 'Early Jan',
    status: 'Planned Milestone',
    accent: 'violet',
    summary:
      'Launches community KaTeX blogging (Blog-to-Lab +5 TRK-18 for general members), 2000+ Q&A on Portal #11, and Dynamic Headquarters Governance on Portal #12 governed by non-monotonic Dynamic HQ Merit ELO (TRK-19, mutually exclusive with TRK-18) with Prime Sovereign exclusive authority.',
    deliverables: [
      'Portal #11 Arithmo Socials: KaTeX mathematical blogs (Blog-to-Lab +5 ELO) & 2000+ Q&A forum',
      'Dual-Track Appeals workflow routing technical disputes & conduct reviews',
      'Portal #12 Headquarters Core: Dynamic HQ Merit ELO (TRK-19, HQ staff only; mutually exclusive with TRK-18 Contribution ELO for general members)',
      'Non-monotonic Dynamic Governance: system audits can slash TRK-19 HQ Merit ELO for poor problem-setting or abuse of power, while ONLY the Prime Sovereign (Tier 5) holds authority to promote, demote, or expel HQ members',
    ],
    checklist: [
      'Enforce mutual exclusion: general members hold TRK-18 (no TRK-19); HQ staff hold TRK-19 (no TRK-18)',
      'Connect Blog-to-Lab +5 ELO reward verification to published KaTeX notebooks',
      'Implement immutable audit trail ensuring ONLY Prime Sovereign (Tier 5) promotes, demotes, or expels HQ members',
    ],
  },
  {
    id: 'v3-1',
    version: 'V3.1',
    series: 'Series 3',
    seriesId: 'series-3',
    title: '2-Month Sequential Unlock of Subject Arenas (#01–#04)',
    window: 'Mid Jan – Mar 2027',
    shortDate: 'Mid Jan–Mar',
    status: 'Sequential Rollout',
    accent: 'violet',
    summary:
      'Unlocks the remaining 4 single-domain Subject Arenas one by one sequentially over a 2-month rollout window starting Mid-January 2027 (#01 Number Theory → #02 Algebra → #03 Geometry → #04 Combinatorics & Permutation), initializing each with General Seed 200, Expert Seed 0, and Weighted (70/30) Arena ELO Seed 60.',
    deliverables: [
      'Sequential 2-month single-domain unlock starting Mid-January 2027: #01 Number Theory → #02 Algebra → #03 Geometry → #04 Combinatorics & Permutation',
      'Per-arena ELO initialization: General Tracks (TRK-01–04) Seed 200, Expert Tracks (TRK-06–09) Seed 0, and Weighted (70/30) Arena ELOs (TRK-11–14) Seed 60 (with Provisional Boost first 3–4 contests)',
      'Progressive activation of Mon–Thu Daily Arena Rounds, Fri Flagship Rounds & Sat Special Windows on Portal #06 as each Subject Arena unlocks',
      'Full 5-arena RMS aggregation (TRK-11–TRK-15, baseline Seed 60) feeding TRK-16 Overall All-Rounder ELO (Seed 240.00)',
    ],
    checklist: [
      'Gate each sequential arena unlock on Portal #10 Arithmo Forge 5-pillar problem bank readiness',
      'Activate General (Seed 200), Expert (Seed 0), and Weighted (70/30) Arena (Seed 60) ledgers per domain launch',
      'Connect each newly unlocked domain arena to Mon–Thu Daily Arena Rounds & Fri Flagship / Sat Special Windows',
      'Verify TRK-16 RMS formula (Seed 240.00) balance as all 4 single-domain arenas complete rollout',
    ],
  },
  {
    id: 'v3-2',
    version: 'V3.2',
    series: 'Series 3',
    seriesId: 'series-3',
    title: 'Adaptive Rolling Last-6 Biometric & QPRT-4 Telemetry',
    window: 'Late Jan 2027',
    shortDate: 'Late Jan',
    status: 'Planned Milestone',
    accent: 'violet',
    summary:
      'Deploys computer-vision handwriting watermark verification matched against a competitor’s Rolling Last 6 Submissions/Contests, per-handle problem shuffling, and hidden P4A tracking tokens.',
    deliverables: [
      'Computer-vision handwriting watermark verification comparing against Rolling Last 6 Submissions/Contests',
      'Per-handle deterministic problem shuffling & parameter perturbation',
      'QPRT-4 behavioral telemetry and hidden P4A anti-leak tracking tokens',
    ],
    checklist: [
      'Calibrate Rolling Last-6 handwriting baseline embeddings to prevent false positives',
      'Embed unique per-handle P4A tokens in rendered problem assets',
      'Verify per-handle problem order shuffling without breaking tie-breaker fairness',
    ],
  },
  {
    id: 'v4-0',
    version: 'V4.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: '42-Engine Hybrid AI Core (Portal #08) & Zero-Copy Genome',
    window: 'Early Feb 2027',
    shortDate: 'Early Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Unified Gemini + Qwen-Math-72B + SymPy 42-micro-engine pipeline on Portal #08 featuring an in-chat dual-model selector and Zero-Copy Mathematical Genome synthesis.',
    deliverables: [
      'Unified Gemini + Qwen-Math-72B + SymPy 42-micro-engine mathematical orchestration pipeline',
      'In-chat dual-model selector allowing instant comparison between heuristic & symbolic reasoning paths',
      'Zero-Copy Mathematical Genome synthesis profiling individual strength/weakness vectors across olympiad tags',
    ],
    checklist: [
      'Route algebraic equivalence & proof checking through deterministic SymPy verification',
      'Verify zero-copy genome updates immediately after rated & practice completions',
      'Stress-test dual-model selector latency across all 42 micro-engines',
    ],
  },
  {
    id: 'v5-0',
    version: 'V5.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Paid Subscriptions, Closed-Loop Wallet & Multi-Arena PAYG Store',
    window: 'Mid Feb 2027',
    shortDate: 'Mid Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Activates Plus ($2.99), Pro ($5.99), and Singularity ($12.99) tiers, the Closed-Loop Arithmo Wallet (+10% top-up bonus), zero-expiration PAYG packs across every arena, and $1.99 (Free for Pro) lifetime-once Custom Friend Badge gifts.',
    deliverables: [
      'Paid subscription tiers: Plus ($2.99), Pro ($5.99), and Singularity ($12.99)',
      'Closed-Loop Arithmo Wallet offering an automatic +10% top-up bonus',
      'Zero-expiration Pay-As-You-Go (PAYG) credit packs usable across every arena',
      '$1.99 (Free for Pro) lifetime-once Custom Friend Badge gift system',
    ],
    checklist: [
      'Honor Early-Bird First 500 free-tier reward redemptions for qualified 2×2 cohorts',
      'Verify zero-expiration persistence on all PAYG pack balances',
      'Enforce lifetime-once cap on Custom Friend Badge gifts ($1.99 / Free for Pro)',
    ],
  },
  {
    id: 'v6-0',
    version: 'V6.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Arithmo Academy Arena (Portal #09) & TRK-20 Dual-Layer Academy ELO',
    window: 'Third Week Feb 2027',
    shortDate: 'Wk 3 Feb',
    status: 'Major Release',
    accent: 'amber',
    summary:
      'Institutional & academy guild arena featuring dual-handle isolation (@user-academy), Pop-Up KYB verification, the non-monotonic 20th ELO System (TRK-20 Group + Member Academy ELO contributing its 0.075 bonus to TRK-16 ONLY while membership is active, freezing immediately upon leaving or removal), 3 upper-capped divisions, Fastest First-Solve Lockout clashes, and internal academy contests.',
    deliverables: [
      'Portal #09 Arithmo Academy Arena with dual-handle isolation (@user-academy) & Pop-Up KYB verification',
      'TRK-20 Dual-Layer Academy ELO (Group + Member, non-monotonic): Member Academy ELO contributes its 0.075 bonus to TRK-16 RMS (Seed 240.00) ONLY while academy membership is active, and freezes immediately upon leaving or removal',
      '3 upper-capped divisions: Rising Guild (<=5499), Premier League (<=8999), Sovereign Citadel (Unlimited)',
      'Fastest First-Solve Lockout team clashes & private internal academy contests',
    ],
    checklist: [
      'Enforce strict dual-handle isolation between personal @handle and @user-academy profiles',
      'Verify 0.075 active-membership TRK-16 bonus and immediate freeze upon leaving or removal',
      'Test real-time Fastest First-Solve Lockout state synchronization across guild brackets',
    ],
  },
  {
    id: 'v7-0',
    version: 'V7.0',
    series: 'Series 4',
    seriesId: 'series-4',
    title: 'Periodic Sunday Mega #01: The Infinite Gauntlet & Total + 1 Audit',
    window: 'Late Feb 2027',
    shortDate: 'Late Feb',
    status: 'Flagship Event',
    accent: 'amber',
    summary:
      'Flagship 60-minute zero-dashboard AI speed-run (max 3 tries, permanent skip, GitHub-style ×N stacking medals) backed by the 4-stage audit and Total + 1 backup problem auto-fix pipeline on the Periodic Sunday Mega Arena Contests cadence.',
    deliverables: [
      'Flagship 60-minute zero-dashboard AI speed-run: Periodic Sunday Mega #01 — The Infinite Gauntlet',
      'Max 3 submission tries per problem, permanent skip mechanic, and GitHub-style ×N stacking medals',
      '4-stage pre-contest audit & Total + 1 backup problem instant auto-fix pipeline',
    ],
    checklist: [
      'Pre-stage Total + 1 backup problem in sealed standby for instant swap on anomaly detection',
      'Enforce zero-dashboard isolation mode during the 60-minute Gauntlet window',
      'Render GitHub-style ×N stacking medals on qualifying competitor profiles',
    ],
  },
  {
    id: 'v8-0',
    version: 'V8.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: '14th Portal: Arithmo Database (Portal #13) & Virtual Practice',
    window: 'Early March 2027',
    shortDate: 'Early Mar',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Complete post-embargo archive of all contests (including internal academy rounds) plus IMO/Putnam/RMM/BMO/BdMO sets, strict <3 quorum sealed-vault protection, 100% free problem viewing, and Codeforces-style Virtual Practice.',
    deliverables: [
      'Portal #13 Arithmo Database: post-embargo archive of all contests (including internal academy rounds) + IMO, Putnam, RMM, BMO & BdMO sets',
      'Strict <3 quorum sealed-vault protection preventing premature leaks of small-cohort sets',
      '100% free problem viewing & Codeforces-style timed Virtual Practice via quota or PAYG',
    ],
    checklist: [
      'Enforce strict <3 participant quorum lock on sealed-vault archival exposure',
      'Ensure 100% free read access to every post-embargo problem statement',
      'Support full Codeforces-style ghost leaderboard replay during Virtual Practice',
    ],
  },
  {
    id: 'v9-0',
    version: 'V9.0',
    series: 'Series 5',
    seriesId: 'series-5',
    title: '14 Federated Portals (1 Core + 13 Subsites) Offline-First PWA & AI Smart Mistake Deck',
    window: 'Mid March 2027',
    shortDate: 'Mid Mar',
    status: 'Major Release',
    accent: 'emerald',
    summary:
      'Unifies all 14 Federated Portals (1 Core + 13 Subsites), completing the 2-month sequential unlock of Subject Arenas #01–#04 with Service Workers + IndexedDB ChronoVault blackout resilience, T-15m contest push alerts, and 7-day spaced-repetition flashcard synthesis from missed Olympiad tags.',
    deliverables: [
      '14 Federated Portals (1 Core + 13 Subsites) Offline-First PWA powered by Service Workers & IndexedDB ChronoVault blackout resilience',
      'T-15m push notification alerts prior to registered rated & Sunday Mega rounds',
      'AI Smart Mistake Deck generating 7-day spaced-repetition flashcards from missed Olympiad tags',
    ],
    checklist: [
      'Verify zero-loss IndexedDB ChronoVault draft persistence during network blackouts',
      'Test T-15m web-push subscription permissions & scheduled delivery',
      'Tune 7-day spaced-repetition intervals against Zero-Copy Mathematical Genome tags',
    ],
  },
  {
    id: 'v10-0-to-v10-3',
    version: 'V10.0 – V10.3',
    series: 'Series 5',
    seriesId: 'series-5',
    title: 'Top 128 Annual World Cup & V10.3 Flagship Leap',
    window: 'March 31, 2027',
    shortDate: 'Mar 31, 2027',
    status: 'Flagship Finale',
    accent: 'cyan',
    summary:
      'Marks completion of the full V1.0–V10.3 rollout across all 14 Federated Portals (1 Core + 13 Subsites) via Weighted (70/30) Arena ELO (Seed 60) and TRK-16 RMS (Seed 240.00) on the Dual-Edge Custom .com + GitHub Pages architecture, culminating in the 128 → 64 → 32 → 16 → 8 → Final 4 Annual World Cup.',
    deliverables: [
      'Completion of the full V1.0–V10.3 Year-1 rollout across all 14 Federated Portals (1 Core + 13 Subsites)',
      'Full integration of Offline-First PWA & V10.3 AI Smart Mistake Deck across Dual-Edge Custom .com + GitHub Pages',
      'Top 128 Annual World Cup single-elimination bracket: 128 → 64 → 32 → 16 → 8 → Final 4',
      'Rotating Golden Crown champion distinction & Top-8 verified printable certificates',
    ],
    checklist: [
      'Verify zero-downtime Dual-Edge Custom .com + GitHub Pages telemetry across Season-1 championship load',
      'Seed Top 128 World Cup qualifiers from TRK-16 RMS (Seed 240.00) global standings',
      'Issue Rotating Golden Crown & Top-8 printable certificates upon Final 4 completion',
    ],
  },
  {
    id: 'v11-0-plus',
    version: 'V11.0+',
    series: 'Horizon',
    seriesId: 'horizon',
    title: '20-Year Holding Horizon & 8 Autonomous Spin-Offs',
    window: 'Post-March 2027',
    shortDate: 'Post-Mar 2027',
    status: 'Long-Term Horizon',
    accent: 'violet',
    summary:
      'Long-horizon expansion across Olympiad Edge’s 8 specialized autonomous spin-off verticals on a 20-year bootstrapped holding trajectory while keeping core student arenas 100% Free Forever.',
    deliverables: [
      '8 autonomous spin-off verticals operating under the Olympiad Edge 20-Year Holding Group',
      'Permanent commitment keeping all core student Olympiad arenas 100% Free Forever',
      'Cross-border institutional licensing, symbolic AI R&D & olympiad publishing scale',
    ],
    checklist: [
      'Lock 100% Free Forever core student arena charter across all spin-off charters',
      'Establish independent governance & P&L autonomy for all 8 spin-off companies',
      'Continue compounding 14 Federated Portals (1 Core + 13 Subsites) infrastructure post-Season 1 World Cup finale',
    ],
  },
];

export const EARLY_BIRD_RULE = {
  headline: 'Strict Anti-Squatting Activation Gate (2×2 Rule)',
  requirement:
    'Simply registering an account does NOT lock in a scarce early-bird seat. To prevent bot squatting, every user in the First 500 Cohorts (Founding Singularity 50, Founding Pro 100, and Genesis Wave 500) must participate in at least 2 Rated contests AND achieve at least 2 successful solves in each of those 2 contests before their permanent profile badge and free subscription tier activate.',
  minContests: 2,
  minSolvesPerContest: 2,
  eligibleStartingWith: 'V1.0 Mixed #05 General (Dec 16) & V2.0 BdMO Warm-Up (Dec 21–22, 2026)',
  deadlineWindow: 'Prior to March 31, 2027 Top 128 Annual World Cup Finale',
};

export const EARLY_BIRD_COHORTS = [
  {
    id: 'singularity-50',
    cohortLabel: 'Cohort 01',
    name: 'Founding Singularity 50',
    ranks: 'First 50 Qualifying @handles (#01–#50)',
    capacity: 50,
    accent: 'cyan',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Founding Singularity 50',
    tierReward: '3 Months FREE Singularity ($12.99/mo value)',
    reward:
      'Permanent Founding Singularity 50 legacy badge + 3 Months FREE Singularity ($12.99/mo value: unlimited 2x AI, 150/mo Shadow Bots, unlimited duels & private rooms).',
  },
  {
    id: 'founding-pro-100',
    cohortLabel: 'Cohort 02',
    name: 'Founding Pro 100',
    ranks: 'Next 100 Qualifying @handles (#51–#150)',
    capacity: 100,
    accent: 'violet',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Founding Pro 100',
    tierReward: '3 Months FREE Pro ($5.99/mo value)',
    reward:
      'Permanent Founding Pro 100 legacy badge + 3 Months FREE Pro ($5.99/mo value: 150 monthly AI queries, 50/mo unbounded Shadow Bots, 20 daily duels & V10.3 Smart Mistake Deck).',
  },
  {
    id: 'genesis-wave-500',
    cohortLabel: 'Cohort 03',
    name: 'Genesis Wave 500',
    ranks: 'Next 350 Qualifying @handles (#151–#500)',
    capacity: 350,
    accent: 'emerald',
    activationRule: '>= 2 Rated Contests & >= 2 Successful Solves Each',
    badgeName: 'Genesis Wave 500',
    tierReward: '1 Month FREE Plus ($2.99/mo value)',
    reward:
      'Permanent Genesis Wave 500 legacy badge + 1 Month FREE Plus ($2.99/mo value).',
  },
  {
    id: 'founding-academies-5',
    cohortLabel: 'Cohort 04',
    name: 'First 5 Founding Academies',
    ranks: 'First 5 KYB-Verified Academies',
    capacity: 5,
    accent: 'amber',
    activationRule: 'Pass Pop-Up KYB Institutional Verification',
    badgeName: 'Founding Academy Partner',
    tierReward: '25% OFF for 3 Months',
    reward:
      '25% OFF for 3 Months across Academy General ($29.99), Premium ($49.99), Supreme ($79.99), or Enterprise tiers after passing Pop-Up KYB verification.',
  },
];

export const LEGACY_MEDALS = [
  {
    id: 'pioneer-contestant',
    name: 'Pioneer Contestant',
    accent: 'cyan',
    category: 'Historic Event Medal · GitHub-Style ×N Stacking',
    criteria: 'Participating in Arithmo-Edge’s historic 1st rated contest.',
  },
  {
    id: 'harbinger-champion',
    name: 'Harbinger Champion',
    accent: 'amber',
    category: 'Podium Medal · Top 3',
    criteria: 'Top 3 finishers in Arithmo-Edge’s historic 1st rated contest.',
  },
  {
    id: 'bdmo-vanguard',
    name: 'BdMO Vanguard & BdMO Warm-Up Medalist',
    accent: 'cyan',
    category: 'Championship Medal · Dec 21–22, 2026',
    criteria: 'Competing and placing in the inaugural Dec 21–22, 2026 BdMO Special Warm-Up Championship across Primary, Junior, Secondary, or Higher Secondary divisions.',
  },
  {
    id: 'first-blood-bug-hunter',
    name: 'First Blood / Alpha Bug Hunter',
    accent: 'emerald',
    category: 'Security & Integrity Medal + $0.99 Token Pack',
    criteria: 'Reporting verified bugs within the first 15 days of launch, awarded alongside a $0.99 token pack.',
  },
  {
    id: 'gauntlet-pioneer',
    name: 'Gauntlet Pioneer',
    accent: 'amber',
    category: 'Mega Event Medal · Feb 2027',
    criteria: 'Competing in the inaugural Feb 2027 Sunday Mega #01: The Infinite Gauntlet (60-minute zero-dashboard AI speed-run).',
  },
  {
    id: 'genesis-patron',
    name: 'Genesis Patron',
    accent: 'violet',
    category: 'Early Supporter · First 100 Paid Subscribers',
    criteria: 'Awarded permanently to the first 100 paid subscribers across Plus ($2.99), Pro ($5.99), or Singularity ($12.99).',
  },
  {
    id: 'custom-friend-badge',
    name: 'Custom Friend Badge Gifts',
    accent: 'violet',
    category: '$1.99 (Free for Pro / Singularity)',
    criteria: 'Gift a custom profile badge to a peer ($1.99, or Free for Pro/Singularity members) — strictly capped at 1 lifetime custom badge per friend.',
  },
];

export const REFERRAL_PROTOCOL = {
  title: 'Verified Referral Milestone (+$2.00 Arithmo Wallet Credit)',
  summary:
    'Invite 3 friends — once all 3 verify Gmail SSO and complete at least 1 rated contest or guest duel, +$2.00 closed-loop Arithmo Wallet credit posts automatically.',
  steps: [
    'Share your verified @handle referral link across study groups or peer circles.',
    'Each of the 3 invited friends signs in via verified Gmail SSO.',
    'Each referred friend completes at least 1 rated contest or guest duel.',
    '+$2.00 closed-loop Arithmo Wallet credit posts automatically for PAYG packs or subscriptions.',
  ],
};

export const DUAL_DOMAIN_ARCHITECTURE = {
  launchStatus: 'Live from Day 1 (December 2026 Public Launch)',
  githubPagesPromise:
    'The canonical custom .com production domain is active right from initial public launch in December 2026, operating seamlessly alongside all 14 Federated Portals (1 Core + 13 Subsites) on arithmo-edge.github.io.',
  productionSync:
    'Dual-Edge Custom .com + GitHub Pages + Cloudflare Workers (Secret Vault, Zero GitHub Actions in Live Flow) + Firebase (98% Read-Shield) keeps Auth sessions, Weighted (70/30) Arena ELO (Seed 60), TRK-16 RMS (Seed 240.00), and Early-Bird badges synchronized via Arithmo-Core-SDK.',
};

export const RELEASE_NOTICES = [
  {
    id: 'notice-2026-01',
    code: 'NOTICE-2026-01',
    date: 'Dec 4, 2026',
    versionTag: 'Phase 0',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'cyan',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Weighted (70/30) Arena ELO, TRK-16 RMS (Seed 240.00), Non-Monotonic Policy & <3 Quorum Seal',
    summary:
      'Ratifies the 20-ELO non-monotonic ecosystem (100 Canonical Ranks: 60 Arena Tiers + 40 Non-Arena Tiers), Weighted (70/30) Arena ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) (Seed 60, Provisional Boost first 3–4 contests), TRK-16 RMS Seed 240.00, Zero GitHub Actions in Live Flow, and <3 quorum vault sealing.',
    details: [
      'Weighted (70/30) Arena ELO: Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) — TRK-01–05 Seed 200, TRK-06–10 Seed 0, TRK-11–15 Seed 60 (Codeforces-style Provisional Boost first 3–4 contests + anti-smurfing protections).',
      'TRK-16 RMS Overall All-Rounder (Seed 240.00): round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2).',
      'Global Non-Monotonic Policy: All 20 tracks (TRK-01 to TRK-20) are dynamic and non-monotonic, with mutual exclusion between TRK-18 (General members) and TRK-19 (HQ staff).',
      'Edge Stack & Vault Seal: GitHub Pages + Cloudflare Workers (Secret Vault) + Firebase (98% Read-Shield) with Zero GitHub Actions in Live Flow (offline CI & Zero-PII data lake archival only), plus <3 quorum vault sealing.',
    ],
  },
  {
    id: 'notice-2026-02',
    code: 'NOTICE-2026-02',
    date: 'Dec 4, 2026',
    versionTag: 'V1.0',
    category: 'Security & Integrity Patch',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Early-Bird Cohort Anti-Squatting Gate & Dec 16 v1.0 Core Pure General Launch',
    summary:
      'Opens v1.0 Core Portal (#00) and Mixed Olympiad (#05) in General Mode only (TRK-05, Seed 200) for Dec 16–19, while enforcing that the first 500 sign-ups (Founding Singularity 50, Founding Pro 100, Genesis Wave 500) complete at least 2 Rated contests with at least 2 successful solves in each to unlock legacy badges and free tiers.',
    details: [
      'Dec 16–19 v1.0 Core Pure General Launch: Core (#00) + Mixed (#05) General Mode only (TRK-05, Seed 200) active prior to Dec 20 Expert Mode unlock.',
      'Zero passive squatting: Cohort slots reserve queue position only until active competition is verified.',
      '2×2 Threshold: Requires >= 2 Rated contests with >= 2 valid solves in each contest.',
      'Reward Release: Legacy profile badges and Founding free-tier subscription grants unlock automatically upon checkpoint verification.',
    ],
  },
  {
    id: 'notice-2026-03',
    code: 'NOTICE-2026-03',
    date: 'Dec 4, 2026',
    versionTag: 'V1.1',
    category: 'Feature Release',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Multiplayer Ranked Arena Duel (1–120m) & 15-Min URL Rival Protocol',
    summary:
      'Launches Dec 17 on v1.0 Core #00 & Mixed Olympiad #05 (General Mode): expands pool duels to 2–10 players across 1, 5, 15, 30, 60, or 120 minutes with infinite unseen/AI problem streams (+5 to +50 pts, zero negative marks, 3-level tie-breaker) and extends URL Direct Rival invite links to 15 minutes (0 quota loss on expiry).',
    details: [
      'Matchmaking Matrix: Supports 1, 5, 15, 30, 60, or 120-minute durations for 2 to 10 simultaneous players.',
      'Infinite Unseen/AI Stream: +5 to +50 pts dynamic scoring with zero negative marks and deterministic 3-level tie-breaker.',
      'Pre-Paid Launch Allocation: 50 free duels/month included across active accounts.',
      '15-Min Direct Rival URL: Zero quota deduction if link expires unaccepted; defaults to Unrated with mutual-consent Rated option.',
    ],
  },
  {
    id: 'notice-2026-04',
    code: 'NOTICE-2026-04',
    date: 'Dec 4, 2026',
    versionTag: 'V2.0',
    category: 'Feature Release',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'cyan',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'BdMO Special Warm-Up Championship & Track #17 (Seed 0 / 500-Baseline Provisional)',
    summary:
      'Establishes separate academic divisions for the Dec 21–22, 2026 custom seasonal Mixed Championship (Primary 60m integer, Junior 75m dual-mode 10/5 pts, Secondary 100m hybrid checkpoints + proof + 2m upload grace, Higher Secondary 120m hybrid checkpoints + proof + 2m grace), TRK-17 Championship ELO (actual Seed 0 with 500-baseline provisional calibration for first 6 contests, feeding TRK-16 RMS Seed 240.00 via 0.075), and Top-10 printable certificates.',
    details: [
      '4 Standalone Divisions: Primary (60m integer), Junior (75m dual-mode 10/5 pts), Secondary (100m hybrid 5/3 pts + proof + 2m grace), Higher Secondary (120m hybrid + proof + 2m grace).',
      'Track #17 Calibration: Actual starting seed is 0; backend applies Codeforces-style 500-baseline provisional calibration for the first 6 contests (reverting to standard deltas once crossing 500+ or 6 contests), feeding TRK-16 RMS (Seed 240.00) via 0.075.',
      'Recognition Artifacts: Top-10 profile medals plus cryptographically verifiable printable digital certificates.',
    ],
  },
  {
    id: 'notice-2026-05',
    code: 'NOTICE-2026-05',
    date: 'Dec 4, 2026',
    versionTag: 'V1.4 · V2.1 – V2.2',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Dec 2026 Genesis & BdMO',
    accent: 'violet',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Dec 20 Expert Mode (TRK-10), Weighted (70/30) ELO & Dynamic HQ Governance',
    summary:
      'Unlocks Expert Mode (TRK-10, Seed 0) on Dec 20, 2026—activating Weighted (70/30) Arena ELO (Seed 60, Provisional Boost first 3–4 contests), TRK-16 RMS (Seed 240.00), T-30s Pre-Match Contract Lock & 5-Min Contract (+1m read lock), 0–7 rubric, +1m increment + upload clock pause, and T+12h Find-the-Flaw non-monotonic TRK-18 settlement—followed by Dec 26 Portal #06 velocity & Dynamic HQ Merit ELO (TRK-19) governance.',
    details: [
      'Dec 20 Expert Mode (V1.4 / TRK-10 Seed 0): Activates Weighted (70/30) Arena ELO (Seed 60), T-30s Pre-Match Contract Lock + 5-Min Contract (+1m read lock), 2–5 submissions (100%/50%/33.3% decay), 10–50 pts, 0–7 rubric, +1m increment + upload clock pause, and 5-level tie-breaker.',
      'Find-the-Flaw & Non-Monotonic TRK-18: 6h room hacking affects contest points during hack phases; post-contest outcomes raise TRK-18 on valid hacks and decrease TRK-18 on failed hacks without triggering Blackhole flags.',
      'Dec 26 Velocity & Cadence (V2.1–V2.2): +10 numeric / +5 MCQ, Wrong (1 overtime) vs Skip (2 overtimes), +30s increment, 3-Strike tab security, T+3h Appeals; Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows & Periodic Sunday Mega Arena Contests.',
      'Dynamic HQ Merit ELO (TRK-19): Mutually exclusive with TRK-18; system can slash TRK-19 for poor problem-setting or abuse of power, while ONLY the Prime Sovereign (Tier 5) holds authority to promote, demote, or expel HQ members.',
    ],
  },
  {
    id: 'notice-2026-06',
    code: 'NOTICE-2026-06',
    date: 'Dec 4, 2026',
    versionTag: 'V1.4 · V3.1 – V3.2',
    category: 'AI & Engine Calibration',
    windowTag: 'Dec 20 Forge & Jan–Mar Domains',
    accent: 'violet',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Dec 20 Forge (#10), Mid-Jan–Mar Arenas #01–#04 & QPRT-4 Telemetry',
    summary:
      'Launches Portal #10 Arithmo Forge on Dec 20, 2026 (1500+ Overall ELO + 6 clean matches, PlagioGuard >75% block, AdversarialRedTeam AI, SymPy Veritas, COI locks) ahead of major contests; schedules the 2-month sequential unlock of Subject Arenas #01–#04 starting Mid-January 2027; and deploys Late-Jan computer-vision Rolling Last-6 biometric watermarks.',
    details: [
      'Dec 20 Portal #10 Arithmo Forge Launch: Merit authoring at 1500+ Overall ELO + 6 clean matches with 5-Pillar Validation (PlagioGuard >75% block, AdversarialRedTeam AI, SymPy Veritas, DifficultyCalibrator, hardware-isolated COI locks).',
      'Mid-Jan – Mar 2027 Sequential Subject Arena Unlock (V3.1): #01 Number Theory → #02 Algebra → #03 Geometry → #04 Combinatorics & Permutation unlock one by one over 2 months (each General Seed 200, Expert Seed 0, Weighted 70/30 Arena Seed 60).',
      'Adaptive Biometric Watermark (V3.2): Computer-vision ink @handle verification matched against Rolling Last 6 Submissions/Contests, paired with per-handle shuffling and hidden P4A tokens.',
    ],
  },
  {
    id: 'notice-2026-07',
    code: 'NOTICE-2026-07',
    date: 'Dec 4, 2026',
    versionTag: 'V6.0 – V7.0',
    category: 'Rulebook & ELO Amendment',
    windowTag: 'Feb 2027 AI, Academy & Mega',
    accent: 'amber',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'TRK-20 Dual-Layer Academy ELO & Sunday Mega Total + 1 Backup Audit Pipeline',
    summary:
      'Introduces non-monotonic Dual-Layer Academy ELO (TRK-20 Group + Member, where Member Academy ELO contributes its 0.075 bonus to TRK-16 RMS Seed 240.00 ONLY while academy membership is active and freezes immediately upon leaving or removal), 3 upper-capped divisions, Fastest First-Solve Lockout clashes, and Periodic Sunday Mega Total + 1 backup audit.',
    details: [
      'TRK-20 Dual-Layer Academy ELO (V6.0): Non-monotonic Group + Member Academy ELO with @user-academy isolation, Pop-Up KYB verification, and 0.075 active-membership bonus to TRK-16 RMS (Seed 240.00) that freezes immediately upon leaving or removal.',
      'Academy Divisions: Rising Guild (<=5499), Premier League (<=8999), Sovereign Citadel (Unlimited) plus Fastest First-Solve Lockout clashes.',
      'Periodic Sunday Mega #01 (V7.0): 60-minute zero-dashboard AI speed-run (max 3 tries, permanent skip, GitHub-style ×N stacking medals).',
      'Total + 1 Auto-Fix Pipeline: 4-stage pre-contest audit holding 1 sealed backup problem per set for instant Gemini-assisted replacement.',
    ],
  },
  {
    id: 'notice-2026-08',
    code: 'NOTICE-2026-08',
    date: 'Dec 4, 2026',
    versionTag: 'V8.0 – V10.3',
    category: 'Feature Release',
    windowTag: 'March 2027 Database & World Cup',
    accent: 'emerald',
    signoff: 'Ratified by @rayaantasnim & @jaleeshabib',
    title: 'Portal #13 Universal Archive, Offline PWA & Top 128 Annual World Cup',
    summary:
      'Announces March 2027 deployment of Arithmo Database (Portal #13), quota/PAYG Virtual Practice, Offline-First PWA (ChronoVault), V10.3 AI Smart Mistake Deck, completion of the 2-month #01–#04 Subject Arena unlock, and the March 31, 2027 Top 128 Annual World Cup across our Day-1 Dual-Edge Custom .com + 14 Federated Portals (1 Core + 13 Subsites) network.',
    details: [
      'Arithmo Database (Portal #13): Post-embargo archive of all contests (including internal academy rounds) plus IMO/Putnam/RMM/BMO/BdMO sets, 100% free viewing & Virtual Practice.',
      'Offline-First PWA & Smart Mistake Deck: IndexedDB ChronoVault blackout resilience, T-15m push alerts, and 7-day spaced-repetition flashcards.',
      'Dual-Edge Continuity: Built atop the custom .com domain + all 14 Federated Portals (1 Core + 13 Subsites) on arithmo-edge.github.io unified via Arithmo-Core-SDK.',
      'Top 128 Annual World Cup (March 31, 2027): 128 → 64 → 32 → 16 → 8 → Final 4 knockout bracket governed by TRK-16 RMS (Seed 240.00) global standings.',
    ],
  },
];

export const VISION_ECONOMICS = [
  {
    id: 'year-1-zero-burn',
    badge: 'Year-1 Zero-Burn Foundation · $0 VC Debt',
    title: 'Profitable From Day 1 (~$160–$680/mo Net Profit)',
    metric: '98% Firestore Read-Shield',
    accent: 'emerald',
    description:
      'Runs all 14 Federated Portals (1 Core + 13 Subsites) on GitHub Pages + Cloudflare Workers (Cloudflare Worker Secret Vault, Zero GitHub Actions in Live Flow) + Firebase (98% Firestore Read-Shield, with GitHub Actions strictly for offline CI and Zero-PII data lake archival), and runs Miller-Rabin & BigInt directly on client CPUs.',
    points: [
      'Zero external venture dilution ($0 VC Debt) with positive ~$160–$680/mo Day-1 unit profit',
      'GitHub Pages + Cloudflare Workers (Secret Vault) + Firebase (98% Firestore Read-Shield) with Zero GitHub Actions in Live Flow',
      'Client-side CPU execution for Miller-Rabin primality & arbitrary-precision BigInt math',
      'Sustainable pricing: Pro ($5.99/mo), Singularity ($12.99/mo), PAYG packs & KYB Academy seats',
    ],
  },
  {
    id: 'twenty-year-holding',
    badge: '20-Year Holding Horizon · Olympiad Edge',
    title: '$1.5B–$3.0B Valuation Target at ~75% Operating Margin',
    metric: '$140M–$300M/yr Revenue · $100M–$225M/yr Net Profit',
    accent: 'violet',
    description:
      'Scales across 8 autonomous spin-off verticals to $140M–$300M/yr annual revenue and $100M–$225M/yr net profit (~75% operating margin) while strictly preserving 100% Free Forever rated competition for students worldwide.',
    points: [
      'Olympiad Edge holding structure compounding across 8 specialized spin-off verticals',
      'Target $140M–$300M/yr revenue and $100M–$225M/yr net profit (~75% operating margin)',
      'Long-horizon $1.5B–$3.0B holding group valuation target over 20 years',
      'Ironclad charter: core student rated competitions stay 100% Free Forever worldwide',
    ],
  },
];

export const SPIN_OFF_COMPANIES = [
  {
    id: 'spinoff-01',
    index: '01',
    name: 'AI Reasoning Data & Foundation Model Lab',
    focus: 'Synthetic & human Olympiad corpus built on verified mathematical trajectories.',
    horizon: 'V11.0+ · AI Data & RLHF',
    accent: 'cyan',
    activationTrigger: '250k+ verified SymPy & proof-checked Zero-PII Cold Storage JSONL trajectories.',
    commercialEngine: 'Enterprise dataset licensing + negative RLHF theorem-proving evaluation suites.',
    federationSynergy:
      'Synthesized from Portal #08 (42-Engine Hybrid AI), Portal #10 (Dec 20 Arithmo Forge SymPy Veritas), and Portal #13 (Arithmo Database) proof logs.',
  },
  {
    id: 'spinoff-02',
    index: '02',
    name: 'Zero-Cheat Exam Proctoring SaaS',
    focus: 'B2B Browser Integrity API featuring Module 7 WebRTC Gaze Guard, 3-Axis Audio & QPRT-4 lockdown.',
    horizon: 'V11.0+ · Integrity SaaS',
    accent: 'emerald',
    activationTrigger: '1M+ clean proctored competition & assessment sessions.',
    commercialEngine: 'Turnkey B2B Browser Integrity API & enterprise proctoring SaaS for universities, olympiads, and technical hiring.',
    federationSynergy:
      'Battle-tested in V1.4 Expert Mode (Dec 20), V2.1 General Velocity (3-Strike tab security), and V3.2 Rolling Last-6 Biometric & QPRT-4 telemetry.',
  },
  {
    id: 'spinoff-03',
    index: '03',
    name: 'Global Quant & Tech Talent Recruitment Network',
    focus: 'Verified High-ELO Hiring Bridge connecting elite quantitative firms directly with proven problem solvers.',
    horizon: 'V11.0+ · Talent Bridge',
    accent: 'violet',
    activationTrigger: 'High-density verified 2000+ ELO and Top 128 World Cup competitor pool (Zero-PII opt-in).',
    commercialEngine: 'Opt-in quantitative & deep-tech recruitment placement retainers and verified skill signaling.',
    federationSynergy:
      'Powered by Portal #07 (100 Canonical Ranks across 20 non-monotonic ELOs: Weighted 70/30 Seed 60, TRK-16 RMS Seed 240.00, TRK-17 Seed 0 / 500-baseline) and Top 128 World Cup rankings.',
  },
  {
    id: 'spinoff-04',
    index: '04',
    name: 'Automated Formal Math & Code Verification Engine',
    focus: 'AxiomCheck + SymPy symbolic verification cloud API for automated proof and logic auditing.',
    horizon: 'V11.0+ · Formal Verification API',
    accent: 'amber',
    activationTrigger: 'Production-scale symbolic equivalence & formal proof verification throughput.',
    commercialEngine: 'Cloud API metering for EdTech platforms, AI research labs, and formal code/logic auditing.',
    federationSynergy:
      'Extracted directly from V1.4 Dec 20 Arithmo Forge SymPy Veritas validation gates and V4.0 42-Engine Hybrid AI deterministic solvers.',
  },
  {
    id: 'spinoff-05',
    index: '05',
    name: 'Global Institutional LMS & Accredited Digital University',
    focus: 'White-label Academy Arena (Portal #09) institutional network and accredited math curricula.',
    horizon: 'V11.0+ · Institutional LMS',
    accent: 'cyan',
    activationTrigger: '1,000+ onboarded KYB-verified academies.',
    commercialEngine: 'White-label institutional LMS licensing, Academy seat subscriptions, and accredited digital diplomas.',
    federationSynergy:
      'Scales V6.0 Portal #09 (Arithmo Academy Arena), Pop-Up KYB verification, and the non-monotonic TRK-20 Dual-Layer Academy ELO framework.',
  },
  {
    id: 'spinoff-06',
    index: '06',
    name: 'Competitive Math E-Sports & Live Broadcasting',
    focus: 'Media & tournament broadcasting arm built around the Top 128 Annual World Cup and Bullet Blitz showcases.',
    horizon: 'V11.0+ · Media & E-Sports',
    accent: 'amber',
    activationTrigger: 'Global Top 128 Annual World Cup & seasonal Sunday Mega live audiences.',
    commercialEngine: 'Tournament broadcast sponsorships, live commentary productions, and collegiate/national league partnerships.',
    federationSynergy:
      'Anchored in V1.1 Bullet Blitz duels, V7.0 Periodic Sunday Mega #01: The Infinite Gauntlet, and V10.3 Top 128 Annual World Cup.',
  },
  {
    id: 'spinoff-07',
    index: '07',
    name: 'Decentralized Research & Academic Publishing Network',
    focus: 'Peer-reviewed Olympiad monographs, KaTeX guidebooks, and open problem journals.',
    horizon: 'V11.0+ · Academic Press',
    accent: 'emerald',
    activationTrigger: 'Verified KaTeX guidebook library & high-ELO Blog-to-Lab research contributions.',
    commercialEngine: 'Institutional journal subscriptions, printed/digital Olympiad monographs, and open-research grants.',
    federationSynergy:
      'Powered by V1.3 Printable KaTeX Guidebooks (+2 TRK-18 Contribution ELO) and V3.0 Portal #11 Arithmo Socials (Blog-to-Lab +5 ELO).',
  },
  {
    id: 'spinoff-08',
    index: '08',
    name: 'Cognitive Analytics & Neuro-Learning Health-Tech API',
    focus: 'Spaced-repetition telemetry and learning-curve diagnostics powered by the V10.3 AI Smart Mistake Deck.',
    horizon: 'V11.0+ · Cognitive Telemetry',
    accent: 'violet',
    activationTrigger: 'Longitudinal spaced-repetition & tag-level error remediation cohorts.',
    commercialEngine: 'B2B cognitive diagnostics API, neuro-learning analytics, and personalized retention licensing.',
    federationSynergy:
      'Built directly atop V4.0 Zero-Copy Mathematical Genome profiles and V9.0–V10.3 Smart Mistake Deck telemetry.',
  },
];

export const PORTAL_MAP_14 = [
  {
    id: '00',
    name: 'Core Landing & Bug Bounty',
    role: 'v1.0 Core entry portal, frictionless guest sandbox, custom @handle onboarding & Alpha Bug Hunter reports.',
    series: 'Phase 0 / v1.0 Core (Dec 16)',
    status: 'Day-1 Active Core',
    category: 'Core Infrastructure',
    accent: 'cyan',
  },
  {
    id: '01',
    name: 'Number Theory',
    role: 'Subject Arena #01 (TRK-01 Seed 200 / TRK-06 Seed 0 / Weighted 70/30 TRK-11 Seed 60) covering divisibility, modular arithmetic & primes.',
    series: 'V3.1 (Mid-Jan – Mar 2027)',
    status: 'Sequential Unlock (1 of 4)',
    category: '5 Core Arenas',
    accent: 'violet',
  },
  {
    id: '02',
    name: 'Algebra',
    role: 'Subject Arena #02 (TRK-02 Seed 200 / TRK-07 Seed 0 / Weighted 70/30 TRK-12 Seed 60) covering polynomials, inequalities & functional equations.',
    series: 'V3.1 (Mid-Jan – Mar 2027)',
    status: 'Sequential Unlock (2 of 4)',
    category: '5 Core Arenas',
    accent: 'violet',
  },
  {
    id: '03',
    name: 'Geometry',
    role: 'Subject Arena #03 (TRK-03 Seed 200 / TRK-08 Seed 0 / Weighted 70/30 TRK-13 Seed 60) covering Euclidean synthesis, inversion & projective geometry.',
    series: 'V3.1 (Mid-Jan – Mar 2027)',
    status: 'Sequential Unlock (3 of 4)',
    category: '5 Core Arenas',
    accent: 'violet',
  },
  {
    id: '04',
    name: 'Combinatorics & Permutation',
    role: 'Subject Arena #04 (TRK-04 Seed 200 / TRK-09 Seed 0 / Weighted 70/30 TRK-14 Seed 60) covering graph theory, invariants & extremal counting.',
    series: 'V3.1 (Mid-Jan – Mar 2027)',
    status: 'Sequential Unlock (4 of 4)',
    category: '5 Core Arenas',
    accent: 'violet',
  },
  {
    id: '05',
    name: 'Mixed Mathematical Olympiad',
    role: 'Flagship Day-1 Arena: General Mode (TRK-05 Seed 200) Dec 16 + Expert Mode (TRK-10 Seed 0) Dec 20 → Weighted (70/30) TRK-15 Seed 60. Anchors all Dec 2026 Mixed & Seasonal contests.',
    series: 'V1.0 (Dec 16) · V1.4 (Dec 20)',
    status: 'Day-1 Mixed Arena',
    category: '5 Core Arenas',
    accent: 'emerald',
  },
  {
    id: '06',
    name: 'Contest Engine & Rotational Calendar',
    role: 'Dec 20 Expert Mode (T-30s Pre-Match Contract Lock, 5m Contract, T+12h), Dec 26 Velocity (+30s, 3-Strike), and Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows & Periodic Sunday Mega cadence.',
    series: 'V1.4 / V2.1 – V2.2',
    status: 'Dec 20 Expert · Dec 26 Velocity',
    category: 'Competition & Standings',
    accent: 'cyan',
  },
  {
    id: '07',
    name: 'Public Standings — 20 Non-Monotonic ELO Leaderboards',
    role: '100 Canonical Ranks (60 Arena Tiers + 40 Non-Arena Tiers): Weighted (70/30) Seed 60, TRK-16 RMS Seed 240.00, TRK-17 Seed 0 (500-baseline 6-contest provisional) & 12 Shadow Bots (380–3140).',
    series: 'V1.2 (Dec 18)',
    status: 'Series 1 Launch',
    category: 'Competition & Standings',
    accent: 'cyan',
  },
  {
    id: '08',
    name: 'Arithmo Personal AI',
    role: '42-Engine Hybrid AI Core (Gemini + Qwen-Math-72B + SymPy), dual-model chat selector & Zero-Copy Genome.',
    series: 'V4.0 (Early Feb 2027)',
    status: 'Series 4 Launch',
    category: 'AI, Forge & Academy',
    accent: 'amber',
  },
  {
    id: '09',
    name: 'Arithmo Academy Arena',
    role: 'Institutional guilds (@user-academy), Pop-Up KYB, TRK-20 Dual-Layer Academy ELO (0.075 active-membership TRK-16 bonus, freezes on leave/removal), Lockout clashes & internal contests.',
    series: 'V6.0 (Week 3 Feb 2027)',
    status: 'Series 4 Launch',
    category: 'AI, Forge & Academy',
    accent: 'amber',
  },
  {
    id: '10',
    name: 'Arithmo Forge Studio',
    role: 'Launches Dec 20, 2026: merit-unlocked authoring (1500+ ELO + 6 clean matches) with PlagioGuard, RedTeam AI, SymPy Veritas & COI locks.',
    series: 'V1.4 (Dec 20, 2026)',
    status: 'Dec 20 Launch',
    category: 'AI, Forge & Academy',
    accent: 'emerald',
  },
  {
    id: '11',
    name: 'Arithmo Socials & Appeals',
    role: 'KaTeX blogs (Blog-to-Lab +5 TRK-18 for general members), 2000+ Q&A forums, Dual-Track Appeals & guidebook publishing.',
    series: 'V3.0 (Early Jan 2027)',
    status: 'Series 3 Launch',
    category: 'Governance & Archive',
    accent: 'violet',
  },
  {
    id: '12',
    name: 'Headquarters War-Room',
    role: 'Dynamic HQ Governance (non-monotonic TRK-19 HQ Merit ELO; mutually exclusive with TRK-18), anti-cheat auditing & Prime Sovereign (Tier 5) exclusive promotion/demotion/expulsion authority.',
    series: 'V3.0 (Early Jan 2027)',
    status: 'Series 3 Launch',
    category: 'Governance & Archive',
    accent: 'violet',
  },
  {
    id: '13',
    name: 'Arithmo Database & Virtual Practice',
    role: 'Post-embargo universal archive (all contests + IMO/Putnam/RMM/BMO/BdMO), <3 quorum seal & Virtual Practice.',
    series: 'V8.0 (Early Mar 2027)',
    status: 'Series 5 Launch',
    category: 'Governance & Archive',
    accent: 'emerald',
  },
];
