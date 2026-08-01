/* App-shell interactions + renderers. All numbers come from data.js. */

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
const $ = (id) => document.getElementById(id);

/* ---------- tooltip ---------- */
const tip = el('div', 'tooltip');
tip.style.cssText = 'position:fixed;z-index:10000;background:#1e293b;color:#f8fafc;font-size:12px;line-height:1.45;padding:8px 11px;border-radius:8px;max-width:260px;pointer-events:none;opacity:0;transition:opacity .1s;box-shadow:0 4px 16px rgba(0,0,0,.12)';
document.body.appendChild(tip);
function bindTip(node, title, sub) {
  node.addEventListener('mousemove', (ev) => {
    tip.innerHTML = `<div style="font-weight:700">${title}</div><div style="color:#cbd5e1">${sub}</div>`;
    let x = ev.clientX + 14, y = ev.clientY + 14;
    if (x + 270 > window.innerWidth) x = ev.clientX - 270;
    if (y + 90 > window.innerHeight) y = ev.clientY - 90;
    tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.opacity = 1;
  });
  node.addEventListener('mouseleave', () => { tip.style.opacity = 0; });
}

/* ---------- navigation state ---------- */
const REP_TABS = [
  { id: 'today', icon: '📅', label: 'Today' },
  { id: 'territory', icon: '🗺️', label: 'Territory' },
  { id: 'intel', icon: '💡', label: 'Intel' },
];
let role = 'rep';
let activeTab = 'today';
let precallReturnTab = 'today';

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== `screen-${id}`; });
  $('desktop-tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  $('mobile-tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelector('.app-main').scrollTop = 0;
}

function buildTabs() {
  const desktop = $('desktop-tabs'); const mobile = $('mobile-tabs');
  desktop.innerHTML = ''; mobile.innerHTML = '';
  if (role === 'rep') {
    REP_TABS.forEach((t) => {
      const db = el('button', t.id === activeTab ? 'active' : '', t.label);
      db.dataset.tab = t.id;
      db.addEventListener('click', () => { activeTab = t.id; showScreen(t.id); });
      desktop.append(db);
      const mb = el('button', t.id === activeTab ? 'active' : '',
        `<span class="tab-icon">${t.icon}</span><span class="tab-label">${t.label}</span>`);
      mb.dataset.tab = t.id;
      mb.addEventListener('click', () => { activeTab = t.id; showScreen(t.id); });
      mobile.append(mb);
    });
    mobile.style.display = '';
  } else {
    const db = el('button', 'active', 'Growth');
    db.dataset.tab = 'manager';
    desktop.append(db);
    mobile.style.display = 'none';
  }
}

document.querySelectorAll('.demo-role-btn').forEach((b) => {
  b.addEventListener('click', () => {
    role = b.dataset.role;
    document.querySelectorAll('.demo-role-btn').forEach((x) => x.classList.toggle('demo-role-active', x === b));
    activeTab = role === 'rep' ? 'today' : 'manager';
    buildTabs();
    showScreen(activeTab);
  });
});

/* ---------- Today ---------- */
function renderMode(modeKey) {
  const m = SAMPLE.mode[modeKey];
  const badge = $('mode-badge');
  badge.dataset.mode = modeKey;
  badge.innerHTML = `<span>${m.icon}</span> ${m.label} <span class="mode-range">(${m.range})</span>`;
  $('mode-time').textContent = m.time + ' · sample';
  $('mode-desc').textContent = m.desc;
  $('mode-switcher').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.mode === modeKey));
}
function buildModeSwitcher() {
  const wrap = $('mode-switcher');
  Object.entries(SAMPLE.mode).forEach(([key, m]) => {
    const b = el('button', 'copilot-mode-btn' + (key === 'morning' ? ' active' : ''),
      `<span class="copilot-mode-btn-icon">${m.icon}</span><span class="copilot-mode-btn-label">${m.label}</span>`);
    b.dataset.mode = key;
    b.addEventListener('click', () => renderMode(key));
    wrap.append(b);
  });
  renderMode('morning');
}

function renderToday() {
  const hs = $('hero-stats');
  SAMPLE.hero.stats.forEach((s, i) => {
    if (i > 0) hs.append(el('div', 'copilot-hero-divider'));
    hs.append(el('div', 'copilot-hero-stat',
      `<div class="stat-value">${s.value}${s.unit ? `<span class="stat-unit">${s.unit}</span>` : ''}</div><div class="stat-label">${s.label}</div>`));
  });
  const fs = SAMPLE.hero.firstStop;
  $('hero-first-name').innerHTML = `${fs.name} <span class="heat-badge ${fs.tier}">${fs.tier} ${fs.score}</span>`;
  $('hero-lead-with').textContent = fs.leadWith;
  $('hero-first-stop').addEventListener('click', () => openPrecall());

  const pq = $('priority-queue');
  $('pq-count').textContent = SAMPLE.priorityQueue.length;
  SAMPLE.priorityQueue.forEach((p, i) => {
    const row = el('div', 'copilot-priority-queue-item');
    row.append(el('span', 'copilot-priority-rank', String(i + 1)));
    const info = el('div', 'copilot-priority-queue-info');
    info.append(el('div', 'copilot-priority-queue-name',
      `${p.name} <span class="heat-badge heat-badge-sm ${p.tier}">${p.score}</span>`));
    info.append(el('div', 'copilot-priority-queue-meta', p.meta));
    const tags = el('div', 'reason-tags');
    p.tags.forEach((t) => tags.append(el('span', 'reason-tag', t)));
    info.append(tags);
    row.append(info);
    row.addEventListener('click', () => openPrecall());
    pq.append(row);
  });

  $('sv-count').textContent = SAMPLE.suggestedVisits.length;
  SAMPLE.suggestedVisits.forEach((s) => {
    $('suggested-visits').append(el('div', 'copilot-row',
      `<div class="row-title">${s.title}</div><div class="row-meta">${s.meta}</div>`));
  });
  $('rc-count').textContent = SAMPLE.recentChanges.length;
  SAMPLE.recentChanges.forEach((c) => {
    $('recent-changes').append(el('div', 'copilot-row',
      `<div class="row-title">${c.title}</div><div class="row-meta">${c.meta}</div>`));
  });
}

/* ---------- Territory ---------- */
function renderTerritory() {
  SAMPLE.refKpis.forEach((k) => {
    $('territory-kpis').append(el('div', 'mgr-total-card',
      `<div class="mgr-total-value">${k.value}</div><div class="mgr-total-label">${k.label}</div>`));
  });
  const list = $('territory-accounts');
  SAMPLE.accounts.forEach((a) => {
    const card = el('div', 'account-card');
    const chips = a.chips.map(([cls, label]) => `<span class="service-chip ${cls}">${label}</span>`).join('');
    card.innerHTML = `
      <div class="account-card-header">
        <div><h3>${a.name}</h3><div class="meta">${a.type}</div></div>
        <div style="display:flex;align-items:center;gap:6px"><span class="account-score">${a.score}</span><span class="heat-badge ${a.tier}">${a.tier}</span></div>
      </div>
      <div class="meta">${a.reasons}</div>
      <div class="service-chips">${chips}</div>
      <div class="meta" style="margin-top:6px">Last visit ${a.last} ago · <b style="color:var(--accent)">Next:</b> ${a.next}</div>`;
    bindTip(card, `${a.name} — score ${a.score}`, `Why: ${a.reasons}. Every score ships with its reasons — no black-box numbers.`);
    card.addEventListener('click', () => openPrecall());
    list.append(card);
  });
  SAMPLE.whitespace.forEach((w) => {
    $('territory-whitespace').append(el('div', 'account-card',
      `<div class="account-card-header"><div><h3>${w.name}</h3></div><span class="heat-badge cold">new</span></div><div class="meta">${w.why}</div>`));
  });
  $('territory-note').textContent = SAMPLE.accountsNote;
  $('territory-subtabs').querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => {
      $('territory-subtabs').querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
      $('territory-accounts').hidden = b.dataset.sub !== 'accounts';
      $('territory-note').hidden = b.dataset.sub !== 'accounts';
      $('territory-whitespace').hidden = b.dataset.sub !== 'whitespace';
      if (b.dataset.sub === 'whitespace') {
        $('territory-note').hidden = true;
      }
    });
  });
}

/* ---------- Pre-call ---------- */
let pcView = 'field';
let hbOpen = true;

function openPrecall() {
  if (role !== 'rep') return;
  precallReturnTab = activeTab;
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== 'screen-precall'; });
  document.querySelector('.app-main').scrollTop = 0;
  renderPrecall();
}
$('precall-back').addEventListener('click', () => { activeTab = precallReturnTab; showScreen(precallReturnTab); });
$('pc-toggle').querySelectorAll('button').forEach((b) => {
  b.addEventListener('click', () => {
    pcView = b.dataset.view;
    $('pc-toggle').querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
    renderPrecall();
  });
});

function heatBreakdownHTML(p) {
  const factors = p.heat.factors.map((f) => {
    const pct = Math.round((f.weighted / f.weight) * 100);
    const color = pct >= 80 ? '#ef4444' : pct >= 50 ? '#f59e0b' : '#22c55e';
    return `<div class="hb-factor">
      <div class="hb-factor-row"><span class="hb-factor-name">${f.name} (${f.weight}%)</span><span class="hb-factor-val">${f.weighted}/${f.weight}</span></div>
      <div class="hb-track"><div class="hb-fill" style="width:${pct}%;background:${color}"></div></div>
      <div class="hb-factor-desc">${f.desc}</div></div>`;
  }).join('');
  const chips = p.heat.drivers.map((d) => `<span class="hb-driver-chip">${d}</span>`).join('');
  return `<div class="hb" id="hb-panel">
    <div class="hb-header">
      <div class="hb-header-row">
        <div><span class="hb-score" style="color:#ef4444">${p.score}</span><span class="hb-score-max">/ 100</span></div>
        <div><span class="hb-tier-pill" style="background:#ef444420;color:#ef4444">${p.tier}</span>
        <button class="hb-close" id="hb-close">Close</button></div>
      </div>
      <div class="hb-account">${p.name} · factors are org-configurable — published, never a black box</div>
    </div>
    <div class="hb-factors">${factors}</div>
    <div class="hb-drivers"><div class="hb-drivers-eyebrow">Key Drivers</div><div class="hb-driver-chips">${chips}</div></div>
  </div>`;
}

function renderPrecall() {
  const p = SAMPLE.precall;
  const body = $('precall-body');
  const alerts = p.alerts.map((a) => `<div class="pc-alert ${a.kind}">${a.html}</div>`).join('');
  const tiles = p.tiles.map((t) =>
    `<div class="pc-tile"><div class="pc-tile-eyebrow">${t.eyebrow}</div><div class="pc-tile-name">${t.name}</div><div class="pc-tile-sub">${t.sub}</div></div>`).join('');

  let html = `
    <div class="pc-hero">
      <h2>${p.name}</h2>
      <div class="pc-hero-sub">${p.sub}</div>
      <div class="pc-hero-badges">
        <span class="pc-territory-pill">${p.territory}</span>
        <button class="pc-heat-pill ${p.tier}" id="pc-heat-pill" title="Toggle score breakdown">${p.tier.toUpperCase()} ${p.score}</button>
        <span class="pc-last-visit">Last visit: <strong>${p.lastVisit}</strong></span>
      </div>
      <div class="pc-actions">
        <button class="pc-action-primary">🎤 Record Visit</button>
        <button class="pc-action-outline">+ Follow-up</button>
        <button class="pc-action-outline">🧭 Directions</button>
      </div>
    </div>
    <div class="pc-section">
      <div class="pc-section-header teal">🤖 AI Pre-Call Brief</div>
      ${alerts}
      <div class="pc-tiles">${tiles}</div>
      <div class="copilot-lead-with"><div class="copilot-lead-with-label">Lead with</div><div class="copilot-lead-with-text">${p.leadWith}</div></div>
    </div>
    ${hbOpen ? heatBreakdownHTML(p) : ''}`;

  if (pcView === 'full') {
    const contacts = p.contacts.map((c) =>
      `<div class="pc-contact-row"><div class="pc-contact-name">${c.name}${c.primary ? ' <span class="pc-primary-chip">Primary</span>' : ''}</div><div class="pc-contact-sub">${c.sub}</div></div>`).join('');
    const commitments = p.commitments.map((c, i) =>
      `<div class="pc-item"><b>${['①','②','③'][i]}</b> ${c.title} — <span style="color:var(--text-muted)">${c.meta}</span></div>`).join('');
    const visits = p.visits.map((v) =>
      `<div class="pc-item"><div class="date">${v.date}</div>${v.note}</div>`).join('');
    const rd = p.referralData;
    html += `
      <div class="pc-section"><div class="pc-section-header">Contacts</div>${contacts}</div>
      <div class="pc-section"><div class="pc-section-header">Open Commitments</div>${commitments}</div>
      <div class="pc-section"><div class="pc-section-header">Referral Data — ${rd.motion}</div>
        <div class="pc-item">Stated <b class="mgr-num">${rd.stated}</b>/mo · Actual <b class="mgr-num">${rd.actual}</b> · Gap <b style="color:var(--hot)">−${rd.stated - rd.actual}</b></div>
        <div class="pc-item"><div class="date">Barrier</div>${rd.barrier}</div></div>
      <div class="pc-section"><div class="pc-section-header">Visit History</div>${visits}</div>`;
  }
  body.innerHTML = html;
  const pill = $('pc-heat-pill');
  pill.addEventListener('click', () => { hbOpen = !hbOpen; renderPrecall(); });
  const close = $('hb-close');
  if (close) close.addEventListener('click', () => { hbOpen = false; renderPrecall(); });
}

/* ---------- Manager ---------- */
function renderManager() {
  SAMPLE.mgrTotals.forEach((t) => {
    $('mgr-totals').append(el('div', 'mgr-total-card',
      `<div class="mgr-total-value${t.alert ? ' alert' : ''}">${t.value}</div><div class="mgr-total-label">${t.label}</div>`));
  });

  const total = SAMPLE.channels.reduce((s, c) => s + c.n, 0);
  const max = Math.max(...SAMPLE.channels.map((c) => c.n));
  const ch = $('mgr-channels');
  SAMPLE.channels.forEach((c) => {
    const pct = Math.round((c.n / total) * 100);
    const row = el('div', 'admin-heat-bar');
    row.innerHTML = `
      <div class="admin-heat-label">${c.name}${c.note ? `<span class="note">${c.note}</span>` : ''}</div>
      <div class="admin-heat-bar-track"><div class="admin-heat-bar-fill" style="width:${(c.n / max) * 100}%;background:${c.color}"></div></div>
      <div class="admin-heat-count">${pct}%</div>`;
    bindTip(row, c.name, `${c.n} of ${total} bookings (${pct}%) — sample data. ${c.tip}`);
    ch.append(row);
  });
  const u = SAMPLE.untappedChannel;
  const urow = el('div', 'admin-heat-bar');
  urow.innerHTML = `
    <div class="admin-heat-label">${u.name}<span class="note">${u.note}</span></div>
    <div class="admin-heat-bar-track admin-heat-track-untapped"><div class="admin-heat-bar-fill untapped"></div></div>
    <div class="admin-heat-count">0</div>`;
  bindTip(urow, u.name, u.tip);
  ch.append(urow);

  const ramp = ['#99f6e4', '#5eead4', '#2dd4bf', '#14b8a6', '#0f766e', '#115e59'];
  const fmax = SAMPLE.funnel[0].n;
  const fw = $('mgr-funnel');
  SAMPLE.funnel.forEach((f, i) => {
    const row = el('div', 'funnel-row');
    row.innerHTML = `<div class="funnel-label">${f.stage}</div>
      <div class="funnel-bar${i < 2 ? ' light' : ''}" style="width:${Math.max((f.n / fmax) * 100, 12)}%;background:${ramp[i]}">${f.n.toLocaleString()}</div>`;
    fw.append(row);
    const prev = f.from ? SAMPLE.funnel.find((x) => x.stage === f.from) : (i > 0 ? SAMPLE.funnel[i - 1] : null);
    if (prev && !prev.from) {
      fw.append(el('div', 'funnel-step', `↳ ${Math.round((f.n / prev.n) * 100)}% of ${prev.stage.toLowerCase()}`));
    }
  });
  $('mgr-funnel-note').textContent = SAMPLE.funnelNote;

  const st = $('mgr-stated');
  SAMPLE.statedVsActual.forEach((s) => {
    const gap = s.stated - s.actual;
    st.append(el('div', 'mgr-row mgr-cols-stated', `
      <div class="mgr-name"><span>${s.practice}</span><span class="mgr-spec">${s.motion}</span></div>
      <span class="mgr-num">${s.stated}</span><span class="mgr-num">${s.actual}</span>
      ${gap === 0 ? '<span class="mgr-gap-ok">on track</span>' : `<span class="mgr-gap-neg">−${gap}</span>`}
      <span class="mgr-barrier">${s.barrier}</span>`));
  });

  SAMPLE.cantShowYet.forEach((m) => {
    $('mgr-cantshow').append(el('div', 'copilot-row',
      `<div class="row-title">${m.metric}</div><div class="row-meta">needs: ${m.needs}</div>`));
  });
}

/* ---------- boot ---------- */
buildTabs();
buildModeSwitcher();
renderToday();
renderTerritory();
renderManager();
showScreen('today');

/* deep links for review: #today #territory #intel #manager #precall */
const hash = (location.hash || '').replace('#', '');
if (hash === 'manager') {
  document.querySelector('.demo-role-btn[data-role="manager"]').click();
} else if (hash === 'precall') {
  openPrecall();
} else if (['territory', 'intel'].includes(hash)) {
  activeTab = hash; buildTabs(); showScreen(hash);
}
