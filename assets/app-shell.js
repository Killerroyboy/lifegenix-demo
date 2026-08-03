/* App-shell interactions + renderers. All numbers come from data.js.
   Interaction rule: everything that looks tappable does something real —
   no dead controls in the demo. */

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
const $ = (id) => document.getElementById(id);
const TIER_COLORS = { hot: '#dc2626', warm: '#d97706', nurture: '#16a34a', cold: '#6b7280' };
const acct = (name) => SAMPLE.accounts.find((a) => a.name === name);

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

/* ---------- toasts ---------- */
const toastBox = el('div', 'toast-container');
document.body.appendChild(toastBox);
function toast(msg, type = 'info') {
  const t = el('div', `toast toast-${type}`, msg);
  toastBox.append(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 320); }, 3200);
}

/* ---------- navigation state ---------- */
const REP_TABS = [
  { id: 'today', icon: '📅', label: 'Today' },
  { id: 'territory', icon: '🗺️', label: 'Territory' },
  { id: 'intel', icon: '💡', label: 'Intel' },
];
const MGR_TABS = [
  { id: 'manager', icon: '📊', label: 'Growth' },
  { id: 'marketing', icon: '📣', label: 'Marketing' },
];
let role = 'rep';
let activeTab = 'today';
let precallReturnTab = 'today';
let currentBrief = null;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== `screen-${id}`; });
  $('desktop-tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  $('mobile-tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelector('.app-main').scrollTop = 0;
  if (id === 'territory') setTimeout(initMap, 60);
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
    MGR_TABS.forEach((t) => {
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

/* ---------- header popovers ---------- */
const POPS = ['pop-ai', 'pop-notif', 'pop-user'];
function closePops(except) {
  POPS.forEach((id) => { if (id !== except) $(id).hidden = true; });
}
function bindPop(btnId, popId) {
  $(btnId).addEventListener('click', (ev) => {
    ev.stopPropagation();
    const p = $(popId);
    const wasHidden = p.hidden;
    closePops();
    p.hidden = !wasHidden;
  });
}
bindPop('btn-ai', 'pop-ai');
bindPop('btn-notif', 'pop-notif');
$('btn-notif').addEventListener('click', () => { const d = document.querySelector('.notif-dot'); if (d) d.remove(); });
bindPop('btn-user', 'pop-user');
document.addEventListener('click', (ev) => { if (!ev.target.closest('.pop')) closePops(); });

function renderPops() {
  $('ai-q').textContent = '“' + SAMPLE.aiChat.question + '”';
  $('ai-a').innerHTML = SAMPLE.aiChat.answer;
  $('ai-note').textContent = SAMPLE.aiChat.note;
  SAMPLE.notifications.forEach((n) => {
    const row = el('div', 'pop-row', `<div class="row-title">${n.title}</div><div class="row-meta">${n.meta}</div>`);
    row.addEventListener('click', () => { closePops(); openPrecall(n.account); });
    $('notif-list').append(row);
  });
}

/* ---------- Today: modes ---------- */
let currentMode = 'morning';
function renderMode(modeKey) {
  currentMode = modeKey;
  const m = SAMPLE.mode[modeKey];
  const badge = $('mode-badge');
  badge.dataset.mode = modeKey;
  badge.innerHTML = `<span>${m.icon}</span> ${m.label} <span class="mode-range">(${m.range})</span>`;
  $('mode-time').textContent = m.time + ' · Thu Jul 30 · sample';
  $('mode-desc').textContent = m.desc;
  $('mode-switcher').querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.mode === modeKey));
  ['morning', 'active', 'eod', 'rest'].forEach((k) => { $(`mode-${k}`).hidden = k !== modeKey; });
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
  $('hero-first-stop').addEventListener('click', () => openPrecall(fs.name));

  $('pq-count').textContent = SAMPLE.priorityQueue.length;
  SAMPLE.priorityQueue.forEach((p, i) => {
    const row = el('div', 'copilot-priority-queue-item');
    row.append(el('span', 'copilot-priority-rank', String(i + 1)));
    const info = el('div', 'copilot-priority-queue-info');
    info.append(el('div', 'copilot-priority-queue-name',
      `${p.name} <span class="heat-badge heat-badge-sm ${p.tier}">${p.score}</span>${p.urgent ? ' <span class="urgent-chip">urgent</span>' : ''}`));
    info.append(el('div', 'copilot-priority-queue-meta', p.meta));
    const tags = el('div', 'reason-tags');
    p.tags.forEach((t) => tags.append(el('span', 'reason-tag', t)));
    info.append(tags);
    row.append(info);
    row.addEventListener('click', () => openPrecall(p.name));
    $('priority-queue').append(row);
  });

  $('sv-count').textContent = SAMPLE.suggestedVisits.length;
  SAMPLE.suggestedVisits.forEach((s) => {
    const row = el('div', 'copilot-row clickable',
      `<div class="row-title">${s.title}</div><div class="row-meta">${s.meta}</div>`);
    row.addEventListener('click', () => {
      if (s.goto === 'whitespace') gotoTerritory('whitespace');
      else openPrecall(s.title);
    });
    $('suggested-visits').append(row);
  });
  $('rc-count').textContent = SAMPLE.recentChanges.length;
  SAMPLE.recentChanges.forEach((c) => {
    const row = el('div', 'copilot-row clickable',
      `<div class="row-title">${c.title}</div><div class="row-meta">${c.meta}</div>`);
    row.addEventListener('click', () => openPrecall(c.account));
    $('recent-changes').append(row);
  });

  // active mode
  const am = SAMPLE.activeMode;
  $('active-greeting').textContent = am.greeting;
  $('route-count').textContent = am.route.length;
  am.route.forEach((r) => {
    const row = el('div', `route-row ${r.status}`, `
      <span class="route-time">${r.time}</span>
      <span class="route-status-icon">${r.status === 'done' ? '✓' : r.status === 'next' ? '▶' : '·'}</span>
      <div class="route-info">
        <div class="row-title">${r.name}${r.status === 'next' ? ' <span class="route-next-chip">NEXT</span>' : ''}</div>
        <div class="row-meta">${r.note}</div>
      </div>`);
    row.addEventListener('click', () => openPrecall(r.name));
    $('active-route').append(row);
  });
  const ad = el('div', 'copilot-row clickable', `<div class="row-title">📍 ${am.addOn.text}</div>`);
  ad.addEventListener('click', () => openPrecall(am.addOn.account));
  $('active-addon').append(ad);

  // eod mode
  const em = SAMPLE.eodMode;
  $('eod-greeting').textContent = em.greeting;
  $('eod-visit-count').textContent = em.visits.length;
  em.visits.forEach((v) => {
    const row = el('div', 'copilot-row clickable',
      `<div class="row-title">${v.name} <span class="sentiment ${v.sentiment}">${v.sentiment}</span></div><div class="row-meta">${v.note}</div>`);
    row.addEventListener('click', () => openPrecall(v.name));
    $('eod-visits').append(row);
  });
  $('eod-cap-count').textContent = em.captured.length;
  em.captured.forEach((c) => {
    $('eod-captured').append(el('div', 'copilot-row',
      `<div class="row-title">${c.title}</div><div class="row-meta">${c.meta}</div>`));
  });
  $('eod-tomorrow').textContent = em.tomorrow;

  // rest mode
  $('rest-icon').textContent = SAMPLE.restMode.icon;
  $('rest-title').textContent = SAMPLE.restMode.title;
  $('rest-desc').textContent = SAMPLE.restMode.desc;
}

/* ---------- Territory ---------- */
function gotoTerritory(sub) {
  if (role !== 'rep') return;
  activeTab = 'territory';
  buildTabs();
  showScreen('territory');
  const btn = document.querySelector(`#territory-subtabs button[data-sub="${sub}"]`);
  if (btn) btn.click();
}

function setTerritorySub(sub) {
  $('territory-subtabs').querySelectorAll('button').forEach((x) => x.classList.toggle('active', x.dataset.sub === sub));
  $('territory-map-wrap').hidden = sub !== 'map';
  $('territory-accounts').hidden = sub !== 'accounts';
  $('territory-whitespace').hidden = sub !== 'whitespace';
  if (sub === 'map') setTimeout(initMap, 60);
}

function renderTerritory() {
  SAMPLE.refKpis.forEach((k) => {
    $('territory-kpis').append(el('div', 'mgr-total-card',
      `<div class="mgr-total-value">${k.value}</div><div class="mgr-total-label">${k.label}</div>${k.sub ? `<div class="mgr-total-sub">${k.sub}</div>` : ''}`));
  });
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
    bindTip(card, `${a.name} — score ${a.score}`, `Why: ${a.reasons}. Tap to open the pre-call brief.`);
    card.addEventListener('click', () => openPrecall(a.name));
    $('territory-accounts').append(card);
  });
  SAMPLE.whitespace.forEach((w) => {
    const card = el('div', 'account-card',
      `<div class="account-card-header"><div><h3>${w.name}</h3></div><span class="heat-badge cold">new</span></div><div class="meta">${w.why}</div>`);
    bindTip(card, w.name, 'Whitespace target — no relationship yet. First-visit goals live in the playbook; a brief is created at first contact.');
    card.addEventListener('click', () => toast('No brief yet — a pre-call brief is created at first contact.', 'info'));
    $('territory-whitespace').append(card);
  });
  $('territory-note').textContent = SAMPLE.accountsNote;
  $('territory-subtabs').querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => setTerritorySub(b.dataset.sub));
  });
}

/* ---------- Territory map (Leaflet) ---------- */
let map = null;
function initMap() {
  const mount = $('territory-map');
  if (!mount || $('territory-map-wrap').hidden || $('screen-territory').hidden) return;
  if (map) { map.invalidateSize(); return; }
  if (typeof L === 'undefined') {
    mount.innerHTML = '<div class="map-fallback">Map tiles need a network connection — account locations render here when online.</div>';
    return;
  }
  map = L.map(mount, { scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  const pts = [];
  SAMPLE.accounts.forEach((a) => {
    pts.push([a.lat, a.lng]);
    const mk = L.circleMarker([a.lat, a.lng], {
      radius: 9, color: '#ffffff', weight: 2, fillColor: TIER_COLORS[a.tier], fillOpacity: 0.95,
    }).addTo(map);
    mk.bindPopup(`<div class="map-pop">
      <div class="map-pop-name">${a.name}</div>
      <div class="map-pop-meta">${a.type}</div>
      <div class="map-pop-meta"><b style="color:${TIER_COLORS[a.tier]}">${a.tier.toUpperCase()} ${a.score}</b> · ${a.reasons}</div>
      <a href="#" onclick="window.__openBrief('${a.name.replace(/'/g, "\\'")}');return false;">Open pre-call brief →</a>
    </div>`);
  });
  SAMPLE.whitespace.forEach((w) => {
    pts.push([w.lat, w.lng]);
    const mk = L.circleMarker([w.lat, w.lng], {
      radius: 8, color: '#64748b', weight: 2, dashArray: '3 3', fillColor: '#e2e8f0', fillOpacity: 0.7,
    }).addTo(map);
    mk.bindPopup(`<div class="map-pop"><div class="map-pop-name">${w.name}</div><div class="map-pop-meta">Whitespace — ${w.why}</div></div>`);
  });
  const home = SAMPLE.org.home;
  pts.push([home.lat, home.lng]);
  L.marker([home.lat, home.lng], {
    icon: L.divIcon({ className: 'home-icon', html: `<img src="assets/lifegenix-mark.svg" alt="LifeGenix">`, iconSize: [34, 38], iconAnchor: [17, 19] }),
  }).addTo(map).bindPopup(`<div class="map-pop"><div class="map-pop-name">${home.label}</div><div class="map-pop-meta">Home base</div></div>`);
  map.fitBounds(pts, { padding: [30, 30] });
}
window.__openBrief = (name) => { if (map) map.closePopup(); openPrecall(name); };

/* ---------- Pre-call ---------- */
let pcView = 'field';
let hbOpen = true;

function openPrecall(name) {
  if (role !== 'rep') return;
  const brief = SAMPLE.briefs[name];
  if (!brief) { toast(`No brief for ${name} yet — it gets created at first contact.`, 'info'); gotoTerritory('whitespace'); return; }
  currentBrief = name;
  hbOpen = true;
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

function heatBreakdownHTML(name, a, brief) {
  const color = TIER_COLORS[a.tier];
  const factors = SAMPLE.heatFactorMeta.map((meta, i) => {
    const weighted = brief.heat.factors[i];
    const pct = Math.round((weighted / meta.weight) * 100);
    const fill = pct >= 80 ? '#ef4444' : pct >= 50 ? '#f59e0b' : '#22c55e';
    return `<div class="hb-factor">
      <div class="hb-factor-row"><span class="hb-factor-name">${meta.name} (${meta.weight}%)</span><span class="hb-factor-val">${weighted}/${meta.weight}</span></div>
      <div class="hb-track"><div class="hb-fill" style="width:${pct}%;background:${fill}"></div></div>
      <div class="hb-factor-desc">${meta.desc}</div></div>`;
  }).join('');
  const chips = brief.heat.drivers.map((d) => `<span class="hb-driver-chip">${d}</span>`).join('');
  return `<div class="hb" id="hb-panel">
    <div class="hb-header">
      <div class="hb-header-row">
        <div><span class="hb-score" style="color:${color}">${a.score}</span><span class="hb-score-max">/ 100</span></div>
        <div><span class="hb-tier-pill" style="background:${color}20;color:${color}">${a.tier}</span>
        <button class="hb-close" id="hb-close">Close</button></div>
      </div>
      <div class="hb-account">${name} · factors are org-configurable — published, never a black box</div>
    </div>
    <div class="hb-factors">${factors}</div>
    <div class="hb-drivers"><div class="hb-drivers-eyebrow">Key Drivers</div><div class="hb-driver-chips">${chips}</div></div>
  </div>`;
}

function renderPrecall() {
  const name = currentBrief;
  const brief = SAMPLE.briefs[name];
  const a = acct(name);
  $('precall-route-label').textContent = brief.routeLabel || 'Off-route visit · sample territory';
  let alerts = brief.alerts.map((al) => `<div class="pc-alert ${al.kind}">${al.html}</div>`).join('');
  if (currentMode === 'eod') {
    alerts = `<div class="pc-alert staffing"><b>Post-visit view:</b> this brief shows the pre-visit state — today's outcomes live in End of Day (demo).</div>` + alerts;
  }
  const tiles = brief.tiles.map((t) =>
    `<div class="pc-tile"><div class="pc-tile-eyebrow">${t.eyebrow}</div><div class="pc-tile-name">${t.name}</div><div class="pc-tile-sub">${t.sub}</div></div>`).join('');
  const tierColor = TIER_COLORS[a.tier];

  let html = `
    <div class="pc-hero">
      <h2>${name}</h2>
      <div class="pc-hero-sub">${brief.sub}</div>
      <div class="pc-hero-badges">
        <span class="pc-territory-pill">${SAMPLE.rep.territory}</span>
        <button class="pc-heat-pill" id="pc-heat-pill" style="background:${tierColor}" title="Toggle score breakdown">${a.tier.toUpperCase()} ${a.score}</button>
        <span class="pc-last-visit">Last visit: <strong>${brief.visits.length ? brief.visits[0].date.replace(' (sample)', '') : 'Never'}</strong></span>
      </div>
      <div class="pc-actions">
        <button class="pc-action-primary" id="pc-record">🎤 Record Visit</button>
        <button class="pc-action-outline" id="pc-followup">+ Follow-up</button>
        <button class="pc-action-outline" id="pc-directions">🧭 Directions</button>
      </div>
    </div>
    <div class="pc-section">
      <div class="pc-section-header teal">🤖 AI Pre-Call Brief</div>
      ${alerts}
      <div class="pc-tiles">${tiles}</div>
      <div class="copilot-lead-with"><div class="copilot-lead-with-label">Lead with</div><div class="copilot-lead-with-text">${brief.leadWith}</div></div>
    </div>
    ${hbOpen ? heatBreakdownHTML(name, a, brief) : ''}`;

  if (pcView === 'full') {
    const contacts = brief.contacts.length
      ? brief.contacts.map((c) =>
        `<div class="pc-contact-row"><div class="pc-contact-name">${c.name}${c.primary ? ' <span class="pc-primary-chip">Primary</span>' : ''}</div><div class="pc-contact-sub">${c.sub}</div></div>`).join('')
      : '<div class="pc-contact-sub">No contacts mapped yet — capturing them is the first-visit goal.</div>';
    const commitments = brief.commitments.length
      ? brief.commitments.map((c, i) =>
        `<div class="pc-item"><b>${['①','②','③','④'][i] || '•'}</b> ${c.title} — <span style="color:var(--text-muted)">${c.meta}</span></div>`).join('')
      : '<div class="pc-contact-sub">No open commitments on this account.</div>';
    const visits = brief.visits.map((v) =>
      `<div class="pc-item"><div class="date">${v.date}</div>${v.note}</div>`).join('');
    let rdHtml = '';
    if (brief.referralData) {
      const rd = brief.referralData;
      const gap = rd.stated - rd.actual;
      rdHtml = `<div class="pc-section"><div class="pc-section-header">Referral Data — ${rd.motion}</div>
        <div class="pc-item">Stated <b class="mgr-num">${rd.stated}</b>/mo · Actual <b class="mgr-num">${rd.actual}</b> · ${gap === 0 ? '<b style="color:var(--nurture)">on track</b>' : `Gap <b style="color:var(--hot)">−${gap}</b>`}</div>
        <div class="pc-item"><div class="date">Barrier</div>${rd.barrier}</div></div>`;
    }
    html += `
      <div class="pc-section"><div class="pc-section-header">Contacts</div>${contacts}</div>
      <div class="pc-section" id="pc-commitments"><div class="pc-section-header">Open Commitments</div>${commitments}</div>
      ${rdHtml}
      <div class="pc-section"><div class="pc-section-header">Visit History</div>${visits}</div>`;
  }
  $('precall-body').innerHTML = html;

  $('pc-heat-pill').addEventListener('click', () => { hbOpen = !hbOpen; renderPrecall(); });
  const close = $('hb-close');
  if (close) close.addEventListener('click', () => { hbOpen = false; renderPrecall(); });
  $('pc-record').addEventListener('click', () =>
    toast('Voice capture starts here in the product — this demo keeps the mic off.', 'info'));
  $('pc-directions').addEventListener('click', () =>
    toast('Opens turn-by-turn navigation in the product.', 'info'));
  $('pc-followup').addEventListener('click', () => {
    brief.commitments.push({ title: 'Follow-up added from the demo', meta: 'this session only — nothing is saved' });
    toast('Follow-up added to Open Commitments (demo — this session only).', 'success');
    if (pcView !== 'full') {
      pcView = 'full';
      $('pc-toggle').querySelectorAll('button').forEach((x) => x.classList.toggle('active', x.dataset.view === 'full'));
    }
    renderPrecall();
  });
}

/* ---------- Manager ---------- */
function renderManager() {
  SAMPLE.mgrTotals.forEach((t) => {
    $('mgr-totals').append(el('div', 'mgr-total-card',
      `<div class="mgr-total-value${t.alert ? ' alert' : ''}">${t.value}</div><div class="mgr-total-label">${t.label}</div>${t.sub ? `<div class="mgr-total-sub">${t.sub}</div>` : ''}`));
  });

  const total = SAMPLE.channels.reduce((s, c) => s + c.n, 0);
  SAMPLE.channels.forEach((c) => {
    const pct = Math.round((c.n / total) * 100);
    const row = el('div', 'admin-heat-bar');
    row.innerHTML = `
      <div class="admin-heat-label">${c.name}${c.isNew ? ' <span class="channel-new-badge">new</span>' : ''}${c.note ? `<span class="note">${c.note}</span>` : ''}</div>
      <div class="admin-heat-bar-track"><div class="admin-heat-bar-fill" style="width:${(c.n / total) * 100}%;background:${c.color}"></div></div>
      <div class="admin-heat-count">${pct}%</div>`;
    bindTip(row, c.name, `${c.n} of ${total} bookings (${pct}%) — sample data. ${c.tip}`);
    row.addEventListener('click', () => toast(`${c.name}: ${c.n} of ${total} bookings — ${c.tip}`, 'info'));
    $('mgr-channels').append(row);
  });

  const ramp = ['#99f6e4', '#5eead4', '#2dd4bf', '#14b8a6', '#0f766e', '#115e59'];
  const fmax = SAMPLE.funnel[0].n;
  SAMPLE.funnel.forEach((f, i) => {
    const row = el('div', 'funnel-row');
    row.innerHTML = `<div class="funnel-label">${f.stage}</div>
      <div class="funnel-bar${i < 2 ? ' light' : ''}" style="width:${Math.max((f.n / fmax) * 100, 4)}%;background:${ramp[i]}">${f.n.toLocaleString()}</div>`;
    $('mgr-funnel').append(row);
    const prev = f.from ? SAMPLE.funnel.find((x) => x.stage === f.from) : (i > 0 ? SAMPLE.funnel[i - 1] : null);
    if (prev && !prev.from) {
      $('mgr-funnel').append(el('div', 'funnel-step', `↳ ${Math.round((f.n / prev.n) * 100)}% of ${prev.stage.toLowerCase()}`));
    }
  });
  $('mgr-funnel-note').textContent = SAMPLE.funnelNote;

  SAMPLE.statedVsActual.forEach((s) => {
    const gap = s.stated - s.actual;
    $('mgr-stated').append(el('div', 'mgr-row mgr-cols-stated', `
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

/* ---------- Marketing tab ---------- */
function renderMarketing() {
  SAMPLE.mktKpis.forEach((k) => {
    $('mkt-kpis').append(el('div', 'mgr-total-card',
      `<div class="mgr-total-value alert">${k.value}</div><div class="mgr-total-label">${k.label}</div><div class="mgr-total-sub">${k.sub}</div>`));
  });
  $('leak-count').textContent = SAMPLE.leaks.length;
  SAMPLE.leaks.forEach((l) => {
    const row = el('div', 'leak-row', `
      <div class="leak-n">${l.n}</div>
      <div class="leak-info">
        <div class="leak-name">${l.name} <span class="leak-math">${l.math}</span></div>
        <div class="leak-where">${l.where}</div>
        <div class="leak-fix">→ ${l.fix}</div>
      </div>`);
    row.addEventListener('click', () => {
      const target = $(l.anchor);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('leak-list').append(row);
  });
  $('mkt-growth-link').addEventListener('click', (ev) => {
    ev.preventDefault(); activeTab = 'manager'; buildTabs(); showScreen('manager');
  });
}

/* ---------- boot ---------- */
buildTabs();
buildModeSwitcher();
renderToday();
renderTerritory();
renderManager();
renderMarketing();
renderPops();
$('intel-territory-link').addEventListener('click', (ev) => { ev.preventDefault(); gotoTerritory('map'); });
showScreen('today');

$('marketing-measure').addEventListener('click', () => { activeTab = 'manager'; buildTabs(); showScreen('manager'); });

/* deep links for review: #today #territory #intel #manager #marketing #precall */
const hash = (location.hash || '').replace('#', '');
if (hash === 'manager' || hash === 'marketing') {
  document.querySelector('.demo-role-btn[data-role="manager"]').click();
  if (hash === 'marketing') { activeTab = 'marketing'; buildTabs(); showScreen('marketing'); }
} else if (hash === 'precall') {
  openPrecall(SAMPLE.hero.firstStop.name);
} else if (['territory', 'intel'].includes(hash)) {
  activeTab = hash; buildTabs(); showScreen(hash);
}
