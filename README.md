<div align="center">

# Arithmo-Edge: Ecosystem Roadmap & Release Notice Portal

**Canonical Live Portal:** [https://arithmo-edge.github.io/Arithmo-Version/](https://arithmo-edge.github.io/Arithmo-Version/) · **Source Repository:** [rayaantasnim/Arithmo-Version](https://github.com/rayaantasnim/Arithmo-Version) · **Day-1 Dual-Edge:** Custom `.com` + **14 Federated Portals (1 Core + 13 Subsites)** (Live Dec 2026)  
**Powered by Olympiad Edge** · Co-Founded by **Rayaan Tasnim** (`@rayaantasnim`) & **Jalees Habib** (`@jaleeshabib`)

[![Portal Status](https://img.shields.io/badge/Portal_Status-Phase_0_Active-00f0ff?style=flat-square&labelColor=050814)](https://arithmo-edge.github.io/Arithmo-Version/)
[![Rollout Window](https://img.shields.io/badge/Decimal_Rollout-Dec_2026_%E2%80%93_Mar_2027-8b5cf6?style=flat-square&labelColor=050814)](https://arithmo-edge.github.io/Arithmo-Version/rollout/)
[![Release Notices](https://img.shields.io/badge/Official_Bulletins-8_Ratified_Notices-10b981?style=flat-square&labelColor=050814)](https://arithmo-edge.github.io/Arithmo-Version/notices/)
[![Student Arenas](https://img.shields.io/badge/Core_Student_Arenas-100%25_Free_Forever-f59e0b?style=flat-square&labelColor=050814)](https://arithmo-edge.github.io/Arithmo-Version/vision/)

</div>

---

## Live Portal Routes

| Route | Title | Canonical Live URL |
| :--- | :--- | :--- |
| **01. Home** | Master Roadmap Overview & Live Launch Countdowns | [`https://arithmo-edge.github.io/Arithmo-Version/`](https://arithmo-edge.github.io/Arithmo-Version/) |
| **02. Rollout Timeline** | Section-by-Section Decimal Releases (`Phase 0` – `V11.0+`) | [`https://arithmo-edge.github.io/Arithmo-Version/rollout/`](https://arithmo-edge.github.io/Arithmo-Version/rollout/) |
| **03. Release Notices** | Sovereign Changelog & Official Rulebook Bulletins (`NOTICE-2026-01` – `08`) | [`https://arithmo-edge.github.io/Arithmo-Version/notices/`](https://arithmo-edge.github.io/Arithmo-Version/notices/) |
| **04. Early-Bird & Dual-Domain** | First 500 Activation Rules (`2×2` Gate), Legacy Medals & Day-1 Dual-Domain Architecture | [`https://arithmo-edge.github.io/Arithmo-Version/genesis/`](https://arithmo-edge.github.io/Arithmo-Version/genesis/) |
| **05. Vision & Spin-Offs** | Year-1 Zero-Burn Economics, 20-Year Holding Group & 14 Federated Portals (1 Core + 13 Subsites) | [`https://arithmo-edge.github.io/Arithmo-Version/vision/`](https://arithmo-edge.github.io/Arithmo-Version/vision/) |

---

## Decimal Rollout Ledger (Dec 2026 – March 2027 & Beyond)

> **Canonical 20-ELO Non-Monotonic Policy & 100 Canonical Ranks:** Every rating across **TRK-01 to TRK-20** is dynamic and **non-monotonic** (zero monotonic ratings — all tracks can increase or decrease) spanning **100 Canonical ELO Ranks & Divisions** (`60 Arena Tiers` [12 tiers × 5 core arenas] + `40 Non-Arena Tiers`).  
> - **Weighted (70/30) Arena ELO (`TRK-11`–`TRK-15`):** `Math.round((0.70 × Expert ELO) + (0.30 × General ELO))` (e.g., General `1850` + Expert `2150` → `2060`). Initial Seeds: General (`TRK-01`–`TRK-05`) **Seed 200**, Expert (`TRK-06`–`TRK-10`) **Seed 0**, Weighted Arena (`TRK-11`–`TRK-15`) **Seed 60** (Codeforces-style Provisional Boost first 3–4 contests + anti-smurfing).  
> - **Upgraded RMS `TRK-16` Overall All-Rounder (10 Tiers `0–599` to `3000+`, Seed `240.00`):** `TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)` (governs global standings & Top 128 World Cup).  
> - **`TRK-17` Championship ELO:** Actual starting **Seed 0** (500-baseline provisional calibration for first 6 contests, reverting to standard deltas upon crossing `500+` or 6 contests).  
> - **Role Exclusivity & `TRK-20` Freeze:** General members hold non-monotonic `TRK-18` (mutually exclusive with `TRK-19`); HQ staff hold non-monotonic `TRK-19` Dynamic HQ Merit ELO (mutually exclusive with `TRK-18`; ONLY Prime Sovereign promotes, demotes, or expels HQ members). `TRK-20` Dual-Layer Academy ELO (Group + Member) contributes its `0.075` bonus to `TRK-16` ONLY while academy membership is active and freezes immediately upon leaving or removal.

| Release | Series | Target Window | Core Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Foundation | Dec 4 – Dec 15, 2026 | `Arithmo-Core-SDK` on **GitHub Pages + Cloudflare Workers (Cloudflare Worker Secret Vault) + Unified Firebase (98% Firestore Read-Shield)**, **Zero GitHub Actions in Live Flow** (GitHub Actions strictly for offline CI & Zero-PII data lake archival), Core (`#00`) & Mixed Olympiad (`#05`) provisioning (`#01–#04` staged for Mid-Jan–Mar), Weighted (70/30) Seed `60` / `TRK-16` RMS Seed `240.00` ledger, and Co-Founders' `5×4` Golden Vault audit |
| **V1.0** | Series 1 | Dec 16, 2026 | Public launch of **`v1.0 Core`** (`#00`) & Flagship Mixed Olympiad (`#05`) in **General Mode only** (`TRK-05`, Seed `200`; Weighted `TRK-15` Seed `60`, `TRK-16` RMS Seed `240.00`), guest sandbox, custom `@handle` sign-up, and First 500 Early-Bird Cohorts |
| **V1.1** | Series 1 | Dec 17, 2026 | Multiplayer Ranked Arena Duel (`1/5/15/30/60/120m`, `2–10` players on Mixed `#05` General, `+5` to `+50` pts, 0 negative marks, 3-level tie-breaker, 50 free duels/mo) + `15-min` URL Direct Rival Challenge (0 quota loss on expiry) |
| **V1.2** | Series 1 | Dec 18, 2026 | All 12 calibrated Shadow Bot personas (`Spark BOT 380` to `Apex BOT 3140`), `0–3200+` slider (Mandatory Unrated below live ELO vs 100% Rated at/above), and Portal `#07` Public Standings (100 Canonical Ranks across 20 non-monotonic tracks: Weighted 70/30 Seed `60` / `TRK-16` RMS Seed `240.00`) |
| **V1.3** | Series 1 | Dec 19, 2026 | Free printable KaTeX-typeset Olympiad guidebooks (`+2` non-monotonic `TRK-18` Contribution ELO for general-member authors; mutually exclusive with `TRK-19`) & cross-portal Global Notification Bell (completes Dec 16–19 Pure General + Mixed `#05` sprint) |
| **V1.4** | Series 1 | **Dec 20, 2026** | **Expert Mode (`TRK-10`, Seed `0`)** activating Weighted `(70/30)` Arena ELO `Math.round(0.70 × Expert + 0.30 × General)` (`Seed 60`, Provisional Boost first 3–4 contests / `TRK-16` RMS `Seed 240.00`), **`T-30s Pre-Match Contract Lock` + `5-Min Contract`** (+1m read lock for latecomers), 2–5 tries (`100%/50%/33.3%` decay), `10–50` pts, `0–7` rubric, `+1m` increment + photo pause, `T+12h` Find-the-Flaw hacking (contest pts during hack phase; valid post-contest hacks raise `TRK-18`, failed hacks lower `TRK-18` without Blackhole flags) **AND Portal `#10` Arithmo Forge Studio** (`1500+ ELO + 6 clean matches`, `PlagioGuard >75%`, `SymPy Veritas`, COI locks) |
| **V2.0** | Series 2 | Dec 21 – Dec 22, 2026 | Inaugural **BdMO Special Warm-Up Championship** (Mixed `#05` / Custom Seasonal) across 4 standalone divisions (Primary 60m, Junior 75m 10/5, Secondary 100m 5/3 + proof + 2m grace, Higher Secondary 120m + proof + 2m grace), `TRK-17` Championship ELO (actual **Seed `0`** with Codeforces-style `500`-baseline provisional calibration for first 6 contests, feeding `TRK-16` RMS Seed `240.00` via `0.075`), Top-10 medals & printable certificates |
| **V2.1** | Series 2 | Dec 26, 2026 | Portal `#06` Contest Engine Velocity (`<=1199`, `<=1799`, `<=2399`, `Unlimited`, `T-30s Pre-Match Contract Lock`, `+10/+5` pts, Wrong 1 overtime vs Skip 2 overtimes, `+30s` increment, 3-Strike tab security, `T+3h` appeals) launching on Mixed `#05` & seasonal contests in Dec before scaling to **Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows & Periodic Sunday Mega Arena Contests** |
| **V2.2** | Series 2 | Dec 31, 2026 | Year-End Custom Seasonal Mixed (`#05`) Finale & `T+12h` Find-the-Flaw non-monotonic `TRK-18` settlement calibration closing December’s Mixed/Seasonal-only window |
| **V3.0** | Series 3 | Early Jan 2027 | Portal `#11` Arithmo Socials (`Blog-to-Lab +5 TRK-18` for general members, `2000+` Q&A, Dual-Track Appeals) & Portal `#12` **Dynamic Headquarters Governance** (`TRK-19` Dynamic HQ Merit ELO, non-monotonic, mutually exclusive with `TRK-18`; system can slash for poor problem-setting/abuse of power, while ONLY Prime Sovereign Tier 5 promotes, demotes, or expels HQ members) |
| **V3.1** | Series 3 | **Mid Jan – Mar 2027** | **2-Month Sequential Unlock of Subject Arenas (`#01–#04`)**: `#01 Number Theory` → `#02 Algebra` → `#03 Geometry` → `#04 Combinatorics & Permutation` (each General Seed `200`, Expert Seed `0`, Weighted 70/30 Arena Seed `60`), activating Mon–Thu Daily Arena Rounds on Portal `#06` |
| **V3.2** | Series 3 | Late Jan 2027 | Computer-vision handwriting watermark matched against `Rolling Last 6 Submissions/Contests`, per-handle problem shuffling & hidden `P4A` anti-leak tokens (`QPRT-4`) |
| **V4.0** | Series 4 | Early Feb 2027 | Portal `#08` `42-Engine Hybrid AI Core` (`Gemini + Qwen-Math-72B + SymPy`), in-chat dual-model selector & Zero-Copy Mathematical Genome |
| **V5.0** | Series 4 | Mid Feb 2027 | Subscriptions (`Plus $2.99`, `Pro $5.99`, `Singularity $12.99`), Closed-Loop Arithmo Wallet (`+10%` top-up bonus), zero-expiration PAYG packs & `$1.99` (Free for Pro) lifetime-once Custom Friend Badge gifts |
| **V6.0** | Series 4 | Week 3 Feb 2027 | Portal `#09` Arithmo Academy Arena (`@user-academy` dual-handle isolation, Pop-Up KYB, non-monotonic **`TRK-20` Dual-Layer Academy ELO** where Member Academy ELO contributes its `0.075` bonus to `TRK-16` RMS Seed `240.00` ONLY while active and freezes immediately upon leaving or removal, `Rising Guild <=5499`, `Premier League <=8999`, `Sovereign Citadel`, Lockout clashes) |
| **V7.0** | Series 4 | Late Feb 2027 | Periodic **Sunday Mega #01: The Infinite Gauntlet** (60m zero-dashboard AI speed-run, max 3 tries, permanent skip, GitHub-style `×N` medals, 4-stage `Total + 1` backup audit) |
| **V8.0** | Series 5 | Early Mar 2027 | Portal `#13` Arithmo Database: post-embargo archive of all contests (incl. internal academy) + `IMO / Putnam / RMM / BMO / BdMO` sets, strict `<3` quorum vault seal, 100% free viewing & Virtual Practice |
| **V9.0** | Series 5 | Mid Mar 2027 | **14 Federated Portals (1 Core + 13 Subsites)** Offline-First PWA (`Service Workers + IndexedDB ChronoVault`), `T-15m` contest push alerts & AI Smart Mistake Deck (7-day spaced repetition) |
| **V10.0 – V10.3** | Series 5 | **March 31, 2027** | **Top 128 Annual World Cup & V10.3 Flagship Leap** — Full `V1.0–V10.3` completion across our Day-1 Dual-Edge Custom `.com` domain + **14 Federated Portals (1 Core + 13 Subsites)** on `arithmo-edge.github.io` + **Top 128 Annual World Cup** (`128 → 64 → 32 → 16 → 8 → Final 4`, governed by `TRK-16` RMS Seed `240.00`, Rotating Golden Crown & Top-8 certificates) |
| **V11.0+** | Horizon | Post-Mar 2027 | Olympiad Edge 20-Year Holding Group scaling 8 autonomous spin-off verticals while keeping core student Olympiad arenas **100% Free Forever** |

---

## Early-Bird Cohorts & Anti-Squatting Activation Gate (`2×2` Rule)

Simply registering an account does **not** lock a scarce Early-Bird seat. To prevent passive bot squatting, every competitor in the **First 500 User Cohorts** must complete **at least 2 Rated contests** and achieve **at least 2 successful solves in each** (`>=2 × >=2`) prior to the March 31, 2027 Top 128 Annual World Cup Finale:

| Cohort | Allocation | Mandatory Activation Gate | Permanent Reward |
| :--- | :--- | :--- | :--- |
| **Cohort 01: Founding Singularity 50** | `#01 – #50` (50 handles) | `>= 2` Rated Contests & `>= 2` Solves Each | `Founding Singularity 50` badge + **3 Months FREE Singularity** (`$12.99/mo` value) |
| **Cohort 02: Founding Pro 100** | `#51 – #150` (100 handles) | `>= 2` Rated Contests & `>= 2` Solves Each | `Founding Pro 100` badge + **3 Months FREE Pro** (`$5.99/mo` value) |
| **Cohort 03: Genesis Wave 500** | `#151 – #500` (350 handles) | `>= 2` Rated Contests & `>= 2` Solves Each | `Genesis Wave 500` badge + **1 Month FREE Plus** (`$2.99/mo` value) |
| **Cohort 04: First 5 Founding Academies** | First 5 Institutions | Pass **Pop-Up KYB** Verification | `Founding Academy Partner` + **25% OFF for 3 Months** (`General $29.99`, `Premium $49.99`, `Supreme $79.99`, `Enterprise`) |

- **Verified Referral Milestone:** Invite 3 friends who verify Gmail SSO and complete at least 1 rated contest or guest duel → **`+$2.00`** Closed-Loop Arithmo Wallet credit posts automatically.
- **Event Legacy Medals:** `Pioneer Contestant`, `Harbinger Champion` (Top 3), `BdMO Vanguard & Medalist`, `First Blood / Alpha Bug Hunter` (+ `$0.99` token pack within first 15 days), `Gauntlet Pioneer`, `Genesis Patron` (first 100 paid subscribers), and `$1.99` (Free for Pro/Singularity) lifetime-once `Custom Friend Badge` gifts.

---

## Year-1 Zero-Burn Economics vs. 20-Year Holding Group

| Dimension | Year-1 Bootstrapped Foundation | 20-Year Olympiad Edge Holding Group |
| :--- | :--- | :--- |
| **Capital & Dilution** | **`$0 VC Debt`** — zero external equity dilution | Sovereign compounding across **8 autonomous spin-off verticals** |
| **Edge Stack & Burn** | **GitHub Pages + Cloudflare Workers (Cloudflare Worker Secret Vault) + Firebase (98% Firestore Read-Shield)**, **Zero GitHub Actions in Live Flow** (offline CI & Zero-PII data lake archival only) + client CPU `Miller-Rabin` / `BigInt` execution | Multi-tier commercial APIs, institutional SaaS, media & R&D scale |
| **Financial Trajectory** | Profitable from Day 1 (`~$160–$680/mo` net profit) | **`$140M–$300M/yr` revenue**, **`$100M–$225M/yr` net profit** (`~75%` operating margin), **`$1.5B–$3.0B` valuation target** |
| **Student Charter** | Core Olympiad arenas **100% Free Forever** | Permanently locked **100% Free Forever** core student competition globally |

---

## The 8 Autonomous Spin-Off Verticals (`V11.0+`)

| # | Spin-Off Entity | Horizon | Core Focus & Federation Trigger |
| :---: | :--- | :--- | :--- |
| **01** | **AI Reasoning Data & Foundation Model Lab** | AI Data & RLHF | `250k+` verified SymPy & Zero-PII Cold Storage JSONL proof trajectories + negative RLHF evaluation |
| **02** | **Zero-Cheat Exam Proctoring SaaS** | Integrity SaaS | B2B Browser Integrity API (`Module 7 WebRTC Gaze Guard`, `3-Axis Audio`, `QPRT-4`) unlocked at `1M+` proctored sessions |
| **03** | **Global Quant & Tech Talent Recruitment Network** | Talent Bridge | Opt-in Zero-PII hiring pipeline built on `2000+` ELO & Top 128 World Cup competitors |
| **04** | **Automated Formal Math & Code Verification Engine** | Formal Verification API | `AxiomCheck + SymPy Veritas` symbolic equivalence & formal proof cloud API |
| **05** | **Global Institutional LMS & Accredited Digital University** | Institutional LMS | White-label Portal `#09` institutional network & digital diplomas triggered at `1,000+` KYB academies |
| **06** | **Competitive Math E-Sports & Live Broadcasting** | Media & E-Sports | Live tournament broadcast studio for Top 128 Annual World Cup, Bullet Blitz & Periodic Sunday Mega |
| **07** | **Decentralized Research & Academic Publishing Network** | Academic Press | Peer-reviewed Olympiad monographs, KaTeX guidebooks (`V1.3`) & `Blog-to-Lab` journals (`V3.0`) |
| **08** | **Cognitive Analytics & Neuro-Learning Health-Tech API** | Cognitive Telemetry | B2B spaced-repetition diagnostics powered by `Zero-Copy Genome` (`V4.0`) & `Smart Mistake Deck` (`V9.0–V10.3`) |

---

## Complete Matrix: 14 Federated Portals (1 Core + 13 Subsites · `Portal #00` – `Portal #13`)

| ID | Portal Name | Series | Primary Scope |
| :---: | :--- | :--- | :--- |
| `#00` | **Core Landing & Bug Bounty** | Phase 0 / `v1.0 Core` (Dec 16) | Entry core portal, guest sandbox, custom `@handle` onboarding & Alpha Bug Hunter reports |
| `#01` | **Number Theory** | V3.1 (Mid-Jan – Mar 2027 · 1/4) | Subject Arena `#01`: `TRK-01` Seed `200`, `TRK-06` Seed `0`, Weighted (70/30) `TRK-11` Seed `60` |
| `#02` | **Algebra** | V3.1 (Mid-Jan – Mar 2027 · 2/4) | Subject Arena `#02`: `TRK-02` Seed `200`, `TRK-07` Seed `0`, Weighted (70/30) `TRK-12` Seed `60` |
| `#03` | **Geometry** | V3.1 (Mid-Jan – Mar 2027 · 3/4) | Subject Arena `#03`: `TRK-03` Seed `200`, `TRK-08` Seed `0`, Weighted (70/30) `TRK-13` Seed `60` |
| `#04` | **Combinatorics & Permutation** | V3.1 (Mid-Jan – Mar 2027 · 4/4) | Subject Arena `#04`: `TRK-04` Seed `200`, `TRK-09` Seed `0`, Weighted (70/30) `TRK-14` Seed `60` |
| `#05` | **Mixed Mathematical Olympiad** | V1.0 (Dec 16) · V1.4 (Dec 20) | Flagship Day-1 Arena: `TRK-05` General (`Seed 200`, Dec 16) + `TRK-10` Expert (`Seed 0`, Dec 20) → Weighted (70/30) `TRK-15` `Seed 60` |
| `#06` | **Contest Engine & Rotational Calendar** | V1.4 / V2.1 – V2.2 | Dec 20 Expert Mode (`T-30s` lock + `5m` contract, `T+12h`), Dec 26 Velocity (`+30s`, `3-Strike`), Mon–Thu Daily, Fri Flagship, Sat Special & Periodic Sunday Mega cadence |
| `#07` | **Public Standings — 20 Non-Monotonic ELO Leaderboards** | V1.2 (Dec 18) | 100 Canonical Ranks (`60 Arena + 40 Non-Arena`), Weighted (70/30) `Seed 60`, `TRK-16` RMS (`Seed 240.00`), Shadow Bots (`380–3140`) & `TRK-17` (`Seed 0` / `500`-baseline) |
| `#08` | **Arithmo Personal AI** | V4.0 (Early Feb 2027) | `42-Engine Hybrid AI Core` (`Gemini + Qwen-Math-72B + SymPy`) & Zero-Copy Genome |
| `#09` | **Arithmo Academy Arena** | V6.0 (Week 3 Feb 2027) | `@user-academy` guilds, Pop-Up KYB, `TRK-20` Dual-Layer Academy ELO (`0.075` active `TRK-16` bonus, freezes on leave/removal) & Lockout clashes |
| `#10` | **Arithmo Forge Studio** | **V1.4 (Dec 20, 2026)** | Merit-unlocked authoring (`1500+ ELO + 6 clean matches`), 5-Pillar validation & COI locks |
| `#11` | **Arithmo Socials & Appeals** | V3.0 (Early Jan 2027) | KaTeX blogs (`Blog-to-Lab +5 TRK-18`), `2000+` Q&A, Dual-Track Appeals & guidebooks |
| `#12` | **Headquarters War-Room** | V3.0 (Early Jan 2027) | Dynamic HQ Governance (non-monotonic `TRK-19` HQ Merit ELO; mutually exclusive with `TRK-18`), anti-cheat auditing & Prime Sovereign exclusive promotion/demotion/expulsion authority |
| `#13` | **Arithmo Database & Virtual Practice** | V8.0 (Early Mar 2027) | Post-embargo universal archive (`IMO/Putnam/RMM/BMO/BdMO`), `<3` quorum seal & replay |

---

## Repository Architecture (Extensionless Subfolder-Index Routing)

```text
rayaantasnim/Arithmo-Version
├── .github/workflows/
│   ├── deploy.yml                     # Zero-build static GitHub Pages deployment
│   └── ci-audit.yml                   # Route, relative asset, JSON-LD, sitemap & JS audit (offline CI)
├── index.html                         # Route 01 (/): Master Overview & Dual Countdowns
├── rollout/index.html                 # Route 02 (/rollout/): 20 Decimal Releases (V0–V11+)
├── notices/index.html                 # Route 03 (/notices/): Official Release Notices (01–08)
├── genesis/index.html                 # Route 04 (/genesis/): Early-Bird 2x2 Simulator & Dual-Domain
├── vision/index.html                  # Route 05 (/vision/): Holding Vision, 8 Spin-Offs & 14 Federated Portals
├── assets/
│   ├── img/favicon.ico                # Multi-res ICO brand emblem (browser tab + navbar)
│   ├── css/theme.css                  # Cosmic Obsidian glassmorphism, 2x2 grids & spotlight hover
│   └── js/
│       ├── core/
│       │   ├── data.js                # Authoritative V0–V11+ roadmap, cohorts, notices & holding data
│       │   ├── layout.js              # Brand + Ctrl+K + Toggler header, drawer, breadcrumbs & spotlight
│       │   ├── command-palette.js     # Global Ctrl+K / Cmd+K cross-portal command search modal
│       │   └── three-bg.js            # Non-blocking 3D WebGL stellated polyhedron cosmic lattice
│       └── pages/
│           ├── home.js                # Dual live clocks, macro 2x2 overview & Version Explorer
│           ├── rollout.js             # Sticky scroll-spy nav + 20 standalone decimal sections
│           ├── notices.js             # Category/Window dropdown filters, diff view & citation copy
│           ├── genesis.js             # Anti-squatting 2x2 eligibility checker, cohorts & medals
│           └── vision.js              # Holding comparison, 8 Spin-Off explorer & 14-portal filter
├── robots.txt
└── sitemap.xml
```

### Local Verification Commands

```bash
# Syntax-check every Vanilla JS module
for f in assets/js/core/*.js assets/js/pages/*.js; do node --check "$f"; done

# Validate Vite production bundle + TypeScript check
npm run lint && npm run build
```
