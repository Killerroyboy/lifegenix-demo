/* ============================================================================
   SYNTHETIC SAMPLE DATA — demonstration scenario only.
   Nothing in this file is a LifeGenix record. The app shell shows this behind
   a persistent demo banner. House rule: a number that misrepresents reality
   is a fabrication even when the code is correct — so sample data is always
   labeled, and real claims live in the playbook with sources.

   Referral-motion typology (pressure-tested 2026-08-01):
     A) screening  — wellness imaging, cash-pay by nature (no insurance anywhere)
     B) diagnostic — MSK MRI etc., competes with insurance-billed in-network centers
     C) regen-fu   — post-injection follow-up imaging (6/12-week monitoring)
   ============================================================================ */

const SAMPLE = {
  org: { name: 'LifeGenix', tagline: 'Growth Intelligence · preventive imaging', logo: 'LG' },
  rep: { first: 'Jordan', initials: 'JR', role: 'Liaison (1 of 1 — 0.5 FTE)', territory: 'North Dallas' },

  /* ---- Today (copilot) ---- */
  mode: {
    morning: { icon: '🌅', label: 'Morning Brief', range: '7–9a', time: '8:05 AM',
      desc: 'Your route, your urgent items, and what to lead with at each stop. Everything else waits.' },
    active:  { icon: '🚗', label: 'Active Mode', range: '9a–4p', time: '11:20 AM',
      desc: 'Route and next-stop brief only. Log visits by voice as you walk out.' },
    eod:     { icon: '🌇', label: 'End of Day', range: '4–6p', time: '4:45 PM',
      desc: 'Close the loop: visit notes, commitments captured, tomorrow previewed.' },
    rest:    { icon: '🌙', label: 'Off the Clock', range: 'after 6p', time: '8:30 PM',
      desc: 'Nothing work-related shows here after hours. See you tomorrow.' },
  },

  hero: {
    stats: [
      { value: '4', label: 'Stops today' },
      { value: '38', unit: 'm', label: 'Drive time' },
      { value: '2', label: 'Urgent' },
      { value: '7', label: 'Visits this wk' },
    ],
    firstStop: {
      name: 'Preston Hollow Sports Medicine', tier: 'hot', score: 88,
      leadWith: 'Same-week MRI slots + the turnaround one-pager Dr. Vance asked for — 48-hour routine reads, 24-hour urgent (sample service targets).',
    },
  },

  priorityQueue: [
    { name: 'Katy Trail Chiropractic', tier: 'hot', score: 84, meta: 'Chiropractic · diagnostic MSK motion',
      tags: ['stated 3/mo · zero sent', 'no referral protocol yet'] },
    { name: 'North Dallas Functional Medicine', tier: 'warm', score: 71, meta: 'Functional medicine · diagnostic + screening',
      tags: ['price-vs-insurance objection open', '1 of 5 stated sent'] },
    { name: 'Park Cities Direct Primary Care', tier: 'warm', score: 68, meta: 'DPC · screening motion',
      tags: ['membership = built-in annual recall', 'new relationship'] },
    { name: 'White Rock Physical Therapy', tier: 'warm', score: 58, meta: 'PT · 4 locations · diagnostic MSK',
      tags: ['post-injury imaging fit', 'lunch-and-learn pending'] },
  ],

  suggestedVisits: [
    { title: 'Frisco Ortho Partners', meta: 'near Stop 3 · whitespace — no relationship yet' },
    { title: 'Uptown Longevity Clinic', meta: '400m from Stop 2 · partnership conversation, not a referral pitch' },
  ],

  recentChanges: [
    { title: 'Preston Hollow — new PA started', meta: 'PAs often own the referral workflow; introduce yourself today' },
    { title: 'Lakewood Concierge — 3rd referral this month', meta: 'screening motion steady; protect the relationship' },
    { title: 'Richardson Executive Health — Q4 renewal window', meta: 're-pitch as employer screening package, not one-off physicals' },
  ],

  /* ---- Territory ---- */
  refKpis: [
    { value: '24', label: 'Target accounts', sub: 'north Dallas corridor — sample' },
    { value: '5', label: 'Hot accounts', sub: 'score ≥ 80 — reasons shown per account' },
    { value: '9', label: 'Open commitments', sub: 'promises captured in visits — both directions' },
    { value: '7', label: 'Visits this week', sub: 'route-planned · 0.5 FTE liaison pace' },
  ],

  // chips: msk (diagnostic MSK) · ldct · body (full-body/screening) · regen (post-regen follow-up) · exec (employer/exec)
  accounts: [
    { name: 'Preston Hollow Sports Medicine', type: 'Sports medicine · 3 providers', score: 88, tier: 'hot',
      chips: [['msk','MSK MRI'], ['regen','regen follow-up']],
      reasons: '2 open commitments · visited 6d ago · high MSK volume, no in-house advanced imaging', last: '6d', next: 'Deliver turnaround one-pager to Dr. Vance' },
    { name: 'Katy Trail Chiropractic', type: 'Chiropractic · 2 providers', score: 84, tier: 'hot',
      chips: [['msk','MSK MRI']],
      reasons: 'Stated 3/mo, zero sent · barrier: no referral protocol', last: '9d', next: 'Bring sample report + same-week slot offer' },
    { name: 'Lakewood Concierge Health', type: 'Concierge primary care', score: 76, tier: 'warm',
      chips: [['body','screening'], ['exec','exec physicals']],
      reasons: 'Referring steadily · protect the relationship', last: '12d', next: 'Quarterly check-in + exec-physical bundle' },
    { name: 'North Dallas Functional Medicine', type: 'Functional medicine', score: 71, tier: 'warm',
      chips: [['msk','MSK MRI'], ['body','screening']],
      reasons: 'Diagnostic price objection open · screening angle untested', last: '15d', next: 'Split the pitch: screening now, diagnostic with cash-price comparison' },
    { name: 'Park Cities Direct Primary Care', type: 'Direct primary care · membership', score: 68, tier: 'warm',
      chips: [['body','screening'], ['ldct','LDCT']],
      reasons: 'DPC membership = built-in annual recall · self-pay-aligned patients', last: '18d', next: 'Propose member annual-scan pathway' },
    { name: 'White Rock Physical Therapy', type: 'Physical therapy · 4 locations', score: 58, tier: 'warm',
      chips: [['msk','MSK MRI']],
      reasons: 'New relationship · strong post-injury imaging fit', last: '21d', next: 'Lunch-and-learn for PT staff' },
    { name: 'Uptown Longevity Clinic', type: 'Longevity / wellness', score: 45, tier: 'nurture',
      chips: [['body','screening']],
      reasons: 'Building in-house services · partnership track, not referral pitch', last: '30d', next: 'Explore imaging-partnership conversation' },
    { name: 'Oak Lawn Family Practice', type: 'Primary care · 2 providers', score: 28, tier: 'nurture',
      chips: [['ldct','LDCT'], ['body','screening']],
      reasons: 'Prior pitch missed — re-angle to annual-wellness screening bundles', last: '44d', next: 'Re-engage: LDCT eligibility + wellness-bundle talking points' },
    { name: 'Richardson Executive Health', type: 'Executive physicals', score: 22, tier: 'cold',
      chips: [['exec','employer']],
      reasons: 'No response × 2 · re-pitch at Q4 renewal as employer package', last: '61d', next: 'Q4: employer screening package, not one-off physicals' },
  ],
  accountsNote: 'Showing 9 of 24 sample accounts, sorted by heat score — the other 3 hot accounts sit in the unshown remainder.',

  whitespace: [
    { name: 'Frisco Ortho Partners', why: 'High MSK-volume practice type, 11 mi — no relationship yet (motion B)' },
    { name: 'DFW regional-HQ employer programs', why: '2 identified with annual screening budgets — no relationship yet (Phase 1 lane)' },
    { name: 'Plano Sports Performance', why: 'Athlete clientele matches brand — no relationship yet (motions A + C)' },
  ],
  whitespaceNote: 'Sample fit-based targets. In a live engagement this list is built from practice directories and, where available, claims/volume data — availability is a discovery question, not an assumption.',

  /* ---- Pre-call brief (Preston Hollow) ---- */
  precall: {
    name: 'Preston Hollow Sports Medicine',
    sub: 'Dallas, TX · Sports medicine · diagnostic MSK + regen follow-up motions',
    territory: 'North Dallas', tier: 'hot', score: 88, lastVisit: 'Jul 24',
    alerts: [
      { kind: 'staffing', html: '<b>Staffing:</b> new physician assistant started this month — PAs often own the referral workflow. Introduce yourself.' },
    ],
    tiles: [
      { eyebrow: 'Key contact', name: 'Dr. Elena Vance', sub: 'Physician · decision maker — data-driven, wants turnaround numbers', link: null },
      { eyebrow: 'Gatekeeper', name: 'Marcus', sub: 'Office manager · Tue/Thu mornings only', link: null },
      { eyebrow: 'Last visit', name: 'Jul 24 — positive', sub: 'Asked for turnaround stats + sample radiology report (report sent Jul 25)', link: null },
      { eyebrow: 'Referral logistics', name: 'Phone or one-page order form', sub: 'Sample service targets: 48-hr routine reads · 24-hr urgent · same-week slots', link: null },
    ],
    leadWith: 'Same-week MRI slots, board-certified reads, and all-inclusive cash pricing her patients see up front — plus the turnaround one-pager she asked for.',
    commitments: [
      { title: 'Deliver turnaround one-pager', meta: 'due this visit — Dr. Vance asked Jul 24' },
      { title: 'Set up radiologist intro call for Dr. Vance', meta: 'this week' },
    ],
    heat: {
      factors: [
        { name: 'Fit', weight: 40, weighted: 36, desc: 'MSK volume + demographic overlap + no in-house advanced imaging' },
        { name: 'Engagement', weight: 30, weighted: 27, desc: 'Visit cadence, responsiveness, stated referral intent' },
        { name: 'Volume potential', weight: 20, weighted: 17, desc: 'Practice size and annual MSK caseload' },
        { name: 'Recurrence potential', weight: 10, weighted: 8, desc: 'Follow-up imaging and annual-program hooks' },
      ],
      drivers: ['2 open commitments', 'Visited 6 days ago', 'High MSK-MRI volume fit', 'Staff default to hospital imaging (competitor)'],
    },
    referralData: { stated: 6, actual: 2, motion: 'diagnostic MSK', barrier: 'Workflow default — staff send to hospital imaging out of habit, not preference' },
    contacts: [
      { name: 'Dr. Elena Vance', primary: true, sub: 'Physician · decision maker · prefers data over relationship talk' },
      { name: 'Marcus', primary: false, sub: 'Office manager · gatekeeper · Tue/Thu mornings' },
      { name: 'New PA (name TBD)', primary: false, sub: 'Started this month · likely owns referral workflow — meet today' },
    ],
    visits: [
      { date: 'Jul 24 (sample)', note: 'Positive. Dr. Vance asked for report turnaround stats and a sample radiology report.' },
      { date: 'Jul 10 (sample)', note: 'First substantive conversation — mapped patient flow; staff currently default to hospital imaging.' },
    ],
  },

  /* ---- Manager view ---- */
  mgrTotals: [
    { value: '517', label: 'Bookings (90d sample)' },
    { value: '9%', label: 'Unattributed' },
    { value: '87', label: 'Annual re-scans reserved' },
    { value: '0', label: 'Professional referrals', alert: true },
  ],

  channels: [
    { name: 'Word of mouth & member referral', n: 160, color: 'var(--cat-1, #0d9488)',
      tip: 'Patients naming an existing patient or personal recommendation at booking.' },
    { name: 'Search & website', n: 122, color: 'var(--cat-2, #d97706)',
      tip: 'Organic search, direct site visits, online booking flows.' },
    { name: 'Social & brand ambassadors', n: 91, color: 'var(--cat-3, #6366f1)',
      tip: 'Social and ambassador-driven traffic, tracked via promo codes.' },
    { name: 'Deals (Groupon)', n: 63, color: 'var(--cat-4, #db2777)',
      tip: 'Deal-platform redemptions. Phase 1 question: do they ever return at full price?' },
    { name: 'Partnerships & employers', n: 32, color: 'var(--cat-5, #65a30d)', note: 'gyms · exec health · employer pilots',
      tip: 'Bookings via partner organizations, employer programs, and events.' },
    { name: 'Unattributed', n: 49, color: 'var(--cat-unknown, #94a3b8)',
      tip: 'No source captured at booking. Phase 0 exists to shrink this bar.' },
  ],
  untappedChannel: { name: 'Professional referral', note: 'physicians · chiro · PT · DPC', tip: 'Zero today — no liaison motion exists. The dashed bar is the Phase 2 opportunity.' },

  funnel: [
    { stage: 'Inquiries', n: 1240 },
    { stage: 'Booked', n: 517 },
    { stage: 'Scan completed', n: 468 },
    { stage: 'Findings consult held', n: 402 },
    { stage: 'Annual re-scan reserved', n: 87, from: 'Findings consult held' },
    { stage: 'Regen-med consult booked', n: 34, from: 'Findings consult held' },
  ],
  funnelNote: 'The last two stages both convert from the findings consult — recurrence (re-scan) and cross-sell (regen med) are tracked separately so the recall engine has its own number to move.',

  statedVsActual: [
    { practice: 'Preston Hollow Sports Medicine', motion: 'diagnostic MSK', stated: 6, actual: 2,
      barrier: 'Workflow default — staff send to hospital imaging' },
    { practice: 'Katy Trail Chiropractic', motion: 'diagnostic MSK', stated: 3, actual: 0,
      barrier: 'No referral protocol — needs turnaround proof' },
    { practice: 'Lakewood Concierge Health', motion: 'screening', stated: 3, actual: 3, barrier: '—' },
    { practice: 'North Dallas Functional Medicine', motion: 'diagnostic MSK', stated: 5, actual: 1,
      barrier: 'Price vs. insurance benefit — patients compare cash price to in-network deductible' },
  ],

  cantShowYet: [
    { metric: 'Cost per booking, by channel', needs: 'ad + ambassador + deal-platform spend by month' },
    { metric: 'Repeat / annual re-scan rate', needs: '12+ months of booking history by patient' },
    { metric: 'Regen-med attach rate', needs: 'service-line data: which scan patients became regen-med patients' },
    { metric: 'Capacity utilization', needs: 'scanner schedule vs. booked hours' },
    { metric: 'Screening vs. diagnostic referral mix', needs: 'motion tagging at intake (Phase 0 adds it)' },
  ],
};
