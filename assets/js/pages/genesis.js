import {
  DUAL_DOMAIN_ARCHITECTURE,
  EARLY_BIRD_COHORTS,
  EARLY_BIRD_RULE,
  LEGACY_MEDALS,
  REFERRAL_PROTOCOL,
} from '../core/data.js';
import {
  escapeHtml,
  getAccentClass,
  mountPortalLayout,
  renderSectionHeading,
} from '../core/layout.js';

function evaluateCohortEligibility(rank, ratedContests, solves1, solves2) {
  const safeRank = Math.max(1, Math.floor(rank));
  let cohort = null;
  if (safeRank <= 50) {
    cohort = EARLY_BIRD_COHORTS[0];
  } else if (safeRank <= 150) {
    cohort = EARLY_BIRD_COHORTS[1];
  } else if (safeRank <= 500) {
    cohort = EARLY_BIRD_COHORTS[2];
  }

  if (!cohort) {
    return {
      status: 'Post-500 Standard Registration',
      statusAccent: 'text-amber',
      cohortName: `Rank #${safeRank} (Outside First 500 Cohorts)`,
      badgeText: 'Standard Competitor Profile (Eligible for Legacy Event Medals & +$2.00 Referral)',
      rewardText:
        'First 500 cohort slots (#01–#500) are reserved for the earliest 500 qualifying @handles. Standard accounts remain 100% Free Forever across all core Olympiad arenas and can still earn Pioneer, BdMO, Gauntlet, and Referral rewards.',
      details: [
        'Mixed Olympiad (#05) & sequential Arenas (#01–#04) remain 100% Free Forever.',
        'Eligible for Pioneer Contestant, Harbinger Champion, BdMO Vanguard, and Gauntlet Pioneer medals.',
        'Eligible for +$2.00 Arithmo Wallet credit via the 3-friend Verified Referral Milestone.',
      ],
    };
  }

  const minSolves = Math.min(solves1, solves2);
  const meetsContests = ratedContests >= 2;
  const meetsSolves = solves1 >= 2 && solves2 >= 2;
  const unlocked = meetsContests && meetsSolves;

  if (unlocked) {
    return {
      status: 'UNLOCKED — Legacy Badge & Free Tier Active',
      statusAccent: 'text-emerald',
      cohortName: `${cohort.cohortLabel} · ${cohort.name} (Sign-up Rank #${safeRank})`,
      badgeText: `Permanent "${cohort.badgeName}" Profile Badge`,
      rewardText: cohort.reward,
      details: [
        `Rated Contests Attended: ${ratedContests} (Meets >= 2 minimum)`,
        `Solves Recorded in Qualifying Rounds: ${solves1} & ${solves2} (Min ${minSolves} >= 2 required)`,
        `Reward Activated: ${cohort.tierReward}`,
      ],
    };
  }

  const missingReasons = [];
  if (!meetsContests) {
    missingReasons.push(`Need ${2 - ratedContests} more Rated contest(s) (minimum 2 required).`);
  }
  if (solves1 < 2) {
    missingReasons.push(`Rated Contest #1 has ${solves1} solve(s) (minimum 2 successful solves required).`);
  }
  if (solves2 < 2) {
    missingReasons.push(`Rated Contest #2 has ${solves2} solve(s) (minimum 2 successful solves required).`);
  }

  return {
    status: 'PENDING ACTIVATION — Anti-Squatting Gate Active',
    statusAccent: 'text-amber',
    cohortName: `${cohort.cohortLabel} · ${cohort.name} (Queue Rank #${safeRank})`,
    badgeText: `Locked Until 2×2 Gate Passed ("${cohort.badgeName}")`,
    rewardText: `Seat #${safeRank} is NOT locked by sign-up alone. Complete the remaining activation criteria before March 31, 2027 to unlock ${cohort.tierReward}.`,
    details: missingReasons,
  };
}

function renderSimulatorOutputHtml(result) {
  const detailsHtml = result.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
  return `
    <div class="ae-card-meta">
      <span class="${result.statusAccent}">${escapeHtml(result.status)}</span>
    </div>
    <h3 class="ae-card-title">${escapeHtml(result.cohortName)}</h3>
    <p class="ae-card-body"><strong>Badge Status:</strong> ${escapeHtml(result.badgeText)}</p>
    <p class="ae-card-body">${escapeHtml(result.rewardText)}</p>
    <ul class="ae-card-list">
      ${detailsHtml}
    </ul>
  `;
}

function renderGenesisMain() {
  const cohortsHtml = EARLY_BIRD_COHORTS.map((cohort) => {
    const accentCls = getAccentClass(cohort.accent);
    return `
      <article id="${escapeHtml(cohort.id)}" class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(cohort.cohortLabel)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="mono-tabular">${escapeHtml(cohort.ranks)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(cohort.name)}</h3>
        <p class="ae-card-body">${escapeHtml(cohort.reward)}</p>
        <div class="ae-card-meta" style="margin-top: auto; padding-top: 8px; border-top: 1px solid var(--border-hairline);">
          <span class="text-amber">Gate: ${escapeHtml(cohort.activationRule)}</span>
        </div>
      </article>
    `;
  }).join('');

  const medalsHtml = LEGACY_MEDALS.map((medal) => {
    const accentCls = getAccentClass(medal.accent);
    return `
      <article id="${escapeHtml(medal.id)}" class="ae-card">
        <div class="ae-card-meta">
          <span class="${accentCls}">${escapeHtml(medal.category)}</span>
        </div>
        <h3 class="ae-card-title">${escapeHtml(medal.name)}</h3>
        <p class="ae-card-body">${escapeHtml(medal.criteria)}</p>
      </article>
    `;
  }).join('');

  const referralStepsHtml = REFERRAL_PROTOCOL.steps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join('');

  const initialEvaluation = evaluateCohortEligibility(24, 2, 3, 2);

  return `
    <section class="ae-hero" aria-labelledby="genesis-hero-title">
      <div class="ae-kicker">04. Early-Bird &amp; Dual-Domain &middot; Anti-Squatting &amp; Legacy Governance</div>
      <h1 id="genesis-hero-title" class="ae-hero-title">Early-Bird Cohorts, Legacy Medals &amp; Day-1 Dual-Domain Architecture</h1>
      <p class="ae-hero-lead">
        Complete rules governing the First 500 User Cohorts, the strict 2&times;2 Anti-Squatting Activation Gate,
        the First 5 Founding Academies, GitHub-style &times;N Legacy Medals, +$2.00 Arithmo Wallet referrals, and
        the Dual-Edge Custom .com + GitHub Pages production architecture live from Day 1 (December 2026).
      </p>
    </section>

    <section class="ae-section" aria-labelledby="activation-gate">
      ${renderSectionHeading(
        'activation-gate',
        'Strict Anti-Squatting Activation Gate (2×2 Rule)',
        'Account registration alone never reserves a scarce Early-Bird subscription or legacy badge.'
      )}
      <div class="grid-2x2">
        <article class="ae-card ae-card--full">
          <div class="ae-card-meta">
            <span class="text-cyan">Zero Bot Squatting</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">Minimum 2 Rated Contests</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">Minimum 2 Solves Each</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(EARLY_BIRD_RULE.headline)}</h3>
          <p class="ae-card-body">${escapeHtml(EARLY_BIRD_RULE.requirement)}</p>
          <p class="ae-card-meta">
            <span>Eligible Window: ${escapeHtml(EARLY_BIRD_RULE.eligibleStartingWith)} &middot; ${escapeHtml(EARLY_BIRD_RULE.deadlineWindow)}</span>
          </p>
        </article>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="cohort-checker">
      ${renderSectionHeading(
        'cohort-checker',
        'Early-Bird Cohort & Anti-Squatting Eligibility Checker',
        'Enter your sign-up rank (1–600), Rated Contests entered, and minimum solves achieved in each contest to verify Unlocked vs Pending Activation status.'
      )}
      <div class="grid-2x2">
        <form id="ae-genesis-sim-form" class="ae-card" novalidate>
          <div class="ae-card-meta">
            <span class="text-cyan">Interactive Simulator</span>
          </div>

          <div class="ae-filter-field">
            <label for="ae-sim-rank" class="ae-label">Sign-up Rank (1 – 600)</label>
            <input
              id="ae-sim-rank"
              type="number"
              min="1"
              max="600"
              value="24"
              class="ae-input mono-tabular"
            />
          </div>

          <div class="ae-filter-field">
            <label for="ae-sim-contests" class="ae-label">Rated Contests Entered</label>
            <input
              id="ae-sim-contests"
              type="number"
              min="0"
              max="50"
              value="2"
              class="ae-input mono-tabular"
            />
          </div>

          <div class="ae-filter-field">
            <label for="ae-sim-solves1" class="ae-label">Successful Solves in Rated Contest #1</label>
            <input
              id="ae-sim-solves1"
              type="number"
              min="0"
              max="20"
              value="3"
              class="ae-input mono-tabular"
            />
          </div>

          <div class="ae-filter-field">
            <label for="ae-sim-solves2" class="ae-label">Successful Solves in Rated Contest #2</label>
            <input
              id="ae-sim-solves2"
              type="number"
              min="0"
              max="20"
              value="2"
              class="ae-input mono-tabular"
            />
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px;">
            <button type="submit" class="ae-btn-primary">Evaluate Eligibility</button>
            <button type="button" id="ae-sim-preset-pending" class="ae-btn-compact">Test Pending (#88)</button>
            <button type="button" id="ae-sim-preset-wave" class="ae-btn-compact">Test Wave (#320)</button>
          </div>
        </form>

        <article id="ae-genesis-sim-output" class="ae-card" aria-live="polite">
          ${renderSimulatorOutputHtml(initialEvaluation)}
        </article>
      </div>
    </section>

    <section class="ae-section" aria-labelledby="cohort-tiers">
      ${renderSectionHeading(
        'cohort-tiers',
        'First 500 User Cohorts & First 5 Founding Academies',
        'Four structured early-adoption cohorts across individual Olympiad handles and institutional academy partners.'
      )}
      <div class="grid-2x2">
        ${cohortsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="legacy-medals">
      ${renderSectionHeading(
        'legacy-medals',
        'Event & Contribution Legacy Medals (GitHub-Style ×N Stacking)',
        'Permanent profile honors awarded for historic first-year competition milestones, bug hunting, and peer badge gifting.'
      )}
      <div class="grid-2x2">
        ${medalsHtml}
      </div>
    </section>

    <section class="ae-section" aria-labelledby="referral-and-dual-domain">
      ${renderSectionHeading(
        'referral-and-dual-domain',
        'Verified Referral Milestone & Day-1 Dual-Edge Domain Architecture',
        'Closed-loop Arithmo Wallet referral rewards and seamless Custom .com + 14 Federated Portals (1 Core + 13 Subsites) continuity live from initial launch.'
      )}
      <div class="grid-2x2">
        <article id="referral-milestone" class="ae-card">
          <div class="ae-card-meta">
            <span class="text-emerald">Closed-Loop Wallet Reward</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">+$2.00 Credit</span>
          </div>
          <h3 class="ae-card-title">${escapeHtml(REFERRAL_PROTOCOL.title)}</h3>
          <p class="ae-card-body">${escapeHtml(REFERRAL_PROTOCOL.summary)}</p>
          <ul class="ae-card-list">
            ${referralStepsHtml}
          </ul>
        </article>

        <article id="dual-domain-architecture" class="ae-card">
          <div class="ae-card-meta">
            <span class="text-violet">Dual-Edge Custom .com + GitHub Pages</span>
            <span aria-hidden="true">&middot;</span>
            <span class="mono-tabular">${escapeHtml(DUAL_DOMAIN_ARCHITECTURE.launchStatus)}</span>
          </div>
          <h3 class="ae-card-title">Custom .com Live from Day 1 &amp; Permanent GitHub Pages</h3>
          <p class="ae-card-body">${escapeHtml(DUAL_DOMAIN_ARCHITECTURE.githubPagesPromise)}</p>
          <p class="ae-card-body">${escapeHtml(DUAL_DOMAIN_ARCHITECTURE.productionSync)}</p>
        </article>
      </div>
    </section>
  `;
}

function wireGenesisSimulator() {
  const form = document.getElementById('ae-genesis-sim-form');
  const rankEl = document.getElementById('ae-sim-rank');
  const contestsEl = document.getElementById('ae-sim-contests');
  const solves1El = document.getElementById('ae-sim-solves1');
  const solves2El = document.getElementById('ae-sim-solves2');
  const outputEl = document.getElementById('ae-genesis-sim-output');
  const presetPendingBtn = document.getElementById('ae-sim-preset-pending');
  const presetWaveBtn = document.getElementById('ae-sim-preset-wave');

  if (!form || !rankEl || !contestsEl || !solves1El || !solves2El || !outputEl) return;

  const runCheck = () => {
    const rank = Math.min(600, Math.max(1, Number(rankEl.value) || 1));
    const contests = Math.max(0, Number(contestsEl.value) || 0);
    const s1 = Math.max(0, Number(solves1El.value) || 0);
    const s2 = Math.max(0, Number(solves2El.value) || 0);
    const result = evaluateCohortEligibility(rank, contests, s1, s2);
    outputEl.innerHTML = renderSimulatorOutputHtml(result);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runCheck();
  });

  [rankEl, contestsEl, solves1El, solves2El].forEach((input) => {
    input.addEventListener('input', runCheck);
  });

  if (presetPendingBtn) {
    presetPendingBtn.addEventListener('click', () => {
      rankEl.value = '88';
      contestsEl.value = '1';
      solves1El.value = '2';
      solves2El.value = '0';
      runCheck();
    });
  }

  if (presetWaveBtn) {
    presetWaveBtn.addEventListener('click', () => {
      rankEl.value = '320';
      contestsEl.value = '2';
      solves1El.value = '2';
      solves2El.value = '2';
      runCheck();
    });
  }
}

mountPortalLayout({
  activeRouteId: 'genesis',
  pageTitle: 'Early-Bird Genesis Cohorts, Legacy Medals & Day-1 Dual-Domain Architecture | Arithmo-Edge',
  renderMain: renderGenesisMain,
});

wireGenesisSimulator();
