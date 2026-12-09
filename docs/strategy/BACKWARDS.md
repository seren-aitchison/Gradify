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

**Not built** (listed honestly): Recovery Loop and Recovery Curve, Rhythm Map-driven Life Admin placement, Opportunity
Window beyond the door time, Temporal Empathy, Priority Whisper/Opportunity Cost/Confidence Mirror copy, Counterfactual,
Effort Curve, Trajectory copy, Serendipity, Cross-Card Synthesis, Goal Drift, Forgetting to Remember, Recalibration,
Generosity. "Habits at 100% vs 5 at 60%" dose comparison needs per-week habit data. The pace "optional review" label
(`optionalLabel`) is written and tested but not drawn in the planner.

**Flagged off or partial:**
- Regenerating a card's explanation needs Gradify AI: Today passes `ai: false`, so the card offer shows the source line
  instead. Turn it on by passing the AI switch into `signalsOf` in `renderToday` once the AI cost model is approved.
- Friction's "habit always skipped on a weekday" and Load Balance's skipped-habits sign need the habit patterns passed in
  (`habits` in `signalsOf`); Today does not pass them yet.
- The Calibration session's diagram-versus-text step is skipped (`format: null`) because cards carry no diagram yet.
- Live State Detection runs on Today (latest session) and in card ordering through Adaptive Pace; it is not yet a live
  in-session overlay.

**Owner must:** decide the thresholds; decide whether these offers should sit behind Pro (they are ungated now); no
migrations, keys or deploys are needed. `sw.js` SHELL lists the new files.
