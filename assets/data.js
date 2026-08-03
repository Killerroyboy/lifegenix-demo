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
  org: {
    name: 'LifeGenix', tagline: 'Growth Intelligence · preventive imaging', logo: 'LG',
    home: { lat: 32.985, lng: -96.828, label: 'LifeGenix Institute — 17230 Dallas Pkwy' },
  },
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
      { value: '70', unit: 'm', label: 'Drive time' },
      { value: '2', label: 'Urgent' },
      { value: '7', label: 'Planned this wk' },
    ],
    firstStop: {
      name: 'Preston Hollow Sports Medicine', tier: 'hot', score: 88,
      leadWith: 'Same-week MRI slots + the turnaround one-pager Dr. Vance asked for — 48-hour routine reads, 24-hour urgent (sample service targets).',
    },
  },

  priorityQueue: [
    { name: 'Katy Trail Chiropractic', tier: 'hot', score: 84, meta: 'Chiropractic · diagnostic MSK motion', urgent: true,
      tags: ['stated 3/mo · zero sent', 'no referral protocol yet'] },
    { name: 'North Dallas Functional Medicine', tier: 'warm', score: 71, meta: 'Functional medicine · diagnostic + screening', urgent: true,
      tags: ['price-vs-insurance objection open', '1 of 5 stated sent'] },
    { name: 'Park Cities Direct Primary Care', tier: 'warm', score: 68, meta: 'DPC · screening motion',
      tags: ['membership = built-in annual recall', 'new relationship'] },
    { name: 'White Rock Physical Therapy', tier: 'warm', score: 58, meta: 'PT · 4 locations · diagnostic MSK',
      tags: ['post-injury imaging fit', 'lunch-and-learn pending'] },
  ],

  suggestedVisits: [
    { title: 'Frisco Ortho Partners', meta: '8 mi north of home base · whitespace — no relationship yet', goto: 'whitespace' },
    { title: 'Uptown Longevity Clinic', meta: '700m from Stop 2 · partnership conversation, not a referral pitch', goto: 'precall' },
  ],

  recentChanges: [
    { title: 'Preston Hollow — new PA started', meta: 'PAs often own the referral workflow; introduce yourself today', account: 'Preston Hollow Sports Medicine' },
    { title: 'Lakewood Concierge — 3rd referral this month', meta: 'screening motion steady; protect the relationship', account: 'Lakewood Concierge Health' },
    { title: 'Richardson Executive Health — Q4 renewal window', meta: 're-pitch as employer screening package, not one-off physicals', account: 'Richardson Executive Health' },
  ],

  activeMode: {
    greeting: 'One stop down, Jordan. Katy Trail Chiropractic is next.',
    route: [
      { time: '9:00',  name: 'Preston Hollow Sports Medicine', status: 'done',
        note: 'Logged 9:41 · positive · one-pager delivered, met the new PA' },
      { time: '11:45', name: 'Katy Trail Chiropractic', status: 'next',
        note: 'Sample radiology report in hand + same-week slot offer — turnaround proof is the whole ask' },
      { time: '1:15',  name: 'White Rock Physical Therapy', status: 'upcoming',
        note: 'Lunch-and-learn logistics with PT staff' },
      { time: '3:00',  name: 'North Dallas Functional Medicine', status: 'upcoming',
        note: 'Cash-price comparison for the diagnostic objection' },
    ],
    addOn: { text: 'Running ahead? Uptown Longevity Clinic is 700m from Katy Trail — the imaging-partnership conversation takes 15 minutes.',
      account: 'Uptown Longevity Clinic' },
  },

  eodMode: {
    greeting: 'Good close, Jordan. Four visits, three commitments captured.',
    visits: [
      { name: 'Preston Hollow Sports Medicine', sentiment: 'positive',
        note: 'Turnaround one-pager delivered · met the new PA — she owns referral routing' },
      { name: 'Katy Trail Chiropractic', sentiment: 'neutral',
        note: 'Reviewed the sample report — wants a one-page referral protocol drafted' },
      { name: 'White Rock Physical Therapy', sentiment: 'positive',
        note: 'Lunch-and-learn booked for the PT staff' },
      { name: 'North Dallas Functional Medicine', sentiment: 'negative',
        note: 'Price-vs-insurance objection stands — cash-price comparison promised' },
    ],
    captured: [
      { title: 'Intro coffee with the new PA', meta: 'Preston Hollow · she owns referral routing · this week' },
      { title: 'Draft the one-page referral protocol', meta: 'Katy Trail · new today · by Friday' },
      { title: 'Lunch-and-learn locked for Aug 6 — order food for 14', meta: 'White Rock PT · confirmed at today\'s visit' },
    ],
    tomorrow: 'Tomorrow: 3 stops · first stop Park Cities Direct Primary Care — the member annual-scan pathway proposal.',
  },

  restMode: {
    icon: '🌙',
    title: 'Off the clock',
    desc: 'Nothing work-related shows here after hours. The route, the queue, and the ledger will be waiting at 7am — enjoy the evening.',
  },

  /* ---- header popovers ---- */
  notifications: [
    { title: 'New PA at Preston Hollow', meta: 'staffing change on a hot account · 2h ago', account: 'Preston Hollow Sports Medicine' },
    { title: 'Lakewood referral #3 arrived', meta: 'screening motion · captured at the Jul 17 visit', account: 'Lakewood Concierge Health' },
    { title: 'Katy Trail: 9 days since stated intent, 0 sent', meta: 'honesty-ledger alert · yesterday', account: 'Katy Trail Chiropractic' },
  ],
  aiChat: {
    question: 'Where is stated intent not turning into referrals?',
    answer: 'Three accounts. <b>Preston Hollow</b> stated 6, sent 2 — staff default to hospital imaging out of habit; today\'s one-pager visit targets the workflow. <b>Katy Trail</b> stated 3, sent 0 — no referral protocol exists yet; the sample-report walkthrough is the fix. <b>North Dallas Functional Medicine</b> stated 5, sent 1 — price-vs-insurance on diagnostic MSK; needs the cash-price comparison, not more visits. All three are on this week\'s route.',
    note: 'Canned demo exchange — in the product this is live over your territory data.',
  },

  /* ---- Territory ---- */
  refKpis: [
    { value: '24', label: 'Target accounts', sub: '9 shown in this sample — north Dallas corridor' },
    { value: '5', label: 'Hot accounts', sub: 'score ≥ 80 · 2 shown, 3 in the unshown remainder' },
    { value: '7', label: 'Open commitments', sub: 'promises LifeGenix made — shown accounts' },
    { value: '7', label: 'Visits planned this wk', sub: 'route-planned · 0.5 FTE liaison pace' },
  ],

  // chips: msk · ldct · body (screening) · regen (follow-up) · exec (employer/exec)
  accounts: [
    { name: 'Preston Hollow Sports Medicine', type: 'Sports medicine · 3 providers', score: 88, tier: 'hot',
      lat: 32.865, lng: -96.805, chips: [['msk','MSK MRI'], ['regen','regen follow-up']],
      reasons: '2 open commitments · visited 6d ago · high MSK volume, no in-house advanced imaging', last: '6d', next: 'Deliver turnaround one-pager to Dr. Vance' },
    { name: 'Katy Trail Chiropractic', type: 'Chiropractic · 2 providers', score: 84, tier: 'hot',
      lat: 32.803, lng: -96.802, chips: [['msk','MSK MRI']],
      reasons: 'Stated 3/mo, zero sent · barrier: no referral protocol', last: '9d', next: 'Bring sample report + same-week slot offer' },
    { name: 'Lakewood Concierge Health', type: 'Concierge primary care', score: 76, tier: 'warm',
      lat: 32.813, lng: -96.749, chips: [['body','screening'], ['exec','exec physicals']],
      reasons: 'Referring steadily · protect the relationship', last: '13d', next: 'Quarterly check-in + exec-physical bundle' },
    { name: 'North Dallas Functional Medicine', type: 'Functional medicine', score: 71, tier: 'warm',
      lat: 32.912, lng: -96.803, chips: [['msk','MSK MRI'], ['body','screening']],
      reasons: 'Diagnostic price objection open · screening angle untested', last: '13d', next: 'Split the pitch: screening now, diagnostic with cash-price comparison' },
    { name: 'Park Cities Direct Primary Care', type: 'Direct primary care · membership', score: 68, tier: 'warm',
      lat: 32.838, lng: -96.790, chips: [['body','screening'], ['ldct','LDCT']],
      reasons: 'DPC membership = built-in annual recall · self-pay-aligned patients', last: '16d', next: 'Propose member annual-scan pathway' },
    { name: 'White Rock Physical Therapy', type: 'Physical therapy · 4 locations', score: 58, tier: 'warm',
      lat: 32.822, lng: -96.721, chips: [['msk','MSK MRI']],
      reasons: 'New relationship · strong post-injury imaging fit', last: '20d', next: 'Lunch-and-learn for PT staff' },
    { name: 'Uptown Longevity Clinic', type: 'Longevity / wellness', score: 45, tier: 'nurture',
      lat: 32.799, lng: -96.808, chips: [['body','screening']],
      reasons: 'Building in-house services · partnership track, not referral pitch', last: '28d', next: 'Explore imaging-partnership conversation' },
    { name: 'Oak Lawn Family Practice', type: 'Primary care · 2 providers', score: 28, tier: 'nurture',
      lat: 32.812, lng: -96.812, chips: [['ldct','LDCT'], ['body','screening']],
      reasons: 'Prior pitch missed — re-angle to annual-wellness screening bundles', last: '42d', next: 'Re-engage: LDCT eligibility + wellness-bundle talking points' },
    { name: 'Richardson Executive Health', type: 'Executive physicals', score: 22, tier: 'cold',
      lat: 32.948, lng: -96.730, chips: [['exec','employer']],
      reasons: 'No response × 2 · re-pitch at Q4 renewal as employer package', last: '58d', next: 'Q4: employer screening package, not one-off physicals' },
  ],
  accountsNote: 'Showing 9 of 24 sample accounts, sorted by heat score — the other 3 hot accounts sit in the unshown remainder.',

  whitespace: [
    { name: 'Frisco Ortho Partners', lat: 33.097, lng: -96.824,
      why: 'High MSK-volume practice type, 8 mi from home base — no relationship yet (motion B)' },
    { name: 'DFW regional-HQ employer programs', lat: 32.930, lng: -96.820,
      why: '2 identified with annual screening budgets — no relationship yet (Phase 1 lane)' },
    { name: 'Plano Sports Performance', lat: 33.028, lng: -96.751,
      why: 'Athlete clientele matches brand — no relationship yet (motions A + C)' },
  ],
  whitespaceNote: 'Sample fit-based targets. In a live engagement this list is built from practice directories and, where available, claims/volume data — availability is a discovery question, not an assumption.',

  /* ---- Pre-call briefs, per account ---- */
  briefs: {
    'Preston Hollow Sports Medicine': {
      sub: 'Dallas, TX · Sports medicine · diagnostic MSK + regen follow-up motions',
      routeLabel: 'Stop 1 of 4 · sample route',
      alerts: [{ kind: 'staffing', html: '<b>Staffing:</b> new physician assistant started this month — PAs often own the referral workflow. Introduce yourself.' }],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Elena Vance', sub: 'Physician · decision maker — data-driven, wants turnaround numbers' },
        { eyebrow: 'Gatekeeper', name: 'Marcus', sub: 'Office manager · Tue/Thu mornings only' },
        { eyebrow: 'Last visit', name: 'Jul 24 — positive', sub: 'Asked for turnaround stats + sample radiology report (report sent Jul 25)' },
        { eyebrow: 'Referral logistics', name: 'Phone or one-page order form', sub: 'Sample service targets: 48-hr routine reads · 24-hr urgent · same-week slots' },
      ],
      leadWith: 'Same-week MRI slots, board-certified reads, and all-inclusive cash pricing her patients see up front — plus the turnaround one-pager she asked for.',
      commitments: [
        { title: 'Deliver turnaround one-pager', meta: 'due this visit — Dr. Vance asked Jul 24' },
        { title: 'Set up radiologist intro call for Dr. Vance', meta: 'this week' },
      ],
      heat: { factors: [36, 27, 17, 8],
        drivers: ['2 open commitments', 'Visited 6 days ago', 'High MSK-MRI volume fit', 'Staff default to hospital imaging (competitor)'] },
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
    'Katy Trail Chiropractic': {
      sub: 'Dallas, TX · Chiropractic · diagnostic MSK motion',
      routeLabel: 'Stop 2 of 4 · sample route',
      alerts: [{ kind: 'warning', html: '<b>Honesty ledger:</b> stated 3/mo, sent 0 for 9 days — the gap is a missing protocol, not missing goodwill.' }],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Sam Okafor', sub: 'Chiropractor · co-owner — relationship-driven, hates paperwork' },
        { eyebrow: 'Gatekeeper', name: 'Front desk (rotating)', sub: 'No consistent gatekeeper — win the doctor, not the desk' },
        { eyebrow: 'Last visit', name: 'Jul 21 — positive', sub: 'Verbal intent to refer MSK MRIs; asked what a referral actually looks like' },
        { eyebrow: 'Referral logistics', name: 'Needs a protocol', sub: 'Draft one-page referral flow: who calls, what form, when reports come back' },
      ],
      leadWith: 'The sample radiology report + a same-week slot offer — show, don\'t tell, what the patient experience looks like.',
      commitments: [
        { title: 'Walk through the sample report together', meta: 'this visit' },
      ],
      heat: { factors: [35, 26, 16, 7],
        drivers: ['Stated 3/mo, zero sent', 'No referral protocol yet', 'High MSK volume fit', 'Visited 9 days ago'] },
      referralData: { stated: 3, actual: 0, motion: 'diagnostic MSK', barrier: 'No referral protocol — needs turnaround proof' },
      contacts: [
        { name: 'Dr. Sam Okafor', primary: true, sub: 'Chiropractor · co-owner · decision maker' },
        { name: 'Dr. Lena Ruiz', primary: false, sub: 'Chiropractor · co-owner · not yet met' },
      ],
      visits: [
        { date: 'Jul 21 (sample)', note: 'Positive. Verbal referral intent; wants to understand the mechanics before sending anyone.' },
      ],
    },
    'North Dallas Functional Medicine': {
      sub: 'Dallas, TX · Functional medicine · diagnostic + screening motions',
      routeLabel: 'Stop 4 of 4 · sample route',
      alerts: [{ kind: 'warning', html: '<b>Open objection:</b> diagnostic price vs. insurance benefit — patients compare our cash price to their in-network deductible.' }],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Priya Raman', sub: 'Functional medicine · owner — protocol-driven, evidence-hungry' },
        { eyebrow: 'Gatekeeper', name: 'Dana', sub: 'Practice manager · books everything · Fridays off' },
        { eyebrow: 'Last visit', name: 'Jul 17 — mixed', sub: '1 of 5 stated referrals sent; price objection raised on MSK MRI' },
        { eyebrow: 'The split pitch', name: 'Two motions, two answers', sub: 'Screening: cash-pay everywhere, no objection. Diagnostic: bring the cash-price comparison.' },
      ],
      leadWith: 'Split the conversation: her wellness patients fit screening today (no insurance anywhere), and for diagnostic MSK bring the all-in cash price next to a typical in-network deductible.',
      commitments: [
        { title: 'Cash-price comparison sheet', meta: 'promised before next visit' },
      ],
      heat: { factors: [30, 20, 14, 7],
        drivers: ['Price-vs-insurance objection open', '1 of 5 stated sent', 'Screening angle untested', 'Wellness patient base fits motion A'] },
      referralData: { stated: 5, actual: 1, motion: 'diagnostic MSK', barrier: 'Price vs. insurance benefit — patients compare cash price to in-network deductible' },
      contacts: [
        { name: 'Dr. Priya Raman', primary: true, sub: 'Owner · decision maker' },
        { name: 'Dana', primary: false, sub: 'Practice manager · gatekeeper' },
      ],
      visits: [
        { date: 'Jul 17 (sample)', note: 'Mixed. One referral sent, then stalled on price for insured patients; screening angle never pitched.' },
      ],
    },
    'Park Cities Direct Primary Care': {
      sub: 'Dallas, TX · Direct primary care · screening motion',
      alerts: [],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Will Tran', sub: 'DPC founder · membership model — already sells patients on paying directly for care' },
        { eyebrow: 'Why tier-1 warm', name: 'Membership = recall', sub: 'Annual member physicals are a natural annual-scan touchpoint' },
        { eyebrow: 'Last visit', name: 'Jul 14 — positive', sub: 'First meeting; strong conceptual fit, wants a concrete member pathway' },
        { eyebrow: 'Referral logistics', name: 'Member pathway', sub: 'Propose: annual-scan option presented at every member physical, direct booking link' },
      ],
      leadWith: 'A member annual-scan pathway: his members already pay cash for better care — screening is the natural add-on to the annual physical.',
      commitments: [
        { title: 'Draft the member annual-scan pathway one-pager', meta: 'for next visit' },
      ],
      heat: { factors: [32, 15, 13, 8],
        drivers: ['DPC membership = built-in annual recall', 'Self-pay-aligned patient base', 'New relationship — one visit in', 'Screening motion, no price objection'] },
      contacts: [
        { name: 'Dr. Will Tran', primary: true, sub: 'Founder · decision maker' },
      ],
      visits: [
        { date: 'Jul 14 (sample)', note: 'Positive first meeting. Asked for a concrete member-pathway proposal, not a brochure.' },
      ],
    },
    'White Rock Physical Therapy': {
      sub: 'Dallas, TX · Physical therapy · 4 locations · diagnostic MSK motion',
      routeLabel: 'Stop 3 of 4 · sample route',
      alerts: [],
      tiles: [
        { eyebrow: 'Key contact', name: 'Maria Delgado, DPT', sub: 'Clinic director (Lakewood location) · gate to the other 3 sites' },
        { eyebrow: 'The fit', name: 'Post-injury imaging', sub: 'PTs see plateaued patients who need imaging before escalation' },
        { eyebrow: 'Last visit', name: 'Jul 10 — positive', sub: 'Agreed to a staff lunch-and-learn; scheduling pending' },
        { eyebrow: 'Referral logistics', name: 'Direct-access rules', sub: 'PTs refer through the patient\'s physician — the lunch-and-learn covers the clean path' },
      ],
      leadWith: 'Lock the lunch-and-learn date — the staff, not the director, will generate the referrals.',
      commitments: [
        { title: 'Confirm lunch-and-learn date + food order', meta: 'this visit' },
      ],
      heat: { factors: [28, 13, 12, 5],
        drivers: ['Strong post-injury imaging fit', '4 locations — multiplier if it works', 'New relationship', 'Lunch-and-learn pending'] },
      contacts: [
        { name: 'Maria Delgado, DPT', primary: true, sub: 'Clinic director · decision maker for all 4 sites' },
      ],
      visits: [
        { date: 'Jul 10 (sample)', note: 'Positive. Lunch-and-learn agreed in principle; date never set — that\'s the gap.' },
      ],
    },
    'Lakewood Concierge Health': {
      sub: 'Dallas, TX · Concierge primary care · screening + exec-physical motions',
      alerts: [],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Anne Kessler', sub: 'Concierge physician · steady referrer — the relationship to protect' },
        { eyebrow: 'Status', name: 'On track — 3 of 3 stated', sub: 'The one account where stated intent and actual referrals match' },
        { eyebrow: 'Last visit', name: 'Jul 17 — positive', sub: 'Third screening referral this month; asked about exec-physical bundles' },
        { eyebrow: 'Next play', name: 'Exec-physical bundle', sub: 'Quarterly check-in cadence + a bundle proposal for her executive patients' },
      ],
      leadWith: 'Thank-you first — then the exec-physical bundle she asked about. This account is proof the motion works; protect it.',
      commitments: [
        { title: 'Bring exec-physical bundle options', meta: 'quarterly check-in' },
      ],
      heat: { factors: [30, 24, 14, 8],
        drivers: ['3 of 3 stated referrals arrived', 'Referring steadily', 'Exec-physical interest', 'Relationship account — protect'] },
      referralData: { stated: 3, actual: 3, motion: 'screening', barrier: '—' },
      contacts: [
        { name: 'Dr. Anne Kessler', primary: true, sub: 'Concierge physician · decision maker' },
      ],
      visits: [
        { date: 'Jul 17 (sample)', note: 'Positive. Third referral this month; exec-bundle question is the expansion signal.' },
      ],
    },
    'Uptown Longevity Clinic': {
      sub: 'Dallas, TX · Longevity / wellness · partnership track',
      alerts: [{ kind: 'staffing', html: '<b>Different deal shape:</b> they\'re building in-house services — this is a partnership conversation, not a referral pitch.' }],
      tiles: [
        { eyebrow: 'Key contact', name: 'Jordan Blake', sub: 'Co-founder · building a longevity membership product' },
        { eyebrow: 'The play', name: 'Partnership, not referrals', sub: 'Their members + our scanners: co-marketed annual imaging, possibly white-label' },
        { eyebrow: 'Last visit', name: 'Jul 2 — exploratory', sub: 'Aligned clientele confirmed; no commitments either way' },
        { eyebrow: 'First-visit goal', name: 'Scope the partnership', sub: 'Do they refer out, build in-house, or co-market? That answer routes everything' },
      ],
      leadWith: 'Ask, don\'t pitch: who does their imaging today, and would a co-marketed member scan day prove the fit?',
      commitments: [],
      heat: { factors: [22, 10, 9, 4],
        drivers: ['Aligned clientele', 'Partnership track — different deal shape', 'No commitments yet', 'Building in-house services'] },
      contacts: [
        { name: 'Jordan Blake', primary: true, sub: 'Co-founder · decision maker' },
      ],
      visits: [
        { date: 'Jul 2 (sample)', note: 'Exploratory. Strong brand alignment; the build-vs-partner question is unresolved.' },
      ],
    },
    'Oak Lawn Family Practice': {
      sub: 'Dallas, TX · Primary care · screening + LDCT motions',
      alerts: [{ kind: 'warning', html: '<b>Re-engagement:</b> the prior pitch missed — it led with regen med. Re-angle to annual-wellness screening bundles.' }],
      tiles: [
        { eyebrow: 'Key contact', name: 'Dr. Ray Holt', sub: 'Family physician · skeptical of anything that smells like sales' },
        { eyebrow: 'What went wrong', name: 'Wrong first pitch', sub: 'Regen med led the conversation; his interest is patient-value screening' },
        { eyebrow: 'Last visit', name: 'Jun 18 — flat', sub: 'Polite, unengaged; no follow-up asked for' },
        { eyebrow: 'Re-engagement angle', name: 'LDCT eligibility', sub: 'Heavy-smoker screening criteria + wellness bundles — clinical value first' },
      ],
      leadWith: 'LDCT eligibility talking points — a clinical reason to reopen the door, not a sales reason.',
      commitments: [],
      heat: { factors: [14, 6, 6, 2],
        drivers: ['Prior pitch missed the mark', 'Low engagement', 'LDCT eligibility angle untried', 'Screening bundle fit'] },
      contacts: [
        { name: 'Dr. Ray Holt', primary: true, sub: 'Family physician · decision maker' },
      ],
      visits: [
        { date: 'Jun 18 (sample)', note: 'Flat. Led with regen med — wrong angle for a conservative family practice.' },
      ],
    },
    'Richardson Executive Health': {
      sub: 'Richardson, TX · Executive physicals · employer motion',
      alerts: [],
      tiles: [
        { eyebrow: 'Key contact', name: 'Not yet mapped', sub: 'Two outreach attempts, no response — contact capture is the first-visit goal' },
        { eyebrow: 'The re-pitch', name: 'Employer package, Q4', sub: 'Renewal season: annual screening as a program line-item, not one-off physicals' },
        { eyebrow: 'History', name: '2 attempts, no response', sub: 'Parked until the Q4 window — don\'t burn goodwill on a third cold knock' },
        { eyebrow: 'First-visit goal', name: 'Find the program owner', sub: 'Who owns the exec-physical program? That name changes this account' },
      ],
      leadWith: 'Hold until Q4 — then lead with the employer screening package, timed to their renewal cycle.',
      commitments: [],
      heat: { factors: [12, 4, 4, 2],
        drivers: ['No response after 2 attempts', 'Q4 renewal window ahead', 'Employer motion fit', 'Contact not yet mapped'] },
      contacts: [],
      visits: [
        { date: 'Jun 2 (sample)', note: 'Attempt 2: front desk took materials; no callback. Parked deliberately.' },
      ],
    },
  },

  heatFactorMeta: [
    { name: 'Fit', weight: 40, desc: 'Motion volume + demographic overlap + no in-house advanced imaging' },
    { name: 'Engagement', weight: 30, desc: 'Visit cadence, responsiveness, stated referral intent' },
    { name: 'Volume potential', weight: 20, desc: 'Practice size and annual caseload' },
    { name: 'Recurrence potential', weight: 10, desc: 'Follow-up imaging and annual-program hooks' },
  ],

  /* ---- Manager view ---- */
  mgrTotals: [
    { value: '517', label: 'Bookings (90d sample)', sub: '90-day sample window' },
    { value: '8%', label: 'Unattributed', sub: 'goal <10% — the Phase 0 bar, met' },
    { value: '87', label: 'Annual re-scans reserved', sub: 'recurrence — tracked separately' },
    { value: '6', label: 'Professional referrals', sub: 'was 0 before the liaison motion' },
  ],

  channels: [
    { name: 'Word of mouth & member referral', n: 160, color: '#0d9488',
      tip: 'Patients naming an existing patient or personal recommendation at booking.' },
    { name: 'Search & website', n: 122, color: '#d97706',
      tip: 'Organic search, direct site visits, online booking flows.' },
    { name: 'Social & brand ambassadors', n: 91, color: '#6366f1',
      tip: 'Social and ambassador-driven traffic, tracked via promo codes.' },
    { name: 'Deals (Groupon)', n: 63, color: '#db2777',
      tip: 'Deal-platform redemptions. Phase 1 question: do they ever return at full price?' },
    { name: 'Partnerships & employers', n: 32, color: '#65a30d', note: 'gyms · exec health · employer pilots',
      tip: 'Bookings via partner organizations, employer programs, and events.' },
    { name: 'Unattributed', n: 43, color: '#94a3b8',
      tip: 'No source captured at booking. Phase 0 brought this under the 10% bar — that was the first fortnight\'s work.' },
    { name: 'Professional referral', n: 6, color: '#115e59', isNew: true, note: 'physicians · chiro · PT · DPC',
      tip: 'Six referrals in — this bar was ZERO eight weeks ago, before the liaison motion existed. The Phase 2 channel at work.' },
  ],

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

  /* ---- Marketing tab: the leak ledger (all derived from numbers above) ---- */
  mktKpis: [
    { value: '723', label: 'Inquiries lost before booking', sub: '58% of 1,240 — the biggest leak' },
    { value: '281', label: 'Scans with no next step', sub: 'of 402 findings consults — recall gap' },
    { value: '11', label: 'Referrals leaking / mo', sub: 'stated 17, arrived 6 — practice ledger' },
    { value: '8%', label: 'Marketing spend unattributed', sub: '43 bookings with no known source' },
  ],
  leaks: [
    { name: 'Inquiries that never book', n: '723', math: '1,240 inquiries − 517 booked',
      where: 'Lost at the first conversation — price questions unanswered, no follow-up after the call.',
      fix: 'Initiative 05 — the inquiry-recovery sequence', anchor: 'init-05' },
    { name: 'Scanned patients with no next step', n: '281', math: '402 findings consults − 121 follow-up paths',
      where: 'They paid, scanned, heard results — and left with nothing on the calendar.',
      fix: 'Initiative 01 — the annual re-scan revival', anchor: 'init-01' },
    { name: 'Referrals lost to hospital default', n: '11/mo', math: 'practices stated 17/mo, 6 arrived',
      where: 'Practice staff send patients to hospital imaging out of habit; insured patients compare cash price to their deductible.',
      fix: 'Initiative 02 — the practice sequence + cash-price comparison', anchor: 'init-02' },
    { name: 'Deal-channel one-timers', n: '63', math: 'Groupon bookings, repeat rate unknown',
      where: 'Discount patients may never return at full price — nobody measures it yet.',
      fix: 'Measure first — repeat-rate tracking ships in Phase 0', anchor: 'init-cal' },
    { name: 'Spend with no source', n: '43', math: '8% of bookings unattributed',
      where: 'Marketing dollars that cannot answer for themselves.',
      fix: 'Phase 0 instrumentation — shrink to a rounding error', anchor: 'init-cal' },
  ],

  cantShowYet: [
    { metric: 'Cost per booking, by channel', needs: 'ad + ambassador + deal-platform spend by month' },
    { metric: 'True annual repeat rate', needs: '12+ months of booking history — the funnel\'s 22% is same-visit reservations, not year-over-year return' },
    { metric: 'Regen-med attach rate by patient cohort', needs: 'the funnel shows booked consults, not which scan patients converted' },
    { metric: 'Capacity utilization', needs: 'scanner schedule vs. booked hours' },
    { metric: 'Screening vs. diagnostic mix of consumer bookings', needs: 'motion tagging at intake — the ledger above covers only professional referrals' },
  ],
};
