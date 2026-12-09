# Backwards batches: status and owner decisions

Each batch adds its own section. Anything that needs the owner's decision sits behind a flag that starts off.

## Pricing and referral (P06, P10)

**Built**

- P06: the £5 first-month offer is removed from pricing, Today, Account and set-up (`OFFER_ON = false` in
  `kit/data/offer.js`; old links and stored offers show nothing, `#/offer` lands on Today). Pricing has the brand
  line, a "What's missing without Pro" table built from the real Free limits (`withoutPro()` in
  `kit/data/billing.js`), and the exam-season note for signed-in learners on Free. The exam-season prompt names the
  exam date from the learner's profile. Tests check there's no "limited time" wording and no countdowns.
- P10: the progress-gated referral, checked on the server
  (`supabase/migrations/20261220120000_referral_progress.sql`, docs/REFERRALS.md).

**Flags that start off, for the owner**

| Flag | Where | Decision needed |
|---|---|---|
| `referral_settings.rewards_on` (server) and `REWARDS_ON` (app) | migration above; `kit/data/referrals.js` | **Choose the referral reward** (the minutes say a free month of Pro for both), write its terms, and approve the issuing step. Until then, referrals that meet the bar are only timestamped. |

**Notes for the owner**

- The pricing line "Checked packs, not generated guesses." is the wording from ROADMAP P06. `docs/BRAND-VOICE.md`
  asks for one wording ("Checked, not generated.") everywhere, so decide whether this pricing line stays or is
  replaced by the main one.
- The Stripe code `GRADIFY48` can be deactivated in the Stripe Dashboard; it expired on 22 November 2026.
- Thresholds for a checked pack (at least 5 cards, 80% matched, 80% reviewed, 3 packs each, 10 rewards a month per
  inviter) are settings in `referral_settings`, changeable without code.

# Strategy build: the backwards batches

Each batch built from the end of the roadmap writes its status here, under its own heading. Anything that needs the
owner's decision sits behind a flag in `kit/data/features.js` (`FLAGS`) that starts off.

## Local Skills Exchange, physical products, going global (§15, §30, §31)

### Built

| Item | Where | Status |
|---|---|---|
| P60 practical-skill evidence: a checklist confirmed item by item by a named peer or assessor; graded "Verified by project", never "assessment" | `kit/wallet/skill.js`, `kit/app/skills-views.js` (`#/skills`, `#/skills/check/<token>`), `supabase/migrations/20261225120000_skill_checks.sql` | Built, behind `FLAGS.skillChecks` (off) |
| Video or project evidence kept in the learner's own storage: Gradify keeps a link and an optional SHA-256 fingerprint | same | Built |
| Generosity Intelligence: one quiet, optional line offering to tutor something mastered, in the existing tutors tab | `kit/wallet/skill.js` `teachSuggestion`, `kit/app/community.js` | Built (subjects now; practical skills once the flag is on) |
| Printable planner and binder inserts: weekly planner, revision topic sheet, Momentum tracker; A5 or A4; a palette from one colour | `kit/game/inserts.js`, `kit/app/print-views.js` (`#/print`, linked from the plan) | Built, live |
| Supplier brief for the planner and binder, and the Device-as-a-Service pitch (no hardware code) | `docs/strategy/PHYSICAL.md` | Written |
| Qualification framework levels (RQF, SCQF) with EQF levels, from the official referencing reports | `kit/cards/qualifications/frameworks.js`, shown on `#/qualifications` | Built, live |
| Europass (ELM) copy of a signed credential, beside Open Badges 3.0 | `kit/wallet/elm.js`, wallet credentials | Built, behind `FLAGS.europassExport` (off) |
| What localises and in what order | `docs/strategy/GLOBAL.md` | Written |

### Waiting on the owner

- **`FLAGS.skillChecks`:** apply `20261225120000_skill_checks.sql` (docs/ACTIVATION.md), then decide whether peer
  checks count as "Verified by project" (assessor-only is the stricter choice; `kit/wallet/skill.js` `skillGrade` is the
  one place to change), and settle the liability wording on the screen. No events, listings or meet-ups are built and
  none should be (R15).
- **`FLAGS.europassExport`:** run one downloaded copy through Europass's credential validator. A sealed European
  Digital Credential would mean onboarding to the Europass issuing infrastructure; that's a partnership decision.
- **The planner and binder as a product:** choosing a supplier, prices and margins (docs/strategy/PHYSICAL.md). The
  minutes' market figures for planners are unchecked; check them before using them anywhere.

### Left out, and why

- Degree, EPQ, BTEC National and certificate levels on the Qualifications card: not verified against an official source
  in this batch (a degree's level also depends on the award). Add them only with a cited source.
- Other countries' frameworks (IB, SAT, Gaokao and so on): the sequence in GLOBAL.md puts them after employer proof.
- Any hardware or device-management code: the Device Layer is deferred (R61).

# Strategy build: status of the backwards batches

Each batch appends its own section: what it built, what is behind a flag that starts off, and what needs the owner.

## Career and the wallet's proof tools (P40, P25, P26, articulation, Reverse Verification)

**Built**

- **Career card** (`kit/cards/career/`, screens in `kit/app/career-views.js`, `#/career`). Story drafts in the STAR
  shape (situation, task, action, result, then what you learned) built only from the wallet; every sentence taken from
  the record shows its evidence item and Evidence Grade, the rest is a prompt the learner fills in. Edited sentences
  lose their evidence link. Figures the record doesn't show are flagged before saving. About-how-long-to-say-it uses a
  steady 150 words a minute (a convention, not a statistic).
- **AI Interview Mirror**: course-tutor mode `interview` (`kit/assess/tutor.js`). Grounded in the learner's evidence
  lines and grades; practice, never selection (no scores, no "would you get the job"); the reply is withheld if it uses a
  figure that isn't in the evidence or the conversation, and only evidence ids it was sent come back. Without Gradify AI
  (signed out, offline, allowance used, function not redeployed) the Mirror carries on with deterministic questions and
  checks (`kit/cards/career/mirror.js`) and says so.
- **Verifier Trust Signal (P25)**: `kit/wallet/verifier.js`, `#/request/<code>`, `proof.html`, `verify.html`. A
  verifier's request is a small W3C credential; signed with a key on their own website (did:web) it shows as verified,
  otherwise "not verified" and the holder must tick "I know who this is from". Changed or out-of-date requests can't be
  approved. The holder picks the fields and approves; the Proof page and the verify page show "Shared with X (site,
  verified). Approved by the holder on <date>", re-checking the signature in the viewer's browser. Verifiers can make an
  unsigned request link on `verify.html`. `scripts/` has no signing tool for employers yet (see below).
- **Portability Bridge (P26)**: `kit/wallet/ingest.js`, `#/bring`. Reads W3C VC 2.0 and 1.1, Open Badges 3.0, CLR 2.0
  and Verifiable Presentations (each credential inside on its own), and Gradify's own. Labels: signed by Gradify (with
  its Evidence Grade); signed by the issuer (signature checks, no Gradify grade, "Gradify can't vouch for the issuer");
  not verified (self-reported). Only the normalised fields are kept on the learner's record, never the file.
- **Reverse Verification, narrow reading** (`kit/cards/career/roles.js`, `#/career/role`). The minutes (§14) mean
  employers publishing anonymised, aggregated competency profiles, with candidates seeing what matches and the shortest
  path to the gaps. The roadmap lists it as "not a packet: do not build yet". Built here: the learner pastes what one
  role asks for, and sees privately, on the device, what in their own record matches, how it was proven, and one next
  step per gap. No employer side, nothing sent or stored, no match percentage. It is not the employer/verifier proving
  themselves to the learner; that is P25 above.

**Behind a flag that starts off**

- `CAREER_ON = false` in `kit/cards/career/index.js`. Rule R05 opens Career only after 100+ weekly active learners have
  completed a pack: the owner's call. Until then the card stays "Coming soon" and `#/career` says so. Preview on one
  device: `localStorage.setItem("gradify.flag.career", "on")`. When opened, the card is earned by having qualification
  data (minutes §10), like any other card (`kit/cards/registry.js`, trigger kind `data`).
- `#/request` and `#/bring` are not flagged: the holder approves every share, and imports stay on their own record.

**Needs the owner**

- Migration `20261222120000_career_and_verifier_trust.sql` and a course-tutor redeploy (docs/ACTIVATION.md, batch 9).
- The R05 decision on opening Career.
- Verified verifiers need employers with a did:web key on their website, served with CORS so the browser can read
  `/.well-known/did.json`. A signing tool for pilot employers is not built.

**Deferred, and why**

- EUDI wallet credentials (SD-JWT, mdoc), VC-JOSE/JWT credentials and Open Badges 2.0: recognised and explained to the
  learner, not read. Each needs its own signature suite and trust anchors.
- Approving a verifier for a signed credential from the app: the database supports it (`approve_share('credential',
  …)`) and `verify.html` shows those shares, but the app's only approval path is a verifier's request, which makes a Proof
  page. Naming a verifier on an existing Proof link (`namedShare` in `verifier.js`) has no screen yet.
- Recording 60-second spoken answers (minutes §10): typed answers only for now; audio would need storage and consent.
- Reverse Verification's employer side (published, aggregated profiles): needs employers, moderation and an owner
  decision, as above.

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

# Backwards: what waits for an owner decision

Each batch lists what it built behind a flag that starts off, or left out, because it needs the owner to decide.
Writers append their own section only.

## Batch 9: Institutions (B2B2C), P38 and P39, and the compliance card

- **Contracts and billing for institutions** (`kit/institution/rules.js` `CONTRACTS_ON = false`). Seats, pricing,
  invoices and a data processing agreement (needed before a school or employer puts staff or student data in) are not
  built. While off, `institution.html` says the pilot is free with no contract, and nothing is charged anywhere.
- **Who may create an institution.** Today anyone signed in can (at most 5 each). The owner may want to approve
  institutions by hand before a pilot opens more widely (for example, a verified email domain per institution).
- **Push reminders for compliance renewals.** The reminders exist in the app (the Work card and `#/work`, one per band
  at 60, 30 and 7 days). Sending them as notifications needs a slot in the one-a-day push budget (rule R21).
- **Group assignment beyond "everyone".** An admin can assign to one member or every member; named groups (a class, a
  team) wait until a pilot shows they're needed.
- **Institutional deadline push into calendars** (§12, P52) is not part of this batch.

# Backwards batches: status

Each batch that builds the strategy minutes from the back writes its own section here. Anything that needs the
owner's decision sits behind a flag that starts off.

## Studio and delight (P56, P57, P58, P47)

No flags and no migration: everything is private to the learner, free, and stored in their own learner record
(`profiles.learner.studio`, `.delight`, `.vision`) or on their device.

- **P56 Studio** (`#/studio`, `kit/game/studio.js`, `kit/app/studio-views.js`): palette from one base colour (contrast
  checked for light and dark), light/dark/soft, seasonal packs, every app icon free (the dots board no longer locks
  them), notification sound, each card's colour, pattern and 1-3 widget slots (drag or arrows), undo, Share Setup
  (link, code or static image, look only) and Remix (`#/studio/remix/<code>`).
- **P57 Companion** (`kit/game/companion.js`): on the Wellbeing card; tap it for one line from your own data.
- **P58 Small things** (`#/studio/small`): First Minute (opt-in), Wildcard, Pin, One Win, Daily and Remix Puzzles,
  Brain Dump to Life Admin tasks, Voice Note (only where the browser transcribes on the device), Snapshot, Doodle.
- **P47 Vision boards** (`#/vision/<card>`): private always, pictures on the device, a static collage to save or send.

Deferred:

- **Remix count for the creator.** A private count needs a server table keyed to the creator, so a setup would have to
  carry an id. Left out to keep setups free of account data; it needs an owner decision and a migration.
- **Snapshots in the wallet timeline.** `learning_events` only accepts listed event types, so this needs a migration
  that changes an existing table's check. Snapshots stay on the device for now.
- **2-5 minute checked reads.** No lesson has a reading time or an expert review yet (`kit/api/v1/quality.json`:
  `reviewed: 0`), so nothing could honestly be called a checked 2-5 minute read.
- **Card texture and icon per card**, and a home-screen Widget Garden (needs the native app).
