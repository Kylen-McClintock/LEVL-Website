/* eslint-disable */
// Generated verbatim from pareto_frontier_explorer.html (v4.2)
// Reads pareto_frontier_dataset.json passed in as DATA and mounts natively onto #app-root.

export function mountParetoExplorer(DATA, options = {}) {
  const ac = new AbortController();
  const { signal } = ac;


const IS_ARTIFACT = false;

const DEFAULT_ACC_W = { ...DATA.rubric.accuracy_weights_default };
const DEFAULT_ACS_W = { ...DATA.rubric.accessibility_weights_default };

const state = {
  accWeights: { ...DEFAULT_ACC_W },
  acsWeights: { ...DEFAULT_ACS_W },
  xMode: 'composite',
  showCI: true,
  showFrontiers: true,
  categories: { academic: true, consumer: true, levl_current: true, levl_proposed: true },
  tiers: { 0: true, 1: true, 2: true, 3: true, 4: true, 5: true },
  selectedId: 'levl_fusion_t3b',
  hoveredId: null,
  detailOpen: false,
  customizeOpen: false,
  rankFiltersOpen: false,
  activeTab: 'frontier', // 'frontier' | 'ranked' | 'simulator' | 'table'
  sortCol: 'accuracy',
  sortDir: 'desc',
  searchQuery: '',
  simSelected: new Set(['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit']),
  simBaselineId: null, // optional benchmark ID for Before/After LEVL lift comparison
  // Personalized Rankings State
  rankBalanceAcc: 60,
  rankBudgetMax: Infinity,
  rankPeerReviewedOnly: false,
  rankNeedleFreeOnly: false,
  rankPoaOnly: false,
  rankIncludeProposed: true,
  rankIncludeCurrentLevl: true,
  rankSearch: '',
  rankPersona: 'balanced_value',
  themePref: options.initialTheme === 'dark' ? 'dark' : 'light' // Direction A Light default; synced with full article page
};

// ---------------- THEME ENGINE (DIRECTION A LIGHT / DIRECTION B DARK) ----------------
function detectDarkMode() {
  return state.themePref === 'dark';
}

function applyTheme(notify = false) {
  const root = document.getElementById('app-root');
  if (!root) return;
  const dark = detectDarkMode();
  const effective = dark ? 'dark' : 'light';
  root.dataset.effective = effective;
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    btn.innerHTML = dark
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><span class="btn-lbl-sm">Light</span>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg><span class="btn-lbl-sm">Dark</span>';
    btn.title = dark ? 'Switch to Editorial Daylight (Direction A)' : 'Switch to Precision Obsidian (Direction B)';
  }
  renderChart();
  if (notify && typeof options.onThemeChange === 'function') {
    options.onThemeChange(effective);
  }
}

function toggleTheme() {
  const currentlyDark = detectDarkMode();
  state.themePref = currentlyDark ? 'light' : 'dark';
  try { localStorage.setItem('levl_frontier_theme_v4', state.themePref); } catch (_) {}
  applyTheme(true);
}

// ---------------- HELPERS ----------------
function escHtml(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function termBtn(key, label) {
  return `<button type="button" class="term-link" data-term="${key}" title="Click to read plain-English definition">${escHtml(label)}</button>`;
}

function isCustomized() {
  for (const k of Object.keys(DEFAULT_ACC_W)) if (state.accWeights[k] !== DEFAULT_ACC_W[k]) return true;
  for (const k of Object.keys(DEFAULT_ACS_W)) if (state.acsWeights[k] !== DEFAULT_ACS_W[k]) return true;
  if (state.xMode !== 'composite' || !state.showCI || !state.showFrontiers) return true;
  if (Object.values(state.categories).some(v => !v)) return true;
  if (Object.values(state.tiers).some(v => !v)) return true;
  return false;
}

function countActiveRankFilters() {
  let n = 0;
  if (state.rankBudgetMax !== Infinity) n++;
  if (state.rankPeerReviewedOnly) n++;
  if (state.rankNeedleFreeOnly) n++;
  if (state.rankPoaOnly) n++;
  if (!state.rankIncludeProposed) n++;
  if (state.rankSearch.trim()) n++;
  return n;
}

// ---------------- NON-NEGATIVE SIMPLEX GLS SOLVER ----------------
function invertMatrix(A) {
  const n = A.length;
  const M = A.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let pivot = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[pivot][i])) pivot = r;
    }
    if (Math.abs(M[pivot][i]) < 1e-12) return null;
    [M[i], M[pivot]] = [M[pivot], M[i]];
    const div = M[i][i];
    for (let c = 0; c < 2 * n; c++) M[i][c] /= div;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const f = M[r][i];
      for (let c = 0; c < 2 * n; c++) M[r][c] -= f * M[i][c];
    }
  }
  return M.map(row => row.slice(n));
}

function solveGLS(moduleIds) {
  const mods = DATA.simulator.modules;
  const R = DATA.simulator.correlation_matrix;
  let active = moduleIds.map(id => mods.findIndex(m => m.id === id)).filter(i => i >= 0);
  if (active.length === 0) return null;
  while (active.length > 0) {
    const k = active.length;
    const Sigma = Array.from({ length: k }, (_, a) =>
      Array.from({ length: k }, (_, b) => {
        const i = active[a], j = active[b];
        return R[i][j] * mods[i].se_years * mods[j].se_years;
      })
    );
    const inv = invertMatrix(Sigma);
    if (!inv) break;
    const rowSums = inv.map(row => row.reduce((acc, v) => acc + v, 0));
    const denom = rowSums.reduce((acc, v) => acc + v, 0);
    const w = rowSums.map(v => v / denom);
    const minW = Math.min(...w);
    if (minW >= -1e-9) {
      let variance = 0;
      for (let a = 0; a < k; a++) {
        for (let b = 0; b < k; b++) variance += w[a] * Sigma[a][b] * w[b];
      }
      const se = Math.sqrt(Math.max(1e-6, variance));
      const weights = {};
      moduleIds.forEach(id => { weights[id] = 0; });
      active.forEach((idx, pos) => { weights[mods[idx].id] = Math.max(0, w[pos]); });
      return { se, ci95: 1.96 * se, weights };
    }
    active.splice(w.indexOf(minW), 1);
  }
  return null;
}

function scoreAnnualCost(usd) {
  if (usd <= 0) return 100;
  return Math.max(4, Math.min(100, 100 - 11.2 * Math.log(1 + usd / 8)));
}

function computeWeighted(sub, weights) {
  const sum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  let total = 0;
  for (const [k, w] of Object.entries(weights)) total += (sub[k] || 0) * (w / sum);
  return Math.round(total * 10) / 10;
}

function computeEIG(selectedSet, currentCI) {
  const mods = DATA.simulator.modules;
  const results = [];
  for (const m of mods) {
    if (selectedSet.has(m.id)) continue;
    if (m.id === 'basic_labs' && selectedSet.has('expanded_labs')) continue;
    const nextSet = new Set(selectedSet);
    nextSet.add(m.id);
    const nextGls = solveGLS(Array.from(nextSet));
    const baseCI = currentCI !== null ? currentCI : 7.5;
    const deltaCI = Math.max(0, baseCI - nextGls.ci95);
    const costDenom = Math.log(Math.E + m.annualized_cost_usd / 15);
    const roi = deltaCI / (costDenom * (1 + m.friction_penalty));
    results.push({ module: m, nextCI: nextGls.ci95, deltaCI, roi });
  }
  return results.sort((a, b) => b.roi - a.roi);
}

function evaluateCustomStack(selectedSet) {
  const ids = Array.from(selectedSet);
  const mods = DATA.simulator.modules;
  const selectedMods = mods.filter(m => selectedSet.has(m.id));
  if (ids.length === 0) {
    return {
      unlocked: false, se: null, ci95: null, priorWeightPct: 0, organs: [],
      poaShort: 'Locked', poaTier: 'Locked until objective data is added',
      annualCost: 0, maxTier: null, projectedAcc: null, projectedAcs: null,
      weights: {}, eigs: computeEIG(selectedSet, null)
    };
  }
  const gls = solveGLS(ids);
  const se = gls.se, ci95 = gls.ci95;
  const priorSe = DATA.simulator.credibility_gate.behavioral_prior_initial_se_years;
  const priorWeightPct = se <= 1.35 ? 0 : Math.round(((1 / (priorSe * priorSe)) / (1 / (se * se) + 1 / (priorSe * priorSe))) * 1000) / 10;

  const organSet = new Set();
  let annualCost = 0, maxTier = 0;
  let hasEpigenetic = false, hasBlood = false, hasWearable = false;
  selectedMods.forEach(m => {
    m.organs_unlocked.forEach(o => organSet.add(o));
    annualCost += m.annualized_cost_usd;
    if (m.tier > maxTier) maxTier = m.tier;
    if (m.id === 'epigenetic_pace') hasEpigenetic = true;
    if (m.id === 'basic_labs' || m.id === 'expanded_labs') hasBlood = true;
    if (m.id === 'wearable_stream') hasWearable = true;
  });
  if (selectedSet.has('basic_labs') && selectedSet.has('expanded_labs')) annualCost -= 65;

  let poaShort = 'Tier 3', poaTier = 'Provisional functional trend (wide CI)';
  if (hasEpigenetic) { poaShort = 'Tier 1'; poaTier = 'Direct molecular Pace of Aging (DunedinPACE) + longitudinal slope'; }
  else if (hasBlood) { poaShort = 'Tier 2'; poaTier = 'Longitudinal slope across ≥2 blood draws 90+ days apart'; }
  else if (hasWearable) { poaShort = 'Tier 3'; poaTier = 'Provisional 30–90d wearable velocity (wide CI until repeat labs)'; }

  // Calibrated to FDA-NIH BEST + Biomarkers of Aging Consortium scale (realistic ceiling 100)
  const mortSub = Math.min(78, Math.max(18, Math.round(97 - 31.5 * se)));
  const relSub = Math.min(92, Math.max(44, Math.round(108 - 22.5 * se)));
  const respSub = Math.min(88, Math.max(56, Math.round(62 + (hasWearable ? 12 : 0) + (selectedSet.has('expanded_labs') ? 8 : hasBlood ? 5 : 0) + (hasEpigenetic ? 6 : 0))));
  const orgSub = Math.min(94, Math.round(24 + (organSet.size / 8) * 70));

  const tierDef = DATA.rubric.accessibility_tiers.find(t => t.tier === maxTier) || DATA.rubric.accessibility_tiers[0];
  const costSub = scoreAnnualCost(annualCost);
  const fricSub = Math.round(tierDef.friction_anchor + (hasWearable && maxTier >= 2 ? 4 : 0));
  const repSub = hasWearable ? (maxTier >= 4 ? 58 : maxTier === 3 ? 78 : 95) : (maxTier === 0 ? 94 : maxTier === 2 ? 86 : maxTier === 3 ? 62 : 28);
  const barSub = tierDef.hardware_anchor;

  const acc = computeWeighted({ mortality_healthspan: mortSub, reliability_icc: relSub, intervention_responsiveness: respSub, organ_actionability: orgSub }, state.accWeights);
  const acs = computeWeighted({ annualized_cost: costSub, collection_friction: fricSub, repeatability_speed: repSub, hardware_barrier: barSub }, state.acsWeights);

  return {
    unlocked: true, se, ci95, priorWeightPct, organs: Array.from(organSet),
    poaShort, poaTier, annualCost, maxTier, projectedAcc: acc, projectedAcs: acs,
    weights: gls.weights, eigs: computeEIG(selectedSet, ci95)
  };
}

function getXValue(b) {
  if (state.xMode === 'log_cost') return Math.round(scoreAnnualCost(b.accessibility_raw.annualized_cost_usd) * 10) / 10;
  return computeWeighted(b.accessibility_subscores, state.acsWeights);
}

function getProcessedBenchmarks() {
  const wAcc = state.rankBalanceAcc / 100;
  const wAcs = 1 - wAcc;
  return DATA.benchmarks.map(b => {
    const acc = computeWeighted(b.accuracy_subscores, state.accWeights);
    const acsComposite = computeWeighted(b.accessibility_subscores, state.acsWeights);
    const x = getXValue(b);
    const overallRankScore = Math.round((wAcc * acc + wAcs * acsComposite) * 10) / 10;
    return {
      ...b,
      computedAcc: acc,
      computedAccLow: Math.max(0, Math.round((acc - b.accuracy_ci_halfwidth) * 10) / 10),
      computedAccHigh: Math.min(100, Math.round((acc + b.accuracy_ci_halfwidth) * 10) / 10),
      computedAcsComposite: acsComposite,
      computedX: x,
      overallRankScore,
      accContribution: Math.round((wAcc * acc) * 10) / 10,
      acsContribution: Math.round((wAcs * acsComposite) * 10) / 10,
      visible: !!state.categories[b.category] && !!state.tiers[b.tier]
    };
  });
}

function computeParetoFront(items) {
  const sorted = [...items].sort((a, b) => b.computedX - a.computedX || b.computedAcc - a.computedAcc);
  const front = [];
  let maxY = -Infinity;
  for (const pt of sorted) {
    if (pt.computedAcc > maxY + 1e-9) { front.push(pt); maxY = pt.computedAcc; }
  }
  return front.sort((a, b) => a.computedX - b.computedX);
}

function getValidationShortLabel(b) {
  if (b.validation_tier === 'levl_projected_fusion') return 'Analytical Projection';
  if (b.validation_tier === 'levl_audit_baseline') return 'Codebase Audit';
  if (b.validation_tier === 'peer_reviewed_multi_cohort' || b.validation_tier === 'peer_reviewed_single_cohort') return 'Peer-reviewed';
  return 'Proprietary';
}

// Fritsch-Carlson monotone cubic spline (passes strictly through every point, zero overshoot)
function buildMonotonePath(pts) {
  const n = pts.length;
  if (n === 0) return '';
  if (n === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  if (n === 2) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)}`;
  const dx = [], dy = [], m = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(Math.max(1e-3, pts[i + 1].x - pts[i].x));
    dy.push(pts[i + 1].y - pts[i].y);
    m.push(dy[i] / dx[i]);
  }
  const t = new Array(n).fill(0);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) t[i] = 0;
    else t[i] = (m[i - 1] + m[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(m[i]) < 1e-6) { t[i] = 0; t[i + 1] = 0; continue; }
    const a = t[i] / m[i], b = t[i + 1] / m[i];
    const h = Math.hypot(a, b);
    if (h > 3) { t[i] = (3 * a / h) * m[i]; t[i + 1] = (3 * b / h) * m[i]; }
  }
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i];
    const cp1x = pts[i].x + h / 3, cp1y = pts[i].y + (t[i] * h) / 3;
    const cp2x = pts[i + 1].x - h / 3, cp2y = pts[i + 1].y - (t[i + 1] * h) / 3;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
  }
  return d;
}

function getRankedList() {
  const items = getProcessedBenchmarks();
  const q = state.rankSearch.trim().toLowerCase();
  const peerTiers = new Set(['peer_reviewed_multi_cohort', 'peer_reviewed_single_cohort']);
  return items
    .filter(b => {
      if (!state.rankIncludeProposed && b.category === 'levl_proposed') return false;
      if (!state.rankIncludeCurrentLevl && b.category === 'levl_current') return false;
      if (b.accessibility_raw.annualized_cost_usd > state.rankBudgetMax) return false;
      if (state.rankPeerReviewedOnly && !peerTiers.has(b.validation_tier)) return false;
      if (state.rankNeedleFreeOnly && b.tier > 2) return false;
      if (state.rankPoaOnly && !b.outputs_poa) return false;
      if (q) {
        const hay = (b.name + ' ' + b.modality_type + ' ' + b.approachable.what_it_measures + ' ' + b.approachable.hardware_needed).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.overallRankScore - a.overallRankScore || b.computedAcc - a.computedAcc);
}

const CAT_LABELS = {
  academic: 'Academic Clock',
  consumer: 'Consumer Product',
  levl_current: 'LEVL Today',
  levl_proposed: 'LEVL Fusion'
};

// ---------------- DRAWERS & MODALS ----------------
function openDetailSheet(id) {
  state.selectedId = id;
  state.detailOpen = true;
  state.customizeOpen = false;
  syncOverlays();
  renderDetailSheet();
  renderChart();
  renderRanked();
  renderTable();
}

function closeAllDrawers() {
  state.detailOpen = false;
  state.customizeOpen = false;
  syncOverlays();
}

function openCustomizeDrawer() {
  state.customizeOpen = !state.customizeOpen;
  if (state.customizeOpen) state.detailOpen = false;
  syncOverlays();
}

function syncOverlays() {
  const scrim = document.getElementById('drawer-scrim');
  const detail = document.getElementById('detail-sheet');
  const cust = document.getElementById('customize-drawer');
  if (detail) detail.classList.toggle('drawer-open', state.detailOpen);
  if (cust) cust.classList.toggle('drawer-open', state.customizeOpen);
  if (scrim) scrim.classList.toggle('scrim-open', state.detailOpen || state.customizeOpen);
  const custDot = document.getElementById('customize-dot');
  if (custDot) custDot.style.display = isCustomized() ? 'inline-block' : 'none';
}

function openGlossary(termKey) {
  const modal = document.getElementById('glossary-modal');
  const body = document.getElementById('glossary-body');
  if (!modal || !body) return;

  if (termKey && DATA.glossary[termKey]) {
    const g = DATA.glossary[termKey];
    body.innerHTML = `
      <div class="g-single">
        <div class="micro-label">Concept Guide</div>
        <h3 class="editorial-h2" style="margin:6px 0 8px">${escHtml(g.term)}</h3>
        <div class="g-short">${escHtml(g.short)}</div>
        <p class="g-plain">${escHtml(g.plain)}</p>
        <div class="hairline-rule"></div>
        <div class="g-why"><span class="micro-label" style="display:block;margin-bottom:4px">Why it matters</span>${escHtml(g.why_it_matters)}</div>
        <details class="minimal-details" style="margin-top:14px">
          <summary><span>Under the hood (methodology)</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></summary>
          <p class="g-tech-p">${escHtml(g.technical)}</p>
        </details>
        <div class="g-footer">
          <button type="button" class="text-action-btn" id="g-show-all">Browse all ${Object.keys(DATA.glossary).length} concepts <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
        </div>
      </div>
    `;
    const allBtn = document.getElementById('g-show-all');
    if (allBtn) allBtn.onclick = () => openGlossary(null);
  } else {
    const rows = Object.entries(DATA.glossary).map(([k, g]) => `
      <button type="button" class="g-row" data-open-term="${k}">
        <div class="g-row-head">
          <span class="g-row-title">${escHtml(g.term)}</span>
          <span class="g-row-arrow"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
        </div>
        <div class="g-row-short">${escHtml(g.short)}</div>
      </button>
    `).join('');
    body.innerHTML = `
      <div class="micro-label">Methodology Glossary</div>
      <h3 class="editorial-h2" style="margin:6px 0 14px">Plain-English Definitions</h3>
      <div class="g-list">${rows}</div>
    `;
    body.querySelectorAll('[data-open-term]').forEach(el => { el.onclick = () => openGlossary(el.dataset.openTerm); });
  }
  modal.classList.add('open');
}

function closeGlossary() {
  const modal = document.getElementById('glossary-modal');
  if (modal) modal.classList.remove('open');
}

function openMethodology() {
  const modal = document.getElementById('methodology-modal');
  const body = document.getElementById('methodology-body');
  if (!modal || !body) return;
  const fw = DATA.rubric.standard_framework;
  const mods = DATA.simulator.modules;
  const R = DATA.simulator.correlation_matrix;
  const shortMod = id => ({
    phone_functional: 'Phone', athletic_anthro: 'Anthro', wearable_stream: 'Wear',
    home_kit: 'Kit', basic_labs: 'Lab9', expanded_labs: 'Lab25',
    epigenetic_pace: 'DNAm', clinical_imaging: 'Img', proteomics_organ: 'Prot'
  }[id] || id);

  const pillarsHtml = fw.pillars.map(p => `
    <div class="meth-pillar">
      <div class="meth-p-head">
        <strong>${escHtml(p.name)}</strong>
        <span class="accent-tag tabular">${p.weight_pct}% default</span>
      </div>
      <div class="meth-origin">${escHtml(p.standard_origin)}</div>
      <div class="meth-formula tabular">${escHtml(p.formula)}</div>
      <div class="meth-anchors">
        <span>${escHtml(p.anchor_low)}</span>
        <span>${escHtml(p.anchor_high)}</span>
      </div>
    </div>
  `).join('');

  const citesHtml = fw.citations.map(c => `
    <a class="cite-link" href="${c.url}" target="_blank" rel="noopener">${escHtml(c.label)} ${c.pmid ? '(PMID ' + c.pmid + ')' : ''} ↗</a>
  `).join('');

  const corrHead = '<th></th>' + mods.map(m => `<th class="tabular">${shortMod(m.id)}</th>`).join('');
  const corrRows = mods.map((m, i) => `
    <tr>
      <th class="tabular" style="text-align:left">${shortMod(m.id)}</th>
      ${R[i].map((v, j) => `<td class="tabular ${i === j ? 'corr-diag' : v >= 0.65 ? 'corr-hi' : ''}">${v.toFixed(2)}</td>`).join('')}
    </tr>
  `).join('');

  body.innerHTML = `
    <div class="micro-label">Scoring Standard &amp; Statistical Model</div>
    <h3 class="editorial-h2" style="margin:6px 0 8px">How Validity Scores &amp; Confidence Intervals Are Calculated</h3>
    <p class="g-plain" style="margin-bottom:14px">Every test’s vertical score (<strong>0–100</strong>) is anchored to the <strong>${escHtml(fw.name)}</strong>—not an arbitrary percentage. A score of 100 represents an aspirational clinical oracle (HR ≥ 2.50/SD, ΔC-index ≥ +0.100, ICC = 1.00), so even today’s strongest single assay (<em>Plasma Proteomic OrganAge</em>) lands honestly at <strong>78.2</strong> rather than claiming biological aging is solved.</p>

    <div class="cite-list" style="margin-bottom:16px">${citesHtml}</div>
    <div class="hairline-rule"></div>

    <div class="micro-label" style="margin:16px 0 10px">1. The Four Medical Evaluation Pillars (Y-Axis)</div>
    <div class="meth-pillars">${pillarsHtml}</div>

    <div class="hairline-rule"></div>

    <div class="micro-label" style="margin:16px 0 10px">2. Two Distinct Confidence Intervals (Never Blurred)</div>
    <div class="meth-ci-grid">
      <div class="meth-ci-col">
        <div class="spec-k">Chart Error Bars: Evidence Uncertainty (± pts)</div>
        <p class="spec-v" style="margin:4px 0 0">${escHtml(fw.ci_distinction.evidence_uncertainty)}</p>
      </div>
      <div class="meth-ci-col">
        <div class="spec-k">Test Report &amp; Stack Builder: BioAge Precision (± yrs)</div>
        <p class="spec-v" style="margin:4px 0 0">${escHtml(fw.ci_distinction.measurement_precision)}</p>
      </div>
    </div>

    <div class="hairline-rule"></div>

    <div class="micro-label" style="margin:16px 0 8px">3. Stack Builder GLS Covariance Math &amp; 9×9 Correlation Matrix</div>
    <p class="spec-v" style="margin:0 0 10px">When you combine modules in Stack Builder, LEVL solves Non-Negative Generalized Least Squares (GLS): <span class="tabular"><strong>Σᵢⱼ = rᵢⱼ · SEᵢ · SEⱼ</strong></span>, <span class="tabular"><strong>w* = Σ⁻¹1 / (1ᵀΣ⁻¹1)</strong></span> (with active-set projection <span class="tabular">w ≥ 0</span> so overlapping panels like 9-marker PhenoAge receive 0% weight inside a 25-marker panel), yielding <span class="tabular"><strong>95% CI = ±1.96 · √(w*ᵀ Σ w*)</strong></span>.</p>
    <div class="corr-wrap">
      <table class="corr-table">
        <thead><tr>${corrHead}</tr></thead>
        <tbody>${corrRows}</tbody>
      </table>
    </div>
  `;
  modal.classList.add('open');
}

function closeMethodology() {
  const modal = document.getElementById('methodology-modal');
  if (modal) modal.classList.remove('open');
}

// ---------------- ALREADY-OWNED STARTERS, PAIR-WITH-LEVL, CHECKLIST & SHARE ----------------
const OWNED_STARTERS = [
  { key: 'apple_watch_fitness', label: 'Apple Watch / Oura', anchorMod: 'wearable_stream', modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit'], extraNote: '$35/yr home kit + $0 phone tests' },
  { key: 'whoop_healthspan', label: 'WHOOP', anchorMod: 'wearable_stream', modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit'], extraNote: '$35/yr home kit + $0 phone tests' },
  { key: 'clinical_phenoage', label: 'Annual Physical Bloodwork', anchorMod: 'basic_labs', modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'basic_labs'], extraNote: '$0 extra blood draws (uses existing physical)' },
  { key: 'function_health', label: 'Function / Superpower PDF', anchorMod: 'expanded_labs', modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], extraNote: '$0 extra blood draws (upload existing PDF)' },
  { key: 'trudiagnostic_complete', label: 'TruDiagnostic Kit', anchorMod: 'epigenetic_pace', modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs', 'epigenetic_pace'], extraNote: 'adds physiology + blood organ context' }
];

const PAIR_CONFIGS = {
  function_health: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'expanded_labs', note: 'Upload your Function Health PDF into LEVL alongside an owned wearable and home physiological kit—with $0 in extra bloodwork.' },
  superpower_health: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'expanded_labs', note: 'Upload your Superpower lab PDF into LEVL alongside an owned wearable and home kit—adding cardiovascular, pulmonary, and strength precision with $0 extra labs.' },
  insidetracker_innerage: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'expanded_labs', note: 'Import your existing blood panel into LEVL and fuse it with wearable and functional measurements across all 8 organ systems.' },
  siphox_health: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'basic_labs'], anchorMod: 'basic_labs', note: 'Combine your at-home blood results with wearable circadian data and guided physical tests to tighten your margin of error.' },
  whoop_healthspan: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'wearable_stream', note: 'Keep WHOOP for continuous recovery/circadian telemetry and pair it in LEVL with home physiology and routine bloodwork to close all 8 organ blind spots.' },
  oura_cva: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'wearable_stream', note: 'Pair Oura’s overnight HRV/sleep stream in LEVL with guided physical tests and routine bloodwork to move beyond vascular-only estimates.' },
  apple_watch_fitness: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit'], anchorMod: 'wearable_stream', note: 'Connect Apple Health in LEVL and add free phone functional tests + a <$100 home kit to cut measurement error roughly in half without a blood draw.' },
  garmin_fitness_age: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit'], anchorMod: 'wearable_stream', note: 'Sync Garmin VO2max and RHR with LEVL’s physical function and home kit modules for a calibrated, multi-organ estimate with an explicit 95% CI.' },
  trudiagnostic_complete: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs', 'epigenetic_pace'], anchorMod: 'epigenetic_pace', note: 'Use DunedinPACE as your molecular pace anchor inside LEVL, fused with clinical bloodwork and physical reserve to pinpoint which organs drive aging.' },
  clinical_phenoage: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'basic_labs'], anchorMod: 'basic_labs', note: 'Bring your annual physical CBC/CMP + hs-CRP into LEVL and fuse it with passive wearable and home physiological tests.' },
  bortz_ukbb: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs'], anchorMod: 'expanded_labs', note: 'Pair the 25-marker Bortz blood panel with wearable and home physiological reserve in LEVL to reach the Tier 3B Pareto sweet spot.' },
  clinical_dexa_cac_cpet: { modules: ['phone_functional', 'athletic_anthro', 'wearable_stream', 'home_kit', 'expanded_labs', 'clinical_imaging'], anchorMod: 'clinical_imaging', note: 'Combine your DEXA/CAC/CPET clinical baselines in LEVL with ongoing bloodwork and wearable telemetry to track year-round trajectory.' }
};

function buildChecklistData(selectedSet) {
  const sim = evaluateCustomStack(selectedSet);
  const sections = [];
  if (selectedSet.has('phone_functional') || selectedSet.has('athletic_anthro')) {
    sections.push({
      title: 'At-Home Physical & Functional Tests ($0 · Quarterly)',
      items: [
        'Resting Heart Rate (seated, morning baseline) & Waist-to-Height Ratio',
        'Cardiorespiratory Fitness: timed 1-Mile run/walk or 12-Minute Cooper test',
        'Lower-Body Power & Balance: 30-second Chair Stand + 10-second Single-Leg Balance (eyes open/closed)',
        'Upper-Body Muscular Endurance: maximal strict Push-Up count + Visual Reaction Time'
      ]
    });
  }
  if (selectedSet.has('wearable_stream')) {
    sections.push({
      title: 'Passive Wearable Telemetry (Continuous · 30-Day Rolling Average)',
      items: [
        'Sync Apple Health, Oura, WHOOP, or Garmin (≥14–30 nights for noise suppression)',
        'Key streams used: Nocturnal HRV (SDNN/RMSSD), Resting HR, VO2max estimate, Sleep Regularity Index (SRI), and 24-hour circadian activity amplitude'
      ]
    });
  }
  if (selectedSet.has('home_kit')) {
    sections.push({
      title: 'Home Physiological Kit (~$60–$120 One-Time · Quarterly)',
      items: [
        'Validated upper-arm oscillometric Blood Pressure cuff (3-reading morning average)',
        'Digital Handgrip Dynamometer (max of 3 trials per hand, kg)',
        'Handheld Digital Spirometer (FEV1 & FVC forced expiratory volume)',
        'Smart body-composition scale (body weight, BMI, trend tracking)'
      ]
    });
  }
  if (selectedSet.has('basic_labs') || selectedSet.has('expanded_labs')) {
    const isExp = selectedSet.has('expanded_labs');
    const labItems = [
      'CBC with Differential (WBC, Lymphocyte %, MCV, RDW) — standard annual physical',
      'Comprehensive Metabolic Panel / CMP (Albumin, Creatinine, Fasting Glucose, ALP, ALT, AST, BUN) — standard annual physical',
      'hs-CRP (High-Sensitivity C-Reactive Protein) — avoid testing during acute illness/infection'
    ];
    if (isExp) {
      labItems.push(
        'Cystatin C — #1 single mortality predictor in UK Biobank (Bortz 25-marker clock; ~$25–$40 cash)',
        'ApoB & Standard Lipid Panel (HDL, LDL, Triglycerides, ApoA1)',
        'HbA1c & Fasting Insulin (glycemic aging & insulin sensitivity)',
        'GGT (liver/oxidative stress), SHBG, 25-OH Vitamin D, and optional IGF-1'
      );
    }
    sections.push({
      title: isExp
        ? 'Doctor / Quest / Labcorp Order List — LEVL 25-Marker Core (1–2×/yr · Fasted 10–12h)'
        : 'Doctor / Quest / Labcorp Order List — Core 9 Annual Physical Panel (1–2×/yr · Fasted 10–12h)',
      items: labItems
    });
  }
  if (selectedSet.has('epigenetic_pace')) {
    sections.push({
      title: 'Molecular Pace of Aging Assay (Annual · Optional)',
      items: [
        'DunedinPACE / TruDiagnostic Complete (dried blood spot or venous draw; request DunedinPACE + PC-GrimAge / SystemsAge)'
      ]
    });
  }
  if (selectedSet.has('clinical_imaging')) {
    sections.push({
      title: 'Clinical Imaging & Exercise Physiology (Baseline / Every 2–5 yrs)',
      items: [
        'DEXA Body Composition & Bone Mineral Density (ALMI, Visceral Adipose Tissue, BMD T-Score)',
        'Coronary Artery Calcium (CAC) CT Scan (age 35–40+ cardiovascular risk baseline)',
        'Metabolic Cart CPET (gold-standard measured VO2max & ventilatory thresholds)'
      ]
    });
  }
  if (selectedSet.has('proteomics_organ')) {
    sections.push({
      title: 'Plasma Proteomics Organ Panel (Optional Research / Specialty Clinic)',
      items: [
        'Targeted plasma proteomic aging panel (Olink / SomaScan organ-specific clock calibration)'
      ]
    });
  }

  const lines = [
    'LEVL PERSONALIZED BIOLOGICAL AGE TESTING CHECKLIST',
    sim.unlocked
      ? `Projected Stack: FDA-NIH BEST Validity ${sim.projectedAcc}/100 | 95% BioAge CI: ±${sim.ci95.toFixed(2)} yrs | Organ Coverage: ${sim.organs.length}/8 | Est. Cost: $${sim.annualCost}/yr`
      : 'No objective modules selected yet — select at least 1 module to unlock Biological Age.',
    ''
  ];
  sections.forEach(s => {
    lines.push(s.title.toUpperCase());
    s.items.forEach(item => lines.push('  [ ] ' + item));
    lines.push('');
  });
  if (sim.eigs && sim.eigs.length > 0) {
    const next = sim.eigs[0];
    lines.push(`HIGHEST-ROI NEXT UPGRADE: ${next.module.name} (narrows margin by ${next.deltaCI.toFixed(2)} yrs to ±${next.nextCI.toFixed(2)} yrs; ${next.module.annualized_cost_usd === 0 ? '$0' : '$' + next.module.annualized_cost_usd + '/yr'})`);
  }
  return { sim, sections, plainText: lines.join('\n') };
}

function openChecklistModal() {
  const modal = document.getElementById('checklist-modal');
  const body = document.getElementById('checklist-body');
  if (!modal || !body) return;
  const { sim, sections, plainText } = buildChecklistData(state.simSelected);
  const nextUp = sim.eigs && sim.eigs[0];

  body.innerHTML = `
    <div class="micro-label">Personalized Testing &amp; Lab Order Guide</div>
    <h3 class="editorial-h2" style="margin:6px 0 8px">Your Doctor &amp; At-Home Checklist</h3>
    <div class="checklist-summary tabular">
      ${sim.unlocked
        ? `<span><strong>±${sim.ci95.toFixed(2)} yrs</strong> 95% CI</span><span>·</span><span><strong>${sim.projectedAcc}</strong> Validity</span><span>·</span><span><strong>${sim.organs.length}/8</strong> Organs</span><span>·</span><span><strong>$${sim.annualCost}/yr</strong></span>`
        : '<span>Select at least one objective module in Stack Builder to populate your checklist.</span>'}
    </div>
    <div class="hairline-rule"></div>
    <div class="checklist-sections">
      ${sections.length ? sections.map(s => `
        <div class="chk-sec">
          <div class="spec-k" style="margin-bottom:8px">${escHtml(s.title)}</div>
          <ul class="chk-ul">
            ${s.items.map(it => '<li><span class="chk-box" aria-hidden="true"></span><span>' + escHtml(it) + '</span></li>').join('')}
          </ul>
        </div>
      `).join('') : '<p class="muted" style="margin:18px 0">No modules selected yet.</p>'}
    </div>
    ${nextUp ? `
      <div class="hairline-rule"></div>
      <div style="padding:14px 0 4px">
        <div class="micro-label" style="margin-bottom:4px">Optional Highest-ROI Next Addition</div>
        <div class="spec-v"><strong style="color:var(--v-fg)">${escHtml(nextUp.module.name)}</strong> — narrows your 95% margin of error by <span class="tabular">${nextUp.deltaCI.toFixed(2)} yrs</span> (to ±${nextUp.nextCI.toFixed(2)} yrs) for ${nextUp.module.annualized_cost_usd === 0 ? '$0' : '$' + nextUp.module.annualized_cost_usd + '/yr'}.</div>
      </div>
    ` : ''}
    <div class="checklist-actions">
      <button type="button" class="ghost-btn" id="btn-copy-checklist"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg><span>Copy Plain-Text Checklist</span></button>
      <button type="button" class="ghost-btn" id="btn-print-checklist"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg><span>Print / Save PDF</span></button>
    </div>
    <div class="privacy-note">Generated 100% locally in your browser—no selections or health details are uploaded or stored.</div>
  `;

  const copyBtn = document.getElementById('btn-copy-checklist');
  if (copyBtn) {
    copyBtn.onclick = () => copyTextWithFeedback(plainText, copyBtn, 'Copied Checklist');
  }
  const printBtn = document.getElementById('btn-print-checklist');
  if (printBtn) {
    printBtn.onclick = () => { try { window.print(); } catch (_) {} };
  }
  modal.classList.add('open');
}

function closeChecklistModal() {
  const modal = document.getElementById('checklist-modal');
  if (modal) modal.classList.remove('open');
}

function buildShareUrl() {
  const params = new URLSearchParams();
  params.set('tab', state.activeTab);
  const stackArr = Array.from(state.simSelected);
  if (stackArr.length) params.set('stack', stackArr.join(','));
  if (state.simBaselineId) params.set('vs', state.simBaselineId);
  if (state.rankPersona && state.rankPersona !== 'balanced_value') params.set('persona', state.rankPersona);
  try {
    const base = window.location.href.split('?')[0].split('#')[0];
    return base + '?' + params.toString();
  } catch (_) {
    return '?' + params.toString();
  }
}

function syncUrlState() {
  try {
    if (!IS_ARTIFACT && window.history && window.history.replaceState && window.location.protocol !== 'about:') {
      window.history.replaceState(window.history.state, '', buildShareUrl());
    }
  } catch (_) {}
}

function copyTextWithFeedback(text, btn, doneLabel) {
  const span = btn.querySelector('span');
  const orig = span ? span.textContent : btn.textContent;
  const flash = () => {
    if (span) span.textContent = doneLabel;
    else btn.textContent = doneLabel;
    setTimeout(() => { if (span) span.textContent = orig; else btn.textContent = orig; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(flash).catch(() => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        flash();
      } catch (_) { flash(); }
    });
  } else {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      flash();
    } catch (_) { flash(); }
  }
}

function shareCurrentStack(btn) {
  const sim = evaluateCustomStack(state.simSelected);
  const url = buildShareUrl();
  const summary = sim.unlocked
    ? `My Biological Age stack: ±${sim.ci95.toFixed(1)} yrs 95% CI · ${sim.projectedAcc} FDA-NIH BEST validity · ${sim.organs.length}/8 organs · $${sim.annualCost}/yr — ${url}`
    : `Explore the Biological Age Pareto Frontier — ${url}`;
  syncUrlState();
  copyTextWithFeedback(summary, btn, 'Copied Share Link');
}

function applyUrlParams() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const tab = params.get('tab');
    if (tab && ['frontier', 'ranked', 'simulator', 'table'].includes(tab)) state.activeTab = tab;
    const stack = params.get('stack');
    if (stack) {
      const validIds = new Set(DATA.simulator.modules.map(m => m.id));
      const parsed = stack.split(',').map(s => s.trim()).filter(id => validIds.has(id));
      if (parsed.length > 0) state.simSelected = new Set(parsed);
    }
    const vs = params.get('vs');
    if (vs && DATA.benchmarks.some(b => b.id === vs)) state.simBaselineId = vs;
    const persona = params.get('persona');
    if (persona) applyRankPersona(persona);
    const testId = params.get('test');
    if (testId && DATA.benchmarks.some(b => b.id === testId)) {
      state.selectedId = testId;
      state.detailOpen = true;
    }
  } catch (_) {}
}

function bindTermLinks(root = document) {
  root.querySelectorAll('[data-term]').forEach(el => {
    el.onclick = (e) => { e.stopPropagation(); openGlossary(el.dataset.term); };
  });
}

// ---------------- FLOATING HOVER TOOLTIP ----------------
function showTooltip(evt, htmlContent) {
  const tip = document.getElementById('chart-tooltip');
  const stage = document.getElementById('chart-stage');
  if (!tip || !stage) return;
  tip.innerHTML = htmlContent;
  tip.classList.add('visible');

  const rect = stage.getBoundingClientRect();
  const tw = tip.offsetWidth || 276, th = tip.offsetHeight || 140;
  let left = evt.clientX - rect.left + 18;
  let top = evt.clientY - rect.top - th / 2;
  if (left + tw > rect.width - 10) left = evt.clientX - rect.left - tw - 18;
  if (left < 10) left = 10;
  if (top < 10) top = 10;
  if (top + th > rect.height - 10) top = Math.max(10, rect.height - th - 10);
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}

function hideTooltip() {
  const tip = document.getElementById('chart-tooltip');
  if (tip) tip.classList.remove('visible');
}

// ---------------- RENDER EDITORIAL SLIDE-OVER DETAIL SHEET ----------------
function renderDetailSheet() {
  const body = document.getElementById('detail-sheet-body');
  if (!body) return;
  const items = getProcessedBenchmarks();
  const b = items.find(i => i.id === state.selectedId) || items[0];
  if (!b) return;
  const ap = b.approachable;
  const valMeta = DATA.rubric.validation_tiers[b.validation_tier];
  const tierMeta = DATA.rubric.accessibility_tiers.find(t => t.tier === b.tier);
  const allFrontIds = new Set(computeParetoFront(items).map(p => p.id));
  const extFrontIds = new Set(computeParetoFront(items.filter(p => p.category === 'academic' || p.category === 'consumer')).map(p => p.id));
  const onFrontier = allFrontIds.has(b.id) || extFrontIds.has(b.id);

  const costParts = [];
  if (b.accessibility_raw.setup_cost_usd > 0) costParts.push(`$${b.accessibility_raw.setup_cost_usd} setup`);
  if (b.accessibility_raw.marginal_test_cost_usd > 0) costParts.push(`$${b.accessibility_raw.marginal_test_cost_usd}/test`);
  const costDetail = costParts.length ? costParts.join(' + ') : (b.accessibility_raw.annualized_cost_usd === 0 ? '$0 total' : 'Included in membership');

  const subBar = (labelHtml, val, accent) => `
    <div class="subbar-row">
      <span class="subbar-lbl">${labelHtml}</span>
      <div class="subbar-track"><div class="subbar-fill ${accent ? 'subbar-accent' : ''}" style="width:${val}%"></div></div>
      <span class="subbar-val tabular">${val}</span>
    </div>`;

  const citesHtml = (b.citations || []).map(c => {
    const href = c.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${c.pmid}/` : (c.url || '#');
    const tag = c.pmid ? `PMID ${c.pmid}` : 'Source';
    return `<a class="cite-link" href="${href}" target="_blank" rel="noopener">${escHtml(c.label)} <span class="muted">(${tag})</span> ↗</a>`;
  }).join('');

  const metaPieces = [
    CAT_LABELS[b.category],
    tierMeta ? tierMeta.short_label : 'Tier ' + b.tier,
    getValidationShortLabel(b)
  ];

  const sumW = Object.values(state.accWeights).reduce((a, v) => a + v, 0) || 1;
  const pM = Math.round((state.accWeights.mortality_healthspan / sumW) * 100);
  const pR = Math.round((state.accWeights.reliability_icc / sumW) * 100);
  const pI = Math.round((state.accWeights.intervention_responsiveness / sumW) * 100);
  const pO = Math.round((state.accWeights.organ_actionability / sumW) * 100);
  const liveEq = `${pM}% × ${b.accuracy_subscores.mortality_healthspan} (Clinical) + ${pR}% × ${b.accuracy_subscores.reliability_icc} (Analytical) + ${pI}% × ${b.accuracy_subscores.intervention_responsiveness} (Resp.) + ${pO}% × ${b.accuracy_subscores.organ_actionability} (Utility) = ${b.computedAcc} / 100`;
  const ageCiDisplay = b.clinical_metrics.estimated_bioage_ci_years !== null && b.clinical_metrics.estimated_bioage_ci_years !== undefined
    ? '±' + b.clinical_metrics.estimated_bioage_ci_years.toFixed(1) + '<span class="sheet-kpi-unit"> yrs</span>'
    : 'N/A';

  body.innerHTML = `
    <div class="sheet-meta-row">
      <span class="micro-label">${escHtml(metaPieces.join('  ·  '))}</span>
      ${onFrontier ? '<span class="accent-tag">Pareto Frontier</span>' : ''}
      ${b.outputs_poa ? '<span class="subtle-tag">Pace of Aging</span>' : ''}
    </div>

    <h2 class="sheet-title">${escHtml(b.name)}</h2>
    <p class="sheet-summary">${escHtml(ap.plain_summary)}</p>

    <div class="sheet-kpis">
      <div class="sheet-kpi">
        <div class="sheet-kpi-num tabular">${b.computedAcc}</div>
        <div class="sheet-kpi-lbl">Validity · ${termBtn('ci', '±' + b.accuracy_ci_halfwidth + ' pts')}</div>
      </div>
      <div class="sheet-kpi">
        <div class="sheet-kpi-num tabular">${ageCiDisplay}</div>
        <div class="sheet-kpi-lbl">Est. BioAge ${termBtn('ci', '95% CI')}</div>
      </div>
      <div class="sheet-kpi">
        <div class="sheet-kpi-num tabular">$${b.accessibility_raw.annualized_cost_usd.toLocaleString()}<span class="sheet-kpi-unit">/yr</span></div>
        <div class="sheet-kpi-lbl">Cost · Access ${b.computedAcsComposite}</div>
      </div>
    </div>

    <div class="hairline-rule"></div>

    <div class="spec-grid">
      <div>
        <div class="spec-k">Measures</div>
        <div class="spec-v">${escHtml(ap.what_it_measures)}</div>
      </div>
      <div>
        <div class="spec-k">Hardware Needed</div>
        <div class="spec-v">${escHtml(ap.hardware_needed)}</div>
      </div>
      <div>
        <div class="spec-k">Collection &amp; Speed</div>
        <div class="spec-v">${escHtml(ap.collection_method)} · ${escHtml(b.accessibility_raw.turnaround_label)}</div>
      </div>
      <div>
        <div class="spec-k">Cost &amp; Cadence</div>
        <div class="spec-v">${escHtml(costDetail)} (${b.accessibility_raw.recommended_cadence_per_year}×/yr)</div>
      </div>
    </div>

    <div class="best-for-line"><span class="spec-k" style="display:inline;margin-right:6px">Best for:</span>${escHtml(ap.best_for)}</div>

    <div class="hairline-rule"></div>

    <div class="sl-section">
      <div class="spec-k" style="margin-bottom:8px">Strengths &amp; Limitations</div>
      <ul class="sl-list">
        ${b.strengths.map(s => '<li class="sl-pro"><span class="sl-mark">+</span><span>' + escHtml(s) + '</span></li>').join('')}
        ${b.limitations.map(s => '<li class="sl-con"><span class="sl-mark">−</span><span>' + escHtml(s) + '</span></li>').join('')}
      </ul>
    </div>

    <div class="hairline-rule"></div>

    <details class="minimal-details">
      <summary><span>How This Score Is Calculated (FDA-NIH BEST)</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></summary>
      <div class="subbar-group">
        <div class="formula-box tabular">${escHtml(liveEq)}</div>
        ${b.clinical_metrics.clinical_validity_basis ? '<div class="spec-v" style="margin:6px 0 12px;font-size:12px">' + escHtml(b.clinical_metrics.clinical_validity_basis) + '</div>' : ''}
        <div class="micro-label" style="margin-bottom:6px">FDA-NIH BEST Validity &amp; Utility Pillars</div>
        ${subBar(termBtn('hr_cindex', 'Clinical Validity'), b.accuracy_subscores.mortality_healthspan, true)}
        ${subBar(termBtn('icc', 'Analytical Reliability'), b.accuracy_subscores.reliability_icc, false)}
        ${subBar(termBtn('intervention_resp', 'Responsiveness'), b.accuracy_subscores.intervention_responsiveness, false)}
        ${subBar(termBtn('organ_actionability', 'Clinical Actionability'), b.accuracy_subscores.organ_actionability, false)}
        <div class="micro-label" style="margin:14px 0 6px">Accessibility Pillars</div>
        ${subBar('Annual Cost', Math.round(b.accessibility_subscores.annualized_cost), true)}
        ${subBar(termBtn('tiers', 'Low Friction'), b.accessibility_subscores.collection_friction, false)}
        ${subBar('Repeatability', b.accessibility_subscores.repeatability_speed, false)}
        ${subBar(termBtn('tiers', 'Hardware Access'), b.accessibility_subscores.hardware_barrier, false)}
        <div style="margin-top:12px">
          <button type="button" class="text-action-btn" data-open-methodology>Full scoring formulas &amp; CI methodology <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
        </div>
      </div>
    </details>

    <div class="hairline-rule"></div>

    <details class="minimal-details">
      <summary><span>Clinical Evidence &amp; Citations (${(b.citations || []).length})</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></summary>
      <div class="clinical-body">
        <p class="clinical-note">${escHtml(b.clinical_metrics.hr_note)}</p>
        <div class="clinical-stats">
          <div><span class="spec-k">${termBtn('hr_cindex', 'HR / SD')}</span><span class="tabular">${b.clinical_metrics.hr_per_sd ? b.clinical_metrics.hr_per_sd + ' (' + b.clinical_metrics.hr_ci.join('–') + ')' : 'Unpublished'}</span></div>
          <div><span class="spec-k">ΔC-Index</span><span class="tabular">${b.clinical_metrics.delta_c_index ? '+' + b.clinical_metrics.delta_c_index.toFixed(3) : 'Unpublished'}</span></div>
          <div><span class="spec-k">${termBtn('icc', 'ICC')}</span><span>${escHtml(b.clinical_metrics.icc_reliability)}</span></div>
        </div>
        <div class="cite-list">${citesHtml}</div>
      </div>
    </details>

    ${(() => {
      const pair = PAIR_CONFIGS[b.id];
      if (!pair) return '';
      const pairedSim = evaluateCustomStack(new Set(pair.modules));
      const deltaVal = (pairedSim.projectedAcc - b.computedAcc).toFixed(1);
      const baseCi = b.clinical_metrics.estimated_bioage_ci_years;
      const ratioStr = baseCi && pairedSim.ci95 ? (baseCi / pairedSim.ci95).toFixed(1) + '× tighter' : null;
      return `
        <div class="hairline-rule"></div>
        <div class="pair-block">
          <div class="micro-label" style="margin-bottom:6px">Already Using This? Pair With LEVL</div>
          <p class="spec-v" style="margin:0 0 10px">${escHtml(pair.note)}</p>
          <div class="pair-stats tabular">
            <span>Alone: <strong>${b.computedAcc}</strong>${baseCi ? ' (±' + baseCi.toFixed(1) + 'y)' : ''}</span>
            <span class="muted">→</span>
            <span class="accent-text"><strong>${pairedSim.projectedAcc}</strong> (±${pairedSim.ci95.toFixed(1)}y)</span>
            <span class="accent-tag">${Number(deltaVal) >= 0 ? '+' + deltaVal : deltaVal} pts${ratioStr ? ' · ' + ratioStr : ''}</span>
          </div>
          <button type="button" class="text-action-btn" id="sheet-pair-sim" style="margin-top:10px">Simulate this paired stack in Stack Builder <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
        </div>
      `;
    })()}

    ${state.activeTab !== 'frontier' ? `
      <div class="sheet-footer">
        <button type="button" class="text-action-btn" id="sheet-jump-frontier">Locate on Frontier Map <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
      </div>
    ` : ''}
  `;

  const pairBtn = document.getElementById('sheet-pair-sim');
  if (pairBtn && PAIR_CONFIGS[b.id]) {
    pairBtn.onclick = () => {
      state.simSelected = new Set(PAIR_CONFIGS[b.id].modules);
      state.simBaselineId = b.id;
      state.activeTab = 'simulator';
      state.detailOpen = false;
      syncTabs();
      syncOverlays();
      renderAll();
    };
  }
  const jump = document.getElementById('sheet-jump-frontier');
  if (jump) {
    jump.onclick = () => {
      state.activeTab = 'frontier';
      state.detailOpen = false;
      syncTabs();
      syncOverlays();
      renderChart();
    };
  }
  body.querySelectorAll('[data-open-methodology]').forEach(btn => {
    btn.onclick = () => openMethodology();
  });
  bindTermLinks(body);
}

// ---------------- RENDER PARETO FRONTIER CHART ----------------
function renderChart() {
  const svg = document.getElementById('pareto-svg');
  if (!svg) return;
  const dark = detectDarkMode();
  const W = 940, H = 480;
  const pad = { top: 34, right: 36, bottom: 64, left: 56 };
  const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
  const xScale = v => pad.left + (Math.max(0, Math.min(100, v)) / 100) * plotW;
  const yScale = v => pad.top + plotH - (Math.max(0, Math.min(100, v)) / 100) * plotH;

  const items = getProcessedBenchmarks();
  const visibleItems = items.filter(i => i.visible);
  const extVisible = visibleItems.filter(i => i.category === 'academic' || i.category === 'consumer');
  const extFront = computeParetoFront(extVisible);
  const allFront = computeParetoFront(visibleItems);
  const allFrontIds = new Set(allFront.map(p => p.id));
  const extFrontIds = new Set(extFront.map(p => p.id));

  // Palette tuned for Direction A (Editorial Light) & Direction B (Obsidian Dark)
  const C = dark ? {
    accent: '#10B981',
    accentGlow: '#10B981',
    extLine: '#8B9BB0',
    acadFill: '#94A3B8',
    acadStroke: '#CBD5E1',
    consStroke: '#94A3B8',
    consCenter: '#070A0F',
    curFill: '#FB7185',
    simFill: '#A78BFA',
    selStroke: '#F3F5F7'
  } : {
    accent: '#059669',
    accentGlow: '#059669',
    extLine: '#525C58',
    acadFill: '#3F4A46',
    acadStroke: '#1E2523',
    consStroke: '#5E6A65',
    consCenter: '#F8F9F7',
    curFill: '#9F1239',
    simFill: '#4F46E5',
    selStroke: '#141918'
  };

  let html = `
    <defs>
      <linearGradient id="levl-area-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.accent}" stop-opacity="${dark ? '0.16' : '0.05'}" />
        <stop offset="100%" stop-color="${C.accent}" stop-opacity="0" />
      </linearGradient>
      <filter id="levl-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="${dark ? '3.5' : '1.2'}" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
  `;

  // Whisper-quiet horizontal gridlines only (matches Direction A & B mockups)
  for (let v = 0; v <= 100; v += 20) {
    const gy = yScale(v);
    html += `<line x1="${pad.left}" y1="${gy}" x2="${W - pad.right}" y2="${gy}" class="${v === 0 ? 'svg-axis-line' : 'svg-grid'}" />`;
    html += `<text x="${pad.left - 12}" y="${gy + 4}" text-anchor="end" class="svg-tick tabular">${v}</text>`;
  }
  // Clean left vertical axis line
  html += `<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + plotH}" class="svg-axis-line" />`;

  // Clean bottom X-axis tier landmarks or cost ticks
  if (state.xMode === 'log_cost') {
    [{ usd: 2500, lbl: '$2.5k' }, { usd: 1000, lbl: '$1k' }, { usd: 500, lbl: '$500' }, { usd: 200, lbl: '$200' }, { usd: 50, lbl: '$50' }, { usd: 0, lbl: '$0' }].forEach(t => {
      const gx = xScale(scoreAnnualCost(t.usd));
      html += `<line x1="${gx}" y1="${pad.top + plotH}" x2="${gx}" y2="${pad.top + plotH + 5}" class="svg-axis-line" />`;
      html += `<text x="${gx}" y="${pad.top + plotH + 20}" text-anchor="middle" class="svg-tick tabular">${t.lbl}</text>`;
    });
  } else {
    [
      { x: 14, lbl: 'Clinic' },
      { x: 38, lbl: 'Omics' },
      { x: 60, lbl: 'Blood' },
      { x: 76, lbl: 'Home Kit' },
      { x: 86, lbl: 'Wearable' },
      { x: 96, lbl: 'Phone' }
    ].forEach(t => {
      const gx = xScale(t.x);
      html += `<line x1="${gx}" y1="${pad.top + plotH}" x2="${gx}" y2="${pad.top + plotH + 5}" class="svg-axis-line" />`;
      html += `<text x="${gx}" y="${pad.top + plotH + 20}" text-anchor="middle" class="svg-tick">${t.lbl}</text>`;
    });
  }

  const xAxisTitle = state.xMode === 'log_cost'
    ? 'Annual Cost (Lower Cost →)'
    : 'Accessibility & Ease (Higher = Lower Cost & Friction →)';
  html += `<text x="${pad.left + plotW / 2}" y="${H - 14}" text-anchor="middle" class="svg-axis-title">${xAxisTitle}</text>`;
  html += `<text transform="rotate(-90)" x="${-(pad.top + plotH / 2)}" y="16" text-anchor="middle" class="svg-axis-title">Biomarker Validity &amp; Utility (FDA-NIH BEST, 0–100)</text>`;

  // Subtle translucent fill under LEVL projected frontier (whisper-soft depth, no solid curve stroke)
  const placedBoxes = [];
  if (state.showFrontiers && allFront.length >= 2 && state.categories.levl_proposed) {
    const allCoords = allFront.map(p => ({ x: xScale(p.computedX), y: yScale(p.computedAcc) }));
    const allCurveD = buildMonotonePath(allCoords);
    const baseY = (pad.top + plotH).toFixed(1);
    const areaD = `${allCurveD} L ${allCoords[allCoords.length - 1].x.toFixed(1)} ${baseY} L ${allCoords[0].x.toFixed(1)} ${baseY} Z`;
    html += `<path d="${areaD}" fill="url(#levl-area-grad)" pointer-events="none" />`;
  }

  // Existing Market Frontier — NON-SOLID fine-dotted monotone curve
  if (state.showFrontiers && extFront.length >= 2) {
    const extCoords = extFront.map(p => ({ x: xScale(p.computedX), y: yScale(p.computedAcc) }));
    const extCurveD = buildMonotonePath(extCoords);
    html += `<path d="${extCurveD}" fill="none" stroke="${C.extLine}" stroke-width="1.65" stroke-dasharray="2 5" stroke-linecap="round" opacity="0.82" pointer-events="none" />`;
    html += `<path class="curve-hit" data-curve="external" d="${extCurveD}" fill="none" stroke="transparent" stroke-width="16" style="cursor:help" />`;
  }

  // LEVL Projected Frontier — NON-SOLID refined dashed emerald monotone curve (never solid!)
  if (state.showFrontiers && allFront.length >= 2 && state.categories.levl_proposed) {
    const allCoords = allFront.map(p => ({ x: xScale(p.computedX), y: yScale(p.computedAcc) }));
    const allCurveD = buildMonotonePath(allCoords);
    html += `<path d="${allCurveD}" fill="none" stroke="${C.accent}" stroke-width="2.15" stroke-dasharray="6 5" stroke-linecap="round" ${dark ? 'filter="url(#levl-glow)"' : ''} pointer-events="none" />`;
    html += `<path class="curve-hit" data-curve="levl" d="${allCurveD}" fill="none" stroke="transparent" stroke-width="16" style="cursor:help" />`;
    // Place subtle "LEVL Projected Frontier" callout cleanly along upper segment and reserve its box
    const segA = allFront[0], segB = allFront[1] || allFront[0];
    const callX = (xScale(segA.computedX) + xScale(segB.computedX)) / 2;
    const callY = Math.max(pad.top - 6, Math.min(yScale(segA.computedAcc), yScale(segB.computedAcc)) - 14);
    html += `<text x="${callX.toFixed(1)}" y="${callY.toFixed(1)}" text-anchor="middle" class="svg-frontier-callout" pointer-events="none">LEVL Projected Frontier</text>`;
    placedBoxes.push({ x1: callX - 68, x2: callX + 68, y1: callY - 14, y2: callY + 4 });
  }

  // Reserve Your Stack label box upfront if unlocked
  const sim = evaluateCustomStack(state.simSelected);
  if (sim.unlocked && sim.projectedAcc !== null) {
    const sx = xScale(state.xMode === 'log_cost' ? scoreAnnualCost(sim.annualCost) : sim.projectedAcs);
    const sy = yScale(sim.projectedAcc);
    placedBoxes.push({ x1: sx - 56, x2: sx + 56, y1: sy - 28, y2: sy + 10 });
  }

  // Subtle Confidence Intervals (delicate hairlines)
  if (state.showCI) {
    visibleItems.forEach(p => {
      const cx = xScale(p.computedX), y1 = yScale(p.computedAccHigh), y2 = yScale(p.computedAccLow);
      const isDashed = DATA.rubric.validation_tiers[p.validation_tier]?.bar_style === 'dashed';
      const isLevl = p.category === 'levl_proposed';
      const isSel = p.id === state.selectedId && state.detailOpen;
      const stroke = isLevl ? C.accent : p.category === 'levl_current' ? C.curFill : C.extLine;
      const baseOp = isSel ? 0.9 : isLevl ? 0.5 : 0.24;
      html += `<line class="ci-line" data-id="${p.id}" x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2}" stroke="${stroke}" stroke-width="${isSel ? 1.8 : 1.15}" opacity="${baseOp}" ${isDashed ? 'stroke-dasharray="2.5 2.5"' : ''} pointer-events="none" />`;
    });
  }

  // Only label curated iconic landmarks by default (zero text spaghetti!)
  const LANDMARK_IDS = new Set([
    'clinical_phenoage', 'bortz_ukbb', 'dunedinpace', 'protage_organage',
    'whoop_healthspan', 'levl_current_combined',
    'levl_fusion_t0', 'levl_fusion_t1_2', 'levl_fusion_t3b', 'levl_fusion_t4_5'
  ]);

  const prioritized = [...visibleItems].sort((a, b) => {
    const score = p => (p.id === state.selectedId && state.detailOpen ? 200 : 0)
      + (p.id === 'levl_fusion_t3b' ? 120 : 0)
      + (p.category === 'levl_proposed' ? 80 : 0)
      + (LANDMARK_IDS.has(p.id) ? 45 : 0)
      + (extFrontIds.has(p.id) ? 20 : 0);
    return score(a) - score(b); // paint background dots first, LEVL & landmarks on top
  });

  // Smart 2D bounding-box non-overlapping label placement
  const boxesOverlap = (a, b) => !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
  const labelEligible = [...prioritized].reverse().filter(p =>
    (p.id === state.selectedId && state.detailOpen) ||
    LANDMARK_IDS.has(p.id) ||
    extFrontIds.has(p.id)
  );
  const labelPositions = new Map();
  labelEligible.forEach(p => {
    const cx = xScale(p.computedX), cy = yScale(p.computedAcc);
    const displayName = p.id === 'levl_fusion_t3b' ? 'LEVL Sweet Spot' : p.short_name;
    const estW = Math.max(46, displayName.length * 6.6);
    const estH = 14;
    const candidates = p.category === 'levl_proposed'
      ? [
          { lx: cx, ly: cy - 13, anchor: 'middle' },
          { lx: cx + 11, ly: cy - 10, anchor: 'start' },
          { lx: cx - 11, ly: cy - 10, anchor: 'end' },
          { lx: cx + 11, ly: cy + 16, anchor: 'start' }
        ]
      : [
          { lx: cx + 10, ly: cy + 4, anchor: 'start' },
          { lx: cx - 10, ly: cy + 4, anchor: 'end' },
          { lx: cx, ly: cy + 19, anchor: 'middle' },
          { lx: cx, ly: cy - 12, anchor: 'middle' }
        ];
    for (const c of candidates) {
      const x1 = c.anchor === 'start' ? c.lx : c.anchor === 'end' ? c.lx - estW : c.lx - estW / 2;
      const x2 = x1 + estW;
      const y1 = c.ly - estH + 2;
      const y2 = c.ly + 2;
      if (x1 < pad.left + 2 || x2 > W - pad.right + 4 || y1 < pad.top - 16 || y2 > pad.top + plotH - 2) continue;
      const box = { x1: x1 - 4, x2: x2 + 4, y1: y1 - 3, y2: y2 + 3 };
      if (!placedBoxes.some(b => boxesOverlap(b, box))) {
        placedBoxes.push(box);
        labelPositions.set(p.id, { lx: c.lx, ly: c.ly, anchor: c.anchor, text: displayName });
        break;
      }
    }
  });

  prioritized.forEach(p => {
    const cx = xScale(p.computedX), cy = yScale(p.computedAcc);
    const isSel = p.id === state.selectedId && state.detailOpen;
    const isLevl = p.category === 'levl_proposed';
    const isSweet = p.id === 'levl_fusion_t3b';
    const r = isSweet ? 6.5 : isLevl ? 5.6 : isSel ? 6 : 4.6;

    let shape = '';
    if (isSel) {
      shape += `<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="none" stroke="${isLevl ? C.accent : C.selStroke}" stroke-width="1.6" opacity="0.85" />`;
    }
    if (p.category === 'academic') {
      shape += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.acadFill}" stroke="${C.acadStroke}" stroke-width="1.1" />`;
    } else if (p.category === 'consumer') {
      shape += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.consCenter}" stroke="${C.consStroke}" stroke-width="1.6" />`;
    } else if (p.category === 'levl_current') {
      shape += `<rect x="${cx - r + 0.5}" y="${cy - r + 0.5}" width="${(r - 0.5) * 2}" height="${(r - 0.5) * 2}" rx="1.5" fill="${C.curFill}" opacity="0.85" />`;
    } else {
      shape += `<circle cx="${cx}" cy="${cy}" r="${r + (isSweet ? 5.5 : 3.5)}" fill="${C.accent}" opacity="${dark ? (isSweet ? 0.28 : 0.18) : (isSweet ? 0.18 : 0.12)}" />`;
      shape += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.accent}" stroke="${dark ? '#070A0F' : '#FFFFFF'}" stroke-width="1.8" ${dark && isSweet ? 'filter="url(#levl-glow)"' : ''} />`;
    }

    html += `<g class="chart-node" data-id="${p.id}" style="cursor:pointer">${shape}<circle cx="${cx}" cy="${cy}" r="13" fill="transparent" /></g>`;

    const lp = labelPositions.get(p.id);
    if (lp) {
      const lblClass = isLevl ? 'svg-label-levl' : isSel ? 'svg-label-selected' : 'svg-label';
      html += `<text class="chart-lbl ${lblClass}" data-id="${p.id}" x="${lp.lx}" y="${lp.ly}" text-anchor="${lp.anchor}" pointer-events="none">${escHtml(lp.text)}</text>`;
    }
  });

  // Live Custom Stack Marker (subtle high-craft ring)
  if (sim.unlocked && sim.projectedAcc !== null) {
    const sx = xScale(state.xMode === 'log_cost' ? scoreAnnualCost(sim.annualCost) : sim.projectedAcs);
    const sy = yScale(sim.projectedAcc);
    html += `
      <g class="sim-node" style="cursor:pointer">
        <circle cx="${sx}" cy="${sy}" r="11" fill="${C.simFill}" opacity="0.16" />
        <circle cx="${sx}" cy="${sy}" r="5.5" fill="${C.simFill}" stroke="${dark ? '#070A0F' : '#FFFFFF'}" stroke-width="2" />
        <text x="${sx}" y="${sy - 14}" text-anchor="middle" class="svg-label-sim" pointer-events="none">Your Stack (±${sim.ci95.toFixed(1)}y)</text>
      </g>
    `;
  }

  svg.innerHTML = html;

  // Focus-dim hover interactions
  const setHoverFocus = (id) => {
    svg.querySelectorAll('.chart-node').forEach(n => {
      n.style.opacity = !id || n.dataset.id === id ? '1' : '0.28';
    });
    svg.querySelectorAll('.chart-lbl').forEach(l => {
      l.style.opacity = !id || l.dataset.id === id ? '1' : '0.22';
    });
    svg.querySelectorAll('.ci-line').forEach(c => {
      if (!id) c.style.opacity = '';
      else c.style.opacity = c.dataset.id === id ? '0.92' : '0.08';
    });
  };

  svg.querySelectorAll('.chart-node').forEach(el => {
    const p = items.find(i => i.id === el.dataset.id);
    if (!p) return;
    const onAll = allFrontIds.has(p.id), onExt = extFrontIds.has(p.id);
    const badge = onAll && p.category === 'levl_proposed'
      ? '<span class="tt-accent-pill">Projected Frontier</span>'
      : onExt ? '<span class="tt-muted-pill">Market Frontier</span>' : '';
    const ageCi = p.clinical_metrics.estimated_bioage_ci_years;
    const tipHtml = `
      <div class="tt-meta">
        <span>${escHtml(getValidationShortLabel(p))} · Tier ${p.tier}</span>
        ${badge}
      </div>
      <div class="tt-title">${escHtml(p.name)}</div>
      <div class="tt-metrics tabular">
        <span class="tt-strong">${p.computedAcc} Validity</span>
        <span class="tt-sep">(±${p.accuracy_ci_halfwidth} pts)</span>
        <span class="tt-sep">·</span>
        <span>$${p.accessibility_raw.annualized_cost_usd.toLocaleString()}/yr</span>
        ${ageCi ? '<span class="tt-sep">·</span><span>Est. ±' + ageCi.toFixed(1) + ' yrs</span>' : ''}
      </div>
      <div class="tt-rule"></div>
      <div class="tt-summary">${escHtml(p.approachable.plain_summary)}</div>
      <div class="tt-foot">Click for full report &amp; formula →</div>
    `;
    el.addEventListener('mouseenter', e => { setHoverFocus(p.id); showTooltip(e, tipHtml); });
    el.addEventListener('mousemove', e => showTooltip(e, tipHtml));
    el.addEventListener('mouseleave', () => { setHoverFocus(null); hideTooltip(); });
    el.addEventListener('click', () => openDetailSheet(p.id));
  });

  svg.querySelectorAll('.curve-hit').forEach(el => {
    const isLevl = el.dataset.curve === 'levl';
    const pts = isLevl ? allFront : extFront;
    const tipHtml = isLevl ? `
      <div class="tt-meta"><span class="tt-accent-pill">LEVL Projected Fusion Frontier (Dashed)</span></div>
      <div class="tt-title">Fusing Existing Published Models via GLS</div>
      <div class="tt-rule"></div>
      <div class="tt-summary">Dashed analytical envelope showing projected gains from combining independent blood, physical, and wearable clocks via non-negative GLS (pending external cohort validation).</div>
      <div class="tt-foot">${pts.map(p => escHtml(p.short_name)).join(' → ')}</div>
    ` : `
      <div class="tt-meta"><span class="tt-muted-pill">Current Market Frontier (Dotted)</span></div>
      <div class="tt-title">Best Single-Modality Trade-Offs Today</div>
      <div class="tt-rule"></div>
      <div class="tt-summary">Dotted envelope connecting non-dominated external tests today: gaining more validity currently requires higher cost or slower clinical testing.</div>
      <div class="tt-foot">${pts.map(p => escHtml(p.short_name)).join(' → ')}</div>
    `;
    el.addEventListener('mouseenter', e => showTooltip(e, tipHtml));
    el.addEventListener('mousemove', e => showTooltip(e, tipHtml));
    el.addEventListener('mouseleave', hideTooltip);
  });

  const simNode = svg.querySelector('.sim-node');
  if (simNode && sim.unlocked) {
    const tipHtml = `
      <div class="tt-meta"><span class="tt-muted-pill">Your Simulated Stack</span></div>
      <div class="tt-title">Live GLS Estimate (±${sim.ci95.toFixed(2)} yrs 95% CI)</div>
      <div class="tt-metrics tabular">
        <span class="tt-strong">${sim.projectedAcc} Validity</span>
        <span class="tt-sep">·</span>
        <span>$${sim.annualCost}/yr</span>
        <span class="tt-sep">·</span>
        <span>${sim.organs.length}/8 organs</span>
      </div>
      <div class="tt-rule"></div>
      <div class="tt-summary">${escHtml(sim.poaTier)}</div>
      <div class="tt-foot">Click to edit in Stack Builder →</div>
    `;
    simNode.addEventListener('mouseenter', e => showTooltip(e, tipHtml));
    simNode.addEventListener('mousemove', e => showTooltip(e, tipHtml));
    simNode.addEventListener('mouseleave', hideTooltip);
    simNode.addEventListener('click', () => { state.activeTab = 'simulator'; syncTabs(); });
  }

  // Quiet single-line editorial footnote under chart
  const foot = document.getElementById('frontier-caption');
  if (foot) {
    const sweet = items.find(p => p.id === 'levl_fusion_t3b');
    const cur = items.find(p => p.id === 'levl_current_combined');
    const org = items.find(p => p.id === 'protage_organage');
    foot.innerHTML = `
      <span><strong>Scored on FDA-NIH BEST &amp; Biomarkers of Aging Consortium criteria:</strong> Fusing blood, home physiology, and wearables via ${termBtn('gls', 'GLS')} lifts LEVL from <span class="tabular">${cur.computedAcc}</span> to a projected <strong class="accent-text tabular">${sweet.computedAcc}</strong> (±${sweet.accuracy_ci_halfwidth} pts) at $215/yr—capturing ~94% of $1,500 Proteomic OrganAge (<span class="tabular">${org.computedAcc}</span>) at 7× lower cost. <button type="button" class="text-action-btn" data-open-methodology style="font-size:12.5px;margin-left:4px">How scores &amp; CIs are calculated →</button></span>
    `;
    foot.querySelectorAll('[data-open-methodology]').forEach(btn => { btn.onclick = openMethodology; });
    bindTermLinks(foot);
  }
}

// ---------------- RENDER PERSONALIZED RANKINGS (DIRECTION A HAIRLINE ROWS) ----------------
function renderRanked() {
  const listEl = document.getElementById('ranked-list');
  const countEl = document.getElementById('ranked-count');
  const filterCountEl = document.getElementById('rank-filter-count');
  if (!listEl) return;

  const allItems = getProcessedBenchmarks();
  const frontIds = new Set(computeParetoFront(allItems).map(p => p.id));
  const extFrontIds = new Set(computeParetoFront(allItems.filter(p => p.category === 'academic' || p.category === 'consumer')).map(p => p.id));
  const ranked = getRankedList();

  if (countEl) countEl.textContent = `${ranked.length} of ${DATA.benchmarks.length} tests`;
  if (filterCountEl) {
    const n = countActiveRankFilters();
    filterCountEl.textContent = n > 0 ? ` (${n})` : '';
  }

  if (ranked.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div>No tests match your current filters.</div>
        <button type="button" class="text-action-btn" id="btn-reset-rank-filters" style="margin-top:8px">Reset ranking filters</button>
      </div>
    `;
    const rst = document.getElementById('btn-reset-rank-filters');
    if (rst) rst.onclick = () => applyRankPersona('balanced_value');
    return;
  }

  listEl.innerHTML = ranked.map((b, idx) => {
    const rank = idx + 1;
    const isSel = b.id === state.selectedId && state.detailOpen;
    const isLevl = b.category === 'levl_proposed';
    const isFront = frontIds.has(b.id) || extFrontIds.has(b.id);
    const valMeta = DATA.rubric.validation_tiers[b.validation_tier];
    const tierMeta = DATA.rubric.accessibility_tiers.find(t => t.tier === b.tier);
    const valShort = getValidationShortLabel(b);
    const costStr = b.accessibility_raw.annualized_cost_usd === 0 ? '$0' : '$' + b.accessibility_raw.annualized_cost_usd.toLocaleString() + '/yr';
    const ageCiStr = b.clinical_metrics.estimated_bioage_ci_years ? '±' + b.clinical_metrics.estimated_bioage_ci_years.toFixed(1) + ' yrs' : null;
    const metaLine = [tierMeta ? tierMeta.short_label.replace(/^T\d+\s*/, '') : 'Tier ' + b.tier, costStr, valShort, ageCiStr, b.outputs_poa ? 'Pace of Aging' : null].filter(Boolean).join(' · ');

    return `
      <div class="rank-row ${isSel ? 'rank-row-active' : ''}" data-open-detail="${b.id}" role="button" tabindex="0">
        <div class="rank-num tabular ${rank <= 3 ? 'rank-num-top' : ''}">#${rank}</div>
        <div class="rank-info">
          <div class="rank-title-line">
            <span class="rank-name">${escHtml(b.name)}</span>
            ${isFront && isLevl ? '<span class="accent-tag">Projected Frontier</span>' : isFront ? '<span class="subtle-tag">Frontier</span>' : ''}
          </div>
          <div class="rank-meta">${escHtml(metaLine)}</div>
        </div>
        <div class="rank-score-wrap">
          <div class="rank-score-num tabular ${isLevl ? 'accent-text' : ''}">${Math.round(b.overallRankScore)}</div>
          <div class="rank-bar-track">
            <div class="rank-bar-fill ${isLevl ? 'rank-bar-accent' : ''}" style="width:${Math.min(100, b.overallRankScore)}%"></div>
          </div>
          <div class="rank-sub tabular">Val ${b.computedAcc} · Acs ${b.computedAcsComposite}</div>
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-open-detail]').forEach(row => {
    const trigger = () => openDetailSheet(row.dataset.openDetail);
    row.addEventListener('click', trigger);
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
  });
}

// ---------------- RENDER STACK BUILDER (DIRECTION B HERO INSTRUMENT + HAIRLINE TOGGLES) ----------------
function renderSimulator() {
  const startersEl = document.getElementById('sim-starters');
  const container = document.getElementById('sim-modules');
  const out = document.getElementById('sim-output');
  const matrixEl = document.getElementById('organ-blindspot-matrix');
  if (!container || !out) return;
  const sim = evaluateCustomStack(state.simSelected);
  const allItems = getProcessedBenchmarks();

  // Feature 1: "Already use one of these?" 1-line starter pills
  if (startersEl) {
    startersEl.innerHTML = `
      <div class="micro-label" style="margin-bottom:8px">Start with what you already use</div>
      <div class="starter-pills">
        ${OWNED_STARTERS.map(s => `
          <button type="button" class="mini-pill ${state.simBaselineId === s.key ? 'pill-active' : ''}" data-starter="${s.key}">${escHtml(s.label)}</button>
        `).join('')}
      </div>
    `;
    startersEl.querySelectorAll('[data-starter]').forEach(btn => {
      btn.onclick = () => {
        const s = OWNED_STARTERS.find(x => x.key === btn.dataset.starter);
        if (!s) return;
        state.simSelected = new Set(s.modules);
        state.simBaselineId = s.key;
        syncUrlState();
        renderAll();
      };
    });
  }

  const groups = [
    { label: 'Phone & Physical ($0)', filter: m => m.tier === 0 },
    { label: 'Wearables', filter: m => m.tier === 1 },
    { label: 'At-Home Kit', filter: m => m.tier === 2 },
    { label: 'Routine Bloodwork', filter: m => m.tier === 3 },
    { label: 'Epigenetics & Clinical Imaging', filter: m => m.tier >= 4 }
  ];

  container.innerHTML = groups.map(g => {
    const mods = DATA.simulator.modules.filter(g.filter);
    if (!mods.length) return '';
    return `
      <div class="sim-group">
        <div class="micro-label sim-group-lbl">${escHtml(g.label)}</div>
        ${mods.map(m => {
          const checked = state.simSelected.has(m.id);
          const w = sim.unlocked && sim.weights[m.id] !== undefined ? Math.round(sim.weights[m.id] * 100) : null;
          const isSuperseded = checked && w === 0;
          const costStr = m.annualized_cost_usd === 0 ? '$0' : '$' + m.annualized_cost_usd + '/yr';
          const weightNote = checked
            ? (isSuperseded ? 'Superseded by expanded panel (0% — no double-counting)' : `GLS weight: ${w}%`)
            : `Alone: ±${(m.se_years * 1.96).toFixed(1)} yrs`;
          return `
            <label class="toggle-row ${checked ? 'toggle-row-on' : ''}">
              <div class="toggle-copy">
                <div class="toggle-title">${escHtml(m.name)}</div>
                <div class="toggle-desc">${escHtml(m.inputs_summary)}</div>
                <div class="toggle-sub tabular ${checked && !isSuperseded ? 'accent-text' : ''}">${escHtml(weightNote)}</div>
              </div>
              <div class="toggle-right">
                <span class="toggle-cost tabular">${costStr}</span>
                <span class="switch-wrap">
                  <input type="checkbox" class="switch-input" data-mod="${m.id}" ${checked ? 'checked' : ''} />
                  <span class="switch-track"></span>
                </span>
              </div>
            </label>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  container.querySelectorAll('input[data-mod]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked) state.simSelected.add(cb.dataset.mod);
      else state.simSelected.delete(cb.dataset.mod);
      // Clear baseline lift banner if its anchor module was removed
      if (state.simBaselineId) {
        const anchor = PAIR_CONFIGS[state.simBaselineId]?.anchorMod;
        if (anchor && !state.simSelected.has(anchor)) state.simBaselineId = null;
      }
      syncUrlState();
      renderAll();
    });
  });

  const allOrgans = ['cardiovascular', 'brain', 'metabolic', 'immune', 'kidney', 'liver', 'lung', 'musculoskeletal'];
  const organLabels = { cardiovascular: 'Heart', brain: 'Brain', metabolic: 'Metabolic', immune: 'Immune', kidney: 'Kidney', liver: 'Liver', lung: 'Lung', musculoskeletal: 'Muscle' };

  // Build Before → After Lift banner if a baseline product is active
  const baseBench = state.simBaselineId ? allItems.find(x => x.id === state.simBaselineId) : null;
  let liftHtml = '';
  if (baseBench && sim.unlocked) {
    const dVal = (sim.projectedAcc - baseBench.computedAcc).toFixed(1);
    const bCi = baseBench.clinical_metrics.estimated_bioage_ci_years;
    const ratio = bCi && sim.ci95 ? (bCi / sim.ci95).toFixed(1) + '× tighter' : null;
    liftHtml = `
      <div class="lift-banner">
        <div class="lift-head">
          <span class="micro-label">vs. ${escHtml(baseBench.short_name)} alone</span>
          <button type="button" class="lift-clear" id="btn-clear-lift" title="Dismiss comparison">×</button>
        </div>
        <div class="lift-nums tabular">
          <span class="muted">${baseBench.computedAcc}${bCi ? ' (±' + bCi.toFixed(1) + 'y)' : ''}</span>
          <span class="muted">→</span>
          <strong class="accent-text">${sim.projectedAcc} (±${sim.ci95.toFixed(1)}y)</strong>
          <span class="accent-tag">${Number(dVal) >= 0 ? '+' + dVal : dVal} pts${ratio ? ' · ' + ratio : ''}</span>
        </div>
      </div>
    `;
  }

  const eigHtml = sim.eigs.slice(0, 3).map(e => `
    <div class="eig-item">
      <div class="eig-copy">
        <div class="eig-title"><span class="accent-text">+</span> ${escHtml(e.module.name)}</div>
        <div class="eig-meta">Narrows margin by <strong class="tabular">${e.deltaCI.toFixed(2)} yrs</strong> (to ±${e.nextCI.toFixed(2)} yrs) · ${e.module.annualized_cost_usd === 0 ? '$0' : '$' + e.module.annualized_cost_usd + '/yr'}</div>
      </div>
      <button type="button" class="ghost-pill-btn" data-add="${e.module.id}">Add</button>
    </div>
  `).join('');

  if (!sim.unlocked) {
    out.innerHTML = `
      <div class="instrument-card">
        <div class="micro-label">${termBtn('credibility_gate', 'Credibility Gate Active')}</div>
        <h3 class="editorial-h2" style="margin:8px 0 8px">Biological Age Withheld</h3>
        <p class="muted" style="margin:0 0 18px;line-height:1.55">Habits alone cannot establish a credible biological age. Toggle any objective test on the left—or start with a free physical test below—to unlock an honest estimate with a live margin of error.</p>
        <div class="hairline-rule"></div>
        <div class="micro-label" style="margin:16px 0 10px">Highest-Impact Free Unlocks (${termBtn('eig', 'EIG')})</div>
        <div class="eig-list">${eigHtml}</div>
      </div>
    `;
  } else {
    // Precision track maps CI from 6.4 yrs (0%) down to 1.4 yrs (100% precision)
    const precisionPct = Math.max(6, Math.min(98, Math.round(((6.4 - sim.ci95) / (6.4 - 1.4)) * 100)));
    out.innerHTML = `
      <div class="instrument-card">
        <div class="instrument-head">
          <div class="micro-label">Estimated Precision (${termBtn('ci', '95% CI')})</div>
          <div class="hero-ci-wrap">
            <span class="hero-ci tabular">±${sim.ci95.toFixed(1)} yrs</span>
            <span class="hero-ci-dot" aria-hidden="true"></span>
          </div>
          <div class="precision-track-wrap">
            <div class="precision-track">
              <div class="precision-fill" style="width:${precisionPct}%"></div>
              <div class="precision-thumb" style="left:${precisionPct}%"></div>
            </div>
            <div class="precision-ends tabular">
              <span>±6.4 yrs (single rough test)</span>
              <span class="precision-tag">±${sim.ci95.toFixed(2)} yrs</span>
            </div>
          </div>
        </div>

        <div class="instrument-metrics">
          <div class="inst-m">
            <div class="inst-val tabular">${sim.projectedAcc}</div>
            <div class="inst-lbl">Validity (BEST)</div>
          </div>
          <div class="inst-m">
            <div class="inst-val tabular">$${sim.annualCost}</div>
            <div class="inst-lbl">Annual Cost</div>
          </div>
          <div class="inst-m">
            <div class="inst-val">${escHtml(sim.poaShort)}</div>
            <div class="inst-lbl">${termBtn('poa', 'Pace of Aging')}</div>
          </div>
        </div>

        <div class="poa-subnote">${escHtml(sim.poaTier)} · Habit prior: <span class="tabular">${sim.priorWeightPct}%</span></div>

        ${liftHtml}

        <div class="hairline-rule"></div>

        <div style="margin:14px 0">
          <div class="micro-label" style="margin-bottom:8px">${termBtn('organ_actionability', 'Organ Coverage')} · ${sim.organs.length} / 8</div>
          <div class="organ-inline-list">
            ${allOrgans.map(o => `<span class="organ-item ${sim.organs.includes(o) ? 'organ-on' : ''}"><span class="organ-dot"></span>${organLabels[o]}</span>`).join('')}
          </div>
        </div>

        <div class="hairline-rule"></div>

        <div style="margin-top:14px">
          <div class="micro-label" style="margin-bottom:8px">Highest-Impact Next Addition (${termBtn('eig', 'EIG')})</div>
          <div class="eig-list">${eigHtml || '<div class="muted" style="font-size:13px">All 9 modules active — maximum multi-modal precision reached.</div>'}</div>
        </div>

        <div class="instrument-foot-actions">
          <div class="inst-action-pair">
            <button type="button" class="ghost-btn" id="btn-export-checklist"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg><span>Export Checklist</span></button>
            <button type="button" class="ghost-btn" id="btn-share-stack"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg><span>Share Stack</span></button>
          </div>
          <button type="button" class="text-action-btn" id="btn-jump-frontier">Frontier Map <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>
        </div>
      </div>
    `;
  }

  out.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => { state.simSelected.add(btn.dataset.add); syncUrlState(); renderAll(); });
  });
  const clearLift = document.getElementById('btn-clear-lift');
  if (clearLift) clearLift.onclick = () => { state.simBaselineId = null; renderSimulator(); };
  const chkBtn = document.getElementById('btn-export-checklist');
  if (chkBtn) chkBtn.onclick = openChecklistModal;
  const shrBtn = document.getElementById('btn-share-stack');
  if (shrBtn) shrBtn.onclick = () => shareCurrentStack(shrBtn);
  const jumpBtn = document.getElementById('btn-jump-frontier');
  if (jumpBtn) jumpBtn.onclick = () => { state.activeTab = 'frontier'; syncTabs(); };
  bindTermLinks(out);

  // Feature 2: Visual 8-Organ Blind-Spot Comparison Matrix (Zero Math Required)
  if (matrixEl) {
    const dotCell = (lvl, isLive) => {
      if (lvl === 2) return `<td><span class="obs-dot ${isLive ? 'obs-dot-accent' : 'obs-dot-full'}" title="Directly measured"></span></td>`;
      if (lvl === 1) return `<td><span class="obs-dot obs-dot-half" title="Partial / indirect proxy"></span></td>`;
      return `<td><span class="obs-dot obs-dot-empty" title="Unmeasured blind spot"></span></td>`;
    };
    const liveMap = {};
    allOrgans.forEach(o => { liveMap[o] = sim.organs.includes(o) ? 2 : 0; });
    const rows = [
      { label: 'Wearables Alone', sub: 'Apple Watch · WHOOP · Oura', cov: '2.5 / 8', vals: { cardiovascular: 2, brain: 1, metabolic: 0, immune: 0, kidney: 0, liver: 0, lung: 0, musculoskeletal: 1 }, live: false },
      { label: 'Blood Panel Alone', sub: 'PhenoAge · Function · Bortz', cov: '4.5 / 8', vals: { cardiovascular: 1, brain: 0, metabolic: 2, immune: 2, kidney: 2, liver: 2, lung: 0, musculoskeletal: 0 }, live: false },
      { label: 'DNAm Clock Alone', sub: 'GrimAge v2 · DunedinPACE', cov: 'Global only', vals: { cardiovascular: 0, brain: 0, metabolic: 0, immune: 1, kidney: 0, liver: 0, lung: 0, musculoskeletal: 0 }, live: false },
      { label: 'Your Current Stack', sub: sim.unlocked ? `${state.simSelected.size} active modules · ±${sim.ci95.toFixed(1)} yrs` : 'Locked (toggle modules above)', cov: `${sim.organs.length} / 8`, vals: liveMap, live: true }
    ];
    matrixEl.innerHTML = `
      <div class="hairline-rule" style="margin:36px 0 24px"></div>
      <div class="obs-header">
        <div>
          <div class="micro-label" style="margin-bottom:4px">Why Single-Modality Tests Hit a Ceiling</div>
          <h3 class="editorial-h2" style="font-size:20px">Organ-System Blind-Spot Matrix</h3>
        </div>
        <div class="obs-legend">
          <span class="leg-item"><span class="obs-dot obs-dot-full"></span>Measured</span>
          <span class="leg-item"><span class="obs-dot obs-dot-half"></span>Partial proxy</span>
          <span class="leg-item"><span class="obs-dot obs-dot-empty"></span>Blind spot</span>
        </div>
      </div>
      <div class="table-scroll">
        <table class="obs-table">
          <thead>
            <tr>
              <th style="width:240px">Approach</th>
              ${allOrgans.map(o => `<th style="text-align:center">${organLabels[o]}</th>`).join('')}
              <th style="text-align:right">Coverage</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr class="${r.live ? 'obs-row-live' : ''}">
                <td>
                  <div class="tbl-name ${r.live ? 'accent-text' : ''}">${escHtml(r.label)}</div>
                  <div class="muted" style="font-size:12px">${escHtml(r.sub)}</div>
                </td>
                ${allOrgans.map(o => dotCell(r.vals[o], r.live)).join('')}
                <td class="tabular" style="text-align:right;font-weight:600">${escHtml(r.cov)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

// ---------------- RENDER FULL 40-TEST TABLE ----------------
function renderTable() {
  const tbody = document.getElementById('benchmark-tbody');
  if (!tbody) return;
  const q = state.searchQuery.trim().toLowerCase();
  const items = getProcessedBenchmarks().filter(i => {
    if (!i.visible) return false;
    if (!q) return true;
    return i.name.toLowerCase().includes(q) || i.modality_type.toLowerCase().includes(q) || i.approachable.what_it_measures.toLowerCase().includes(q);
  });
  const frontIds = new Set(computeParetoFront(getProcessedBenchmarks().filter(i => i.visible)).map(p => p.id));

  items.sort((a, b) => {
    let va, vb;
    if (state.sortCol === 'name') { va = a.name; vb = b.name; return state.sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va); }
    if (state.sortCol === 'tier') { va = a.tier; vb = b.tier; }
    else if (state.sortCol === 'cost') { va = a.accessibility_raw.annualized_cost_usd; vb = b.accessibility_raw.annualized_cost_usd; }
    else if (state.sortCol === 'accessibility') { va = a.computedX; vb = b.computedX; }
    else if (state.sortCol === 'overall') { va = a.overallRankScore; vb = b.overallRankScore; }
    else { va = a.computedAcc; vb = b.computedAcc; }
    return state.sortDir === 'asc' ? va - vb : vb - va;
  });

  tbody.innerHTML = items.map(b => {
    const isLevl = b.category === 'levl_proposed';
    const ageCi = b.clinical_metrics.estimated_bioage_ci_years;
    return `
      <tr class="${b.id === state.selectedId && state.detailOpen ? 'row-sel' : ''}" data-row="${b.id}">
        <td>
          <div class="tbl-name-line">
            <span class="tbl-dot ${isLevl ? 'tbl-dot-accent' : b.category === 'consumer' ? 'tbl-dot-hollow' : ''}"></span>
            <span class="tbl-name">${escHtml(b.name)}</span>
            ${frontIds.has(b.id) ? '<span class="' + (isLevl ? 'accent-tag' : 'subtle-tag') + '">Frontier</span>' : ''}
          </div>
          <div class="tbl-sub">${escHtml(b.approachable.hardware_needed)}</div>
        </td>
        <td class="tabular muted">T${b.tier}</td>
        <td class="tabular ${isLevl ? 'accent-text' : ''}"><strong>${b.overallRankScore}</strong></td>
        <td class="tabular"><strong>${b.computedAcc}</strong> <span class="muted">±${b.accuracy_ci_halfwidth}</span></td>
        <td class="tabular muted">${ageCi ? '±' + ageCi.toFixed(1) + 'y' : '—'}</td>
        <td class="tabular">${b.computedX}</td>
        <td class="tabular">$${b.accessibility_raw.annualized_cost_usd.toLocaleString()}/yr</td>
        <td class="muted">${escHtml(getValidationShortLabel(b))}</td>
        <td class="muted">${b.outputs_poa ? 'Yes' : '—'}</td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => openDetailSheet(tr.dataset.row));
  });
}

// ---------------- SYNC CONTROLS ----------------
function syncAllSliders() {
  const sumAcc = Object.values(state.accWeights).reduce((a, b) => a + b, 0) || 1;
  Object.entries(state.accWeights).forEach(([k, v]) => {
    const pct = Math.round((v / sumAcc) * 100) + '%';
    document.querySelectorAll(`input[data-acc-key="${k}"]`).forEach(sl => { sl.value = v; });
    document.querySelectorAll(`[data-val-acc="${k}"]`).forEach(el => { el.textContent = pct; });
  });
  const sumAcs = Object.values(state.acsWeights).reduce((a, b) => a + b, 0) || 1;
  Object.entries(state.acsWeights).forEach(([k, v]) => {
    const pct = Math.round((v / sumAcs) * 100) + '%';
    document.querySelectorAll(`input[data-acs-key="${k}"]`).forEach(sl => { sl.value = v; });
    document.querySelectorAll(`[data-val-acs="${k}"]`).forEach(el => { el.textContent = pct; });
  });

  const balSl = document.getElementById('rank-balance-slider');
  if (balSl) balSl.value = state.rankBalanceAcc;
  const balRead = document.getElementById('rank-balance-readout');
  if (balRead) balRead.textContent = `${100 - state.rankBalanceAcc}% Ease · ${state.rankBalanceAcc}% Validity`;

  document.querySelectorAll('[data-budget]').forEach(btn => {
    const val = btn.dataset.budget === 'Infinity' ? Infinity : Number(btn.dataset.budget);
    btn.classList.toggle('pill-active', val === state.rankBudgetMax);
  });
  document.querySelectorAll('[data-persona]').forEach(btn => {
    btn.classList.toggle('pill-active', btn.dataset.persona === state.rankPersona);
  });

  const chkPeer = document.getElementById('chk-rank-peer');
  if (chkPeer) chkPeer.checked = state.rankPeerReviewedOnly;
  const chkNeedle = document.getElementById('chk-rank-needle');
  if (chkNeedle) chkNeedle.checked = state.rankNeedleFreeOnly;
  const chkPoa = document.getElementById('chk-rank-poa');
  if (chkPoa) chkPoa.checked = state.rankPoaOnly;
  const chkProp = document.getElementById('chk-rank-proposed');
  if (chkProp) chkProp.checked = state.rankIncludeProposed;

  const chkCI = document.getElementById('chk-ci');
  if (chkCI) chkCI.checked = state.showCI;
  const chkFr = document.getElementById('chk-frontiers');
  if (chkFr) chkFr.checked = state.showFrontiers;

  document.querySelectorAll('[data-xmode]').forEach(btn => btn.classList.toggle('pill-active', btn.dataset.xmode === state.xMode));
  document.querySelectorAll('[data-cat]').forEach(btn => btn.classList.toggle('pill-active', !!state.categories[btn.dataset.cat]));
  document.querySelectorAll('[data-tier]').forEach(btn => btn.classList.toggle('pill-active', !!state.tiers[Number(btn.dataset.tier)]));

  syncOverlays();
}

function applyRankPersona(key) {
  const PERSONAS = {
    balanced_value: { bal: 60, budget: Infinity, peer: false, needle: false, poa: false, acc: { mortality_healthspan: 50, reliability_icc: 20, intervention_responsiveness: 15, organ_actionability: 15 }, acs: { annualized_cost: 40, collection_friction: 25, repeatability_speed: 20, hardware_barrier: 15 } },
    needle_free: { bal: 55, budget: Infinity, peer: false, needle: true, poa: false, acc: { mortality_healthspan: 40, reliability_icc: 20, intervention_responsiveness: 25, organ_actionability: 15 }, acs: { annualized_cost: 30, collection_friction: 35, repeatability_speed: 20, hardware_barrier: 15 } },
    under_100: { bal: 55, budget: 100, peer: false, needle: false, poa: false, acc: { mortality_healthspan: 45, reliability_icc: 20, intervention_responsiveness: 20, organ_actionability: 15 }, acs: { annualized_cost: 55, collection_friction: 20, repeatability_speed: 15, hardware_barrier: 10 } },
    max_science: { bal: 85, budget: Infinity, peer: true, needle: false, poa: false, acc: { mortality_healthspan: 60, reliability_icc: 25, intervention_responsiveness: 5, organ_actionability: 10 }, acs: { annualized_cost: 40, collection_friction: 25, repeatability_speed: 20, hardware_barrier: 15 } },
    poa_focus: { bal: 65, budget: Infinity, peer: false, needle: false, poa: true, acc: { mortality_healthspan: 35, reliability_icc: 25, intervention_responsiveness: 30, organ_actionability: 10 }, acs: { annualized_cost: 30, collection_friction: 25, repeatability_speed: 35, hardware_barrier: 10 } },
    organ_clinician: { bal: 70, budget: Infinity, peer: false, needle: false, poa: false, acc: { mortality_healthspan: 35, reliability_icc: 15, intervention_responsiveness: 10, organ_actionability: 40 }, acs: { annualized_cost: 35, collection_friction: 25, repeatability_speed: 20, hardware_barrier: 20 } }
  };
  const p = PERSONAS[key];
  if (!p) return;
  state.rankPersona = key;
  state.rankBalanceAcc = p.bal;
  state.rankBudgetMax = p.budget;
  state.rankPeerReviewedOnly = p.peer;
  state.rankNeedleFreeOnly = p.needle;
  state.rankPoaOnly = p.poa;
  state.rankSearch = '';
  const searchEl = document.getElementById('rank-search');
  if (searchEl) searchEl.value = '';
  state.accWeights = { ...p.acc };
  state.acsWeights = { ...p.acs };
  renderAll();
}

function syncTabs() {
  document.querySelectorAll('[data-tab-btn]').forEach(btn => btn.classList.toggle('tab-active', btn.dataset.tabBtn === state.activeTab));
  document.querySelectorAll('[data-tab-pane]').forEach(pane => { pane.style.display = pane.dataset.tabPane === state.activeTab ? '' : 'none'; });
}

function renderAll() {
  syncAllSliders();
  renderChart();
  if (state.detailOpen) renderDetailSheet();
  renderRanked();
  renderSimulator();
  renderTable();
}

function initControls() {
  if (options.initialTheme === 'light' || options.initialTheme === 'dark') {
    state.themePref = options.initialTheme;
  } else {
    try {
      const saved = localStorage.getItem('levl_frontier_theme_v4');
      if (saved === 'light' || saved === 'dark') state.themePref = saved;
    } catch (_) {}
  }

  document.querySelectorAll('[data-tab-btn]').forEach(btn => {
    btn.addEventListener('click', () => { state.activeTab = btn.dataset.tabBtn; syncTabs(); }, { signal });
  });

  const themeBtn = document.getElementById('btn-theme-toggle');
  if (themeBtn) themeBtn.onclick = toggleTheme;

  const custBtn = document.getElementById('btn-open-customize');
  if (custBtn) custBtn.onclick = openCustomizeDrawer;

  document.querySelectorAll('[data-close-drawer]').forEach(b => b.addEventListener('click', closeAllDrawers, { signal }));
  const scrim = document.getElementById('drawer-scrim');
  if (scrim) scrim.onclick = closeAllDrawers;

  document.querySelectorAll('input[data-acc-key]').forEach(sl => {
    sl.addEventListener('input', () => { state.rankPersona = 'custom'; state.accWeights[sl.dataset.accKey] = Number(sl.value); renderAll(); }, { signal });
  });
  document.querySelectorAll('input[data-acs-key]').forEach(sl => {
    sl.addEventListener('input', () => { state.rankPersona = 'custom'; state.acsWeights[sl.dataset.acsKey] = Number(sl.value); renderAll(); }, { signal });
  });

  const presets = {
    balanced: { mortality_healthspan: 50, reliability_icc: 20, intervention_responsiveness: 15, organ_actionability: 15 },
    mortality: { mortality_healthspan: 100, reliability_icc: 0, intervention_responsiveness: 0, organ_actionability: 0 },
    biohacker: { mortality_healthspan: 25, reliability_icc: 25, intervention_responsiveness: 35, organ_actionability: 15 },
    organs: { mortality_healthspan: 35, reliability_icc: 15, intervention_responsiveness: 10, organ_actionability: 40 }
  };
  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.rankPersona = 'custom';
      state.accWeights = { ...presets[btn.dataset.preset] };
      renderAll();
    }, { signal });
  });

  const resetBtn = document.getElementById('btn-reset-customize');
  if (resetBtn) {
    resetBtn.onclick = () => {
      state.accWeights = { ...DEFAULT_ACC_W };
      state.acsWeights = { ...DEFAULT_ACS_W };
      state.xMode = 'composite';
      state.showCI = true;
      state.showFrontiers = true;
      state.categories = { academic: true, consumer: true, levl_current: true, levl_proposed: true };
      state.tiers = { 0: true, 1: true, 2: true, 3: true, 4: true, 5: true };
      renderAll();
    };
  }

  document.querySelectorAll('[data-xmode]').forEach(btn => {
    btn.addEventListener('click', () => { state.xMode = btn.dataset.xmode; renderAll(); }, { signal });
  });
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => { state.categories[btn.dataset.cat] = !state.categories[btn.dataset.cat]; renderAll(); }, { signal });
  });
  document.querySelectorAll('[data-tier]').forEach(btn => {
    btn.addEventListener('click', () => { const t = Number(btn.dataset.tier); state.tiers[t] = !state.tiers[t]; renderAll(); }, { signal });
  });

  const chkCI = document.getElementById('chk-ci');
  if (chkCI) chkCI.onchange = () => { state.showCI = chkCI.checked; renderAll(); };
  const chkFr = document.getElementById('chk-frontiers');
  if (chkFr) chkFr.onchange = () => { state.showFrontiers = chkFr.checked; renderAll(); };

  // Rankings controls
  document.querySelectorAll('[data-persona]').forEach(btn => {
    btn.addEventListener('click', () => applyRankPersona(btn.dataset.persona), { signal });
  });
  const balSl = document.getElementById('rank-balance-slider');
  if (balSl) balSl.addEventListener('input', () => { state.rankPersona = 'custom'; state.rankBalanceAcc = Number(balSl.value); renderAll(); }, { signal });

  const filtToggle = document.getElementById('btn-rank-filters');
  const filtPanel = document.getElementById('rank-filters-panel');
  if (filtToggle && filtPanel) {
    filtToggle.onclick = () => {
      state.rankFiltersOpen = !state.rankFiltersOpen;
      filtPanel.style.display = state.rankFiltersOpen ? 'block' : 'none';
      filtToggle.classList.toggle('btn-active-subtle', state.rankFiltersOpen);
    };
  }

  document.querySelectorAll('[data-budget]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.rankPersona = 'custom';
      state.rankBudgetMax = btn.dataset.budget === 'Infinity' ? Infinity : Number(btn.dataset.budget);
      renderAll();
    }, { signal });
  });

  const chkPeer = document.getElementById('chk-rank-peer');
  if (chkPeer) chkPeer.onchange = () => { state.rankPersona = 'custom'; state.rankPeerReviewedOnly = chkPeer.checked; renderAll(); };
  const chkNeedle = document.getElementById('chk-rank-needle');
  if (chkNeedle) chkNeedle.onchange = () => { state.rankPersona = 'custom'; state.rankNeedleFreeOnly = chkNeedle.checked; renderAll(); };
  const chkPoa = document.getElementById('chk-rank-poa');
  if (chkPoa) chkPoa.onchange = () => { state.rankPersona = 'custom'; state.rankPoaOnly = chkPoa.checked; renderAll(); };
  const chkProp = document.getElementById('chk-rank-proposed');
  if (chkProp) chkProp.onchange = () => { state.rankIncludeProposed = chkProp.checked; renderAll(); };

  const rankSearch = document.getElementById('rank-search');
  if (rankSearch) rankSearch.oninput = () => { state.rankSearch = rankSearch.value; renderRanked(); };

  // Table search & sorting
  const search = document.getElementById('table-search');
  if (search) search.oninput = () => { state.searchQuery = search.value; renderTable(); };
  document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (state.sortCol === col) state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
      else { state.sortCol = col; state.sortDir = col === 'name' || col === 'cost' ? 'asc' : 'desc'; }
      renderTable();
    }, { signal });
  });

  // Glossary & Methodology modals
  const gBtn = document.getElementById('btn-open-glossary');
  if (gBtn) gBtn.onclick = () => openGlossary(null);
  const gClose = document.getElementById('glossary-close');
  if (gClose) gClose.onclick = closeGlossary;
  const gModal = document.getElementById('glossary-modal');
  if (gModal) gModal.onclick = (e) => { if (e.target === gModal) closeGlossary(); };

  const mBtn = document.getElementById('btn-open-methodology');
  if (mBtn) mBtn.onclick = openMethodology;
  const mClose = document.getElementById('methodology-close');
  if (mClose) mClose.onclick = closeMethodology;
  const mModal = document.getElementById('methodology-modal');
  if (mModal) mModal.onclick = (e) => { if (e.target === mModal) closeMethodology(); };

  const cClose = document.getElementById('checklist-close');
  if (cClose) cClose.onclick = closeChecklistModal;
  const cModal = document.getElementById('checklist-modal');
  if (cModal) cModal.onclick = (e) => { if (e.target === cModal) closeChecklistModal(); };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeGlossary(); closeMethodology(); closeChecklistModal(); closeAllDrawers(); }
  }, { signal });

  applyUrlParams();
  bindTermLinks(document);
  syncTabs();
  applyTheme(false);
  renderAll();
  if (state.detailOpen) renderDetailSheet();
}

  initControls();

  return {
    setTheme(nextTheme) {
      const normalized = nextTheme === 'dark' ? 'dark' : 'light';
      const root = document.getElementById('app-root');
      if (state.themePref === normalized && root && root.dataset.effective === normalized) {
        return;
      }
      state.themePref = normalized;
      applyTheme(false);
    },
    cleanup() {
      ac.abort();
      closeGlossary();
      closeMethodology();
      closeChecklistModal();
      closeAllDrawers();
    }
  };
}
