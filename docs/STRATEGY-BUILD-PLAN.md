# Gradify strategy build plan

Written 8 December 2026. It turns the strategy session minutes into a build plan. Every "exists" or "missing" claim below
was checked against the repository at `e202ce91`.

The minutes are the source for *what* to build. This document covers *in what order*, *on top of which code*, and *what
has to change first*. The minutes' statistics weren't checked when they were written, so check any figure before it
appears on the site, in a pitch or in the App Store listing.

---

## 0. Summary

1. **About a third of the vision is already built.** Gradify already has the intelligence engines (`kit/intel/`),
   FSRS, the planner, haptics, Week in Review, the year view (Dots), clubs and friends, sharing, referrals,
   consent-gated GA4 and most of the schema work. The job is to **reshape what exists** around the minutes'
   principles and add three new pieces: the card registry, the evidence wallet and the visibility model.
2. **Some live features contradict founder decisions.** These include streaks with freezes, a weekly XP league where
   "the top 5 move up", a leaderboards feature page and hall-of-fame rankings. The minutes say that individual
   leaderboards are "permanently disabled, even on request" and that streaks are retracted. Fix this first (Phase 0).
   Otherwise every new layer sits on a base that argues against it.
3. **The calendar sets the pace.** GCSE and A-level exams run from May to June 2027, and revision demand peaks from
   March. The wedge (checked flashcards, the daily loop, the Pro upsell) must be at its best by **late February
   2027**. Building the wallet, credentials and social surfaces must not hold the wedge up.
4. **There's one architectural bet.** Every card writes to one append-only evidence ledger. The `learning_events` ledger
   already exists and is waiting for activation step 3. The wallet, Past Self, The Chapter, exports and institution
   records all read from that ledger. Nothing gets a ledger of its own.
5. **Phase gates are real.** The minutes' rule is that Phase N+1 doesn't ship until Phase N's retention holds. Section 7
   sets each gate as a number.

---

## Build batches (the working order)

The founder's direction (8 December 2026) is that every feature in the minutes gets built **to the level the minutes
describe**, including features that already exist in a weaker form. Fixing the conflicts comes first, and the wedge has
to be ready for exam season. Work is grouped into **batches of features that touch the same code**, so each area is
opened once.

| Batch | What goes together | Shares | Status |
|---|---|---|---|
| 1. Compare to yourself | Momentum replaces every streak; Past Self; Personal Bests; no league, leaderboards, "keep your streak" nudges or shields; duels become co-op Pairs; club and group boards become one shared total | `kit/game/`, `kit/course/course.js`, `kit/intel/nudges.js`, community | **Done** |
| 2. Trust and search surface | "Checked, not generated" everywhere; schema gaps; exam traps per board and paper; Verified page and waitlist; Check a flashcard tool; Source-checked badge on shared packs; GA4 funnel events | `scripts/seo/`, `build-seo`, static pages, `pack.html`, analytics | **Done** |
| 3. First run and conversion | One-thing onboarding; the contextual Pro prompt after a pack, to spec; reverse trial; exam-season prompt | `kit/app/onboarding.js`, `welcome*`, `kit/notes/studio.js`, `kit/data/billing.js` | **Done** (selector-after-session-3 moves to batch 5, with the selector) |
| 4. The daily loop and feel | Morning Door; Restart and the Re-entry Ramp; silent replan; Today's 10-second win to spec; the haptic language; Wind Down, Reset and Quiet Mode; soft mode | `kit/intel/`, `kit/app/main.js` Today, `kit/core/haptics.js`, push | **Done** (push-send needs a redeploy) |
| 5. The spine and the wallet | Card registry and the Primary Card Stack; the evidence ledger; wallet v0; the Proof page; Seasons and Fallows; Compass | new `kit/cards/`, `kit/wallet/`, a migration | **Done** (needs `20261215120000_evidence_and_proof.sql`) |
| 6. Support cards | Starter Board habits with XP; Wellbeing (Weather Report, soundscapes, companion); Fitness recovery; Life Admin (the title is the form) | `kit/cards/{habits,wellbeing,fitness,life_admin}/`, `kit/app/support-views.js`, `household.html`, a migration | **Done** (needs `20261216120000_household.sql` and a push-send redeploy; weather-aware reminders wait for D8) |
| 7. Proof employers trust | Evidence Grade; Open Badges 3.0 signing and the verify page; Qualifications; The Chapter | `kit/wallet/{grade,vc,chapter}.js`, `issue-credential`, `verify.html`, `kit/cards/qualifications/`, a migration | **Done** (needs the signing key, `20261217120000_credentials.sql` and the function deployed; flashcard reviews are now graded self-reported; server-side marking is needed before employer pilots) |
| 8. Optional surfaces | Visibility modes, props, masks, Gradify ID, circles, Shield, Proof of Day, swipe feeds | `kit/social/`, `kit/app/social-views.js`, `kit/learning/swipe.js`, `community-policy.html`, a migration | **Done** (needs `20261218130000_social_layer.sql` and a moderator; the motivation feed and forums wait for moderation at scale; the existing dots partners, clubs and kudos are unchanged) |
| 9. Institutions and Career | Admin portal, compliance card, Interview Mirror | new web portal | |

Database migrations and edge-function deploys in any batch still need the owner's approval (`docs/ACTIVATION.md`).

## 1. What the scan found

### 1a. Already built (reuse it, don't rebuild it)

| Minutes item (§) | What exists | Where |
|---|---|---|
| Checked flashcards, five mind maps, SRS around an exam date (§1) | Live | `kit/notes/`, `kit/learning/srs.js` (FSRS-5) |
| Organization/WebSite/Person entity, founder `@id` (§3) | Live since #357 | `index.html`, `about.html` |
| Flashcard Quiz schema on leaf pages (§4) | On about 632 lesson pages | `scripts/seo/*`, `lessons/` |
| Course list schema (§4) | `ItemList` on `/subjects/` only | `subjects/index.html` |
| Consent Mode v2, opt-in GA4, no GTM (§6) | Live and stricter than the minutes ask | `kit/core/consent.js`, `docs/ANALYTICS.md` |
| Short sign-up form (§6) | Already **email only** (a magic link), so better than "email + password". Keep it. | `kit/app/main.js` |
| Contextual Pro prompt after a pack (§6, §7) | "Notes Studio pack preview of Pro" (#358) | `kit/notes/studio.js` |
| Save-prompt funnel measurement | `save_prompt_view` and `save_prompt_signup` | `kit/core/save-prompt.js` |
| Today's 10-second win (§17) | Live (#355) | Home |
| Week in Review (§25) | Live (#348), effort-weighted | `kit/game/` |
| Year view (the basis for The Chapter, §22) | Dots "Your year", with a share studio and "Hide numbers" | `kit/game/dots-view.js`, `share-card.js` |
| Haptics (§23) | 7 patterns, with an iOS switch-toggle route | `kit/core/haptics.js` |
| Intelligence catalogue (§29), first half | Event stream, learner memory, priority with reasons ("Why This Now"), `planDay`/`reschedule`, forgetting forecast, readiness with a range, confidence calibration, misconceptions | `kit/intel/`, `docs/INTELLIGENCE.md` |
| LifeOS calendar (§27) | Day, week, month and agenda views, quick add, missed sessions "that's fine", proposals, iCal export, calendar sync function | `kit/intel/planner.js`, `kit/app/calendar-view.js` |
| Habits (§26) | Habits board plus Dots trackers (sleep, water, rate my day…) | `kit/game/habits.js`, `dots.js` |
| Fitness card base (§10) | Workouts, body check-ins, fitness tests | `kit/sport/`, sport migration |
| Sharing (§9 "the artifact is the ad") | Packs travel inside the link, with no server and a QR code | `kit/data/share-pack.js`, `pack.html`, `kit/core/qr.js` |
| Referrals (§7) | Codes and fraud rules; **rewards off** | `docs/REFERRALS.md` |
| Push (§17 Morning Door) | Code is done, but `PUSH_PUBLIC_KEY` is empty, so it isn't active | `docs/NOTIFICATIONS.md`, `ACTIVATION.md` |
| Social primitives (§20) | Clubs, friends, partners, duels, stream, live count | `kit/game/rivals.js`, `dots-social.js`, `dots_*` migrations |
| Waitlist / Notify me | Exists | `kit/data/waitlist.js` |

### 1b. Conflicts: shipped code that contradicts a recorded DECISION

| Conflict | Where | Minutes rule | Fix |
|---|---|---|---|
| Weekly XP **league**: "Earn XP to climb. The top 5 move up" | `kit/course/course.js` (~L790, ~L3024) | §19: individual leaderboards permanently disabled | Remove the route and the view. Replace them with Personal Bests. |
| Leaderboards feature page | `features/friends-and-school-leaderboards/`, `kit/app/community.js`, `kit/data/features.js` | §19, §33.7 | Redirect to a "Compare with yourself" page. Drop it from the features list and the sitemap. |
| **Streaks** with freezes; `checkInStreak`, `MAX_FREEZES` | `kit/game/engine.js`, `dots.js`, `journey.js`, `features/streaks/`, `index.html`, `pricing.html` | §17: retracted, replaced by Momentum | Change it to Momentum ("12 of the last 14 days"). A miss adjusts the trend, it doesn't reset to zero. Rewrite the copy everywhere. |
| Club "Hall of fame", ranked friend picks | `kit/game/rivals.js`, the stream | §18: no comparative metrics | Keep firsts as *collective* club milestones. Drop the ranking. |
| Duels (best of seven) | `kit/game/rivals.js` | §10 proposed Study Duels. §18 and §19 later rule out comparison. | **Decision needed (D3).** The current design is already gentle ("a day you both do scores a point each"). The recommendation is to reframe Duels as a co-op "Pair" with one shared bar. |
| Social presence on by default? | `dots_social` and the stream | §18: Anonymous is the default and social sits behind a toggle | Check the default and make solo the default. |
| Planner: "nothing is rearranged without your say" | `docs/PLANNER.md` | §27: *silent* redistribution when the daily load doesn't go up | Both rules work if silent moves are limited to Gradify's own `auto: true` blocks and never raise the day's minutes. Anything else stays a proposal. Needs a small `reschedule` change, a test and a doc update. |
| Minutes' own wording clashes (§35) | The minutes | Never say "I noticed". No streak data in Give a Habit. Call the Chapter's "longest streak" Momentum. | Fix in the copy deck before anything ships. |

### 1c. Partly built

- **Schema.** Exam-trap pages are per subject (`exam-traps/biology/`) and have **no** Question or Quiz markup. The
  minutes want one page per board and paper. Course landing pages have no `Course` node. `sameAs` profiles aren't
  set. There's no `alternateName: "GetGradify"`. Pricing has no `Offer` or `SoftwareApplication` markup.
- **GA4 funnel.** `first_learning_action` exists. `notes_pack_completed`, `pro_trial_started` and
  `subscription_upgraded` are missing, and so is key-event marking.
- **Trust.** `quality.html` explains the audit. There's no public **Verified pipeline** (every course has 0 expert
  sign-offs, per `GRADIFY_MASTER_PROGRESS.md`), no "Check a flashcard" utility and no "Source-checked" badge on
  `pack.html`.
- **Onboarding.** `kit/app/onboarding.js` asks about level, deadline and hours a week. The minutes want one question
  plus a date.
- **LifeOS.** `kit/lifeos/` is an **example-learner tour** (`docs/LIFEOS-PLAN.md`). The Primary Card Stack needs to
  become the real signed-in home.

### 1d. Not built

Card registry and manifests · evidence wallet · Living Competency Profile · Evidence Grade · Open Badges 3.0/VC signing
and the verify page · Past Self engine · Personal Best board · Momentum · Seasons and Fallows · Morning Door copy
engine · Restart, Reset, Quiet Mode, Wind Down · Weather Report · Starter Board with XP · Life Admin card · "title is
the form" task inference · context-aware (weather) reminders · visibility spectrum · props, reworked · masks ·
Gradify ID tokens · circles · Shield · Proof of Day · swipe feeds · Studio (themes, widgets, icons, soundscape mixer) ·
companion and canvas · institution admin portal and compliance card · AI Interview Mirror · Reverse Verification ·
Local Skills Exchange · planner/binder · hardware.

---

## 2. Locked constraints (from DECISIONs and from the codebase)

**Product (founder decisions, §8):**

- It's a daily app.
- The wedge is checked flashcards.
- It's modular in the backend and sequential in the frontend.
- Money and socials come last.
- Life Admin is in.
- The audience is global and every age, with the UK first.
- No pressure: solo works fully and anonymous is allowed.
- Compare to yourself first.
- Small things count (XP for making your bed).
- Lots of humour, and zero-thought intelligence.
- The rollout order is wallet → habit/progress tracker → fitness and wellbeing → life admin. On the home screen
  that ordering is the *frontend reveal* order. Section 4 explains why the wallet's data layer comes earlier and its
  UI comes later.

**Engineering (from the repository):**

- **Static site with ES modules, no framework.** `docs/NEXTJS-MIGRATION.md` is still a proposal. The minutes' Next.js
  notes (`next/script`, `@next/third-parties` GTM) don't apply. The site already uses native JSON-LD script tags
  and direct, consent-gated gtag. Don't add GTM.
- **Every database or function change needs the owner's approval** (`docs/ACTIVATION.md`). Merging to `main` publishes
  the website but not the database. Plan migrations in batches with an activation checklist for each.
- **Gradify AI is deployed but switched off.** Features that need Claude (the Interview Mirror, regenerated
  explanations, task inference above the rule level) are gated on turning it on and on the AI cost model
  (`docs/AI-COSTS.md`). Build rule-based first.
- **Child sites** (JuniorGradify, YouthGradify) and under-18s: no social discovery, no photos, no ad personalisation.
  Every social feature needs an age gate.
- New files go into the `sw.js` `SHELL`. Keep all of the existing tests passing, and add tests next to the code
  (`node --test`).

---

## 3. Target architecture (the "spine", §9)

Three new shared pieces. They're small to build and everything else depends on them.

### 3a. Card registry: `kit/cards/registry.js`

```js
// one manifest per card; the stack, selector and Studio are thin views over this list
{
  id: "learn",                         // learn | qualifications | career | fitness | wellbeing | life_admin | compliance | fin_lit
  name: "Learn",
  status: "active",                    // active | available | locked | coming_soon
  trigger: { kind: "event", event: "pack_completed", count: 1 },   // or { kind: "deadline" } / { kind: "assigned" }
  requires: [],                        // card ids
  evidence: ["pack_completed", "drill_completed", "lesson_completed"],
  shareable: true,
  owner: "self",                       // self | institution:<id>  (institution cards are guests)
  widgets: ["today_drill", "accuracy_spark", "exam_countdown"],
  module: () => import("./learn/index.js")  // lazy: a fitness change never touches learn/
}
```

- `cardState(profile, events)` is pure. It decides active, available or locked from triggers. Tests: `tests/cards.test.mjs`.
- The test from the minutes applies: *a fitness change ships without touching `kit/cards/learn/`*. Enforce it with
  a lint check that blocks imports between card folders. Cards share only `kit/cards/shared/` and the event ledger.

### 3b. Evidence ledger, extending `learning_events`

There's one append-only stream. Each row is a `progress_evidence` record (§9):

```
{ id, user_id, card, type, subject_ref, metrics{accuracy,duration_s,items,…}, source{kind,ref}, grade, at, visibility }
```

- `grade` is the Evidence Grade: `assessment | project | partner | self`. Self-reported habits are always `self`.
- `visibility` defaults to `private`. Sharing creates a *grant*. It never changes the row.
- The wallet, Past Self, Personal Bests, Momentum, Week in Review, The Chapter, exports and institution views are all
  **projections** of this stream (in `kit/wallet/`), computed in the browser like `kit/intel/` is today.
- Activation step 3 (the ledger in the account) becomes a **prerequisite for Phase 2**. Plan it with the owner early.

### 3c. Grants and visibility: `kit/data/grants.js` plus a migration

- There are four profile modes (§18): `anonymous` (the default), `private_profile`, `selective` and `public`.
- **Card-level ACL:** a grant is `{card, audience: circle|connection|institution:<id>|link, fields[], expires}`.
- An institution can read **only** its assigned card's completion fields. Enforce this with RLS on a view, not in the
  client.
- This answers the GDPR "consent per purpose" problem (§9): each grant is one purpose.

---

## 4. Roadmap

Sizes: **S** is under 2 days, **M** is about 1 week and **L** is 2 to 4 weeks of focused agent and owner time. The dates
are targets that fit the exam season.

### Phase 0: Clean base and search hygiene (now → 22 Dec 2026)

Goal: nothing live contradicts the principles, and the cheap search and conversion wins are in.

| # | Work | Size | Files |
|---|---|---|---|
| 0.1 | Remove the XP league; change streaks to **Momentum**; delete or redirect the leaderboards and streaks feature pages; rewrite the copy on the homepage, pricing and features | M | `kit/course/course.js`, `kit/game/engine.js`, `dots.js`, `journey.js`, `features/*`, `kit/data/features.js`, `index.html`, `pricing.html`, `scripts/seo/features.mjs` |
| 0.2 | Make solo and anonymous the default for the social layer; check the defaults for clubs and the stream | S | `kit/game/dots-social.js`, `kit/app/stream.js` |
| 0.3 | One brand promise, **"Checked, not generated"**, in the homepage footer, on pricing ("why Pro costs £10"), on about, in the App Store copy and in support email templates. Add a one-page voice guide. | S | `index.html`, `pricing.html`, new `docs/BRAND-VOICE.md` |
| 0.4 | Schema gaps: `alternateName`, `sameAs` (only profiles that exist), `Course` nodes on course landing pages (check Google's content rules first), `Offer` and `SoftwareApplication` on pricing | S | `scripts/seo/*`, `scripts/build-seo.mjs` |
| 0.5 | GA4: `notes_pack_completed`, `pro_trial_started`, `subscription_upgraded`, all consent-gated. Mark the key events in the GA4 admin (owner). | S | `kit/core/analytics.js`, `kit/notes/studio.js`, `kit/data/billing.js` |
| 0.6 | Search Console pass on page-1 queries with CTR below 2%: rewrite those titles and meta descriptions | S | `growth:opportunities` already finds them |
| 0.7 | Monthly **LLM citation log** (ChatGPT, Perplexity, Gemini for 10 fixed queries) | S | `scripts/growth/`, `docs/growth/REPORT.md` |

### Phase 1: The wedge at its best (Jan → late Feb 2027)

Goal: the flow from notes to a checked pack, to a first session, to a daily return. This is ready for the spring
revision peak.

| # | Work | Size | Notes |
|---|---|---|---|
| 1.1 | **Public "Check a flashcard" utility** (`/tools/check-a-flashcard/`): paste a card and its source, get supported, unsupported or not in your notes. No sign-up. Its CTA leads to Notes Studio. | M | Reuses the Notes Studio checker. It's the most differentiated free tool and doubles as a PR hook. |
| 1.2 | **"Source-checked" badge** on shared packs (`pack.html`), with an accuracy line | S | Everyone who opens the pack sees it. |
| 1.3 | **Exam-trap pages per board and paper** ("AQA GCSE Biology Paper 1 traps"), 5–10 traps each as Quiz/Flashcard markup, linking into the course | L | Generated from existing trap data by `build-seo`. Start with the top 10 board-paper pairs by search volume. |
| 1.4 | **Verified pipeline page plus a per-subject waitlist** (`/verified/`): an honest "0 → first 3 by March 2027" count, with a teacher/student waitlist per subject | M | `waitlist.js`. **Needs an owner decision on the March target (D5).** |
| 1.5 | **One-thing onboarding**: "What's the one thing you want to make progress on this week?" → date → first card → Today's 10-second win. No tour, and the selector stays hidden until session 3. | M | `kit/app/onboarding.js`, `welcome-view.js`. Keep `onboardingPatch` saving the same fields so the tests hold. |
| 1.6 | **Reverse trial**, gated on the first completed pack: 7 days of Pro, then an automatic downgrade with no card on file | M | `kit/data/billing.js`, a plan-row migration. Stripe isn't needed for the trial itself. |
| 1.7 | **Exam-season Pro prompt** ("Exam in 6 weeks: timed mocks and a readiness forecast"), based on the date, honest and not fake urgency | S | |
| 1.8 | **Momentum, Past Self and Personal Bests**: "61% on 12 Sep → 89% today", the PB board, no ranks | M | Computed from the existing event stream. This is the visible proof of the "compare to yourself" decision. |
| 1.9 | **Haptic language**: extend `PATTERNS` to the 12 moments in §23, plus Soft, Crisp, Warm and Silent profiles | S | `kit/core/haptics.js` |
| 1.10 | **Morning Door**: one notification a day, timed just before the usual open, with the four copy states and a "rest today" option, and no loss framing ever. Also add the **Restart** screen after a gap. | M | Needs the VAPID key and activation steps 3–5. Fall back to in-app until those are done. |
| 1.11 | **Silent-replan rule** (1b), plus the Re-entry Ramp (shorter drills for one to two weeks after a gap, never announced) | S | `kit/intel/schedule.js`, with tests |

**Gate to Phase 2:** activation (sign-up to first pack) is at least 35%, D7 return is at least 25% and D30 is at least
12% among people who complete a pack, and the reverse-trial conversion rate is measured. See §7.

### Phase 2: The spine and the private wallet (Mar → Apr 2027)

Build the data layer now even though the founder's "wallet first" UI is revealed gradually. Otherwise exam-season
evidence is lost.

| # | Work | Size |
|---|---|---|
| 2.1 | Card registry (§3a) plus the **Primary Card Stack** home: one full-screen card, one action and a Start button. Swipe up for the stack. No tab bar. It replaces the tour in `kit/lifeos/` for signed-in users. | L |
| 2.2 | Evidence ledger (§3b), with activation step 3 done. Back-fill from existing tables so day-one users already have history. | M |
| 2.3 | **Wallet v0 (private)**: the latest artifact, a Proof of Growth sparkline, Living Competency Profile text ("12 checked packs, 94% on exam traps, through 2026"), all as silent capture with no "saved!" pop-up | M |
| 2.4 | **One-click Proof page** (`/proof/<token>`): a clean page with no login and a QR code. The holder picks the fields, and the token expires and can be revoked. Not signed yet. | M |
| 2.5 | **Seasons and Fallows**: user-defined focus blocks that drive the primary card. Fallows pauses the daily loop. | M |
| 2.6 | **Compass and Quiet Insight**: one sentence on Sunday evening, never comparative. Uses the Week in Review projection. | S |

**Gate to Phase 3:** at least 100 weekly active users who've completed a pack (the minutes' Career threshold reused as
the general gate), and the D30 curve hasn't got worse since Phase 1.

### Phase 3: Support cards (May → Jul 2027)

Ship them in this order, each behind its own trigger and earned, never just shown.

| Card | Built from | New |
|---|---|---|
| **Habits, as a capability inside cards** (D1) | `habits.js`, Dots trackers | The **Starter Board**: pre-loaded and pre-toggled, with XP (made bed +5…). Contextual suggestions after a week ("screens off by 11?"). Copy from §26. |
| **Wellbeing** | Dots sleep and mood trackers | Weather Report (one word), Reset (2 minutes / vent / nothing), Wind Down after the learned time, the soundscape mixer, Quiet Mode, Alter Ego. Triggered by load, never by diagnosis. |
| **Fitness** | `kit/sport/` | Pre-exam recovery micro-interventions ("4 hours studied, accuracy −15% after hour 4: 10-minute walk?"). Load and Recovery thresholds. |
| **Life Admin** | planner quick add | **The title is the form**: a rule-based classifier for type, date and duration, with every field editable. A 90-day horizon only, completed tasks disappear, a share-and-claim list, and the household snapshot QR. |

Weather-aware reminders (§28) come last in this phase. They use a saved home location and the task location only,
with no live GPS. That needs a weather API decision and cost check (D8).

**Gate:** at least 30% of active users earn a second card, and the second card doesn't lower Learn usage.

### Phase 4: Proof that employers trust (Jul → Oct 2027, UK only)

| # | Work |
|---|---|
| 4.1 | **Evidence Grade** shown on every wallet item and export |
| 4.2 | **Open Badges 3.0 / W3C VC issuance**: signed credentials (Ed25519 via a Supabase function, with keys in a vault). `did:web:getgradify.com`. A verify page in plain English ("94% across 12 assessed packs"). Don't use a blockchain. |
| 4.3 | **Portability Bridge v1**: import Open Badges 3.0 and W3C VC JSON and verify signatures. Add EUDI/CLR later. |
| 4.4 | **Qualifications card**: dates, UCAS points, expiry. (D4: merge it with Career or keep it separate.) |
| 4.5 | **The Chapter**: a yearly story built from Season Stories, plus a Chapter Card share image. Built on Dots year and `share-card.js`. Ship it for December 2027. |
| 4.6 | Pilot with **3–5 UK employers or Skills Bootcamp providers** to prove the verification loop. This is a business-development workstream, not code. |

### Phase 5: Optional surfaces (from Oct 2027, 16+ only)

In this order: the visibility spectrum UI → props rework (effort tags that fade after 48 hours, with no counts) → masks
→ **Gradify ID** (rotating one-time tokens, mutual consent, no directory, at most 10 pending) → circles (5–10 people
with one shared bar that dissolves when the goal is met) → **Shield** on every surface → forums from cards (with a
private "helpful" tag and no karma) → **Proof of Day** → **Learn swipe feed** made from existing lessons, which is
cheaper than generating video (an endpoint after 10 items, and every swipe is evidence) → motivation feed last.
Vision boards and Give a Habit / Gift a Season can go in any slot.

Moderation, age gating and a published community policy have to exist **before** the photo feed or forums open.

### Phase 6: Institutions and Career (2028)

Web-only **Gradify Admin**: card templates, deadline rules, group assignment and a completion-only dashboard. Each
institution card is a grant, and the record stays portable after the person leaves. Pilot with one school or college
(a deadline push into student calendars) and one employer (compliance refreshers). Career: articulation practice from
wallet evidence, the AI Interview Mirror (needs Gradify AI on), and Reverse Verification once employers publish
profiles.

### Phase 7: Ecosystem (deferred, with explicit triggers)

- **Planner/binder:** design can start any time. Sell it only after the Studio exists, so the physical product
  mirrors a digital setup. It funds the software.
- **Local Skills Exchange:** Gradify verifies the skill, never the person or the event. Only after Phase 4 issuance works.
- **Global:** widen the credential formats first, then the qualification frameworks (IB/SAT…), then the cards. Localise
  data law, frameworks and language, never the principles.
- **Hardware:** "The tablet isn't dead, it's just last." Start with a "Gradify Certified" partner programme or DaaS,
  and only once Phase 1–3 retention and employer verification are both proven.

### Throughout: the Studio and delight

The Studio (curated themes, the app icon set, palette from one colour, "soft" low-stimulation mode, widget slots,
Share Setup / Remix, seasonal packs) goes in **small slices alongside each phase**. Every option is free (§7). Start
with the palette and soft mode in Phase 1 (the tokens already exist in `kit/design/tokens.json`), widgets with the card
stack in Phase 2, and icons and remix in Phase 3. Companion, canvas and Session Sapling come after Phase 3 data
exists to drive them.

---

## 5. Non-code workstreams (these decide the outcome as much as the code does)

| Workstream | Owner | When |
|---|---|---|
| Expert sign-off for the first 3 Verified courses (currently 0) | Founder and subject reviewers | Start now. It's what makes the Verified page honest. |
| PR: founder op-ed "Why we don't let our AI guess", pitched to UK teacher newsletters and edtech blogs | Founder | Jan–Feb 2027 |
| Entity: 6+ consistent profiles (`sameAs`), then Wikidata once there are 2–3 independent citations | Founder | Rolling |
| Brand collision: monitor the "Gradify Tech" fraud post, and get legal advice on the trademark (the README already uses ™) | Founder | Now |
| Learner quotes with recorded consent (`docs/PROOF.md` rules) | Founder | From the first users |
| Employer and bootcamp pilots | Founder | Phase 4 |
| Activation steps 3–6 (ledger, push, Google sign-in) | Owner approval | Before Phase 1.10 and Phase 2 |

---

## 6. What not to build (or not yet)

- **Money custody or banking, and open socials/DMs** (DECISION 6).
- **Virtual study rooms** (§10: real-time audio and video, and they dilute "checked").
- **A proprietary credential format or a blockchain** (§14).
- **Embedding Pinterest.** Use a share-to-Gradify extension or a screenshot instead (§20).
- **Independence Launch and Belonging cards** (the founder rejected them).
- **Any metric that ranks one person against another**, even if someone asks for it.
- **Hardware before the gates.**

---

## 7. Metrics and gates

The north star is the **number of weekly users who add at least one piece of evidence**. It's an activation measure,
not a sign-up count.

| Stage | Metric | Phase 1 target | Source |
|---|---|---|---|
| Click | CTR on rewritten page-1 queries | +30% compared with before | Search Console |
| Sign-up | visitor → account | 3–4% blended | `save_prompt_*`, `sign_up` |
| Activation | account → first `notes_pack_completed` | ≥ 35% | GA4 and the ledger |
| Habit | D7 / D30 return among activated users | ≥ 25% / ≥ 12% | ledger |
| Revenue | reverse trial → paid | measure, then set a target (benchmark 18%) | billing |
| Wellbeing guard | share of sessions ending in an over-load signal, and notification opt-outs | must not rise | ledger, push |

Every phase must keep the previous phase's D30 within 10% of its level, or the next phase is paused.

---

## 8. Decisions needed from the founder

Each has a recommendation, so a yes is enough.

| # | Decision | Recommendation |
|---|---|---|
| D1 | Where do Habits live? | **A capability inside every card, plus the Starter Board on the Wellbeing card.** Not under Life Admin, which is about deadlines. Habits keep you steady. |
| D2 | Home and OS name | **"Gradify"** for the app. Use "Your Gradify" only if a section needs a name. Avoid "OS" in consumer copy (§9: don't market the architecture). |
| D3 | Duels | Change them to a **co-op Pair** (one shared bar, no winner). Remove the hall-of-fame rankings. |
| D4 | Qualifications vs Career | **Ship Qualifications first, then test.** Add Career as its own card only if users can tell them apart in one sentence. |
| D5 | Verified target | Publish "first 3 Verified by 31 March 2027" **only if** 3 reviewers have agreed by mid-January. Otherwise publish the waitlist without a date. |
| D6 | Referral reward | Switch to the minutes' **progress-gated** rule: both people complete 3 checked packs, then each gets a free month. It replaces the payment-gated rule in `REFERRALS.md`. |
| D7 | XP | Keep XP for small things (the minutes ask for it). Drop levels and ranks from anywhere other people can see them. |
| D8 | Weather API for reminders | Use the Met Office DataHub or Open-Meteo (free, no key). Decide in Phase 3. |
| D9 | Next.js | **Not during Phases 0–2.** Look at it again after the exam season. The kit's `mount…()` modules keep a later move incremental. |

---

## 9. Risks

| Risk | Mitigation |
|---|---|
| Scope: 35 sections of ideas, from a small team | Hard phase gates, and the card test (existing data, a natural trigger, a shareable artifact) for every new item |
| Removing streaks and the league lowers short-term engagement | Ship Momentum and PBs in the same release, and measure D7 before and after |
| Social features with under-18s | Age gate, child sites excluded, Shield before feeds, close-network only |
| Credential credibility ("a badge for watching a video") | Evidence Grade on everything. Self-reported items are never shown as verified. |
| GDPR across cards | Per-card grants as purposes, a private default, export and wipe already exist (`CloudStore.exportAll` / `wipe`), and the ledger is append-only |
| Activation steps stall | Batch the migrations per phase with a one-page approval checklist each |
| The brand collision with the fraud post | The entity work plus press. It's a non-code workstream that needs owner time now. |

---

## 10. The first ten PRs

1. `claude/momentum-not-streaks`: remove the league; streaks → Momentum; feature pages and copy (0.1)
2. `claude/solo-default`: social defaults (0.2)
3. `claude/checked-not-generated`: the brand line on the homepage, pricing and about, plus `docs/BRAND-VOICE.md` (0.3)
4. `claude/schema-gaps`: `sameAs`, `alternateName`, Course, pricing Offer (0.4)
5. `claude/ga4-funnel-events`: the three events, with tests (0.5)
6. `claude/check-a-flashcard`: the public tool page (1.1)
7. `claude/source-checked-badge`: the `pack.html` badge (1.2)
8. `claude/exam-traps-by-paper`: the generator and the first 10 pages (1.3)
9. `claude/one-thing-onboarding`: (1.5)
10. `claude/past-self-pbs`: the Past Self and Personal Best projections plus the Home card (1.8)

PRs 1–5 can run in parallel. 6–10 depend only on 1 (shared copy and engine changes).
