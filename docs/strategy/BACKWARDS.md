# Backwards batches: status

Each backwards batch appends its own section: what was found, what was built, what is deferred and why, and anything
behind a flag that waits for the owner.

## Gradify Intelligence (roadmap §29 and §35; packets P49 and P54, with P51 and P53 where the code fell short)

No migration and no flag: everything new is pure logic plus views over data the app already loads, and the learner's
answers live in `profiles.learner` (new keys: `offers`, `lighter`, `insights`, `cards.paused`).

**Built**

- `kit/intel/state.js` (P54): State Detection, Load Balance, Time Debt, Recovery (hard run and Recovery Loop), the
  Friction Detector, the Unblock Engine, Cross-Card Synthesis and the Adaptive Pace bands (P51), with the thresholds in
  one frozen `THRESHOLDS` object. Tests: `tests/state.test.mjs`.
- `kit/intel/insight.js` (P49): the Quiet Insight Engine, the Pattern Mirror and Surprise Insight; at most one insight a
  week, frozen once shown. It joins the Compass line (`kit/wallet/compass.js`, kind `insight`). Tests: `tests/insight.test.mjs`.
- `kit/app/state-views.js`, the one new surface: a single question card on Today (`#/today`), under Recovery. The
  insight appears inside the existing Compass (Today on Sunday evening, the wallet all week). The Primary Card Stack
  (`#/cards`) shows a paused card with Resume. A "yes" to a lighter day sets today's minutes to 5 in `kit/intel/model.js`.
- Why This Now: "Recommended because" moved inside the "Why this first?" tap (`kit/app/intel-views.js`), so the reason
  is hidden by default on Today and on Revise.
- The rules, which the tests check: every inference is a question ("Does that sound right?"); nothing changes without
  a yes, and a card is never paused without one; a "no" is remembered for a month (an insight's "no" for 8 weeks); the
  only comparison is with the learner's own past; no health or mood words; friction blames the card or the plan.
- Events: `intel_offer_answered`, `insight_answered`, `card_resumed` (in `docs/ANALYTICS.md`).

**The §29 catalogue, item by item**

| Item | Status | Where |
|---|---|---|
| Principles (observe silently, offer never impose, never "I noticed", the design is wrong, not the user) | exists; now tested | `tests/state.test.mjs`, `tests/insight.test.mjs`, `scripts/check-copy.mjs` |
| Adaptive Pace / Flow State Engine | built now (the bands, as a prompted question; flow keeps Today quiet); in-session difficulty changes deferred | `state.js` `paceBand`, `paceOffer`, `detectState` |
| Calibration session (5 minutes of micro-tasks) | deferred: needs its own session screen (P51) | - |
| Fade System | deferred to P50 (Seasons batch) | - |
| Minimum Effective Dose Engine | built now (insight `dose`: shorter sessions that score the same) | `insight.js` `dose` |
| Micro-Goal Generator | exists in part (goals); weekly experiments deferred | `kit/intel/planner.js` |
| Invisible spaced repetition | exists | `kit/learning/srs.js`, `kit/intel/order.js` |
| Memory Palace framing | exists in part | `kit/intel/memory.js`, `kit/intel/nudges.js` |
| Knowledge Graph | exists; shown as a chart on the mastery page (R59), not changed here | `kit/intel/graph.js` |
| Dependency Graph | exists | `kit/intel/debt.js` |
| Learning Fingerprint | exists in part; careless vs conceptual deferred | `kit/intel/memory.js` |
| Confidence Calibration | exists | `kit/learning/mastery.js` |
| Friction Detector | built now (a card wrong 3 times; a habit left on one weekday; quick closes lead to Unblock). Rewriting the card's explanation by AI is deferred: the offer opens the deck | `state.js` `friction` |
| State Detection (rushed, flow, struggling, avoidance) | built now, read after a session and offered on Today; live in-session changes deferred | `state.js` `detectState`, `avoidance` |
| Recovery Intelligence | exists (catch-up, Fitness) and built now (4 days above usual → 5 minutes, then rest) | `state.js` `hardRun` |
| Recovery Loop | built now | `state.js` `recoveryLoop` |
| Re-entry Ramp | exists | `kit/intel/daily.js` `reentry` |
| Recovery Curve | built now as an insight (`bounce`); the ramp's length is still fixed | `insight.js` `bounce` |
| Return Loop | exists | `kit/intel/daily.js` `restart` |
| Load Balance | built now (pause the least-used card for 2 weeks, with a yes; Resume on the card stack) | `state.js` `loadBalance`, `kit/app/cards-view.js` |
| Time Debt Tracker | built now | `state.js` `timeDebt` |
| One Thing Filter | exists in part (one next step; one question at a time); greying out cards deferred | `kit/intel/priority.js` |
| Readiness Forecast | exists in part (a range, not a time window) | `kit/intel/readiness.js` |
| Rhythm Map | exists in part; the planner reads calibrated times, not the dots' rhythm | `kit/game/rhythm.js`, `kit/intel/calibrate.js` |
| Opportunity Window | exists in part (planner prefers the learner's best times) | `kit/intel/calibrate.js`, `kit/intel/order.js` |
| Temporal Empathy Engine | deferred to P59 (copy pass) | - |
| Tomorrow Preview | exists | `kit/intel/daily.js` `tomorrowPreview` |
| Priority Whisper | exists | `kit/intel/priority.js` |
| Impact Score (never shown) | exists | `kit/intel/priority.js` |
| Why This Now (hidden unless tapped) | built now | `kit/app/intel-views.js` `factorsHtml` |
| Unblock Engine | built now | `state.js` `unblock`, `avoidOffer` |
| Opportunity Cost Engine | deferred | - |
| Confidence Mirror | deferred (Unblock covers the smallest entry point) | - |
| Goal Gradient | deferred | - |
| Context Memory | exists | `kit/app/continue-view.js` |
| Quiet Insight Engine | built now | `insight.js` `weeklyInsight` |
| Compass | exists; now carries the insight | `kit/wallet/compass.js` |
| Compass Memory | exists | `kit/wallet/compass.js` |
| Pattern Mirror | built now (energy, dose, bounce-back, rest day) | `insight.js` |
| Surprise Insight / Connection | built now (a Starter Board habit and the first drill; a walk and the next day's accuracy) | `insight.js` `habitLink`, `walkLink` |
| Cross-Card Synthesis | built now (late night → 5 minutes instead of 12; a bill due in 3 days → 2 minutes first). Fitness ↔ Learn exists (the Fitness card); Career ↔ Qualifications waits for the Career card | `state.js` `crossCard` |
| Counterfactual Engine | deferred | - |
| Effort Curve | deferred | - |
| Trajectory Predictor | exists in part | `kit/intel/memory.js` |
| Serendipity Engine | deferred | - |
| Goal Drift Detector / Goal Health Check | deferred | - |
| Latent Goal Detector | deferred | - |
| Forgetting to Remember Engine | deferred | - |
| Recalibration Engine | exists in part | `kit/intel/autopilot.js`, `kit/intel/calibrate.js` |
| Generosity Engine | deferred (P43 or later) | - |

The deferred items are left out because each needs a new screen or data the app doesn't keep yet. None is blocked on the owner.

**§35: the Load and Recovery thresholds.** The minutes promised this spec but never wrote it. These numbers come from
the minutes (§27, §29): 3+ active cards; pause for 2 weeks; 4 hard days; a 5-minute day; "5 instead of 12" after a
session past 11pm; 4 hours without a break (already in the Fitness card); 7+ days without rest; pushed 3+ times; a card
wrong 3 times; under 70% for 2 sessions and over 90% for 3; "Just 2 minutes".

Gradify chose the rest, and the owner may want to review them: "above usual" means 25% over the learner's own usual
day or week; a strain of 10 accuracy points against the three weeks before; Load Balance needs two strains and Time
Debt needs two signs; 3 late nights in a week count as a sign; shrinking means the last 5 sessions are at most 60% as
long as the 10 before; a session ends after a 30-minute gap. State Detection reads 10 answers: rushed is under half the
learner's usual answer time with a 15-point drop, flow is 85%+, struggling is under 50%. A habit counts as left on a
weekday when it was missed on 3 of the last 4. Insights need 20+ answers on each side and a 10-point gap (8 for a walk).

**P51 and P53, where the existing code fell short:** the Adaptive Pace bands and the "never move time between cards"
test are built here. The No-Estimation multipliers (1.3x new, 0.8x review), the calibration session and the three
planner controls are left for P51's own batch. P53's task auto-fill is already in `kit/cards/life_admin/` (`inferTask`).
Weather-aware reminders wait on decision D8.

**Owner steps:** none.
