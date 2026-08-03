<p align="left">
  <img src="assets/lifegenix-mark.svg" width="64" alt="LifeGenix">
</p>

# LifeGenix Growth Intelligence — demo

**Where does the business come from — and how do we grow it?**

A working demo of a field-intelligence platform configured for **LifeGenix Institute**
(Dallas, TX — early-detection imaging & regenerative medicine): the attribution engine
that answers the question, the liaison motion that opens the untapped professional-referral
channel, and the sales playbook behind both — with provenance on every claim.

## Try it

No build, no install:

```
git clone https://github.com/Killerroyboy/lifegenix-demo
open lifegenix-demo/index.html
```

or serve it: `python3 -m http.server 8130` and open `http://localhost:8130/`.

Start on the landing page, then **Open the app demo**. The top banner switches between the
**Liaison** role (Today · Territory · Intel, tap any account for the pre-call brief) and
the **Owner view** (channel attribution, funnel, stated-vs-actual ledger). Deep links:
`app.html#territory` · `app.html#manager` · `app.html#precall`.

## What you're looking at

| The liaison's morning | The five-second pre-call brief |
|---|---|
| ![Today screen](docs/screenshots/today.png) | ![Pre-call brief](docs/screenshots/precall.png) |

| The territory | The owner view — where business comes from |
|---|---|
| ![Territory](docs/screenshots/territory.png) | ![Owner view](docs/screenshots/owner-view.png) |

- **A live territory map.** Accounts as heat-tier dots on real Dallas geography, whitespace
  targets dashed, home base marked — tap a dot for the score and its pre-call brief.
- **Explainable scores.** Every account heat score ships with its factors and reasons —
  published weights, never a black box.
- **Three referral motions, never conflated.** Screening (cash-pay by nature), diagnostic
  MSK (competes with insurance-billed centers), and regen follow-up are different
  conversations with different objections — tagged on every account and ledger row.
- **Stated vs. actual.** What a practice *said* they'd refer versus what arrived, with the
  barrier named. Verbal enthusiasm is a hypothesis; a referral is a fact.
- **The playbook** ([PLAYBOOK.md](PLAYBOOK.md)): four phases with pre-registered pass and
  kill bars, compliance gates ahead of every referral-facing move, and a provenance tag on
  every claim — OBSERVED (cited), ASSUMED (no invented numerals), UNKNOWN (a discovery
  question), DECISION (LifeGenix's call).

## Data honesty

Every number in the demo is **synthetic sample data** behind a persistent banner — nothing
here is a LifeGenix record. Factual market claims appear only in the playbook, with
fetched, dated sources. Anything unknowable from the outside is a named discovery
question, never a guess.

---

Built on the Field Intelligence platform ([aihealthcrm.com](https://aihealthcrm.com)) ·
demo prepared August 2026.
