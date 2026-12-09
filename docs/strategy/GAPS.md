# Gaps: what in the roadmap and build plan is still not built

Checked on 9 December 2026 against `main`, item by item from `docs/strategy/ROADMAP.md` (P01 to P60 and the section ledger) and `docs/STRATEGY-BUILD-PLAN.md` (batches 1 to 9 and phases 0 to 7). "Built" was confirmed by finding the module, route, flag or test, not by reading the status docs. Where the status docs and the code disagree, the code wins and the row says so.

Left out on purpose, because other writers hold them: Gradify Intelligence's remaining items (the rest of the section 29 catalogue and the section 35 thresholds, Adaptive Pace, the calibration session), the Studio's remaining items (stack drag, pin and archive, per-card icons, live Session Sapling, Soundtrack, Voice Note, Snapshot, checked reads, Widget Garden) and streak wording.

How to use this file: 42 gap items in 6 batches. Each batch owns its files; no file appears in two batches. Three kinds of file are shared and each writer only adds its own lines: the `sw.js` SHELL list (new modules), `docs/strategy/BACKWARDS.md` (one section per batch) and generated output (run `node scripts/preload-modules.mjs`, never the full diagram build). Anything that needs the owner goes behind a flag that starts off.

## Batch 1: Search, trust and measurement (8 items)

Files: `scripts/seo/programmatic.mjs`, `scripts/seo/coursepages.mjs`, `scripts/seo/tools2.mjs`, `scripts/seo-audit.mjs`, `scripts/sync-headers.mjs`, `scripts/perf-check.cjs`, `scripts/growth/report.mjs`, new `scripts/growth/citations.mjs`, `docs/sql/growth-dashboard.sql`, new `docs/growth/CITATIONS.md`, `assets/audit-lesson.js`, `kit/quality/teacher-report.js`, `kit/quality/score.js`, `tools/audit-a-lesson/`, `tests/seo-audit.test.mjs`, `tests/seo.test.mjs`, `tests/growth-sql.test.mjs`, `tests/quality-audit.test.mjs`.

| # | Item (source) | What is missing |
|---|---|---|
| 1.1 | Exam traps per board and paper (P05, plan 1.3) | Only 4 paper pages exist (AQA GCSE and A level Biology). The AQA GCSE and A level Chemistry maps are now `ai-confirmed`, but `PAPERS` in `programmatic.mjs` lists biology only. Add Chemistry (8462, 7405); the plan asked for the top 10 board and paper pairs. |
| 1.2 | `educationalAlignment` on courses (P04) | Only the paper-trap pages carry it. The `Course` JSON-LD in `coursepages.mjs` has none. Add it for courses whose `coverage.js` status confirms a spec, and nowhere else. |
| 1.3 | UK trust line (P02, section 2 action 2) | "Built in the UK by a small team" appears only on `about.html`. The footer written by `sync-headers.mjs` has the brand promise but not the UK line, so it is missing from the homepage footer, pricing and the app and Notes Studio pages. |
| 1.4 | AEO checks (P13) | Nothing tests the 40 to 60 word answer-first opening, question-style H2s, 4 to 6 FAQs or stat density. Add word-count checks to `seo-audit.mjs` and its test. |
| 1.5 | Monthly LLM citation log (P13, plan 0.7) | No log file or script. `docs/SEO.md` only has a tick-box. Add a dated log of 10 fixed queries across ChatGPT, Perplexity and Gemini, and a script that appends a blank month. |
| 1.6 | Core Web Vitals report (P14) | Vitals are collected (`kit/core/vitals.js`) but there is no per-page report against LCP 2.5 s, INP 200 ms and CLS 0.1. `perf-check.cjs` checks LCP and CLS only, not INP, and does not check image width, height or WebP. |
| 1.7 | Phase gate report (P30) | `growth-dashboard.sql` has D7 and D30 by week, but nothing says whether a phase gate holds: activation 35%, D7 25%, D30 12%, 100 weekly active learners with a pack, and the wellbeing guard (over-load signals, push opt-outs must not rise). Add a pass or hold line to `report.mjs`. |
| 1.8 | Audit a lesson, rubrics (section 3, P12) | The tool has nine dimensions and "your own criteria", but no Danielson, Lemov or UDL rubric options and no EDI audit template. |

## Batch 2: Wallet, verification and region (7 items)

Files: `kit/wallet/ingest.js`, `kit/wallet/formats.js`, `kit/wallet/verifier.js`, `kit/wallet/chapter.js`, `kit/app/record-views.js`, `verify.html`, `proof.html`, `sw.js` (the shared list, plus verify and proof), `kit/core/locale.js`, `supabase/functions/issue-credential/`, new `scripts/sign-verifier-request.mjs`, `tests/global-formats.test.mjs`, `tests/global.test.mjs`, `tests/proof-trust.test.mjs`, `tests/offline.test.mjs`, `tests/wallet.test.mjs`.

| # | Item (source) | What is missing |
|---|---|---|
| 2.1 | Portability Bridge (P26) | `verify.html` checks JWT and SD-JWT credentials through `formats.js`, but the wallet's `ingest.js` still says "JWT credential (not read yet)" and skips them. Route them through `formats.js`. Open Badges 2.0 stays "recognised, not read". |
| 2.2 | JWT issuing (P24, going global) | `issue-credential` issues only the Open Badges 3.0 Data Integrity form. `signJwt()` exists but is not wired in. Needs a redeploy by the owner. |
| 2.3 | Verified verifiers (P25) | A verifier is shown as verified only if it has a `did:web` key on its own site, and there is no tool for a pilot employer to sign a request. Add a small script that makes the key file and signs a request. |
| 2.4 | Verifier on an existing Proof link (P25) | `namedShare()` in `verifier.js` has no screen. The only approval path is a verifier's request. |
| 2.5 | Offline verification (Equity Bridge, P23) | `verify.html`, `proof.html` and `kit/wallet/formats.js` are not in the `sw.js` SHELL, so a first-time offline check fails. Add them, and test that verifying a saved credential works offline. |
| 2.6 | Region (going global) | No region picker. Only `verify.html` reads `gradify.region`. Add a picker in the wallet and use the region for dates on the wallet screens. |
| 2.7 | Chapter Card (P55) | The share card has no optional Gradify ID QR. Use the existing ID code from `kit/social` read-only. |

## Batch 3: Optional social surfaces (8 items)

All behind flags that start off. Files: `kit/social/rules.js`, new `kit/social/forums.js`, new `kit/social/motivation.js`, `kit/app/social-views.js` (new routes go here, under `#/social`, so `main.js` is not touched), `kit/app/community.js`, `kit/app/library-views.js`, `kit/data/social.js`, `kit/game/dots-social.js`, `kit/wallet/seasons.js`, `community-policy.html`, new migrations, `tests/community-db.test.mjs`, `tests/library-db.test.mjs`, `tests/dots-social-db.test.mjs`, new `tests/forums.test.mjs`.

| # | Item (source) | What is missing |
|---|---|---|
| 3.1 | Forums by card (P46, section 20) | Not built. Wanted: read-only for new users, visible moderation, no likes or karma, a private "helpful" tag. The plan says these wait for moderation at scale, so build behind a flag. |
| 3.2 | Common Room (P46) | Not built. A cross-card forum that opens at 3 or more cards. |
| 3.3 | Verified Contributor (P46) | The public library is moderated, but there is no badge from peer save rate and accuracy. |
| 3.4 | Motivation feed (P45, section 21) | Not built (the Learn swipe feed is built). Wanted: micro-progress moments, before-and-after, tips, saves not likes, stops after 10 items. |
| 3.5 | Give a Habit (section 20, P43) | Not built. It must never share streak or Momentum data (section 35). |
| 3.6 | Gift a Season (section 20, P50) | Not built. |
| 3.7 | Gradify ID as an image (section 22, P44) | `#/id` shows a QR and link, but there is no share-as-image with the QR embedded. |
| 3.8 | Shared totals (P42) | The client shows only the total and your own part, but the `leaderboard` function still returns one row per person with their weekly XP. Return the total and your own row only (new migration; the owner applies it). |

## Batch 4: Institutions, wellbeing sound and voice (7 items)

Files: `kit/institution/admin.js`, `kit/institution/rules.js`, new `kit/institution/ingest.js`, `kit/data/institutions.js`, `institution.html`, `kit/app/work-views.js`, `kit/cards/compliance/index.js`, a new migration, `tests/institutions.test.mjs`, `tests/institutions-db.test.mjs`; `kit/cards/wellbeing/index.js`, `kit/cards/wellbeing/sound.js`, `kit/cards/habits/`, `kit/game/tactile.js`, `kit/intel/daily.js`, `kit/app/daily-views.js`, `kit/app/support-views.js`, `docs/BRAND-VOICE.md`, `tests/copy.test.mjs`, `tests/support-cards.test.mjs`.

| # | Item (source) | What is missing |
|---|---|---|
| 4.1 | Admin dashboard export (P38) | No CSV export of the completion-only dashboard. |
| 4.2 | Groups (P39) | An admin can assign to one member or every member. There are no named groups (class, team, department). |
| 4.3 | Deadlines into the plan (P52, section 12) | An accepted Work card's due date and renewals do not become plan blocks. Add them, tagged with their source, saved through the existing plan store so `calendar-view.js` is not touched. |
| 4.4 | Deadline rules (section 12) | A template has a due date and `valid_months` only. Add "yearly" and "every n months" with lead days. |
| 4.5 | Records after leaving (section 12) | The record stays in the database, but the person has no "download my records" button on `#/work`. |
| 4.6 | Contextual audio (P32, section 25) | Three presets exist (Deep Focus, Light Review, Wind Down). Not built: pre-exam and post-session triggers, sleep, and presets per card. |
| 4.7 | Voice and humour pass (P59, section 26) | `BRAND-VOICE.md` states the rules, but the example lines are not in the app: empty state, finished early, missed day, replan, rest, wrong inference, rain. Add one lines file with tests, and use it in the files above only. (Temporal Empathy belongs to the Intelligence writer.) |

## Batch 5: Planner and reminders (6 items)

Files: `kit/intel/nlp.js`, `kit/intel/planner.js`, `kit/intel/schedule.js`, `kit/intel/calibrate.js`, `kit/intel/calsync.js`, `kit/intel/ical.js`, new `kit/intel/context.js`, `kit/app/calendar-view.js`, `supabase/functions/calendar-sync/`, `tests/nlp.test.mjs`, `tests/ical.test.mjs`, `tests/study-planner.test.mjs`, `tests/calibrate.test.mjs`. Adaptive Pace and the calibration session stay with the Intelligence writer; coordinate on `calibrate.js`.

| # | Item (source) | What is missing |
|---|---|---|
| 5.1 | Task auto-fill in the calendar (P53, section 28) | `inferTask()` (type, date, duration, card, prep action) is used only by Life Admin and the Studio's Brain Dump. The calendar quick add still uses `nlp.js` and does not route a task to a card or suggest a prep action. |
| 5.2 | Context-aware reminders (P53) | Not built: saved home and task location, travel time, weather ("Leave by 1:30", rain). Build with Open-Meteo behind a flag that starts off (the plan's decision D8). No live GPS. |
| 5.3 | No-Estimation Engine (P51, section 27) | `calibrate.js` learns seconds per card, but there are no per-learner multipliers for new versus review work (the minutes' 1.3x and 0.8x are a starting point, not a rule). |
| 5.4 | Planner controls (P51) | "Free hours" exist; there is no "don't schedule before X" on a task or "not today" on a block. |
| 5.5 | Live calendar sync (P52) | Only `.ics` files in and out. No Google or Outlook link. Behind a flag; needs OAuth keys from the owner. |
| 5.6 | "Never" replan rules (P51) | The "never move time between cards" case is tested. Not tested: never raise a day's load without asking, never change a user-set exam date. |

## Batch 6: Skills, Career and qualification records (6 items)

Files: `kit/app/skills-views.js`, `kit/wallet/skill.js`, `kit/app/exchange-views.js`, `kit/exchange/skills.js`, `supabase/functions/skill-check/`, a new migration, `kit/cards/career/`, `kit/app/career-views.js`, `kit/cards/qualifications/`, `kit/curriculum/scales.js`, `tests/skill.test.mjs`, `tests/exchange.test.mjs`, `tests/career-card.test.mjs`, `tests/career-db.test.mjs`, `tests/academic.test.mjs`.

| # | Item (source) | What is missing |
|---|---|---|
| 6.1 | Practical-skill checks (P60) | `#/skills` calls five database functions (`skill_checks_mine`, `skill_check_ask`, `skill_check_view`, `skill_check_confirm`, `skill_check_remove`) that no migration on `main` creates (`BACKWARDS.md` names `20261225120000_skill_checks.sql`, which is not in the repo). The table `skill_checks` is also created by the exchange migration with a different shape. Write the missing migration with a new name for the table and a version no other migration uses. |
| 6.2 | Two practical-skill paths | `kit/wallet/skill.js` (peer or assessor checklist) and `kit/exchange/skills.js` (reviewer queue) both issue "Verified by project" evidence. Decide one grade rule and one place for it, or make the link between them explicit. |
| 6.3 | Exchange reviewer screen | Reviewers must call `queue` and `review` on the function directly. Add a small internal page. Flag stays off. |
| 6.4 | Role matching (section 14, Career) | Matching is by the words an employer lists. Add skills-taxonomy matching (ESCO is open data) so a synonym still matches. |
| 6.5 | Qualifications levels (P37) | Degree, EPQ, BTEC National and certificate levels are missing because none was checked against an official source. Add them only with a cited source. |
| 6.6 | Grading scales (going global) | `scales.js` has no source or checked date per scale. Add both so nothing is quoted unchecked. |

## For the owner only (not built here)

Legal and privacy review:
- Data-law notices per region (`LOCALE_FLAGS.dataLawNotices`), the employer terms, the skill-check liability wording, the community policy and privacy page lines for the planner interest list, social layer and Career.
- Whether peer checks count as "Verified by project" (`skillGrade`).

Keys and accounts:
- `PUSH_PUBLIC_KEY` and the push-send redeploy, `CREDENTIAL_SIGNING_JWK`, Gradify AI switched on with the cost accepted, the Stripe trial secret (`GRADIFY_TRIAL_DAYS`), Google sign-in, Supabase email and password settings and redirect URLs, OAuth client IDs for batch 5.5.
- `gradify.config.js` social profiles and App Store links, the founder bio and LinkedIn in `scripts/seo/pages.mjs` (then run `entity-homepage.mjs` and `build-seo.mjs`).

Flags that start off, and the decision each needs: `CAREER_LIVE` (100 weekly active learners), `EMPLOYER_FLOW_LIVE`, `LOCAL_EXCHANGE`, `FLAGS.skillChecks`, `FLAGS.europassExport`, `REWARDS_ON` (choose the referral reward), `CONTRACTS_ON` (institution contracts and a data processing agreement), `STUDIO_REMIX_NOTES`, `PHYSICAL_INTEREST_ON`, and every new flag from batch 3 and 5.

Migrations and deploys to apply (see `docs/ACTIVATION.md`): evidence and proof, household, credentials, social layer, institutions, career and verifier trust, interview mode, reverse verification, local exchange, studio remix, reverse trial, referral pack gate; deploy `issue-credential`, `skill-check`, `course-tutor`, `push-send`. `BACKWARDS.md` names two migrations that are not on `main` under those names (`referral_progress`, `skill_checks`); check what was actually applied.

Decisions: the weather source (D8), the Verified target date (D5), whether the pricing line "Checked packs, not generated guesses." stays or becomes the main promise, who may create an institution, whether renewal reminders may use the one-push-a-day slot (R21), the Intelligence thresholds, the first three expert sign-offs for Verified courses, who moderates forums and the photo feed.

External work: Wikidata and Knowledge Panel, press and the founder op-ed, Search Console import and the GA4 key events, employer and Skills Bootcamp pilots, the DVS trust framework, planner and binder supplier, hardware.

## Not built on purpose

The roadmap says do not build these yet or at all: the Transition Engine, Independence Launch, Belonging, virtual study rooms, a custom credential format or a blockchain, Pinterest embeds, any ranking of people, the Financial Literacy card and Compliance beyond the Work card (not a packet), short-video GradifyLearn (needs video; the swipe feed from checked lessons covers the cheaper route), recording and transcribing spoken interview answers, planner and binder manufacture, Device-as-a-Service, a Local Skills Exchange directory, search or meet-ups, and blanket localisation.
