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
| P60 practical-skill evidence: a checklist confirmed item by item by a named peer or assessor; graded "Verified by project", never "assessment" | `kit/wallet/skill.js` (rules and the Generosity suggestion, used by `kit/app/community.js`); the screens and table are main's Local Exchange (`kit/exchange/skills.js`, `kit/app/exchange-views.js`, `skill_checks` in `20261218120000_local_exchange.sql`) | Built; the separate `#/skills` screen and its migration were removed when the branches were joined |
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
- **Portability Bridge (P26)**: `kit/wallet/bring.js` on main's `kit/wallet/formats.js` (the one format reader, also
  used by `verify.html`), `#/bring`, linked from the Qualifications card. Reads W3C VC 1.1 and 2.0, Open Badges 3.0 and
  2.0, CLR, VC-JWT, SD-JWT and presentations. A checked credential is kept on the Qualifications card with "Signature
  checked (format)", never a Gradify Evidence Grade (it stays self-reported); a changed one is refused; an unsigned or
  hosted one is kept as "not checked". The original is kept (up to 20,000 characters) so it can be shown again.
  (The earlier separate `kit/wallet/ingest.js` was removed when the branches were joined: two readers was one too many.)
- **Reverse Verification, narrow reading** (was `kit/cards/career/roles.js`; removed when the branches were joined, in favour of main's `kit/cards/career/employer.js`). The minutes (§14) mean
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

# Backwards build: status notes

One section per task, built from the end of the plan backwards. Each says what's built, what's flagged off, and what the owner must do.

## Going global (minutes §14 "Global market gaps" and §31; STRATEGY-BUILD-PLAN Phase 7)

Order followed: credential formats, then qualification frameworks, then locale plumbing. Principles are not localised.

**Built**
- Credential formats (`kit/wallet/formats.js`, on top of batch 7's `kit/wallet/vc.js`). The verify page (`verify.html`) now reads and checks: Open Badges 3.0, W3C VC 1.1 and 2.0 and CLR 2.0 with an eddsa-jcs-2022 proof; compact JWT credentials and SD-JWT (EdDSA or ES256, key taken from the issuer's DID document or `/.well-known/jwt-vc-issuer`, never from the token; SD-JWT disclosures must match their signed digests); presentations (each credential inside is checked, the presentation's own signature is not). Open Badges 2.0 is read but reported "not checked here" (a hosted badge is verified at the issuer). Unknown input is never reported as valid.
- Exports: a credential as issued (signature still checks), wrapped in an unsigned presentation, or in plain words. `signJwt()` makes a `vc+jwt` for the server.
- Frameworks: the registry (`kit/curriculum/world.js`) already lists AP, IB DP and MYP, SAT, ACT, IGCSE, CBSE, Gaokao and others, so nothing was added there. New `kit/curriculum/scales.js` holds grading scales for ten of them (GCSE, A level, AP, IB subject and total, SAT, ACT, baccalauréat, Abitur, Leaving Certificate), and the Qualifications card now accepts AP, IB, SAT and ACT results and drops any value off the scale. No UCAS points or cross-country conversions are made.
- Locale (`kit/core/locale.js`): region choice (saved, then browser language, then time zone, default UK), region-aware dates (used on the verify page), week start, data-law lookup (UK GDPR, GDPR, PDPA, LGPD, Privacy Act, PIPEDA, DPDP Act, POPIA, US state laws), and the scales per region. Tests: `tests/global.test.mjs`.

**Flagged off**
- `LOCALE_FLAGS.dataLawNotices` in `kit/core/locale.js` is `false`: the notice wording names real statutes and regulators and nothing shows it yet.

**Not done**
- The app is not translated; region only changes how dates and scores are written. No region picker screen exists yet (verify.html reads `localStorage["gradify.region"]` if something sets it).
- The issue-credential function still issues only the Open Badges 3.0 Data Integrity form; JWT issuing (`signJwt`) is not wired into it.
- Dates elsewhere in the app still use `en-GB`; only the verify page uses the region so far.

**Owner must**
- Have a lawyer review the data-law wording for each region, then set `dataLawNotices` to `true`.
- Check the scales in `kit/curriculum/scales.js` against each body's published tables before quoting them in marketing (they were written from public facts, but no `checked` dates are recorded).
- Decide whether the issue-credential function should also offer JWT credentials (a deployment).
# Built from the end backwards

Status notes for features built from the end of the strategy minutes backwards, while `docs/STRATEGY-BUILD-PLAN.md` is
worked front to back. One section per task: what's built, what's flagged off, what the owner must do.

## Career card (minutes §10, §14, §32 Phase 4, §35; build plan Phase 6)

**In one sentence** (the D4 test): Qualifications is the record of what you've earned; Career is the next move and the
practice for saying it.

### Built
- **The card** (`kit/cards/career/`, registry entry in `kit/cards/registry.js`). Earned by qualification data
  (`trigger: { kind: "record", signal: "qualifications" }`, a new trigger kind the registry now understands), requires
  Learn, added by the learner and never auto-added. Screen: `#/career` (`kit/app/career-views.js`).
- **The "earned second card" prompt, Learn to Career** (`careerPrompt`): "You're revising for A-level Biology and you've
  added what you've earned. Want to turn that into answers you can give in an interview?" Offered in state 3 of the card
  selector as a dot, never a number.
- **The one next step** (the Transition Engine's "one next step", §35): `nextStep()` returns one thing, never a list: a
  deadline within 14 days, else add what you've earned, else a first answer, else the shortest path to a gap in a
  published role, else the least-practised prompt. The Transition Engine itself (detect a transition, build a 3-5
  milestone plan, archive it) was overruled by the founder (Gradify is a daily app) and is not built.
- **Articulation practice** (`articulate.js`): "tell me about a time you…" prompts built from real evidence records: marked
  course answers by subject, study packs, review sessions, Proof of Growth and qualifications the learner typed in. Each
  carries its Evidence Grade. A 60-second timer, a situation / what you did / what changed shape with only the record's
  own facts filled in, and answers kept on the learner's own record (`learner.career.stories`, no new table). Works with
  no AI.
- **AI Interview Mirror** (`mirror.js`, `kit/assess/tutor.js` mode `interview`, copied to `supabase/functions/_shared/`):
  adaptive questions and feedback on articulation from only the evidence the learner ticks (nothing sent by default).
  Practice, not selection. A reply naming a figure that isn't in the evidence, the question or the answer is withheld, and
  it can only point at evidence ids it was sent. Behind the Gradify AI switch: while `ai_settings.enabled` is false the
  server answers `ai_off` and the screen says so.
- **Reverse Verification** (`employer.js`, migration `20261230130000_reverse_verification.sql`): an employer registers,
  writes a skills profile about a role (never a candidate) and publishes it once the owner has verified them. A learner
  sees, in their own browser, which of their evidence matches each skill (met, self-reported only, not there yet), and
  "This role needs X, Y and Z. You have X and Y. Shortest path to Z: …". They tick exactly which items to share; nothing is
  shared by default; they confirm with a consent line; the share is a Proof page (the wallet's existing `proof_links`),
  with the role and verified employer's name taken from the database, not the browser, that they can switch off and that
  expires (7, 30 or 90 days). `proof.html` shows it with each item's Evidence Grade and "verified employer" (the
  verifier signal).

### Flagged off
- `CAREER_LIVE = false` in `kit/cards/career/flags.js`: the card shows as "Coming soon" in the stack and `#/career`
  says it isn't open. The minutes (§9) say Career only after 100+ weekly active users have completed a pack, and D4 says
  to add it only if learners can tell it from Qualifications in one sentence.
- `EMPLOYER_FLOW_LIVE = false` in the same file: the employer side and the roles list are hidden.
- The Interview Mirror is off by the existing Gradify AI switch.

### The owner must
1. Decide when to set `CAREER_LIVE` (the 100-weekly-active-users gate, and the one-sentence test with real learners).
2. Apply `20261230120000_interview_mode.sql` (adds the `interview` mode to the usage table and counts it as tutor use) and
   redeploy `course-tutor`; switch Gradify AI on (`ai_settings.enabled`) and accept the cost (`docs/AI-COSTS.md`) before the
   Mirror answers anything.
3. Apply `20261230130000_reverse_verification.sql` before setting `EMPLOYER_FLOW_LIVE`. Verify each real employer by hand
   (`update public.employers set verified_at = now() where id = '…';`): nobody is shown as verified until you do. Get the
   employer terms legally reviewed, and check how the Mirror and sharing are described in the privacy policy.
4. Check the minutes' figures before quoting them anywhere (e.g. the IEEE and SK AX numbers); none is used in the app.

### Not built (and why)
- Recording and transcribing a 60-second answer: the learner types what they said. Audio would need consent and storage
  decisions.
- Open Badges signing of the shared evidence: the shared page says it isn't a signed credential, as Proof pages do.
- Skills taxonomy matching (ESCO): matching is by the words an employer lists, and can miss; an employer's profile says
  which words show a skill.
# Built backwards: status notes

Work done from the end of `docs/STRATEGY-BUILD-PLAN.md` backwards, so it never touches batch 8's area. One section per task:
what's built, what's flagged off, what the owner must do.

## Local Skills Exchange (minutes §15 and §32; plan Phase 7)

Gradify verifies the skill, never the person or the event.

**Built (all switched off)**
- `kit/exchange/skills.js` (pure): the gate (flag, adults only), a private list of offers and requests, text that
  refuses contact details, places and arrangements to meet, the evidence a session produces (a video link, a photo or
  file link, and optionally a checklist a second adult ticked off), the five criteria, and the reviewer's decision.
- `#/exchange` (`kit/app/exchange-views.js`): confirm you're 18 or over, keep a private list, send evidence for review,
  see the result. The route exists only when the flag is on, and the wallet links to it only then.
- `supabase/functions/skill-check`: `join`, `submit`, and for reviewers `queue` and `review`. A review that meets every
  criterion signs a credential with `skillCredentialFrom` (added to `kit/wallet/vc.js`, signed and saved exactly like
  `issue-credential`), so the wallet and `verify.html` show it. It also writes one `skill_verified` ledger row, graded
  "Verified by project". `verify.html` now describes a project-graded credential as reviewed work, not marked answers.
- `20261218120100_local_exchange.sql`: `exchange_members`, `skill_checks` (learner reads own, only the function writes)
  and the `skill_verified` ledger event, which learners cannot write themselves.
- Tests: `tests/exchange.test.mjs` (includes a real-PostgreSQL rehearsal of the migration).

**Deliberately not built** (each needs moderation and an age check Gradify doesn't have)
- No public directory of people, no search, no "classes near you", no matching, messaging, locations or meeting
  arrangement. Offers and requests live only in the learner's own profile; there's no table for them.
- No file upload (no storage bucket): evidence is a https link the learner hosts. A reviewer opens it as untrusted.
- No skill-specific criteria: the five criteria are generic. Trade criteria would need an industry partner.
- A second adult's checklist is recorded for the reviewer but never decides anything by itself.

**Flagged off**
- `LOCAL_EXCHANGE = false` in `gradify.config.js` (the app), and the function refuses unless `LOCAL_EXCHANGE=on`.

**The owner must**
1. Decide whether to run this at all, and who the reviewers are. Reviewing is human work; set their user ids in the
   function secret `EXCHANGE_REVIEWERS`. There is no reviewer screen yet: reviewers call `queue` and `review` (a small
   internal page is the next step).
2. Accept that "18 or over" is the learner's own word. Gradify can't verify age. The app also refuses learners whose
   level is GCSE or A level (or Year 12 or 13) and the children's sites. Stronger age assurance, and legal review of
   the liability and data-protection position (photos and video of people, a second adult named), come before launch.
3. Apply the migration, deploy the function (`supabase functions deploy skill-check`), set `LOCAL_EXCHANGE=on`
   and `EXCHANGE_REVIEWERS`, then set `LOCAL_EXCHANGE = true` in `gradify.config.js` and publish.
4. Keep the credential signing key from batch 7 in place (`CREDENTIAL_SIGNING_JWK`); skill credentials use the same key.
5. Decide what, if anything, follows: any matching or meeting feature needs a moderation queue, reporting and a real age
   check first, and the minutes' liability warning (§15) applies.
# Built from the end backwards

Status notes for work done from the back of `docs/STRATEGY-BUILD-PLAN.md`, away from the front-to-back batches. One
section per task: what's built, what's flagged off, what the owner must do.

## Physical products: printable planner pages and the interest list (minutes §30, §32; Phase 7)

**Built**
- `kit/physical/inserts.js`: print-ready pages (week on a page, month, exams and deadlines, subject dividers; A5 or A4)
  from the learner's own plan and set-up. Calendar imports are left out unless ticked.
- `kit/physical/print-view.js`: the "Print pages" panel on the Plan screen (`kit/app/calendar-view.js`, wired in
  `kit/app/main.js`). Prints from a hidden frame in the browser; nothing is uploaded. On by default.
- `tests/physical-inserts.test.mjs`.
- `docs/strategy/PHYSICAL-PRODUCTS.md`: planner/binder line, modular insert system and the DaaS / "Gradify Certified"
  pitch. Marked as a draft; no figures, prices or partners.

**Flagged off**
- `PHYSICAL_INTEREST_ON` in `kit/physical/flags.js` (false): the "tell me if a planner or binder is made" form. It adds
  a row to the existing insert-only `public.waitlist` (list name "Gradify planner and binder"); no migration. No price,
  pre-order or shipping wording.

**Owner must**
- Decide whether to turn the interest list on; if so, add a line to `privacy.html` naming this list.
- Read and edit the draft; check every figure from the minutes before using it anywhere.
- Decide format, supplier, pricing and whether personalised printing at purchase is wanted (needs a privacy review).
- The Studio (palette from one colour, soft mode) is not built; the pages take the main site's colour until it is.
Built from the end of docs/STRATEGY-BUILD-PLAN.md backwards, alongside the front-to-back build. One section per task.

## The Studio and delight (minutes §24, §25, §26)

**Built (all free, all private, in `learner.studio` and `learner.rituals`):**
- `#/studio` (`kit/app/studio-views.js`, model in `kit/studio/`): eight curated themes, a palette from one colour
  (`palette.js`; every pair is nudged to WCAG AA or better and `checkPalette` reports it, a test sweeps 7,000+ colours),
  light / dark / Soft (Soft reuses the existing access setting `data-a-soft`), card colour/pattern/texture, widget slots
  (1 to 3 per card, 2x2 / 2x3 / 3x3, reorderable) and a 12-widget library, five app icon styles (minimal, geometric,
  organic, retro, hand-drawn), notification sound (synthesised), live preview, Undo, reset, seasonal packs
  (Autumn Focus, Exam Calm, Summer Reset, windows in `PACKS`), Widget Garden preview, Share Setup (image plus link, no
  name/photo/wallet data, whitelisted fields) and Remix (`#/studio/r~<code>`, loads as the remixer's own).
- The palette is saved on the device and applied before first paint by a new block in `kit/core/theme-boot.js`; with the Studio
  at its defaults nothing is set and Gradify looks as before. Card visuals and widget slots show on `#/cards`.
- `#/rituals` (`kit/app/rituals-views.js`, logic `kit/delight/rituals.js`): One-Thing intention (sticky note on the primary
  card), Mirror, One Win, weekly Wildcard, Daily Puzzle, Remix Puzzle, The Story (every sentence from a number), Forest
  (a tree per finished session, nothing dies), Brain Dump (to Life Admin tasks, or a quick note), Doodle (device only).
  First Minute (once a day on Today, skippable, still under reduced motion or Soft) and a micro-celebration (once per
  milestone; wired to a season completing). Not redone: everything from batches 4 and 6.
- Tests: `tests/studio.test.mjs`.

**Flagged off / not wired:**
- `STUDIO_REMIX_NOTES` (`kit/studio/remote.js`) is false. Migration `20261218120200_studio_remix.sql` (counts only, RLS, no
  ranking) is written but not run; until then share links carry no id and the creator sees no remix note.
- `HOME_SCREEN_WIDGET` (`kit/studio/garden.js`) is false: a web app can't place a Home Screen widget; only the preview exists.
- The notification sound plays on celebrations only; device push sounds are the OS's.
- Not built: stack drag/pin/archive and per-card icon choice; Session Sapling growing live inside a session (the Forest is
  derived from finished sessions); Soundtrack per Season; Voice Note and Snapshot (microphone/camera, on-device
  transcription needs a privacy review); Daily Puzzle XP and haptic-pop (no XP is wired, to keep it unscored).
- The older milestone-earned icons in `kit/game/app-icons.js` are untouched; the Studio's styles are free and separate.

**Owner must:** decide whether to run the remix migration and set `STUDIO_REMIX_NOTES`; confirm the pack season windows and
names; decide on voice/camera features; confirm the First Minute default (it is on, with a Studio switch to turn it off).
# Built from the end backwards

Status notes for work done out of order from `docs/STRATEGY-BUILD-PLAN.md`. One section per task.

## Phase 6: Gradify Admin (institutions, minutes §11 and §12)

**Built (all switched off)**
- `admin.html` and `kit/institutions/admin-view.js`: the web-only portal. Card templates (name, deadline rule, completion record, audience label), groups (role, department, site, with a join code), assignment, a completion-only dashboard (name, card, status, time; CSV export) and the permission matrix.
- `kit/institutions/`: `rules.js` (once, yearly, every n months, with lead days), `grants.js` (the institution card as a grant: one card, four fields, revocable), `matrix.js` (institution vs partner vs self, per action), `dashboard.js` (re-projects to four fields plus the institution's own due date; no grades, no time on task), `ingest.js` (accepted institutional deadlines become plan blocks tagged with their source; only the institution can move them, the person's own blocks are never touched), `record.js` (the portable completion record, graded `self`), `invite.js`, `client.js`.
- The person's side: `kit/app/work-views.js` at `#/work` (accept, decline, mark done, stop them seeing it, leave, download records), the Work card (`kit/cards/compliance/`, tagged "Work", isolated from private cards).
- `supabase/migrations/20261218120000_institutions.sql`: tables with RLS, security-definer functions, and the second switch `institution_settings.enabled`. Real-Postgres tests in `tests/institutions-db.test.mjs` prove admins can read no person's table, can't see another institution, see only the four fields while a grant is live, and that the completion record outlives leaving.
- The plan's grants model: this implements the institution audience only (`institution_grants`, `kit/institutions/grants.js`), in its own names so it doesn't collide with batch 8's general grants. It follows the `{ card, audience, fields, expires }` shape.

**Flagged off**: `INSTITUTIONS_ON` in `kit/institutions/flag.js` and `institution_settings.enabled` in the database. No institution is named or seeded.

**Owner must**: see `docs/ACTIVATION.md`, "Gradify Admin". In short: legal review and privacy page, apply the migration, add the first institution by hand, flip both switches. Decide audit retention, whether to add institution co-signing (partner grade), and how invitations are pushed. Not built: Career, Reverse Verification, institution co-signature, a notification on invitation.
# Built backwards: status notes

One section per task. This file is written by the session that builds the strategy minutes from the end backwards.

## Gradify Intelligence, the rest of the catalogue (minutes §29, thresholds §35)

**Already built before this task** (kept, not rebuilt): Morning Door, Restart, Return Loop, Re-entry Ramp, Wind Down,
Tomorrow Preview, Reset, Quiet Mode, 10-second win (`kit/intel/daily.js`, `nudges.js`); Compass, Compass Memory, Quiet
Insight lines, Seasons and Fallows (`kit/wallet/`); Knowledge and Dependency graphs, invisible spaced repetition, Why
This Now, Impact ranking, Readiness, Trajectory (`kit/intel/memory.js`, `debt.js`, `graph.js`, `priority.js`,
`readiness.js`); the plan-versus-actual Calibration (`calibrate.js`); weekday habit patterns (`kit/game/habits.js`).

**Built now** (pure, tested in `tests/intelligence-rest.test.mjs`, aggregated by `kit/intel/signals.js`, shown on Today by
`kit/app/signals-views.js`): State Detection, Friction Detector, Unblock Engine (`state.js`); Adaptive Pace, peak-window
offer, Fade, Minimum Effective Dose, Micro-Goal weekly logic (`pace.js`); Load Balance, Time Debt, Recovery Intelligence,
One Thing Filter, Goal Gradient, Confidence Calibration (`load.js`); Pattern Mirror, Learning Fingerprint (decay,
error type, recovery speed, transfer), Latent Goal (`patterns.js`); the Calibration session (`calsession.js`).

**Rules held in code** (`offers.js`): one offer at a time; told beats inferred (`toldOf`); every inference is a question
with "Tap and tell me I'm wrong" and a "wrong" answer rests it 60 days; numbers only under "Why?"; no "I noticed"; nothing
leaves the device (answers are saved on the learner's own profile, no analytics events); Load Balance never removes a
card (a pause shows "Nothing is lost" and a Resume button); a day's minutes can only be lowered by what the learner agreed to.

**Thresholds as built** are in each file's header (for example Load Balance: 3+ cards and two signs; Fade: three weeks at
90%+; Micro-Goal: 5 sessions of 5 to 10 minutes). The owner can tune them.

**Built since (11 Dec 2026):** Goal Drift, Forgetting to Remember (keep / let go / not now), Serendipity (a different
angle after three stuck days on one topic; interview practice when the Career card is active), Priority Whisper,
Opportunity Cost and Confidence Mirror for one Life Admin task (`kit/intel/goals.js`, joined to `kit/intel/state.js`
offers); the Trajectory Predictor, Effort Curve and Counterfactual as weekly Compass insights (`kit/intel/reflect.js`);
Temporal Empathy as one line under Today's greeting (`framing`). Recovery Loop, Cross-Card Synthesis and Generosity
were already in `kit/intel/state.js` and `kit/wallet/skill.js`; bounce-back (the Recovery Curve) is an insight in
`kit/intel/insight.js`. This file's signals are now on Today: they share the one offer slot with `state.js` (which goes
first, and owns Load Balance, Time Debt, Friction, Unblock, Recovery and drill length), and what the learner agrees to
(a light day, a dose, a Fade) now sets the day's minutes in `kit/intel/model.js`. Tests: `tests/goals-reflect.test.mjs`.

**Built after that (11 Dec 2026):** the Rhythm Map (`kit/intel/rhythm.js`: sharp, flat, usual and quiet two-hour
bands from the learner's own answers, learned after 2–3 weeks, never drawn) places Life Admin in low-energy gaps as a
suggested "Good time" with "Plan it" on `#/admin`; the Opportunity Window reminds about a Life Admin task when the
learner is likely to act (`adminRemind` in `kit/intel/nudges.js`, a new "Life Admin" notification kind, browser and
push), and Monday mornings get softer Morning Door words; the Recalibration Engine asks "Adjust the plan, or is this
temporary?" when study moves 3+ hours or sessions shrink to 60% for two weeks (a signals.js offer: yes moves the study
windows and the Morning Door, or sets shorter days). Tests: `tests/rhythm-map.test.mjs`. The owner redeploys
`push-send` for Life Admin pushes (it now reads `profiles.learner.admin`); until then they arrive while Gradify is open. "Habits at 100% vs 5 at 60%" dose comparison needs per-week habit data. The pace "Optional review" label
is drawn on Plan (12 Dec): `peakWindow` in `kit/intel/rhythm.js` gives the learner's best window from the Rhythm Map,
and Gradify's own sessions outside it carry "Optional review" and never count in "didn't happen" (the learner's own
sessions are never relabelled; with no Rhythm Map yet, nothing is labelled).

**Flagged off or partial:**
- Regenerating a card's explanation needs Gradify AI: Today passes `ai: false`, so the card offer shows the source line
  instead. Turn it on by passing the AI switch into `signalsOf` in `renderToday` once the AI cost model is approved.
- Friction's "habit always skipped on a weekday" and Load Balance's skipped-habits sign run in `kit/intel/state.js`,
  which Today passes the habits to; the same two in `signalsOf` are left to it.
- The Calibration session's diagram-versus-text step is skipped (`format: null`) because cards carry no diagram yet.
- Live State Detection runs on Today (latest session) and in card ordering through Adaptive Pace; it is not yet a live
  in-session overlay.

**Owner must:** decide the thresholds; decide whether these offers should sit behind Pro (they are ungated now); no
migrations, keys or deploys are needed. `sw.js` SHELL lists the new files.
